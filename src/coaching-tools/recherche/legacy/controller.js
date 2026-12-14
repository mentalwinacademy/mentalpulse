/* =====================================================================
   RECHERCHE D'UNE PROBLÉMATIQUE (4.93) : un champ où Darius écrit une problématique et reçoit des propositions de protocoles, parcours, tests et carnets.
   Demande de Darius (06/11/2026). Deux niveaux : 1. recherche par mots-clés, toujours disponible, hors ligne, sans clé ; 2. « Proposer avec l'IA », seulement avec une clé
   (classe ia-only), sur ce qui existe dans l'appli (liste d'identifiants), texte passé par pseudo(), jamais de nom ni de donnée de dossier, rien d'enregistré.
   Les propositions sont des pistes que Darius choisit ; aucune décision clinique. Mots-clés : KW (par identifiant) et SYN (synonymes) à compléter à chaque nouveau protocole ou test.
   ===================================================================== */
(function(){
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function norm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
  var STOP='le la les un une des de du d l et ou a au aux en dans pour par sur avec sans que qui quoi est sont ce cet cette ces mon ma mes son sa ses il elle ils elles je tu nous vous ne pas plus se s y c qu a trop tres tout tous'.split(' ');
  /* Synonymes : un mot cherché renvoie vers des familles de mots présents dans les catalogues. */
  var SYN={
    absenteisme:'refus scolaire absence',decrochage:'refus scolaire absence',phobiescolaire:'refus scolaire phobie',
    maladie:'arret maladie travail reprise',manager:'responsable manager travail',
    tdah:'attention concentration organisation impulsivite hyperactivite procrastination',trouble_attention:'attention',hyperactif:'attention impulsivite',distrait:'attention concentration',
    alcool:'alcool addiction consommation envie rechute',boire:'alcool',boit:'alcool',cannabis:'cannabis usage addiction',drogue:'addiction usage',addiction:'addiction usage arret',tabac:'tabac arret cigarette',cigarette:'tabac arret',ecran:'ecrans habitude',
    triste:'humeur depression activation',depression:'humeur depression activation',deprime:'humeur depression activation',moral:'humeur bien-etre',
    angoisse:'anxiete panique stress',anxieux:'anxiete inquietude stress',anxiete:'anxiete inquietude stress panique',inquiet:'inquietude anxiete',rumination:'inquietude pensees',ruminations:'inquietude pensees',ruminer:'inquietude pensees',peur:'phobie anxiete exposition',phobie:'phobie exposition peur',
    panique:'panique anxiete sensations',social:'anxiete sociale regard',timide:'anxiete sociale',regard:'anxiete sociale',toc:'obsessions rituels compulsions',obsession:'obsessions rituels',rituel:'rituels obsessions',verifier:'rituels obsessions',
    sommeil:'sommeil insomnie fatigue',dormir:'sommeil insomnie',insomnie:'sommeil insomnie',fatigue:'fatigue surcharge epuisement',epuisement:'fatigue burnout epuisement usure',burnout:'fatigue epuisement usure',surmenage:'fatigue epuisement',
    stress:'stress anxiete pression',pression:'pression stress',trac:'anxiete performance stress competition',confiance:'confiance doute estime',doute:'confiance doute',estime:'estime confiance',
    colere:'colere frustration emotions',frustration:'colere frustration',emotion:'emotions colere stress',impulsif:'impulsivite emotions colere',
    abandon:'abandon peur d etre quitte attachement lien',abandonne:'abandon attachement lien',quitte:'abandon peur d etre quitte attachement',attachement:'attachement lien abandon',isolement:'isolement lien abandon humeur',solitude:'solitude seul vide ennui isolement lien abandon',seul:'solitude seul vide ennui',vide:'solitude seul vide ennui',ennui:'solitude seul vide ennui',dependance:'dependance affective solitude lien',evitement:'evitement lien abandon',
    deuil:'deuil perte separation',separation:'deuil separation couple',rupture:'deuil separation',perte:'deuil',couple:'couple relation',famille:'famille relation parents',
    douleur:'douleur sante',blessure:'blessure retour reprise arret',blesse:'blessure retour reprise',reprise:'blessure reprise',
    trauma:'trauma souvenir emdr',souvenir:'trauma souvenir emdr',emdr:'trauma emdr',accident:'trauma',
    motivation:'motivation engagement regularite',motive:'motivation',procrastination:'procrastination demarrer organisation habitude',organisation:'organisation temps',temps:'organisation temps',
    habitude:'habitude routine',routine:'habitude routine',perfectionnisme:'perfectionnisme erreur',erreur:'erreur rebond perfectionnisme',
    performance:'performance competition preparation',competition:'competition preparation performance',concentration:'concentration attention distraction',
    equipe:'equipe collectif groupe cohesion',groupe:'groupe equipe collectif',coach:'coach entraineur mentorat',entraineur:'entraineur coach relation',parent:'parents pression',parents:'parents pression',
    travail:'travail stress equilibre burnout',boulot:'travail',etude:'equilibre etudes',equilibre:'equilibre vie',deseq:'equilibre',
    transition:'transition changement carriere',carriere:'transition carriere',retraite:'transition carriere',changement:'transition changement',
    suicide:'risque humeur depression 3114',idees_noires:'risque humeur depression',pleine:'pleine conscience',meditation:'pleine conscience respiration',respirer:'respiration',relaxation:'respiration relaxation'
  };
  /* Mots-clés supplémentaires par identifiant (protocoles, parcours, tests, carnets). */
  var KW={
    refusscolaire:'refus scolaire anxieux phobie scolaire ecole college lycee absenteisme absence decrochage peur aller en cours matin mal au ventre harcelement universite etudiant fac reprise des cours',
    ecolediff:'refus scolaire phobie scolaire ecole difficile college lycee pourquoi absence',
    ecolediffparent:'refus scolaire phobie scolaire parent enfant ecole difficile',
    etudesdiff:'refus scolaire etudiant universite fac cours difficiles absence etudes',
    parentobs:'parent parents famille maison observation environnement sommeil humeur fatigue ecole scolaire mineur enfant regard des parents',
    retourtravail:'travail arret de travail reprise retour entreprise collegues responsable manager limites rechute burn-out epuisement',
    arretblessure:'blessure arret convalescence vecu emotions lien groupe reeducation acceptation temps utile maladie operation arret de travail',apresblessure:'blessure apres retour place concurrence temps de jeu confiance peur recidive maturite rebondir plus fort',maplace:'blessure retour place concurrence temps de jeu entraineur selection remplacant statut',arret:'blessure arret convalescence semaine humeur reeducation temps utile',
    concetude:'concentration au travail etudes etudiant revisions bloc telephone distraction methode se tester apprendre efficacite',
    etudeconcentration:'concentration efficacite etudes etudiant apprendre reviser memoriser se tester revisions espacees relire surligner methode travail telephone distraction attention energie',
    apprentissages:'journal des apprentissages examen partiel devoir oral concours note echec erreur lecon revisions etudiant etudes analyse epreuve',
    journal:'journal competition match tournoi entrainement statistiques stats resultat ressenti compte rendu retour semaine score performance',
    suivi:'suivi hebdomadaire semaine retour regulier athlete montre sommeil fatigue stress confiance motivation blessure',suivic:'suivi hebdomadaire semaine court jeune mineur athlete',
    perfcomp:'trac anxiete de performance competition echeance stress activation',confdoute:'confiance doute estime erreur',colere:'colere frustration emotions de jeu',fatigue:'fatigue surcharge epuisement',trauma:'trauma souvenir marquant emdr dsa',panique:'panique anxiete sociale sensations',
    deuil:'deuil separation perte',transition:'transition fin de carriere',douleur:'douleur durable',usages:'alcool cannabis usage addiction',alcoollong:'alcool rechute sevrage psychiatre travail',tabac:'tabac cigarette arret hypnose',tabacstd:'tabac cigarette arret',tcci:'insomnie sommeil',phobie:'phobie peur exposition',
    humeurbasse:'humeur basse depression activation comportementale tristesse',inquietude:'inquietude rumination anxiete generalisee tag',toc:'toc obsessions compulsions rituels exposition prevention reponse',anxsociale:'anxiete sociale peur du regard timidite',restructuration:'pensees automatiques croyances restructuration cognitive beck',
    procrastination:'procrastination repousser report remettre a plus tard demarrer evitement distraction telephone reseaux decouper etudiant etudes revisions memoire',
    etudiant:'etudiant etudiante etudes universite fac ecole commerce methode travail revisions habitudes concentration organisation echec partiel oral groupe stage entretien semaines',
    examen:'examen concours classe preparatoire prepa etudiant etudiante lycee revisions bac anxiete epreuve partiel etudes stress oral',    tdahadulte:'tdah attention hyperactivite organisation impulsivite procrastination adulte',organisation:'organisation temps charge',habitudes:'habitude routine',motivation:'motivation regularite engagement',concentration:'concentration pensees parasites distraction',
    stress:'stress tension',equilibre:'equilibre vie sport etudes travail',perfectionnisme:'perfectionnisme peur de decevoir',workaholisme:'workaholisme travail excessif surinvestissement compulsion heures hyperactivite',epuisement:'epuisement burn-out burnout surmenage detachement fatigue travail',personnalite:'personnalite big five traits disc communication style stress profil',moteurs:'motivation moteurs besoins autonomie sens plaisir regulation demotivation',pressionparents:'pression des parents',pressionclub:'pression du coach club',ancrage:'ancre etat utile',erreurrebond:'erreur rebond',placegroupe:'statut temps de jeu groupe',
    solitude:'solitude seul etre seul vide ennui angoisse dependance affective couple relation refuge entoure copains separation parents',lienabandon:'abandon peur d etre quitte attachement lien relation evitement isolement controle reciprocite solitude pere absent',supervision:'mentorat coach identite legitimite',coachtransfo:'coach epuisement emotions controle relations',arrettravail:'arret de travail arret maladie burn-out epuisement reprise retour au travail entreprise collegues responsable manager place limites rechute preprise medecin du travail',blesschoc:'blessure choc annonce diagnostic accident juste apres blesse',blessarret:'blessure arret convalescence accepter acceptation temps utile mal pour un bien reorganiser video imagerie reeducation',blessprepa:'blessure preparer reprise retour doutes motivation confiance peur recidive',blessretour:'blessure retour au jeu place concurrence temps de jeu rebondir plus fort maturite apres blessure',relationssport:'relations entraineur equipe famille',communication:'communication',soutien:'soutien',
    envies:'tabac cigarette envie de fumer craving arret carnet',apsq:'tension psychologique detresse reperage sante mentale athlete selection pression irritabilite motivation smhat',mtq10:'tenacite mentale force mentale robustesse pression controle',bmss:'force mentale rebond echec obstacles perseverance determination resilience',notreseance:'alliance seance relation accompagnement coach retour',
    phq9:'depression humeur',gad7:'anxiete',isi:'insomnie sommeil',who5:'bien-etre humeur',audit:'alcool',cast:'cannabis',fagerstrom:'tabac dependance',pcl5:'trauma stress post-traumatique',asrs:'tdah attention adulte',bdi:'depression beck',bai:'anxiete beck',
    secca:'analyse fonctionnelle situation emotion pensee comportement',colonnes:'pensees automatiques registre beck distorsions',activation:'activation comportementale plaisir maitrise',interoc:'sensations panique exposition interoceptive',conso:'alcool consommation envies journal',blocs:'tdah temps blocs organisation',demarrage:'procrastination demarrer tache tdah',impuls:'impulsivite emotions tdah'
  };
  var TYPE_LABEL={p:'Protocole',c:'Parcours',t:'Test',k:'Carnet'};
  function catalog(){
    var L=[];
    try{(window.protoCatalog?window.protoCatalog():[]).forEach(function(x){L.push({k:'p',id:x.id,titre:x.titre,theme:x.theme,txt:x.but+' '+x.extra,meta:x.n+' phases, au moins '+x.min+' séances'})})}catch(e){}
    try{(typeof TM_PARCOURS!=='undefined'?TM_PARCOURS:[]).forEach(function(x){L.push({k:'c',id:x.id,titre:x.titre,theme:x.phase||'',txt:(x.but||'')+' '+(x.etapes||[]).map(function(e){return e.titre+' '+e.tests.join(' ')}).join(' '),meta:(x.etapes||[]).length+' étapes'})})}catch(e){}
    try{(TM.order||[]).forEach(function(id){var t=TM.tests[id];if(!t)return;var r;try{r=TM.resolve(t,null)}catch(e){r=t}
      var cabOk=true;try{if(typeof SPACE!=='undefined'&&SPACE==='cab'){cabOk=!(t.not&&t.not.indexOf('cabinet')>-1)&&(!t.only||t.only.indexOf('cabinet')>-1)}}catch(e){}
      if(!cabOk)return;
      L.push({k:'t',id:id,titre:r.title||id,theme:'',txt:(r.subtitle||'')+' '+(r.description||''),meta:r.duration||''})})}catch(e){}
    try{(window.carnetsCatalog?window.carnetsCatalog():[]).forEach(function(x){L.push({k:'k',id:x.id,titre:'Carnet : '+x.titre,theme:'',txt:x.but,meta:'carnet de suivi'})})}catch(e){}
    return L;
  }
  function stem(w){return w.length>5?w.slice(0,5):w}
  function tokens(q){return norm(q).split(' ').filter(function(w){return w.length>1&&STOP.indexOf(w)<0})}
  function expand(ts){var out=[];ts.forEach(function(w){out.push([w,1]);var s=SYN[w]||SYN[w.replace(/s$/,'')];if(s)norm(s).split(' ').forEach(function(x){if(x&&x!==w)out.push([x,0.6])})});return out}
  function score(item,qt){
    var T=norm(item.titre),H=norm(item.theme),K=norm((KW[item.id]||'')),X=norm(item.txt),sc=0,hit={};
    qt.forEach(function(q){var w=q[0],f=q[1],st=stem(w);
      function has(s){return s.indexOf(' '+w)>-1||s.indexOf(' '+st)>-1||s.indexOf(w)===0||s.indexOf(st)===0}
      if(has(' '+K)){sc+=6*f;hit[w]=1}
      if(has(' '+T)){sc+=5*f;hit[w]=1}
      if(has(' '+H)){sc+=3*f;hit[w]=1}
      if(has(' '+X)){sc+=1.2*f;hit[w]=1}});
    return {sc:sc,hit:Object.keys(hit)};
  }
  function search(q){
    var qt=expand(tokens(q));if(!qt.length)return [];
    var res=catalog().map(function(it){var r=score(it,qt);return {it:it,sc:r.sc,hit:r.hit}}).filter(function(r){return r.sc>=3});
    var kOrder={p:0,c:1,t:2,k:3};
    res.sort(function(a,b){return b.sc-a.sc||kOrder[a.it.k]-kOrder[b.it.k]});
    return res;
  }
  var ov=null,last='',aiOut=null,aiBusy=false,aiMsg='';
  function $x(id){return document.getElementById(id)}
  function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
  function actions(it){
    if(it.k==='p')return '<button type="button" class="act" data-rc-p="'+esc(it.id)+'">Ouvrir ce protocole</button>';
    if(it.k==='t')return '<button type="button" class="act" data-rc-t="'+esc(it.id)+'">Ouvrir ce test</button>';
    if(it.k==='k')return '<button type="button" class="act" data-rc-k="1">Ouvrir les carnets</button>';
    return '<button type="button" class="act" data-rc-c="1">Voir les parcours</button>';
  }
  function card(it,why){return '<li class="box" style="list-style:none;padding:10px 12px;margin:0 0 8px"><b>'+esc(it.titre)+'</b> <span class="tm-mut">'+esc(TYPE_LABEL[it.k])+(it.meta?' · '+esc(it.meta):'')+'</span>'+(why?'<br><span class="tm-mut">'+why+'</span>':'')+'<div style="margin-top:6px">'+actions(it)+'</div></li>'}
  function resultsHtml(q){
    var r=search(q);
    if(!q.trim())return '<p class="tm-mut">Écris une problématique (par exemple « alcool et travail stressant », « ruminations et sommeil », « procrastination ») sans nom de personne.</p>';
    if(!r.length)return '<p class="tm-mut">Aucune proposition pour ces mots. Essaie un autre terme ou le thème (anxiété, humeur, sommeil, addiction, attention, deuil, blessure…).</p>';
    var by={p:[],c:[],t:[],k:[]};r.slice(0,40).forEach(function(x){if(by[x.it.k].length<(x.it.k==='p'?6:5))by[x.it.k].push(x)});
    var h='<p class="tm-mut">Pistes à choisir par toi : des hypothèses de travail, pas une décision.</p>';
    [['p','Protocoles'],['c','Parcours'],['t','Tests'],['k','Carnets']].forEach(function(g){var a=by[g[0]];if(!a.length)return;
      h+='<h3 style="margin:14px 0 6px">'+g[1]+'</h3><ul style="padding:0;margin:0">'+a.map(function(x){return card(x.it,x.hit.length?'Repéré : '+x.hit.slice(0,4).map(esc).join(', '):'')}).join('')+'</ul>'});
    return h;
  }
  function aiHtml(){
    if(aiBusy)return '<p class="tm-mut" role="status">Recherche en cours avec l’IA…</p>';
    if(aiMsg)return '<p class="box warn" role="status">'+esc(aiMsg)+'</p>';
    if(!aiOut)return '';
    var cat={};catalog().forEach(function(it){cat[it.k+':'+it.id]=it;cat[it.id]=cat[it.id]||it});
    var h='<h3 style="margin:14px 0 6px">Proposition de l’IA</h3><p class="tm-mut">Hypothèses de travail sur ce qui existe dans l’appli ; à toi de choisir. Rien n’est enregistré.</p><ul style="padding:0;margin:0">';
    var n=0;aiOut.forEach(function(o){var it=cat[o.id];if(!it)return;n++;h+=card(it,esc(o.why||''))});
    return n?h+'</ul>':'<p class="tm-mut">L’IA n’a rien proposé qui existe dans l’appli.</p>';
  }
  function render(){
    ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)"><h2 style="margin:0;font-size:18px;flex:1">Chercher une problématique</h2><button type="button" class="sec" id="rc-x" style="min-height:44px;padding:0 14px">Fermer</button></div>'+
    '<div style="flex:1;overflow:auto;padding:12px 14px 40px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box">'+
    '<label for="rc-q" class="tm-mut">Problématique, sans nom de personne</label><input type="search" id="rc-q" autocomplete="off" style="width:100%;box-sizing:border-box;min-height:48px;padding:0 12px;font:inherit" value="'+esc(last)+'" placeholder="Par exemple : alcool, TDAH, travail stressant">'+
    '<p style="margin:8px 0"><button type="button" class="sec ia-only" id="rc-ai" style="min-height:44px;padding:0 14px">Proposer avec l’IA</button></p>'+
    '<div id="rc-res" aria-live="polite">'+resultsHtml(last)+'</div><div id="rc-ai-res" aria-live="polite">'+aiHtml()+'</div></div>';
    $x('rc-x').onclick=close;
    var q=$x('rc-q');q.oninput=function(){last=q.value;aiOut=null;aiMsg='';$x('rc-res').innerHTML=resultsHtml(last);$x('rc-ai-res').innerHTML=''};
    q.focus();
    $x('rc-ai').onclick=askAi;
  }
  var SYS="Tu aides un psychologue-préparateur mental à retrouver, dans le catalogue de son appli, les protocoles, parcours, tests et carnets utiles pour une problématique. Réponds uniquement par un tableau JSON de 3 à 8 objets {\"id\":\"identifiant exact du catalogue\",\"why\":\"une phrase\"}, sans autre texte. N'invente aucun identifiant : seulement ceux de la liste. Classe du plus utile au moins utile ; mets d'abord les protocoles, puis les tests. Ce sont des hypothèses de travail, jamais un diagnostic ni une consigne médicale.";
  function askAi(){
    var text=last.trim();if(!text||aiBusy)return;
    var pr;try{pr=redacProvider()}catch(e){pr=null}
    if(!pr||!iaHas(pr)){aiMsg='Ajoute une clé dans Réglages pour utiliser l’IA.';$x('rc-ai-res').innerHTML=aiHtml();return}
    var clean=pseudo(text);
    var list=catalog().map(function(it){return it.id+' | '+TYPE_LABEL[it.k]+' | '+it.titre+(KW[it.id]?' | '+KW[it.id]:'')}).join('\n');
    aiBusy=true;aiMsg='';aiOut=null;$x('rc-ai-res').innerHTML=aiHtml();
    iaGen(pr,SYS,'Problématique : '+clean+'\n\nCatalogue (identifiant | type | titre | mots-clés) :\n'+list).then(function(out){
      var m=String(out||'').match(/\[[\s\S]*\]/);try{aiOut=JSON.parse(m?m[0]:'[]')}catch(e){aiOut=[];aiMsg='Réponse de l’IA illisible : essaie une autre formulation.'}
      aiBusy=false;if(ov)$x('rc-ai-res').innerHTML=aiHtml()}).catch(function(e){aiBusy=false;aiMsg='L’IA n’a pas répondu : '+(e&&e.message?e.message:'erreur')+'. La recherche par mots reste disponible.';if(ov)$x('rc-ai-res').innerHTML=aiHtml()});
  }
  function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape')close()}
  function onClick(e){
    var b=e.target.closest&&e.target.closest('button');if(!b)return;
    if(b.dataset.rcP){var id=b.dataset.rcP;close();if(dossier()&&window.protoStart){window.protoStart(id)}else if(window.protoOpen){window.protoOpen()}return}
    if(b.dataset.rcT){var tid=b.dataset.rcT;close();if(dossier()){location.hash='#/t/'+tid}else{location.hash='#/tests'}return}
    if(b.dataset.rcK){close();if(window.carnetsOpen)window.carnetsOpen();return}
    if(b.dataset.rcC){close();location.hash='#/tests';return}
  }
  window.rechOpen=function(){
    if(ov)return;aiOut=null;aiMsg='';aiBusy=false;
    ov=document.createElement('div');ov.id='rech';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Chercher une problématique');
    ov.style.cssText='position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
    document.body.appendChild(ov);document.addEventListener('keydown',onKey);ov.addEventListener('click',onClick);render();
  };
  window.rechSearch=search;window.rechCatalog=catalog;
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rech]');if(b){e.preventDefault();window.rechOpen()}});
})();
