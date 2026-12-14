  /* =====================================================================
     NAVIGATION PAR ÉCRANS (routeur, séance pas à pas, joueurs, profil)
     ===================================================================== */
  var AV={},SEQ=['plan'];
  function pageById(id){return PAGES.filter(function(p){return p.id===id})[0]}
  function pageTitle(id){if(id==='rapport')return 'Rapport pour '+coachArt(sport());var p=pageById(id);return p?p.t:''}
  function st(id){
    if(on('cf-'+id))return 2;
    var sec=document.getElementById('p-'+id);if(!sec)return 0;
    var n=$$('[data-save]',sec).filter(function(el){return !/^(sel|ct|cf|ex)-/.test(el.id)&&(el.type==='checkbox'?el.checked:el.value!=='')}).length;
    return n?1:0;
  }
  function applyVisibility(){
    var s=sport();
    $$('[data-only]').forEach(function(el){var l=el.dataset.only.split(' ');el.hidden=!(s&&match(l,s));if(el.classList.contains('adj'))el.dataset.tag=tagFor(l)});
    $$('[data-not]').forEach(function(el){el.hidden=!!(s&&match(el.dataset.not.split(' '),s))});
    $$('[data-feel]').forEach(function(d){var f=FEEL.filter(function(x){return x.id===d.dataset.feel})[0];d.hidden=!forSport(f,s)});
    $$('[data-t3]').forEach(function(d){var t=TESTS3.filter(function(x){return x.id===d.dataset.t3})[0];d.hidden=!forSport(t,s)});
    var num=0;SEQ=['plan'];AV={};
    PAGES.forEach(function(p){
      var sec=$('#p-'+p.id),avail=forSport(p,s);AV[p.id]=avail;
      var n=sec.querySelector('h2 .n');
      if(p.cat==='seance'&&avail&&on('sel-'+p.id)){num++;n.textContent=num;SEQ.push(p.id)}else n.textContent='';
      var dur=sec.querySelector('h2 .dur');if(dur&&p.min)dur.textContent=p.min+' min'+(p.opt?', optionnel':'');
      var row=$('#plan-grid').querySelector('[data-row="'+p.id+'"]');if(row)row.hidden=!avail;
    });
    $$('.rap-title').forEach(function(e){e.textContent='Rapport pour '+coachArt(s)});
    $$('.ev-head').forEach(function(e){e.textContent=s==='golf'?'Tendance de swing associée':(s?'Lecture ('+SPORTS[s].label.toLowerCase()+')':'Un échec évoque')});
    var all=SCREEN.concat(SCREEN2);
    $$('td.ev').forEach(function(td){var it=all.filter(function(x){return x.id===td.dataset.ev})[0];td.textContent=adj(it.ev,s)});
    var wk=isEndu(s)?WK.endurance:WK.base;
    $('#wk-h1').textContent=wk.h[0];$('#wk-h2').textContent=wk.h[1];
    $$('#track .wk-t').forEach(function(td,i){td.textContent=wk.w[i]});
    document.title='ADN Win'+(s?' '+SPORTS[s].label:'');
    buildNav();
  }
  var SPACE='prof',managementBack='accueil';
  var SPACE_NAMES={prof:'Profilage ADN',tests:'Test athlètes',super:'Mentorat de coachs',cab:'Cabinet'};
  function spaceName(){return SPACE_NAMES[SPACE]||'Profilage ADN'}
  function personName(){var n=v('f-nom');if(n)return n;return SPACE==='super'?'Nouveau coach':(SPACE==='cab'?'Nouveau client':(store.__role==='parent'?'Nouveau parent':'Nouvel athlète'))}
  function listRoute(){return SPACE==='super'?'sjoueurs':(SPACE==='cab'?'cjoueurs':(SPACE==='prof'&&store.__role==='parent'?'pjoueurs':(SPACE==='prof'?'joueurs':'tjoueurs')))}
  function personRoute(){return SPACE==='prof'?(store.__role==='parent'?'tests':'joueur'):'tests'}

    function buildNav(){
    var items=[],section='';function group(label){section=label;items.push({group:true,label:label,section:section})}function link(route,key,label,state){items.push({href:'#/'+route,route:route,key:key,label:label,state:state,section:section})}
    /* 5.12.162 (décision de Darius) : les mêmes menus sur toutes les pages, puis le dossier ouvert */
    group('Menus');link('accueil','⌂','Accueil');link('dossiers','D','Dossiers');items.push({seance:true,key:'S',label:'Séance',section:section});link('tests','T','Tests');link('suivi','V','Suivi');link('outils','O','Outils');items.push({href:'#/entreprise/accompagnements',route:'entreprise',key:'E',label:'Entreprise',section:section});link('reglages','R','Réglages');
    if(SPACE==='prof'&&store.__role!=='parent'){group('Dossier');link('joueur','B','Bilan');link('p/rapport','D','Documents')}
    if(SPACE==='prof'&&SEQ.length>1&&sport()){var cur=(location.hash||'').replace(/^#\/p\//,''),todo=SEQ.filter(function(id){return st(id)<2||id===cur}).slice(0,7);if(todo.length){group(st(SEQ[SEQ.length-1])===2?'Dernières étapes':'À faire ensuite');todo.forEach(function(id){link('p/'+id,String(SEQ.indexOf(id)),pageTitle(id),id==='plan'?undefined:st(id))});link('joueur','…',SEQ.length>todo.length?'Toutes les pages ('+SEQ.length+')':'Voir le bilan')}}
    if(SPACE==='prof'&&store.__role!=='parent'){group('Suivi de l’athlète');[['synthese','Synthèse de l’athlète'],['bilans','Évolution des bilans'],['suivi','Suivi sur 6 semaines'],['terrain','Observation vidéo de terrain'],['exos','Banque d’exercices']].forEach(function(x){if(AV[x[0]]!==false)link('p/'+x[0],'·',x[1])})}
    group('Outils de séance');items.push({respiration:true,key:'R',label:'Respiration guidée'});
    items.push({lib:true,key:'L',label:'Bibliothèque'});items.push({carnets:true,key:'K',label:'Carnets de suivi'});items.push({proto:true,key:'O',label:'Protocoles'});items.push({img:true,key:'I',label:'Imagerie et visualisation'});items.push({expo:true,key:'P',label:'Exposition (peurs)'});items.push({arret:true,key:'A',label:'Arrêt et addictions'});if(SPACE==='cab')items.push({emdr:true,key:'E',label:'Stimulation EMDR'});
    group('Gestion');link('supervises','V','Accès et abonnements');link('plus','+','Plus');items.push({finish:true,key:'T',label:'Terminer'});
    window.ADNReact.rail($('#rail'),{name:personName(),initials:initials(v('f-nom')||'?'),space:spaceName(),personRoute:personRoute(),items:items,route:curRoute().replace(/^t\/.*$/,'tests')});markActive();
  }

  function setSpace(sp){
    if(sp===SPACE&&$('#tabbar').dataset.sp===sp)return;
    SPACE=sp;document.body.classList.toggle('sp-tests',sp==='tests');document.body.classList.toggle('sp-super',sp==='super');document.body.classList.toggle('sp-cab',sp==='cab');
    var tb=$('#tabbar');tb.dataset.sp=sp;window.ADNReact.tabs(tb,{space:sp});tb.classList.remove('n4');
    $('#playerChip').setAttribute('href',sp==='prof'?'#/joueur':'#/tests');
    buildNav();
  }
  function applyWorkspaceAccent(view){
    document.documentElement.dataset.workspace=/^(accueil|reglages|notice|plus|supervises|dossiers|suivi)$/.test(view)?'neutral':(SPACE==='super'?'supervision':SPACE==='cab'?'cabinet':'athletes');
  }
  function curRoute(){return (location.hash||'').replace(/^#\/?/,'')||'accueil'}
  function markActive(){
    var r=curRoute();
    var rr=/^t\//.test(r)?'tests':(/^(dossiers|joueurs|cjoueurs|sjoueurs|pjoueurs)$/.test(r)?'dossiers':r);
    $$('#rail a').forEach(function(a){var o=a.dataset.r===rr;a.classList.toggle('on',o);if(o)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    var tab=r==='accueil'?'accueil':(r==='tests'||/^t\//.test(r))?'tests':(/^(dossiers|joueurs|cjoueurs|sjoueurs|pjoueurs|joueur)$/.test(r)||r.indexOf('p/')===0)?'dossiers':'plus';
    $$('#tabbar a').forEach(function(a){var o=a.dataset.tab===tab;a.classList.toggle('on',o);if(o)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  }
  function parentRoute(r){
    var p=r.split('/');
    if(p[0]==='p')return '#/joueur';
    if(p[0]==='notice'&&p[1])return '#/notice';
    if(p[0]==='t'){if(p[3]==='compterendu')return '#/t/'+p[1]+'/'+p[2]+'/resultat';return '#/tests'}
    if(r==='tests'&&SPACE==='prof')return (store.__role==='parent'?'#/pjoueurs':'#/joueur');
    if(r==='joueur'||r==='tests'||r==='plus')return '#/'+(DB.meta('lastList')==='dossiers'?'dossiers':listRoute());
    return '#/accueil';
  }
  function go(r){if(curRoute()===r)route(true);else location.hash='#/'+r}
  /* 5.12.166 (décision de Darius) : « Retour » = la page consultée juste avant (avec son dossier) ; « Retour à … » = la page nommée.
     Pile des pages vues dans cet onglet (sessionStorage), retour du navigateur reconnu ; sans page précédente, la page qui contient celle-ci. */
  var NAVH=[],NAVBACK=false;try{NAVH=JSON.parse(sessionStorage.getItem('adnwin_navh')||'[]')||[]}catch(e){NAVH=[]}
  function navSave(){try{sessionStorage.setItem('adnwin_navh',JSON.stringify(NAVH.slice(-60)))}catch(e){}}
  function navNote(){
    var h=location.hash||'#/accueil',d=DB.current()||'',top=NAVH[NAVH.length-1],byDos=/^#\/(joueur|tests|t\/|p\/)/.test(h);
    if(NAVBACK){NAVBACK=false;if(top&&top.h===h){top.d=d;navSave();return}}
    /* même page : on ne l'empile qu'une fois ; une page liée à un dossier compte à nouveau si le dossier change */
    if(top&&top.h===h&&(top.d===d||!byDos)){top.d=d;navSave();return}
    NAVH.push({h:h,d:d});if(NAVH.length>60)NAVH.shift();navSave();
  }
  function navHasBack(){return NAVH.length>1}
  function navBack(){
    if(!navHasBack()){var t=parentRoute(curRoute());if(t==='#/'+curRoute())t='#/accueil';location.hash=t;return}
    NAVH.pop();var e=NAVH[NAVH.length-1];navSave();
    if(e.d&&e.d!==DB.current()&&DB.list().some(function(p){return p.id===e.d})){DB.select(e.d);loadPlayer()}
    NAVBACK=true;if(location.hash===e.h)route(true);else location.hash=e.h;
  }
  window.adnNavBack=navBack;
  /* Plus : recherche d'un outil par son nom ; les groupes sans résultat se replient. */
  function plusFilter(q){
    var root=$('#v-plus');if(!root)return;q=String(q||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
    root.querySelectorAll('.tool-row').forEach(function(r){var t=(r.textContent||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');r.classList.toggle('plus-off',!!q&&t.indexOf(q)<0)});
    var man=$('#plusManage');if(!man)return;
    var kids=[].slice.call(man.children),i;
    for(i=0;i<kids.length;i++){if(kids[i].classList.contains('sect')){var any=false,j=i+1;for(;j<kids.length&&!kids[j].classList.contains('sect');j++){if(!kids[j].hidden&&kids[j].querySelector('.tool-row:not(.plus-off)')||kids[j].matches&&kids[j].matches('.tool-list')&&!kids[j].hidden&&kids[j].querySelector('.tool-row:not(.plus-off)'))any=true}kids[i].classList.toggle('plus-off',!any)}}
    man.querySelectorAll('.plus-prof>.sect,#plusDossier>.sect').forEach(function(h){var l=h.nextElementSibling;h.classList.toggle('plus-off',!(l&&l.querySelector('.tool-row:not(.plus-off)')))});
  }
  document.addEventListener('input',function(e){if(e.target&&e.target.id==='plusSearch')plusFilter(e.target.value)});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-seances]');if(!b)return;e.preventDefault();if(window.scOpen)window.scOpen('hist')});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-seance]');if(!b)return;e.preventDefault();var h=$('#bSeance');if(h)h.click()});
  /* Un même sélecteur pour les espaces et un menu d’outils avec de vraies commandes,
     afin de conserver leurs écouteurs et l’état de la séance en cours. */
  var headerRestore=null,headerNavigate=null,headerTrigger=null,headerAnchor=null,headerWatch=null;
  function positionHeaderPanel(){
    var panel=$('#headerPanel');if(!panel||panel.hidden||!headerAnchor)return;
    var anchor=headerAnchor;
    if(panel.dataset.kind==='spaces'){
      var button=headerAnchor.querySelector('#bSpace,[data-act="headerspaces"]');
            if(button)anchor=button;
      var gutter=innerWidth<600?12:16,cardWidth=Math.min(360,innerWidth-gutter*2);
      panel.style.paddingLeft=Math.max(gutter,Math.min(anchor.getBoundingClientRect().left,innerWidth-gutter-cardWidth))+'px';
    }else panel.style.removeProperty('padding-left');
    panel.style.paddingTop=(Math.ceil(anchor.getBoundingClientRect().bottom)+8)+'px';
  }
  function closeHeaderPanel(){
    var panel=$('#headerPanel');if(!panel||panel.hidden)return;
    panel.hidden=true;document.body.classList.remove('header-panel-open');$('#bSpace').setAttribute('aria-expanded','false');
    if(headerWatch){headerWatch.disconnect();headerWatch=null}headerAnchor=null;window.removeEventListener('resize',positionHeaderPanel);panel.style.removeProperty('padding-top');panel.style.removeProperty('padding-left');delete panel.dataset.kind;
    if(headerTrigger&&headerTrigger.hasAttribute('aria-expanded'))headerTrigger.setAttribute('aria-expanded','false');headerTrigger=null;
    if(headerRestore){var restore=headerRestore;headerRestore=null;restore()}
    document.querySelector('.appbar').appendChild(panel);headerNavigate=null;
  }
  function openHeaderPanel(kind,opt){
    opt=opt||{};if(opt.current==='entreprise')managementBack=curRoute();var panel=$('#headerPanel'),wasOpen=!panel.hidden;
    if(!wasOpen){
      headerTrigger=document.activeElement;headerAnchor=opt.host?opt.host.querySelector('.en-bar'):document.querySelector('.appbar');
      /* Hors du contexte d’empilement du header : le menu recouvre aussi la barre du bas. */
      (opt.host||document.body).appendChild(panel);panel.hidden=false;document.body.classList.add('header-panel-open');headerRestore=modalKeys(panel,closeHeaderPanel);
      window.addEventListener('resize',positionHeaderPanel);if(window.ResizeObserver){headerWatch=new ResizeObserver(positionHeaderPanel);headerWatch.observe(headerAnchor)}
      if(headerTrigger&&headerTrigger.getAttribute('aria-haspopup')==='dialog')headerTrigger.setAttribute('aria-expanded','true');
    }
    headerNavigate=opt.navigate||null;
    var spaces=kind==='spaces',current=opt.current||(curRoute()==='supervises'?'supervises':'')||(document.body.classList.contains('home')?'':(SPACE==='super'?'sjoueurs':(SPACE==='cab'?'cjoueurs':'joueurs')));
    $('#headerPanelTitle').textContent='Changer d’espace';
    panel.dataset.kind=kind;positionHeaderPanel();
    $('#bSpace').setAttribute('aria-expanded','true');
    window.ADNReact.spaceSelector($('#headerSpacesView'),{current:current,onSelect:function(dest){var navigate=headerNavigate;closeHeaderPanel();if(navigate){navigate(dest);return}if(dest==='entreprise'){if(window.entOpen)window.entOpen();return}go(dest)}});
    var first=panel.querySelector('[data-header-go][aria-current=true]')||panel.querySelector('[data-header-go]');
    (first||panel.querySelector('[data-header-close]')).focus();
  }
  window.adnHeaderSubtitle=function(sub){window.ADNReact.headerTitle(document.querySelector('.appbar .ttl'),$('#viewTitle').textContent,sub)};
  window.adnSpaces=function(opt){openHeaderPanel('spaces',opt)};
  function headerContext(view){
    var label=view==='supervises'?'Gestion':view==='reglages'?'Réglages':view==='notice'?'Aide':view==='accueil'?'Espaces':(SPACE==='super'?'Mentorat':(SPACE==='cab'?'Cabinet':'Athlètes'));
    $('#headerSpaceLabel').textContent=label;$('#bSpace').setAttribute('aria-label','Changer d’espace'+(view==='accueil'?'':' — '+label));
    $('#bHeaderSettings').hidden=view!=='accueil';
    var dest=parentRoute(curRoute()),back=navHasBack()?'Retour à la page précédente':dest==='#/accueil'?'Retour à l’accueil':(dest==='#/notice'?'Retour à la notice':(dest.indexOf('#/t/')===0?'Retour au résultat':(dest==='#/tests'?'Retour aux tests':(dest==='#/dossiers'?'Retour aux dossiers':dest==='#/joueur'?'Retour au dossier de '+personName():('Retour à la liste des '+(dest==='#/sjoueurs'?'coachs':(dest==='#/cjoueurs'?'clients':(dest==='#/pjoueurs'?'parents':'athlètes'))))))));
    $('#bBack').setAttribute('aria-label',back);$('#bBack').title=back;

  }
  (function(){
    var panel=$('#headerPanel');
    $('#bSpace').onclick=function(){openHeaderPanel('spaces')};
    panel.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Tab')e.stopPropagation()});
    panel.addEventListener('click',function(e){
      if(e.target.closest('#bResp,#bSeance'))closeHeaderPanel();
    },true);
    panel.addEventListener('click',function(e){
      e.stopPropagation();
      if(e.target===panel||e.target.closest('[data-header-close]')){closeHeaderPanel();return}
      if(e.target.closest('[data-header-spaces]')){openHeaderPanel('spaces');return}
      var b=e.target.closest('[data-header-go]'),a=e.target.closest('a[href]');
      if(!b&&!a)return;
      var dest=b?b.dataset.headerGo:a.getAttribute('href').replace(/^#\//,''),navigate=headerNavigate;
      e.preventDefault();closeHeaderPanel();
      if(navigate){navigate(dest);return}
      if(dest==='entreprise'){if(window.entOpen)window.entOpen();return}go(dest);
    });
  })();
  function route(scroll){
    closeHeaderPanel();
    var r=curRoute(),parts=r.split('/'),view=parts[0],id=parts[1],target=null,title='',sub='';
    if(!/^(supervises|reglages|notice)$/.test(view))managementBack=r;
    if(view==='entreprise'){if(window.entRoute)window.entRoute();return}
    if(window.entLeave&&!window.entLeave())return;
    if(view==='r'){location.replace('/repondre/'+location.hash);return}
    /* Le profilage ne s'ouvre que sur un athlète : si le dossier courant est un coach ou un parent, on bascule sur un athlète (ou un dossier vierge). */
    if((view==='joueur'||view==='p')&&(sport()==='coach'||sport()==='cabinet'||store.__role==='parent')){
      var AT=DB.list().filter(function(p){return !p.empty&&p.sport!=='coach'&&p.sport!=='cabinet'&&p.role!=='parent'})[0];
      if(AT)DB.select(AT.id);else{var VD=DB.list().filter(function(p){return p.empty&&p.sport!=='coach'&&p.sport!=='cabinet'&&p.role!=='parent'})[0];if(VD)DB.select(VD.id);else DB.create({})}
      loadPlayer();
    }
    var s=sport(),nom=v('f-nom')||(isEmpty(store)?'Nouvel athlète':'Athlète sans nom'),spl=s?SPORTS[s].label:'Sport à choisir';
    if(s==='coach'){nom=v('f-nom')||(isEmpty(store)?'Nouveau coach':'Coach sans nom');spl='Mentorat de coachs'}
    if(s==='cabinet'){nom=v('f-nom')||(isEmpty(store)?'Nouveau client':'Client sans nom');spl='Cabinet'}
    if(store.__role==='parent'){nom=v('f-nom')||'Parent sans nom';spl='Parent'+(v('f-enfant')?' de '+v('f-enfant'):'')}
    if(view==='seance'){var cur=store.__step;location.replace('#/p/'+(SEQ.indexOf(cur)>-1?cur:(SEQ[1]||'plan')));return}
    /* Un seul espace Athlètes depuis 2.41 : l'ancienne adresse des tests renvoie à la liste. */
    if(view==='tjoueurs'){location.replace('#/joueurs');return}
    /* 5.12.162 : menu Dossiers = la dernière liste ouverte (Athlètes, Clients, Coachs ou Parents) */
    /* 5.12.163 : liste unique des dossiers (#/dossiers = tous), filtres par type ; le retour d'un dossier mène à la dernière liste ouverte */
    if(/^(dossiers|joueurs|cjoueurs|sjoueurs|pjoueurs)$/.test(view)&&DB.meta('lastList')!==view)DB.meta('lastList',view);
    $$('.view').forEach(function(x){x.hidden=true});
    /* Ancienne adresse du lien de respiration : la personne n'entre jamais dans l'appli, on la renvoie vers la page autonome /respi/. */
    if(view==='respi'){location.replace(location.pathname.replace(/[^\/]*$/,'')+'respi/'+location.hash);return}
    if(view==='pjoueurs'||view==='dossiers')setSpace('prof');
    else if(view==='tests'||view==='t'||view==='sjoueurs'||view==='cjoueurs')setSpace(view==='sjoueurs'?'super':(view==='cjoueurs'?'cab':(sport()==='coach'?'super':(sport()==='cabinet'?'cab':'prof'))));
    else if(view==='joueurs'||view==='joueur'||view==='p')setSpace('prof');
    var manage=/^(supervises|reglages|notice)$/.test(view);document.body.classList.toggle('management-page',manage);var mn=$('#managementNav'),mb=$('#managementBack');if(mn)mn.hidden=!manage;if(mb){mb.href='#/'+managementBack;mb.textContent=managementBack==='accueil'?'Revenir à l’accueil':managementBack.indexOf('entreprise')===0?'Revenir à Entreprise':'Revenir à '+(SPACE==='cab'?'Cabinet':SPACE==='super'?'Mentorat':'Athlètes')+' · '+personName()}
    applyWorkspaceAccent(view);document.body.classList.toggle('questionnaire-active',view==='t'&&parts.length===3);
    var pb=$('#bBack');if(pb)pb.hidden=view==='accueil';
    var dt=$('#dosTabs');
    if(dt){
      /* 5.12.164 (décision de Darius) : onglets de la fiche pour tous les dossiers : Profil, Bilan, Tests, Séances, Suivi, Documents (Bilan et Documents : athlètes seulement) */
      var athD=SPACE==='prof'&&store.__role!=='parent',dosOn=!isEmpty(store)&&(view==='joueur'||(view==='tests'&&parts[1]!=='dossier')||view==='t'||view==='p')&&!(view==='tests'&&!v('f-nom')&&!athD);
      dt.hidden=!dosOn;$$('#dosTabs a[data-dt=bilan],#dosTabs a[data-dt=docs]').forEach(function(a){a.hidden=!athD});
      if(dosOn){var dk=(view==='p'&&(id==='rapport'||id==='fiche'))?'docs':view==='tests'&&(parts[1]==='profil'||parts[1]==='suivi')?parts[1]:((view==='tests'||view==='t')?'tests':'bilan');$$('#dosTabs a').forEach(function(a){var o=a.dataset.dt===dk;a.classList.toggle('on',o);if(o)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
    }
    var dtb=document.querySelector('#tabbar a[data-tab=dossier]');if(dtb)dtb.setAttribute('href',store.__role==='parent'?'#/tests':'#/joueur');
    var pman=$('#plusManage'),pdos=$('#plusDossier'),pem=$('#plusEmdr');document.querySelectorAll('#v-plus .plus-prof').forEach(function(x){x.hidden=SPACE!=='prof'});plusFilter('');var psr=$('#plusSearch');if(psr)psr.value='';if(pman)pman.hidden=false;if(pdos)pdos.hidden=SPACE==='prof';if(pem)pem.hidden=SPACE!=='cab';
    document.body.classList.toggle('home',view==='accueil');var bE=$('#bEmdr');if(bE)bE.hidden=!(SPACE==='cab'&&view==='cjoueurs');var bG=$('#bGroupes');if(bG)bG.hidden=!(SPACE==='prof'&&view==='joueurs');
    document.body.classList.toggle('ath',view==='r');if(view!=='r')ATH=null;
    if(view==='accueil'){target=$('#v-accueil');title='Accueil';sub='Choisis un espace'}
    else if(view==='sjoueurs'){var spaceDef=window.ADNReact.spaceByRoute(view);target=$('#v-joueurs');title=spaceDef.title;sub='Coachs';$('#listTitle').textContent=spaceDef.personLabel;$('#listLead').textContent=spaceDef.lead;$('#bNew').textContent=spaceDef.newLabel;$('#pSearch').placeholder=spaceDef.searchLabel;$('#pSearch').setAttribute('aria-label',spaceDef.searchLabel);renderPlayers()}
    else if(view==='cjoueurs'){var spaceDef=window.ADNReact.spaceByRoute(view);target=$('#v-joueurs');title=spaceDef.title;sub='Clients';$('#listTitle').textContent=spaceDef.personLabel;$('#listLead').textContent=spaceDef.lead;$('#bNew').textContent=spaceDef.newLabel;$('#pSearch').placeholder=spaceDef.searchLabel;$('#pSearch').setAttribute('aria-label',spaceDef.searchLabel);renderPlayers()}
    else if(view==='pjoueurs'){target=$('#v-joueurs');title='Parents';sub='Athlètes';$('#listTitle').textContent='Parents';$('#listLead').textContent='Les parents qui remplissent un questionnaire sur leur enfant. Leur dossier est séparé de celui de l\'athlète.';$('#bNew').textContent='+ Nouveau parent';$('#pSearch').placeholder='Rechercher un parent';$('#pSearch').setAttribute('aria-label','Rechercher un parent');renderPlayers()}
    else if(view==='dossiers'){target=$('#v-joueurs');title='Dossiers';sub='Athlètes, clients, coachs et parents';$('#listTitle').textContent='Dossiers';$('#listLead').textContent='Tous tes dossiers au même endroit. Le filtre au-dessus de la liste n’affiche qu’un type de dossier.';$('#bNew').textContent='+ Nouveau dossier';$('#pSearch').placeholder='Rechercher un dossier';$('#pSearch').setAttribute('aria-label','Rechercher un dossier');renderPlayers()}
    else if(view==='joueurs'){var spaceDef=window.ADNReact.spaceByRoute(view);target=$('#v-joueurs');title=spaceDef.title;sub='Bilan, tests et documents';$('#listTitle').textContent=spaceDef.personLabel;$('#listLead').textContent=spaceDef.lead;$('#bNew').textContent=spaceDef.newLabel;$('#pSearch').placeholder=spaceDef.searchLabel;$('#pSearch').setAttribute('aria-label',spaceDef.searchLabel);renderPlayers()}
    else if(view==='joueur'){target=$('#v-joueur');title=nom;sub=spl}
    else if(view==='outils'){target=$('#v-outils');title='Outils';sub='Tous tes outils, rangés par moment d’usage';window.ADNReact.coachingTools($('#coaching-tools'),SPACE==='cab'?'cabinet':SPACE==='super'?'supervision':'athletes',function(action){if(action==='respiration')$('#bResp').click();else if(action==='seance')$('#bSeance').click();else if(action==='emdr')$('#bEmdr').click();else if(action==='protocoles'){if(window.protoOpen)window.protoOpen()}else if(action==='licences'){if(window.licOpen)window.licOpen()}else if(action==='recherche'){if(window.rechOpen)window.rechOpen()}else if(action==='imagerie'){if(window.imgOpen)window.imgOpen()}else if(action==='planning'){if(window.planOpen)window.planOpen()}else if(action==='reglements'){if(window.regOpen)window.regOpen()}else if(/^(lib|expo|arret|carnets)$/.test(action)){var fb=document.createElement('button');fb.type='button';fb.hidden=true;fb.setAttribute('data-'+action,'1');document.body.appendChild(fb);fb.click();fb.remove()}else go(action)})}
    else if(view==='suivi'){target=$('#v-suivi');title='Suivi';sub='Retours, suivis à reprendre, accès';renderSuivi()}
    else if(view==='plus'){target=$('#v-plus');title='Plus';sub=SPACE==='prof'?nom:spaceName();var pl=$('#plusLead');if(pl)pl.textContent=SPACE==='prof'?'Documents, outils et réglages de cet athlète.':'Réglages, notice et outils de l\'appli.'}
    else if(view==='r'){target=$('#v-tests');title='Test mental';sub='Réponses chiffrées'}
    else if(view==='notice'){target=$('#v-notice');title='Notice';sub=noticeRoute(parts[1])}
    else if(view==='supervises'){target=$('#v-supervises');title='Accès et abonnements';sub='Coachs, athlètes et clients suivis'}
    else if(view==='reglages'){target=$('#v-reglages');title='Réglages';sub='Sauvegarde et installation'}
    else if(view==='tests'||(view==='t'&&id&&TM.tests[id])){target=$('#v-tests');title=view==='t'?TM.resolve(TM.tests[id],null).title:parts[1]==='profil'?'Profil':parts[1]==='suivi'?'Suivi':'Tests';sub=nom+' · '+spl}
    else if(view==='p'&&id&&document.getElementById('p-'+id)&&AV[id]){target=$('#p-'+id);title=pageTitle(id);sub=nom+' · '+spl}
    if(!target){location.replace('#/'+(view==='p'?'joueur':(view==='t'?'tests':'accueil')));return}
    target.hidden=false;
    if(view==='joueur')renderDash();
    if(target.id==='v-tests'){if(view==='r')renderAthlete(target,id);else renderTests(parts)}
    if(view==='reglages'){storageInfo();foldSettings();if(parts[1])requestAnimationFrame(function(){openSettingsGroup(parts[1])})}
    window.ADNReact.headerTitle(document.querySelector('.appbar .ttl'),title,sub);
    navNote();headerContext(view);
    var i=view==='p'?SEQ.indexOf(id):-1,sb=$('#stepbar');
    if(i>-1){
      sb.hidden=false;
      if(store.__step!==id){store.__step=id;saveStore()}
      $('#stepCount').textContent=i===0?'Préparation':'Étape '+i+' sur '+(SEQ.length-1);
      $('#stepName').textContent=pageTitle(id);
      $('#stepProg').style.width=(SEQ.length>1?(i/(SEQ.length-1))*100:0)+'%';
      $('#stepPrev').disabled=i===0;
      $('#stepNext').textContent=i===SEQ.length-1?'Documents ›':'Suivant ›';
    }else sb.hidden=true;
    markActive();renderCrumb(view,id,parts,nom,title);
    if(view==='p'&&typeof profRoute==='function')profRoute(id);
    if(view==='accueil')renderHome();
    if(scroll)window.scrollTo(0,0);
  }
  $('#stepPrev').onclick=function(){var i=SEQ.indexOf(curRoute().split('/')[1]);if(i>0)go('p/'+SEQ[i-1])};
  $('#stepNext').onclick=function(){
    var id=curRoute().split('/')[1],i=SEQ.indexOf(id);
    if(i>0&&!on('cf-'+id)&&st(id)===1){store['cf-'+id]=true;var cb=$('#cf-'+id);if(cb)cb.checked=true;saveStore();render()}
    go(i<SEQ.length-1?'p/'+SEQ[i+1]:'p/rapport');
  };
  $('#bBack').onclick=navBack;
  /* Impression exhaustive : les blocs repliés de l'écran visible sont ouverts le temps de l'impression. */
  var printOpen=[];
  window.addEventListener('beforeprint',function(){
    printOpen=[];
    $$('main details').forEach(function(d){if(!d.open&&d.offsetParent!==null){printOpen.push(d);d.open=true}});
  });
  window.addEventListener('afterprint',function(){printOpen.forEach(function(d){d.open=false});printOpen=[]});
  /* 5.12.100 (demande de Darius) : à l'ouverture de l'appli et à chaque changement de page, tout ce qui peut se replier est replié (<details> ouverts refermés) ; ce que l'on ouvre ensuite reste ouvert tant qu'on reste sur la page. Exception volontaire : data-keep. */
  var foldTimers=[];
  function cancelFolds(){foldTimers.forEach(clearTimeout);foldTimers=[]}
  function foldAll(){
    $$('main details[open]').forEach(function(panel){
      if(panel.hasAttribute('data-keep'))return;
      var name=panel.querySelector('#f-nom,#tm-nom');
      var sportField=panel.querySelector('#f-sport,#tm-sport');
      if((name&&!name.value.trim())||(sportField&&!sportField.value))return;
      panel.open=false;
    });
  }
  function foldSoon(){
    cancelFolds();
    foldTimers=[setTimeout(foldAll,60),setTimeout(foldAll,350)];
  }
  // Le repli initial ne doit jamais annuler une ouverture faite au clavier ou au toucher.
  document.addEventListener('click',function(event){
    if(event.target.closest('main summary'))cancelFolds();
  },true);
  window.addEventListener('hashchange',function(){route(true);foldSoon()});
  foldSoon();

  /* ---------- Fil d'Ariane et accueil ---------- */
  function renderCrumb(view,id,parts,nom,title){
    var h1=$('#pageH1');if(h1)h1.textContent=String(title||nom||document.title||'ADN Win');
    var el=$('#crumb'),C=[],sup=SPACE==='super',cab=SPACE==='cab',tst=SPACE==='tests'||sup||cab;
    function L(t,h){C.push({label:t,href:h})}
    var base=sup?'#/sjoueurs':(cab?'#/cjoueurs':(tst?'#/tjoueurs':'#/joueurs')),me=tst?'#/tests':'#/joueur';
    if((tst||SPACE==='prof')&&(view==='tests'||view==='t')){
      var par=!sup&&store.__role==='parent';
      L(sup?'Coachs':(cab?'Clients':(par?'Parents':'Athlètes')),par?'#/pjoueurs':base);
      if(view==='tests'&&!parts[1])L('Tests');
      else if(view==='tests'&&(parts[1]==='profil'||parts[1]==='suivi')){L(nom,me);L(parts[1]==='profil'?'Profil':'Suivi')}
      else if(view==='tests'&&parts[1]==='dossier'){L(nom,me);L('Dossier')}
      else if(view==='t'&&id&&TM.tests[id]){
        var tt=TM.resolve(TM.tests[id],null).title,sid=parts[2],last=parts[3];
        L('Tests',me);
        if(sid==='exercices'||sid==='equipe'){L(tt);L(sid==='equipe'?'Équipe':'Exercices')}
        else if(sid){
          L(tt);
          if(last==='resultat')L('Résultat');
          else if(last==='compterendu'){L('Résultat','#/t/'+id+'/'+sid+'/resultat');L('Compte rendu')}
          else L('Passation');
        }else L(tt);
      }
    }else if(!tst&&(view==='joueur'||view==='p')){
      L('Athlètes',base);
      if(view==='joueur')L('Dossier');else{L('Dossier',me);L(title)}
    }
    window.ADNReact.breadcrumb(el,{items:C});
  }
  function renderHome(){
    var h='',ov=window.envoiOverview?window.envoiOverview():[],pend=ov.filter(function(x){return x.st==='att'}).length;
    try{var sn=window.supRecvCount?window.supRecvCount('coach'):0;if(window.supInbox)window.supInbox().then(function(n){if(n)renderHome()},function(){})}catch(e){}
    var athR=[],coR=[];try{athR=window.supRecvList?window.supRecvList('ath'):[];coR=window.supRecvList?window.supRecvList('coach'):[]}catch(e){}
    var used=DB.list().some(function(p){return !p.empty});
    window.ADNReact.homeInbox($('#home-info'),{returns:0,athletes:athR.map(function(g){return {pid:g.pid,name:g.nom,count:g.labels.length,labels:g.labels.join(', ')}}),coaches:coR.map(function(g){return {pid:g.pid,name:g.nom,count:g.labels.length,labels:g.labels.join(', ')}}),pending:pend,envois:ov,todo:(window.envoiTodo?window.envoiTodo().length:0)});
    var hi=$('#home-info');if(hi&&!hi._env){hi._env=1;hi.addEventListener('click',function(e){var ag=e.target.closest('button[data-athgo]');if(ag)openPerson(ag.dataset.athgo,'tests/suivi')})}
    window.inboxRefresh=renderHome;window.adnOpenPerson=openPerson;
    renderFollowups();
    try{if(window.pdjMatin)window.pdjMatin($('#homeMatin'))}catch(e){}
    /* 5.12.162 : « Ce qui t'attend » en une seule carte ; chiffres sur les tuiles d'espaces */
    var cnt={ath:0,cab:0,coach:0};DB.list().forEach(function(p){if(!p.empty){var k=kindOf(p);if(cnt[k]!==undefined)cnt[k]++}});
    [['goProf','ath','athlète'],['goSuper','coach','coach'],['goCab','cab','client']].forEach(function(x){var a=$('#'+x[0]);if(!a)return;var t=a.querySelector('.hb-t');if(!t)return;var n=t.querySelector('.hb-n');if(!n){n=document.createElement('small');n.className='hb-n';t.appendChild(n)}var c=cnt[x[1]];n.textContent=c?c+' '+x[2]+(c>1?'s':''):''});
    var hfd=$('#homeFind');if(hfd){hfd.hidden=!used;var hs0=$('#hSearch');if(hs0&&document.activeElement!==hs0){hs0.value='';renderFind()}}
    var wl=$('#welcome');if(wl){var seen=false;try{seen=localStorage.getItem('adnwin_welcome')==='1'}catch(e){}
      wl.hidden=seen||!isEmpty(store)&&DB.list().some(function(p){return !p.empty});
      $('#welcomeOk').onclick=function(){wl.hidden=true;try{localStorage.setItem('adnwin_welcome','1')}catch(e){}}}
  }
  /* 5.12.162 : menu Suivi (boîte de réception, suivis à reprendre, accès) */
  function renderSuivi(){
    var ov=window.envoiOverview?window.envoiOverview():[],athR=[],coR=[];try{athR=window.supRecvList?window.supRecvList('ath'):[];coR=window.supRecvList?window.supRecvList('coach'):[]}catch(e){}
    var host=$('#suiviInbox');if(host){window.ADNReact.homeInbox(host,{returns:0,athletes:athR.map(function(g){return {pid:g.pid,name:g.nom,count:g.labels.length,labels:g.labels.join(', ')}}),coaches:coR.map(function(g){return {pid:g.pid,name:g.nom,count:g.labels.length,labels:g.labels.join(', ')}}),pending:ov.filter(function(x){return x.st==='att'}).length,envois:ov,todo:(window.envoiTodo?window.envoiTodo().length:0)});
      if(!host._env){host._env=1;host.addEventListener('click',function(e){var ag=e.target.closest('button[data-athgo]');if(ag)openPerson(ag.dataset.athgo,'tests/suivi')})}}
    renderFollowups($('#suiviFollowups'));
  }
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-inbox]');if(!b||!window.inboxOpen)return;e.preventDefault();var k=b.dataset.inbox;window.inboxOpen(k==='rec'||k==='att'||k==='todo'?k:'')});
  /* Reprises et retests de tous les dossiers ; choisir une ligne sélectionne d'abord sa personne. */
  function renderFollowups(host){
    var box=host||$('#homeFollowups');if(!box)return;
    var rows=[],db=DB.peek(),now=Date.now(),reminders=DB.meta('followupReminders')||{};
    DB.list().filter(function(p){return !p.empty}).forEach(function(p){
      var d=db.players[p.id].data||{};
      Object.keys(d.__tests||{}).forEach(function(tid){
        if(!TM.tests[tid])return;
        (d.__tests[tid]||[]).filter(function(se){return !se.deleted}).forEach(function(se){
          var t=TM.resolve(TM.tests[tid],se,p.sport),a=TM.analyze(t,se);
          if(!tmEntryState(t,a).complete)rows.push({id:p.id,key:p.id+'|'+tid+'|'+se.id,route:'t/'+tid+'/'+tmSid(se.id)+'/reprendre',at:se.updatedAt||se.createdAt||'',priority:1,name:p.name,title:t.title,detail:'À reprendre · '+a.completion.done+'/'+a.completion.total});
        });
      });
      if(p.sport&&p.sport!=='coach'&&p.sport!=='cabinet'&&p.role!=='parent'&&p.date){
        var rd=new Date(p.date+'T12:00:00');rd.setDate(rd.getDate()+42);var days=Math.round((rd-now)/864e5);
        if(days<=14)rows.push({id:p.id,key:p.id+'|retest|'+p.date,route:'p/suivi',at:'',priority:days<=0?3:2,days:days,name:p.name,title:'Retest',detail:days<0?'En retard de '+(-days)+' jour'+(days<-1?'s':''):(days===0?'Aujourd’hui':'Dans '+days+' jours')});
      }
    });
    try{(window.cpReady?window.cpReady():[]).forEach(function(x){rows.push({id:x.pid,key:x.pid+'|compet|'+x.step,route:'tests',at:'',priority:3,days:x.J,name:x.name,title:'Programme de compétition',detail:'Étape prête à envoyer : '+x.title+(x.J>0?' · compétition dans '+x.J+' jour'+(x.J>1?'s':''):x.J===0?' · compétition aujourd’hui':' · compétition passée')})})}catch(e){}
    try{(window.pqWaiting?window.pqWaiting():[]).forEach(function(x){rows.push({id:x.pid,key:x.pid+'|pq|'+x.since,route:'tests',at:'',priority:x.al?4:3,name:x.name,title:'Protocole en autonomie',detail:(x.al?'Alerte : programme en pause · ':'En attente de ton retour · ')+x.step})})}catch(e){}
    try{(window.supSansNouvelles?window.supSansNouvelles(10):[]).forEach(function(x){rows.push({id:x.pid,key:x.pid+'|sn|'+Math.floor(x.last/864e5),route:'tests/suivi',at:'',priority:2,days:-x.days,name:x.name,title:'Sans nouvelles',detail:'Aucun retour reçu depuis '+x.days+' jours : un petit mot pour reprendre contact ?'})})}catch(e){}
    try{(window.supExoStale?window.supExoStale(3):[]).forEach(function(x){rows.push({id:x.pid,key:x.pid+'|ex|'+Math.floor(x.last/864e5),route:'tests/suivi',at:'',priority:2,days:-x.days,name:x.name,title:'Exercice quotidien',detail:(x.n>1?x.n+' exercices quotidiens sans retour':'« '+x.t+' » sans retour')+' depuis '+x.days+' jours : un petit mot pour relancer ?'})})}catch(e){}
    try{(window.regLate?window.regLate():[]).forEach(function(x){rows.push({id:x.pid,key:x.pid+'|reg|'+x.depuis,route:'tests/suivi',at:'',priority:2,days:-x.days,name:x.name,title:'Règlement en retard',detail:x.retard.toLocaleString('fr-FR')+' € attendus depuis le '+x.depuis.slice(8,10)+'/'+x.depuis.slice(5,7)+' : un petit mot ?'})})}catch(e){}
    rows=rows.filter(function(r){return reminders[r.key]!=='hide'&&!(typeof reminders[r.key]==='number'&&reminders[r.key]>now)});
    rows.sort(function(a,b){return b.priority-a.priority||(a.days||0)-(b.days||0)||String(b.at).localeCompare(String(a.at))});
    box.hidden=!rows.length;
    window.ADNReact.followups(box,{rows:rows});
    box.onclick=function(e){var quiet=e.target.closest('[data-follow-quiet]');if(quiet){reminders[quiet.dataset.followQuiet]=quiet.dataset.mode==='hide'?'hide':Date.now()+7*864e5;DB.meta('followupReminders',reminders);renderFollowups(host);return}var b=e.target.closest('[data-follow]');if(!b)return;DB.select(b.dataset.follow);loadPlayer();go(b.dataset.route)};
  }
  /* ---------- Recherche de personne (accueil) : tous les dossiers, sans accents ---------- */
  function fold(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
  function kindOf(p){return p.sport==='coach'?'coach':(p.sport==='cabinet'?'cab':(p.role==='parent'?'parent':'ath'))}
  function openPerson(id,dest){
    if(id!==DB.current()){DB.select(id);loadPlayer()}
    var hs=$('#hSearch');if(hs)hs.value='';var hf=$('#hFound');if(hf)hf.hidden=true;
    if(dest==='seances'){if(window.scOpen)window.scOpen('hist');return}
    go(dest);
    if(dest==='joueur'||dest==='tests')setTimeout(function(){if(window.protoAuto)window.protoAuto()},0);
  }

  function findList(q,max,filter){
    q=fold(q);var W=q.split(/\s+/).filter(Boolean),L=DB.list().filter(function(p){return !p.empty&&(!filter||filter(p))});
    if(!W.length){L.sort(function(a,b){return (b.updated||0)-(a.updated||0)});return {F:L.slice(0,max),n:L.length,recent:true}}
    var F=L.filter(function(p){var t=fold(p.name+' '+(p.role==='parent'?p.enfant:'')+' '+(p.mail||'')+' '+String(p.tel||'').replace(/[\s.\-()]/g,''));return W.every(function(w){return t.indexOf(w.replace(/[.\-()]/g,''))>-1})});
    F.sort(function(a,b){var sa=fold(a.name).indexOf(W[0])===0?0:1,sb=fold(b.name).indexOf(W[0])===0?0:1;return sa-sb||(b.updated||0)-(a.updated||0)});
    return {F:F.slice(0,max),n:F.length};
  }
    function findMount(host,R,pick){window.ADNReact.searchResults(host,{total:R.n,recent:!!R.recent,pick:pick,sessions:!!window.scOpen,rows:R.F.map(function(p){var k=kindOf(p),sp=p.sport&&SPORTS[p.sport]&&k!=='coach'&&k!=='cab'?SPORTS[p.sport].label:'',lab=k==='cab'?'Client du cabinet':k==='coach'?'Coach accompagné':k==='parent'?'Parent'+(p.enfant?' de '+p.enfant:'')+(sp?' · '+sp:''):'Athlète'+(sp?' · '+sp:'');return {id:p.id,name:p.name,kind:k,label:lab,photo:tmPhotoOk(p.photo)?p.photo:'',initials:initials(p.name),phone:p.tel||'',mail:p.mail||'',current:p.id===DB.current()}})})}

  /* Appui sur la ligne (nom, initiales) = même effet que son dernier bouton (« Tests » ou « Ouvrir », « Choisir » en mode choix). */
  function rowBtn(e){var r=e.target.closest('.hf-r[data-row]');if(!r||e.target.closest('button,a'))return null;var bs=r.querySelectorAll('button');return bs[bs.length-1]||null}
  /* 5.12.162 : la recherche de l'accueil trouve aussi les tests et les outils */
  var FIND_TOOLS=[['Séance','seance'],['Respiration guidée','resp'],['Protocoles','proto'],['Bibliothèque','lib'],['Carnets de suivi','carnets'],['Imagerie et visualisation','img'],['Exposition (peurs)','expo'],['Arrêt et addictions','arret'],['Boîte de réception','inbox'],['Recherche d’une problématique','rech'],['Planning','plan'],['Stimulation EMDR','emdr']];
  function renderFindMore(q){
    var box=$('#hFoundMore');if(!box)return;box.replaceChildren();var W=fold(q).split(/\s+/).filter(Boolean);if(!W.length){box.hidden=true;return}
    function hit(t){var f=fold(t);return W.every(function(w){return f.indexOf(w)>-1})}
    var tests=(TM.order||[]).filter(function(id){var t=TM.tests[id];return t&&!(t.only&&t.only.indexOf('retire')>-1)&&hit(TM.resolve(t,null).title)}).slice(0,5),tools=FIND_TOOLS.filter(function(x){return hit(x[0])}).slice(0,5);
    function sect(label,list,make){if(!list.length)return;var h=document.createElement('p');h.className='hfm-h';h.textContent=label;box.appendChild(h);list.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='hfm-r';make(b,x);box.appendChild(b)})}
    sect('Tests',tests,function(b,id){var t=TM.resolve(TM.tests[id],null).title;b.textContent=t;b.onclick=function(){if(window.tmSetQuery)window.tmSetQuery(t);box.hidden=true;go('tests')}});
    sect('Outils',tools,function(b,x){b.textContent=x[0];var k=x[1];if(k==='seance')b.setAttribute('data-seance','1');else if(k==='inbox')b.setAttribute('data-inbox','1');else if(k==='rech')b.onclick=function(){if(window.rechOpen)window.rechOpen()};else if(k==='plan')b.onclick=function(){if(window.planOpen)window.planOpen()};else if(k==='emdr')b.onclick=function(){var e=$('#bEmdr');if(e)e.click();else go('outils')};else b.setAttribute('data-'+k,'1')});
    box.hidden=!box.childElementCount;
  }
  function renderFind(){
    var hs=$('#hSearch'),hf=$('#hFound');if(!hs||!hf)return;
    if(!fold(hs.value)){hf.hidden=true;window.ADNReact.release(hf);hf.replaceChildren();renderFindMore('');return}
    findMount(hf,findList(hs.value,12),false);hf.hidden=false;renderFindMore(hs.value);
  }
  (function(){
    var hs=$('#hSearch'),hf=$('#hFound');if(!hs||!hf)return;
    hs.addEventListener('input',renderFind);
    hs.addEventListener('focus',renderFind);
    hs.addEventListener('keydown',function(e){
      if(e.key==='Escape'){hs.value='';renderFind()}
      else if(e.key==='Enter'){var b=hf.querySelector('button[data-hp]');if(b){e.preventDefault();b.click()}}
    });
    hf.addEventListener('click',function(e){var b=e.target.closest('button[data-hp]')||rowBtn(e);if(b)openPerson(b.dataset.hp,b.dataset.hd)});
    document.addEventListener('click',function(e){if(!e.target.closest('#homeFind')){hf.hidden=true;var hm=$('#hFoundMore');if(hm)hm.hidden=true}});
  })();
  /* ---------- Recherche de personne partout : fenêtre #findOv ----------
     adnFind() = aller au dossier (loupe de l'en-tête, Ctrl+K) ; adnFind({pick:fn,title}) = choisir une personne sans changer d'écran (centre de séance).
     Sans texte : les dossiers modifiés le plus récemment. */
  var FIND=null,findBack=null,findRestore=null;
  /* L'en-tête peut occuper deux lignes sur petit écran ou avec le zoom. */
  (function(){var h=document.querySelector('.appbar');if(!h)return;
    var dock=document.getElementById('enterprise-resume-practitioner');
    function size(){var occupied=0;['tabbar','stepbar'].forEach(function(id){var el=document.getElementById(id);if(el&&getComputedStyle(el).position==='fixed')occupied+=el.getBoundingClientRect().height});document.documentElement.style.setProperty('--bottom-occlusion',Math.ceil(occupied)+'px');var height=Math.ceil(h.getBoundingClientRect().height);document.documentElement.style.setProperty('--header-height',height+'px');document.documentElement.style.setProperty('--appbar-offset',(height+(dock?Math.ceil(dock.getBoundingClientRect().height):0))+'px')}
    if(window.ResizeObserver){var observer=new ResizeObserver(size);observer.observe(h);if(dock)observer.observe(dock);['tabbar','stepbar'].forEach(function(id){var el=document.getElementById(id);if(el)observer.observe(el)})}else window.addEventListener('resize',size);
    size();
  })();
  function findRender(){var q=$('#foQ'),r=$('#foR'),t=$('#foT');if(!q||!r)return;var R=findList(q.value,fold(q.value)?20:8,FIND&&FIND.filter);t.textContent=R.recent?(R.n?'Dossiers récents':''):(R.n+' résultat'+(R.n>1?'s':''));findMount(r,R,!!(FIND&&FIND.pick))}
  function findClose(){var o=$('#findOv');if(o&&!o.hidden){o.hidden=true;FIND=null;if(findRestore){findRestore();findRestore=null}if(findBack&&findBack.focus)try{findBack.focus()}catch(e){}findBack=null}}
  /* 5.12.04 : fusion d'un doublon : on choisit (recherche adnFind) le dossier à GARDER ; le dossier de la liste y est versé puis supprimé. */
  function mergeInto(fromId){
    var from=DB.list().filter(function(x){return x.id===fromId})[0];if(!from)return;
    window.adnFind({title:'Fusionner « '+from.name+' » dans quel dossier ?',filter:function(p){return p.id!==fromId&&kindOf(p)===kindOf(from)},pick:function(toId){
      var to=DB.list().filter(function(x){return x.id===toId})[0];
      if(!to||toId===fromId)return;
      if(kindOf(to)!==kindOf(from)){if(window.toolMsg)try{window.toolMsg('Fusion impossible : ces deux dossiers ne sont pas du même type.')}catch(e){}return}
      if(!confirm('Fusionner « '+from.name+' » dans « '+to.name+' » ?\n\nLes passations, séances, envois, protocoles et carnets de « '+from.name+' » rejoignent « '+to.name+' ». Les champs vides de « '+to.name+' » sont complétés. « '+from.name+' » est ensuite supprimé.'))return;
      if(DB.mergePlayers(fromId,toId)){loadPlayer();renderPlayers();if(window.toolMsg)try{window.toolMsg('Dossiers fusionnés dans « '+to.name+' ».')}catch(e){}}
    }});
  }
  window.adnFind=function(opt){
    var o=$('#findOv');
    if(!o){o=document.createElement('div');o.id='findOv';o.className='no-print';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.hidden=true;
      document.body.appendChild(o);window.ADNReact.searchDialog(o);
      o.addEventListener('click',function(e){
        if(e.target===o||e.target.closest('[data-fox]')){findClose();return}
        var rb=rowBtn(e),b=e.target.closest('button[data-hp]')||(rb&&rb.dataset.hp?rb:null);if(b){findClose();openPerson(b.dataset.hp,b.dataset.hd);return}
        var k=e.target.closest('button[data-pk]')||(rb&&rb.dataset.pk?rb:null);if(k){var f=FIND&&FIND.pick,id=k.dataset.pk;findBack=null;findClose();if(f)f(id)}
      });
      $('#foQ').addEventListener('input',findRender);
      o.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();findClose()}else if(e.key==='Enter'&&e.target.id==='foQ'){var b=o.querySelector('#foR button');if(b){e.preventDefault();b.click()}}});
    }
    FIND=opt||{};findBack=document.activeElement;if(!findRestore)findRestore=modalKeys(o,findClose);
    $('#foTi').textContent=FIND.title||'Rechercher une personne';o.setAttribute('aria-label',FIND.title||'Rechercher une personne');
    $('#foQ').value='';findRender();o.hidden=false;setTimeout(function(){$('#foQ').focus()},30);
  };
  (function(){
    var h=document.querySelector('.appbar'),pc=$('#playerChip');if(!h||$('#bFind'))return;
    var b=document.createElement('button');b.id='bFind';b.type='button';b.className='chip';b.title='Rechercher une personne';b.setAttribute('aria-label','Rechercher une personne');
    window.ADNReact.toolChip(b,{kind:'search'});
    h.insertBefore(b,pc);b.addEventListener('click',function(){window.adnFind()});
    document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')&&!document.body.classList.contains('ath')){e.preventDefault();window.adnFind()}});
  })();
  /* ---------- Athlètes ---------- */
  function initials(n){return (n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0).toUpperCase()}).join('')||'?'}
  function renderPlayers(){
    var L=DB.list(),cur=DB.current(),q=fold($('#pSearch').value);
    var sup=SPACE==='super',cab=SPACE==='cab',kind=curRoute()==='dossiers'?'all':sup?'coach':(cab?'cab':(curRoute()==='pjoueurs'?'parent':'ath'));
    function kd(p){return p.sport==='coach'?'coach':(p.sport==='cabinet'?'cab':(p.role==='parent'?'parent':'ath'))}
    var F=L.filter(function(p){return !p.empty}).filter(function(p){return kind==='all'||kd(p)===kind}).filter(function(p){return !q||fold(p.name+' '+(p.role==='parent'?p.enfant:'')).indexOf(q)>-1||(p.sport&&SPORTS[p.sport]&&fold(SPORTS[p.sport].label).indexOf(q)>-1)});
    var order=$('#peopleSort');if(order&&order.value==='recent')F.sort(function(a,b){return (b.updated||0)-(a.updated||0)||a.name.localeCompare(b.name,'fr')});
    window.ADNReact.people($('#player-list'),{people:F,current:cur,kind:kind,searched:!!q,sports:SPORTS,onMerge:function(id){mergeInto(id)},onSelect:function(id){if(id!==DB.current()){DB.select(id);loadPlayer()}var pk=kind==='all'?kd(L.filter(function(x){return x.id===id})[0]||{}):kind;go(pk==='ath'&&(kind==='all'||SPACE==='prof')?'joueur':'tests');setTimeout(function(){if(window.protoAuto)window.protoAuto()},0)},onDelete:function(id){
      var pl=L.filter(function(x){return x.id===id})[0],nm=pl&&pl.name||(SPACE==='cab'?'ce client':'cet athlète');
      if(!confirm('Supprimer '+nm+' des listes, avec toutes ses passations ? La dernière suppression peut être annulée pendant 7 jours sur cet appareil. Pense aussi à faire une sauvegarde.'))return;
      var was=id===DB.current();if(!DB.remove(id))return;if(was)loadPlayer();else renderPlayers();
      var undo=$('#deletedUndo');undo.hidden=false;$('#deletedUndoText').textContent=nm+' supprimé des listes. Dernier dossier supprimé, restaurable pendant 7 jours sur cet appareil.';
      $('#toolMsg').textContent=SPACE==='cab'?'Client supprimé.':'Athlète supprimé.';
    }});
    $('#playerChip').textContent=v('f-nom')||(cab?'Nouveau client':sup?'Nouveau coach':(store.__role==='parent'?'Nouveau parent':'Nouvel athlète'));
    var sg=$('#listSeg');if(sg){var cr=curRoute(),sk=kind;sg.hidden=!/^(dossiers|joueurs|pjoueurs|cjoueurs|sjoueurs)$/.test(cr);var nk=$('#newKind');if(nk&&cr!=='dossiers')nk.hidden=true;[].forEach.call(sg.querySelectorAll('button'),function(b){var on=b.dataset.k===sk;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
    $('#playerChip').hidden=isEmpty(store);
    var undoInfo=DB.undoInfo(),undo=$('#deletedUndo');
    if(undoInfo){undo.hidden=false;$('#deletedUndoText').textContent=undoInfo.name+' supprimé des listes. Dernier dossier supprimé, restaurable pendant 7 jours sur cet appareil.';$('#deletedUndoButton').hidden=false}
    renderBackup();
  }
  $('#pSearch').addEventListener('input',renderPlayers);
  $('#deletedUndoButton').addEventListener('click',function(){
    if(DB.undoRemove()){loadPlayer();renderPlayers();$('#deletedUndoText').textContent='Dossier restauré.';this.hidden=true}
    else{$('#deletedUndoText').textContent='Restauration impossible : le dossier a changé. Utilise une sauvegarde.';this.hidden=true}
  });
  $('#dataImport').addEventListener('click',function(){$('#bImport').click()});
  try{$('#peopleSort').value=localStorage.getItem('adnwin_people_sort')==='recent'?'recent':'name'}catch(e){}
  $('#peopleSort').addEventListener('change',function(){try{localStorage.setItem('adnwin_people_sort',this.value)}catch(e){}renderPlayers()});
  $('#listSeg').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.go)go(b.dataset.go)});
  function renderBackup(){
    var lb=DB.meta('lastBackup'),L=DB.list(),last=Math.max(+(localStorage.getItem('adnwin_ent_upd')||0),L.reduce(function(m,p){return Math.max(m,p.updated||0)},0));
    $('#lastBackup').textContent=lb?'Dernière sauvegarde complète : '+new Date(lb).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'})+'.':'Aucune sauvegarde complète enregistrée.';
    var external=$('#externalBackup'),destination=DB.meta('lastBackupDestination');if(external)external.textContent=lb?'Dernière sauvegarde complète enregistrée : '+new Date(lb).toLocaleString('fr-FR')+'. '+(destination?'Destination : '+destination+'.':'Destination non enregistrée : vérifie où se trouve le fichier.'):'Aucune sauvegarde complète confirmée. Sauvegarde tes données pour pouvoir les récupérer sur un autre appareil.';
    var used=L.some(function(p){return !p.empty});
    var need=used&&(!lb||(last>lb&&Date.now()-lb>7*864e5));
    window.ADNReact.backupBanner($('#backup-banner'),{used:used,needed:need,last:lb?new Date(lb).toLocaleDateString('fr-FR'):''});
    var mg=$('#mergeGo');if(mg)mg.onclick=function(){$('#fImport').click()};
    var count=L.filter(function(p){return !p.empty}).length;var scope=$('#backupScope');if(scope)scope.textContent='Sauvegarde complète : '+count+' dossier'+(count>1?'s':'')+', documents de séance, bibliothèque d’exercices et données des outils. Les clés IA ne sont pas incluses.';
    $('#bExport').textContent='Exporter : '+(v('f-nom')||'dossier sans nom');
  }
  /* Copies de secours gardées sur l'appareil (migration, avant import, automatiques) : les relire et pouvoir revenir en arrière. */
  function restoreCopy(k){
    if(!confirm('Restaurer cette copie ? Les données actuelles de l\'appli seront remplacées (une copie de sécurité est faite avant).'))return;
    window.ADNIDB.get(k).then(function(raw){
      var o=null;try{o=typeof raw==='string'?JSON.parse(raw):raw}catch(e){}
      var db=o&&o.db?o.db:(o&&o.players?o:null);
      if(!db||!db.players)throw new Error('copie');
      return window.ADNIDB.put('pre-restore',JSON.stringify({at:Date.now(),db:DB.peek()})).then(function(){return window.ADNIDB.put('db',JSON.stringify(db))}).then(function(){if(o.loc&&typeof locMerge==='function')locMerge(o.loc)});
    }).then(function(){try{localStorage.removeItem('adnwin_pending')}catch(e){}location.reload()}).catch(function(){alert('Restauration impossible : cette copie est illisible ou incomplète.')});
  }
  function renderRestore(){
    var box=$('#restoreList');if(!box)return;function message(text){window.ADNReact.restoreCopies(box,{message:text,rows:[],onRestore:restoreCopy})}
    if(!window.ADNIDB||!window.ADNIDB.ok||!window.ADNIDB.keys){message('IndexedDB indisponible : pas de copie locale à restaurer.');return}
    window.ADNIDB.keys().then(function(keys){
      var want=keys.filter(function(k){return /^(pre-migration|pre-import|pre-restore|auto-[0-2])$/.test(k)});
      if(!want.length){message('Aucune copie pour l’instant. L’appli en fait une avant chaque import et chaque migration, puis au plus une fois par jour.');return}
      return Promise.all(want.map(function(k){return window.ADNIDB.get(k).then(function(v){return {k:k,v:v}}).catch(function(){return null})})).then(function(rows){
        var MAP={'pre-migration':'Migration depuis l\'ancien stockage','pre-import':'Avant un import','pre-restore':'Avant une restauration','auto-0':'Copie automatique 1','auto-1':'Copie automatique 2','auto-2':'Copie automatique 3'};
        var out=[];
        rows.filter(Boolean).forEach(function(r){
          var raw=r.v,at=0,db=null;
          try{var o=typeof raw==='string'?JSON.parse(raw):raw;if(o&&o.db&&o.at){at=o.at;db=o.db}else if(o&&o.players){db=o;at=+ (o.meta&&o.meta.lastBackup||0)}else if(o&&o.db){db=o.db}}catch(e){}
          var n=db&&db.players?Object.keys(db.players).filter(function(id){var p=db.players[id];return p&&!p.deleted}).length:null;
          out.push({k:r.k,label:MAP[r.k]||r.k,at:at,n:n});
        });
        out.sort(function(a,b){return (b.at||0)-(a.at||0)});
        window.ADNReact.restoreCopies(box,{message:'Aucune copie exploitable.',rows:out.map(function(x){return {key:x.k,label:x.label,date:x.at?new Date(x.at).toLocaleString('fr-FR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'',count:x.n}}),onRestore:restoreCopy});
      });
    }).catch(function(){message('Lecture des copies impossible pour l’instant.')});
  }
  var PHASES=['Préparer','Observer','Mesurer','Comprendre','Restituer'];
  var setupPerson=null;
  function phaseOf(p){return p.phase||'Observer'}
  function renderDash(){
    var s=sport(),nom=v('f-nom');
    var setup=setupPerson===DB.current()||!nom.trim()||!s;
    $('#dashSetupLead').hidden=!setup;$('#dashStart').hidden=!setup;$('#dashActions').hidden=setup;$('#dashBilan').hidden=setup;
    if(setup)$('#dashId').open=true;
    $$('#dashStart [data-start]').forEach(function(b){b.disabled=!nom.trim()||!s;b.onclick=function(){
      if(!v('f-nom').trim()||!sport())return;
      setupPerson=null;
      var dest=b.dataset.start;renderDash();$('#dashId').open=false;
      if(dest==='seance'){if(window.scOpen)window.scOpen();return}
      go(dest==='bilan'?'seance':dest==='tests'?'tests':'joueur');
    }});
    var art=$('#dashArt'),artName={basket:'basket-team-mental-coaching',golf:'golf-mental-coaching-v2',tennis:'tennis-mental-coaching',combat:'combat-mental-coaching'}[s];
    art.hidden=setup||!artName;
    if(!art.hidden){var artSrc='images/'+artName+'.webp';if(art.getAttribute('src')!==artSrc)art.src=artSrc}else art.removeAttribute('src');
    $('#dashName').textContent=nom||'Nouvel athlète';
    $('#dashSub').textContent=s?SPORTS[s].label+' · '+FAMILIES[SPORTS[s].fam].label:'Renseigne l\'identité et le sport pour adapter le bilan.';
    if($('#dashAv')){var av=$('#dashAv'),ph=store['f-photo'];if(typeof tmPhotoOk==='function'&&tmPhotoOk(ph)){var im=av.querySelector('img');if(!im){av.textContent='';im=document.createElement('img');im.alt='';av.appendChild(im)}if(im.getAttribute('src')!==ph)im.src=ph}else av.textContent=initials(nom||'?')}
    window.ADNReact.assessmentProgress($('#dash-progress'),{pages:PAGES.filter(function(p){return p.cat==='seance'&&forSport(p,s)}).map(function(p){return {id:p.id,title:p.t,minutes:p.min||0,optional:!!p.opt,phase:phaseOf(p),status:st(p.id),selected:SEQ.indexOf(p.id)>-1,current:store.__step===p.id}}),phases:PHASES,count:Math.max(0,SEQ.length-1)});
    window.ADNReact.sessionHistory($('#dash-hist'),{items:store.__hist||[]});
    var stp=store.__step;
    $('#bResume').textContent=stp&&SEQ.indexOf(stp)>0?'Reprendre : '+pageTitle(stp):'Commencer le bilan';
    $('#bDashRap').textContent='Rapport';
    buildNav();
    $('#playerChip').textContent=nom||'Nouvel athlète';
    $('#playerChip').hidden=isEmpty(store);
  }

  /* Notice découpée : index des rubriques (2.41) puis une page par rubrique. */
  function noticeSummary(title,text){
    if(/^Nouveautés/.test(title))return 'Les changements et les nouveaux usages de cette version.';
    var summaries=[[/Espaces, outils/,'Comprendre les espaces, les outils communs et les accès personnels.'],[/Principe/,'Comprendre le fonctionnement local et la conservation des données.'],[/Accueil, en-tête/,'Retrouver une personne, changer d’espace et reprendre un suivi.'],[/Premiers pas/,'Créer un dossier et choisir comment commencer.'],[/Centre de séance/,'Préparer, mener et clôturer une séance.'],[/bilan/,'Parcourir les étapes du bilan et préparer la restitution.'],[/tests/,'Choisir un questionnaire, le compléter et suivre ses résultats.'],[/Cohésion/,'Lire les résultats collectifs sans mélanger les réponses individuelles.'],[/Accompagnement de/,'Créer un dossier de coach et utiliser les questionnaires d\'accompagnement.'],[/Retours des/,'Récupérer les réponses transmises par les liens personnels.'],[/Cabinet/,'Utiliser les dossiers clients et les outils adaptés au cabinet.'],[/Animation entreprise/,'Préparer une mission, animer un atelier et restituer les résultats.'],[/Respiration/,'Ouvrir et piloter un exercice de respiration guidée.'],[/EMDR/,'Ouvrir et régler l’écran de stimulation avec la personne.'],[/IA|intelligence/i,'Configurer l’analyse facultative et comprendre les données envoyées.'],[/Sauvegarde/,'Sauvegarder, importer et protéger les données de cet appareil.'],[/Mises à jour/,'Installer une nouvelle version et vérifier le fonctionnement hors ligne.'],[/Bon à savoir/,'Connaître les limites des outils et les points de vigilance.']];
    var match=summaries.find(function(row){return row[0].test(title)});if(match)return match[1];
    var sentence=text.match(/^.*?[.!?](?:\s|$)/);return sentence?sentence[0].trim():text;
  }
  function noticeBuild(){
    var all=$('#noticeAll'),idx=$('#noticeIndex');if(!all||!idx||all.dataset.built)return;
    all.dataset.built='1';
    var ds=$$('#noticeAll details.tm-help');
    window.ADNReact.noticeIndex(idx,{items:ds.map(function(d){var t=d.querySelector('summary'),c=d.cloneNode(true),sm=c.querySelector('summary');if(sm)sm.remove();var text=String(c.textContent||'').replace(/\s+/g,' ').trim(),sentence=text.match(/^.*?[.!?](?:\s|$)/);return {title:t?t.textContent.trim():'Rubrique',description:noticeSummary(t?t.textContent.trim():'Rubrique',text),search:text}})});
  }
  function noticeRoute(id){
    noticeBuild();
    var one=$('#noticeOne'),idx=$('#noticeIndex'),body=$('#noticeOneBody'),head=$('#noticeHead'),titleEl=$('#noticeOneTitle');
    if(id===undefined||id===''){if(idx)idx.hidden=false;if(one)one.hidden=true;if(head)head.hidden=false;return 'Mode d\'emploi'}
    var ds=$$('#noticeAll details.tm-help'),d=ds[Number(id)];
    if(!d){location.replace('#/notice');return 'Notice'}
    var t=d.querySelector('summary'),name=t?t.textContent.trim():'Notice';
    var c=d.cloneNode(true);var sm=c.querySelector('summary');if(sm)sm.remove();
    /* Une page de notice n'est pas un accordéon : on garde le contenu, sans le <details>. */
    var wrap=document.createElement('div');wrap.className='card tm-help';
    while(c.firstChild)wrap.appendChild(c.firstChild);
    body.replaceChildren(wrap);
    if(head)head.hidden=true;if(titleEl)titleEl.textContent=name;
    one.hidden=false;idx.hidden=true;
    return name;
  }
  function settingsGroup(title){
    if(/verrou|code|sécurité/i.test(title))return 'securite';
    if(/intelligence|IA|clé/i.test(title))return 'integrations';
    if(/utilises|apparence|préférence/i.test(title))return 'utilisation';
    if(/install|propos/i.test(title))return 'installation';
    return 'donnees';
  }
  function openSettingsGroup(group){
    var cards=$$('#v-reglages > .fold'),matches=cards.filter(function(c){return c.dataset.settingsGroup===group});
    cards.forEach(function(c){var open=matches.indexOf(c)>-1;c.classList.toggle('shut',!open);c.querySelector('h3').setAttribute('aria-expanded',String(open))});
    $$('.settings-sections a').forEach(function(a){if(a.hash==='#/reglages/'+group)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(matches[0]){var h=matches[0].querySelector('h3');h.focus({preventScroll:true});matches[0].scrollIntoView({block:'start'})}
  }
  function foldSettings(){
    var foldIndex=0;
    $$('#v-reglages > .card').forEach(function(c){
      var h=c.querySelector(':scope > h3');if(!h)return;
      c.dataset.settingsGroup=settingsGroup(h.textContent);if(!c.dataset.fi){c.dataset.fi='1';c.classList.add('fold');if(foldIndex>0)c.classList.add('shut')}
      foldIndex++;
      h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',c.classList.contains('shut')?'false':'true');
    });
  }
  (function(){var R=$('#v-reglages');if(!R)return;
    function tg(h){var c=h.parentNode;c.classList.toggle('shut');h.setAttribute('aria-expanded',c.classList.contains('shut')?'false':'true')}
    R.addEventListener('click',function(e){var h=e.target.closest('.fold > h3');if(h)tg(h)});
    R.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.fold > h3')){e.preventDefault();tg(e.target)}});
    if(window.MutationObserver)new MutationObserver(function(){if(!R.hidden)foldSettings()}).observe(R,{childList:true,subtree:true});
  })();
  function stackTables(){
    $$('main table').forEach(function(t){
      if(t.closest('.doc')||t.classList.contains('stack'))return;
      var hs=$$('thead th',t).map(function(th){return th.textContent.trim()});if(!hs.length)return;
      t.classList.add('stack');
      $$('tbody tr',t).forEach(function(tr){$$('td',tr).forEach(function(td,i){td.setAttribute('data-label',hs[i]||'')})});
    });
  }
  function isEmpty(d){return !Object.keys(d||{}).some(function(k){return !/^(sel-|ch-|__step)/.test(k)&&d[k]!==''&&d[k]!==false&&d[k]!==null&&!(Array.isArray(d[k])&&!d[k].length)})}
  function loadPlayer(){store=DB.data();restore();ensureSelection();refresh();renderPlayers()}
  function newPlayer(name){
    name=typeof name==='string'?name.trim():'';var sup=SPACE==='super',cab=SPACE==='cab',par=SPACE==='prof'&&curRoute()==='pjoueurs';
    if(sup)DB.create({'f-sport':'coach'});else if(cab)DB.create({'f-sport':'cabinet'});else if(par)DB.create({__role:'parent'});else if(!isEmpty(DB.data())||sport()==='coach'||sport()==='cabinet'||store.__role==='parent')DB.create({});
    if(name){DB.data()['f-nom']=name;DB.touch()}
    setupPerson=DB.current();loadPlayer();go(SPACE==='prof'?(par?'tests':'joueur'):'tests');setTimeout(function(){var f=SPACE!=='prof'||par?$('#tm-nom'):$('#f-nom');if(f)f.focus()},120);$('#toolMsg').textContent=name?'Dossier créé pour '+name+'.':''}
  document.addEventListener('adn:first-person',function(event){
    var person=event.detail;
    if(!person||!['athlete','cab','coach'].includes(person.kind)||!person.name.trim())return;
    setSpace(person.kind==='cab'?'cab':person.kind==='coach'?'super':'prof');
    newPlayer(person.name);
  });
  window.adnNewPerson=function(kind){
    var r=kind==='cab'?'cjoueurs':kind==='coach'?'sjoueurs':kind==='parent'?'pjoueurs':'joueurs';
    setSpace(kind==='cab'?'cab':kind==='coach'?'super':'prof');go(r);newPlayer();
  };
  $('#bNew').onclick=function(){if(curRoute()==='dossiers'){var nk=$('#newKind');nk.hidden=!nk.hidden;$('#bNew').setAttribute('aria-expanded',String(!nk.hidden));if(!nk.hidden)nk.querySelector('button').focus();return}newPlayer()};
  $('#newKind').addEventListener('click',function(e){var b=e.target.closest('[data-newkind]');if(!b)return;this.hidden=true;window.adnNewPerson(b.dataset.newkind==='athlete'?'ath':b.dataset.newkind)});
  $('#bDel').onclick=function(){
    var nom=v('f-nom')||'cet athlète',wasPar=store.__role==='parent';
    if(!confirm('Supprimer '+nom+' de cet appareil ? Pense à faire une sauvegarde avant.'))return;
    DB.remove(DB.current());loadPlayer();go(SPACE==='super'?'sjoueurs':(SPACE==='cab'?'cjoueurs':(wasPar?'pjoueurs':'joueurs')));$('#toolMsg').textContent=SPACE==='super'?'Coach supprimé.':(SPACE==='cab'?'Client supprimé.':'Athlète supprimé.');
  };

  /* ---------- Contrôles tactiles : listes courtes en boutons ---------- */
  var SEG_EXCL=['f-sport','f-niveau','f-corr'];
  function enhanceSegs(){
    $$('select[data-save]').forEach(function(sel){
      if(SEG_EXCL.indexOf(sel.id)>-1||sel._seg)return;
      var opts=[].slice.call(sel.options).filter(function(o){return o.value!==''});
      if(!opts.length||opts.length>6)return;
      var wrap=document.createElement('div');
      wrap.className='segc'+(opts.every(function(o){return o.text.length<=2})?' sm':'');
      wrap.setAttribute('role','group');
      var label=sel.getAttribute('aria-label')||[].slice.call(sel.labels||[]).map(function(el){return el.textContent.trim()}).join(' ');
      if(label)wrap.setAttribute('aria-label',label);
      if(sel.getAttribute('aria-labelledby'))wrap.setAttribute('aria-labelledby',sel.getAttribute('aria-labelledby'));
      sel.hidden=true;sel._seg=wrap;sel.parentNode.insertBefore(wrap,sel.nextSibling);
    });
  }
  function syncSeg(sel){if(!sel._seg)return;window.ADNReact.segmentedChoice(sel._seg,{options:[].slice.call(sel.options).filter(function(o){return o.value!==''}).map(function(o){return {value:o.value,label:o.text,accessibleLabel:/^t-/.test(sel.id)?({D:'Droite',G:'Gauche',Q:'Hésitation'}[o.value]||o.text):undefined}}),value:sel.value,onSelect:function(value){sel.value=value;sel.dispatchEvent(new Event('change'));syncSeg(sel)}})}
  function syncSegs(){$$('select[data-save]').forEach(syncSeg)}

  /* ---------- Message éphémère ---------- */
  (function(){var t=$('#toolMsg'),tm;new MutationObserver(function(){if(!t.textContent)return;t.classList.add('show');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('show')},2800)}).observe(t,{childList:true,characterData:true,subtree:true})})();

  /* ---------- Stockage, installation, mises à jour ---------- */
  function storageInfo(){
    var el=$('#storageInfo'),ok='Stockage protégé : le navigateur ne videra pas les données de lui-même. Garde quand même une sauvegarde complète sur ton Drive.',ko="Stockage standard : le navigateur peut effacer les données s'il manque de place ou après une longue inactivité (surtout Safari). La sauvegarde complète régulière est indispensable.";
    if(navigator.storage&&navigator.storage.persisted){navigator.storage.persisted().then(function(p){if(p)el.textContent=ok;else if(navigator.storage.persist)navigator.storage.persist().then(function(g){el.textContent=g?ok:ko});else el.textContent=ko}).catch(function(){el.textContent=ko})}
    else el.textContent=ko;
    var g=$('#storageGauge');
    if(g){
      var mo=function(n){return (n/1048576).toFixed(n<10485760?2:1).replace('.',',')+' Mo'};
      var txt='Données d\'ADN Win : '+mo(DB.bytes())+' (stockage '+(DB.backend()==='indexeddb'?'IndexedDB':'localStorage, limité à environ 5 Mo')+').';
      g.textContent=txt;
      if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){if(e&&e.quota)g.textContent=txt+' Espace disponible pour le site : '+mo(e.quota-(e.usage||0))+'.'}).catch(function(){});
    }
    renderRestore();
  }
  var deferredInstall=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;$('#bInstall').hidden=false});
  $('#bInstall').onclick=function(){if(!deferredInstall)return;deferredInstall.prompt();deferredInstall.userChoice.then(function(){deferredInstall=null;$('#bInstall').hidden=true})};
  if('serviceWorker' in navigator&&location.protocol!=='file:'){
    navigator.serviceWorker.register('sw.js').then(function(reg){
      function ask(w){$('#updBanner').hidden=false;$('#bUpd').onclick=function(){w.postMessage('skip')}}
      if(reg.waiting&&navigator.serviceWorker.controller)ask(reg.waiting);
      reg.addEventListener('updatefound',function(){var w=reg.installing;if(w)w.addEventListener('statechange',function(){if(w.state==='installed'&&navigator.serviceWorker.controller)ask(w)})});
    }).catch(function(){});
    var reloading=false,hadCtl=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',function(){if(!hadCtl){hadCtl=true;return}if(reloading)return;reloading=true;location.reload()});
  }

  /* Fiche ouverte seule : dans un conteneur .solo-list, ouvrir un <details> masque les autres et affiche « Retour à la liste » (demandé par Darius, 2.37). */
  document.addEventListener('toggle',function(e){
    var d=e.target;if(!d||d.tagName!=='DETAILS')return;var c=d.parentNode;if(!c||!c.classList||!c.classList.contains('solo-list'))return;
    var old=c.querySelector(':scope>.solo-back');
    if(d.open){
      c.classList.add('solo-on');d.classList.add('solo-cur');
      if(!old){old=document.createElement('p');old.className='solo-back no-print';window.ADNReact.backToList(old);c.insertBefore(old,c.firstChild);
        old.firstChild.onclick=function(){var o=c.querySelector(':scope>details.solo-cur');if(o)o.open=false}}
      try{window.scrollTo(0,0)}catch(x){}
    }else if(d.classList.contains('solo-cur')){
      d.classList.remove('solo-cur');c.classList.remove('solo-on');if(old)old.remove();
    }
  },true);
