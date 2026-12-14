/* =====================================================================
   CONSEILLER (5.13 : demande de Darius du 27/11/2026, cahier des charges « cahier-des-charges-conseiller-adn-win.md »)
   Un bouton « Conseiller » (attribut data-conseil="<écran>") ouvre un panneau qui propose 2 à 3 options CHOISIES DANS LE CATALOGUE de l'appli.
   Principes : Darius décide toujours (« Je choisis » ouvre l'écran prérempli, n'envoie ni n'active rien tout seul) ; les règles filtrent d'abord (code, jamais l'IA) ;
   l'IA (facultative, un seul appel par clic, clés locales de l'appareil) classe et justifie parmi les candidats ; sans clé : « règles seules » ; rien d'enregistré
   que le journal des choix (store.__conseil) ; aucun nom envoyé (identifiant interne, pseudo()) ; accord IA du dossier exigé pour tout envoi ; côté praticien seulement.
   Écrans : envoi (prochain envoi après un retour), parcours (quels tests, dans quel ordre), fiche (protocole du dossier), coach (problématique suivante), compet (format),
   groupe (envoi collectif), doublon (nouvel outil). Paramètres modifiables dans le panneau (localStorage adnwin_cons).
   ===================================================================== */
(function(){
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function norm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
  function $x(id){return document.getElementById(id)}
  function hasDossier(){return !!(typeof v==='function'&&v('f-nom'))}
  function spaceKey(){try{return typeof SPACE!=='undefined'?SPACE:'prof'}catch(e){return 'prof'}}
  function nowIso(){return new Date().toISOString()}
  function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function daysSince(iso){var t=Date.parse(String(iso||'').slice(0,10)+'T12:00:00');return isNaN(t)?null:Math.max(0,Math.round((Date.now()-t)/864e5))}

  /* ---------- Paramètres (règles modifiables, 1.4 du cahier des charges) ---------- */
  var PK='adnwin_cons',UK='adnwin_cons_use';
  var DEF={ecartMin:14,ecartCourt:7,doublonMois:6,silenceJours:14,plafondMois:300,apercu:false,seulementValidees:false};
  function cfg(){var c={};try{c=JSON.parse(localStorage.getItem(PK)||'{}')||{}}catch(e){}var o={};Object.keys(DEF).forEach(function(k){o[k]=(c[k]===undefined||c[k]===null||c[k]==='')?DEF[k]:c[k]});return o}
  function cfgSave(c){try{localStorage.setItem(PK,JSON.stringify(c))}catch(e){}}
  function usage(){var m=today().slice(0,7),u={};try{u=JSON.parse(localStorage.getItem(UK)||'{}')||{}}catch(e){}if(u.m!==m)u={m:m,n:0};return u}
  function usageAdd(){var u=usage();u.n++;try{localStorage.setItem(UK,JSON.stringify(u))}catch(e){}}

  /* ---------- Contexte du dossier ---------- */
  function pid(){if(!store.__cid){store.__cid='p'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3);try{saveStore()}catch(e){}}return store.__cid}
  function publicOf(){var s=spaceKey();return s==='cab'?'client_cabinet':(s==='super'?'coach_accompagne':'athlete')}
  function testsVisibles(s0){
    var s=s0===undefined?sport():s0,CO=s==='coach',CB=s==='cabinet',PA=s0===undefined&&!CO&&!CB&&store.__role==='parent';
    return TM.order.filter(function(tid){var t=TM.tests[tid],o=t.only,n=t.not;
      return (!o||(s&&o.indexOf(s)>-1))&&!(n&&s&&n.indexOf(s)>-1)&&(!CO||(o&&o.indexOf('coach')>-1)||TM_COACH_OK.indexOf(tid)>-1)&&(PA?t.respondent==='parent':t.respondent!=='parent')});
  }
  function sessionsOf(tid){try{return tmSessions(tid).filter(function(x){return x&&x.answers&&Object.keys(x.answers).length}).sort(function(a,b){return String(a.createdAt||a.date)<String(b.createdAt||b.date)?1:-1})}catch(e){return []}}
  function lastSession(tid){return sessionsOf(tid)[0]||null}
  function sessDate(se){return String((se&&(se.date||se.createdAt))||'').slice(0,10)}
  function monthsSince(se){var d=daysSince(sessDate(se));return d==null?null:d/30.4}
  function pendingEnvois(){var n=Date.now();return (store.__envois||[]).filter(function(e){return e&&!e.deleted&&e.st==='attente'&&(!e.exp||e.exp>=n)})}
  function protoInsts(){return (store.__proto||[]).filter(function(x){return x&&!x.deleted&&x.k==='i'})}
  function protoActive(){return protoInsts().filter(function(x){return x.statut!=='fini'})}
  function protoDef(id){var L=window.protoDefs?window.protoDefs():[];return L.filter(function(p){return p.id===id})[0]||null}
  function ecartFor(id){var c=cfg(),hors=window.protoHors?window.protoHors():{};return hors[id]?+c.ecartCourt:+c.ecartMin}
  function lastProtoDate(i){var d=(i.seances||[]).map(function(s){return s.date}).filter(Boolean).sort().pop();return d||null}
  function alertOf(tid){var se=lastSession(tid);if(!se)return [];try{var a=tmScoreOf(tid,se);return (a.alerts||[]).map(function(x){return String(x.text||'').slice(0,160)})}catch(e){return []}}
  /* Alerte épuisement (1.4) : alerte du test d'épuisement (item de vigilance ou total élevé), affichée avant toute option. */
  function alertEpuisement(){var out=[];['epuisement','workaholisme'].forEach(function(t){alertOf(t).forEach(function(x){out.push(x)})});return out}


  /* ---------- Fiches du catalogue (phase 0) ----------
     Une fiche = indications, contre-indications, prérequis, suites, dimensions mesurées, durée. Elle est DÉRIVÉE du contenu existant (protocoles : but, vigilance, phases ; tests : description,
     dimensions, durée ; carnets : intro) puis complétée ou corrigée par Darius dans l'écran « Fiches du catalogue » (stockage DB.meta('fiches'), qui voyage avec les sauvegardes).
     Une fiche n'est « validée » que par lui ; tant qu'elle ne l'est pas, le Conseiller la signale (« fiche non validée ») et peut l'écarter (réglage « seulement les fiches validées »). */
  function fOv(){return DB.meta('fiches')||{}}
  function fSet(key,o){var a=Object.assign({},fOv());if(o)a[key]=o;else delete a[key];DB.meta('fiches',a)}
  function lines(x){return Array.isArray(x)?x.map(String):String(x||'').split('\n').map(function(t){return t.trim()}).filter(Boolean)}
  function plain(t){return String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
  function testTitle(id){try{return TM.resolve(TM.tests[id],null).title}catch(e){return id}}
  function ficheOf(k,id){
    var o=fOv()[k+':'+id]||{},f={k:k,id:id,titre:id,ind:'',ci:[],pre:[],suites:[],dims:[],duree:'',valide:!!o.v,modif:!!(o.ind||o.ci||o.pre||o.suites)};
    try{
      if(k==='p'){var p=protoDef(id);if(p){f.titre=p.titre;f.ind=plain(p.but);f.ci=lines(p.vigilance||[]).map(plain);f.duree='au moins '+p.min+' séances, '+(p.phases||[]).length+' phases, écart conseillé '+ecartFor(id)+' jours';
        f.suites=(window.protoCarnets?window.protoCarnets(id):[]).map(function(c){return 'carnet '+c})}}
      else if(k==='t'){var t=TM.tests[id];if(t){var r;try{r=TM.resolve(t,null)}catch(e){r=t}f.titre=r.title||id;f.ind=plain(r.description||r.subtitle||'');f.duree=r.duration||'';
        f.dims=(r.dimensions||[]).map(function(d){return norm(typeof d==='string'?d:(d.title||d.short||d.id||''))}).filter(Boolean)}}
      else if(k==='k'){var d=window.carnetDetail?window.carnetDetail(id):null;if(d){f.titre='Carnet : '+d.t;f.ind=plain(d.intro)}}
    }catch(e){}
    if(o.ind)f.ind=o.ind;if(o.ci)f.ci=lines(o.ci);if(o.pre)f.pre=lines(o.pre);if(o.suites)f.suites=lines(o.suites);
    return f;
  }
  /* applique la fiche à un candidat : contre-indications à vérifier, prérequis manquants, statut de validation ; renvoie false si le réglage impose l'écart */
  function applyFiche(t){
    var f=ficheOf(t.k,t.id);t._fiche=f;
    f.ci.slice(0,2).forEach(function(x){t.verifier.push(x.length>170?x.slice(0,167)+'…':x)});
    f.pre.forEach(function(id){id=id.trim();if(TM.tests[id]&&!lastSession(id))t.regles.push('Prérequis manquant : « '+testTitle(id)+' » pas encore passé.')});
    if(!f.valide){t.regles.push('Fiche non validée.')}
    if(cfg().seulementValidees&&!f.valide){t.ecarte='Fiche du catalogue non validée (réglage « seulement les fiches validées »).';return false}
    return true;
  }
  function dimOverlap(a,b){if(!a.length||!b.length)return 0;var n=0;a.forEach(function(x){if(b.indexOf(x)>-1)n++});return n}

  /* ---------- Catalogue : candidats ---------- */
  function T(it){return {k:it.k,id:it.id,titre:it.titre,theme:it.theme||'',but:String(it.txt||'').slice(0,220),meta:it.meta||'',regles:[],ecarte:null,pourquoi:'',verifier:[],duree:''}}
  function catAll(){return window.rechCatalog?window.rechCatalog():[]}
  function rank(items,problem){
    if(!problem||!window.rechSearch)return items;
    var res=window.rechSearch(problem),sc={};res.forEach(function(r){sc[r.it.k+':'+r.it.id]=r});
    items.forEach(function(x){var r=sc[x.k+':'+x.id];x._sc=r?r.sc:0;x._hit=r?r.hit:[]});
    return items.slice().sort(function(a,b){return (b._sc||0)-(a._sc||0)});
  }
  /* Candidats « test » avec règles : doublon, déjà envoyé, personnalité d'abord, réservé au cabinet (déjà filtré par testsVisibles). */
  function testCandidates(problem,opt){
    opt=opt||{};var c=cfg(),vis=testsVisibles(opt.sport),L=[],drop=[];
    var mf=opt.monthsFn||function(tid){var se=lastSession(tid);return se?monthsSince(se):null};
    var pend={};if(!opt.group)pendingEnvois().forEach(function(e){if(e.t)pend[e.t]=1});
    var cat={};catAll().forEach(function(it){if(it.k==='t')cat[it.id]=it});
    var inPhase={};
    if(!opt.group)protoActive().forEach(function(i){var p=protoDef(i.proto);if(!p)return;var f=(p.phases||[])[i.phase||0];if(f)(f.tests||[]).forEach(function(t){inPhase[t]=p.titre}) });
    vis.forEach(function(tid){
      var it=cat[tid];if(!it)return;var t=T(it);t.k='t';
      var m=mf(tid),se=m!=null;
      if(pend[tid]){t.ecarte='Déjà envoyé, en attente de retour.';drop.push(t);return}
      if(se&&m!=null&&m<+c.doublonMois){t.ecarte='Déjà passé il y a '+(m<1?'moins d\'un mois':Math.round(m)+' mois')+' (doublon : paramètre '+c.doublonMois+' mois).';drop.push(t);return}
      if(se)t.regles.push('Déjà passé il y a '+Math.round(m)+' mois : refaire a du sens pour comparer.');
      if(inPhase[tid]){t.regles.push('Test prévu dans la phase en cours du protocole « '+inPhase[tid]+' ».');t._phase=1}
      if(TM.tests[tid].noSend){t.regles.push('Se remplit en séance (pas d\'envoi par lien).')}
      var fx=ficheOf('t',tid);
      if(fx.dims.length&&!opt.group){var near=null;vis.forEach(function(o2){if(o2===tid)return;var m2=mf(o2);if(m2==null||m2>=+c.doublonMois)return;var d2=ficheOf('t',o2).dims,ov=dimOverlap(fx.dims,d2);if(ov>=2&&ov>=Math.ceil(Math.min(fx.dims.length,d2.length)/2)&&(!near||ov>near.ov))near={ov:ov,id:o2,m:m2}});
        if(near){t.regles.push('Mesure des dimensions proches de « '+testTitle(near.id)+' » (passé il y a '+(near.m<1?'moins d\'un mois':Math.round(near.m)+' mois')+').');t.verifier.push('Possible doublon de dimensions avec « '+testTitle(near.id)+' ».')}}
      if(!applyFiche(t)){drop.push(t);return}
      var d=''; try{d=TM.resolve(TM.tests[tid],null).duration||''}catch(e){} t.duree=d;
      L.push(t);
    });
    var perso=opt.group?null:lastSession('personnalite'),persoPend=!!pend.personnalite;
    if(!opt.group&&!perso&&!persoPend&&!opt.noPerso){
      var pp=L.filter(function(x){return x.id==='personnalite'})[0];
      if(pp){pp.regles.push('Règle : au moins un test de personnalité à la séance 1 ou 2.');pp._first=1}
    }
    L=rank(L,problem);
    L.sort(function(a,b){return (b._first?1:0)-(a._first?1:0)||(b._phase?1:0)-(a._phase?1:0)||((b._sc||0)-(a._sc||0))});
    return {L:L,drop:drop};
  }
  function carnetCandidates(){
    var L=[];var prot=protoActive()[0];if(!prot||!window.protoCarnets)return L;
    var keys=window.protoCarnets(prot.proto)||[],by={};(window.carnetList?window.carnetList():[]).forEach(function(c){by[c[0]]=c[1]});
    keys.forEach(function(k){if(by[k]&&window.carnetSendable&&window.carnetSendable(k)){var t={k:'k',id:k,titre:'Carnet : '+by[k],theme:'',but:'Carnet lié au protocole en cours.',meta:'carnet de suivi',regles:['Carnet lié au protocole en cours.'],ecarte:null,pourquoi:'',verifier:[],duree:''};if(applyFiche(t))L.push(t)}});
    return L;
  }

  /* ---------- Définition des écrans ---------- */
  var SCREENS={
    envoi:{titre:'Prochain envoi',q:'Qu\'est-ce que j\'envoie ensuite ?',noteLabel:'Ce qu\'il faut savoir en plus (facultatif)',needDossier:true,
      build:function(note){
        var ban=[],c=pendingEnvois();
        alertEpuisement().forEach(function(x){ban.push({tone:'warn',text:'Alerte prioritaire : '+x})});
        var R={cands:[],drop:[],ban:ban,extra:[]};
        if(c.length){
          R.ban.push({tone:'info',text:'Un envoi attend déjà un retour ('+c.length+'). Règle : un seul test, carnet ou exercice à la fois.'});
          R.wait=true;return R}
        var prot=protoActive()[0],ptxt=prot&&protoDef(prot.proto)?protoDef(prot.proto).titre+' '+(protoDef(prot.proto).but||''):'';
        var tc=testCandidates((note||'')+' '+ptxt);
        var cn=carnetCandidates();
        R.cands=tc.L.slice(0,8).concat(cn).slice(0,10);R.drop=tc.drop;
        return R}},
    parcours:{titre:'Parcours de tests',q:'Quels tests, dans quel ordre ?',noteLabel:'But de l\'accompagnement (facultatif, sans nom)',needDossier:true,ordre:true,
      build:function(note){
        var ban=[];alertEpuisement().forEach(function(x){ban.push({tone:'warn',text:'Alerte prioritaire : '+x})});
        var tc=testCandidates(note||'');
        var R={cands:tc.L.slice(0,8),drop:tc.drop,ban:ban};
        if(pendingEnvois().length)R.ban.push({tone:'info',text:'Un envoi attend déjà un retour : les tests se envoient un à un, le premier ci-dessous sera pour après le retour.'});
        return R}},
    fiche:{titre:'Fiche de pratique',q:'Sur quelle problématique travailler, ou laquelle reprendre ?',noteLabel:'Problématique (obligatoire, sans nom de personne)',needDossier:true,needNote:true,
      build:function(note){
        var c=cfg(),ban=[],R0={drop:[]};alertEpuisement().forEach(function(x){ban.push({tone:'warn',text:'Alerte prioritaire : '+x})});
        var items=(window.protoCatalog?window.protoCatalog():[]).map(function(x){var t=T({k:'p',id:x.id,titre:x.titre,theme:x.theme,txt:(x.but||'')+' '+(x.extra||''),meta:x.n+' phases, au moins '+x.min+' séances'});t.k='p';t.duree='au moins '+x.min+' séances, '+x.n+' phases';return t});
        var act={};protoActive().forEach(function(i){act[i.proto]=i});
        var done={};protoInsts().forEach(function(i){if(i.statut==='fini')done[i.proto]=1});
        items.forEach(function(t){
          var i=act[t.id];
          if(i){var ld=lastProtoDate(i),d=ld?daysSince(ld):null,e=ecartFor(t.id);t.regles.push('Protocole déjà en cours : le reprendre.');
            if(d!=null&&d<e)t.regles.push('Dernière séance il y a '+d+' jour'+(d>1?'s':'')+' : écart conseillé de '+e+' jours.');t._cours=1}
          else if(done[t.id])t.regles.push('Déjà travaillé et terminé : une reprise est possible.');
          else t.regles.push('Écart conseillé entre deux séances : '+ecartFor(t.id)+' jours.');
          if(!applyFiche(t)){R0.drop.push(t);t._out=1}
        });
        items=items.filter(function(t){return !t._out});
        var ranked=rank(items,note);
        var cands=ranked.filter(function(x){return (x._sc||0)>=3||x._cours}).slice(0,8);
        if(!note&&!cands.length)ban.push({tone:'info',text:'Écris la problématique pour obtenir des options.'});
        return {cands:cands,drop:R0.drop,ban:ban}}},
    coach:{titre:'Problématique suivante',q:'Quelle problématique lui envoyer ensuite ?',noteLabel:'Ce que le coach a écrit dans ses retours (sans nom)',needDossier:true,needNote:true,pickLabel:'Je choisis celle-ci',
      build:function(note){
        var I=window.pbInfo?window.pbInfo():null,R={cands:[],drop:[],ban:[]};
        if(!I){R.ban.push({tone:'info',text:'Ouvre le dossier d\'un coach accompagné.'});return R}
        if(!I.squelette){R.ban.push({tone:'info',text:'Le squelette (séances 1 à 3 et bilan) n\'est pas encore reçu : la première problématique viendra après.'});return R}
        var d=I.derniere?daysSince(I.derniere):null,c=cfg();
        if(d!=null&&d>=+c.silenceJours)R.ban.push({tone:'warn',text:'Le coach n\'a rien déposé depuis '+d+' jours (seuil de '+c.silenceJours+' jours).'});
        function got(x){return I.recues.indexOf(x.key)>-1||I.livrees.some(function(l){var a=norm(l),b=norm(x.label);return a&&b&&(a===b||a.indexOf(b)>-1||b.indexOf(a)>-1)})}
        var wait=I.recues.filter(function(k){return !I.livrees.some(function(l){var x=I.list.filter(function(y){return y.key===k})[0];return x&&norm(l).indexOf(norm(x.label))>-1})});
        if(wait.length)R.ban.push({tone:'info',text:'Une problématique reçue attend son analyse : règle « une à la fois », fais d\'abord son analyse avant d\'en envoyer une autre.'});
        var res=note&&window.rechSearch?window.rechSearch(note):[],sc={};res.forEach(function(r){if(r.it.k==='p')sc[r.it.id]=Math.max(sc[r.it.id]||0,r.sc)});
        var L=[];I.list.forEach(function(x){if(got(x)){R.drop.push({titre:x.label,ecarte:'Déjà reçue ou analysée.'});return}
          var best=0;x.ids.forEach(function(id){best=Math.max(best,sc[id]||0)});
          if(!note||best<3)return;var t={k:'b',id:x.key,titre:x.label,theme:'',but:'',duree:'',regles:['Rencontrée d\'après les retours écrits du coach.'],_sc:best,pourquoi:'',verifier:[]};L.push(t)});
        L.sort(function(a,b){return b._sc-a._sc});
        if(note&&!L.length)L.push({k:'b',id:'autre',titre:'Autre : problématique à proposer par le coach',theme:'',but:'',duree:'',regles:['Aucune des problématiques restantes ne correspond à ses retours : le coach propose la sienne (la liste évolue).'],pourquoi:'',verifier:[]});
        if(wait.length){R.wait=true;R.waitWhy='Une problématique reçue attend son analyse (règle : une à la fois).'}
        R.cands=L.slice(0,3);return R}},
    compet:{titre:'Programme de compétition',q:'Quel format selon le sport, la date et l\'athlète ?',noteLabel:'Ce qu\'il faut savoir en plus (facultatif)',needDossier:true,pickLabel:'Je choisis ce format',
      build:function(note){
        var R={cands:[],drop:[],ban:[]},wEl=$x('cp-w'),dEl=$x('cp-date'),def=wEl&&+wEl.value===6?6:4,date=dEl&&dEl.value||'',fam='';
        try{fam=SPORTS[sport()].fam||''}catch(e){}
        var days=date?Math.round((Date.parse(date+'T12:00:00')-Date.now())/864e5):null;
        if(days!=null&&days<0)R.ban.push({tone:'warn',text:'La date choisie est passée.'});
        var FR={combat:'Combat : visualisation et shadows prévus dans le programme.',collectif:'Collectif : match clé, plus un match chaque week-end de la période.',golf:'Golf : étapes placées entre les tours.',tennis:'Tennis : étapes placées entre les tours.',endurance:'Endurance : 6 semaines par défaut.'};
        [4,6].forEach(function(w){
          var t={k:'f',id:'w'+w,titre:'Programme de '+w+' semaines',theme:'',but:'',duree:w+' semaines',regles:['Visualisation et imagerie dans chaque programme.'],pourquoi:'',verifier:[]};
          if(FR[fam])t.regles.push(FR[fam]);
          if(def===w){t.regles.push('Durée par défaut pour ce sport.');t._cours=1}
          if(days!=null&&days>=0){if(days<w*7){t.verifier.push('Il ne reste que '+days+' jours : les premières étapes sont déjà passées, seules les suivantes seront à envoyer.');t.regles.push('Délai court : '+days+' jours avant l\'échéance.')}else t.regles.push('Délai suffisant : '+days+' jours avant l\'échéance.')}
          R.cands.push(t)});
        R.cands.sort(function(a,b){var sa=(a._cours?2:0)+(days!=null&&days<28&&a.id==='w4'?3:0),sb=(b._cours?2:0)+(days!=null&&days<28&&b.id==='w4'?3:0);return sb-sa});
        if(!date)R.ban.push({tone:'info',text:'Choisis d\'abord la date de la compétition dans le formulaire : le délai restant en tiendra compte.'});
        return R}},
    groupe:{titre:'Envoi collectif',q:'Quel test, message, planning ou document pour tout le groupe ?',noteLabel:'Ce qu\'il faut savoir en plus (facultatif)',needDossier:false,pickLabel:'Je choisis celle-ci',
      consent:function(){var g=window.grInfo?window.grInfo():null;return !!(g&&g.members.length&&g.members.every(function(d){return d['ia-consent']}))},
      noConsentWhy:'l\'accord IA n\'est pas coché pour chaque membre du groupe.',
      build:function(note){
        var g=window.grInfo?window.grInfo():null,R={cands:[],drop:[],ban:[]};
        if(!g||!g.team){R.ban.push({tone:'info',text:'Ouvre un groupe dans « Accès et abonnements ».'});return R}
        if(g.cur&&g.got<g.n){R.ban.push({tone:'info',text:'Un test est en cours : '+g.got+' réponse'+(g.got>1?'s':'')+' sur '+g.n+'. Règle : un seul test à la fois.'});R.wait=true;R.waitWhy='Un test est en cours pour le groupe : attends les retours.'}
        if(g.sansAccord)R.ban.push({tone:'warn',text:g.sansAccord+' membre'+(g.sansAccord>1?'s':'')+' sans accord du représentant légal : exclu'+(g.sansAccord>1?'s':'')+' des envois collectifs.'});
        var c=cfg(),n=g.members.length||1;
        var tc=testCandidates(note||'',{group:true,sport:g.sport,monthsFn:function(tid){var ms=[];g.members.forEach(function(d){var a=(d.__tests&&d.__tests[tid]||[]).filter(function(x){return x&&!x.deleted&&x.answers&&Object.keys(x.answers).length}).map(function(x){return daysSince(String(x.date||x.createdAt||'').slice(0,10))}).filter(function(x){return x!=null});if(a.length)ms.push(Math.min.apply(null,a)/30.4)});return ms.length*2>=n?Math.min.apply(null,ms):null}});
        var L=tc.L.slice(0,6);R.drop=tc.drop;
        if(!g.carte)L.push({k:'g',id:'carte',titre:'Carte de la semaine (Senseï)',theme:'',but:'Une carte de la pioche chaque lundi, la même pour tout le groupe.',duree:'chaque semaine',regles:['Même carte pour tout le groupe.'],pourquoi:'',verifier:[]});
        if(!g.compet)L.push({k:'g',id:'compet',titre:'Programme de compétition du groupe',theme:'',but:'Compte à rebours autour d\'un match clé.',duree:'4 ou 6 semaines',regles:['Aucun programme en cours pour ce groupe.'],pourquoi:'',verifier:[]});
        L.push({k:'g',id:'msg',titre:'Message du moment',theme:'',but:'Un mot affiché en haut de leur espace.',duree:'',regles:[],pourquoi:'',verifier:[]});
        R.cands=L.slice(0,9);return R},
      packet:function(id,note,cands){var g=window.grInfo()||{members:[]};return {ecran:id,groupe:{effectif:g.members.length,sport:g.sport,test_en_cours:g.cur||null,reponses:g.got,sans_accord:g.sansAccord||0,carte_active:!!g.carte,programme_competition:!!g.compet},note:pseudo(note||''),
        candidats:cands.map(function(c){return {id:c.id,type:KIND_LABEL[c.k],titre:c.titre,theme:c.theme,but:c.but,duree:c.duree,regles:c.regles}})}}},
    doublon:{titre:'Nouvel outil : doublon ?',q:'Cet outil fait-il doublon ? Améliore-t-il un outil existant ?',noteLabel:'Décris l\'outil (but, ce qu\'il mesure ou fait), sans nom',needDossier:false,needNote:true,pickLabel:'Ouvrir cet outil',noneLabel:'Aucun doublon, je continue',consent:function(){return true},
      sys:"Tu compares un nouvel outil décrit par un psychologue-préparateur mental aux outils déjà présents dans son appli. Tu choisis UNIQUEMENT parmi les candidats fournis, par leur identifiant exact. Pour chaque option, 'pourquoi' commence par l'un de ces verdicts : « Doublon probable », « Complémentaire » ou « Améliore l'outil » (si ajouter des items ou des dimensions à l'outil existant suffirait), puis donne au plus trois raisons courtes. Réponds par un objet JSON strict et rien d'autre : {\"options\":[{\"id\":\"...\",\"pourquoi\":\"...\",\"a_verifier\":[\"...\"],\"confiance\":\"haute|moyenne|basse\"}],\"avertissements\":[\"...\"]}. Au plus 3 options. Aucun diagnostic. Français, phrases courtes, sans emoji.",
      build:function(note){
        var R={cands:[],drop:[],ban:[]};if(!note.trim())return R;
        var res=window.rechSearch?window.rechSearch(note):[],L=[];
        res.slice(0,6).forEach(function(r){var t=T(r.it);t._sc=r.sc;t._hit=r.hit;
          var verdict=r.sc>=14?'Doublon probable':(r.sc>=7?'Recouvrement possible : voir si ajouter des items ou des dimensions à cet outil suffit':'Complémentaire probable');
          t.regles=[verdict+' (mots communs : '+r.hit.slice(0,5).join(', ')+').'];L.push(t)});
        if(!L.length)R.ban.push({tone:'info',text:'Aucun outil existant ne ressemble à cette description : probablement complémentaire.'});
        R.cands=L.slice(0,3);return R},
      packet:function(id,note,cands){return {ecran:id,description:pseudo(note||''),candidats:cands.map(function(c){return {id:c.id,type:KIND_LABEL[c.k],titre:c.titre,theme:c.theme,but:c.but,regles:c.regles}})}}}
  };
  var KIND_LABEL={p:'Protocole',t:'Test',k:'Carnet',c:'Parcours',w:'Attente',b:'Problématique',f:'Format',g:'Envoi collectif'};

  /* ---------- Paquet de contexte (envoyé seulement avec accord IA, sans aucun nom) ---------- */
  function packet(sc,id,note,cands){
    if(sc.packet)return sc.packet(id,note,cands);
    var tests=[];
    try{Object.keys(store.__tests||{}).forEach(function(tid){var se=lastSession(tid);if(!se)return;var gm=null;try{var a=tmScoreOf(tid,se);gm=a.globalMean==null?null:Math.round(a.globalMean*10)/10}catch(e){}
      tests.push({id:tid,date:sessDate(se),score_global:gm,alertes:alertOf(tid).length})})}catch(e){}
    var hist=[];protoInsts().forEach(function(i){hist.push({type:'protocole',id:i.proto,statut:i.statut==='fini'?'termine':'en cours',phase:i.phase||0,seances:(i.seances||[]).length,derniere:lastProtoDate(i)})});
    return {ecran:id,personne:{id:pid(),public:publicOf(),contexte:(function(){var s=sport();return s==='cabinet'?'cabinet':(s==='coach'?'coach':'sport')})()},
      probleme:pseudo(note||''),tests:tests,historique:hist,envois_en_attente:pendingEnvois().map(function(e){return e.t||e.k}),
      synthese:store.__consynth?pseudo(String(store.__consynth).slice(0,1200)):'',
      candidats:cands.map(function(c){return {id:c.id,type:KIND_LABEL[c.k],titre:c.titre,theme:c.theme,but:c.but,duree:c.duree,regles:c.regles}})};
  }
  var SYS="Tu assistes un psychologue-préparateur mental dans le choix du prochain outil pour une personne. Tu choisis UNIQUEMENT parmi les candidats fournis, par leur identifiant exact. "+
    "Tu renvoies au plus 3 options classées, sous forme d'un objet JSON strict et rien d'autre : {\"options\":[{\"id\":\"...\",\"pourquoi\":\"deux phrases au plus\",\"a_verifier\":[\"...\"],\"confiance\":\"haute|moyenne|basse\"}],\"avertissements\":[\"...\"]}. "+
    "Aucun diagnostic, aucun langage de certitude : ce sont des hypothèses de travail, la décision revient au praticien. Cite chaque donnée utilisée avec son sujet (par exemple « test d'épuisement, score global 6,2 »). "+
    "Signale un doublon possible avec un test déjà passé. Respecte les règles indiquées pour chaque candidat. Écris en français, en phrases courtes, sans emoji.";
  function aiPromptText(pk){return 'Contexte (JSON) :\n'+JSON.stringify(pk)}

  /* ---------- Journal des choix (1.7) ---------- */
  function journal(entry){
    try{if(!hasDossier()||SCREENS[S.id].needDossier===false){var jl=[];try{jl=JSON.parse(localStorage.getItem('adnwin_cons_j')||'[]')||[]}catch(e){}entry.id='cs'+Date.now().toString(36);entry.at=nowIso();jl.push(entry);localStorage.setItem('adnwin_cons_j',JSON.stringify(jl.slice(-200)));return}var a=(store.__conseil=store.__conseil||[]);
      entry.id='cs'+Date.now().toString(36)+Math.random().toString(36).slice(2,4);entry.at=nowIso();entry.upd=entry.at;a.push(entry);saveStore()}catch(e){}
  }

  /* ---------- Panneau ---------- */
  var ov=null,S=null;
  /* accord IA : exigé pour tout envoi hors de l'appli, y compris la copie vers Claude */
  function consentOk(){
    var sc=S&&SCREENS[S.id];
    if(sc&&sc.consent){if(!sc.consent())return {ok:false,why:'Règles seules : '+(sc.noConsentWhy||'accord IA manquant')}}
    else if(hasDossier()&&!(document.getElementById('ia-consent')&&document.getElementById('ia-consent').checked))return {ok:false,why:'Règles seules : l\'accord IA de la personne n\'est pas coché dans son dossier.'};
    return {ok:true};
  }
  function aiAvailable(){
    if(typeof iaHas!=='function'||typeof redacProvider!=='function')return {ok:false,why:'Règles seules : aucune clé IA enregistrée.'};
    var pr;try{pr=redacProvider()}catch(e){pr=null}
    if(!pr||!iaHas(pr))return {ok:false,why:'Règles seules : aucune clé IA enregistrée dans Réglages.'};
    var cs=consentOk();if(!cs.ok)return cs;
    var c=cfg();if(usage().n>=+c.plafondMois)return {ok:false,why:'Règles seules : plafond mensuel de '+c.plafondMois+' appels atteint (réglable ci-dessous).'};
    return {ok:true,pr:pr};
  }
  function ruleWhy(c,note){
    var w=[];if(c._hit&&c._hit.length)w.push('Correspond à : '+c._hit.slice(0,4).join(', ')+'.');
    c.regles.forEach(function(r){w.push(r)});
    if(!w.length)w.push('Disponible dans le catalogue.');
    return w.join(' ');
  }
  function optionHtml(c,i){
    var conf=c.confiance?' <span class="tm-mut">Confiance '+esc(c.confiance)+'</span>':'';
    var ver=(c.verifier&&c.verifier.length)?'<div class="tm-mut" style="margin-top:4px"><b>À vérifier :</b> '+c.verifier.map(esc).join(' ; ')+'</div>':'';
    var sc0=S&&SCREENS[S.id],act=c.k==='w'?'<button type="button" class="sec" data-cs-pick="'+i+'">D\'accord, j\'attends le retour</button>':'<button type="button" class="act" data-cs-pick="'+i+'">'+esc((sc0&&sc0.pickLabel)||'Je choisis celle-ci')+'</button>';
    return '<li class="box" style="list-style:none;padding:10px 12px;margin:0 0 8px"><b>'+esc(c.titre)+'</b> <span class="tm-mut">'+esc(KIND_LABEL[c.k]||'')+(c.duree?' · '+esc(c.duree):'')+'</span>'+conf+
      '<div style="margin-top:4px"><b>Pourquoi :</b> '+esc(c.pourquoi||'')+'</div>'+ver+'<div style="margin-top:8px">'+act+'</div></li>';
  }
  function paramsHtml(){
    var c=cfg();
    function f(k,l){return '<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="number" min="0" data-cs-p="'+k+'" value="'+esc(c[k])+'" style="width:84px;min-height:36px"> '+esc(l)+'</label>'}
    return '<details style="margin-top:14px"><summary><b>Réglages du Conseiller</b></summary>'+f('ecartMin','Écart minimal entre deux séances (jours)')+f('ecartCourt','Écart pour tabac, insomnie, phobie, trauma, panique (jours)')+f('doublonMois','Un test déjà passé depuis moins de (mois) est écarté')+f('silenceJours','Alerte « sans réponse » après (jours)')+f('plafondMois','Plafond d\'appels IA par mois (utilisés ce mois : '+usage().n+')')+
      '<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" data-cs-p="apercu"'+(c.apercu?' checked':'')+'> Afficher ce qui sera envoyé avant chaque appel IA</label>'+
      '<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" data-cs-p="seulementValidees"'+(c.seulementValidees?' checked':'')+'> Ne proposer que les fiches du catalogue validées</label>'+
      '<p style="margin:6px 0"><button type="button" class="sec" id="cs-fiches">Fiches du catalogue ('+fStats()+')</button></p>'+
      '<p class="tm-mut" style="margin:6px 0 0">Les règles sont appliquées par l\'appli, jamais par l\'IA.</p></details>';
  }
  function bodyHtml(){
    var sc=SCREENS[S.id],h='';
    var ai=aiAvailable();
    h+='<p class="tm-mut" style="margin:0 0 8px" role="status"><b>'+(S.mode==='ia'?'Règles + IA':(S.mode==='claude'?'Règles + Claude (réponse collée)':'Règles seules'))+'</b>'+(ai.ok?'':' · '+esc(ai.why))+'</p>';
    S.R.ban.forEach(function(b){h+='<p class="box '+(b.tone==='warn'?'warn':'')+'" role="status" style="margin:0 0 8px">'+esc(b.text)+'</p>'});
    if(S.msg)h+='<p class="box warn" role="status">'+esc(S.msg)+'</p>';
    h+='<label for="cs-note" class="tm-mut">'+esc(sc.noteLabel)+'</label><input type="text" id="cs-note" maxlength="240" autocomplete="off" style="width:100%;box-sizing:border-box;min-height:46px;padding:0 12px;font:inherit" value="'+esc(S.note)+'">';
    h+='<p style="margin:10px 0"><button type="button" class="sec" id="cs-go" style="min-height:44px;padding:0 14px">Mettre à jour les options</button> <button type="button" class="act ia-only" id="cs-ai" style="min-height:44px;padding:0 14px"'+(ai.ok&&!S.busy?'':' disabled')+'>'+(S.busy?'L\'IA réfléchit…':'Classer avec l\'IA')+'</button> <button type="button" class="sec" id="cs-copy" style="min-height:44px;padding:0 14px">Copier pour Claude</button></p>';
    if(S.copyText)h+='<div class="box" style="margin:0 0 10px"><textarea id="cs-copied" readonly rows="4" style="width:100%;box-sizing:border-box;font-size:12px">'+esc(S.copyText)+'</textarea><label class="tm-mut" for="cs-paste">Réponse de Claude (colle-la ici)</label><textarea id="cs-paste" rows="4" style="width:100%;box-sizing:border-box;font-size:12px"></textarea><button type="button" class="act" id="cs-use">Utiliser cette réponse</button></div>';
    if(S.preview)h+='<div class="box" style="margin:0 0 10px"><b>Ce qui sera envoyé à l\'IA</b> (sans nom) :<pre style="white-space:pre-wrap;font-size:12px;max-height:200px;overflow:auto">'+esc(S.preview)+'</pre><button type="button" class="act" id="cs-ai-ok">Envoyer</button> <button type="button" class="sec" id="cs-ai-no">Annuler</button></div>';
    var view=S.view||[];
    if(sc.needNote&&!S.note.trim()&&!view.length)h+='<p class="tm-mut">Remplis le champ ci-dessus, puis « Mettre à jour les options ».</p>';
    else if(!view.length&&!S.R.wait)h+='<p class="tm-mut">Aucune option compatible avec les règles.</p>';
    else h+='<ol style="padding:0;margin:0">'+view.map(optionHtml).join('')+'</ol>';
    (S.avert||[]).forEach(function(a){h+='<p class="tm-mut">Avertissement : '+esc(a)+'</p>'});
    h+='<p style="margin:10px 0"><button type="button" class="sec" id="cs-none">'+esc((SCREENS[S.id].noneLabel)||'Aucune de ces options')+'</button></p>';
    if(S.R.drop&&S.R.drop.length)h+='<details><summary class="tm-mut">Écartés par les règles ('+S.R.drop.length+')</summary><ul>'+S.R.drop.map(function(d){return '<li>'+esc(d.titre)+' : '+esc(d.ecarte)+'</li>'}).join('')+'</ul></details>';
    h+=paramsHtml();
    return h;
  }
  function render(){
    if(!ov)return;var sc=SCREENS[S.id];
    ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)"><h2 style="margin:0;font-size:18px;flex:1">Conseiller : '+esc(sc.titre)+'</h2><button type="button" class="sec" id="cs-x" style="min-height:44px;padding:0 14px">Fermer</button></div>'+
      '<div style="flex:1;overflow:auto;padding:12px 14px 40px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box"><p style="margin:0 0 8px"><b>'+esc(sc.q)+'</b></p><div id="cs-body">'+bodyHtml()+'</div>'+
      '<p class="tm-mut" style="margin-top:14px">Suggestion. La décision est la vôtre.</p></div>';
    $x('cs-x').onclick=close;bind();
  }
  function refreshView(){
    var sc=SCREENS[S.id];S.R=sc.build(S.note);
    var L=S.R.cands.slice();
    if(S.R.wait)L=[{k:'w',id:'attente',titre:'Attendre le retour',theme:'',but:'',duree:'',regles:[],pourquoi:S.R.waitWhy||'Un envoi est déjà en attente de retour (règle : un seul à la fois).',verifier:[]}];
    var n=sc.ordre?3:3;L=L.slice(0,n);
    L.forEach(function(c){c.pourquoi=c.pourquoi||ruleWhy(c,S.note);if(!c.confiance)c.confiance=c._first||c._cours||c._phase?'haute':'moyenne'});
    S.view=L;S.mode='regles';S.avert=[];
  }
  function bind(){
    var q=$x('cs-note');
    function upd(){S.note=q?q.value:'';S.msg='';S.preview='';S.copyText='';refreshView();render()}
    if($x('cs-go'))$x('cs-go').onclick=upd;
    if(q)q.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();upd()}};
    if($x('cs-fiches'))$x('cs-fiches').onclick=function(){window.conseillerFiches()};
    if($x('cs-none'))$x('cs-none').onclick=function(){record(null);close()};
    if($x('cs-copy'))$x('cs-copy').onclick=function(){S.note=q?q.value:S.note;copyForClaude()};
    if($x('cs-use'))$x('cs-use').onclick=function(){var t=$x('cs-paste').value;if(!t.trim())return;refreshView();applyOut(t,S.R.cands.slice(0,10),'claude')};
    if($x('cs-copied'))$x('cs-copied').onfocus=function(){this.select()};
    if($x('cs-ai'))$x('cs-ai').onclick=function(){S.note=q?q.value:S.note;askAi(false)};
    if($x('cs-ai-ok'))$x('cs-ai-ok').onclick=function(){askAi(true)};
    if($x('cs-ai-no'))$x('cs-ai-no').onclick=function(){S.preview='';render()};
    Array.prototype.forEach.call(ov.querySelectorAll('[data-cs-pick]'),function(b){b.onclick=function(){pick(+b.dataset.csPick)}});
    Array.prototype.forEach.call(ov.querySelectorAll('[data-cs-p]'),function(i){i.onchange=function(){var c={};try{c=JSON.parse(localStorage.getItem(PK)||'{}')||{}}catch(e){}var k=i.dataset.csP;c[k]=i.type==='checkbox'?i.checked:Math.max(0,+i.value||0);cfgSave(c);refreshView();render()}});
  }
  /* Validation d'une réponse (API ou collée depuis Claude) : chaque identifiant doit exister parmi les candidats, sinon la réponse est rejetée (règles seules). */
  function applyOut(out,cands,src){
    var m=String(out||'').match(/\{[\s\S]*\}/),j=null;try{j=JSON.parse(m?m[0]:'')}catch(e){}
    var byId={};cands.forEach(function(c){byId[c.id]=c});
    var opts=(j&&Array.isArray(j.options)?j.options:[]);
    if(!opts.length||opts.some(function(o){return !o||!byId[o.id]})){S.msg='Réponse rejetée (identifiant hors catalogue ou illisible) : règles seules.';refreshView();render();return false}
    var seen={},L=[];opts.slice(0,3).forEach(function(o){if(seen[o.id])return;seen[o.id]=1;var c=Object.assign({},byId[o.id]);c.pourquoi=String(o.pourquoi||'').slice(0,400)||ruleWhy(c,S.note);c.verifier=Array.isArray(o.a_verifier)?o.a_verifier.slice(0,4).map(String):[];c.confiance=/^(haute|moyenne|basse)$/.test(o.confiance)?o.confiance:'moyenne';L.push(c)});
    S.view=L;S.mode=src;S.avert=Array.isArray(j.avertissements)?j.avertissements.slice(0,3).map(String):[];S.msg='';S.copyText='';render();return true;
  }
  /* Copier pour Claude : le même texte que l'appel IA, à coller dans ton abonnement (aucune clé, aucun appel payant) ; la réponse collée est validée comme celle de l'API. */
  function copyForClaude(){
    var cs=consentOk();if(!cs.ok){S.msg=cs.why;render();return}
    var sc=SCREENS[S.id];if(sc.needNote&&!S.note.trim()){S.msg='Écris d\'abord le champ ci-dessus.';render();return}
    refreshView();var cands=S.R.cands.slice(0,10);if(!cands.length){S.msg='Aucune option à classer.';render();return}
    var txt=(sc.sys||SYS)+'\n\n'+aiPromptText(packet(sc,S.id,S.note,cands))+'\n\nRéponds uniquement par l\'objet JSON demandé, sans texte autour.';
    S.copyText=txt;S.msg='';
    var done=function(ok){S.msg=ok?'Texte copié. Colle-le dans Claude, puis colle sa réponse ci-dessous.':'Copie automatique impossible : sélectionne le texte ci-dessous et copie-le.';render()};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){done(true)},function(){done(false)});else done(false);
  }
  function askAi(confirmed){
    var ai=aiAvailable();if(!ai.ok||S.busy)return;
    var sc=SCREENS[S.id];if(sc.needNote&&!S.note.trim()){S.msg='Écris d\'abord la problématique.';render();return}
    refreshView();var cands=S.R.cands.slice(0,10);if(!cands.length){render();return}
    var pk=packet(sc,S.id,S.note,cands),txt=aiPromptText(pk);
    if(cfg().apercu&&!confirmed){S.preview=JSON.stringify(pk,null,1);render();return}
    S.preview='';S.busy=true;S.msg='';render();usageAdd();
    var timeout=new Promise(function(_,ko){setTimeout(function(){ko(new Error('délai de 15 secondes dépassé'))},15000)});
    Promise.race([iaGen(ai.pr,sc.sys||SYS,txt),timeout]).then(function(out){
      S.busy=false;if(!ov)return;
      applyOut(out,cands,'ia');
    }).catch(function(e){S.busy=false;S.msg='L\'IA n\'a pas répondu ('+(e&&e.message?e.message:'erreur')+') : règles seules.';if(ov){refreshView();render()}});
  }
  function record(c){
    var sc=SCREENS[S.id];
    journal({ecran:S.id,q:sc.q,prop:(S.view||[]).map(function(x){return x.id}),choix:c?c.id:'aucune',mode:S.mode==='ia'?'regles+ia':(S.mode==='claude'?'regles+claude':'regles'),note:S.note?pseudo(S.note).slice(0,240):''});
  }
  function pick(i){
    var c=(S.view||[])[i];if(!c)return;record(c);var S0=S;close();
    if(c.k==='w')return;
    if(c.k==='b'){toast('Problématique choisie : « '+c.titre+' ». Envoie-la au coach et dépose sa fiche dans ses documents ; le choix est noté dans le journal.');return}
    if(c.k==='f'){var w=$x('cp-w');if(w)w.value=c.id==='w6'?'6':'4';var d=$x('cp-date');if(d)d.focus();return}
    if(c.k==='g'){var tg={carte:'[data-gr="cwon"]',compet:'#gr-date',msg:'#gr-msg'}[c.id];var el=tg&&document.querySelector(tg);if(el){el.scrollIntoView({block:'center'});if(el.focus)el.focus()}return}
    if(S0&&S0.id==='groupe'&&c.k==='t'){var sel=$x('gr-test');if(sel){sel.value=c.id;sel.scrollIntoView({block:'center'});sel.focus()}return}
    if(S0&&S0.id==='doublon'){if(c.k==='t')location.hash='#/tests';else if(c.k==='p'&&window.protoOpen)window.protoOpen();else if(c.k==='k'&&window.carnetsOpen)window.carnetsOpen();return}
    if(c.k==='p'){if(window.protoStart)window.protoStart(c.id);else if(window.protoOpen)window.protoOpen()}
    else if(c.k==='t'){if(window.envoiTest&&!TM.tests[c.id].noSend)window.envoiTest(c.id);else location.hash='#/t/'+c.id}
    else if(c.k==='k'){if(window.envoiCarnet)window.envoiCarnet(c.id)}
  }
  function toast(t){var el=document.createElement('div');el.setAttribute('role','status');el.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:10002;background:var(--surface,#fff);color:var(--text,#12202e);border:1px solid var(--line,#ccc);border-radius:12px;padding:12px 14px;box-shadow:0 4px 18px rgba(0,0,0,.25)';el.textContent=t;document.body.appendChild(el);setTimeout(function(){el.remove()},7000)}
  function close(){if(ov){ov.remove();ov=null}S=null;document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape')close()}
  window.conseillerOpen=function(id,opt){
    if(ov||!SCREENS[id])return;var sc=SCREENS[id];
    if(sc.needDossier&&!hasDossier()){alert('Ouvre d\'abord le dossier de la personne.');return}
    S={id:id,note:(opt&&opt.note)||'',msg:'',busy:false,preview:'',view:[],R:{ban:[],cands:[],drop:[]},mode:'regles',avert:[]};
    ov=document.createElement('div');ov.id='cons';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Conseiller');
    ov.style.cssText='position:fixed;inset:0;z-index:10001;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
    document.body.appendChild(ov);document.addEventListener('keydown',onKey);
    refreshView();render();var q=$x('cs-note');if(q)q.focus();
  };
  
  /* ---------- Écran « Fiches du catalogue » ---------- */
  function allFicheKeys(){
    var L=[];(window.protoCatalog?window.protoCatalog():[]).forEach(function(x){L.push(['p',x.id])});
    TM.order.forEach(function(id){if(TM.tests[id])L.push(['t',id])});
    (window.carnetsCatalog?window.carnetsCatalog():[]).forEach(function(x){L.push(['k',x.id])});
    return L;
  }
  function fStats(){var K=allFicheKeys(),o=fOv(),n=0;K.forEach(function(k){if((o[k[0]+':'+k[1]]||{}).v)n++});return n+' validées sur '+K.length}
  var fov=null,FS={q:'',t:'',todo:false};
  var FT={p:'Protocole',t:'Test',k:'Carnet'};
  function fRow(k,id){
    var f=ficheOf(k,id),key=k+':'+id;
    return '<details class="box" style="margin:0 0 6px;padding:8px 10px"><summary><b>'+esc(f.titre)+'</b> <span class="tm-mut">'+FT[k]+' · '+(f.valide?'validée':'à valider')+(f.modif?' · modifiée':'')+'</span></summary>'+
      '<div data-fk="'+esc(key)+'" style="margin-top:8px">'+
      '<label class="tm-mut">Indications (quand le proposer)</label><textarea data-ff="ind" rows="3" style="width:100%;box-sizing:border-box;font:inherit">'+esc(f.ind)+'</textarea>'+
      '<label class="tm-mut">Contre-indications et vigilances (une par ligne)</label><textarea data-ff="ci" rows="4" style="width:100%;box-sizing:border-box;font:inherit">'+esc(f.ci.join('\n'))+'</textarea>'+
      '<label class="tm-mut">Prérequis : identifiants de tests à avoir passés (un par ligne)</label><textarea data-ff="pre" rows="2" style="width:100%;box-sizing:border-box;font:inherit">'+esc(f.pre.join('\n'))+'</textarea>'+
      '<label class="tm-mut">Suites possibles (une par ligne)</label><textarea data-ff="suites" rows="2" style="width:100%;box-sizing:border-box;font:inherit">'+esc(f.suites.join('\n'))+'</textarea>'+
      (f.duree?'<p class="tm-mut" style="margin:6px 0">Durée : '+esc(f.duree)+'</p>':'')+(f.dims.length?'<p class="tm-mut" style="margin:6px 0">Dimensions mesurées : '+esc(f.dims.join(', '))+'</p>':'')+
      '<label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" data-ff="v"'+(f.valide?' checked':'')+'> Fiche validée par moi</label>'+
      '<button type="button" class="act" data-fsave="'+esc(key)+'">Enregistrer</button> <button type="button" class="sec" data-freset="'+esc(key)+'">Revenir au texte de l\'appli</button></div></details>';
  }
  function fRender(openKey){
    if(!fov)return;var K=allFicheKeys(),q=norm(FS.q);
    var rows=K.filter(function(k){var f=ficheOf(k[0],k[1]);if(FS.t&&k[0]!==FS.t)return false;if(FS.todo&&f.valide)return false;return !q||norm(f.titre+' '+k[1]).indexOf(q)>-1});
    fov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)"><h2 style="margin:0;font-size:18px;flex:1">Fiches du catalogue</h2><button type="button" class="sec" id="fi-x" style="min-height:44px;padding:0 14px">Fermer</button></div>'+
      '<div style="flex:1;overflow:auto;padding:12px 14px 40px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box"><p class="tm-mut" style="margin:0 0 8px">Préremplies d\'après le contenu de l\'appli. Corrige, complète, puis coche « validée » : c\'est toi qui portes la responsabilité clinique. '+esc(fStats())+'.</p>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px"><input type="search" id="fi-q" placeholder="Chercher" value="'+esc(FS.q)+'" style="flex:1;min-width:140px;min-height:44px;padding:0 10px;font:inherit"><select id="fi-t" style="min-height:44px"><option value="">Tout</option><option value="p"'+(FS.t==='p'?' selected':'')+'>Protocoles</option><option value="t"'+(FS.t==='t'?' selected':'')+'>Tests</option><option value="k"'+(FS.t==='k'?' selected':'')+'>Carnets</option></select>'+
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="fi-todo"'+(FS.todo?' checked':'')+'> À valider</label></div>'+
      '<div id="fi-list">'+rows.slice(0,60).map(function(k){return fRow(k[0],k[1])}).join('')+'</div>'+(rows.length>60?'<p class="tm-mut">'+(rows.length-60)+' autres : affine la recherche.</p>':'')+(rows.length?'':'<p class="tm-mut">Aucune fiche.</p>')+'</div>';
    $x('fi-x').onclick=fClose;
    var q2=$x('fi-q');q2.onchange=function(){FS.q=q2.value;fRender()};$x('fi-t').onchange=function(){FS.t=this.value;fRender()};$x('fi-todo').onchange=function(){FS.todo=this.checked;fRender()};
    Array.prototype.forEach.call(fov.querySelectorAll('[data-fsave]'),function(b){b.onclick=function(){
      var key=b.dataset.fsave,k=key.split(':')[0],id=key.slice(key.indexOf(':')+1),box=b.closest('[data-fk]'),g=function(n){var e=box.querySelector('[data-ff="'+n+'"]');return e?e.value:''};
      var cur={ind:g('ind').trim(),ci:g('ci').trim(),pre:g('pre').trim(),suites:g('suites').trim(),v:box.querySelector('[data-ff="v"]').checked?1:0};
      /* ne garde en surcharge que ce qui diffère du texte de l'appli */
      fSet(key,null);var d0=ficheOf(k,id),o2={v:cur.v,at:nowIso()};
      if(cur.ind!==d0.ind)o2.ind=cur.ind;if(cur.ci!==d0.ci.join('\n'))o2.ci=cur.ci;if(cur.pre!==d0.pre.join('\n'))o2.pre=cur.pre;if(cur.suites!==d0.suites.join('\n'))o2.suites=cur.suites;
      fSet(key,o2);fRender(key)}});
    Array.prototype.forEach.call(fov.querySelectorAll('[data-freset]'),function(b){b.onclick=function(){fSet(b.dataset.freset,null);fRender(b.dataset.freset)}});
    if(openKey){var again=fov.querySelector('[data-fk="'+openKey+'"]');if(again&&again.parentNode){again.parentNode.open=true;again.scrollIntoView({block:'center'})}}
  }
  function fClose(){if(fov){fov.remove();fov=null}document.removeEventListener('keydown',fKey);if(ov)render()}
  function fKey(e){if(e.key==='Escape')fClose()}
  window.conseillerFiches=function(){
    if(fov)return;fov=document.createElement('div');fov.id='cons-fiches';fov.setAttribute('role','dialog');fov.setAttribute('aria-label','Fiches du catalogue');
    fov.style.cssText='position:fixed;inset:0;z-index:10003;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
    document.body.appendChild(fov);document.addEventListener('keydown',fKey);fRender();
  };

  /* ---------- Mes habitudes : miroir du journal des choix (aucune IA, rien d'envoyé) ---------- */
  function habitudes(){
    var L=[];
    try{var P=(DB.peek()||{}).players||{};Object.keys(P).forEach(function(k){var d=(P[k]&&P[k].data)||{};(d.__conseil||[]).forEach(function(e){L.push(e)})})}catch(e){}
    try{(JSON.parse(localStorage.getItem('adnwin_cons_j')||'[]')||[]).forEach(function(e){L.push(e)})}catch(e){}
    var by={},modes={},choix={},prem=0,aucune=0,avecProp=0;
    L.forEach(function(e){
      by[e.ecran]=(by[e.ecran]||0)+1;modes[e.mode]=(modes[e.mode]||0)+1;
      if(e.choix==='aucune')aucune++;else{choix[e.choix]=(choix[e.choix]||0)+1;if(e.prop&&e.prop.length){avecProp++;if(e.prop[0]===e.choix)prem++}}
    });
    var top=Object.keys(choix).sort(function(a,b){return choix[b]-choix[a]}).slice(0,5);
    return {n:L.length,by:by,modes:modes,choix:choix,top:top,prem:prem,aucune:aucune,avecProp:avecProp};
  }
  var hov=null;
  function hClose(){if(hov){hov.remove();hov=null}document.removeEventListener('keydown',hKey)}
  function hKey(e){if(e.key==='Escape')hClose()}
  function hRender(){
    var h=habitudes(),u=usage(),nm=function(id){try{var t=window.TM&&TM.tests&&TM.tests[id];return t?(TM.resolve?TM.resolve(t.title):t.title):id}catch(e){return id}};
    var pc=function(a,b){return b?Math.round(100*a/b)+' %':'-'};
    var b='<div style="padding:12px 16px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line,#d5dde6)"><b style="flex:1">Mes habitudes avec le Conseiller</b><button type="button" class="sec" id="hb-x" style="min-height:44px">Fermer</button></div><div style="padding:16px;overflow:auto;flex:1;max-width:720px">';
    if(!h.n){b+='<p>Aucun choix enregistré pour l\'instant. Le journal se remplit quand tu choisis une option dans le Conseiller.</p>'}
    else{
      b+='<p>'+h.n+' choix enregistrés. Tu as suivi la première proposition '+pc(h.prem,h.avecProp)+' du temps ('+h.prem+' sur '+h.avecProp+') et tu as écarté toutes les options '+pc(h.aucune,h.n)+' du temps.</p>';
      b+='<h3>Par écran</h3><p>'+Object.keys(h.by).map(function(k){var sc=SCREENS[k];return esc(sc?sc.titre:k)+' : '+h.by[k]}).join(' · ')+'</p>';
      b+='<h3>Mode</h3><p>'+Object.keys(h.modes).map(function(k){return esc({'regles':'Règles seules','regles+ia':'Règles + IA','regles+claude':'Règles + Claude'}[k]||k)+' : '+h.modes[k]}).join(' · ')+'</p>';
      if(h.top.length)b+='<h3>Les plus choisis</h3><p>'+h.top.map(function(k){return esc(nm(k))+' ('+h.choix[k]+')'}).join(' · ')+'</p>';
      b+='<p class="tm-mut">Lecture indicative : si tu suis presque toujours la première proposition, les règles te conviennent ; si tu écartes souvent tout, vérifie les fiches et les seuils. Rien de ceci n\'est envoyé.</p>';
    }
    b+='<p class="tm-mut">Appels IA ce mois-ci : '+(u&&u.n||0)+'.</p></div>';
    hov.innerHTML=b;hov.querySelector('#hb-x').onclick=hClose;
  }
  window.conseillerHabitudes=function(){
    if(hov)return;hov=document.createElement('div');hov.id='cons-habitudes';hov.setAttribute('role','dialog');hov.setAttribute('aria-label','Mes habitudes');
    hov.style.cssText='position:fixed;inset:0;z-index:10003;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
    document.body.appendChild(hov);document.addEventListener('keydown',hKey);hRender();
  };
  window.conseillerHabitudesData=habitudes;
  window.ficheOf=ficheOf;
  window.conseillerScreens=function(){return Object.keys(SCREENS)};
  window.conseillerTest={journal:function(){return store.__conseil||[]},testCandidates:testCandidates,SCREENS:SCREENS,packet:packet,cfg:cfg};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-conseil]');if(b){e.preventDefault();if(b.dataset.conseil==='fiches')window.conseillerFiches();else if(b.dataset.conseil==='habitudes')window.conseillerHabitudes();else window.conseillerOpen(b.dataset.conseil)}});
})();
