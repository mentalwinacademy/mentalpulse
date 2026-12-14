/* ---------- Respiration guidée (tous les espaces) ----------
   Écran plein écran piloté par le praticien : cercle qui grandit à l'inspiration et se réduit à l'expiration,
   rythmes gérés en natif (plus de lien vers Cardia), son doux et vibration facultatifs.
   Aucune mesure, aucune caméra, aucune donnée de séance enregistrée : seuls le dernier rythme, la durée et les options
   sont gardés dans localStorage `adnwin_resp` (jamais dans les sauvegardes, jamais envoyés).
   Outil de guidage, pas un soin : contre-indications rappelées avant les rythmes avec rétention du souffle.
   Lien partageable <appli>/respi/#/respi/<rythme>/<minutes>[/<durées>] : page AUTONOME (public/respi/index.html, générée par build.py avec ce même fichier,
   `window.RESP_STANDALONE`), sans l'appli ni ses données ni aucun bouton de sortie vers elle ; mode « solo », réglages non enregistrés.
   Dans l'appli, l'ancienne adresse #/respi/... redirige vers cette page (newnav.js). `respLink(idExercice)` : lien proposé dans le compte rendu pour les exercices de respiration. */
(function(){
  var KEY='adnwin_resp';
  /* [inspiration, rétention poumons pleins, expiration, rétention poumons vides] en secondes.
     `dbl` : la 2e valeur est une seconde inspiration (soupir cyclique), pas une rétention.
     `ev` : niveau de preuve de l'appli (Solide seulement avec source dans la page Sources). */
  var RH=[
    {k:'coh55',th:'calm',t:'Cohérence 5-5',d:'Se calmer sans s\'endormir',p:[5,0,5,0],m:5,ev:'Plausible',n:'Respiration lente, environ 6 cycles par minute (études sur la variabilité cardiaque). Protocole « 3-6-5 » : 3 fois par jour, 6 respirations par minute, 5 minutes ; rien ne garantit l\'effet d\'une fréquence précise, à essayer plusieurs jours.'},
    {k:'r161',th:'calm',t:'Urgence 1-6-1',d:'Quand ça monte : 1 minute, une seule fois',p:[5,0,5,0],m:1,ev:'Plausible',n:'Exercice d\'urgence : 1 minute, 6 respirations (5 secondes d\'inspiration, 5 d\'expiration), une seule fois. Même rythme que la cohérence 5-5, version courte ; à essayer avant d\'en avoir besoin.'},
    {k:'ancre',th:'calm',t:'Respiration d\'ancre',d:'Trois respirations pour poser ou déclencher son ancre',p:[4,0,6,0],m:1,ev:'Plausible',n:'Trois respirations lentes, expiration plus longue que l\'inspiration, à faire avec son mot-clé (dit dans la tête à l\'expiration) et son geste. Mot-clé et routine : preuves solides ; le rythme exact n\'est pas démontré.'},
    {k:'coh46',th:'calm',t:'Cohérence 4-6',d:'Récupérer plus vite',p:[4,0,6,0],m:5,ev:'Plausible',n:'Expiration plus longue que l\'inspiration : rythme lent, effets modestes dans les études.'},
    {k:'soupir',th:'calm',t:'Soupir cyclique',d:'Faire retomber la tension vite',p:[4,1.5,8,0],m:5,dbl:true,ev:'Plausible',n:'Double inspiration par le nez puis longue expiration. Un essai contrôlé (5 min par jour) a montré une amélioration de l\'humeur ; les durées exactes sont celles de l\'appli.'},
    {k:'carre',th:'focus',t:'Carrée 4-4-4-4',d:'Se concentrer sous pression',p:[4,4,4,4],m:4,ret:true,ev:'À tester',n:'Peu d\'études directes sur ce rythme.'},
    {k:'f478',th:'sleep',t:'4-7-8',d:'S\'endormir',p:[4,7,8,0],m:4,ret:true,ev:'À tester',n:'Peu d\'études directes sur ce rythme.'},
    {k:'p555',th:'focus',t:'5-5-5',d:'Avant une prise de parole',p:[5,5,5,0],m:3,ret:true,ev:'À tester',n:'Peu d\'études directes sur ce rythme.'},
    {k:'ton33',th:'wake',t:'Tonique 3-3',d:'Remonter la vigilance',p:[3,0,3,0],m:3,ev:'À tester',n:'Rythme plus rapide : à essayer, pas à prolonger en cas de vertige.'},
    {k:'activ',th:'wake',t:'Activation (thoracique)',d:'Monter en énergie',p:[2,0,1,0],m:2,max:3,caut:true,ev:'À tester',n:'Respiration thoracique rapide : inspiration par le haut du thorax, expiration courte. Limitée à 3 minutes, à arrêter au moindre vertige.',nin:'Inspire (thorax)'},
    {k:'libre',th:'own',t:'Rythme libre',d:'Durées à régler',p:[4,0,6,0],m:5,free:true,ev:'À tester',n:'Durées choisies par le {{prat}}.'}
  ];
  /* Exercices de la bibliothèque (test-exercices.js) qui sont de la respiration : identifiant -> rythme et durée. */
  var EXR={act3:['coh55',3],anx1:['coh55',5],rlx1:['coh46',3],st_p1:['coh46',3],sa_1:['coh46',3],pc_m3:['coh46',3],so_q2:['coh46',3],ax_s1:['coh46',3]};
  /* Musiques d'ambiance fournies par Darius (public/musique/, mp3 compressés) ; `pad` = nappe générée sur l'appareil. */
  var TRK=[['quiet-stream','Quiet Stream'],['forest-to-cosmos','Forest to Cosmos'],['weightless-woodland','Weightless Woodland'],['pad','Nappe douce (sans fichier)']];
  var S={k:'coh55',min:5,snd:true,vib:true,vibU:false,epu:false,mus:false,trk:'quiet-stream',free:[4,0,6,0],kw:''};
  try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){
    if(RH.some(function(r){return r.k===o.k}))S.k=o.k;
    if(o.min>=1&&o.min<=20)S.min=Math.round(o.min);
    if(typeof o.kw==='string')S.kw=o.kw.slice(0,24);
    S.snd=o.snd!==false;S.epu=o.epu===true;S.mus=o.mus===true;if(typeof o.trk==='string'&&(o.trk==='pad'||TRK.some(function(t){return t[0]===o.trk})))S.trk=o.trk;if(o.vibU===true){S.vibU=true;S.vib=!!o.vib}
    if(Array.isArray(o.free)&&o.free.length===4&&o.free.every(function(x){return x>=0&&x<=12}))S.free=o.free.map(Math.round);
  }}catch(e){}
  var solo=null,S0=null;
  /* Page autonome seulement : proposer de la mettre sur l'écran d'accueil (Android : invite du navigateur ; iPhone / iPad : consigne). */
  var homeEvt=null,homeHint='';
  function homeState(){if(!window.RESP_STANDALONE)return null;var inst=false;try{inst=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){}return inst?null:{hint:homeHint}}
  function homeAsk(){
    if(homeEvt){var e=homeEvt;homeEvt=null;e.prompt();e.userChoice.then(function(){homeHint='';render()},function(){});return}
    var ua=navigator.userAgent||'',ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
    homeHint=ios?"Sur iPhone ou iPad : touche le bouton Partager du navigateur, puis « Sur l’écran d’accueil ». Cet exercice s’ouvrira ensuite d’un seul geste.":"Dans le menu du navigateur (trois points), choisis « Ajouter à l’écran d’accueil » ou « Installer l’application ».";render()
  }
  if(window.RESP_STANDALONE)window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();homeEvt=e});
  function save(){if(solo)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  function R(k){for(var i=0;i<RH.length;i++)if(RH[i].k===k)return RH[i];return RH[0]}
  function pat(){var r=R(S.k);return r.free?S.free.slice():r.p.slice()}
  function hasRet(){var r=R(S.k),p=pat();return r.caut||(r.dbl?p[3]>0:(p[1]>0||p[3]>0))}
  /* Vibration automatique : activée d'office quand l'appareil sait vibrer (Android), ligne masquée sinon (iPhone, iPad, ordinateur). */

  function maxMin(){return R(S.k).max||20}
  function num(x){return String(x).replace('.',',')}
  function fmt(p){var r=R(S.k);if(r.dbl)return num(p[0])+' + '+num(p[1])+' puis '+num(p[2]);return p.filter(function(x){return x>0}).map(num).join('-')}
  function linkFor(k,min,p){return location.origin+location.pathname.replace(/[^\/]*$/,'').replace(/superv\/$/,'')+'respi/#/respi/'+k+'/'+min+(k==='libre'?'/'+p.join('-'):'')}
  function selLink(keys){return location.origin+location.pathname.replace(/[^\/]*$/,'').replace(/superv\/$/,'')+'respi/#/respi/sel/'+keys.join(',')}
  /* segments d'un cycle : nom, durée, échelle de départ et d'arrivée, nature (pour le son) */
  function segs(r,p){
    var o=[];
    if(r.dbl){
      o.push({n:'Inspire par le nez',d:p[0],a:.45,b:.85,c:0});
      if(p[1]>0)o.push({n:'Inspire encore un peu',d:p[1],a:.85,b:1,c:3});
      o.push({n:'Expire longuement',d:p[2],a:1,b:.45,c:2});
      if(p[3]>0)o.push({n:'Retiens',d:p[3],a:.45,b:.45,c:1});
      return o;
    }
    if(p[0]>0)o.push({n:r.nin||'Inspire',d:p[0],a:.45,b:1,c:0});
    if(p[1]>0)o.push({n:'Retiens',d:p[1],a:1,b:1,c:1});
    if(p[2]>0)o.push({n:(r.k==='ancre'&&S.kw?'Expire : « '+S.kw+' »':'Expire'),d:p[2],a:1,b:.45,c:2});
    if(p[3]>0)o.push({n:'Retiens',d:p[3],a:.45,b:.45,c:1});
    return o;
  }

  var ov=null,mode='setup',run=null,raf=0,ac=null,wl=null,prevFocus=null;

  function css(){
    if(document.getElementById('resp-css'))return;
    var st=document.createElement('style');st.id='resp-css';
    st.textContent='#resp{position:fixed;inset:0;z-index:9998;display:flex;flex-direction:column;font-family:inherit;color:#e9eef2;background:#0f1a24;overflow:auto}'+
    '#resp .rs-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid #243445}'+
    '#resp h2{margin:0;font-size:18px;flex:1;color:#e9eef2;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#resp button{font:inherit;color:inherit;min-height:44px;border-radius:10px;border:1px solid #3a516a;background:#1b2b3b;padding:8px 14px;cursor:pointer}'+
    '#resp button.pr{background:#256a9c;border-color:#256a9c;color:#fff;font-weight:700}#resp button:disabled{opacity:.45;cursor:default}'+
    '#resp .rs-body{padding:14px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}'+
    '#resp .rs-opt{display:flex;gap:10px;align-items:flex-start;border:1px solid #2c4156;border-radius:12px;padding:10px 12px;margin:0 0 8px;cursor:pointer;background:#142230}'+
    '#resp .rs-opt.on{border-color:#5fb3e6;background:#1a3042}#resp .rs-opt input{margin-top:4px;width:20px;height:20px;flex:none}'+
    '#resp .rs-opt b{display:block}#resp .rs-opt span{color:#a9bccd;font-size:13px}'+
    '#resp .rs-warn{background:#3a2f12;border:1px solid #8a6d1c;color:#f3e2b0;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14px;line-height:1.4}'+
    '#resp label.rs-l{display:flex;align-items:center;gap:10px;margin:10px 0;min-height:44px}#resp label.rs-l input[type=checkbox]{width:22px;height:22px;flex:none}'+
    '#resp input[type=range]{width:100%}#resp input[type=number]{width:64px;min-height:40px;border-radius:8px;border:1px solid #3a516a;background:#142230;color:#e9eef2;padding:4px 8px;font:inherit}'+
    '#resp .rs-fr{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}#resp .rs-fr label{display:flex;flex-direction:column;font-size:12px;color:#a9bccd;gap:2px}'+
    '#resp .rs-mut{color:#a9bccd;font-size:13px;line-height:1.4}'+
    '#resp .rs-run{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px 14px;min-height:0}'+
    '#resp .rs-stage{position:relative;width:var(--st);height:var(--st);margin:calc(var(--st)*.09) 0;flex:none;display:flex;align-items:center;justify-content:center}'+
    '#resp .rs-run{--st:min(66vw,30vh,330px);--c:#3f95d0;--g:rgba(95,179,230,.35);position:relative;overflow:hidden}#resp .rs-run[data-k=out]{--c:#d9946c;--g:rgba(230,160,120,.32)}#resp .rs-run[data-k=hold]{--c:#8a8fd6;--g:rgba(150,155,230,.32)}#resp .rs-run[data-k=pre],#resp .rs-run[data-k=end]{--c:#5f7f9a;--g:rgba(120,150,180,.25)}'+
    '#resp .rs-run>*{position:relative}#resp .rs-run>.rs-amb{position:absolute;left:50%;top:42%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;border-radius:50%;background:radial-gradient(circle,var(--g) 0,transparent 32%);opacity:.55;transform:scale(.8);will-change:transform;pointer-events:none;transition:background .9s ease}'+
    '#resp .rs-run{padding:6px 14px calc(8px + env(safe-area-inset-bottom,0px));gap:1.2vh;justify-content:space-evenly}'+
    '#resp .rs-run>.rs-sil{position:relative;order:0;flex:none;align-self:stretch;width:100%;height:auto;max-height:11vh;object-fit:cover;object-position:center;opacity:.55;pointer-events:none;-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent);mask-image:linear-gradient(to bottom,#000 55%,transparent)}#resp .rs-run>.rs-stage{order:1}#resp .rs-run>.rs-info{order:2}#resp .rs-run>.rs-bt{order:3}'+
    '#resp .rs-run>.rs-fig{position:relative;order:4;flex:none;width:min(46vw,22vh,190px);pointer-events:none}#resp .rs-fig img{display:block;width:100%;height:auto;opacity:.72;filter:brightness(.92) saturate(.9);-webkit-mask-image:radial-gradient(ellipse 70% 74% at 50% 52%,#000 58%,transparent 100%);mask-image:radial-gradient(ellipse 70% 74% at 50% 52%,#000 58%,transparent 100%)}#resp .rs-fig .gl{position:absolute;left:33%;top:40%;width:34%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0,var(--c) 38%,transparent 72%);opacity:.3;will-change:transform,opacity;transition:background .9s ease}'+
    '@media (max-height:520px){#resp .rs-run>.rs-sil,#resp .rs-run>.rs-fig{display:none}}'+
    '#resp .rs-wv{position:absolute;inset:0;border-radius:50%;border:2px solid var(--c);opacity:0;pointer-events:none}#resp .rs-run[data-k=out] .rs-wv{animation:rs-wave 2.6s ease-out infinite}#resp .rs-run[data-k=out] .rs-wv+.rs-wv{animation-delay:1.3s}'+
    '#resp .rs-run[data-k=hold] .rs-halo{animation:rs-pulse 2.2s ease-in-out infinite}#resp .rs-run[data-k=hold] .rs-ring .pg{animation:rs-glow 2.2s ease-in-out infinite}'+
    '@keyframes rs-wave{0%{transform:scale(.75);opacity:.4}100%{transform:scale(1.35);opacity:0}}@keyframes rs-pulse{0%,100%{opacity:.55}50%{opacity:1}}@keyframes rs-glow{0%,100%{stroke-opacity:.55}50%{stroke-opacity:1}}'+
    '#resp .rs-halo{position:absolute;inset:-14%;border-radius:50%;background:radial-gradient(circle,var(--g) 0,var(--g) 38%,transparent 70%);transform:scale(.45);will-change:transform;pointer-events:none;transition:background .9s ease}'+
    '#resp .rs-c{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.42),rgba(255,255,255,0) 62%),radial-gradient(circle at 60% 70%,rgba(0,0,0,.22),rgba(0,0,0,0) 65%),var(--c);box-shadow:0 0 60px var(--g);transform:scale(.45);will-change:transform;transition:background-color .9s ease,box-shadow .9s ease}'+
    '#resp .rs-ring{position:absolute;inset:-9%;width:118%;height:118%;transform:rotate(-90deg);pointer-events:none}#resp .rs-ring circle,#resp .rs-ring path{fill:none;stroke-width:1.6}#resp .rs-ring .dot{fill:var(--c)}#resp .rs-ring.poly{transform:none}#resp .rs-ring.poly path{stroke-linejoin:round}#resp .rs-ring .dot{fill:var(--c);stroke:none;transition:fill .9s ease}#resp .rs-ring .tr{stroke:rgba(255,255,255,.10)}#resp .rs-ring .pg{stroke:var(--c);stroke-linecap:round;transition:stroke .9s ease}'+
    '@media (prefers-reduced-motion:reduce){#resp .rs-c,#resp .rs-halo,#resp .rs-ring .pg,#resp .rs-amb{transition:none}#resp .rs-wv{display:none}#resp .rs-run[data-k] .rs-halo,#resp .rs-run[data-k] .rs-ring .pg{animation:none}}'+
    '#resp.rs-epu .rs-amb,#resp.rs-epu .rs-halo,#resp.rs-epu .rs-sil,#resp.rs-epu .rs-fig,#resp.rs-epu .rs-wv{display:none}#resp.rs-epu .rs-c{box-shadow:none}'+
    '#resp .rs-ph{position:relative;font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI","Helvetica Neue",Roboto,Arial,sans-serif;font-size:22px;font-weight:300;letter-spacing:.34em;padding-left:.34em;text-transform:uppercase;text-align:center;color:#f3f7fa;text-shadow:0 1px 10px rgba(0,0,0,.35)}#resp .rs-ph small{display:block;margin-top:2px;font-size:64px;font-weight:200;letter-spacing:0;padding-left:0;line-height:1.05;font-variant-numeric:tabular-nums}'+
    '#resp .rs-info{font-size:15px;color:#a9bccd;text-align:center;font-variant-numeric:tabular-nums}'+
    '#resp .rs-bt{display:flex;gap:10px}'+
    '#resp .rs-thx{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;padding:30px 24px}#resp .rs-thx h2{flex:none;white-space:normal;overflow:visible;font-size:24px;line-height:1.3;max-width:420px}#resp #rs-home{background:transparent;border:1px solid currentColor;margin-top:6px}#resp .rs-thx .rs-mut,#resp #rs-home+.rs-mut{max-width:420px}'+
    '#resp .rs-thc{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7cc8f2,#2e7fb8 70%);box-shadow:0 0 50px rgba(95,179,230,.35);margin-bottom:8px}'+
    '#resp .rs-th{margin:16px 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7fb7dc;font-weight:700}'+
    '#resp .rs-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
    '#resp .rs-t{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;border:1px solid #2c4156;border-radius:12px;padding:10px 12px;background:#142230;cursor:pointer;min-height:92px;box-sizing:border-box}'+
    '#resp .rs-t.on{border-color:#5fb3e6;background:#1a3042}#resp .rs-t:focus-visible{outline:2px solid #9fd3f2;outline-offset:2px}'+
    '#resp .rs-t b{font-size:15px;line-height:1.2}#resp .rs-t span{font-size:12.5px;color:#a9bccd;line-height:1.3}'+
    '#resp .rs-bds{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto;padding-top:4px;font-style:normal}'+
    '#resp .rs-bd{display:inline-block;font-size:11px;font-style:normal;padding:1px 8px;border-radius:999px;border:1px solid #3a516a;color:#a9bccd}'+
    '#resp .rs-bd.pl{color:#8fd6a8;border-color:#2f6b47;background:#12281c}#resp .rs-bd.at{color:#f0cf86;border-color:#7a5f1f;background:#2d2410}'+
    '#resp .rs-sel{background:#142230;border:1px solid #2c4156;border-radius:12px;padding:12px;margin:14px 0}'+
    '#resp .rs-bar{position:sticky;bottom:0;display:flex;gap:10px;margin:12px -14px 0;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:#0f1a24;border-top:1px solid #243445}'+
    '#resp .rs-bar .pr{flex:1}'+
    '#resp .rs-bar{flex-wrap:wrap}#resp .rs-bar a{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:12px;border:1px solid #3a516a;color:#9fd3f2;text-decoration:none;font-weight:700;font-size:14px}#resp.rs-app .rs-bar a{border-color:var(--accent-border);background:var(--surface);color:var(--accent)}'+
    /* Dans l'appli (menu et réglage d'un exercice) : mêmes couleurs, en-tête et boutons que le reste de l'appli ; l'exercice lui-même et la page partagée gardent le fond sombre. */
    '#resp.rs-app{color:var(--text);background:var(--bg)}'+
    '#resp.rs-app .rs-top{background:var(--surface);border-bottom:2px solid var(--accent);min-height:var(--bar-h,56px);box-sizing:border-box}'+
    '#resp.rs-app h2{color:var(--text);font-size:17px;font-weight:800}'+
    '#resp.rs-app button{border-radius:12px;border:1px solid var(--accent-border);background:var(--surface);color:var(--accent);font-weight:700}'+
    '#resp.rs-app button.pr{background:var(--accent-d);border-color:var(--accent-d);color:#fff}'+
    '#resp.rs-app .rs-t,#resp.rs-app .rs-sel,#resp.rs-app .rs-opt{background:var(--card,var(--surface));border-color:var(--line);color:var(--text)}'+
    '#resp.rs-app .rs-t.on,#resp.rs-app .rs-opt.on{border-color:var(--accent);background:var(--accent-bg)}#resp.rs-app .rs-t:focus-visible{outline-color:var(--accent)}'+
    '#resp.rs-app .rs-t span,#resp.rs-app .rs-mut,#resp.rs-app .rs-opt span,#resp.rs-app .rs-fr label{color:var(--muted)}'+
    '#resp.rs-app .rs-th{color:var(--accent)}#resp.rs-app .rs-bd{border-color:var(--line2);color:var(--muted)}'+
    '#resp.rs-app .rs-bd.pl{color:var(--ok);background:var(--ok-l);border-color:transparent}'+
    '#resp.rs-app .rs-bd.at{color:#7a5410;background:#fbf1dc;border-color:#ecd59e}#resp.rs-app .rs-warn{color:#5c4400;background:#fff3cd;border-color:#f0d98a}'+
    '@media (prefers-color-scheme:dark){#resp.rs-app .rs-bd.at{color:#f0cf86;background:#2d2410;border-color:#7a5f1f}#resp.rs-app .rs-warn{color:#f3e2b0;background:#3a2f12;border-color:#8a6d1c}}'+
    '#resp.rs-app input[type=number]{background:var(--surface);color:var(--text);border-color:var(--line2)}'+
    '#resp.rs-app .rs-bar{background:var(--bg);border-top:1px solid var(--line)}';
    document.head.appendChild(st);
  }

  /* ---------- son et vibration ---------- */
  function actx(){
    if(!S.snd&&!S.mus)return null;
    try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C()}if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}
  }
  function tone(f,dur,vol){
    if(!S.snd||(S.mus&&S.vib&&navigator.vibrate))return;
    var c=actx();if(!c)return;if(S.mus)vol*=0.5;
    try{
      var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
      o.type='sine';o.frequency.value=f;o.connect(g);g.connect(c.destination);
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.06);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
      o.start(t);o.stop(t+dur+0.05);
    }catch(e){}
  }
  /* Musique d'ambiance : nappe douce générée sur l'appareil (aucun fichier), qui s'éteint 5 s avant la fin. */
  var pad=null;
  function padStart(){
    var c=actx();if(!c)return;
    try{
      var g=c.createGain(),f=c.createBiquadFilter(),t=c.currentTime;
      f.type='lowpass';f.frequency.value=900;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.09,t+4);
      f.connect(g);g.connect(c.destination);
      [[110,0.5],[164.81,0.35],[220,0.3],[277.18,0.18],[329.63,0.14]].forEach(function(n,i){
        var o=c.createOscillator(),og=c.createGain(),l=c.createOscillator(),lg=c.createGain();
        o.type='sine';o.frequency.value=n[0];og.gain.value=n[1];
        l.frequency.value=0.05+i*0.03;lg.gain.value=n[1]*0.5;l.connect(lg);lg.connect(og.gain);
        o.connect(og);og.connect(f);o.start(t);l.start(t);
      });
      pad={g:g,off:false};
    }catch(e){pad=null}
  }
  var mus={k:'',url:'',el:null,loading:false};
  function musBase(){return (window.RESP_STANDALONE?'/':location.pathname.replace(/[^\/]*$/,'').replace(/superv\/$/,''))+'musique/'}
  /* Le fichier est chargé en entier (donc mis en cache hors ligne) avant le départ : la lecture démarre ensuite sans attente, dans le geste de l'utilisateur. */
  function musLoad(){
    if(!S.mus||S.trk==='pad'||mus.k===S.trk||mus.loading)return;
    var k=S.trk;mus.loading=true;
    fetch(musBase()+k+'.mp3').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){
      if(mus.url){try{URL.revokeObjectURL(mus.url)}catch(e){}}
      mus.url=URL.createObjectURL(b);mus.k=k;mus.loading=false;
    }).catch(function(){mus.loading=false;mus.k=''});
  }
  function musPlay(){
    if(S.trk==='pad'||mus.k!==S.trk||!mus.url)return false;
    try{var a=new Audio(mus.url);a.loop=true;a.volume=.55;mus.el=a;var p=a.play();if(p&&p.catch)p.catch(function(){});return true}catch(e){mus.el=null;return false}
  }
  function musStop(){if(mus.el){try{mus.el.pause()}catch(e){}mus.el=null}}
  function musFade(){
    var a=mus.el;if(!a||mus.fading)return;mus.fading=true;
    var v=a.volume,n=0,iv=setInterval(function(){n++;try{a.volume=Math.max(0,v*(1-n/18))}catch(e){}if(n>=18){clearInterval(iv);mus.fading=false}},250);
  }
  function padOff(){
    if(!pad||pad.off||!ac)return;pad.off=true;
    try{var t=ac.currentTime;pad.g.gain.cancelScheduledValues(t);pad.g.gain.setValueAtTime(Math.max(pad.g.gain.value,0.0001),t);pad.g.gain.exponentialRampToValueAtTime(0.0001,t+4.5)}catch(e){}
  }
  function buzz(ms){if(S.vib&&navigator.vibrate){try{navigator.vibrate(ms)}catch(e){}}}
  function cue(c){
    if(c===0){tone(520,0.7,0.12);buzz(70)}
    else if(c===2){tone(390,0.9,0.12);buzz([40,40,40])}
    else if(c===3){tone(600,0.3,0.08);buzz(40)}
    else tone(450,0.3,0.05);
  }

  /* ---------- fenêtre ---------- */
  function close(){
    stopRun();
    if(solo){try{S=JSON.parse(S0)}catch(e){}solo=null;S0=null}
    if(ov){(window.ADNResp||window.ADNReact).release(ov);ov.remove();ov=null}
    document.removeEventListener('keydown',onKey,true);
    document.body.style.overflow=bodyOv;
    if(prevFocus&&prevFocus.focus){try{prevFocus.focus()}catch(e){}}
  }
  var bodyOv='';
  function onKey(e){if(e.key==='Escape'&&ov&&!solo){e.stopPropagation();close()}}
  function open(){
    if(ov)return;
    openOv();
  }
  function openOv(){
    css();prevFocus=document.activeElement;
    ov=document.createElement('div');ov.id='resp';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Respiration guidée');
    document.body.appendChild(ov);bodyOv=document.body.style.overflow;document.body.style.overflow='hidden';
    document.addEventListener('keydown',onKey,true);
    mode=solo&&!solo.sel?'setup':'menu';render();
  }

    function render(){
    if(!ov)return;musLoad();ov.classList.toggle('rs-epu',!!S.epu);ov.classList.toggle('rs-app',!solo&&!window.RESP_STANDALONE&&(mode==='menu'||mode==='setup'));
    (window.ADNResp||window.ADNReact).breathing(ov,{state:{mode:mode,solo:!!solo,pick:!!(solo&&solo.sel),rhythms:(solo&&solo.sel?RH.filter(function(x){return solo.sel.indexOf(x.k)>=0}):RH),themes:THEMES,rhythm:R(S.k),settings:S,pattern:fmt(pat()),retention:hasRet(),max:maxMin(),vibration:!!navigator.vibrate,phases:segs(R(S.k),pat()).length,tracks:TRK,home:homeState(),onAction:function(action,key){if(action==='home'){homeAsk();return}if(action==='close'){close();return}if(action==='start'){start();return}if(action==='pause'){togglePause();return}if(action==='select'){S.min=R(key).m;S.k=key;save();mode='setup'}else if(action==='stop'){stopRun();mode=solo?'thanks':'setup'}else mode=action;render();if(ov)ov.scrollTop=0},onChange:function(key,value,index){if(key==='free'){var n=Math.round(value);if(!isFinite(n))n=S.free[index];S.free[index]=Math.max(index%2===0?2:0,Math.min(12,n))}else S[key]=(key==='kw'?String(value).slice(0,24):value);if(key==='vib')S.vibU=true;if(!solo)save();render()},link:function(){return linkFor(S.k,S.min,pat())},linkSel:selLink,onCopySel:function(keys){var url=selLink(keys);return (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(url):Promise.reject()).then(function(){return 'Lien copié (la personne ne voit que les '+keys.length+' exercices choisis, sans accès à tes dossiers) : '+url},function(){return url})},onCopy:function(){var url=linkFor(S.k,S.min,pat());return (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(url):Promise.reject()).then(function(){return 'Lien copié (la personne ouvre une page de respiration seule, sans accès à tes dossiers) : '+url},function(){return url})},connect:connectPaint}});
  }


  var THEMES=[['calm','Se calmer'],['focus','Se concentrer, se préparer'],['sleep','S\'endormir'],['wake','Se réveiller, monter en énergie'],['own','Sur mesure']];


  /* Menu : un clic sur un rythme ouvre l'exercice (fenêtre de réglage et de démarrage). */

  /* Fenêtre de l'exercice : description, durée, son, vibration, précaution à cocher, démarrage et lien à envoyer. */


  /* ---------- mode solo (lien partagé à la personne) ---------- */

  function soloOpen(parts){
    var sel=null;
    if(parts[1]==='sel'){sel=String(parts[2]||'').split(',').filter(function(x,i,a){return a.indexOf(x)===i&&RH.some(function(r){return r.k===x})}).slice(0,12);if(!sel.length)sel=null;else parts=['',sel[0],String(R(sel[0]).m)]}
    var k=parts[1],min=Math.round(+parts[2]),r=null,i;
    for(i=0;i<RH.length;i++)if(RH[i].k===k)r=RH[i];
    if(!r)r=RH[0];
    if(!(min>=1&&min<=(r.max||20)))min=r.m;
    var p=null;
    if(r.free&&parts[3]){var q=String(parts[3]).split('-').map(Number);if(q.length===4&&q.every(function(x){return x>=0&&x<=12&&x===Math.round(x)})&&q[0]>=2&&q[2]>=2)p=q}
    if(ov){stopRun();(window.ADNResp||window.ADNReact).release(ov);ov.remove();ov=null;document.removeEventListener('keydown',onKey,true);document.body.style.overflow=bodyOv}
    if(!solo)S0=JSON.stringify(S);
    solo={k:r.k,sel:sel};
    S.k=r.k;S.min=min;S.snd=true;S.vib=true;S.mus=false;if(p)S.free=p;
    openOv();
  }

  /* Fin de l'exercice (lien partagé) : message de remerciement, ni retour à l'appli ni autre écran. */


  /* ---------- séance de respiration ---------- */

  function start(){
    var p=pat(),sg=segs(R(S.k),p),tot=0;sg.forEach(function(x){tot+=x.d});if(tot<=0)return;
    actx();pad=null;mus.fading=false;if(S.mus&&!musPlay())padStart();
    /* pre : décompte de 5 secondes avant le premier cycle, pour s'installer. */
    run={p:p,sg:sg,tot:tot,dur:Math.min(S.min,maxMin())*60,el:0,pre:5,preS:0,last:performance.now(),ph:-1,paused:false,done:false};
    mode='run';render();
    try{if(navigator.wakeLock&&navigator.wakeLock.request)navigator.wakeLock.request('screen').then(function(l){wl=l},function(){})}catch(e){}
    raf=requestAnimationFrame(tick);
  }
  var runPaint=null,lastPaint=[.45,'','','','Pause','end',0,0];
  function connectPaint(fn){runPaint=fn}
  function paint(scale,phase,seconds,info,button,kind,frac,cyc){lastPaint=[scale,phase,seconds,info,button,kind||'end',frac||0,cyc||0];if(runPaint)runPaint.apply(null,lastPaint)}
  function togglePause(){
    if(!run)return;
    if(run.done){stopRun();mode=solo?'thanks':'setup';render();return}
    run.paused=!run.paused;run.last=performance.now();if(mus.el){try{run.paused?mus.el.pause():mus.el.play()}catch(e){}}if(ac&&S.mus){try{run.paused?ac.suspend():ac.resume()}catch(e){}}
    paint(lastPaint[0],lastPaint[1],lastPaint[2],lastPaint[3],run.paused?'Reprendre':'Pause',lastPaint[5],lastPaint[6],lastPaint[7]);
    if(!run.paused)raf=requestAnimationFrame(tick);
  }
  function stopRun(){
    if(raf)cancelAnimationFrame(raf);raf=0;run=null;musStop();
    if(wl){try{wl.release()}catch(e){}wl=null}
    if(ac){try{ac.close()}catch(e){}ac=null}
    if(S.vib&&navigator.vibrate){try{navigator.vibrate(0)}catch(e){}}
  }
  function ease(f){return (1-Math.cos(Math.PI*f))/2}
    function tick(now){
    if(!run||run.paused||!ov)return;var dt=(now-run.last)/1000;run.last=now;
    if(run.pre>0){run.pre-=dt;if(run.pre>0){var n=Math.ceil(run.pre);if(n!==run.preS){run.preS=n;tone(450,0.15,0.05)}paint(run.sg[0].a,'Prépare-toi',String(n),'Installe-toi, relâche les épaules. L’exercice commence dans '+n+' s.','Pause','pre',(5-run.pre)/5);raf=requestAnimationFrame(tick);return}dt=0}
    run.el+=dt;if(run.dur-run.el<=5){if(pad)padOff();musFade()}if(run.el>=run.dur){run.done=true;paint(.45,'Terminé','','Reviens doucement, à ton rythme.','Retour','end',0);tone(660,1.4,0.12);tone(495,1.8,0.1);buzz(200);if(solo)setTimeout(function(){if(solo&&run&&run.done){stopRun();mode='thanks';render()}},4000);return}
    var pos=run.el%run.tot,i=0,acc=0,g=run.sg;for(i=0;i<g.length;i++){if(pos<acc+g[i].d)break;acc+=g[i].d}if(i>=g.length){i=g.length-1;acc=run.tot-g[i].d}
    var sx=g[i],f=Math.min(1,Math.max(0,(pos-acc)/sx.d)),sc=sx.a+(sx.b-sx.a)*(sx.a===sx.b?0:ease(f)),left=Math.max(1,Math.ceil(sx.d-(pos-acc))),rem=Math.max(0,Math.ceil(run.dur-run.el));
    var cnt=sx.b>sx.a?String(Math.min(Math.ceil(sx.d),Math.floor(pos-acc)+1)):sx.b<sx.a?String(left):'\u00a0';/* inspiration : 1, 2, 3… ; expiration : …3, 2, 1 ; rétention : pas de chiffre */
    paint(sc,typeof tmTok==='function'&&typeof sport==='function'?tmTok(sx.n,sport()):sx.n,cnt,'Reste '+Math.floor(rem/60)+':'+('0'+(rem%60)).slice(-2)+' · rythme '+fmt(run.p)+' s','Pause',sx.b>sx.a?'in':sx.b<sx.a?'out':'hold',f,(i+f)/g.length);if(i!==run.ph){run.ph=i;cue(sx.c)}raf=requestAnimationFrame(tick);
  }


  /* ---------- accès : puce de l'en-tête, menus Outils, séance ---------- */
  function initChip(){
    css();
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-resp]');
    if(t){e.preventDefault();open()}
  });
  window.respOpen=open;
  window.respSolo=soloOpen;
  window.respLink=function(id){var e=EXR[id];return e?linkFor(e[0],e[1],[]):''};
  /* 5.12.80 : exercices envoyés à un athlète suivi (dossier du praticien) et ouverts dans son espace avec le bon rythme */
  window.respRhythms=function(){return RH.filter(function(r){return !r.free}).map(function(r){return {k:r.k,t:r.t,d:r.d,m:r.m,ev:r.ev,caut:!!r.caut}})};
  window.respExr=function(id){var e=EXR[id];return e?{k:e[0],m:e[1]}:null};
  window.respOpenAt=function(k,min){var r=R(k);if(ov)return;S.k=r.k;var m=Math.round(+min);S.min=m>=1&&m<=(r.max||20)?m:r.m;open()};
  function hashSolo(){
    var h=location.hash||'';
    if(h.indexOf('#/respi/')===0)soloOpen(h.slice(2).split('/'));
    else if(window.RESP_STANDALONE)soloOpen(['','coh55','5']);
    else if(solo)close();
  }
  window.addEventListener('hashchange',hashSolo);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){initChip();hashSolo()});else setTimeout(function(){initChip();hashSolo()},0);
})();
