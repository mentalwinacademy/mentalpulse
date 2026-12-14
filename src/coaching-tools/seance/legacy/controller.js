  /* =====================================================================
     SÉANCE : outil pour garder l'attention sur la personne (tous espaces). Bouton « Séance » de l'en-tête → centre de séance (écran plein écran) :
     « Avant la séance » (fiche), « En séance » (chrono, repères horodatés en un appui, thèmes, alerte de fin), « Clôture » (note Données / Analyse / Plan,
     tâches, transcription Plaud collée ou chargée, brouillon IA facultatif, fiche à remettre) ; ni formules, ni facturation, ni fin de journée depuis la 1.94. Données : store.__seances [{id,at,date,start,end,status:'open'|'clot'|'done',n,dur,tags,marks:[{t,k,x}],tasks:[{id,x,done}],
     next,d,a,p,retiens,decide,rdv,plaud,in,out,prix,paye,upd}] ; fusionnés par id (dernier `upd` gagne, `deleted` gagne).
     Tout reste sur l'appareil ; l'IA (facultative) n'est appelée que sur clic, avec accord du dossier, noms masqués par pseudo(). Pas de reconnaissance vocale
     du navigateur (elle envoie l'audio en ligne) : la dictée se fait avec le clavier de l'appareil. Plaud : transcription collée ou chargée (.txt .md .srt .vtt) ;
     le chrono se lance en même temps que l'enregistrement pour que les repères correspondent à la transcription.
     ===================================================================== */
  (function(){
    var KEY='adnwin_sc',CF=Object.assign({tarif:'',alerte:60},(function(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}})());
    function saveCf(){try{localStorage.setItem(KEY,JSON.stringify(CF))}catch(e){}}
    var KINDS={M:['Point marquant',0],Q:['Phrase du client',1],E:['Émotion',1],B:['Corps',1],R:['Ressource',1],T:['Tâche donnée',1],X:['À explorer',1],V:['Vigilance',1]};
    var EMO=['colère','tristesse','peur','honte','culpabilité','joie','soulagement','calme'];
    var TAGS=['stress','confiance','sommeil','famille','travail / études','performance','relation entraîneur','blessure','émotions','deuil / trauma','tabac','objectifs'];
    /* Guide du premier entretien (trame de Darius, formation PNP 7.2, validée le 28/10/2026) : 10 temps, une note par temps dans `store.__entretien1`
       (jamais envoyée à l'IA, jamais montrée à la personne). Formulations reprises par espace (athlète, client, coach), à relire. */
    var GE=[
      ['g1','Poser le cadre',['De combien de temps disposons-nous ?','Comment êtes-vous arrivé ici et que savez-vous de ce que je propose ?','Qu\'attendez-vous de cet entretien ?','Êtes-vous d\'accord pour que je pose parfois des questions personnelles ?']],
      ['g2','Situation',{Athlète:['Comment ça se passe actuellement ?','Quel est votre défi, votre combat du moment ?'],Client:['Comment ça se passe actuellement ?','Quelle situation vous amène ?'],Coach:['Comment ça se passe actuellement dans votre pratique de coach ?','Quel est votre défi du moment ?']}],
      ['g3','Vérifier la demande',['Reformuler ce qui a été dit et vérifier que la personne a vraiment besoin de cet accompagnement (au besoin : « Ça me semble très clair, vous n\'avez peut-être pas besoin de moi… »).']],
      ['g4','Recadrage',['Qu\'est-ce qui bloque en vrai ? Pourquoi ? (cinq « pourquoi » successifs)','Qu\'aimeriez-vous améliorer, changer, bannir ?','Depuis quand ? Qu\'avez-vous déjà essayé ? Que manquait-il à ces solutions ?']],
      ['g5','Futurisation',['Dans un an, où en êtes-vous idéalement ? Que vivez-vous, que ressentez-vous ?','Où en êtes-vous aujourd\'hui, de 0 à 10 ?','Que ressentiriez-vous si cette vision n\'était pas réalité dans un an ?','Qu\'est-ce qui vous freine ? Que gagneriez-vous, que perdriez-vous ?']],
      ['g6','Projection',['Que faudrait-il avoir réussi dans un an pour être heureux ?','Votre journée idéale : où, avec qui, qu\'entendez-vous, que faites-vous ?']],
      ['g7','Nécessité d\'action',['Quand voulez-vous les premiers résultats ?','Qui peut vous aider ?','Y a-t-il autre chose que je doive savoir ?']],
      ['g8','Switch',['Remercier, puis proposer d\'expliquer comment tu aides sur ce type de situation.']],
      ['g9','Mon approche',['Ton approche et les grandes lignes de ta méthode (à ta façon).']],
      ['g10','Agenda',['Fixer le rendez-vous pour présenter le plan d\'action.']]
    ];
    function guideState(){var G=store.__entretien1||{},k=kind(store);return GE.map(function(x){var q=x[2];if(!Array.isArray(q))q=q[k]||q.Athlète;return {id:x[0],title:x[1],qs:q,note:G[x[0]]||''}})}
    var geT=0;
    var OPEN=['Qu\'est-ce qui s\'est passé depuis la dernière fois ?','Comment êtes-vous arrivé(e) aujourd\'hui, de 0 à 10 ?','Sur quoi voulez-vous que nous travaillions aujourd\'hui ?'];
    var LV=null,lz=0,ov=null,view='hub',sid=null,tick=0,live=null,saveText='Enregistrement automatique sur cet appareil.',saveSeq=0,shown5=false,shownEnd=false,wake=null,q=null,ai=null,aiBusy=false;
    function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
    function id(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function iso(){return new Date().toISOString()}
    function td(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function ft(s){s=Math.max(0,Math.floor(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+('0'+m).slice(-2):m)+':'+('0'+x).slice(-2)}
    function fd(d){if(!d)return '';var p=String(d).slice(0,10).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:d}
    function fdt(a){if(!a)return '';var d=new Date(a);return isNaN(d)?a:d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})+' '+('0'+d.getHours()).slice(-2)+'h'+('0'+d.getMinutes()).slice(-2)}
    function nm(d){return (d&&d['f-nom'])||'Sans nom'}
    function kind(d){var s=d['f-sport'];return d.__role==='parent'?'Parent':(s==='coach'?'Coach':(s==='cabinet'?'Client':'Athlète'))}
    var ppEdit=false,ppT=0;var clotBack='hub';
    /* ---------- Documents HTML (préparation, compte rendu) ----------
       Fichiers produits par les skills Claude de Darius, avec onglets et boutons : affichés tels quels dans une fenêtre à part (#sc-hv, hors du rendu de la séance,
       pour que les onglets ne se referment pas à chaque repère), dans un iframe sandbox="allow-scripts" sans allow-same-origin : ses scripts tournent dans une origine
       opaque, sans accès aux données de l'appli ; localStorage remplacé par une mémoire temporaire s'il est refusé. Stockés en texte dans le dossier (sauvegardés avec lui). */
    var HMAX=3000000,HV=null;
    function isHtml(t){return /^\s*(<!doctype\s+html|<html[\s>]|<head[\s>]|<body[\s>])/i.test(String(t||''))||(/<(div|section|table|style|script|h1|h2)[\s>]/i.test(String(t||''))&&/<\/(div|section|table|style|h1|h2|p)>/i.test(String(t||''))&&/^\s*</.test(String(t||'')))}
    var SHIM='<script>(function(){function M(){var d={};return {getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}["localStorage","sessionStorage"].forEach(function(n){try{window[n].length}catch(e){try{Object.defineProperty(window,n,{value:M(),configurable:true})}catch(_){}}})})()<\/script>';
    function withShim(h){h=String(h||'');var m=h.match(/<head(\s[^>]*)?>/i)||h.match(/<html(\s[^>]*)?>/i)||h.match(/<!doctype[^>]*>/i);if(m){var i=h.indexOf(m[0])+m[0].length;return h.slice(0,i)+SHIM+h.slice(i)}return SHIM+h}
    function hvOpen(key,html,title){
      var el=document.getElementById('sc-hv');
      if(!el){el=document.createElement('div');el.id='sc-hv';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);
        el.addEventListener('click',function(e){if(e.target.closest('[data-hvx]'))hvClose()})}
      if(!HV||HV.key!==key||HV.len!==html.length){
        window.ADNReact.sessionDocument(el,{title:title,html:withShim(html),onClose:hvClose});HV={key:key,len:html.length};
      }
      el.querySelector('.sc-hvb b').textContent=title;el.setAttribute('aria-label',title);el.hidden=false;hvTick();
      var bk=el.querySelector('[data-hvx]');if(bk)bk.focus();
    }
    function hvClose(){var el=document.getElementById('sc-hv');if(el&&!el.hidden){el.hidden=true;var b=ov&&ov.querySelector('[data-hvo="'+(HV&&HV.key||'')+'"]');if(b)b.focus()}}
    function hvShown(){var el=document.getElementById('sc-hv');return !!(el&&!el.hidden)}
    function hvTick(){var t=document.getElementById('sc-hvt');if(!t||!hvShown())return;var o=LV;t.textContent=o?'● '+ft((Date.now()-new Date(o.s.start).getTime())/1000):''}
    /* Carte d'un document HTML : nom, bouton Ouvrir (et actions). */

    /* Rangement à part des documents HTML (ADNIDB, clés « doc-<id> ») : t = 'cr' | 'prepa' (séance) | 'pp' (store.__prepa).
       Sans IndexedDB, repli sur le HTML gardé dans le dossier (anciens champs crHtml / prepaHtml / html). */
    var DSPEC={cah:['cahHtml','cahName','cahDoc'],cr:['crHtml','crName','crDoc'],prepa:['prepaHtml','prepaName','prepaDoc'],pp:['html','name','doc']};
    function dOk(){return !!(window.ADNIDB&&ADNIDB.ok&&ADNIDB.del)}
    function dHas(o,t){var k=DSPEC[t];return !!(o&&(o[k[0]]||o[k[2]]))}
    function dName(o,t){var k=DSPEC[t];return (o[k[2]]&&o[k[2]].name)||o[k[1]]||''}
    function dGet(o,t){var k=DSPEC[t];if(!o)return Promise.resolve(null);if(o[k[0]])return Promise.resolve(o[k[0]]);if(o[k[2]]&&dOk())return ADNIDB.get('doc-'+o[k[2]].id).catch(function(){return null});return Promise.resolve(null)}
    function dDrop(o,t){var k=DSPEC[t];if(!o)return;if(o[k[2]]&&dOk())ADNIDB.del('doc-'+o[k[2]].id).catch(function(){});delete o[k[0]];delete o[k[1]];delete o[k[2]]}
    function dSet(o,t,html,name){var k=DSPEC[t];name=String(name||'').slice(0,120);
      if(!dOk()){dDrop(o,t);o[k[0]]=html;o[k[1]]=name;return Promise.resolve()}
      var did=id('d');return ADNIDB.put('doc-'+did,html).then(function(){dDrop(o,t);o[k[2]]={id:did,name:name,size:html.length}},function(){dDrop(o,t);o[k[0]]=html;o[k[1]]=name})}
    /* Anciens documents gardés dans les dossiers (1.35 à 1.40, ou sauvegardes de ces versions) : rangés à part, une fois. */
    var migBusy=false;
    function dMigrate(){
      if(!dOk()||migBusy||!DB.peek)return;var jobs=[],P=DB.peek().players||{};
      Object.keys(P).forEach(function(pid){var d=P[pid]&&!P[pid].deleted&&P[pid].data;if(!d)return;
        if(d.__prepa&&d.__prepa.html)jobs.push([d.__prepa,'pp']);
        (d.__seances||[]).forEach(function(x){if(x&&!x.deleted){if(x.crHtml)jobs.push([x,'cr']);if(x.prepaHtml)jobs.push([x,'prepa'])}});
      });
      if(!jobs.length)return;migBusy=true;
      var go=function(i){if(i>=jobs.length){migBusy=false;DB.touch();return}var j=jobs[i],k=DSPEC[j[1]],o=j[0],html=o[k[0]],did=id('d');
        ADNIDB.put('doc-'+did,html).then(function(){if(o[k[0]]===html){o[k[2]]={id:did,name:o[k[1]]||'',size:html.length};delete o[k[0]];delete o[k[1]]}}).catch(function(){}).then(function(){go(i+1)})};
      go(0);
    }
    window.scDocMigrate=dMigrate;
    /* 5.12.81 : comptes rendus des séances du dossier ouvert, à laisser à un athlète suivi dans son espace (bloc « Suivi à distance ») */
    window.scCrList=function(){return (store.__seances||[]).filter(function(x){return x&&!x.deleted&&dHas(x,'cr')}).sort(function(a,b){return (b.date||'')<(a.date||'')?-1:1}).map(function(x){return {id:x.id,date:x.date||'',name:dName(x,'cr')}})};
    window.scCrGet=function(sid){var x=(store.__seances||[]).filter(function(y){return y&&y.id===sid})[0];return dGet(x,'cr')};
    /* Documents qui ne sont plus référencés par aucun dossier depuis plus de 30 jours (suppression interrompue, dossier supprimé). */
    function dGC(){
      if(!dOk()||!DB.peek)return;var used={},P=DB.peek().players||{};
      Object.keys(P).forEach(function(pid){var d=P[pid]&&P[pid].data;if(d)ADNIDB.docRefs(d).forEach(function(i){used[i]=1})});
      ADNIDB.keys().then(function(ks){ks.forEach(function(k){if(typeof k!=='string'||k.indexOf('doc-')!==0)return;var i=k.slice(4),ts=parseInt(i.slice(1,-3),36);if(!used[i]&&ts&&Date.now()-ts>30*864e5)ADNIDB.del(k).catch(function(){})})}).catch(function(){});
    }
    function readFile(inp,cb){var f=inp.files&&inp.files[0];if(!f)return;if(f.size>HMAX){alert('Fichier trop volumineux (3 Mo maximum).');inp.value='';return}var r=new FileReader();r.onload=function(){var t=String(r.result||'');cb(t,f.name,/\.html?$/i.test(f.name)||isHtml(t))};r.readAsText(f)}
    function SC(){return (store.__seances||[]).filter(function(x){return !x.deleted})}
    function getS(i){return SC().filter(function(x){return x.id===i})[0]}
    function saveState(text){saveText=text;drawSession()}
    function putS(s){s.upd=iso();var a=store.__seances=store.__seances||[],i=a.findIndex(function(x){return x.id===s.id});if(i>=0)a[i]=s;else a.push(s);saveStore();var seq=++saveSeq;saveState('Enregistrement…');Promise.resolve(DB.flush()).then(function(){if(seq===saveSeq)saveState(DB.failing()?'Enregistrement impossible : fais une sauvegarde depuis Réglages.':'Notes enregistrées sur cet appareil · '+(s.status==='done'?'séance clôturée.':'séance à compléter.'))})}
    function withD(did,fn){var c=DB.current();DB.select(did);store=DB.data();try{fn()}finally{saveStore();DB.select(c);store=DB.data()}}
    function everyone(){var A=DB.peek?DB.peek():DB.all(),o=[];Object.keys(A.players||{}).forEach(function(k){var p=A.players[k];if(p&&!p.deleted&&p.data)o.push({id:k,d:p.data})});return o}
    function elapsed(s){return Math.max(0,(Date.now()-new Date(s.start).getTime())/1000)}
    function dur(s){return s.dur!=null?s.dur:(s.end?Math.round((new Date(s.end)-new Date(s.start))/60000):0)}
    /* ---------- style ---------- */
    function css(){
      if(document.getElementById('sc-css'))return;
      var st=document.createElement('style');st.id='sc-css';
      st.textContent='#seance{position:fixed;inset:0;z-index:9995;background:var(--bg);color:var(--text);display:flex;flex-direction:column;font-family:inherit}'+
      '#seance .sc-bar{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top,0px)) 14px 8px;min-height:var(--bar-h,56px);box-sizing:border-box;background:var(--surface);border-bottom:2px solid var(--accent)}'+
      '#seance .sc-bar b{flex:1;font-size:17px;font-weight:800}#seance .sc-body{flex:1;min-height:0;overflow:auto;padding:16px 14px 24px;max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#seance h2{margin:0 0 10px;font-size:22px;font-weight:800}#seance h3{margin:18px 0 8px;font-size:15px;font-weight:800}#seance .sc-card h3{margin-top:0}'+
      '#seance .sc-card{background:var(--card,var(--surface));border:1px solid var(--line);border-radius:14px;padding:14px;margin:10px 0}'+
      '#seance button,#seance select,#seance input,#seance textarea{font:inherit;color:var(--text)}'+
      '#seance button{min-height:44px;border-radius:12px;border:1px solid var(--line2);background:var(--surface);color:var(--text);font-weight:650;font-size:14px;padding:0 15px;cursor:pointer}'+'#seance button:hover{border-color:var(--accent);background:var(--surface2)}'+
      '#seance button.pr{background:var(--primary);border-color:var(--primary);color:var(--on-primary);min-height:46px;font-size:15px}'+'#seance button.pr:hover{background:var(--primary-d);border-color:var(--primary-d)}'+
      '#seance button.on{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}'+
      '#seance button.sm{min-height:40px;padding:0 12px;font-size:13px}'+
      '#seance button:disabled{opacity:.5;cursor:default}'+
      '#seance .sc-txt{white-space:pre-wrap;line-height:1.55;font-size:15px;overflow-wrap:anywhere}#seance .sc-ppx{max-height:45vh;overflow:auto;padding-right:4px}#seance .sc-det>summary{cursor:pointer;min-height:40px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}#seance .sc-det[open]>summary{margin-bottom:8px}#seance .sc-det>summary{list-style:none}#seance .sc-det>summary::-webkit-details-marker{display:none}#seance .sc-det>summary::after{content:"+";margin-left:auto;color:var(--accent);font-size:20px;font-weight:700}#seance .sc-det[open]>summary::after{content:"–"}'+
      '#seance .sc-card.sc-det{padding:0}#seance .sc-card.sc-det>summary{padding:12px 14px;min-height:56px}#seance .sc-card.sc-det[open]{padding:0 14px 14px}#seance .sc-card.sc-det[open]>summary{margin:0 -14px 12px}'+
      '#seance .sc-who{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;padding:6px 12px}#seance .sc-who small{font-weight:500;font-size:12px;opacity:.9;margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '#seance .sc-list button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;text-align:left;color:var(--text);border-color:var(--line);background:var(--surface);border-radius:14px;margin:0 0 8px;min-height:58px;padding:8px 14px}#seance .sc-list b{display:block;font-size:15px}#seance .sc-list small{display:block;color:var(--muted);font-weight:400;font-size:13px;margin-top:2px}#seance .sc-chev{color:var(--accent);font-size:22px;line-height:1}'+
      '#seance input[type=text],#seance input[type=number],#seance input[type=datetime-local],#seance input[type=date],#seance input[type=month],#seance input[type=time],#seance select,#seance textarea{width:100%;box-sizing:border-box;border:1px solid var(--line2);border-radius:10px;background:var(--surface);padding:8px 10px;min-height:44px}'+
      '#seance textarea{min-height:76px}#seance .sc-footer{flex-shrink:0;padding:8px 14px calc(8px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--surface)}#seance .sc-footer .sc-g{max-width:872px;margin:auto}#seance .sc-footer .sc-g>*{flex:1 1 0;min-width:0;padding:8px;font-size:14px}#seance .sc-footer p{margin:0 0 6px;text-align:center}'+
      '#seance .sc-g{display:flex;flex-wrap:wrap;gap:8px}#seance .sc-g>*{flex:1 1 140px}'+
      '#seance .sc-timer{font-size:56px;font-weight:800;text-align:center;font-variant-numeric:tabular-nums;margin:6px 0}'+
      '#seance .sc-mut{color:var(--muted);font-size:13px}#seance .sc-bad{display:inline-block;font-size:11px;padding:1px 8px;border-radius:9px;background:var(--accent-bg);border:1px solid var(--accent-border);margin-left:6px}'+
      '#seance .sc-mk{display:flex;gap:8px;align-items:flex-start;border-bottom:1px solid var(--line);padding:6px 0;font-size:14px}#seance .sc-mk i{font-style:normal;color:var(--muted);min-width:46px;font-variant-numeric:tabular-nums}'+
      '#seance .sc-al{background:#fff3cd;color:#5c4400;border:1px solid #f0d98a;border-radius:10px;padding:10px;margin:8px 0;font-weight:600}'+
      '#seance table{border-collapse:collapse;width:100%;font-size:14px}#seance td,#seance th{border-bottom:1px solid var(--line);padding:6px;text-align:left}'+
      '#seance label.sc-l{display:block;font-size:13px;color:var(--muted);margin:10px 0 4px}'+
      '#bSeance.live{width:auto;padding:0 11px;background:#b23a30;color:#fff;border-color:#b23a30;font-variant-numeric:tabular-nums;font-weight:800}'+
      '#seance.k-cab{--accent:#9b3d5c;--accent-d:#7b2d4a;--accent-bg:#f6e9ee;--accent-border:#e5c4d0}#seance.k-coach{--accent:#5b4a8f;--accent-d:#4a3a7a;--accent-bg:#eeeaf6;--accent-border:#d2c9e6}'+
      'body.sp-cab #seance.k-ath,body.sp-super #seance.k-ath{--accent:#2f6b5e;--accent-d:#1f5a4d;--accent-bg:#e6f3ef;--accent-border:#c3e0d8}'+
      '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #seance.k-cab{--accent:#e0a0b8;--accent-d:#9b3d5c;--accent-bg:#2e1b23;--accent-border:#5a3042}:root:not([data-theme="light"]) #seance.k-coach{--accent:#b9a9e6;--accent-d:#6a58a3;--accent-bg:#26213a;--accent-border:#3d3560}:root:not([data-theme="light"]) body.sp-cab #seance.k-ath,:root:not([data-theme="light"]) body.sp-super #seance.k-ath{--accent:#8fd0bd;--accent-d:#2f7c69;--accent-bg:#1b2e29;--accent-border:#2b4a42}}'+
      '#sc-hv{position:fixed;inset:0;z-index:9996;background:var(--bg);display:flex;flex-direction:column}#sc-hv[hidden]{display:none}'+
      '#sc-hv .sc-hvb{display:flex;align-items:center;gap:10px;padding:calc(6px + env(safe-area-inset-top,0px)) 12px 6px;background:var(--surface);border-bottom:3px solid var(--accent);color:var(--text)}'+
      '#sc-hv .sc-hvb b{flex:1;min-width:0;font-size:16px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sc-hv .sc-hvt{font-weight:800;color:#c0392b;font-variant-numeric:tabular-nums}'+
      '#sc-hv button{font:inherit;min-height:44px;border-radius:12px;border:1px solid var(--accent-border);background:var(--surface);color:var(--accent);font-weight:700;font-size:14px;padding:0 14px;cursor:pointer}'+
      '#sc-hv iframe{flex:1;width:100%;border:0;background:#fff}'+
      '#seance .sc-file{display:inline-flex;align-items:center;justify-content:center;min-height:44px;border-radius:12px;border:1px solid var(--accent-border);background:var(--surface);color:var(--accent);font-weight:700;font-size:14px;padding:0 16px;cursor:pointer;box-sizing:border-box}#seance .sc-file:focus-within{outline:2px solid var(--accent);outline-offset:2px}#seance .sc-file input{position:absolute;opacity:0;width:1px;height:1px}'+
      '#seance .sc-pick{align-items:center}#seance .sc-pn{flex:1 1 160px;min-height:44px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:0 12px;border:1px solid var(--line2);border-radius:10px;background:var(--surface)}'+
      '#seance .sc-tk{display:flex;gap:8px;align-items:center;margin:6px 0}#seance .sc-tk input[type=checkbox]{width:22px;height:22px;flex:none}';
      document.head.appendChild(st);
    }
    /* ---------- ouverture ---------- */
    function openSc(v0,sid0){
      css();if(!ov){ov=document.createElement('div');ov.id='seance';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Séance');document.body.appendChild(ov);ov.addEventListener('click',onClick);document.addEventListener('keydown',onKey)}
      view=v0||'hub';if(view==='avant'&&!String(store['f-nom']||'').trim())view='hub';if(sid0!==undefined)sid=sid0;render();
    }
    var aiGeneration=0,aiContext='',audioURL='',audioGeneration=0;
    function clearAudio(){audioGeneration++;if(audioURL){URL.revokeObjectURL(audioURL);audioURL=''}}
    function closeSc(){aiGeneration++;aiBusy=false;ai=null;aiContext='';clearAudio();if(lz){clearTimeout(lz);lz=0;var pendingS=getS(sid);if(pendingS)putS(pendingS)}hvClose();if(ov){window.ADNReact.release(ov);ov.remove();ov=null}document.removeEventListener('keydown',onKey);clearInterval(tick);tick=0;stopWake();updChip()}
    function onKey(e){if(e.key!=='Escape')return;if(hvShown()){hvClose();return}if(view!=='live')closeSc()}


    /* ---------- Cahier à stylet (5.12.114) : pages quadrillées, traits vectoriels rangés à part (ADNIDB, type « ink »), réservé au praticien ---------- */
    var INK_COLS=[['#111111','Noir'],['#555555','Gris'],['#163e9b','Bleu'],['#1e88e5','Bleu clair'],['#00897b','Turquoise'],['#2e7d32','Vert'],['#9acd32','Vert clair'],['#f9a825','Jaune'],['#ef6c00','Orange'],['#c0392b','Rouge'],['#e91e63','Rose'],['#7b1fa2','Violet'],['#6d4c41','Marron']],INK_W=1000,INK_H=1414,inkEl=null,INK={meta:[{}],pages:[[]],pg:0,tool:'pen',col:'#111111',wd:3,finger:false,undo:[],busy:'',timer:0,cur:null,ctx:null};
    function inkCss(){return '#sc-ink{position:fixed;inset:0;z-index:10050;display:flex;flex-direction:column;background:var(--bg,#d6e0e6);color:var(--text,#12202e)}#sc-ink .ik-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#c9d5dd)}#sc-ink .ik-bar button{min-height:44px;padding:0 12px;border:1px solid var(--line2,#b7c5cf);border-radius:10px;background:var(--surface2,#f4f7f9);font:inherit}#sc-ink .ik-bar button.on{background:var(--accent,#163e9b);color:#fff;border-color:var(--accent,#163e9b)}#sc-ink .ik-dd{position:relative}#sc-ink .ik-sw{display:inline-block;width:18px;height:18px;border-radius:50%;border:1px solid #888;vertical-align:-4px}#sc-ink .ik-pop{position:absolute;top:100%;left:0;z-index:5;margin-top:4px;display:grid;grid-template-columns:repeat(5,44px);gap:6px;padding:8px;background:var(--surface,#fff);border:1px solid var(--line2,#b7c5cf);border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.25)}#sc-ink .ik-bar .ik-c{width:44px;padding:0;color:#fff;border-radius:50%}#sc-ink .ik-bar .ik-c.on{outline:3px solid var(--accent,#163e9b);outline-offset:1px}#sc-ink .ik-sel select{min-height:44px;border:1px solid var(--line2,#b7c5cf);border-radius:10px;background:var(--surface2,#f4f7f9);font:inherit;padding:0 8px}#sc-ink .ik-bar label{display:flex;align-items:center;gap:4px;font-size:13px}#sc-ink .ik-wrap{flex:1;overflow:auto;padding:10px;-webkit-overflow-scrolling:touch}#sc-ink canvas{display:block;width:100%;max-width:1100px;margin:0 auto;background-color:#fff;background-image:linear-gradient(#dbe4ea 1px,transparent 1px),linear-gradient(90deg,#dbe4ea 1px,transparent 1px);background-size:3.5% 2.5%;box-shadow:0 1px 6px rgba(0,0,0,.25);touch-action:none;cursor:crosshair}#sc-ink .ik-wrap{touch-action:none}#sc-ink .ik-txt{padding:8px 10px;background:var(--surface,#fff);border-top:1px solid var(--line,#c9d5dd)}#sc-ink .ik-txt textarea{width:100%;box-sizing:border-box;min-height:70px}#sc-ink .ik-st{font-size:13px;margin:0 6px}'}
    function inkq(i){return inkEl&&inkEl.querySelector('#'+i)}
    function nmeta(sid,date,g){var i=id('p');return {id:i,date:date||td(),sid:sid||'',g:g||sid||i,txt:''}}
    function pm(){return INK.meta[INK.pg]||(INK.meta[INK.pg]=nmeta())}
    function grp(){var g=pm().g,o=[];INK.meta.forEach(function(m,i){if(m.g===g)o.push(i)});return o.length?o:[INK.pg]}
    function hm(){return INK.meta[grp()[0]]}
    function inkNE(a){return a.filter(function(i){return INK.pages[i]&&INK.pages[i].length})}
    /* Cahier d'un dossier (objet de données D) : lecture et écriture hors de l'écran du cahier, pour suivre une séance déplacée ou supprimée. */
    function cahRead(D){var o=D&&D.__cahier;if(!o||!dHas(o,'cah'))return Promise.resolve(null);return dGet(o,'cah').then(function(t){try{return t?JSON.parse(t):null}catch(e){return null}})}
    function cahWrite(D,j){var o=D.__cahier=D.__cahier||{};if(!j||!j.pages||!j.pages.length){dDrop(o,'cah');delete D.__cahier;return Promise.resolve()}return dSet(o,'cah',JSON.stringify(j),'Cahier').then(function(){o.upd=iso()})}
    function inkSave(now){clearTimeout(INK.timer);var go=function(){var o=store.__cahier=store.__cahier||{};var empty=INK.pages.length<2&&INK.pages.every(function(p,i){return !p.length&&!(INK.meta[i]&&INK.meta[i].txt)});if(empty){dDrop(o,'cah');delete store.__cahier;saveStore();return Promise.resolve()}
      var data={v:2,pages:INK.meta.map(function(m,i){return {id:m.id,date:m.date,sid:m.sid||'',g:m.g||m.sid||m.id,h:m.h||0,txt:m.txt||'',strokes:INK.pages[i]||[]}})};
      return dSet(o,'cah',JSON.stringify(data),'Cahier').then(function(){o.upd=iso();saveStore()})};if(now)return go();INK.timer=setTimeout(go,1500);return Promise.resolve()}
    function inkStroke(ctx,st,k){var P=st.p;if(!P.length)return;ctx.strokeStyle=st.c;ctx.lineCap='round';ctx.lineJoin='round';
      if(P.length<=3){ctx.beginPath();ctx.fillStyle=st.c;ctx.arc(P[0]*k,P[1]*k,Math.max(.8,st.w*(.5+(P[2]||.5))*k/2),0,7);ctx.fill();return}
      for(var i=3;i<P.length;i+=3){ctx.lineWidth=Math.max(.8,st.w*(.4+1.2*(P[i+2]||.5))*k);ctx.beginPath();ctx.moveTo(P[i-3]*k,P[i-2]*k);ctx.lineTo(P[i]*k,P[i+1]*k);ctx.stroke()}}
    function inkRedraw(){var c=inkq('ik-cv');if(!c)return;var ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);var k=c.width/INK_W;(INK.pages[INK.pg]||[]).forEach(function(st){inkStroke(ctx,st,k)})}
    function pgH(n){var m=INK.meta[n];return (m&&m.h)||INK_H}
    function inkPageCanvas(n,w){var c=document.createElement('canvas');c.width=w;c.height=Math.round(w*pgH(n)/INK_W);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);var k=w/INK_W;INK.pages[n].forEach(function(st){inkStroke(x,st,k)});return c}
    function inkNonEmpty(){var o=[];INK.pages.forEach(function(p,i){if(p.length)o.push(i)});return o}
    function inkBlob(n){return new Promise(function(ok){inkPageCanvas(n,1500).toBlob(ok,'image/png')})}
    function inkB64(n){return new Promise(function(ok){inkPageCanvas(n,1500).toBlob(function(b){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1])};r.readAsDataURL(b)},'image/png')})}
    function inkDownload(blob,name){if(window.adnAnon)name=window.adnAnon.name(name);var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},600)}
    function inkFile(ext){return 'Cahier-'+String(nm(store)||'seance').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-')+'-'+(pm().date||'')+ext}
    function inkSt(t){INK.busy=t;var e=inkq('ik-st');if(e)e.textContent=t}
    function inkRead(){
      var pages=inkNE(grp());if(!pages.length){inkSt('Le cahier est vide.');return}
      var why='';try{why=iaReady('gem')}catch(e){why='Clé Gemini absente.'}if(why){inkSt(why);return}
      if(!confirm('Les pages partent à Gemini telles quelles : un nom écrit à la main ne peut pas être masqué.'+(store['ia-consent']?'':' L’accord IA n’est pas coché dans ce dossier.')+' Envoyer '+(pages.length>1?'ces '+pages.length+' pages':'cette page')+' pour lire l’écriture ?'))return;
      inkSt('Lecture en cours…');
      Promise.all(pages.map(inkB64)).then(function(b){var parts=[{text:'Voici '+b.length+' page(s) de notes manuscrites de séance, dans l’ordre.'}];b.forEach(function(x,i){parts.push({text:'Page '+(pages[i]+1)+' :'});parts.push({inlineData:{mimeType:'image/png',data:x}})});
        return gemGenerate('Tu transcris des notes manuscrites prises par un psychologue pendant une séance. L’écriture est rapide et parfois peu lisible : fais de ton mieux. Transcris fidèlement en français, page par page, ligne par ligne, en respectant l’ordre et la structure (puces, flèches, regroupements). Si un mot est incertain, écris-le suivi de [?]. S’il est illisible, écris [illisible]. Signale entre crochets les marques d’importance et leur contexte : [souligné], [entouré], [encadré], [trait appuyé] (trait plus épais ou plus foncé), [flèche vers …], [point d’exclamation]. N’interprète pas, ne résume pas, n’ajoute rien.',parts)}).then(function(t){var M=hm();M.txt=(M.txt?M.txt+'\n\n':'')+t;var ta=inkq('ik-ta');if(ta)ta.value=M.txt;inkSave(false);inkSt('Lecture terminée : relis, corrige si besoin.')},function(e){inkSt('Échec : '+(e&&e.message||e))})}
    function inkClose(){clearTimeout(INK.timer);inkSave(true).then(function(){if(inkEl){inkEl.remove();inkEl=null}if(ov)render()})}
    function inkRender(){
      var nz=INK.pages.length,h='<div class="ik-bar"><button data-ik="close">‹ Retour</button><button data-ik="prev"'+(INK.pg?'':' disabled')+'>◀</button><select data-ik="pgsel" aria-label="Page">'+INK.meta.map(function(m,i){var gg=INK.meta.filter(function(x){return x.g===m.g}),k=gg.indexOf(m)+1;return '<option value="'+i+'"'+(i===INK.pg?' selected':'')+'>'+E(fd(m.date)+(m.sid?' · séance':' · note')+(gg.length>1?' · p. '+k+'/'+gg.length:'')+(INK.pages[i]&&INK.pages[i].length?'':' (vide)'))+'</option>'}).join('')+'</select><button data-ik="next"'+(INK.pg<nz-1?'':' disabled')+'>▶</button><button data-ik="more">+ Page</button><button data-ik="add">+ Note</button>'
        +'<button data-ik="pen" class="'+(INK.tool==='pen'?'on':'')+'">Stylo</button><button data-ik="eraser" class="'+(INK.tool==='eraser'?'on':'')+'">Gomme</button>'
        +'<span class="ik-dd"><button data-ik="colmenu" aria-haspopup="true" aria-expanded="'+(INK.menu==='col'?'true':'false')+'"><i class="ik-sw" style="background:'+INK.col+'"></i> Couleur ▾</button>'+(INK.menu==='col'?'<div class="ik-pop" role="menu">'+INK_COLS.map(function(c){return '<button class="ik-c'+(INK.col===c[0]?' on':'')+'" data-ik="col" data-c="'+c[0]+'" style="background:'+c[0]+'" title="'+c[1]+'" aria-label="'+c[1]+'">'+(INK.col===c[0]?'✓':'')+'</button>'}).join('')+'</div>':'')+'</span>'
        +'<label class="ik-sel">Épaisseur <select data-ik="wdsel">'+[1,2,3,4,5,6,8,10].map(function(n){return '<option value="'+n+'"'+(INK.wd===n?' selected':'')+'>'+n+'</option>'}).join('')+'</select></label>'
        +'<button data-ik="undo"'+(INK.undo.length?'':' disabled')+'>Annuler</button><button data-ik="longer"'+(pgH(INK.pg)>=INK_H*3?' disabled':'')+'>Allonger la page</button><button data-ik="clear">Effacer la page</button><button data-ik="delpage">Supprimer la page</button>'
        +'<label><input type="checkbox" data-ik="finger"'+(INK.finger?' checked':'')+'> Doigt aussi</label>'
        +'<button data-ik="png">Images (PNG)</button><button data-ik="html">Document (HTML)</button><button data-ik="read" class="ia-only">Lire l’écriture (IA)</button><span class="ik-st" id="ik-st" role="status">'+INK.busy+'</span></div>'
        +'<div class="ik-wrap" id="ik-wrap"><canvas id="ik-cv" width="1500" height="'+Math.round(1500*pgH(INK.pg)/INK_W)+'" style="background-size:3.5% '+(3535/pgH(INK.pg)).toFixed(3)+'%"></canvas></div>'
        +'<div class="ik-txt"><b>Lecture de l’écriture</b> <small>(relue par toi, jointe à tes notes : colle-la dans ton skill d’analyse de séance)</small><textarea id="ik-ta" placeholder="Vide tant que tu n’as pas lancé la lecture IA ou écrit toi-même.">'+E(hm().txt||'')+'</textarea><button data-ik="copy" class="sec" style="min-height:44px;margin-top:6px">Copier le texte</button></div>';
      inkEl.innerHTML='<style>'+inkCss()+'</style>'+h;inkRedraw();inkBind()}
    function inkPt(e,c){var r=c.getBoundingClientRect(),k=INK_W/r.width;return [Math.round((e.clientX-r.left)*k*10)/10,Math.round((e.clientY-r.top)*k*10)/10,e.pointerType==='pen'?Math.round(e.pressure*100)/100||.5:.5]}
    function inkBind(){
      var c=inkq('ik-cv'),wrap=inkq('ik-wrap'),ctx=c.getContext('2d'),drawing=null,lastY=0,scrolling=false;
      function erase(pt){var pg=INK.pages[INK.pg],r=14,n=pg.length;INK.pages[INK.pg]=pg.filter(function(st){for(var i=0;i<st.p.length;i+=3){var dx=st.p[i]-pt[0],dy=st.p[i+1]-pt[1];if(dx*dx+dy*dy<r*r)return false}return true});if(INK.pages[INK.pg].length!==n)inkRedraw()}
      /* Rejet de la paume (5.12.117) : dès que le stylet est détecté (contact ou survol), tout contact tactile est ignoré pendant 2 s ; un contact large ou un second doigt est aussi ignoré. */
      var palm={},touches=0;
      function penNear(){return Date.now()-(INK.penAt||0)<2000}
      function isPalm(e){return e.pointerType==='touch'&&(penNear()||(e.width||0)>30||(e.height||0)>30||touches>1)}
      c.addEventListener('pointerenter',function(e){if(e.pointerType==='pen')INK.penAt=Date.now()});
      c.addEventListener('pointerdown',function(e){
        if(e.pointerType==='pen'){INK.penAt=Date.now();scrolling=false;if(drawing&&drawing.touch)drawing=null}
        if(e.pointerType==='touch'){touches++;if(isPalm(e)||(drawing&&!drawing.touch)){palm[e.pointerId]=1;e.preventDefault();return}}
        if(e.pointerType==='touch'&&!INK.finger){scrolling=true;lastY=e.clientY;c.setPointerCapture(e.pointerId);return}
        e.preventDefault();c.setPointerCapture(e.pointerId);var pt=inkPt(e,c),tc=e.pointerType==='touch';
        if(INK.tool==='eraser'||(e.pointerType==='pen'&&e.buttons===32)){drawing={er:true,touch:tc,snap:JSON.stringify(INK.pages[INK.pg])};erase(pt);return}
        drawing={touch:tc,st:{c:INK.col,w:INK.wd,p:pt.slice()}}});
      c.addEventListener('pointermove',function(e){
        if(e.pointerType==='pen')INK.penAt=Date.now();
        if(palm[e.pointerId]){e.preventDefault();return}
        if(e.pointerType==='touch'&&penNear()){scrolling=false;if(drawing&&drawing.touch)drawing=null;return}
        if(scrolling){wrap.scrollTop-=e.clientY-lastY;lastY=e.clientY;return}
        if(!drawing)return;e.preventDefault();
        if(drawing.er){erase(inkPt(e,c));return}
        var ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(!ev.length)ev=[e];var k=c.width/INK_W,st=drawing.st;
        ev.forEach(function(x){var pt=inkPt(x,c),n=st.p.length;st.p.push(pt[0],pt[1],pt[2]);if(n>=3){var a=[st.p[n-3],st.p[n-2],st.p[n-1]];ctx.strokeStyle=st.c;ctx.lineCap='round';ctx.lineWidth=Math.max(.8,st.w*(.4+1.2*pt[2])*k);ctx.beginPath();ctx.moveTo(a[0]*k,a[1]*k);ctx.lineTo(pt[0]*k,pt[1]*k);ctx.stroke()}})});
      function up(e){if(e&&e.pointerType==='touch'){touches=Math.max(0,touches-1);if(palm[e.pointerId]){delete palm[e.pointerId];return}}scrolling=false;if(!drawing)return;if(drawing.er){INK.undo.push({pg:INK.pg,snap:drawing.snap});}else{INK.undo.push({pg:INK.pg,snap:JSON.stringify(INK.pages[INK.pg])});INK.pages[INK.pg].push(drawing.st)}drawing=null;if(INK.undo.length>40)INK.undo.shift();var u=inkEl.querySelector('[data-ik=undo]');if(u)u.disabled=false;inkSave(false)}
      c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
      inkEl.querySelector('#ik-ta').addEventListener('input',function(){hm().txt=this.value;inkSave(false)});
      inkEl.onchange=function(e){var b=e.target.closest('[data-ik=wdsel]');if(b){INK.wd=+b.value;INK.tool='pen'}var g=e.target.closest('[data-ik=pgsel]');if(g){INK.pg=+g.value;INK.undo=[];inkRender()}};
      inkEl.onclick=function(e){var b=e.target.closest('[data-ik]');if(!b){if(INK.menu){INK.menu=null;inkRender()}return}if(INK.menu&&b.dataset.ik!=='col'&&b.dataset.ik!=='colmenu')INK.menu=null;var a=b.dataset.ik;
        if(a==='finger'){INK.finger=b.checked;return}
        if(a==='close'){inkClose();return}
        if(a==='prev'){INK.pg--;INK.undo=[];inkRender();return}
        if(a==='next'){INK.pg++;INK.undo=[];inkRender();return}
        if(a==='add'){INK.pages.push([]);INK.meta.push(nmeta());INK.pg=INK.pages.length-1;INK.undo=[];inkRender();inkSave(false);return}
        if(a==='longer'){var mm=pm();mm.h=Math.min(INK_H*3,(mm.h||INK_H)+Math.round(INK_H/2));var wr=inkq('ik-wrap'),st0=wr?wr.scrollTop:0;inkRender();var w2=inkq('ik-wrap');if(w2)w2.scrollTop=st0;inkSave(false);inkSt('Page allongée.');return}
        if(a==='more'){var gi=grp(),at=gi[gi.length-1]+1;INK.pages.splice(at,0,[]);INK.meta.splice(at,0,nmeta(pm().sid,pm().date,pm().g));INK.pg=at;INK.undo=[];inkRender();inkSave(false);return}
        if(a==='delpage'){if(!confirm('Supprimer définitivement la page du '+fd(pm().date)+' ?'))return;var gd=grp(),dm=pm();if(gd.length>1&&gd[0]===INK.pg&&dm.txt){var nx=INK.meta[gd[1]];nx.txt=dm.txt+(nx.txt?'\n\n'+nx.txt:'')}INK.pages.splice(INK.pg,1);INK.meta.splice(INK.pg,1);if(!INK.pages.length){INK.pages=[[]];INK.meta=[nmeta()]}INK.pg=Math.min(INK.pg,INK.pages.length-1);INK.undo=[];inkRender();inkSave(false);return}
        if(a==='pen'||a==='eraser'){INK.tool=a;inkRender();return}
        if(a==='colmenu'){INK.menu=INK.menu==='col'?null:'col';inkRender();return}
        if(a==='col'){INK.col=b.dataset.c;INK.tool='pen';INK.menu=null;inkRender();return}
        if(a==='undo'){var u=INK.undo.pop();if(u&&u.pg===INK.pg){INK.pages[u.pg]=JSON.parse(u.snap);inkRedraw();inkSave(false);inkRender()}return}
        if(a==='clear'){if(!INK.pages[INK.pg].length)return;if(!confirm('Effacer toute la page '+(INK.pg+1)+' ?'))return;INK.undo.push({pg:INK.pg,snap:JSON.stringify(INK.pages[INK.pg])});INK.pages[INK.pg]=[];inkRedraw();inkSave(false);inkRender();return}
        if(a==='png'){var ps=inkNE(grp());if(!ps.length){inkSt('Le cahier est vide.');return}if(window.adnAnon&&window.adnAnon.on()&&!confirm('Exports anonymes activés : l’écriture manuscrite ne peut pas être masquée. Télécharger quand même ?'))return;ps.reduce(function(p,n){return p.then(function(){return inkBlob(n).then(function(bl){inkDownload(bl,inkFile('-p'+(n+1)+'.png'));return new Promise(function(r){setTimeout(r,350)})})})},Promise.resolve()).then(function(){inkSt(ps.length+' image(s) téléchargée(s). Joins-les à ton skill d’analyse de séance.')});return}
        if(a==='html'){var q=inkNE(grp());if(!q.length){inkSt('Le cahier est vide.');return}if(window.adnAnon&&window.adnAnon.on()&&!confirm('Exports anonymes activés : le texte lu est masqué, mais l’écriture manuscrite des pages ne peut pas l’être. Télécharger quand même ?'))return;Promise.all(q.map(function(n){return inkB64(n)})).then(function(b){var H='<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cahier</title><style>body{font-family:Georgia,serif;max-width:820px;margin:20px auto;padding:0 12px}img{width:100%;border:1px solid #ccc;margin:8px 0;page-break-after:always}.n{background:#fff4e5;border:1px solid #e0b36a;padding:8px 12px;border-radius:6px;font-size:13px}</style></head><body><h1>Cahier — '+E(fd(pm().date))+(pm().sid?' (séance)':' (note)')+'</h1><p class="n">Notes du praticien, à ne pas remettre à la personne.</p>'+b.map(function(x,i){return '<img alt="Page '+(q[i]+1)+'" src="data:image/png;base64,'+x+'">'}).join('')+(hm().txt?'<h2>Lecture de l’écriture</h2><pre style="white-space:pre-wrap">'+E(hm().txt)+'</pre>':'')+'</body></html>';inkDownload(new Blob([window.adnAnon?window.adnAnon.html(H):H],{type:'text/html;charset=utf-8'}),inkFile('.html'));inkSt('Document téléchargé.')});return}
        if(a==='read'){inkRead();return}
        if(a==='copy'){var t=hm().txt||'';if(!t){inkSt('Rien à copier.');return}(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){inkSt('Texte copié.')},function(){var ta=inkq('ik-ta');ta.select();document.execCommand('copy');inkSt('Texte copié.')});return}
      }}
    function inkOpen(sidArg){
      INK={meta:[],pages:[],pg:0,tool:INK.tool||'pen',col:INK.col||'#111111',wd:INK.wd||3,finger:!!INK.finger,undo:[],busy:'',timer:0};
      var o=store.__cahier,so=sidArg?getS(sidArg):null;
      var go=function(txt){try{var j=txt?JSON.parse(txt):null;if(j&&Array.isArray(j.pages))j.pages.forEach(function(q){var qi=q.id||id('p');INK.meta.push({id:qi,date:q.date||td(),sid:q.sid||'',g:q.g||q.sid||qi,h:+q.h||0,txt:q.txt||''});INK.pages.push(Array.isArray(q.strokes)?q.strokes:[])})}catch(e){}
        if(so){var ix=INK.meta.findIndex(function(m){return m.sid===so.id});if(ix<0){INK.meta.push(nmeta(so.id,so.date));INK.pages.push([]);ix=INK.meta.length-1}INK.pg=ix}
        else{if(!INK.meta.length){INK.meta.push(nmeta());INK.pages.push([])}INK.pg=INK.meta.length-1}
        if(inkEl)inkEl.remove();inkEl=document.createElement('div');inkEl.id='sc-ink';inkEl.setAttribute('role','dialog');inkEl.setAttribute('aria-label','Cahier de '+nm(store));document.body.appendChild(inkEl);inkRender()};
      if(o&&dHas(o,'cah'))dGet(o,'cah').then(go);else go('')}
    function doss(){return {id:DB.current(),d:store}}
    /* ---------- vues ---------- */
        function render(){
      if(!ov)return;var s=sid?getS(sid):null;clearInterval(tick);tick=0;
      var context=DB.current()+'|'+view+'|'+sid;if(context!==aiContext){aiContext=context;aiGeneration++;aiBusy=false;ai=null;aiStatus='';audioStatus='';sessionMessage='';clearAudio()}
      if(view==='clot'&&s)prefill(s);
      drawSession();
      if(view==='live'&&s){tickLive();tick=setInterval(tickLive,1000);startWake()}else stopWake();
      if(view==='clot'&&s)audioLoad(s);
      if(view==='hub'){aGC();dMigrate();dGC();purgeAuto()}
    }
    var timerWarning='',audioStatus='',sessionMessage='',aiStatus='';
    function drawSession(){
      if(!ov)return;var s=sid?getS(sid):null,o=openOne(),last=lastDone(),pe=pending(),P=store.__prepa||{},T=store.__tests||{},tl=[],seen={};
      Object.keys(T).forEach(function(k){(T[k]||[]).filter(function(x){return x&&!x.deleted}).forEach(function(x){tl.push({k:k,x:x})})});tl.sort(function(a,b){return (b.x.date||'')>(a.x.date||'')?1:-1});
      var qs=OPEN.slice();pe.slice(0,3).forEach(function(p){qs.push('Où en êtes-vous de : '+p.t.x+' ?')});if(last&&last.next)last.next.split('\n').filter(Boolean).slice(0,3).forEach(function(x){qs.push('À explorer : '+x)});
      function doc(obj,type,title,key,when,actions){return obj&&dHas(obj,type)?{title:title,key:key,name:dName(obj,type),when:when||'',actions:actions||[]}:null}
      window.ADNReact.sessionCentre(ov,{state:{view:view,name:nm(store),kind:kind(store),hasPerson:!!String(store['f-nom']||'').trim(),dossierId:DB.current(),session:s||null,date:s?fd(s.date):'',duration:s?dur(s):0,label:s?accLabel(store,s):'',back:clotBack,keep:keepN(),alert:+CF.alerte,timer:s?ft(elapsed(s)):'0:00',timerWarning:timerWarning,recording:!!(REC&&s&&REC.sid===s.id),audioTimer:REC?ft((Date.now()-REC.t0)/1000):'0:00',saveStatus:saveText,audioStatus:audioStatus,message:sessionMessage,aiStatus:aiStatus||(!aiBusy?iaWhy():''),aiBusy:aiBusy,ai:ai,aiNames:window.__scNames||'',kinds:KINDS,emotions:EMO,tags:TAGS.concat(((s&&s.tags)||[]).filter(function(t){return TAGS.indexOf(t)<0})),question:q?q.k:null,open:o?{did:o.did,name:o.name,id:o.s.id,time:new Date(o.s.start).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}:null,last:last?{session:last,date:fd(last.date),duration:dur(last),document:doc(last,'cr','Compte rendu de la dernière séance','cr:'+last.id,fd(last.date))}:null,proto:(window.protoBrief?window.protoBrief():[]),avant:(window.afAvant?window.afAvant():[]),guide:guideState(),preparation:{text:P.txt||'',updated:fdt(P.upd),editing:ppEdit||!(P.txt||dHas(P,'pp')),document:doc(P,'pp','Ma préparation','pp','chargée le '+fdt(P.upd),[{id:'ppedit',label:'Remplacer'},{id:'ppclear',label:'Supprimer'}])},pending:pe.map(function(p){return {id:p.t.id,session:p.s.id,text:p.t.x,date:fd(p.s.date)}}),tests:tl.filter(function(r){if(seen[r.k])return false;seen[r.k]=1;return true}).slice(0,6).map(function(r){var t=window.TM&&TM.tests&&TM.tests[r.k];return {title:t?TM.resolve(t,store['f-sport']||null).title:r.k,date:fd(r.x.date),url:'#/t/'+r.k+'/'+r.x.id}}),plan:((store.__plan&&store.__plan.plan)||[]).filter(Boolean),questions:qs,documents:{preparation:doc(s,'prepa','Préparation suivie',s?'pp:'+s.id:''),report:doc(s,'cr','Compte rendu de la séance',s?'cr:'+s.id:'','',[{id:'crdel',label:'Retirer'}])},history:SC().slice().sort(function(a,b){return (a.start||a.at||'')<(b.start||b.at||'')?1:-1}).map(function(x){return {session:x,date:fd(x.date),time:x.start?new Date(x.start).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'',duration:dur(x),label:accLabel(store,x)}}),onInput:function(e){onInput({target:e.target,type:'change'});drawSession()}}});
      ov.className='k-'+(store['f-sport']==='cabinet'?'cab':(store['f-sport']==='coach'?'coach':'ath'));
    }


    function refreshLive(){LV=openOne()}
    function lazy(s){s.upd=iso();saveStore();saveState('Enregistrement…');clearTimeout(lz);lz=setTimeout(function(){lz=0;putS(s)},400)}
    function openOne(){var r=null;everyone().forEach(function(x){((x.d.__seances||[]).filter(function(s){return !s.deleted&&s.status==='open'})).forEach(function(s){r={did:x.id,name:nm(x.d),s:s}})});return r}

    /* Numéro de séance saisi à la main (x.n), le cas échéant. Plus de formules d'accompagnement depuis la 1.94 (anciennes données __accomp conservées, non affichées). */
    function accLabel(d,x){return x.n!=null&&x.n!==''?'Séance n° '+x.n:''}
    /* Documents gardés pour les N dernières séances clôturées de chaque personne (CF.keep, 5 par défaut, 0 = tout garder) ;
       au-delà : préparation, compte rendu (texte ou HTML), transcription et audio retirés, la ligne de la séance reste (s.purged). */
    function keepN(){var k=CF.keep;return k===undefined||k===''?5:+k}
    /* Première fois : rien n'est retiré sans accord (CF.keepOk) ; refus = tout garder (CF.keep = 0), modifiable dans « Réglages des séances ». */
    function purgeAuto(){
      var K=keepN();if(!K)return;
      if(!CF.keepOk){var n=purge(true);if(!n)return;
        setTimeout(function(){
          if(confirm('Nouveau : l\'appli garde le contenu complet (préparation, compte rendu, transcription, audio) des '+K+' dernières séances clôturées de chaque personne et le retire des plus anciennes. La ligne de chaque séance reste (date, durée, tâches).\n\n'+n+' séance(s) concernée(s). Vérifie que ces documents sont dans ton Drive : le retrait est définitif.\n\nOK = retirer maintenant. Annuler = tout garder (modifiable dans « Réglages des séances »).')){CF.keepOk=1;saveCf();purge();if(ov)render()}
          else{CF.keep=0;saveCf();if(ov)render()}
        },300);return}
      purge();
    }
    function purge(dry){
      var K=keepN();if(!K||!DB.peek)return 0;var n=0,P=DB.peek().players||{};
      Object.keys(P).forEach(function(pid){var d=P[pid]&&!P[pid].deleted&&P[pid].data;if(!d||!d.__seances)return;
        d.__seances.filter(function(x){return x&&!x.deleted&&x.status==='done'}).sort(function(x,y){return (x.start||x.date||'')<(y.start||y.date||'')?1:-1}).slice(K).forEach(function(x){
          if(!(x.cr||x.prepa||x.plaud||x.audio||dHas(x,'cr')||dHas(x,'prepa')))return;
          if(dry){n++;return}
          dDrop(x,'cr');dDrop(x,'prepa');delete x.cr;delete x.prepa;delete x.plaud;if(x.audio){aDel(x.audio.id);delete x.audio}x.purged=td();n++;
        });
      });
      if(n&&!dry)DB.touch();return n;
    }
    function lastDone(){var l=SC().filter(function(x){return x.status!=='open'}).sort(function(a,b){return (a.start||'')<(b.start||'')?1:-1});return l[0]}
    function pending(){var o=[];SC().forEach(function(s){(s.tasks||[]).forEach(function(t){if(!t.done)o.push({s:s,t:t})})});return o}



        function tickLive(){
      var s=getS(sid);if(!s||!ov||view!=='live')return;var A=+CF.alerte,rem=A*60-elapsed(s);timerWarning='';
      if(A>0){if(rem<=0){timerWarning='Temps écoulé.';if(!shownEnd){shownEnd=true;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}}else if(rem<=300){timerWarning='Il reste '+Math.ceil(rem/60)+' min.';if(!shown5){shown5=true;try{navigator.vibrate&&navigator.vibrate(150)}catch(e){}}}}
      drawSession();updChip();
    }

    function $e(i){return ov&&ov.querySelector('#'+i)}
    function startWake(){try{if(navigator.wakeLock&&!wake)navigator.wakeLock.request('screen').then(function(w){wake=w}).catch(function(){})}catch(e){}}
    function stopWake(){try{if(wake){wake.release();wake=null}}catch(e){}}
    /* ---------- enregistrement audio (facultatif, local) ----------
       Déclenché à la main dans « En séance », avec case d'accord cochée. Le son est gardé dans une base IndexedDB à part (`adnwin_audio`, par morceaux de 5 s),
       jamais envoyé, jamais dans les sauvegardes ni les exports ; les métadonnées (id, durée, taille) sont dans `s.audio`. Aucune transcription automatique. */
    var REC=null;
    function aDB(){return new Promise(function(ok,ko){try{var r=indexedDB.open('adnwin_audio',1);r.onupgradeneeded=function(){r.result.createObjectStore('clips')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){ko(r.error)}}catch(e){ko(e)}})}
    function aTx(mode,fn){return aDB().then(function(db){return new Promise(function(ok,ko){var t=db.transaction('clips',mode),st=t.objectStore('clips'),res=fn(st);t.oncomplete=function(){db.close();ok(res&&res.result)};t.onerror=function(){db.close();ko(t.error)}})})}
    function aPut(k,v){return aTx('readwrite',function(st){return st.put(v,k)})}
    function aGet(k){return aTx('readonly',function(st){return st.get(k)})}
    function aDel(k){return aTx('readwrite',function(st){return st.delete(k)}).catch(function(){})}
    function aKeys(){return aTx('readonly',function(st){return st.getAllKeys()})}
    function aGC(){try{var ref={};allSeances().forEach(function(x){if(x.s.audio)ref[x.s.audio.id]=1});if(REC)ref[REC.id]=1;aKeys().then(function(ks){(ks||[]).forEach(function(k){if(!ref[k])aDel(k)})}).catch(function(){})}catch(e){}}
    function recMime(){var c=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'];for(var i=0;i<c.length;i++){try{if(window.MediaRecorder&&MediaRecorder.isTypeSupported(c[i]))return c[i]}catch(e){}}return ''}
    function recStart(s){
      var ok=$e('sc-aok'),m=$e('sc-amsg');
      if(!window.MediaRecorder||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){if(m)m.textContent='Cet appareil ne permet pas l\'enregistrement audio dans le navigateur.';return}
      if(!ok||!ok.checked){if(m)m.textContent='Coche d\'abord l\'accord de la personne.';return}
      if(REC){if(m)m.textContent='Un enregistrement est déjà en cours.';return}
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
        var mime=recMime(),mr;try{mr=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(function(t){t.stop()});if(m)m.textContent='Enregistrement impossible sur cet appareil.';return}
        var rid=id('a');REC={id:rid,sid:s.id,did:DB.current(),mr:mr,stream:stream,chunks:[],t0:Date.now(),mime:mr.mimeType||mime||'audio/webm'};
        var R=REC;
        mr.ondataavailable=function(e){if(e.data&&e.data.size){R.chunks.push(e.data);aPut(R.id,{mime:R.mime,chunks:R.chunks.slice()}).catch(function(){})}};
        mr.onstop=function(){
          try{R.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
          var size=R.chunks.reduce(function(a,b){return a+b.size},0),sec=Math.round((Date.now()-R.t0)/1000);
          aPut(R.id,{mime:R.mime,chunks:R.chunks.slice()}).catch(function(){}).then(function(){
            withD(R.did,function(){var x=(store.__seances||[]).filter(function(y){return y.id===R.sid&&!y.deleted})[0];if(x){x.audio={id:R.id,mime:R.mime,sec:sec,size:size,at:x.audio&&x.audio.at||iso()};x.upd=iso()}});
            if(REC===R)REC=null;if(ov&&(view==='live'||view==='clot'))render();updChip();
          });
        };
        mr.onerror=function(){try{mr.stop()}catch(e){}};
        mr.start(5000);
        s.audio={id:rid,mime:R.mime,rec:true,at:iso()};s.audioOk=true;putS(s);render();updChip();
      }).catch(function(){if(m)m.textContent='Micro refusé ou indisponible : autorise le micro pour cette page dans le navigateur.'})
    }
    function recStop(){if(REC&&REC.mr&&REC.mr.state!=='inactive'){try{REC.mr.stop()}catch(e){}}}


    function audioLoad(s){
      var a=$e('sc-au');if(!a||!s||!s.audio)return;clearAudio();var generation=audioGeneration;
      aGet(s.audio.id).then(function(r){if(generation!==audioGeneration||!a.isConnected)return;if(!r||!r.chunks||!r.chunks.length){audioStatus='Audio introuvable sur cet appareil (enregistré ailleurs ou supprimé).';a.style.display='none';drawSession();return}var b=new Blob(r.chunks,{type:r.mime||'audio/webm'});audioURL=URL.createObjectURL(b);a.src=audioURL;a._blob=b}).catch(function(){if(generation===audioGeneration){audioStatus='Lecture audio impossible sur cet appareil.';drawSession()}})
    }
    /* ---------- clôture ---------- */
    function prefill(s){
      if(s.pref)return;s.pref=1;var M=s.marks||[],ln=function(ks){return M.filter(function(m){return ks.indexOf(m.k)>-1}).map(function(m){return '['+ft(m.t)+'] '+(KINDS[m.k][0]==='Point marquant'?'':KINDS[m.k][0]+' : ')+(m.x||'(point marquant)')})};
      if(!s.d)s.d=ln(['M','Q','E','B','V']).join('\n');
      if(!s.a)s.a=ln(['R']).join('\n');
      if(!s.next)s.next=M.filter(function(m){return m.k==='X'&&m.x}).map(function(m){return m.x}).join('\n');
      if(!s.tasks||!s.tasks.length)s.tasks=M.filter(function(m){return m.k==='T'&&m.x}).map(function(m){return {id:id('t'),x:m.x,done:false}});
      if(!s.p)s.p=(s.tasks.length?'Tâches : '+s.tasks.map(function(t){return t.x}).join(' ; '):'');
      s.n=s.n||SC().filter(function(x){return x.status!=='open'&&x.id!==s.id}).length+1;
      putS(s);
    }


    function iaWhy(){try{var p=redacProvider();return iaReady(p)}catch(e){return ''}}

    function ficheText(s){
      var L=['Ma séance du '+fd(s.date)];if(s.retiens)L.push('','Ce que je retiens :',s.retiens);if(s.decide)L.push('','Ce qu’on a décidé :',s.decide);
      var ts=(s.tasks||[]).filter(function(t){return t.x});if(ts.length){L.push('','Ce que je fais d\'ici la prochaine fois :');ts.forEach(function(t){L.push('- '+t.x)})}
      if(s.rdv){var rm=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s.rdv);if(rm){var rd=new Date(+rm[1],+rm[2]-1,+rm[3],+rm[4],+rm[5]);L.push('','Prochain rendez-vous : '+rd.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+rm[4]+'h'+rm[5])}}
      return L.join('\n');
    }
    /* ---------- export de la séance complète (un seul PDF, pour le praticien) ---------- */
    function mdSafe(l){return String(l).replace(/^(\s*)([#>|])/,function(m,a,c){return a+(c==='|'?'/':'\u202f'+c)})}
    function mdDem(t,dem){return String(t||'').replace(/\r/g,'').split('\n').map(function(l){var m=/^(#{1,6})(\s+.*)$/.exec(l);return m?'#'.repeat(Math.min(6,m[1].length+dem))+m[2]:l}).join('\n')}
    function isHtmlDoc(t){return /^\s*(<!doctype|<html|<head|<body|<div|<section|<article|<main|<h[1-6]|<p[\s>]|<table|<ul|<style)/i.test(String(t||''))}
    function h2md(h,dem){
      var doc;try{doc=new DOMParser().parseFromString(String(h||''),'text/html')}catch(e){return ''}
      if(!doc||!doc.body)return '';
      doc.querySelectorAll('script,style,noscript,template,svg,canvas,button,input,select,textarea,iframe,object,embed').forEach(function(n){n.remove()});
      var out=[],buf='';
      function sp(t){return String(t||'').replace(/[\s ]+/g,' ')}
      function inl(el){return sp(el.textContent).trim()}
      function flush(){buf.split('\n').forEach(function(l){l=l.trim();if(l)out.push(mdSafe(l))});if(buf.trim())out.push('');buf=''}
      function walk(n){Array.prototype.forEach.call(n.childNodes,function(c){
        if(c.nodeType===3){buf+=sp(c.nodeValue);return}
        if(c.nodeType!==1)return;
        var tg=c.tagName.toLowerCase(),t;
        if(/^h[1-6]$/.test(tg)){flush();t=inl(c);if(t)out.push('#'.repeat(Math.min(6,+tg.charAt(1)+dem))+' '+t,'');return}
        if(tg==='br'){buf+='\n';return}
        if(tg==='ul'||tg==='ol'){flush();var k=0;Array.prototype.forEach.call(c.children,function(li){if(li.tagName.toLowerCase()!=='li')return;k++;t=inl(li);if(t)out.push((tg==='ol'?k+'. ':'- ')+t)});out.push('');return}
        if(tg==='table'){flush();var rows=[];c.querySelectorAll('tr').forEach(function(tr){var cs=[];Array.prototype.forEach.call(tr.children,function(td){if(/^t[hd]$/i.test(td.tagName))cs.push(inl(td).replace(/\|/g,'/')||' ')});if(cs.length)rows.push(cs)});
          if(rows.length){var n2=Math.max.apply(null,rows.map(function(r){return r.length}));rows.forEach(function(r){while(r.length<n2)r.push(' ')});out.push('| '+rows[0].join(' | ')+' |','|'+rows[0].map(function(){return '---'}).join('|')+'|');rows.slice(1).forEach(function(r){out.push('| '+r.join(' | ')+' |')});out.push('')}return}
        if(tg==='blockquote'){flush();t=inl(c);if(t)out.push('> '+t,'');return}
        if(tg==='pre'){flush();String(c.textContent||'').split('\n').forEach(function(l){if(l.trim())out.push(mdSafe(l.trim()))});out.push('');return}
        if(tg==='hr'){flush();return}
        var blk=/^(p|div|section|article|main|header|footer|nav|aside|details|summary|figure|figcaption|dl|dt|dd|li|form|fieldset|label|tr|center)$/.test(tg);
        if(blk)flush();walk(c);if(blk)flush();
      })}
      walk(doc.body);flush();
      return out.join('\n').replace(/\n{3,}/g,'\n\n').trim();
    }
    function docMd(t,dem){if(!t)return '';return isHtmlDoc(t)?h2md(t,dem):mdDem(t,dem)}
    function seanceMd(s){
      return Promise.all([dGet(s,'prepa'),dGet(s,'cr')]).then(function(r){
        var L=[],cell=function(t){return String(t==null?'':t).replace(/\|/g,'/').replace(/\s*\n\s*/g,' ')||' '};
        var hr=s.start?new Date(s.start).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'';
        L.push('# Séance du '+fd(s.date)+' : '+nm(store));
        L.push('*'+[kind(store),hr?'début '+hr:'',s.status==='open'?'en cours':dur(s)+' min',s.status==='done'?'clôturée':(s.status==='open'?'en cours':'à compléter'),accLabel(store,s),(s.in!=null||s.out!=null)?'état '+(s.in!=null?s.in:'–')+' -> '+(s.out!=null?s.out:'–')+' (sur 10)':''].filter(Boolean).join(' · ')+'*');
        L.push('','*Document du '+tmTok('{{prat}}',sport())+' : il peut contenir des notes et des alertes à ne pas transmettre.*');
        if(s.purged)L.push('','Préparation, compte rendu, transcription et audio retirés de l\'appli le '+fd(s.purged)+' (voir le Drive).');
        if((s.tags||[]).length)L.push('','**Thèmes** : '+s.tags.join(', '));
        var pp=r[0]||s.prepa;
        if(pp)L.push('','## Préparation','',docMd(pp,2));
        if((s.marks||[]).length){L.push('','## Repères de la séance','','| Temps | Type | Texte |','|---|---|---|');s.marks.forEach(function(m){L.push('| '+ft(m.t)+' | '+(KINDS[m.k]?KINDS[m.k][0]:m.k)+' | '+cell(m.x)+' |')})}
        var cr=r[1]||s.cr;
        if(cr)L.push('','## Compte rendu','',docMd(cr,2));
        if(s.d||s.a||s.p||s.next){L.push('','## Notes de la séance');[['Données',s.d],['Analyse (hypothèses de travail)',s.a],['Plan',s.p],['À explorer la prochaine fois',s.next]].forEach(function(x){if(x[1])L.push('','### '+x[0],'',mdDem(x[1],2))})}
        var ts=(s.tasks||[]).filter(function(t){return t.x});
        if(ts.length){L.push('','## Tâches pour la prochaine séance','');ts.forEach(function(t){L.push('- '+(t.done?'(faite) ':'')+mdSafe(t.x))})}
        if(s.rdv){var rm=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s.rdv);if(rm){var rd=new Date(+rm[1],+rm[2]-1,+rm[3],+rm[4],+rm[5]);L.push('','**Prochain rendez-vous** : '+rd.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+rm[4]+'h'+rm[5])}}
        if(s.retiens)L.push('','## Ce que je retiens (fiche pour la personne)','',mdDem(s.retiens,2));if(s.decide)L.push('','## Ce qu’on a décidé','',mdDem(s.decide,2));
        var em=(store.__emdr||[]).filter(function(x){return !x.deleted&&x.date===s.date});
        if(em.length&&window.emdrMd){L.push('','## Stimulation EMDR');em.forEach(function(x){L.push('',window.emdrMd(x))})}
        var tests=window.tmDayMd?window.tmDayMd(s.date):[];
        tests.forEach(function(x){L.push('',mdDem(x.md,1).replace(/^## /,'## Test : '))});
        if(s.plaud)L.push('','## Annexe : transcription','',String(s.plaud).replace(/\r/g,'').split('\n').map(mdSafe).join('\n'));
        return L.join('\n');
      });
    }
    function seanceExport(s,msg){
      if(!s||typeof pdfDownload!=='function'){if(msg)msg.textContent='Export impossible sur cet appareil.';return}
      if(msg)msg.textContent='Préparation du PDF…';
      seanceMd(s).then(function(md){
        var nmF=(typeof tmFileName==='function'?tmFileName:function(p){return p.join('_')+'.md'})(['Seance',nm(store),s.date||td()]);
        return pdfDownload(nmF,md);
      }).then(function(r){if(msg)msg.textContent=r==='annule'?'Export annulé.':'Séance exportée en PDF.'},function(){if(msg)msg.textContent='Export impossible.'});
    }
    /* ---------- historique ---------- */
    function allSeances(){var o=[];everyone().forEach(function(x){(x.d.__seances||[]).filter(function(s){return !s.deleted}).forEach(function(s){o.push({did:x.id,name:nm(x.d),k:kind(x.d),s:s})})});return o}

    /* ---------- actions ---------- */
    function startS(){
      if(!String(store['f-nom']||'').trim()){view='hub';render();return}
      var ex=getS(sid);var s={id:id('s'),at:iso(),date:td(),start:iso(),status:'open',tags:[],marks:[],tasks:[]};
      var P0=store.__prepa;if(P0&&P0.txt&&isHtml(P0.txt)){P0.html=P0.txt;P0.txt='';P0.name=P0.name||'Préparation collée'}
      if(P0&&(P0.txt||dHas(P0,'pp'))){if(P0.txt)s.prepa=P0.txt;if(P0.html){s.prepaHtml=P0.html;s.prepaName=P0.name||''}if(P0.doc)s.prepaDoc=P0.doc;delete store.__prepa}ppEdit=false;
      putS(s);refreshLive();sid=s.id;shown5=false;shownEnd=false;q=null;ai=null;view='live';render();updChip();
    }
    function onClick(e){
      var t=e.target.closest('button');if(!t)return;
      var d=t.dataset;
      if(d.v){view=d.v;render();return}
      if(d.act){act(d.act,t);return}
      if(d.k){var s=getS(sid);if(s&&!KINDS[d.k][1]){addMark(s,d.k,'')}else{q={k:d.k};render();var i=$e('sc-qx');if(i)i.focus()}return}
      if(d.emo){var i2=$e('sc-qx');if(i2)i2.value=d.emo;return}
      if(d.tag){var s2=getS(sid);s2.tags=s2.tags||[];var ix=s2.tags.indexOf(d.tag);if(ix>=0)s2.tags.splice(ix,1);else s2.tags.push(d.tag);putS(s2);render();return}
      if(d.mdel!==undefined){var s3=getS(sid);s3.marks.splice(+d.mdel,1);putS(s3);render();return}
      if(d.tdel){var s4=getS(sid);s4.tasks=(s4.tasks||[]).filter(function(x){return x.id!==d.tdel});putS(s4);drawSession();return}
    }
    function addMark(s,k,x){s.marks=s.marks||[];s.marks.push({t:Math.round(elapsed(s)),k:k,x:x});putS(s);q=null;render()}
    function act(a,t){
      var d=t.dataset,s=sid?getS(sid):null;
      if(a==='close'){closeSc();return}
      if(a==='newperson'){closeSc();window.adnNewPerson(d.kind);return}
      if(a==='quicknote'){q={k:'M'};render();var qn=$e('sc-qx');if(qn){qn.focus();qn.scrollIntoView({block:'center'})}return}
      if(a==='ppedit'){ppEdit=true;render();return}
      if(a==='ppcancel'){ppEdit=false;render();return}
      if(a==='hvo'){var k=t.dataset.hvo||'',doc=null,ttl='';
        if(k==='pp'){doc=dGet(store.__prepa,'pp');ttl='Ma préparation'}
        else{var pz=k.split(':'),so=getS(pz[1]);if(so){if(pz[0]==='pp'){doc=dGet(so,'prepa');ttl=so.status==='open'?'Ma préparation':'Préparation du '+fd(so.date)}else{doc=dGet(so,'cr');ttl='Compte rendu du '+fd(so.date)}}}
        if(doc)doc.then(function(h){if(h)hvOpen(k,h,ttl);else alert('Document introuvable sur cet appareil. Il est peut-être dans une sauvegarde : importe-la pour le retrouver.')});return}
      if(a==='ppdone'){var Pd=store.__prepa;ppEdit=false;clearTimeout(ppT);if(Pd&&Pd.txt&&isHtml(Pd.txt)){var Pn={upd:iso()};dSet(Pn,'pp',Pd.txt,'Préparation collée').then(function(){store.__prepa=Pn;saveStore();render()});return}saveStore();render();return}
      if(a==='ppclear'){if(!confirm('Supprimer cette préparation ?'))return;dDrop(store.__prepa,'pp');delete store.__prepa;ppEdit=false;saveStore();render();return}
      if(a==='ink'){inkOpen(sid||null);return}
      if(a==='inkhub'){inkOpen(null);return}
      if(a==='start'){startS();return}
      if(a==='resume'||a==='openclot'){ai=null;clotBack=view==='hist'?'hist':'hub';var go=function(){var o=getS(d.sid);view=(o&&o.status==='open')?'live':'clot';sid=d.sid;shown5=false;shownEnd=false;render()};if(d.did&&d.did!==DB.current()){DB.select(d.did);loadPlayer()}go();return}
      if(a==='smove'){var om=getS(d.sid);if(!om)return;if(REC&&om.audio&&REC.id===om.audio.id){var mq=$e('sc-msg');if(mq)mq.textContent='Arrête d\'abord l\'enregistrement.';return}
        if(!window.adnFind)return;
        window.adnFind({title:'Réaffecter la séance à',pick:function(tid){
          var src=DB.current();if(tid===src)return;var T=(DB.peek().players[tid]||{}).data;if(!T)return;
          if(!confirm('Réaffecter la séance du '+fd(om.date)+' de '+nm(store)+' à '+nm(T)+' ? Les repères, notes, tâches, transcription, documents et pages du cahier la suivent.'))return;
          var copy=JSON.parse(JSON.stringify(om));
          copy.upd=iso();
          withD(tid,function(){var A=store.__seances=store.__seances||[],i=A.findIndex(function(x){return x.id===copy.id});if(i>=0)A[i]=copy;else A.push(copy)});
          var ix=(store.__seances||[]).findIndex(function(x){return x.id===om.id});if(ix>=0)store.__seances[ix]={id:om.id,at:om.at,date:om.date,deleted:true,upd:iso()};
          var SD=store;cahRead(SD).then(function(cj){if(!cj)return;var mine=cj.pages.filter(function(q){return q.sid===om.id});if(!mine.length)return;cj.pages=cj.pages.filter(function(q){return q.sid!==om.id});return cahWrite(SD,cj).then(function(){saveStore();return cahRead(T)}).then(function(tj){tj=tj||{v:2,pages:[]};tj.pages=tj.pages.concat(mine);return cahWrite(T,tj)}).then(function(){withD(tid,function(){})})}).catch(function(){});
          saveStore();if(sid===om.id)sid=null;refreshLive();updChip();render();var m3=$e('sc-msg');if(m3)m3.textContent='Séance réaffectée à '+nm(T)+'.'}});return}
      if(a==='sdel'){var o=getS(d.sid);if(!o)return;var lab=fd(o.date)+(o.status==='open'?' (en cours)':'');if(!confirm('Supprimer définitivement la séance du '+lab+' ? Repères, notes, tâches, transcription et pages du cahier seront supprimés.'))return;var SD2=store;cahRead(SD2).then(function(cj){if(!cj)return;var rest=cj.pages.filter(function(q){return q.sid!==o.id});if(rest.length===cj.pages.length)return;cj.pages=rest;return cahWrite(SD2,cj).then(function(){saveStore()})}).catch(function(){});if(o.audio){if(REC&&REC.id===o.audio.id)recStop();aDel(o.audio.id)}dDrop(o,'cr');dDrop(o,'prepa');var ix=(store.__seances||[]).findIndex(function(x){return x.id===o.id});if(ix>=0)store.__seances[ix]={id:o.id,at:o.at,date:o.date,deleted:true,upd:iso()};saveStore();if(sid===o.id)sid=null;refreshLive();updChip();render();var mm2=$e('sc-msg');if(mm2)mm2.textContent='Séance supprimée.';return}
      if(a==='arec'){if(s)recStart(s);return}
      if(a==='astop'){recStop();return}
      if(a==='adl'){var au=$e('sc-au');if(au&&au._blob){var ex=/mp4/.test(s.audio.mime||'')?'m4a':(/ogg/.test(s.audio.mime||'')?'ogg':'webm'),fnA='seance-'+(s.date||'')+'.'+ex;window.adnSave(au._blob,fnA)}return}
      if(a==='adel'){if(!s||!s.audio)return;if(!confirm('Supprimer définitivement l\'audio de cette séance ?'))return;var aid=s.audio.id;aDel(aid);s.audio=null;putS(s);render();return}
      if(a==='gotest'){closeSc();location.hash=d.h;return}
      if(a==='cancelq'){q=null;render();return}
      if(a==='addmark'){var x=$e('sc-qx');addMark(s,q.k,x?x.value.trim():'');return}
      if(a==='emdr'){if(window.emdrOpen)window.emdrOpen();return}
      if(a==='crdel'){if(!confirm('Retirer ce compte rendu de la séance ?'))return;dDrop(s,'cr');putS(s);render();return}
      if(a==='end'){if(!confirm('Terminer la séance ?'))return;clotBack='hub';if(REC&&REC.sid===s.id)recStop();s.end=iso();s.status='clot';s.dur=Math.max(1,Math.round((new Date(s.end)-new Date(s.start))/60000));putS(s);refreshLive();view='clot';render();updChip();return}
      if(a==='addtask'){var i=$e('sc-newtask');if(i&&i.value.trim()){(s.tasks=s.tasks||[]).push({id:id('t'),x:i.value.trim(),done:false});putS(s);i.value='';drawSession()}return}
      if(a==='done'||a==='draft'){s.status=a==='done'?'done':'clot';if(a==='done'){dDrop(s,'prepa');delete s.prepa}putS(s);var m=$e('sc-msg');if(m)m.textContent=a==='done'?'Séance clôturée.':'Brouillon enregistré.';if(a==='done'){var bk=clotBack;purgeAuto();setTimeout(function(){view=bk;render()},600)}return}
      if(a==='print'){printFiche(s);return}
      if(a==='sexp'){var sx2=getS(d.sid)||s;seanceExport(sx2,$e('sc-xmsg')||$e('sc-msg'));return}
      /* 5.12.171 : « Ce qu'on retient » : la fiche relue part dans « Mes documents » de l'espace en ligne de la personne (dépôt chiffré, un emplacement libre, rien n'est remplacé) */
      if(a==='sendfiche'){var m3=$e('sc-msg');if(!s.retiens&&!s.decide&&!(s.tasks||[]).some(function(t){return t.x})){if(m3)m3.textContent='Écris d’abord « Ce que je retiens » ou « Ce qu’on a décidé ».';return}
        if(!window.afDepositFiche){if(m3)m3.textContent='Dépôt indisponible ici.';return}
        if(!confirm('Déposer cette fiche dans l’espace en ligne de '+nm(store)+' ? Relis-la :\n\n'+ficheText(s)))return;
        if(m3)m3.textContent='Dépôt…';window.afDepositFiche('Ma séance du '+fd(s.date),ficheText(s)).then(function(msg){var m4=$e('sc-msg');if(m4)m4.textContent=msg});return}
      if(a==='copyfiche'){var m2=$e('sc-msg');try{navigator.clipboard.writeText(ficheText(s)).then(function(){if(m2)m2.textContent='Texte copié.'},function(){if(m2)m2.textContent='Copie impossible.'})}catch(e){if(m2)m2.textContent='Copie impossible.'}return}
      if(a==='pick'){window.adnFind({title:'Choisir la personne',pick:function(id){if(id!==DB.current()){DB.select(id);loadPlayer()}render()}});return}
      if(a==='ai'){aiRun(s);return}
      if(a==='aiuse'||a==='aiover'){if(!ai)return;['d','a','p'].forEach(function(k){if(a==='aiover'||!s[k]||!s[k].trim())s[k]=ai[k]});if(ai.tasks&&ai.tasks.length&&!(s.tasks||[]).length)s.tasks=ai.tasks.map(function(x){return {id:id('t'),x:x,done:false}});ai=null;putS(s);render();return}
      if(a==='aino'){ai=null;drawSession();return}
    }
    function onInput(e){
      var t=e.target,s=sid?getS(sid):null;
      if(t.id==='sc-aok'&&s){s.audioConsent=t.checked;putS(s);return}
      if(t.dataset.sel==='doss'&&e.type==='change'){DB.select(t.value);loadPlayer();if(view==='hub'||view==='avant'||view==='hist')render();return}
      if(t.dataset.ppf&&e.type==='change'){readFile(t,function(txt,name,h){if(!txt.trim())return;var Pf={upd:iso()},done=function(){dDrop(store.__prepa,'pp');store.__prepa=Pf;ppEdit=false;saveStore();render()};if(h)dSet(Pf,'pp',txt,name).then(done);else{Pf.txt=txt;done()}});return}
      if(t.dataset.pp&&isHtml(t.value)&&t.value.length<=HMAX){var Pc={upd:iso()},hv=t.value;t.value='';dSet(Pc,'pp',hv,'Préparation collée').then(function(){dDrop(store.__prepa,'pp');store.__prepa=Pc;ppEdit=false;saveStore();render()});return}
      if(t.dataset.ge){var G1=store.__entretien1||(store.__entretien1={});G1[t.dataset.ge]=t.value;G1.upd=iso();clearTimeout(geT);geT=setTimeout(saveStore,400);return}
      if(t.dataset.pp){ppEdit=true;if(store.__prepa&&store.__prepa.doc)dDrop(store.__prepa,'pp');store.__prepa={txt:t.value,upd:iso()};if(!t.value.trim())delete store.__prepa;clearTimeout(ppT);ppT=setTimeout(saveStore,400);return}
      if(t.dataset.in&&s){s.in=+t.value;var o=$e('sc-inv');if(o)o.textContent=t.value;t.setAttribute('aria-valuetext',t.value);putS(s);return}
      if(t.dataset.al){CF.alerte=+t.value;saveCf();shown5=false;shownEnd=false;return}
      if(t.dataset.cf==='keep'){var nk=+t.value,ok=keepN();if(nk&&(!ok||nk<ok)&&!confirm('Les préparations, comptes rendus, transcriptions et audios des séances plus anciennes que les '+nk+' dernières seront retirés de l\'appli. Vérifie qu\'ils sont dans ton Drive. Continuer ?')){t.value=String(ok);return}CF.keep=nk;if(nk)CF.keepOk=1;saveCf();var pn=purge();if(pn){var m5=$e('sc-msg');if(m5)m5.textContent=pn+' séance(s) allégée(s).'}return}
      if(t.dataset.cf){CF[t.dataset.cf]=t.value;saveCf();return}
      if(t.dataset.tk&&e.type==='change'){var q2=t.dataset.tk.split(':'),os=getS(q2[0]);if(os){(os.tasks||[]).forEach(function(x){if(x.id===q2[1]){x.done=t.checked;x.doneAt=iso()}});putS(os);render()}return}
      if(!s)return;
      if(t.dataset.crf&&e.type==='change'){readFile(t,function(txt,name,h){if(!txt.trim())return;if(h)dSet(s,'cr',txt,name).then(function(){putS(s);render()});else{s.cr=txt;putS(s);render()}});return}
      if(t.dataset.f==='cr'&&isHtml(t.value)&&t.value.length<=HMAX){var hc=t.value;t.value='';s.cr='';dSet(s,'cr',hc,'Compte rendu collé').then(function(){putS(s);render()});return}
      if(t.dataset.f){var f=t.dataset.f,vv=t.type==='checkbox'?t.checked:t.value;if(['n','dur','out','prix'].indexOf(f)>-1)vv=vv===''?null:+vv;s[f]=vv;lazy(s);return}
      if(t.dataset.tx){(s.tasks||[]).forEach(function(x){if(x.id===t.dataset.tx)x.x=t.value});lazy(s);return}
      if(t.id==='sc-file'&&t.files&&t.files[0]){var fl=t.files[0];if(fl.size>400000){alert('Fichier trop volumineux (400 Ko maximum).');return}var rd=new FileReader();rd.onload=function(){s.plaud=String(rd.result||'');putS(s);render()};rd.readAsText(fl)}
    }
    function printFiche(s){
      var w=window.open('','_blank');if(!w){alert('Autorise les fenêtres pour imprimer.');return}
      var ts=(s.tasks||[]).filter(function(t){return t.x});
      var rdvHtml='';if(s.rdv){var rm=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s.rdv);if(rm){var rd=new Date(+rm[1],+rm[2]-1,+rm[3],+rm[4],+rm[5]);rdvHtml='<p style="margin-top:24px"><strong>Prochain rendez-vous :</strong> '+E(rd.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+' à '+rm[4]+'h'+rm[5]+'</p>'}}
      var fh='<!doctype html><meta charset="utf-8"><title>Ma séance</title><style>body{font:16px/1.5 Georgia,serif;max-width:640px;margin:40px auto;padding:0 20px;color:#16202a}h1{font-size:24px}h2{font-size:17px;margin-top:24px}li{margin:6px 0}small{color:#667}</style><h1>Ma séance du '+E(fd(s.date))+'</h1>'+(s.retiens?'<h2>Ce que je retiens</h2><p>'+E(s.retiens).replace(/\n/g,'<br>')+'</p>':'')+(s.decide?'<h2>Ce qu’on a décidé</h2><p>'+E(s.decide).replace(/\n/g,'<br>')+'</p>':'')+(ts.length?'<h2>Ce que je fais d\'ici la prochaine fois</h2><ul>'+ts.map(function(t){return '<li>'+E(t.x)+'</li>'}).join('')+'</ul>':'')+rdvHtml+'<p><small>Mental Win</small></p><script>setTimeout(function(){window.print()},300)<\/script>';w.document.write(window.adnAnon?window.adnAnon.html(fh):fh);w.document.close();
    }
    window.SC_LIST=function(){return allSeances()};
    var SYS="Tu aides un psychologue à rédiger sa note de séance. À partir des repères horodatés et, s'il y en a, de la transcription, rédige en français : « donnees » (faits : ce qui a été dit et observé, sans interprétation), « analyse » (hypothèses de travail prudentes, jamais de diagnostic), « plan » (suite, tâches, prochaine séance), « taches » (liste courte de tâches données à la personne). N'invente rien : ce qui n'est pas dans le texte n'est pas écrit. Aucun nom propre : écris « la personne ». Réponds UNIQUEMENT par un objet JSON {\"donnees\":\"\",\"analyse\":\"\",\"plan\":\"\",\"taches\":[]}, sans texte autour.";
    function aiRun(s){
      if(aiBusy)return;var pr=redacProvider(),why=iaReady(pr);if(why){aiStatus=why;drawSession();return}
      /* 5.12.121 : le texte lu du cahier (pages de cette séance) rejoint le brouillon */
      cahRead(store).then(function(cj){var t='';if(cj&&cj.pages){var g=cj.pages.filter(function(q){return q.sid===s.id});t=g.map(function(q){return q.txt||''}).filter(Boolean).join('\n\n')}aiRun2(s,pr,t)},function(){aiRun2(s,pr,'')});
    }
    function aiRun2(s,pr,cah){
      var txt='Repères horodatés :\n'+(s.marks||[]).map(function(m){return '['+ft(m.t)+'] '+KINDS[m.k][0]+(m.x?' : '+m.x:'')}).join('\n')+(s.tags&&s.tags.length?'\nThèmes : '+s.tags.join(', '):'')+(s.plaud?'\n\nTranscription :\n'+s.plaud.slice(0,60000):'')+(cah?'\n\nNotes manuscrites du praticien (cahier, lues puis relues ; [souligné], [entouré], [trait appuyé] marquent ce qu’il a voulu souligner, à prendre comme points importants) :\n'+cah.slice(0,20000):'');
      var nm=$e('sc-ai-names');window.__scNames=nm?nm.value:'';iaSetNames(window.__scNames);var masked=pseudo(txt);
      if((typeof iaPrevOn!=='function'||!iaPrevOn())&&!confirm('Texte qui sera envoyé à '+iaName(pr)+' (début) :\n\n'+masked.slice(0,900)+(masked.length>900?'\n[…] '+masked.length+' caractères au total':'')+'\n\nLes noms listés, e-mails et numéros sont masqués. Relis : envoyer ?'))return;
      var generation=aiGeneration,did=DB.current(),session=s.id;function active(){return generation===aiGeneration&&ov&&view==='clot'&&sid===session&&DB.current()===did}
      aiBusy=true;aiStatus='Rédaction en cours avec '+iaName(pr)+'…';drawSession();
      iaGen(pr,SYS,masked).then(function(out){if(!active())return;var m=String(out||'').match(/\{[\s\S]*\}/);if(!m)throw new Error('réponse illisible, réessaie');var j=JSON.parse(m[0]);ai={d:String(j.donnees||''),a:String(j.analyse||''),p:String(j.plan||''),tasks:Array.isArray(j.taches)?j.taches.map(String):[]};aiStatus='Brouillon prêt à relire.'}).catch(function(err){if(active())aiStatus='Échec : '+err.message}).finally(function(){if(active()){aiBusy=false;drawSession()}});
    }
    /* ---------- pastille de l'en-tête ---------- */
    function updChip(){
      hvTick();var c=document.getElementById('bSeance');if(!c)return;
      var o=LV,g=document.getElementById('goSea'),gs=document.getElementById('goSeaSub');
      if(g&&gs){if(o){g.classList.add('live');var lvn='';try{var lvp=DB.list().filter(function(p){return p.id===o.did})[0];lvn=lvp&&lvp.name||''}catch(e){}gs.textContent='En cours'+(lvn?' avec '+lvn:'')+' · '+ft((Date.now()-new Date(o.s.start).getTime())/1000)+' · appuie pour reprendre';g.dataset.st='live'}else if(g.dataset.st!=='idle'){g.classList.remove('live');g.dataset.st='idle';homeSub()}}
      var elapsed=o?ft((Date.now()-new Date(o.s.start).getTime())/1000):'',tools=document.getElementById('bTools'),state=tools&&tools.querySelector('.header-session-state');
      if(tools){tools.classList.toggle('has-session',!!o);tools.setAttribute('aria-label','Outils de séance'+(o?' — séance en cours, '+elapsed:''));if(state){state.hidden=!o;state.textContent=o?'En cours · '+elapsed:''}}
      if(o){window.ADNReact.toolChip(c,{kind:'session',elapsed:elapsed});c.classList.add('live');c.dataset.st='live';c.setAttribute('aria-label','Reprendre la séance en cours, '+elapsed)}else if(c.dataset.st!=='idle'){window.ADNReact.toolChip(c,{kind:'session'});c.classList.remove('live');c.dataset.st='idle';c.setAttribute('aria-label','Centre de séance : avant, pendant, après')}
    }
    /* Carte « Séance » de l'accueil */
    function homeSub(){
      var gs=document.getElementById('goSeaSub'),g=document.getElementById('goSea');if(!gs||(g&&g.dataset.st==='live'))return;
      var t='Préparer, mener et clôturer une séance';
      gs.textContent=t;
    }
    function init(){
      var h=document.querySelector('.appbar');if(!h||document.getElementById('bSeance'))return;
      var b=document.createElement('button');b.id='bSeance';b.type='button';b.className='chip';b.textContent='Séance';b.setAttribute('aria-label','Séance : avant, pendant, après');b.title='Séance';
      var actions=document.getElementById('headerToolActions');if(actions)actions.insertBefore(b,actions.firstChild);else h.insertBefore(b,document.getElementById('playerChip'));
      function go(){var o=LV;if(o&&o.did===DB.current()&&!ov){sid=o.s.id;openSc('live',o.s.id)}else openSc('hub')}
      css();refreshLive();b.addEventListener('click',go);setTimeout(dMigrate,1500);
      var g=document.getElementById('goSea');if(g)g.addEventListener('click',function(e){e.preventDefault();go()});
      homeSub();window.addEventListener('hashchange',function(){setTimeout(homeSub,60)});
      setInterval(updChip,1000);updChip();
      document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-sc]');if(!a)return;e.preventDefault();if(a.dataset.did&&a.dataset.did!==DB.current()){DB.select(a.dataset.did);loadPlayer()}openSc(a.dataset.sc)});
    }
    window.scClose=function(){if(ov)closeSc()};
    /* 5.12.13 : « Terminer et enregistrer » d'une conduite de protocole crée (ou complète, si une séance du jour existe) la séance du centre, avec les repères ; le protocole garde son identifiant. */
    window.scLink=function(info){
      try{
        var T=td(),ex=SC().filter(function(x){return x.date===T}).sort(function(a,b){return (a.start||'')<(b.start||'')?1:-1})[0],s;
        if(ex)s=ex;else s={id:id('s'),at:iso(),date:T,start:iso(),end:iso(),dur:0,status:'clot',tags:[],marks:[],tasks:[]};
        s.marks=s.marks||[];
        (info.marks||[]).forEach(function(m){if(!s.marks.some(function(y){return y.k===m.k&&y.x===m.x}))s.marks.push({t:s.status==='open'?Math.round(elapsed(s)):0,k:m.k,x:m.x})});
        s.proto={i:info.i,ph:info.ph,t:info.t};putS(s);return s.id;
      }catch(e){return null}
    };
    window.scOpen=openSc;
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else setTimeout(init,0);
  })();
