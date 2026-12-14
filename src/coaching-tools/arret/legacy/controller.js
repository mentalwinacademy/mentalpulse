  /* =====================================================================
     ARRÊT ET ADDICTIONS (tous espaces, pensé pour le cabinet) : suivi d'un arrêt ou d'une réduction (tabac, alcool, cannabis, écrans, jeux…), un produit à la fois.
     Onglets : Suivi (cible, consommation du jour, séances du protocole), Balance décisionnelle (avantages / coûts, importance et confiance), Envies (carnet),
     Plan de prévention de la rechute, Orienter (numéros d'aide). Trame de départ pour le praticien, niveau « Plausible » (entretien motivationnel, prévention de la rechute,
     carnet d'envies = éléments des approches cognitivo-comportementales ; aucun résultat promis). Aucun diagnostic, aucune posologie ni conseil médicamenteux.
     Données dans le dossier ouvert : store.__arret = entrées { id, k:'c' cible | 'j' jour | 'b' balance | 'e' envie | 'p' plan | 's' séance, at, upd, deleted? },
     fusionnées par id, jamais envoyées à l'IA. Demandé par Darius le 2026-10-24.
     ===================================================================== */
  (function(){
    var ov=null,tab='s',msg='',edBal=false;
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
    function nid(){return 'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function nowIso(){return new Date().toISOString()}
    function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function act(k){return (store.__arret||[]).filter(function(x){return !x.deleted&&x.k===k})}
    function one(k){return act(k).sort(function(a,b){return (a.upd||'')<(b.upd||'')?1:-1})[0]||null}
    function byId(id){return (store.__arret||[]).filter(function(x){return x.id===id&&!x.deleted})[0]}
    function put(o){o.upd=nowIso();if(!o.at)o.at=o.upd;var a=(store.__arret=store.__arret||[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);saveStore()}
    function del(id){var a=store.__arret||[],i=a.findIndex(function(x){return x.id===id});if(i>=0){a[i]={id:id,deleted:true,at:nowIso(),upd:nowIso()};saveStore()}}
    function dstr(x){try{return new Date(x.length===10?x+'T12:00:00':x).toLocaleDateString('fr-FR')}catch(e){return ''}}
    function val(id){var e=$x(id);return e?e.value:''}
    function num(id,d,mx){var n=parseFloat(String(val(id)).replace(',','.'));return isNaN(n)?d:Math.max(0,Math.min(mx||100000,n))}
    function css(){
      if($x('ar-css'))return;
      var st=document.createElement('style');st.id='ar-css';
      st.textContent='#arret{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#arret .ar-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#arret .ar-top h2{margin:0;font-size:18px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '#arret button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}'+
      '#arret button.ar-p{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}'+
      '#arret button.ar-s{min-height:36px;font-size:13px;padding:0 10px}'+
      '#arret .ar-tabs{display:flex;gap:6px;padding:8px 14px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee);overflow-x:auto}'+
      '#arret .ar-tabs button{flex:0 0 auto;min-height:40px}#arret .ar-tabs button[aria-pressed=true]{background:var(--accent,#1f6feb);color:#fff;border-color:transparent}'+
      '#arret .ar-body{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#arret .ar-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 12px;margin:8px 0}'+
      '#arret .ar-note{color:var(--muted,#5c6b7a);font-size:13px;margin:6px 0}'+
      '#arret .ar-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#arret .ar-grow{flex:1;min-width:0}'+
      '#arret input[type=text],#arret input[type=number],#arret input[type=date],#arret select,#arret textarea{width:100%;box-sizing:border-box;border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:10px;font:inherit;background:var(--surface,#fff);color:inherit;min-height:44px}'+
      '#arret textarea{min-height:70px;resize:vertical}#arret input[type=range]{width:100%}'+
      '#arret label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}'+
      '#arret .ar-big{font-size:40px;font-weight:700;text-align:center;margin:4px 0;font-variant-numeric:tabular-nums}'+
      '#arret .ar-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
      '#arret .ar-ok{color:#1b7a3a;font-size:13px}#arret h3{font-size:14px;margin:16px 0 4px}#arret a{color:inherit}';
      document.head.appendChild(st);
    }
    function head(){return (dossier()?'':'<p class="ar-note">Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.</p>')+(msg?'<p class="ar-ok" role="status">'+esc(msg)+'</p>':'')}
    function rng(id,lab,v0,mx,hint){return '<label for="'+id+'">'+lab+' : <b id="'+id+'v">'+v0+'</b></label><input type="range" id="'+id+'" min="0" max="'+mx+'" step="'+(mx>10?5:1)+'" value="'+v0+'" data-ar-rng="'+id+'">'+(hint?'<div class="ar-note">'+hint+'</div>':'')}
    function ta(id,lab,v0,ph){return '<label for="'+id+'">'+lab+'</label><textarea id="'+id+'" maxlength="600" placeholder="'+esc(ph||'')+'">'+esc(v0||'')+'</textarea>'}
    function tx(id,lab,v0,ph){return '<label for="'+id+'">'+lab+'</label><input type="text" id="'+id+'" maxlength="160" value="'+esc(v0||'')+'" placeholder="'+esc(ph||'')+'">'}
    /* ---------- Suivi ---------- */
    function daysSince(d){if(!d)return null;var a=new Date(d+'T00:00:00'),n=new Date(today()+'T00:00:00');return Math.round((n-a)/864e5)}
    function viewS(){
      var c=one('c')||{},J=act('j').sort(function(a,b){return a.date<b.date?1:-1}),S=act('s').sort(function(a,b){return a.date<b.date?-1:1}),h='';
      var dj=c.dateArret?daysSince(c.dateArret):null,mode=c.objectif==='reduction'?'réduction':'arrêt';
      h+='<div class="ar-card">';
      if(c.produit){
        h+='<div class="ar-note"><b>'+esc(c.produit)+'</b> · objectif : '+mode+(c.dateArret?' depuis le '+dstr(c.dateArret):'')+(c.avant?' · départ : '+esc(c.avant)+' '+esc(c.unite||''):'')+'</div>';
        if(dj!=null&&dj>=0)h+='<div class="ar-big">'+dj+'</div><div class="ar-note" style="text-align:center">jour'+(dj>1?'s':'')+' depuis la date de '+(mode==='arrêt'?'l’arrêt':'départ')+'</div>';
        var last7=J.filter(function(j){var d=daysSince(j.date);return d!=null&&d>=0&&d<7});
        if(last7.length)h+='<div class="ar-note">'+(last7.length>1?'Moyenne des '+last7.length+' derniers jours notés':'Dernier jour noté')+' : <b>'+(Math.round(last7.reduce(function(s,j){return s+(j.qty||0)},0)/last7.length*10)/10).toString().replace('.',',')+'</b> '+esc(c.unite||'')+(c.avant?' (départ '+esc(c.avant)+')':'')+'</div>';
      }
      h+='<details'+(c.produit?'':' open')+'><summary><b>'+(c.produit?'Modifier la cible':'Définir la cible')+'</b></summary>'+
        tx('ar-prod','Produit ou habitude','' + (c.produit||''),'Ex. tabac, alcool, cannabis, écrans, jeux d’argent')+
        '<label for="ar-obj">Objectif</label><select id="ar-obj"><option value="arret"'+(c.objectif!=='reduction'?' selected':'')+'>Arrêt</option><option value="reduction"'+(c.objectif==='reduction'?' selected':'')+'>Réduction</option></select>'+
        '<div class="ar-g2"><div><label for="ar-date">Date d’arrêt ou de départ</label><input type="date" id="ar-date" value="'+esc(c.dateArret||'')+'"></div>'+
        '<div><label for="ar-nbs">Séances prévues</label><input type="number" id="ar-nbs" min="1" max="20" value="'+esc(c.nbs||3)+'"></div></div>'+
        '<div class="ar-g2"><div><label for="ar-avant">Quantité de départ (par jour)</label><input type="number" id="ar-avant" min="0" step="any" value="'+esc(c.avant||'')+'"></div>'+
        '<div><label for="ar-unite">Unité</label><input type="text" id="ar-unite" maxlength="30" value="'+esc(c.unite||'')+'" placeholder="cigarettes, verres, minutes…"></div></div>'+
        '<div class="ar-row" style="margin-top:10px"><button type="button" class="ar-p" data-ar="csave">Enregistrer la cible</button></div></details></div>';
      h+='<div class="ar-card"><b>Consommation du jour</b>'+
        '<div class="ar-g2"><div><label for="ar-jd">Date</label><input type="date" id="ar-jd" value="'+today()+'"></div><div><label for="ar-jq">Quantité'+(c.unite?' ('+esc(c.unite)+')':'')+'</label><input type="number" id="ar-jq" min="0" step="any" value="0"></div></div>'+
        tx('ar-jn','Note (facultatif)','','Ex. soirée difficile, envie forte à 17 h')+
        '<div class="ar-row" style="margin-top:10px"><button type="button" class="ar-p" data-ar="jsave">Noter</button></div>';
      J.slice(0,10).forEach(function(j){h+='<div class="ar-row ar-note"><span class="ar-grow"><b>'+dstr(j.date)+'</b> · '+j.qty+' '+esc(c.unite||'')+(j.note?' · '+esc(j.note):'')+'</span><button type="button" class="ar-s" data-ar="jdel" data-id="'+esc(j.id)+'">Supprimer</button></div>'});
      h+='</div>';
      h+='<div class="ar-card"><b>Séances du protocole</b> <span class="ar-note">'+S.length+' faite'+(S.length>1?'s':'')+(c.nbs?' sur '+c.nbs+' prévues':'')+'</span>';
      S.forEach(function(s,i){h+='<div class="ar-row ar-note"><span class="ar-grow"><b>Séance '+(i+1)+'</b> · '+dstr(s.date)+(s.note?' · '+esc(s.note):'')+'</span><button type="button" class="ar-s" data-ar="sdel" data-id="'+esc(s.id)+'">Supprimer</button></div>'});
      h+='<div class="ar-g2"><div><label for="ar-sd">Date</label><input type="date" id="ar-sd" value="'+today()+'"></div><div>'+tx('ar-sn','Note brève','','Ex. image d’envie, plan de rechute')+'</div></div>'+
        '<div class="ar-row" style="margin-top:10px"><button type="button" class="ar-s" data-ar="ssave">Ajouter la séance</button></div></div>';
      h+='<p class="ar-note">Test de référence selon le produit : Fagerström (tabac), AUDIT (alcool), CAST (cannabis), « Rapport à une habitude » pour le reste. Ils sont dans la liste des tests du dossier.</p>';
      return h;
    }
    /* ---------- Balance ---------- */
    function viewB(){
      var B=act('b').sort(function(a,b){return a.at<b.at?1:-1}),b0=B[0]||{},h='';
      h+='<p class="ar-note">Balance décisionnelle : poser sans juger ce que donne l’habitude et ce qu’elle coûte, puis ce que le changement apporte et demande. Importance et confiance servent de repère : la première oriente vers les valeurs, la seconde vers les petits pas. Trame de départ, niveau Plausible.</p>';
      h+=ta('ar-b1','Ce que me donne l’habitude (si je continue)',b0.a,'Ex. détente, pause, moment avec les autres')+ta('ar-b2','Ce qu’elle me coûte (si je continue)',b0.b,'Ex. santé, argent, sommeil, tensions')+
        ta('ar-b3','Ce que m’apporterait le changement',b0.c,'Ex. énergie, souffle, fierté, économies')+ta('ar-b4','Ce que le changement me demande ou me fait craindre',b0.d,'Ex. manque, irritabilité, perdre un moment de pause')+
        rng('ar-bi','Importance de changer',b0.imp!=null?b0.imp:5,10,'0 = pas important, 10 = très important')+rng('ar-bc','Confiance dans ma capacité à changer',b0.conf!=null?b0.conf:5,10,'0 = aucune, 10 = totale')+
        '<div class="ar-row" style="margin-top:12px"><button type="button" class="ar-p" data-ar="bsave">Enregistrer</button></div>';
      if(B.length)h+='<h3>Évolution</h3>'+B.slice(0,8).map(function(x){return '<div class="ar-row ar-note"><span class="ar-grow">'+dstr(x.at)+' · importance '+x.imp+' · confiance '+x.conf+'</span><button type="button" class="ar-s" data-ar="bdel" data-id="'+esc(x.id)+'">Supprimer</button></div>'}).join('');
      return h;
    }
    /* ---------- Envies ---------- */
    function viewE(){
      var E=act('e').sort(function(a,b){return a.at<b.at?1:-1}),h='';
      h+='<p class="ar-note">Carnet d’envies : à remplir juste après une envie. Il sert à repérer les déclencheurs et ce qui aide, pas à se juger.</p>';
      h+='<div class="ar-card"><div class="ar-g2"><div><label for="ar-ed">Date</label><input type="date" id="ar-ed" value="'+today()+'"></div><div>'+tx('ar-ee','Émotion ou état','','Ex. ennui, stress, fatigue')+'</div></div>'+
        tx('ar-et','Déclencheur (lieu, moment, personne, pensée)','','Ex. pause café au travail')+
        rng('ar-e0','Intensité de l’envie au départ',60,100,'0 = aucune, 100 = irrésistible')+
        tx('ar-ea','Ce que j’ai fait','','Ex. marche de 5 minutes, appel à un ami')+
        rng('ar-e1','Intensité de l’envie après',30,100)+
        '<label for="ar-er">Résultat</label><select id="ar-er"><option value="tenu">J’ai tenu</option><option value="cede">J’ai cédé</option></select>'+
        tx('ar-en','Ce que j’en retiens (facultatif)','','')+
        '<div class="ar-row" style="margin-top:10px"><button type="button" class="ar-p" data-ar="esave">Noter l’envie</button></div></div>';
      if(E.length){
        var t=E.filter(function(e){return e.res==='tenu'}).length;
        h+='<div class="ar-note">'+E.length+' envie'+(E.length>1?'s':'')+' notée'+(E.length>1?'s':'')+' · tenues : '+t+' ('+Math.round(100*t/E.length)+' %) · intensité moyenne '+Math.round(E.reduce(function(s,e){return s+(e.i0||0)},0)/E.length)+' → '+Math.round(E.reduce(function(s,e){return s+(e.i1||0)},0)/E.length)+'</div>';
        E.slice(0,12).forEach(function(e){h+='<div class="ar-card"><div class="ar-row"><span class="ar-grow"><b>'+dstr(e.date||e.at)+'</b> · '+(e.res==='tenu'?'tenu':'cédé')+' · '+e.i0+' → '+e.i1+'</span><button type="button" class="ar-s" data-ar="edel" data-id="'+esc(e.id)+'">Supprimer</button></div><div class="ar-note">'+(e.trig?'Déclencheur : '+esc(e.trig)+'. ':'')+(e.emo?'État : '+esc(e.emo)+'. ':'')+(e.did?'Action : '+esc(e.did)+'. ':'')+(e.note?esc(e.note):'')+'</div></div>'});
      }
      return h;
    }
    /* ---------- Plan de prévention de la rechute ---------- */
    function viewP(){
      var p=one('p')||{};
      return '<p class="ar-note">Plan de prévention de la rechute : préparer à l’avance. Un écart n’est pas une rechute : c’est une information sur un déclencheur ou une ressource manquante. Trame de départ, niveau Plausible.</p>'+
        ta('ar-p1','Mes raisons de changer (les miennes)',p.raisons,'Ex. voir mes enfants grandir, retrouver mon souffle')+
        ta('ar-p2','Mes situations à risque (lieux, moments, émotions, personnes)',p.risques,'Ex. soirées, fin de journée, disputes')+
        ta('ar-p3','Mes réponses prévues pour chacune',p.reponses,'Ex. surfer sur l’envie 5 minutes, quitter la pièce, boire un verre d’eau')+
        ta('ar-p4','Les personnes que je peux appeler',p.contacts,'Prénoms et rôle, pas de numéro de téléphone ici')+
        ta('ar-p5','Mes signaux d’alerte (ce qui précède un écart)',p.signaux,'Ex. sommeil court, stress, isolement')+
        ta('ar-p6','Si je fais un écart, je fais ceci',p.ecart,'Ex. je m’arrête là, je le note, j’appelle quelqu’un, je reprends mon plan dès le lendemain')+
        '<div class="ar-row" style="margin-top:12px"><button type="button" class="ar-p" data-ar="psave">Enregistrer le plan</button></div>'+
        '<p class="ar-note">Pour répéter une situation à risque en imagination : Imagerie, famille « Envie et rechute ». Pour surfer sur l’envie : même famille.</p>';
    }
    /* ---------- Orienter ---------- */
    function viewO(){
      return '<p class="ar-note">Quand l’accompagnement ne suffit pas, ou quand un sevrage physique est possible, orienter vers un médecin ou une structure spécialisée. Numéros à vérifier avant de les donner.</p>'+
        '<div class="ar-card"><ul style="margin:0;padding-left:18px">'+
        '<li><b>Tabac Info Service</b> : 3989</li>'+
        '<li><b>Alcool Info Service</b> : 0 980 980 930</li>'+
        '<li><b>Drogues Info Service</b> : 0 800 23 13 13</li>'+
        '<li><b>Joueurs Info Service</b> : 09 74 75 13 13</li>'+
        '<li><b>Consultation jeunes consommateurs (CJC)</b> et <b>CSAPA</b> : structures d’addictologie, adresses sur le site de Drogues Info Service</li>'+
        '<li><b>3114</b> : numéro national de prévention du suicide, si des idées de mort apparaissent</li>'+
        '<li><b>15</b> ou <b>112</b> : urgence (malaise, confusion, convulsions, sevrage sévère)</li></ul></div>'+
        '<div class="ar-card"><b>Quand orienter sans attendre</b><ul style="margin:6px 0 0;padding-left:18px">'+
        '<li>Alcool, benzodiazépines ou opiacés à forte dose : l’arrêt brutal peut être dangereux, avis médical avant tout arrêt.</li>'+
        '<li>Plusieurs tentatives d’arrêt sans succès, ou consommation en cas de risque (conduite, grossesse).</li>'+
        '<li>Détresse marquée, idées noires, ou troubles associés (dépression, anxiété, traumatisme).</li></ul></div>'+
        '<p class="ar-note">Cet outil ne remplace ni un avis médical ni un suivi addictologique, et ne donne aucun conseil de traitement médicamenteux.</p>';
    }
    function viewT(){
      return '<p class="ar-note">Les tests de repérage de cet espace sont dans la liste des tests du dossier (thème « Addictions et habitudes »). Un parcours « Arrêt et addictions » les regroupe dans l’ordre proposé.</p>'+
        '<div class="ar-card"><ol style="margin:0;padding-left:20px"><li>Repérer : Rapport à une habitude, puis Fagerström, AUDIT ou CAST selon le produit</li><li>Motivation : Importance et confiance</li><li>Émotions associées : Humeur et bien-être, Anxiété</li><li>Plan : cet outil (balance, carnet d’envies, plan de prévention)</li></ol></div>'+
        '<div class="ar-row"><button type="button" class="ar-p" data-ar="tests">Ouvrir les tests du dossier</button><button type="button" data-ar="copy">Copier un résumé</button></div>';
    }
    function summary(){
      var c=one('c')||{},L=['Arrêt et addictions · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')];
      if(c.produit)L.push('Cible : '+c.produit+' ('+(c.objectif==='reduction'?'réduction':'arrêt')+(c.dateArret?' depuis le '+dstr(c.dateArret):'')+(c.avant?', départ '+c.avant+' '+(c.unite||''):'')+')');
      var S=act('s').sort(function(a,b){return a.date<b.date?-1:1});if(S.length)L.push('Séances : '+S.map(function(s,i){return (i+1)+' ('+dstr(s.date)+')'}).join(', '));
      var B=act('b').sort(function(a,b){return a.at<b.at?-1:1});if(B.length)L.push('Importance / confiance : '+B.map(function(x){return x.imp+'/'+x.conf}).join(' → '));
      var E=act('e');if(E.length)L.push('Envies notées : '+E.length+', tenues '+E.filter(function(e){return e.res==='tenu'}).length);
      var p=one('p');if(p){if(p.risques)L.push('Situations à risque : '+p.risques);if(p.reponses)L.push('Réponses prévues : '+p.reponses);if(p.ecart)L.push('En cas d\'écart : '+p.ecart)}
      return L.join('\n');
    }
    function render(){
      var b=$x('ar-body');if(!b)return;
      var tabs=[['s','Suivi'],['b','Balance'],['e','Envies'],['p','Plan'],['o','Orienter'],['t','Parcours']];
      $x('ar-tabs').innerHTML=tabs.map(function(t){return '<button type="button" data-ar-tab="'+t[0]+'" aria-pressed="'+(tab===t[0])+'">'+t[1]+'</button>'}).join('');
      b.innerHTML=head()+(tab==='s'?viewS():tab==='b'?viewB():tab==='e'?viewE():tab==='p'?viewP():tab==='o'?viewO():viewT());
      msg='';
    }
    function needDossier(){if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.';render();return true}return false}
    function onClick(e){
      var t=e.target.closest&&e.target.closest('button');if(!t||!ov||!ov.contains(t))return;
      if(t.dataset.arClose){close();return}
      if(t.dataset.arTab){tab=t.dataset.arTab;render();return}
      var a=t.dataset.ar,id=t.dataset.id;if(!a)return;
      if(a==='tests'){close();location.hash='#/tests';return}
      if(a==='copy'){var s=summary();try{navigator.clipboard.writeText(s).then(function(){msg='Résumé copié.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}return}
      if(/del$/.test(a)){if(!confirm('Supprimer cette ligne ?'))return;del(id);render();return}
      if(needDossier())return;
      if(a==='csave'){var pr=val('ar-prod').trim();if(!pr){msg='Indique le produit ou l’habitude.';render();return}
        var c=one('c')||{id:'cible',k:'c'};c.produit=pr;c.objectif=val('ar-obj');c.dateArret=val('ar-date');c.nbs=Math.round(num('ar-nbs',3,20))||3;c.avant=val('ar-avant');c.unite=val('ar-unite').trim();c.id='cible';put(c);msg='Cible enregistrée.';render();return}
      if(a==='jsave'){var d=val('ar-jd')||today();put({id:nid(),k:'j',date:d,qty:num('ar-jq',0),note:val('ar-jn').trim()});msg='Noté.';render();return}
      if(a==='ssave'){put({id:nid(),k:'s',date:val('ar-sd')||today(),note:val('ar-sn').trim()});msg='Séance ajoutée.';render();return}
      if(a==='bsave'){put({id:nid(),k:'b',a:val('ar-b1').trim(),b:val('ar-b2').trim(),c:val('ar-b3').trim(),d:val('ar-b4').trim(),imp:num('ar-bi',5,10),conf:num('ar-bc',5,10)});msg='Balance enregistrée.';render();return}
      if(a==='esave'){put({id:nid(),k:'e',date:val('ar-ed')||today(),emo:val('ar-ee').trim(),trig:val('ar-et').trim(),i0:num('ar-e0',0,100),did:val('ar-ea').trim(),i1:num('ar-e1',0,100),res:val('ar-er'),note:val('ar-en').trim()});msg='Envie notée.';render();return}
      if(a==='psave'){var p=one('p')||{};p.id='plan';p.k='p';p.raisons=val('ar-p1').trim();p.risques=val('ar-p2').trim();p.reponses=val('ar-p3').trim();p.contacts=val('ar-p4').trim();p.signaux=val('ar-p5').trim();p.ecart=val('ar-p6').trim();put(p);msg='Plan enregistré.';render();return}
    }
    function onInput(e){var t=e.target;if(t.dataset&&t.dataset.arRng){var o=$x(t.dataset.arRng+'v');if(o)o.textContent=t.value}}
    function onKey(e){if(e.key==='Escape')close()}
    function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
    function open(){
      if(ov)return;css();tab='s';msg='';
      ov=document.createElement('div');ov.id='arret';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Arrêt et addictions');
      ov.innerHTML='<div class="ar-top"><h2>Arrêt et addictions'+(dossier()?' · '+esc(dossier()):'')+'</h2><button type="button" data-ar-close="1">Fermer</button></div><div class="ar-tabs" id="ar-tabs"></div><div class="ar-body" id="ar-body"></div>';
      document.body.appendChild(ov);document.addEventListener('keydown',onKey);
      ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);
      render();
    }
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-arret]');if(b){e.preventDefault();open()}});
    window.arretOpen=open;
  })();
