  /* =====================================================================
     PLANNING DE LA SEMAINE (5.12.72, demandé par Darius le 19/11/2026) : l'athlète reçoit un lien vers une page autonome /planning/ qui affiche sa semaine
     (travail ou études, entraînement physique, entraînement technique, exercice mental, repos, compétition). Darius construit les plans dans le dossier :
     une « Semaine normale » et des semaines de préparation de compétition (plusieurs versions étiquetées). Rappels (.ics) des exercices mentaux seulement si Darius
     les active pour ce plan. Données : PS().__planning = [{id, n, k:'n'|'c', r:bool, d:[7 listes de créneaux [début, fin, type, texte]], at, upd, deleted?}],
     fusionnées par id. Un seul lien par athlète (PS().__planlien = {id, k, rt, at}) : le plan est publié chiffré (AES-GCM, clé dans le lien après le « # », jamais lue par le serveur)
     dans une boîte de planning (POST {h,pl:1}, PUT ?plan=1 avec le jeton de lecture, GET ?plan=1 par l'athlète, functions/api/box/[id].js) ; chaque modification publiée remplace le contenu
     et le même lien affiche la nouvelle version. Valable 365 jours après la dernière publication. Aucun nom dans le lien ni sur le serveur. Page autonome : coaching-tools/planning/page.js (générée par build.py).
     ===================================================================== */
  (function(){
    var ov=null,view='list',cur=null,day=0,msg='',pick={},ok=false;
    var DAYS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
    var KINDS=[['tw','Travail ou études'],['ph','Entraînement physique'],['te','Entraînement technique'],['me','Exercice mental'],['re','Repos'],['co','Compétition']];
    var COL={tw:'#5b6b7c',ph:'#c0561e',te:'#256a9c',me:'#6a3fb5',re:'#2f8a57',co:'#b3262e'};
    /* 5.12.195 : dans l'espace des coachs, les plans sont rangés par athlète (window.planStore) ; chez Darius, dans le dossier ouvert. */
    function PS(){return typeof window.planStore==='function'?window.planStore():store}
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function nowIso(){return new Date().toISOString()}
    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
    function list(){return (PS().__planning||[]).filter(function(x){return !x.deleted}).sort(function(a,b){return (a.k===b.k?(a.at<b.at?-1:1):(a.k==='n'?-1:1))})}
    function get(id){return (PS().__planning||[]).filter(function(x){return x.id===id&&!x.deleted})[0]}
    function put(o){o.upd=nowIso();var a=(PS().__planning=PS().__planning||[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);saveStore()}
    function blank(k,n){return {id:'pl'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:n,k:k,r:false,d:[[],[],[],[],[],[],[]],at:nowIso()}}
    /* 5.12.82 : programme sur plusieurs semaines (demande de Darius) : PS().__planprog = {start:'AAAA-MM-JJ' (un lundi), w:[identifiants de plans, dans l'ordre, répétables], upd, dep?}.
       Déposé chiffré dans l'espace de l'athlète suivi (emplacement « plan » des documents, voir practitioner-access.js), modifiable à tout moment. */
    function prog(){var g=PS().__planprog;if(!g||typeof g!=='object')g={start:'',w:[]};if(!Array.isArray(g.w))g.w=[];return g}
    function progPut(g){g.upd=nowIso();PS().__planprog=g;saveStore()}
    function monday(ymd){var d=ymd?new Date(ymd+'T12:00:00'):new Date();if(isNaN(d))d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function dLabel(ymd,add){var d=new Date(ymd+'T12:00:00');d.setDate(d.getDate()+(add||0));return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}
    function clean(p){return {n:p.n,k:p.k,r:p.r?1:0,d:p.d.map(function(d){return d.filter(function(x){return /^\d\d:\d\d$/.test(x[0])}).map(function(x){return [x[0],x[1]||'',x[2],x[3]||'']})})}}
    /* contenu déposé dans l'espace : le programme s'il existe, sinon les plans cochés (comme le lien) */
    window.planPayload=function(){var g=prog(),w=g.w.map(get).filter(Boolean),L=list().filter(function(p){return pick[p.id]!==false});
      if(w.length&&g.start)return {v:2,start:g.start,w:w.map(clean),p:[]};
      return L.length?{v:2,start:'',w:[],p:L.map(clean)}:null};
    window.planDirty=function(at){if(!at)return true;var g=PS().__planprog;return list().some(function(p){return (p.upd||'')>at})||(PS().__planning||[]).some(function(p){return p.deleted&&(p.upd||'')>at})||!!(g&&(g.upd||'')>at)};
    function progHtml(L){
      var g=prog(),h='<div class="pl-card"><b>Programme sur plusieurs semaines</b><p class="pl-note">Choisis le lundi de départ, puis la semaine à suivre pour chaque semaine du programme (une même semaine peut revenir plusieurs fois). Dans son espace, l’athlète voit la semaine en cours et peut regarder les autres.</p>';
      h+='<div class="pl-row"><label for="pl-start">Début (lundi)</label><input type="date" id="pl-start" value="'+esc(g.start)+'"></div>';
      g.w.forEach(function(id,i){var st=g.start?' · du '+dLabel(g.start,7*i)+' au '+dLabel(g.start,7*i+6):'';
        h+='<div class="pl-row"><b style="min-width:92px">Semaine '+(i+1)+'</b><select data-pl="pw" data-i="'+i+'" aria-label="Plan de la semaine '+(i+1)+'" style="flex:1;min-width:150px">'+L.map(function(p){return '<option value="'+p.id+'"'+(p.id===id?' selected':'')+'>'+esc(p.n)+'</option>'}).join('')+(get(id)?'':'<option value="" selected>(plan supprimé)</option>')+'</select><span class="pl-note" style="margin:0">'+esc(st)+'</span>'+
          '<button data-pl="pup" data-i="'+i+'" aria-label="Monter"'+(i?'':' disabled')+'>↑</button><button data-pl="pdown" data-i="'+i+'" aria-label="Descendre"'+(i<g.w.length-1?'':' disabled')+'>↓</button><button data-pl="prm" data-i="'+i+'">Supprimer</button></div>'});
      h+='<div class="pl-row"><button data-pl="padd">Ajouter une semaine</button>'+(g.w.length?'<button data-pl="pclear">Vider le programme</button>':'')+'</div>';
      if(window.afPlanDeposit)h+='<div class="pl-row"><button class="pr" data-pl="dep">Déposer dans son espace (athlète suivi)</button></div>';
      var gi=window.afPlanGroupInfo&&window.afPlanGroupInfo();if(gi)h+='<div class="pl-row"><button class="pr" data-pl="depg">Déposer à tout le groupe « '+esc(gi.team)+' » ('+gi.n+')</button></div>';
      var retry=window.afPlanGroupRetryLabel&&window.afPlanGroupRetryLabel();
      if(retry)h+='<button data-pl="retrygroup">'+esc(retry)+'</button>';
      return h+'</div>';
    }
    function css(){
      if($x('pl-css'))return;var st=document.createElement('style');st.id='pl-css';
      st.textContent='#planning{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#planning .pl-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}#planning .pl-top h2{margin:0;font-size:18px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '#planning button,#planning select,#planning input{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;padding:0 10px;box-sizing:border-box}#planning button{font-weight:600;cursor:pointer}'+
      '#planning button.pr{background:#256a9c;border-color:#256a9c;color:#fff}#planning button.on{background:#256a9c;border-color:#256a9c;color:#fff}'+
      '#planning .pl-body{flex:1;overflow:auto;padding:14px;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}#planning .pl-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:12px;margin:0 0 10px}'+
      '#planning .pl-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 8px}#planning .pl-days{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}#planning .pl-days button{min-width:44px;padding:0 8px}'+
      '#planning .pl-slot{display:grid;grid-template-columns:auto auto 1fr;gap:6px;border-left:5px solid;border-radius:6px;padding:6px 6px 6px 8px;margin:0 0 8px;background:var(--surface,#fff);border-top:1px solid var(--line,#e3e8ee);border-right:1px solid var(--line,#e3e8ee);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#planning .pl-slot .w{grid-column:1/-1;display:flex;gap:6px}#planning .pl-slot .w input{flex:1;min-width:0}#planning .pl-note{font-size:13px;color:var(--muted,#51606f);margin:0 0 10px}#planning .pl-msg{font-size:13px;margin:8px 0;color:#256a9c}';
      document.head.appendChild(st);
    }
    function summary(p){var n=0;p.d.forEach(function(d){n+=d.length});return n+' créneau'+(n>1?'x':'')+(p.r?' · rappels activés':'')}
    function listHtml(){
      var L=list(),h='';
      h+='<p class="pl-note">Une page « Ma semaine » pour '+esc(dossier()||'l’athlète')+' : sa semaine normale et ses semaines de préparation de compétition. Un seul lien par athlète : quand tu modifies un plan et que tu cliques « Mettre à jour », il voit la nouvelle version. Le plan est stocké chiffré, la clé est dans le lien.</p>';
      L.forEach(function(p){h+='<div class="pl-card"><div class="pl-row"><b style="flex:1;min-width:0">'+esc(p.n)+'</b><span class="pl-note" style="margin:0">'+(p.k==='c'?'Compétition':'Semaine normale')+'</span></div><div class="pl-note">'+summary(p)+'</div><div class="pl-row"><button data-pl="edit" data-id="'+p.id+'">Modifier</button><button data-pl="dup" data-id="'+p.id+'">Dupliquer</button><button data-pl="del" data-id="'+p.id+'">Supprimer</button></div></div>'});
      if(!L.length)h+='<p class="pl-note">Aucun plan pour l’instant.</p>';
      h+='<div class="pl-row"><button class="pr" data-pl="new" data-k="n">Nouvelle semaine normale</button><button data-pl="new" data-k="c">Nouvelle semaine de compétition</button></div>';
      if(L.length)h+=progHtml(L);
      if(L.length){
        h+='<div class="pl-card"><b>Envoyer le lien</b><p class="pl-note">Choisis les plans à inclure.</p>';
        L.forEach(function(p){h+='<label class="pl-row" style="min-height:44px"><input type="checkbox" data-pl="pick" data-id="'+p.id+'"'+(pick[p.id]!==false?' checked':'')+'> '+esc(p.n)+'</label>'});
        var li=PS().__planlien;
        if(!li)h+='<label class="pl-row" style="min-height:44px"><input type="checkbox" id="pl-ok"'+(ok?' checked':'')+'> L’athlète (ou son représentant légal s’il est mineur) est d’accord pour recevoir ce planning.</label>';
        else h+='<p class="pl-note">'+(dirty()?'Modifications pas encore envoyées à l’athlète.':'L’athlète voit la version à jour.')+' Le lien reste le même : il suffit de mettre à jour.</p>';
        h+='<div class="pl-row"><button class="pr" data-pl="upd">'+(li?'Mettre à jour pour l’athlète':'Créer le lien')+'</button><button data-pl="send">Partager le lien</button><button data-pl="copy">Copier le lien</button><button data-pl="prev">Aperçu</button>'+(li?'<button data-pl="stop">Arrêter le partage</button>':'')+'</div></div>';
      }
      return h;
    }
    function slotHtml(s,i){
      var k=s[2];
      return '<div class="pl-slot" style="border-left-color:'+(COL[k]||'#888')+'"><input type="time" data-pl="s" data-i="'+i+'" value="'+esc(s[0])+'" aria-label="Début"><input type="time" data-pl="e" data-i="'+i+'" value="'+esc(s[1])+'" aria-label="Fin">'+
      '<select data-pl="k" data-i="'+i+'" aria-label="Type">'+KINDS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===k?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+
      '<div class="w"><input type="text" maxlength="120" data-pl="t" data-i="'+i+'" value="'+esc(s[3])+'" placeholder="Précision (facultatif)" aria-label="Précision"><button data-pl="rm" data-i="'+i+'" aria-label="Supprimer le créneau">Supprimer</button></div></div>';
    }
    function editHtml(){
      var p=get(cur);if(!p)return '';
      var h='<div class="pl-row"><input type="text" id="pl-n" maxlength="60" value="'+esc(p.n)+'" aria-label="Nom du plan" style="flex:1;min-width:160px"><select id="pl-k" aria-label="Type de plan"><option value="n"'+(p.k==='n'?' selected':'')+'>Semaine normale</option><option value="c"'+(p.k==='c'?' selected':'')+'>Semaine de compétition</option></select></div>';
      h+='<label class="pl-row" style="min-height:44px"><input type="checkbox" id="pl-r"'+(p.r?' checked':'')+'> Rappels des exercices mentaux (fichier à ajouter à l’agenda, à activer si l’athlète est assez mûr)</label>';
      h+='<div class="pl-days">'+DAYS.map(function(d,i){return '<button data-pl="day" data-i="'+i+'" class="'+(i===day?'on':'')+'" title="'+d+'">'+d.slice(0,3)+(p.d[i].length?' ('+p.d[i].length+')':'')+'</button>'}).join('')+'</div>';
      h+='<h3 style="margin:0 0 8px">'+DAYS[day]+'</h3>';
      p.d[day].forEach(function(s,i){h+=slotHtml(s,i)});
      h+='<div class="pl-row"><button class="pr" data-pl="add">Ajouter un créneau</button><select id="pl-cp" aria-label="Copier ce jour vers"><option value="">Copier ce jour vers…</option>'+DAYS.map(function(d,i){return i===day?'':'<option value="'+i+'">'+d+'</option>'}).join('')+'<option value="w">Tous les jours</option></select><button data-pl="copyday">Copier</button></div>';
      return h;
    }
    function render(){
      if(!ov)return;
      var body=view==='list'?listHtml():editHtml();
      ov.innerHTML='<div class="pl-top"><button data-pl="'+(view==='list'?'quit':'back')+'">'+(view==='list'?'Fermer':'‹ Plans')+'</button><h2>Planning de la semaine'+(dossier()?' · '+esc(dossier()):'')+'</h2></div><div class="pl-body">'+body+(msg?'<p class="pl-msg" role="status">'+esc(msg)+'</p>':'')+'</div>';
    }
    /* publication : un seul lien par athlète, le contenu chiffré est remplacé à chaque mise à jour */
    function b64u(u){var x='',a=new Uint8Array(u);for(var i=0;i<a.length;i++)x+=String.fromCharCode(a[i]);return btoa(x).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
    function unb64u(t){t=String(t).replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';var x=atob(t),a=new Uint8Array(x.length);for(var i=0;i<x.length;i++)a[i]=x.charCodeAt(i);return a}
    function rnd(n){return b64u(crypto.getRandomValues(new Uint8Array(n)))}
    function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return [].map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
    function api(method,id,tok,body,q){var h={};if(tok)h['X-Read']=tok;if(body)h['Content-Type']='application/json';return fetch('/api/box/'+id+(q||''),{method:method,headers:h,body:body?JSON.stringify(body):undefined,cache:'no-store'})}
    function payload(){
      var L=list().filter(function(p){return pick[p.id]!==false});
      return {v:1,p:L.map(function(p){return {n:p.n,k:p.k,r:p.r?1:0,d:p.d.map(function(d){return d.filter(function(s){return /^\d\d:\d\d$/.test(s[0])}).map(function(s){return [s[0],s[1]||'',s[2],s[3]||'']})})}})};
    }
    function lienUrl(pl){return location.origin+'/planning/#'+pl.id+'.'+pl.k}
    function dirty(){var pl=PS().__planlien;if(!pl)return false;var last=pl.at||'';return list().some(function(p){return (p.upd||'')>last})||(PS().__planning||[]).some(function(p){return p.deleted&&(p.upd||'')>last})}
    function publish(){
      var o=payload();if(!o.p.length)return Promise.reject('Choisis au moins un plan.');
      var pl=PS().__planlien,mk=pl?Promise.resolve(pl):(function(){
        var n={id:rnd(16),k:rnd(32),rt:rnd(24)};
        return sha(n.rt).then(function(h){return api('POST',n.id,null,{h:h,pl:1})}).then(function(r){
          if(!r.ok)throw (r.status===503?'Service non configuré côté serveur.':r.status===429?'Trop de requêtes : réessaie dans quelques minutes.':'Création du lien impossible ('+r.status+').');
          n.at='';PS().__planlien=n;saveStore();return n});
      })();
      return mk.then(function(n){
        return crypto.subtle.importKey('raw',unb64u(n.k),'AES-GCM',false,['encrypt']).then(function(key){
          var iv=crypto.getRandomValues(new Uint8Array(12));
          return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify(o))).then(function(ct){return {iv:b64u(iv),ct:b64u(ct)}})})
        .then(function(sealed){return api('PUT',n.id,n.rt,sealed,'?plan=1')})
        .then(function(r){
          if(r.status===404||r.status===410){delete PS().__planlien;saveStore();throw 'Le lien précédent a expiré : relance, un nouveau lien sera créé.'}
          if(!r.ok)throw 'Publication impossible ('+r.status+').';
          n.at=nowIso();PS().__planlien=n;saveStore();return lienUrl(n)});
      },function(e){throw (typeof e==='string'?e:'Réseau indisponible : réessaie.')});
    }
    function withLink(fn){
      if(!ok&&!PS().__planlien){msg='Coche d’abord l’accord de l’athlète (ou de son représentant légal).';render();return}
      msg='Publication…';render();
      publish().then(function(u){msg='';fn(u)},function(e){msg=typeof e==='string'?e:'Publication impossible.';render()});
    }
    function onClick(e){
      var t=e.target.closest('button');if(!t)return;var a=t.dataset.pl;if(!a)return;var p=cur?get(cur):null;
      if(a==='quit'){close();return}
      if(a==='back'){view='list';cur=null;msg='';render();return}
      if(a==='new'){var n=blank(t.dataset.k,t.dataset.k==='n'?'Semaine normale':'Préparation de compétition');put(n);cur=n.id;day=0;view='edit';msg='';render();return}
      if(a==='edit'){cur=t.dataset.id;day=0;view='edit';msg='';render();return}
      if(a==='dup'){var o=get(t.dataset.id);if(o){var c=JSON.parse(JSON.stringify(o));c.id='pl'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);c.n=(o.n+' (copie)').slice(0,60);c.at=nowIso();put(c);msg='Plan dupliqué.';render()}return}
      if(a==='del'){var d=get(t.dataset.id);if(d&&confirm('Supprimer « '+d.n+' » ?')){put({id:d.id,deleted:true,at:d.at||nowIso()});msg='Plan supprimé.';render()}return}
      if(a==='day'){day=+t.dataset.i;render();return}
      if(a==='padd'){var g=prog(),L0=list();if(!L0.length)return;g.w.push(g.w.length&&get(g.w[g.w.length-1])?g.w[g.w.length-1]:L0[0].id);if(!g.start)g.start=monday();progPut(g);render();return}
      if(a==='prm'){var g1=prog();g1.w.splice(+t.dataset.i,1);progPut(g1);render();return}
      if(a==='pup'||a==='pdown'){var g2=prog(),i2=+t.dataset.i,j2=a==='pup'?i2-1:i2+1;if(j2<0||j2>=g2.w.length)return;var x2=g2.w[i2];g2.w[i2]=g2.w[j2];g2.w[j2]=x2;progPut(g2);render();return}
      if(a==='pclear'){if(confirm('Vider le programme ? Les plans restent dans la liste.')){var g3=prog();g3.w=[];progPut(g3);render()}return}
      if((a==='depg'||a==='retrygroup')&&window.afPlanDepositGroup){msg='Dépôt…';render();window.afPlanDepositGroup(a==='retrygroup').then(function(m){msg=m;render()});return}
      if(a==='dep'&&window.afPlanDeposit){msg='Dépôt…';render();window.afPlanDeposit().then(function(m){msg=m;render()});return}
      if(a==='add'&&p){var last=p.d[day].slice(-1)[0];p.d[day].push([last&&last[1]?last[1]:'18:00','','ph','']);put(p);render();return}
      if(a==='rm'&&p){p.d[day].splice(+t.dataset.i,1);put(p);render();return}
      if(a==='copyday'&&p){var to=$x('pl-cp').value;if(to==='')return;var src=JSON.parse(JSON.stringify(p.d[day]));
        if(to==='w'){for(var i=0;i<7;i++)if(i!==day)p.d[i]=JSON.parse(JSON.stringify(src))}else p.d[+to]=src;put(p);msg='Jour copié.';render();return}
      if(a==='upd')withLink(function(){msg=PS().__planlien?'Planning à jour pour l’athlète.':'';render()});
      if(a==='stop'){if(PS().__planlien&&confirm('Arrêter le partage ? Le lien actuel cessera de fonctionner.')){var li=PS().__planlien;api('DELETE',li.id,li.rt).catch(function(){});delete PS().__planlien;saveStore();ok=false;msg='Partage arrêté.';render()}return}
      if(a==='send')withLink(function(u){var text='Voici ta semaine (planning Mental Win) :';if(navigator.share){navigator.share({title:'Ma semaine',text:text,url:u}).catch(function(){})}else{copy(u)}});
      if(a==='copy')withLink(function(u){copy(u)});
      if(a==='prev')withLink(function(u){window.open(u,'_blank','noopener')});
    }
    function copy(u){try{navigator.clipboard.writeText(u).then(function(){msg='Lien copié.';render()},function(){msg='Copie impossible.';render()})}catch(e){msg='Copie impossible.';render()}}
    function onInput(e){
      var t=e.target,a=t.dataset&&t.dataset.pl,p=cur?get(cur):null;
      if(t.id==='pl-n'&&p){p.n=t.value.slice(0,60)||'Plan';put(p);return}
      if(!a||!p)return;var s=p.d[day][+t.dataset.i];
      if(a==='s'&&s)s[0]=t.value;else if(a==='e'&&s)s[1]=t.value;else if(a==='t'&&s)s[3]=t.value.slice(0,120);else return;
      put(p);
    }
    function onChange(e){
      var t=e.target,a=t.dataset&&t.dataset.pl,p=cur?get(cur):null;
      if(t.id==='pl-ok'){ok=t.checked;return}
      if(a==='pick'){pick[t.dataset.id]=t.checked;return}
      if(t.id==='pl-start'){var g=prog();g.start=t.value?monday(t.value):'';progPut(g);render();return}
      if(a==='pw'){var g4=prog();if(t.value){g4.w[+t.dataset.i]=t.value;progPut(g4);render()}return}
      if(t.id==='pl-k'&&p){p.k=t.value;put(p);return}
      if(t.id==='pl-r'&&p){p.r=t.checked;put(p);return}
      if(a==='k'&&p){var s=p.d[day][+t.dataset.i];if(s){s[2]=t.value;put(p);render()}}
    }
    function onKey(e){if(e.key==='Escape'&&!/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))close()}
    function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey);if(window.afRedrawExt)window.afRedrawExt()}
    function open(){
      if(ov)return;css();view='list';cur=null;msg='';ok=false;pick={};
      ov=document.createElement('div');ov.id='planning';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Planning de la semaine');
      document.body.appendChild(ov);ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);ov.addEventListener('change',onChange);document.addEventListener('keydown',onKey);
      if(!dossier()){ov.innerHTML='<div class="pl-top"><button data-pl="quit">Fermer</button><h2>Planning de la semaine</h2></div><div class="pl-body"><p class="pl-note">Ouvre d’abord un athlète : le planning est rangé dans son dossier.</p></div>';return}
      render();
    }
    window.planOpen=open;
  })();
