  /* =====================================================================
     RÈGLEMENTS (5.12.176, demande de Darius) : registre PRIVÉ des paiements de ses clients. Les clients paient hors de l'appli (virement, chèque, espèces, carte, Stripe) :
     l'appli ne prélève rien, n'émet aucune facture et n'envoie rien à personne ; la personne ne voit jamais ces données (ni dans son espace en ligne, ni dans un lien).
     Données dans le dossier de la personne : data.__reg = entrées { id, t:'plan'|'p', upd, at, deleted? }, fusionnées par id (practitioner-db.js), jamais envoyées à l'IA.
       plan (id 'plan') : mode 'mois' (montant par mois, jour du mois) | 'forfait' (montant total en n échéances mensuelles) | 'seance' (au fur et à mesure) | 'stripe' (abonnement géré dans Stripe, rien à suivre ici),
                          montant, n, jour, debut 'AAAA-MM-JJ', fin (facultative), note.
       paiement (t:'p') : d (date reçue), m (montant), moy, ref (numéro de facture saisi depuis son logiciel, facultatif).
     Calcul : échéances dues à ce jour (mois / forfait) comparées au total reçu ; en retard = dû - reçu ; jamais de suspension automatique (le serveur ne connaît pas les montants).
     ===================================================================== */
  (function(){
    var ov=null,sel='',msg='';
    var MOY={virement:'Virement',cheque:'Chèque',especes:'Espèces',carte:'Carte',stripe:'Stripe',autre:'Autre'};
    var MODES={mois:'Mensuel',forfait:'Forfait en échéances',seance:'À la séance',stripe:'Abonnement Stripe'};
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function nowIso(){return new Date().toISOString()}
    function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function today(){return ymd(new Date())}
    function eur(n){try{return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(n||0)}catch(e){return (Math.round((n||0)*100)/100)+' €'}}
    function fd(s){return s?String(s).slice(8,10)+'/'+String(s).slice(5,7)+'/'+String(s).slice(0,4):''}
    function num(x){var n=parseFloat(String(x||'').replace(/\s/g,'').replace(',','.'));return isFinite(n)&&n>=0?Math.round(n*100)/100:null}
    function nid(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function players(){var P=(DB.peek&&DB.peek().players)||{};return P}
    function regOf(p){return (p&&p.data&&Array.isArray(p.data.__reg))?p.data.__reg.filter(function(x){return x&&!x.deleted}):[]}
    function planOf(p){return regOf(p).filter(function(x){return x.t==='plan'})[0]||null}
    function paysOf(p){return regOf(p).filter(function(x){return x.t==='p'}).sort(function(a,b){return (a.d||'')<(b.d||'')?1:-1})}
    /* échéances dues à ce jour : liste de {d,m} */
    function dues(pl,td){
      if(!pl||!pl.debut||!pl.montant)return [];
      var out=[],d0=new Date(pl.debut+'T12:00:00');if(isNaN(d0))return [];
      if(pl.mode==='mois'){var j=Math.max(1,Math.min(28,pl.jour||d0.getDate()||1)),y=d0.getFullYear(),mo=d0.getMonth();
        for(var i=0;i<600;i++){var dt=new Date(y,mo+i,j,12),s=ymd(dt);if(s<pl.debut)continue;if(s>td)break;if(pl.fin&&s>pl.fin)break;out.push({d:s,m:pl.montant})}}
      else if(pl.mode==='forfait'){var n=Math.max(1,Math.min(36,pl.n||1)),each=Math.round(pl.montant/n*100)/100;
        for(var k=0;k<n;k++){var dt2=new Date(d0.getFullYear(),d0.getMonth()+k,Math.min(28,d0.getDate()),12),s2=ymd(dt2);if(s2>td)break;out.push({d:s2,m:k===n-1?Math.round((pl.montant-each*(n-1))*100)/100:each})}}
      return out}
    function nextDue(pl,td){
      if(!pl||!pl.debut||!pl.montant)return null;var d0=new Date(pl.debut+'T12:00:00');if(isNaN(d0))return null;
      if(pl.mode==='mois'){var j=Math.max(1,Math.min(28,pl.jour||d0.getDate()||1));for(var i=0;i<600;i++){var s=ymd(new Date(d0.getFullYear(),d0.getMonth()+i,j,12));if(s>td&&s>=pl.debut){if(pl.fin&&s>pl.fin)return null;return s}}}
      else if(pl.mode==='forfait'){var n=Math.max(1,Math.min(36,pl.n||1));for(var k=0;k<n;k++){var s2=ymd(new Date(d0.getFullYear(),d0.getMonth()+k,Math.min(28,d0.getDate()),12));if(s2>td)return s2}}
      return null}
    /* état d'une personne : {mode, recu, du, retard, depuis, prochain, mois, annee} */
    function etat(p,td){
      td=td||today();var pl=planOf(p),P=paysOf(p),recu=0,mois=0,an=0;
      P.forEach(function(x){recu+=x.m||0;if((x.d||'').slice(0,7)===td.slice(0,7))mois+=x.m||0;if((x.d||'').slice(0,4)===td.slice(0,4))an+=x.m||0});
      var D=dues(pl,td),du=0,depuis='',cum=0;D.forEach(function(e){du+=e.m});
      var paid=recu;D.forEach(function(e){cum+=e.m;if(!depuis&&cum-paid>0.004)depuis=e.d});
      var retard=Math.max(0,Math.round((du-recu)*100)/100);
      return {pl:pl,mode:pl?pl.mode:'',recu:Math.round(recu*100)/100,du:Math.round(du*100)/100,retard:retard,depuis:retard>0?depuis:'',prochain:nextDue(pl,td),mois:mois,annee:an,n:P.length}}
    /* signal d'accueil */
    window.regLate=function(){try{var out=[],P=players(),td=today();Object.keys(P).forEach(function(id){var p=P[id];if(!p||p.deleted||!p.data)return;var e=etat(p,td);if(e.retard>0&&(e.mode==='mois'||e.mode==='forfait'))out.push({pid:id,name:String(p.data['f-nom']||'Sans nom'),retard:e.retard,depuis:e.depuis,days:Math.max(0,Math.floor((Date.parse(td+'T12:00:00')-Date.parse(e.depuis+'T12:00:00'))/864e5))})});return out}catch(e){return []}};
    window.regState=etat;
    function save(id){var p=players()[id];if(p)p.updated=Date.now();DB.touch()}
    function putEntry(id,o){var p=players()[id];if(!p||!p.data)return;o.upd=nowIso();if(!o.at)o.at=o.upd;var a=(p.data.__reg=Array.isArray(p.data.__reg)?p.data.__reg:[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);save(id)}
    function delEntry(id,eid){var p=players()[id];if(!p||!p.data)return;var a=p.data.__reg||[],i=a.findIndex(function(x){return x.id===eid});if(i>=0){a[i]={id:eid,deleted:true,at:nowIso(),upd:nowIso()};save(id)}}
    function css(){if($x('rg-css'))return;var st=document.createElement('style');st.id='rg-css';
      st.textContent='#reg{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#reg .rg-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}#reg .rg-top h2{margin:0;font-size:18px;flex:1}'+
      '#reg button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}#reg button.rg-p{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}#reg button.rg-s{min-height:36px;font-size:13px;padding:0 10px}'+
      '#reg .rg-body{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#reg .rg-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:12px;margin:0 0 10px}#reg .rg-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#reg .rg-grow{flex:1;min-width:0}'+
      '#reg .rg-mut{color:var(--muted,#5b6b7b);font-size:13px}#reg .rg-late{color:#b3261e;font-weight:700}#reg .rg-ok{color:#2e7d32;font-weight:700}'+
      '#reg input,#reg select,#reg textarea{font:inherit;font-size:15px;min-height:40px;border:1px solid var(--line2,#d2dae3);border-radius:8px;padding:4px 8px;max-width:100%;box-sizing:border-box;background:var(--surface,#fff);color:inherit}#reg label{display:block;font-size:13px;margin:8px 0 2px}'+
      '#reg .rg-tot{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}#reg .rg-tot b{display:block;font-size:20px}';
      document.head.appendChild(st)}
    function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
    function onKey(e){if(e.key==='Escape'){if(sel){sel='';msg='';render()}else close()}}
    function render(){if(!ov)return;var b=$x('rg-body'),h='';
      var P=players(),td=today();
      if(!sel){
        var rows=[],tm=0,ta=0;Object.keys(P).forEach(function(id){var p=P[id];if(!p||p.deleted||!p.data)return;var e=etat(p,td);tm+=e.mois;ta+=e.annee;if(e.pl)rows.push({id:id,name:String(p.data['f-nom']||'Sans nom'),e:e})});
        rows.sort(function(a,b){return (b.e.retard>0)-(a.e.retard>0)||a.name.localeCompare(b.name)});
        h+='<div class="rg-tot"><div class="rg-card"><span class="rg-mut">Reçu ce mois-ci</span><b>'+eur(tm)+'</b></div><div class="rg-card"><span class="rg-mut">Reçu cette année</span><b>'+eur(ta)+'</b></div></div>';
        h+='<p class="rg-mut" style="margin:0 0 10px">Registre privé : la personne ne voit rien de ces données. Rien n’est prélevé, aucune facture n’est émise : l’appli te sert de mémoire. Les montants reçus sont ceux que tu enregistres ici.</p>';
        h+='<div class="rg-row" style="margin:0 0 10px"><button type="button" class="rg-p" data-rg="add">Ajouter une personne</button></div>';
        if(msg)h+='<p role="status">'+esc(msg)+'</p>';
        if(!rows.length)h+='<p>Aucun règlement suivi pour l’instant. « Ajouter une personne » pour commencer.</p>';
        rows.forEach(function(r){var e=r.e,st=e.mode==='stripe'?'<span class="rg-mut">Suivi dans Stripe</span>':e.mode==='seance'?'<span class="rg-mut">À la séance · '+e.n+' règlement'+(e.n>1?'s':'')+' enregistré'+(e.n>1?'s':'')+'</span>':e.retard>0?'<span class="rg-late">En retard : '+eur(e.retard)+' depuis le '+fd(e.depuis)+'</span>':'<span class="rg-ok">À jour</span>'+(e.prochain?' <span class="rg-mut">· prochaine échéance le '+fd(e.prochain)+'</span>':'');
          h+='<div class="rg-card"><div class="rg-row"><div class="rg-grow"><b>'+esc(r.name)+'</b> <span class="rg-mut">· '+esc(MODES[e.mode]||'')+(e.pl&&e.pl.montant&&e.mode!=='stripe'?' · '+eur(e.pl.montant)+(e.mode==='mois'?' par mois':e.mode==='seance'?' par séance':''):'')+'</span><br>'+st+'</div><button type="button" class="rg-s" data-rg="open" data-id="'+esc(r.id)+'">Ouvrir</button></div></div>'});
      }else{
        var p=P[sel];if(!p||!p.data){sel='';return render()}var e2=etat(p,td),pl=e2.pl||{mode:'mois',montant:'',n:3,jour:'',debut:td,fin:'',note:''},pays=paysOf(p);
        h+='<p><button type="button" class="rg-s" data-rg="back">‹ Tous les règlements</button></p><h3 style="margin:0 0 6px">'+esc(p.data['f-nom']||'Sans nom')+'</h3>';
        if(msg)h+='<p role="status">'+esc(msg)+'</p>';
        if(e2.mode==='mois'||e2.mode==='forfait')h+='<div class="rg-card"><b>'+(e2.retard>0?'<span class="rg-late">En retard : '+eur(e2.retard)+' depuis le '+fd(e2.depuis)+'</span>':'<span class="rg-ok">À jour</span>')+'</b><br><span class="rg-mut">Dû à ce jour '+eur(e2.du)+' · reçu '+eur(e2.recu)+(e2.prochain?' · prochaine échéance le '+fd(e2.prochain):'')+'</span></div>';
        h+='<div class="rg-card"><b>Formule</b><label for="rg-mode">Type</label><select id="rg-mode">'+Object.keys(MODES).map(function(k){return '<option value="'+k+'"'+(pl.mode===k?' selected':'')+'>'+MODES[k]+'</option>'}).join('')+'</select>'+
          '<div id="rg-f-montant"><label for="rg-montant" id="rg-lmontant">Montant (€)</label><input id="rg-montant" inputmode="decimal" value="'+esc(pl.montant===''?'':String(pl.montant).replace('.',','))+'"></div>'+
          '<div id="rg-f-n"><label for="rg-n">Nombre d’échéances mensuelles</label><input id="rg-n" type="number" min="1" max="36" value="'+esc(pl.n||3)+'"></div>'+
          '<div id="rg-f-jour"><label for="rg-jour">Jour du mois (1 à 28)</label><input id="rg-jour" type="number" min="1" max="28" value="'+esc(pl.jour||'')+'"></div>'+
          '<div id="rg-f-debut"><label for="rg-debut">Première échéance</label><input id="rg-debut" type="date" value="'+esc(pl.debut||td)+'"></div>'+
          '<div id="rg-f-fin"><label for="rg-fin">Fin (facultatif)</label><input id="rg-fin" type="date" value="'+esc(pl.fin||'')+'"></div>'+
          '<label for="rg-note">Note (facultatif)</label><input id="rg-note" maxlength="200" style="width:100%" value="'+esc(pl.note||'')+'"><div class="rg-row" style="margin-top:10px"><button type="button" class="rg-p" data-rg="saveplan">Enregistrer la formule</button>'+(e2.pl?'<button type="button" data-rg="delplan">Ne plus suivre cette personne</button>':'')+'</div></div>';
        h+='<div class="rg-card"><b>Règlements reçus</b><div class="rg-row" style="margin-top:6px"><div><label for="rg-pd">Reçu le</label><input id="rg-pd" type="date" value="'+td+'"></div><div><label for="rg-pm">Montant (€)</label><input id="rg-pm" inputmode="decimal" style="width:110px"></div><div><label for="rg-pmoy">Moyen</label><select id="rg-pmoy">'+Object.keys(MOY).map(function(k){return '<option value="'+k+'">'+MOY[k]+'</option>'}).join('')+'</select></div></div>'+
          '<label for="rg-pref">N° de facture (facultatif, saisi depuis ton logiciel)</label><input id="rg-pref" maxlength="40"><div class="rg-row" style="margin-top:8px"><button type="button" class="rg-p" data-rg="addpay">Enregistrer ce règlement</button></div>';
        if(pays.length)h+='<div style="margin-top:10px">'+pays.map(function(x){return '<div class="rg-row" style="border-top:1px solid var(--line,#e3e8ee);padding:6px 0"><span class="rg-grow">'+fd(x.d)+' · <b>'+eur(x.m)+'</b> · '+esc(MOY[x.moy]||'')+(x.ref?' · facture '+esc(x.ref):'')+'</span><button type="button" class="rg-s" data-rg="delpay" data-eid="'+esc(x.id)+'">Supprimer</button></div>'}).join('')+'</div>';
        else h+='<p class="rg-mut" style="margin:8px 0 0">Aucun règlement enregistré.</p>';
        h+='</div>';
      }
      b.innerHTML=h;
      var m=$x('rg-mode');if(m){showFields();m.onchange=showFields}
    }
    function showFields(){var m=($x('rg-mode')||{}).value,show=function(id,on){var e=$x(id);if(e)e.hidden=!on};
      show('rg-f-montant',m!=='stripe');show('rg-f-n',m==='forfait');show('rg-f-jour',m==='mois');show('rg-f-debut',m==='mois'||m==='forfait');show('rg-f-fin',m==='mois');
      var l=$x('rg-lmontant');if(l)l.textContent=m==='forfait'?'Montant total du forfait (€)':m==='seance'?'Prix d’une séance (€)':'Montant par mois (€)'}
    function onClick(e){var b=e.target.closest('[data-rg]');if(!b)return;var a=b.dataset.rg;
      if(a==='close'){close();return}
      if(a==='back'){sel='';msg='';render();return}
      if(a==='open'){sel=b.dataset.id;msg='';render();return}
      if(a==='add'){if(window.adnFind)window.adnFind({title:'Suivre les règlements de qui ?',pick:function(id){sel=id;msg='';render()}});return}
      if(!sel)return;
      if(a==='saveplan'){var mode=$x('rg-mode').value,mt=mode==='stripe'?0:num($x('rg-montant').value);
        if(mode!=='stripe'&&(mt===null||mt<=0)){msg='Indique un montant.';render();return}
        var o={id:'plan',t:'plan',mode:mode,montant:mt||0,note:String($x('rg-note').value||'').slice(0,200)};
        if(mode==='forfait'||mode==='mois'){var db=$x('rg-debut').value;if(!/^\d{4}-\d{2}-\d{2}$/.test(db)){msg='Indique la date de la première échéance.';render();return}o.debut=db}
        if(mode==='forfait')o.n=Math.max(1,Math.min(36,parseInt($x('rg-n').value,10)||1));
        if(mode==='mois'){var j=parseInt($x('rg-jour').value,10);o.jour=j>=1&&j<=28?j:0;var fi=$x('rg-fin').value;if(/^\d{4}-\d{2}-\d{2}$/.test(fi))o.fin=fi}
        var old=planOf(players()[sel]);if(old&&old.at)o.at=old.at;putEntry(sel,o);msg='Formule enregistrée.';render();return}
      if(a==='delplan'){if(!confirm('Ne plus suivre les règlements de cette personne ? Les règlements enregistrés sont supprimés avec elle.'))return;var P2=regOf(players()[sel]);P2.forEach(function(x){delEntry(sel,x.id)});sel='';msg='Suivi supprimé.';render();return}
      if(a==='addpay'){var m=num($x('rg-pm').value),d=$x('rg-pd').value;if(m===null||m<=0||!/^\d{4}-\d{2}-\d{2}$/.test(d)){msg='Indique la date et le montant reçus.';render();return}
        putEntry(sel,{id:nid(),t:'p',d:d,m:m,moy:$x('rg-pmoy').value,ref:String($x('rg-pref').value||'').slice(0,40)});msg='Règlement enregistré.';render();return}
      if(a==='delpay'){if(!confirm('Supprimer ce règlement ?'))return;delEntry(sel,b.dataset.eid);msg='Règlement supprimé.';render();return}
    }
    function open(){
      if(ov)return;css();sel='';msg='';
      ov=document.createElement('div');ov.id='reg';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Règlements');
      ov.innerHTML='<div class="rg-top"><h2>Règlements</h2><button type="button" data-rg="close">Fermer</button></div><div class="rg-body" id="rg-body"></div>';
      document.body.appendChild(ov);document.addEventListener('keydown',onKey);ov.addEventListener('click',onClick);render()}
    window.regOpen=open;
    window.regOpenFor=function(id){open();if(players()[id]){sel=id;render()}};
  })();
