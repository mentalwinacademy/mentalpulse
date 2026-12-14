  /* ---------- Page des coachs accompagnés : écrans (liste des tests, passation, synthèse) ----------
     Servie seulement à un accès actif (functions/api/sup/[op].js, op `app`). Réutilise le moteur et les écrans de l'appli (tests.js) :
     même cotation, mêmes lectures, mêmes guides. Niveau « fiche » : fiches vierges seulement (le paquet ne contient ni guides ni exercices).
     Niveau « complet » : saisie des réponses d'un athlète, synthèse, kit complet. Les passations restent dans localStorage de l'appareil
     (`adnwin_sup_store`), sans nom (un repère), avec retour chiffré selon l’offre. window.__SUP = {nom, niveau, exp, tests}. */
  var SUPI=window.__SUP||{niveau:'fiche',nom:''},SUPFULL=SUPI.niveau==='complet',SUPAPP=null,supQ='',supBox=null;
  function supKey(k){return k+(SUPI.scope?':'+SUPI.scope:'')}
  var SUPCS=SUPI.offre==='coachsport';
  /* Offre « athlète suivi » (adulte, usage personnel) : la personne fait ses propres tests ; TM_SELF remplace les alertes du praticien par un message adressé à elle ; TM_ALLOW limite les parcours aux tests ouverts. */
  var SUPAT=SUPI.offre==='athlete',SUPPG=SUPCS||SUPAT;
  /* 5.12.142 : espace parent (offre athlète, par) : questionnaires « parent », carnet d'observation et documents de Darius ; pas de mois, pas de pouls de la semaine. */
  var SUPPAR=SUPAT&&SUPI.par===true;
  if(SUPCS)window.TM_SELF=true;
  if(SUPAT){window.TM_SELF=true;window.TM_MINOR=SUPI.mineur===true;window.TM_ADULT=SUPI.mineur!==true;window.TM_ALLOW=function(id){return !Array.isArray(SUPI.tests)||SUPI.tests.indexOf(id)>-1}}
  /* 5.12.197 : un coach peut aussi accompagner des personnes dans leur vie quotidienne : choix « Vie quotidienne » (= sport `cabinet`, formulations hors sport) ; pas pour les groupes d'équipe */
  if(SUPI.offre==='super'||SUPI.offre==='coachsport')SPORTS.cabinet.label='Vie quotidienne';
  var SUPSPG=Object.keys(SPORTS).filter(function(k){return k!=='cabinet'&&k!=='coach'}),SUPSP=SUPI.offre==='super'?SUPSPG.concat(['cabinet']):SUPSPG,SUPSPQ=SUPSPG.concat(['cabinet']);
  function supSport(){return SUPCS?'coach':(store['f-sport']||'')}
  var SUPAT_THEMES=null;
  function supSetSport(s){store['f-sport']=s;var e=document.getElementById('f-sport');if(e)e.value=s;saveStore()}
  /* 5.12.198 : décision de Darius, un test réservé exclusivement au cabinet (clinique ou non) n'est jamais accessible à un coach, ni dans les listes, ni par envoi, ni par adresse directe */
  function supCabOnly(tid){var t=TM.tests[tid],o=t&&t.only;return !!(o&&o.indexOf('cabinet')>-1&&o.indexOf('coach')<0)}
  function supAllowed(tid){if(SUPI.offre==='super'&&tid&&supCabOnly(tid))return false;return window.ADNCoach?window.ADNCoach.allowed(SUPI,tid):(!Array.isArray(SUPI.tests)||SUPI.tests.indexOf(tid)>-1)}
  function supTests(){
    var s=supSport();if(!s)return [];
    return TM.order.filter(function(tid){var t=TM.tests[tid],o=t.only,n=t.not;return supAllowed(tid)&&!(SUPCS&&GRP_T.indexOf(tid)>-1)&&!(tid==='poulsgroupe'&&!SUPCS)&&(!o||o.indexOf(s)>-1)&&!(o&&s==='cabinet'&&!SUPAT)&&!(n&&n.indexOf(s)>-1)}); /* 5.12.197 : les tests propres au cabinet restent fermés aux coachs */
  }
  var SUP_IA_HEAD=["Tu aides un coach à préparer un entretien avec la personne qu'il accompagne (l'athlète). Il te transmet les résultats d'un questionnaire de repérage propre à l'application ADN Win, et veut seulement comparer ta lecture avec la sienne.",
    "Règles impératives :",
    "- Réponds en français, de façon concise et structurée, sans émoji.",
    "- Tu peux te tromper : présente tout comme des hypothèses à vérifier avec l'athlète, jamais comme des constats. Aucun diagnostic, aucune étiquette psychologique, aucun avis médical.",
    "- Appuie-toi uniquement sur les données fournies, cite les réponses quand tu les interprètes, n'invente ni donnée ni source.",
    "- Signale les écarts entre ce qui est écrit et la note donnée.",
    "- Désigne la personne par « l'athlète ». Si une réponse évoque une détresse, une douleur ou un danger, signale-le en premier et recommande au coach d'orienter vers un professionnel de santé.",
    "- Le coach décide de tout : tu proposes des pistes de lecture et de questions, pas des conclusions ni des plans à appliquer tels quels.",
    "Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Cohérence entre notes et réponses écrites ; ## Points d'appui ; ## Axes à explorer (hypothèses) ; ## Questions à poser à l'athlète ; ## Points à comparer avec ma propre lecture."].join('\n');
  var SUP_IA_TAIL="Rappel : cette analyse est un point de comparaison. Elle peut contenir des erreurs ; la lecture et la responsabilité du coach priment.";
  function supCopy(t){
    return new Promise(function(res){
      function fb(){try{var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var ok=document.execCommand('copy');document.body.removeChild(a);res(!!ok)}catch(e){res(false)}}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){res(true)},fb);else fb();
    });
  }
  function supEntry(tid,se){return tmEntryState(TM.resolve(TM.tests[tid],se),tmScoreOf(tid,se))}
  function supSentAt(id){try{return (JSON.parse(localStorage.getItem(supKey('adnwin_sup_sent_at'))||'{}')||{})[id]||null}catch(e){return null}}
  function supState(tid,se){var state=supEntry(tid,se),id='t'+supRid(se.id),sent=supSentMap()[id],same=supSentText(id,String(se.updatedAt||''));return same?'Transmis':state.empty?'Non commencé':sent?'À retransmettre'+(state.complete?'':' · en cours'):state.complete?'Prêt à transmettre':'En cours'}
  function supStateText(tid,se){var label=supState(tid,se),at=supSentAt('t'+supRid(se.id));return label+(at?' · dernier dépôt : '+new Date(at).toLocaleString('fr-FR'):'')}
  function supDisclosure(){if(SUPPAR)return 'Rien ne reste enregistré sur cet appareil après la fermeture de la page. Vos réponses et vos notes partent chiffrées à Darius dès que vous les terminez : lui seul peut les lire, et elles ne sont jamais montrées à votre enfant.';return (SUPCS||SUPAT)?'Les brouillons sont enregistrés sur cet appareil. Les questionnaires complets sont transmis automatiquement, chiffrés, à ton accompagnant lorsque tu ouvres la synthèse ou reviens à la liste. Les modifications complètes sont retransmises de la même façon.':'Les brouillons sont enregistrés sur cet appareil. Les réponses et la trame sont transmises à ton accompagnateur, chiffrées, uniquement quand tu choisis de les envoyer.'}




  /* ---------- Athlètes et envois par lien (accompagnement, niveau complet) ----------
     Un athlète = un repère (jamais un nom) et un sport, rangés dans store.__coachs, sur cet appareil seulement. Un test choisi dans une liste
     blanche (supSendable : jamais un test clinique ni un test parent) peut être envoyé à l’athlète par lien : boîte aux lettres
     chiffrée (functions/api/box), clé AES dans le lien, jamais envoyée au serveur ; le coach accompagné relève, l'appli déchiffre ici et crée la passation. */
  function supCoachOn(){return SUPFULL&&!SUPCS&&!SUPAT}
  function supCoachs(){return store.__coachs||(store.__coachs=[])}
  function supCoachCur(){var l=supCoachs();for(var i=0;i<l.length;i++)if(l[i].id===store.__coachCur)return l[i];return null}
  function supCoachCount(c){var n=0;Object.keys(store.__tests||{}).forEach(function(t){(store.__tests[t]||[]).forEach(function(se){if(!se.deleted&&String(se.who||'').toLowerCase()===c.rep.toLowerCase())n++})});return n}
  function supCoachMigrate(){
    if(!supCoachOn())return;
    var l=supCoachs(),seen={},ch=false;l.forEach(function(c){seen[c.rep.toLowerCase()]=1});
    Object.keys(store.__tests||{}).forEach(function(t){(store.__tests[t]||[]).forEach(function(se){
      var r=String(se.who||'').trim().slice(0,40);if(!r||seen[r.toLowerCase()])return;
      seen[r.toLowerCase()]=1;l.push({id:envRand(8),rep:r,sport:se.sport||store['f-sport']||''});ch=true})});
    if(!supCoachCur()){var cr=String(store['f-nom']||'').trim().toLowerCase(),m=l.filter(function(c){return c.rep.toLowerCase()===cr})[0];if(m){store.__coachCur=m.id;ch=true}}
    if(ch)saveStore();
  }
  function supCoachSelect(id){
    var c=supCoachs().filter(function(x){return x.id===id})[0];if(!c)return;
    c.last=Date.now();store.__coachCur=c.id;store['f-nom']=c.rep;if(c.sport&&SUPSP.indexOf(c.sport)>-1)supSetSport(c.sport);else saveStore();supList();
  }
  function supCoachAdd(o){
    var rep=String((o&&o.rep)||'').trim().slice(0,40);if(!rep||SUPSP.indexOf(o.sport)<0)return;
    var ex=supCoachs().filter(function(c){return c.rep.toLowerCase()===rep.toLowerCase()})[0];
    if(ex){supCoachSelect(ex.id);supMsg('Ce repère existe déjà : athlète sélectionné.');return}
    var c={id:envRand(8),rep:rep,sport:o.sport};supCoachs().push(c);supCoachSelect(c.id);
  }
  /* 5.12.203 : changer le sport (ou passer en « Vie quotidienne ») d'un athlète : les passations déjà faites gardent leur sport (se.sport), les tests proposés suivent le nouveau */
  function supCoachSport(v){
    var o;try{o=JSON.parse(v)}catch(e){return}if(!o||SUPSP.indexOf(o.sport)<0)return;
    var c=supCoachs().filter(function(x){return x.id===o.id})[0];if(!c||c.sport===o.sport)return;
    c.sport=o.sport;if(store.__coachCur===c.id)supSetSport(o.sport);else saveStore();supList();renderLanding()}
  function supCoachDel(id){
    var c=supCoachs().filter(function(x){return x.id===id})[0];if(!c)return;
    var n=supCoachCount(c);
    if(!confirm('Supprimer l’athlète « '+c.rep+' » et ses '+n+' passation'+(n>1?'s':'')+' ? Cette action est définitive.'))return;
    Object.keys(store.__tests||{}).forEach(function(t){store.__tests[t]=(store.__tests[t]||[]).filter(function(se){return String(se.who||'').toLowerCase()!==c.rep.toLowerCase()})});
    (store.__envois||[]).filter(function(e){return e.cid===c.id&&e.st==='attente'}).forEach(function(e){envFetch('DELETE',e.id,{tok:e.rt}).catch(function(){})});
    store.__envois=(store.__envois||[]).filter(function(e){return e.cid!==c.id});
    store.__carnets=(store.__carnets||[]).filter(function(x){return x.cid!==c.id});
    if(store.__planc)delete store.__planc[c.id];
    store.__coachs=supCoachs().filter(function(x){return x.id!==c.id});
    if(store.__coachCur===c.id){store.__coachCur='';store['f-nom']=''}
    /* 5.12.207 : son espace en ligne est supprimé aussi (sinon il restait sur le serveur et comptait dans la limite) */
    var oo=store.__online&&store.__online[c.id];if(oo&&oo.k){var kk=oo.k;delete store.__online[c.id];if(typeof supOnlApi==='function')supOnlApi({act:'del',k:kk}).then(function(){ONL.items=null}).catch(function(){})}
    saveStore();supList();
  }
  var SUP_NOSEND=/^(phq9|gad7|isi|who5|swls|audit|fagerstrom|pcl5|abq|humeur)$/;
  function supSendable(tid){
    var t=TM.tests[tid];if(!t||!supAllowed(tid))return false;
    if(t.noSend||t.respondent==='parent'||SUP_NOSEND.test(tid))return false;
    if(t.only&&(t.only.indexOf('coach')>-1||t.only.indexOf('cabinet')>-1))return false;
    return true;
  }
  var SUPRECV='',SUPRECVN=0,SUPBUSY=false,SEND_DAYS=30,SUPSTART=false;
  function supModal(){
    var ov=document.createElement('div');ov.className='modal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);var prev=document.activeElement;
    function close(){window.ADNCoach.release(ov);ov.remove();if(prev&&prev.isConnected&&prev.focus)prev.focus()}
    return {host:ov,close:close};
  }
  function supSendLink(e){
    var p={i:e.id,k:e.k,t:e.t,s:e.s||'',m:e.m?1:0,u:e.named?0:1};if(e.o)p.o=e.o;if(e.c)p.c=e.c;if(e.exp)p.e=e.exp;if(e.team){p.g=1;if(e.eq)p.q=e.eq}
    return location.origin+'/repondre/#/r/'+envB64u(new TextEncoder().encode(JSON.stringify(p)));
  }
  function supSendShow(e){
    var m=supModal();
    window.ADNCoach.shareLink(m.host,{url:supSendLink(e),message:'Voici ton test, à remplir sur ton téléphone :',team:false,count:0,days:SEND_DAYS,phone:'',mail:'',onClose:m.close});
  }
  function supSendDialog(tid){
    var c=supCoachCur();
    if(!c){supMsg('Choisis d’abord un athlète.');return}
    if(!supSendable(tid)){supMsg('Ce test ne peut pas être envoyé par lien.');return}
    if(!window.crypto||!crypto.subtle){supMsg('Chiffrement indisponible ici : ouvre la page en HTTPS dans Chrome ou Safari.');return}
    if(navigator.onLine===false){supMsg('Pas de connexion : l’envoi par lien demande internet.');return}
    var test=TM.tests[tid],m=supModal();
    window.ADNCoach.createLink(m.host,{title:TM.resolve(test,{majeur:null}).title,subject:'coache',days:SEND_DAYS,group:'',modes:test.modes||[],choice:test.choice||null,onClose:m.close,onSubmit:async function(opt){
      if(opt.major===null)throw new Error('Indique si l’athlète est majeur.');
      if(!opt.consent)throw new Error('Coche l’accord de l’athlète.');
      var open=(store.__envois||[]).filter(function(x){return x.st==='attente'&&x.exp>Date.now()}).length;
      if(open>=20)throw new Error('20 liens sont déjà ouverts : relève ou annule des envois avant d’en créer.');
      var e={id:envRand(16),k:envRand(32),rt:envRand(24),t:tid,s:c.sport,m:opt.major,o:opt.mode,c:opt.choice,at:new Date().toISOString(),exp:Date.now()+SEND_DAYS*864e5,st:'attente',rep:c.rep,cid:c.id};
      var hash=await envSha(e.rt),r=await envFetch('POST',e.id,{body:{h:hash}});
      if(!r.ok)throw new Error('Échec : '+(r.status===503?'service non configuré':r.status===429?'trop de liens créés en peu de temps, réessaie dans quelques minutes':'erreur '+r.status));
      (store.__envois=store.__envois||[]).push(e);saveStore();m.close();supSendShow(e);supList();
    }});
  }
  function supSendRows(){
    return (store.__envois||[]).filter(function(e){return !e.car}).sort(function(a,b){return a.at<b.at?1:-1}).map(function(e){
      var t=TM.tests[e.t],ttl=t?TM.resolve(t,null).title:e.t,st=e.st==='attente'&&e.exp<Date.now()?'expiré':e.st;
      return {id:e.id,test:ttl,rep:e.rep||'',date:new Date(e.at).toLocaleDateString('fr-FR'),state:st==='attente'?'En attente':st==='reçu'?'Réponses reçues':st==='refusé'?'Refusé : test non envoyable':'Lien expiré',late:false,href:st==='reçu'&&e.sid&&(store.__tests||{})[e.t]&&tmSorted(e.t).some(function(x){return x.id===e.sid})?'#/t/'+e.t+'/'+e.sid:''};
    });
  }
  /* Relève : lit chaque boîte en attente, déchiffre ici, crée la passation dans la fiche de l’athlète, puis efface la boîte. */
  function supSendPoll(){
    var pend=(store.__envois||[]).filter(function(e){return e.st==='attente'&&!e.car});
    if(SUPBUSY||!pend.length||navigator.onLine===false||!window.crypto||!crypto.subtle)return Promise.resolve(0);
    SUPBUSY=true;var n=0,chain=Promise.resolve(),st0=store;
    pend.forEach(function(e){chain=chain.then(function(){
      if(e.exp<Date.now()){e.st='expiré';return}
      if(e.team){
        return envFetch('GET',e.id,{tok:e.rt}).then(function(r){
          if(r.status===404){e.st='expiré';return}
          if(!r.ok)return;
          return r.json().then(function(o){
            var c2=Promise.resolve();e.got=e.got||[];
            ((o&&o.items)||[]).forEach(function(it){c2=c2.then(function(){
              if(e.got.indexOf(it.x)>-1)return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              return envDec(e.k,it).then(function(d){
                if(store!==st0)return;
                if(d&&d.t===e.t&&supGrpAdd(e,d)){e.got.push(it.x);e.cnt=(e.cnt||0)+1;n++}
                return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              }).catch(function(){});
            })});
            return c2;
          });
        }).catch(function(){});
      }
      return envFetch('GET',e.id,{tok:e.rt}).then(function(r){
        if(r.status===404){e.st='expiré';return}
        if(!r.ok)return;
        return r.json().then(function(o){
          if(!o||!o.ct)return;
          return envDec(e.k,o).then(function(d){
            if(store!==st0)return;
            if(!d||d.t!==e.t||!supSendable(e.t)){e.st='refusé';e.k='';return envFetch('DELETE',e.id,{tok:e.rt}).then(function(){e.rt=''},function(){})}
            var src=envSession(d.se),se=tmCreate(e.t);
            Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','athNom','recipientFirst','recipientLast','who','sport','fromLink'].indexOf(k)<0)se[k]=src[k]});
            se.who=e.rep;se.sport=e.s;se.fromLink=true;se.majeur=e.m;tmCommit(se);
            e.st='reçu';e.k='';e.sid=se.id;n++;
            return envFetch('DELETE',e.id,{tok:e.rt}).then(function(){e.rt=''},function(){});
          });
        });
      }).catch(function(){});
    })});
    return chain.then(function(){SUPBUSY=false;saveStore();return n},function(){SUPBUSY=false;return 0});
  }
  /* 5.12.150 (demande de Darius) : relève automatique comme côté praticien, à l'ouverture, au retour sur l'espace et à chaque changement d'écran (au plus une fois toutes les 20 s) ; le bouton « Relever les réponses » reste en secours. */
  var SUPAUTO=false,SUPLAST=0;
  function supAutoPoll(force){
    var now=Date.now();if(!force&&now-SUPLAST<20000)return;SUPLAST=now;
    if(supPjOn())supPjPoll().then(function(n){supPjStat();if(!n)return;var hh=(location.hash||'').replace(/^#\/?/,'');if(supOnLanding(hh))supList();else if(hh.indexOf('pdjc/')===0)supGo()});
    if(supOnlOn()&&Object.keys(supOnlMap()).length)supOnlPoll().then(function(n){if(n){supOnline();supAfMount()}},function(){});
    supSendPoll().then(function(n){if(!n)return;SUPRECVN+=n;SUPRECV=n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+' de tes athlètes : ouvre-la'+(n>1?'s':'')+' avec « Voir la passation ».';var hh=(location.hash||'').replace(/^#\/?/,'');if(supOnLanding(hh))supList()});
  }
  function supSendClick(key,id){
    var e=(store.__envois||[]).filter(function(x){return x.id===id})[0];
    if(key==='send-check'){SUPRECV='Vérification…';renderLanding();supSendPoll().then(function(n){SUPRECVN+=n;SUPRECV=n?n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+' : ouvre-la'+(n>1?'s':'')+' avec « Voir la passation » ci-dessous.':'Rien de nouveau pour l’instant.';supList()});return}
    if(key==='send-copy'&&e){supSendShow(e);return}
    if(key==='send-cancel'&&e){
      if(!confirm('Annuler cet envoi ? Le lien ne fonctionnera plus et les réponses éventuelles seront perdues.'))return;
      envFetch('DELETE',e.id,{tok:e.rt}).catch(function(){});store.__envois=store.__envois.filter(function(x){return x.id!==id});saveStore();supList();return;
    }
    if(key==='send-rm'&&e){store.__envois=store.__envois.filter(function(x){return x.id!==id});saveStore();supList()}
  }


  /* ---------- Groupes d'athlètes (offre coach sportif) ----------
     Le coach crée un groupe (équipe ou ensemble de ses élèves), puis un lien d'équipe ANONYME par test (« Relation avec mon entraîneur »,
     « Cohésion d'équipe ») : les athlètes ne donnent aucun nom, les dépôts sont chiffrés (clé dans le lien), relevés ici. Les réponses restent
     dans store.__gres (jamais dans __tests : rien n'est transmis à l'accompagnant) et ne s'affichent qu'en moyennes, à partir de 3 réponses. */
  var GRP_T=['relationcoach','cohesion','poulsgroupe','entretien','smart','precompet','postcompet','anxetat','sommeil'],SOLO_T=['smart','precompet','postcompet','anxetat','sommeil'],GRP_MIN=3;
  function supGrpIndiv(g){return !!(g&&(g.solo||g.named))}
  function supGrpMin(g){return supGrpIndiv(g)?1:GRP_MIN}
  function supGrpOn(){return SUPFULL&&(SUPCS||SUPI.offre==='super')&&SUPI.groupes!==false}
  function supGroupes(){return store.__groupes||(store.__groupes=[])}
  function supGrp(id){return supGroupes().filter(function(g){return g.id===id})[0]||null}
  function supGrpTests(g){return GRP_T.filter(function(t){var T=TM.tests[t];return T&&supAllowed(t)&&(t==='entretien'?true:SOLO_T.indexOf(t)>-1?supGrpIndiv(g):!(supGrpIndiv(g)&&(t==='relationcoach'||t==='cohesion')))&&(!T.only||T.only.indexOf(g.sport)>-1)&&!(T.not&&T.not.indexOf(g.sport)>-1)})}
  function supGrpRes(gid,tid){return (((store.__gres||{})[gid]||{})[tid])||[]}
  function supGrpAdd(e,d){
    var src=envSession(d&&d.se);if(!src||typeof src!=='object'||!src.answers)return false;
    var se={};Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','athNom','recipientFirst','recipientLast','who','sport','fromLink'].indexOf(k)<0)se[k]=src[k]});
    se.sport=e.s;se.majeur=e.m;
    var all=(store.__gres=store.__gres||{}),g=(all[e.gid]=all[e.gid]||{}),l=(g[e.t]=g[e.t]||[]);l.push({n:e.named?String((d&&d.se&&d.se.athNom)||'').trim().slice(0,60):'',d:new Date().toISOString().slice(0,10),w:e.id,wd:String(e.at||'').slice(0,10),se:se});return true;
  }
  function supGrpMeans(g,tid,rowsArg){
    var rows=rowsArg||supGrpRes(g.id,tid),T=TM.tests[tid],acc={},order=[],lab={};
    rows.forEach(function(r){var t=TM.resolve(T,r.se,g.sport),a=TM.analyze(t,r.se);tmUnits(t,a).forEach(function(u){if(u.norm==null)return;if(!acc[u.id]){acc[u.id]=[];order.push(u.id);lab[u.id]=u.label}acc[u.id].push(u.norm)})});
    return {n:rows.length,rows:order.map(function(id){var a=acc[id];return {id:id,label:lab[id],mean:a.reduce(function(x,y){return x+y},0)/a.length}})};
  }
  /* Une « vague » = un lien envoyé (un retour trimestriel) : les dépôts sont regroupés par lien ; les anciens dépôts sans lien forment une vague à part. */
  function supGrpWaves(g,tid){
    var by={},order=[];supGrpRes(g.id,tid).forEach(function(r){var k=r.w||'ancien';if(!by[k]){by[k]={id:k,date:r.wd||r.d||'',rows:[]};order.push(k)}by[k].rows.push(r)});
    return order.map(function(k){return by[k]}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0});
  }
  function supGrpLatest(g,tid){var w=supGrpWaves(g,tid),ok=w.filter(function(x){return x.rows.length>=supGrpMin(g)});return ok.length?ok[ok.length-1].rows:(w.length?w[w.length-1].rows:[])}
  function supGrpLastDate(g){var d='';GRP_T.forEach(function(t){supGrpWaves(g,t).forEach(function(w){if(w.date>d)d=w.date})});return d}
  function supGrpDue(g){var d=supGrpLastDate(g);return !d||Date.now()>=+new Date(d)+90*864e5}
  function supGrpIcs(g){
    var base=new Date(supGrpLastDate(g)||Date.now());base.setDate(base.getDate()+90);base.setHours(9,0,0,0);if(base<new Date()){base=new Date();base.setDate(base.getDate()+7);base.setHours(9,0,0,0)}
    var e=new Date(base.getTime()+15*6e4);
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Groupes//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+envRand(16)+'@adnwin','DTSTAMP:'+supIcsDate(new Date()),'DTSTART:'+supIcsDate(base),'DTEND:'+supIcsDate(e),'RRULE:FREQ=MONTHLY;INTERVAL=3','SUMMARY:'+supIcsText('ADN Win : retour de mon groupe '+g.nom),'DESCRIPTION:'+supIcsText('J’envoie un nouveau lien anonyme à mon groupe pour suivre l’évolution.'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+supIcsText('ADN Win : retour du groupe '+g.nom),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  }
  function supGrpCoachUnits(){
    try{var l=tmSorted('relationsport').filter(function(se){return !se.deleted&&Object.keys(se.answers||{}).length});if(!l.length)return null;var se=l[l.length-1],t=TM.resolve(TM.tests.relationsport,se),o={};tmUnits(t,TM.analyze(t,se)).forEach(function(u){if(u.norm!=null)o[u.id]=u.norm});return o}catch(e){return null}
  }
  window.TM_GROUPS={cur:function(tid){var g=supGrp(store.__grpCur);if(!g)return {eq:'',list:[]};var list=supGrpLatest(g,tid).map(function(r){var t=TM.resolve(TM.tests[tid],r.se,g.sport);return tmUnits(t,TM.analyze(t,r.se))});return {eq:g.nom,list:list}}};
  function supGrpSend(g,tid){
    if(!window.crypto||!crypto.subtle){supMsg('Chiffrement indisponible ici : ouvre la page en HTTPS dans Chrome ou Safari.');return}
    if(navigator.onLine===false){supMsg('Pas de connexion : l’envoi par lien demande internet.');return}
    var test=TM.tests[tid],m=supModal();
    window.ADNCoach.createLink(m.host,{title:TM.resolve(test,{majeur:null},g.sport).title,subject:'groupe',solo:!!g.solo,named:!!g.named,days:SEND_DAYS,group:g.nom,modes:test.modes||[],choice:test.choice||null,onClose:m.close,onSubmit:async function(opt){
      if(opt.major===null)throw new Error('Indique si tous les athlètes sont majeurs.');
      if(!opt.consent)throw new Error('Coche l’information et l’accord des athlètes.');
      if(g.solo)opt.count=2;else if(g.named&&!(opt.count>=2&&opt.count<=60))throw new Error('Indique un nombre d’athlètes entre 2 et 60.');else if(!g.named&&!(opt.count>=GRP_MIN&&opt.count<=60))throw new Error('Indique un nombre d’athlètes entre '+GRP_MIN+' et 60.');
      var open=(store.__envois||[]).filter(function(x){return x.st==='attente'&&x.exp>Date.now()}).length;
      if(open>=20)throw new Error('20 liens sont déjà ouverts : clôture des envois avant d’en créer.');
      var e={id:envRand(16),k:envRand(32),rt:envRand(24),t:tid,s:g.sport,m:opt.major,o:opt.mode,c:opt.choice,at:new Date().toISOString(),exp:Date.now()+SEND_DAYS*864e5,st:'attente',team:true,eq:g.nom,n:opt.count,got:[],cnt:0,gid:g.id,named:!!g.named,rep:'Groupe '+g.nom};
      var hash=await envSha(e.rt),r=await envFetch('POST',e.id,{body:{h:hash,n:opt.count}});
      if(!r.ok)throw new Error('Échec : '+(r.status===503?'service non configuré':r.status===429?'trop de liens créés en peu de temps, réessaie dans quelques minutes':'erreur '+r.status));
      (store.__envois=store.__envois||[]).push(e);saveStore();m.close();supSendShow(e);supGrpPage();
    }});
  }
  function supGrpNew(){
    var m=supModal(),opts=SUPSPQ.map(function(id){return '<option value="'+id+'">'+esc(SPORTS[id].label)+'</option>'}).join('');
    m.host.innerHTML='<div class="modal-box"><h3>Nouveau groupe</h3><p class="tm-hint">Équipe anonyme, équipe avec les noms, ou un seul athlète (tennis, golf…). Avec les noms ou pour un seul athlète, tu sais de qui viennent les réponses : elles restent sur cet appareil.</p>'+
      '<label class="q" for="gp-nom">Nom du groupe</label><input type="text" id="gp-nom" maxlength="40" placeholder="ex. U15 filles, Léa">'+
      '<label class="q" for="gp-kind" style="margin-top:10px">Type de groupe</label><select id="gp-kind"><option value="anon">Équipe, réponses anonymes (moyennes dès 3 réponses)</option><option value="named">Équipe, avec le nom de chaque athlète</option><option value="solo">Un seul athlète</option></select><label class="q" for="gp-sp" style="margin-top:10px">Sport</label><select id="gp-sp">'+opts+'</select>'+
      '<p id="gp-st" class="tm-hint" role="status"></p><div class="actions" style="margin:12px 0 0"><button type="button" class="act" id="gp-ok">Créer le groupe</button><button type="button" class="sec" id="gp-no">Annuler</button></div></div>';
    /* 5.12.204 : « Vie quotidienne » (remise en forme, personnes hors sport) : une personne seule ou un groupe avec les noms, jamais une équipe anonyme */
    var gsp=m.host.querySelector('#gp-sp'),gk=m.host.querySelector('#gp-kind'),gan=gk.querySelector('option[value="anon"]');
    gsp.onchange=function(){var q=gsp.value==='cabinet';gan.disabled=q;if(q&&gk.value==='anon')gk.value='solo'};
    m.host.querySelector('#gp-no').onclick=m.close;
    m.host.querySelector('#gp-ok').onclick=function(){
      var nom=m.host.querySelector('#gp-nom').value.replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,40),sp=m.host.querySelector('#gp-sp').value;
      if(!nom){m.host.querySelector('#gp-st').textContent='Donne un nom au groupe.';return}
      if(supGroupes().some(function(g){return g.nom.toLowerCase()===nom.toLowerCase()})){m.host.querySelector('#gp-st').textContent='Ce nom existe déjà.';return}
      var g={id:envRand(8),nom:nom,sport:sp};var kd=m.host.querySelector('#gp-kind').value;if(kd==='solo')g.solo=true;if(kd==='named')g.named=true;supGroupes().push(g);store.__grpCur=g.id;saveStore();m.close();supGrpPage();
    };
  }
  /* Quoi faire : conseils par règles (aucune IA) à partir des moyennes du pouls ; chaque conseil renvoie à une fiche de la boîte à outils. */
  var PULS_ADV={energie:['Énergie basse','Allège la séance si possible et demande à tes athlètes ce qui pèse.','mitemps'],pression:['Pression ressentie élevée','Reprends un cadre rassurant avant l’échéance : une respiration partagée aide.','respiration'],confiance:['Confiance basse','Mets en avant ce qui a marché et fixe un objectif simple pour la séance.','confiancegroupe'],sommeil:['Sommeil court','Évite d’ajouter de la charge et rappelle l’importance de la récupération.',''],envie:['Envie basse','Donne de la place aux choix des athlètes et parle de ce qui fait plaisir.','motivation'],corps:['Douleurs ou gênes physiques signalées','Demande en privé qui a mal et oriente vers le kiné ou le médecin du club ; ne donne pas de conseil sur la douleur.','']};
  function supPulsAdvice(rows){
    var out=[];rows.forEach(function(x){var a=PULS_ADV[x.id];if(a&&x.mean<5.5)out.push(a)});
    if(!out.length)return '<p class="tm-mut">Rien d’inquiétant dans ce retour : continue comme ça.</p>';
    return '<h3>Quoi faire</h3><ul>'+out.slice(0,3).map(function(a){var f=a[2]&&supOutilsOk().some(function(x){return x.id===a[2]});return '<li><b>'+esc(a[0])+'</b> : '+esc(a[1])+(f?' <a href="#/outils/'+a[2]+'">Voir la fiche</a>':'')+'</li>'}).join('')+'</ul><p class="tm-mut">Repères pour agir, pas un diagnostic. Si un athlète va mal, oriente-le vers un professionnel.</p>'
  }
  function supNamedTable(g,tid,rows){
    var cols=rows.map(function(r){var t=TM.resolve(TM.tests[tid],r.se,g.sport);return {n:r.n||'Sans nom',u:tmUnits(t,TM.analyze(t,r.se))}}),labs=[],lab={};
    cols.forEach(function(c){c.u.forEach(function(u){if(u.norm!=null&&labs.indexOf(u.id)<0){labs.push(u.id);lab[u.id]=u.label}})});
    if(!labs.length)return '';
    var h='<h3>Athlète par athlète</h3><div style="overflow:auto"><table class="tm-tbl"><thead><tr><th>Dimension</th>'+cols.map(function(c){return '<th>'+esc(c.n)+'</th>'}).join('')+'</tr></thead><tbody>';
    labs.forEach(function(id){h+='<tr><td>'+esc(lab[id])+'</td>'+cols.map(function(c){var u=c.u.filter(function(x){return x.id===id})[0],v=u&&u.norm!=null?u.norm:null;return '<td>'+(v==null?'-':(v<4?'<b>':'')+tmFmt(tmR1(v))+(v<4?'</b>':''))+'</td>'}).join('')+'</tr>'});
    return h+'</tbody></table></div><p class="tm-mut">En gras : note inférieure à 4 sur 10, à aborder avec l’athlète en privé.</p>'
  }
  function supGrpResult(g,tid){
    var m=supModal(),T=TM.resolve(TM.tests[tid],{majeur:null},g.sport),W=supGrpWaves(g,tid),ok=W.filter(function(x){return x.rows.length>=supGrpMin(g)}),last=W[W.length-1],h='<div class="modal-box" style="max-height:90vh;overflow:auto"><h3>'+esc(T.title)+' · '+esc(g.nom)+'</h3>';
    function dt(w){return w.date?new Date(w.date).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}):'ancien'}
    if(!W.length)h+='<p class="tm-hint">Aucune réponse pour l’instant.</p>';
    if(last&&last.rows.length<supGrpMin(g))h+='<p class="tm-hint">Vague en cours : '+last.rows.length+' réponse'+(last.rows.length>1?'s':'')+' reçue'+(last.rows.length>1?'s':'')+'. Il en faut '+supGrpMin(g)+' pour afficher les moyennes : c’est ce qui garantit l’anonymat des athlètes.</p>';
    if(ok.length){
      var cur=ok[ok.length-1],r=supGrpMeans(g,tid,cur.rows),me=tid==='relationcoach'?supGrpCoachUnits():null;
      h+='<p class="tm-hint">Dernier retour ('+dt(cur)+') : '+(g.solo?'réponse de ton athlète':'moyennes sur '+r.n+' réponses')+', de 0 à 10 (10 = point d’appui).'+(supGrpIndiv(g)?'':' Aucune réponse individuelle n’est affichée.')+'</p><table class="tm-tbl"><thead><tr><th>Dimension</th><th>Athlètes</th>'+(me?'<th>Toi</th><th>Écart</th>':'')+'</tr></thead><tbody>';
      r.rows.forEach(function(x){var c=me?me[x.id]:null,d=c!=null?c-x.mean:null;h+='<tr><td>'+esc(x.label)+'</td><td>'+tmFmt(tmR1(x.mean))+'</td>'+(me?'<td>'+(c!=null?tmFmt(tmR1(c)):'-')+'</td><td>'+(d!=null?(d>0?'+':'')+tmFmt(tmR1(d)):'-')+'</td>':'')+'</tr>'});
      h+='</tbody></table>'+(me?'<p class="tm-mut">Un écart de 2 points ou plus est une piste de réflexion, pas un jugement : demande-toi ce que tes athlètes ressentent, puis parles-en avec ton accompagnant.</p>':(tid==='relationcoach'?'<p class="tm-mut">Remplis « Ma relation avec mes athlètes » dans ton parcours pour voir l’écart avec ton propre regard.</p>':''));
      if(tid==='poulsgroupe')h+=supPulsAdvice(r.rows);
      if(g.named)h+=supNamedTable(g,tid,cur.rows);
      if((SOLO_T.indexOf(tid)>-1||tid==='entretien')&&supGrpIndiv(g)&&cur.rows.length){cur.rows.forEach(function(row){var sr=row.se,st=TM.resolve(TM.tests[tid],sr,g.sport),sa=TM.analyze(st,sr),tx=sa.items.filter(function(i){return i.text}),ru=tmUnits(st,sa).filter(function(u){return u.norm!=null&&u.norm<5.5}).slice(0,2);
        if(g.named)h+='<h3>'+esc(row.n||'Athlète sans nom')+'</h3>';
        if(tx.length)h+=(g.named?'':'<h3>Ce qu’il a écrit</h3>')+'<ul>'+tx.map(function(i){return '<li><b>'+esc(i.label)+'</b> : '+esc(i.text)+'</li>'}).join('')+'</ul>';
        h+='<p class="tm-mut">'+(ru.length?'À regarder ensemble : '+ru.map(function(x){return esc(x.label)}).join(', ')+'. Demande ce qui rendrait ce point plus clair ; c’est son ressenti, pas un verdict.':'Rien d’inquiétant dans ses réponses : demande ce qui l’aide le plus en ce moment.')+'</p>'});
        h+='<p class="tm-mut">Repère du moment, jamais un diagnostic : si un athlète va mal, oriente-le vers un professionnel.</p>'}
      if(ok.length>1){
        var M=ok.map(function(w){return supGrpMeans(g,tid,w.rows)}),keys=[],lab={};M.forEach(function(x){x.rows.forEach(function(y){if(keys.indexOf(y.id)<0){keys.push(y.id);lab[y.id]=y.label}})});
        h+='<h3>Évolution entre les retours</h3><table class="tm-tbl"><thead><tr><th>Dimension</th>'+ok.map(function(w){return '<th>'+esc(dt(w))+'</th>'}).join('')+'<th>Évolution</th></tr></thead><tbody>';
        keys.forEach(function(k){var v=M.map(function(x){var y=x.rows.filter(function(z){return z.id===k})[0];return y?y.mean:null}),f=v.filter(function(x){return x!=null}),ev=f.length>1?f[f.length-1]-f[0]:null;
          h+='<tr><td>'+esc(lab[k])+'</td>'+v.map(function(x){return '<td>'+(x==null?'-':tmFmt(tmR1(x)))+'</td>'}).join('')+'<td>'+(ev==null?'-':Math.abs(ev)<0.5?'stable':(ev>0?'+':'')+tmFmt(tmR1(ev)))+'</td></tr>'});
        h+='</tbody></table><p class="tm-mut">Une variation de moins d’un demi-point est un simple bruit de mesure ; le groupe peut aussi avoir changé entre deux retours.</p>';
      }
    }
    m.host.innerHTML=h+'<div class="actions" style="margin:12px 0 0"><button type="button" class="sec" id="gr-no">Fermer</button></div></div>';m.host.querySelector('#gr-no').onclick=m.close;
  }
  function supGrpPage(){
    var box=supFrame(),gs=supGroupes(),h='<section class="card sup-grp"><h2>Mes groupes d’athlètes</h2><p class="lead">Envoie un lien à un groupe (anonyme, moyennes à partir de 3 réponses) ou à un seul athlète. Tu peux suivre le pouls du groupe, la relation avec toi, ou travailler un objectif SMART ; ces réponses restent sur cet appareil et ne sont pas transmises à ton accompagnant.</p><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a> <button type="button" class="act" data-gg="new">Nouveau groupe</button></p><p id="sup-msg" role="status" class="tm-hint"></p>';
    if(!gs.length)h+='<p class="tm-mut">Aucun groupe pour l’instant.</p>';
    gs.forEach(function(g){
      h+='<div class="card sup-grp-i"><h3>'+esc(g.nom)+' <span class="tm-mut">'+esc(SPORTS[g.sport]?SPORTS[g.sport].label:'')+'</span></h3><div class="actions">';
      supGrpTests(g).forEach(function(t){var n=supGrpRes(g.id,t).length,tt=TM.resolve(TM.tests[t],{majeur:null},g.sport).title;
        h+='<button type="button" class="sec" data-gg="send" data-g="'+g.id+'" data-t="'+t+'">Envoyer : '+esc(tt)+'</button><button type="button" class="sec" data-gg="res" data-g="'+g.id+'" data-t="'+t+'">Résultats ('+n+')</button>'});
      h+='</div>';
      var ld=supGrpLastDate(g);h+='<p class="tm-mut">'+(ld?'Dernier retour : '+new Date(ld).toLocaleDateString('fr-FR')+(supGrpDue(g)?' · un nouveau retour est conseillé (tous les 3 mois).':' · prochain retour conseillé dans environ '+Math.max(1,Math.ceil((+new Date(ld)+90*864e5-Date.now())/864e5))+' jours.'):'Aucun retour pour l’instant. Un retour tous les 3 mois permet de suivre l’évolution.')+' <button type="button" class="sec tm-mini" data-gg="ics" data-g="'+g.id+'">Rappel trimestriel (.ics)</button></p>';
      (store.__envois||[]).filter(function(e){return e.gid===g.id&&e.st==='attente'}).forEach(function(e){
        var act=e.exp>Date.now(),tt=TM.resolve(TM.tests[e.t],{majeur:null},g.sport).title;
        h+='<p class="tm-mut">'+esc(tt)+' · '+(act?'lien ouvert':'lien expiré')+' · '+(e.cnt||0)+' / '+e.n+' réponses <button type="button" class="sec tm-mini" data-gg="copy" data-e="'+e.id+'">Partager le lien</button> <button type="button" class="sec danger tm-mini" data-gg="close" data-e="'+e.id+'">Clôturer</button></p>'});
      h+='<p><button type="button" class="sec danger tm-mini" data-gg="del" data-g="'+g.id+'">Supprimer le groupe</button></p></div>'});
    box.innerHTML=h+'<p><button type="button" class="sec" data-gg="poll">Relever les réponses</button></p></section>';
    box.onclick=function(ev){
      var b=ev.target.closest('[data-gg]');if(!b)return;var a=b.dataset.gg,g=supGrp(b.dataset.g),e=(store.__envois||[]).filter(function(x){return x.id===b.dataset.e})[0];
      if(a==='new')supGrpNew();
      else if(a==='send'&&g)supGrpSend(g,b.dataset.t);
      else if(a==='res'&&g)supGrpResult(g,b.dataset.t);
      else if(a==='ics'&&g)supDownload('retour-groupe.ics',supGrpIcs(g));
      else if(a==='copy'&&e)supSendShow(e);
      else if(a==='poll'){supMsg('Vérification…');supSendPoll().then(function(n){supGrpPage();supMsg(n?n+' réponse'+(n>1?'s':'')+' relevée'+(n>1?'s':'')+'.':'Rien de nouveau pour l’instant.')})}
      else if(a==='close'&&e){if(!confirm('Clôturer ce lien ? Les réponses pas encore relevées seront perdues et le lien ne fonctionnera plus.'))return;envFetch('DELETE',e.id,{tok:e.rt}).catch(function(){});store.__envois=store.__envois.filter(function(x){return x.id!==e.id});saveStore();supGrpPage()}
      else if(a==='del'&&g){if(!confirm('Supprimer ce groupe et toutes ses réponses ?'))return;
        (store.__envois||[]).filter(function(x){return x.gid===g.id}).forEach(function(x){envFetch('DELETE',x.id,{tok:x.rt}).catch(function(){})});
        store.__envois=(store.__envois||[]).filter(function(x){return x.gid!==g.id});if(store.__gres)delete store.__gres[g.id];store.__groupes=gs.filter(function(x){return x.id!==g.id});saveStore();supGrpPage()}
    };
  }


  /* ---------- Parcours guidé du coach sportif : « Ta prochaine étape » ----------
     Ordre : point de départ (repérage en 10 affirmations), « Faisons connaissance », les 3 thèmes les plus bas du repérage, puis les autres thèmes dans l'ordre du parcours, le bilan à la fin.
     Les étapes sont des tests déjà autorisés pour l'accès ; une étape est faite quand une passation est complète. Rien n'est envoyé : tout se calcule ici. */
  var CS_FLOW=['emotionssport','savoiretresport','autonomiesport','presencesport','efficacitesport','groupesport','chargesport','cadresport','parentssport','relationsport','pressionsport','debriefsport','engagementsport'];
  function supCycleStart(){return store.__cycleStart||0}
  function supCsList(tid){var c=supCycleStart();return tmSorted(tid).filter(function(se){return !se.deleted&&+new Date(se.updatedAt||se.createdAt||0)>=c})}
  /* temps forts de la saison : avant-saison (1er septembre), mi-saison (10 janvier), fin de saison (1er juin) */
  var CS_TF=[[8,1,'Avant-saison'],[0,10,'Mi-saison'],[5,1,'Fin de saison']];
  function supTempsForts(){var now=new Date(),y=now.getFullYear();now.setHours(0,0,0,0);return CS_TF.map(function(t){var d=new Date(y,t[0],t[1],9,0,0);if(d<now)d=new Date(y+1,t[0],t[1],9,0,0);return {label:t[2],date:d}}).sort(function(a,b){return a.date-b.date})}
  function supCsDoneSe(tid){var l=supCsList(tid).filter(function(se){return supEntry(tid,se).complete});return l.length?l[l.length-1]:null}
  function supCsOpenSe(tid){var l=supCsList(tid).filter(function(se){return !supEntry(tid,se).complete&&Object.keys(se.answers||{}).length});return l.length?l[l.length-1]:null}
  var AT_FLOW=['forcementale','confiance','anxetat','sommeil','motivation','resilience','flow','perfectionnisme','equilibre','smart'];
  function supStartTid(){return SUPCS?'departsport':'checkup'}
  function supGuide(){
    if(!(SUPPG&&SUPFULL))return undefined;
    var ok=function(t){return !!TM.tests[t]&&supAllowed(t)},prio=[],dep=SUPCS?supCsDoneSe('departsport'):null;
    if(dep){try{var t=TM.resolve(TM.tests.departsport,dep);prio=tmUnits(t,TM.analyze(t,dep)).filter(function(u){return u.norm!=null&&ok(u.id)}).sort(function(a,b){return a.norm-b.norm}).slice(0,3).map(function(u){return u.id})}catch(e){}}
    var order=[],seen={};
    function add(t){if(ok(t)&&!seen[t]){seen[t]=1;order.push(t)}}
    var again=(store.__cycles||[]).length>0;
    if(SUPCS){add('departsport');if(!again)add('debutsport');prio.forEach(add);if(!again)CS_FLOW.forEach(add);add('bilansport')}else{add('checkup');add('trameathlete');AT_FLOW.forEach(add)}
    var steps=order.map(function(t){var d=!!supCsDoneSe(t);return {id:t,title:TM.resolve(TM.tests[t],null).title,done:d,prio:prio.indexOf(t)>-1,next:false}});
    var nx=steps.filter(function(x){return !x.done})[0]||null;
    if(nx)nx.next=true;
    var next=null;
    if(nx){var op=supCsOpenSe(nx.id);next={id:nx.id,title:nx.title,why:nx.id===supStartTid()?(again?'Nouveau cycle : refais ton point de départ (3 minutes).':SUPCS?'Commence ici : 3 minutes pour choisir par où commencer.':'Commence ici : le point de départ de ton suivi.'):nx.prio?'Une de tes 3 priorités d’après ton point de départ.':nx.id==='bilansport'?'Pour faire le point sur ton parcours.':nx.id==='debutsport'?'Pour poser ton contexte et tes objectifs.':nx.id==='trameathlete'?'Pour dire à ton accompagnant ce qui te pose problème et ce que tu attends.':'Prochaine étape de ton parcours.',href:op?'#/t/'+nx.id+'/'+op.id+'/reprendre':''}}
    var pl=supPlan(),wk=pl?pl.weeks[supPlanWeek(pl)-1]:null;
    var tf=supTempsForts()[0],rhythm='Prochain temps fort : '+tf.label.toLowerCase()+' ('+tf.date.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})+').';
    var gdue=SUPCS?supGroupes().filter(supGrpDue).length:0;
    return {atTools:SUPAT,moisNote:supMoisNote(),debNote:supDebNote(),groupsNote:gdue?(gdue>1?gdue+' groupes':'Un groupe')+' : un retour de tes athlètes est conseillé (tous les 3 mois).':'',rhythm:rhythm,next:next,done:steps.filter(function(x){return x.done}).length,total:steps.length,steps:steps,portrait:!!supCsDoneSe(supStartTid())||steps.some(function(x){return x.done})||(store.__cycles||[]).length>0,week:pl&&supPlanDue(pl)&&!supPlanRetest(pl).rows.length?'Retest : vois ce qui a changé.':wk?(wk.done?(wk.chk?'Semaine '+wk.n+' : fait, bravo.':'Semaine '+wk.n+' : fait. Fais ton point de contrôle (2 min).'):'Semaine '+wk.n+' : '+wk.titre):''};
  }


  /* ---------- Portrait de coach et plan sur 6 semaines (offre coach sportif) ----------
     Construit par règles (aucune IA, rien d'envoyé) à partir des questionnaires notés terminés : points d'appui = unités les plus hautes, priorités = les plus basses
     qui ont des exercices ; plan = deux semaines par priorité (un exercice par semaine). Données dans store.__plan6 (privé : n'est pas transmis à l'accompagnant). */
  var SUP_SELF=['identitecoach','legitimecoach','competencescoach','cadrecoach','usurecoach','stylecoach','reactionscoach','projetcoach'];
  function supAutoOn(){return SUPFULL&&SUPI.offre==='super'&&(SUPI.autonomie===true||SUPI.csp===true)}
  /* 5.12.206 : « Parcours coach sportif » ouvert à un coach accompagné : ses tests s'ajoutent à sa pratique, résultats gardés chez lui comme les autres tests de pratique */
  function supSelfIds(){return SUPI.csp===true?SUP_SELF.concat(CS_SCORED.filter(function(t){return SUP_SELF.indexOf(t)<0})):SUP_SELF}
  var AT_SCORED=['checkup','forcementale','confiance','anxetat','sommeil','motivation','resilience','flow','perfectionnisme','equilibre'];
  function supScored(){return SUPCS?CS_SCORED:SUPAT?AT_SCORED:supSelfIds()}
  var CS_SCORED=['emotionssport','savoiretresport','autonomiesport','presencesport','efficacitesport','groupesport','chargesport','cadresport','parentssport','relationsport'];
  function supPool(){
    var out=[];supScored().forEach(function(tid){
      if(!TM.tests[tid]||!supAllowed(tid))return;var se=supCsDoneSe(tid);if(!se)return;
      var t=TM.resolve(TM.tests[tid],se),a=TM.analyze(t,se),lib=TM.exoLib(tid)||{};
      tmUnitsCR(t,a).forEach(function(u){if(u.norm!=null)out.push({t:tid,tt:t.title,id:u.id,label:u.label,norm:u.norm,level:u.level,ex:(lib[u.id]||[]).slice(0,2)})});
    });return out;
  }
  function supPortraitCoach(){
    var pool=supPool();if(!pool.length)return null;
    var asc=pool.slice().sort(function(a,b){return a.norm-b.norm}),desc=asc.slice().reverse();
    var forces=desc.filter(function(x){return x.level==='strong'}).slice(0,3);if(!forces.length)forces=desc.slice(0,2);
    var pri=asc.filter(function(x){return x.ex.length}).slice(0,3);
    return {forces:forces,pri:pri,n:pool.length,tests:supScored().filter(function(t){return TM.tests[t]&&supCsDoneSe(t)}).length};
  }
  function supPlan(){return store.__plan6||null}
  function supPlanWeek(p){return Math.min(6,Math.max(1,Math.floor((Date.now()-p.start)/(7*864e5))+1))}
  function supPlanBuild(P){
    var weeks=[];P.pri.forEach(function(p){[0,1].forEach(function(k){var e=p.ex[k]||p.ex[0];if(!e)return;weeks.push({n:weeks.length+1,t:p.t,label:p.label,titre:e.titre,duree:e.duree||'',consigne:e.consigne||'',objectif:e.objectif||'',redo:!p.ex[k],done:0})})});
    weeks=weeks.slice(0,6);while(weeks.length<6)weeks.push({n:weeks.length+1,t:'',label:'Consolider',titre:'Je refais l’exercice qui m’a le plus servi',duree:'10 min',consigne:'Choisis, parmi les exercices des semaines passées, celui qui t’a le plus aidé et refais-le en l’ajustant à ta situation de la semaine.',objectif:'Ancrer ce qui marche.',redo:true,done:0});
    var tl=[];P.pri.forEach(function(p){if(tl.indexOf(p.t)<0)tl.push(p.t)});store.__plan6={start:Date.now(),weeks:weeks,pri:P.pri.map(function(p){return p.label}),tests:tl};saveStore();
  }
  var CHK_PRAT=['Pas du tout','Un peu','Assez bien','Régulièrement'];
  function supIcsDate(d){function p(n){return (n<10?'0':'')+n}return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'T'+p(d.getHours())+p(d.getMinutes())+'00'}
  function supIcsText(t){return String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n')}
  function supPlanIcs(pl){
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Plan coach//FR','CALSCALE:GREGORIAN'],base=new Date(pl.start);base.setHours(9,0,0,0);
    function ev(day,title,desc){var d=new Date(base.getTime());d.setDate(d.getDate()+day);var e=new Date(d.getTime()+15*6e4);
      L.push('BEGIN:VEVENT','UID:'+envRand(16)+'@adnwin','DTSTAMP:'+supIcsDate(new Date())+'','DTSTART:'+supIcsDate(d),'DTEND:'+supIcsDate(e),'SUMMARY:'+supIcsText(title),'DESCRIPTION:'+supIcsText(desc),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+supIcsText(title),'TRIGGER:PT0M','END:VALARM','END:VEVENT')}
    pl.weeks.forEach(function(w,i){ev(i*7,'ADN Win : semaine '+w.n+' de mon plan',w.titre+' - '+w.consigne+' Puis mon point de contrôle de 2 minutes dans l\u2019appli.')});
    ev(49,'ADN Win : retest de mon parcours','Je refais mes questionnaires prioritaires pour voir ce qui a changé.');
    L.push('END:VCALENDAR');return L.join('\r\n');
  }
  function supPlanRetest(pl){
    var rows=[],tests=pl.tests||pl.weeks.map(function(w){return w.t}).filter(function(t,i,a){return t&&a.indexOf(t)===i});
    tests.forEach(function(tid){
      var l=supCsList(tid).filter(function(se){return supEntry(tid,se).complete});if(l.length<2)return;
      var a=l[0],b=l[l.length-1];if(+new Date(b.updatedAt||b.createdAt||0)<pl.start)return;
      var ta=TM.resolve(TM.tests[tid],a),tb=TM.resolve(TM.tests[tid],b),ua={};tmUnitsCR(ta,TM.analyze(ta,a)).forEach(function(u){if(u.norm!=null)ua[u.id]=u});
      tmUnitsCR(tb,TM.analyze(tb,b)).forEach(function(u){var o=ua[u.id];if(o&&u.norm!=null&&pl.pri.indexOf(u.label)>-1)rows.push({label:u.label,before:o.norm,after:u.norm})});
    });return {tests:tests,rows:rows};
  }
  function supPlanDue(pl){return Date.now()>=pl.start+42*864e5}
  function supChkHtml(w){
    if(!w.done)return '';
    if(w.chk)return '<p class="tm-mut">Point de contrôle : pratique « '+esc(CHK_PRAT[w.chk.prat-1]||'')+' », énergie '+esc(w.chk.ener)+' sur 5'+(w.chk.note?' · '+esc(w.chk.note):'')+'</p>';
    return '<details class="tm-desc" open><summary>Point de contrôle (2 min)</summary><label class="q" for="ck-p'+w.n+'">Cette semaine, j’ai pratiqué mon exercice</label><select id="ck-p'+w.n+'">'+CHK_PRAT.map(function(x,i){return '<option value="'+(i+1)+'">'+x+'</option>'}).join('')+'</select><label class="q" for="ck-e'+w.n+'">Mon énergie d’entraîneur cette semaine, de 1 à 5</label><select id="ck-e'+w.n+'">'+[1,2,3,4,5].map(function(i){return '<option value="'+i+'"'+(i===3?' selected':'')+'>'+i+'</option>'}).join('')+'</select><label class="q" for="ck-n'+w.n+'">Une chose que j’ai remarquée (facultatif, sans nom)</label><textarea id="ck-n'+w.n+'" maxlength="300" rows="2"></textarea><p><button type="button" class="act" data-pp="chk" data-w="'+w.n+'">Enregistrer</button></p></details>';
  }
  function supCycleClose(){
    var pl=supPlan(),pool=supPool(),snap={},cy=(store.__cycles=store.__cycles||[]);
    pool.forEach(function(x){snap[x.t+'/'+x.id]={label:x.label,norm:x.norm}});
    cy.push({id:envRand(8),start:pl?pl.start:supCycleStart()||Date.now(),end:Date.now(),pri:pl?pl.pri:[],done:pl?pl.weeks.filter(function(w){return w.done}).length:0,snap:snap});
    store.__plan6=null;store.__cycleStart=Date.now();saveStore();
  }
  function supHistoryHtml(){
    var cy=store.__cycles||[];if(!cy.length)return '';
    var keys=[],lab={};cy.forEach(function(c){Object.keys(c.snap||{}).forEach(function(k){if(keys.indexOf(k)<0){keys.push(k);lab[k]=c.snap[k].label}})});
    function d(c){return new Date(c.end).toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}
    var h='<h3>Mon historique de saison</h3><p class="tm-mut">Un point à chaque cycle clos. Repères pour voir ta trajectoire, pas des preuves.</p><table class="tm-tbl"><thead><tr><th>Thème</th>'+cy.map(function(c){return '<th>'+esc(d(c))+'</th>'}).join('')+(cy.length>1?'<th>Évolution</th>':'')+'</tr></thead><tbody>';
    keys.forEach(function(k){var v=cy.map(function(c){return c.snap&&c.snap[k]?c.snap[k].norm:null}),f=v.filter(function(x){return x!=null}),ev=f.length>1?f[f.length-1]-f[0]:null;
      h+='<tr><td>'+esc(lab[k])+'</td>'+v.map(function(x){return '<td>'+(x==null?'-':tmFmt(tmR1(x)))+'</td>'}).join('')+(cy.length>1?'<td>'+(ev==null?'-':Math.abs(ev)<0.5?'stable':(ev>0?'+':'')+tmFmt(tmR1(ev)))+'</td>':'')+'</tr>'});
    return h+'</tbody></table>';
  }
  function supTfIcs(){
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Temps forts//FR','CALSCALE:GREGORIAN'];
    supTempsForts().forEach(function(t){var e=new Date(t.date.getTime()+15*6e4);L.push('BEGIN:VEVENT','UID:'+envRand(16)+'@adnwin','DTSTAMP:'+supIcsDate(new Date()),'DTSTART:'+supIcsDate(t.date),'DTEND:'+supIcsDate(e),'RRULE:FREQ=YEARLY','SUMMARY:'+supIcsText('ADN Win : '+t.label.toLowerCase()+', nouveau cycle'),'DESCRIPTION:'+supIcsText('Je refais mon point de départ et je lance mon nouveau plan dans l’appli.'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+supIcsText('ADN Win : '+t.label),'TRIGGER:PT0M','END:VALARM','END:VEVENT')});
    L.push('END:VCALENDAR');return L.join('\r\n');
  }
  /* 5.12.169 : prochains rendez-vous fixés par l'accompagnant (téléconsultation et bilan, date et heure) ; rappel .ics en heure locale de l'appareil */
  function supRdvText(t){var m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(String(t||''));if(!m)return '';var d=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]);if(isNaN(d))return '';if(d.getTime()<Date.now()-36e5)return '';return d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+m[4]+'h'+m[5]}
  function supRdvIcs(kind){
    var mo=SUPI.mois||{},st=kind==='bilan'?(mo.bilan?mo.bilan+'T'+(mo.bilanH||'09:00'):''):(mo.tele||''),m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(st);if(!m)return;
    var d=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]),e=new Date(d.getTime()+(kind==='bilan'?60:45)*6e4),p=function(n){return ('0'+n).slice(-2)},loc=function(x){return x.getFullYear()+p(x.getMonth()+1)+p(x.getDate())+'T'+p(x.getHours())+p(x.getMinutes())+'00'};
    var ti=kind==='bilan'?'Mon bilan avec mon accompagnant':'Ma téléconsultation';
    supDownload(kind==='bilan'?'mon-bilan.ics':'ma-teleconsultation.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Rendez-vous//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+envRand(16)+'@adnwin','DTSTAMP:'+supIcsDate(new Date()),'DTSTART:'+loc(d),'DTEND:'+loc(e),'SUMMARY:'+supIcsText(ti),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+supIcsText(ti),'TRIGGER:-PT1H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n'));
  }
  function supDownload(name,text,mime){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:mime||'text/calendar'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
  /* ---------- Mes débriefs : débrief express répété, tendance sur la durée ---------- */
  function supDebTid(){return SUPCS?'expresssport':SUPAT?'expressathlete':'expresscoach'}
  function supDebList(d){d=d||supDebTid();return (TM.tests[d]?tmSorted(d):[]).filter(function(se){return !se.deleted&&supEntry(d,se).complete})}
  function supDebMean(se,d){var t=TM.resolve(TM.tests[d||supDebTid()],se),a=TM.analyze(t,se),u=tmUnitsCR(t,a).filter(function(x){return x.norm!=null});if(!u.length)return null;return {m:u.reduce(function(s,x){return s+x.norm},0)/u.length,u:u}}
  function supDebNote(d){d=d||supDebTid();var l=supDebList(d);if(!l.length)return '';if(l.length<3)return l.length+' débrief'+(l.length>1?'s':'')+' : la tendance apparaît dès 3.';var v=l.map(function(se){return supDebMean(se,d)}).filter(Boolean).map(function(x){return x.m});if(v.length<3)return '';var last=v.slice(-3),prev=v.slice(-6,-3);if(!prev.length)return l.length+' débriefs faits.';var df=avg(last)-avg(prev);return Math.abs(df)<0.5?'Tendance stable sur tes derniers matchs.':(df>0?'Tendance à la hausse':'Tendance à la baisse')+' sur tes derniers matchs.'}
  function avg(a){return a.reduce(function(s,x){return s+x},0)/a.length}
  function supTrendBlock(d,titre,lead,btn){
    var l=supDebList(d),h='<h3>'+esc(titre)+'</h3><p class="lead">'+esc(lead)+'</p><p><button type="button" class="act" data-new="'+d+'">'+esc(btn)+'</button></p>';
    if(l.length){
      var rows=l.slice(-12).map(function(se){return {d:new Date(se.updatedAt||se.createdAt||0),r:supDebMean(se,d)}}).filter(function(x){return x.r});
      if(rows.length){
        var ks=rows[rows.length-1].r.u.map(function(u){return u.id}),kl=rows[rows.length-1].r.u.map(function(u){return u.label});
        h+='<div style="overflow:auto"><table class="tm-tbl"><thead><tr><th>Date</th>'+kl.map(function(x){return '<th>'+esc(x)+'</th>'}).join('')+'<th>Moyenne</th></tr></thead><tbody>';
        rows.forEach(function(x){var g={};x.r.u.forEach(function(u){g[u.id]=u.norm});function c(k){return '<td>'+(g[k]==null?'-':tmFmt(tmR1(g[k])))+'</td>'}h+='<tr><td>'+x.d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+'</td>'+ks.map(c).join('')+'<td>'+tmFmt(tmR1(x.r.m))+'</td></tr>'});
        h+='</tbody></table></div><p class="tm-mut">'+esc(supDebNote(d)||'')+' Écart de moins d’un demi-point : simple bruit de mesure. Ce sont des repères, pas des preuves.</p>';
      }
    }else h+='<p class="tm-mut">Rien pour l’instant. Le premier prend quelques minutes.</p>';
    return h;
  }
  function supDebriefsPage(){
    var box=supFrame(),h='<section class="card sup-pt"><h2>'+(SUPAT?'Mon suivi':'Mes débriefs')+'</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>';
    if(SUPAT){
      h+=supTrendBlock('poulsathlete','Mon pouls de la semaine','Six affirmations, une minute, une fois par semaine. C’est la tendance qui compte.','Faire mon pouls');
      h+='<h3>Préparer ma visio</h3><p class="lead">Cinq minutes avant chaque séance à distance : ton accompagnant l’a sous les yeux au début.</p><p><button type="button" class="act" data-new="visioathlete">Préparer ma visio</button></p>';
      if(supSport()!=='cabinet')h+=supTrendBlock('expressathlete','Mon débrief après un match ou une séance','Six affirmations, 2 minutes, juste après.','Faire un débrief express');
    }else h+=supTrendBlock(supDebTid(),'',SUPCS?'Six affirmations après un match ou une séance, 2 minutes. Une passation seule dit peu : c’est la tendance qui compte.':'Six affirmations après une séance, 2 minutes. Une passation seule dit peu : c’est la tendance qui compte.','Faire un débrief express');
    h+=(SUPCS?'<p class="tm-mut">Pour un retour plus long, utilise « Débrief après un match ou une séance ».</p>':'')+'</section>';
    box.innerHTML=h;
    if(!SUPPG)box.querySelectorAll('[data-new]').forEach(function(bn){bn.onclick=function(ev){ev.stopPropagation();var se=tmCreate(bn.dataset.new);se.sport='coach';se.who='';saveStore();location.hash='#/t/'+bn.dataset.new+'/'+se.id}});
  }
  /* ---------- Le point du mois : une fiche courte par mois (offre coach sportif) ----------
     Contenu à fournir par Darius depuis sa veille : ajouter une entrée {m:'AAAA-MM',titre,duree,texte,etapes:[..],source} ; l'appli affiche la plus récente dont le mois est atteint.
     Les trois entrées ci-dessous sont des exemples de départ écrits par l'appli (niveau « À tester », à remplacer ou relire). Aucun conseil médical. */
  var CS_MOIS=[
    {m:'2026-10',titre:'Le premier mot après un match',duree:'5 min',texte:'Le premier mot à tes athlètes après un match marque la suite. Cette semaine, essaie de commencer par un fait observé plutôt que par un jugement.',etapes:['Avant le prochain match, choisis une phrase d’ouverture factuelle (« J’ai vu… »).','Dis-la en premier, avant toute consigne.','Le soir, note en une ligne ce que tu as remarqué chez tes athlètes.'],source:'Exemple de départ, à relire'},
    {o:'super',m:'2026-10',titre:'Le cadre de la première séance',duree:'10 min',texte:'Une première séance se joue en grande partie sur le cadre : ce que tu proposes, ce que tu ne fais pas, comment tu gères la confidentialité. Relis le tien cette semaine.',etapes:['Écris en trois phrases ce que tu dis au tout début d’une première séance.','Repère ce qui manque : durée, confidentialité, ce que le client peut attendre ou non.','Teste la version corrigée à ta prochaine première séance et note l’effet.'],source:'Exemple de départ, à relire'},
    {o:'super',m:'2026-11',titre:'Ce que je ne dis pas',duree:'10 min',texte:'Dans un accompagnement, ce qu’on évite de dire dit souvent quelque chose de notre propre confort. Une question à te poser après une séance difficile.',etapes:['Repère une séance où tu t’es retenu de dire quelque chose.','Écris ce que tu aurais pu dire et ce que tu craignais.','Choisis si tu en parles en accompagnement.'],source:'Exemple de départ, à relire'},
    {o:'super',m:'2026-12',titre:'Mon rituel de clôture',duree:'5 min',texte:'Un petit rituel après la dernière séance de la journée aide à ne pas ramener les histoires des clients chez toi.',etapes:['Choisis un geste simple (marcher cinq minutes, noter trois lignes, ranger ton bureau).','Fais-le après chaque journée de séances pendant une semaine.','Note si tu penses moins aux séances le soir.'],source:'Exemple de départ, à relire'},
    {o:'ath',m:'2026-10',titre:'Ma phrase de reprise',duree:'5 min',texte:'Après une erreur, ce que tu te dis compte plus que l’erreur. Choisis une phrase courte qui t’aide à repartir.',etapes:['Écris ce que tu te dis aujourd’hui après une erreur.','Remplace-le par une phrase de trois à cinq mots, calme et utile.','Utilise-la à ta prochaine séance et note si elle t’a aidé.'],source:'Exemple de départ, à relire'},
    {o:'ath',m:'2026-11',titre:'Mon rituel avant de commencer',duree:'5 min',texte:'Un petit rituel identique avant chaque séance ou compétition aide à entrer dans l’état voulu.',etapes:['Choisis trois gestes simples (respirer, boire, une phrase).','Fais-les dans le même ordre avant chaque séance cette semaine.','Note ce que tu as remarqué sur ton état.'],source:'Exemple de départ, à relire'},
    {o:'ath',m:'2026-12',titre:'Mes trois victoires de la semaine',duree:'5 min',texte:'Garder une trace de ce qui marche renforce la confiance mieux que repérer ce qui ne va pas.',etapes:['Chaque soir, note une chose que tu as bien faite.','En fin de semaine, relis tes trois meilleures.','Choisis-en une à refaire la semaine suivante.'],source:'Exemple de départ, à relire'},
    {m:'2026-12',titre:'Le bilan de mi-saison en 10 minutes',duree:'10 min',texte:'Une pause de fin d’année pour regarder ce qui marche, ce qui coince et ce que tu veux garder pour la reprise.',etapes:['Écris une chose que tu referais exactement pareil.','Écris une chose que tu changerais dès janvier.','Choisis un mot pour la deuxième partie de saison.'],source:'Exemple de départ, à relire'},
    {m:'2027-01',titre:'Une règle de groupe que tout le monde connaît',duree:'15 min',texte:'Une règle simple, dite avec les athlètes, tient mieux qu’une règle imposée. Choisis-en une seule et fais-la dire par le groupe.',etapes:['Propose deux ou trois règles possibles au groupe.','Laisse les athlètes choisir et reformuler la règle.','Rappelle-la en début de chaque séance pendant deux semaines.'],source:'Exemple de départ, à relire'}
  ];
  /* Fiche du moment : choisie par Darius pour chaque personne (champ `fiche` de l'accès), elle reste affichée tant qu'il n'en change pas. L'identifiant dérive de l'offre et du titre (même calcul dans practitioner-access.js). */
  function supFicheId(x){return 'f-'+(x.o||'cs')+'-'+String(x.titre).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)}
  function supMoisCur(){var od=SUPI.offre==='super'?'super':SUPAT?'ath':'';var l=CS_MOIS.filter(function(x){return od?x.o===od:!x.o});for(var n=0;n<l.length;n++)if(supFicheId(l[n])===SUPI.fiche)return l[n];return null}
  function supFicheKey(e){return supFicheId(e)+'|'+(SUPI.ficheAt||0)}
  function supMoisNote(){var e=supMoisCur();if(!e)return '';var d=(store.__mois||{})[supFicheKey(e)];return d?'Fait : '+e.titre+'.':'En ce moment : '+e.titre+' ('+e.duree+').'}
  /* ---------- Ma photo : redimensionnée ici (192 px, JPEG), déposée chiffrée comme les autres retours ; le praticien la range dans le dossier. ---------- */
  function supMyPhoto(){try{var x=localStorage.getItem(supKey('adnwin_sup_photo'))||'';return x.length<=200000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x)?x:''}catch(e){return ''}}
  function supPhotoPage(){
    var box=supFrame(),mine='';try{mine=localStorage.getItem(supKey('adnwin_sup_photo'))||''}catch(e){}
    box.innerHTML='<section class="card sup-pt"><h2>Ma photo</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p><p>Ta photo sert seulement à ton accompagnant pour reconnaître ton dossier. Elle est réduite sur ton appareil, puis transmise chiffrée. Elle n’est jamais affichée à d’autres personnes.</p>'+(SUPI.mineur?'<p class="tm-hint">Pour un mineur : la photo est envoyée avec l’accord du représentant légal.</p>':'')+'<p id="ph-prev">'+(mine?'<img alt="" src="'+mine+'" width="96" height="96" style="border-radius:50%;object-fit:cover">':'')+'</p><p><input type="file" id="ph-f" accept="image/*"></p><p><button type="button" class="act" id="ph-go" disabled>Envoyer ma photo</button> <span class="tm-mut" id="ph-st"></span></p></section>';
    var f=box.querySelector('#ph-f'),go=box.querySelector('#ph-go'),st=box.querySelector('#ph-st'),img='';
    if(!supCanSend()){st.textContent='Envoi impossible sur cet appareil.';f.disabled=true}
    f.onchange=function(){var file=f.files&&f.files[0];if(!file)return;var im=new Image(),url=URL.createObjectURL(file);
      im.onload=function(){URL.revokeObjectURL(url);var c=document.createElement('canvas'),m=Math.min(im.width,im.height);c.width=c.height=192;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,192,192);img=c.toDataURL('image/jpeg',0.75);box.querySelector('#ph-prev').innerHTML='<img alt="" src="'+img+'" width="96" height="96" style="border-radius:50%;object-fit:cover">';go.disabled=false;st.textContent=''};
      im.onerror=function(){URL.revokeObjectURL(url);st.textContent='Image illisible.'};im.src=url};
    go.onclick=function(){if(!img)return;go.disabled=true;st.textContent='Envoi…';
      /* la photo est gardée tout de suite sur l'appareil : elle remplace l'initiale en haut même si l'envoi échoue */
      try{localStorage.setItem(supKey('adnwin_sup_photo'),img)}catch(e){}
      supDeposit('photo',{v:1,kind:'photo',label:'Photo',at:new Date().toISOString(),img:img},String(Date.now())).then(function(){supPhotoPage();var s2=document.getElementById('ph-st');if(s2)s2.textContent='Transmise, chiffrée.'},function(){supPhotoPage();var s3=document.getElementById('ph-st');if(s3)s3.textContent='Photo enregistrée ici ; non transmise à ton accompagnant (hors ligne ?).'})};
  }
  function supMoisPage(){
    var box=supFrame(),e=supMoisCur(),h='<section class="card sup-pt"><h2>Ma fiche du moment</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>';
    if(!e)h+='<p class="tm-mut">Ton accompagnant n’a pas encore choisi de fiche pour toi. Elle apparaîtra ici.</p>';
    else{var done=(store.__mois||{})[supFicheKey(e)];
      h+='<h3>'+esc(e.titre)+'</h3><p class="tm-mut">'+esc(e.duree)+'</p><p>'+esc(e.texte)+'</p><ol>'+e.etapes.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol><p><label class="chk"><input type="checkbox" id="mois-ok"'+(done?' checked':'')+'> <span>Fait</span></label> <span class="tm-mut" id="mois-st"></span></p><p class="tm-hint">Elle reste là jusqu’à ce que ton accompagnant en choisisse une autre. Repère pour ta pratique, pas un avis médical. Si une situation te dépasse, parles-en à un professionnel.</p>'}
    h+='</section>';box.innerHTML=h;
    var c=box.querySelector('#mois-ok');if(c)c.onchange=function(){var kk=supFicheKey(e);store.__mois=store.__mois||{};if(c.checked)store.__mois[kk]=Date.now();else delete store.__mois[kk];saveStore();
      if(c.checked&&supCanSend()){var st=box.querySelector('#mois-st');supDeposit('f'+supRid(supFicheId(e)).slice(0,30),{v:1,kind:'fait',label:'Fiche faite : '+e.titre,at:new Date().toISOString(),titre:e.titre},String(Date.now())).then(function(){if(st)st.textContent='Transmis, chiffré.'},function(){if(st)st.textContent='Non transmis (hors ligne ?).'})}}
  }
  function supSelfNote(){var l=supSelfIds().filter(function(t){return TM.tests[t]&&supAllowed(t)}),d=l.filter(function(t){return supCsDoneSe(t)}).length;return d?d+' questionnaire'+(d>1?'s':'')+' fait'+(d>1?'s':'')+' sur '+l.length+' : ton portrait et ton plan.':'Fais le point sur ta pratique, sans ton accompagnateur.'}
  function supSelfList(){
    var l=supSelfIds().filter(function(t){return TM.tests[t]&&supAllowed(t)});if(!l.length)return '';
    return '<p class="lead">Pour avancer en autonomie : choisis un questionnaire, réponds en 10 à 15 minutes, puis lis ton portrait et ton plan ci-dessous. Rien n’est transmis.</p><ul>'+l.map(function(t){var T=TM.resolve(TM.tests[t],null),d=!!supCsDoneSe(t);return '<li><b>'+esc(T.title)+'</b> <span class="tm-mut">'+(d?'fait':'à faire')+'</span> <button type="button" class="sec tm-mini" data-new="'+t+'">'+(d?'Refaire':'Commencer')+'</button></li>'}).join('')+'</ul>';
  }
  /* ---------- « À faire maintenant » de l'athlète suivi (5.12.80, décision de Darius) ----------
     Plus de liste d'outils à utiliser seul : Darius envoie depuis le dossier un test à la fois, des carnets et des exercices (SUPI.af, gardé par le serveur).
     Après un test : accusé de réception seul (supAck), pas de synthèse. Le pouls de la semaine, le débrief et la visio restent dans « Mon suivi ». */
  var AT_SUIVI=['poulsathlete','expressathlete','visioathlete'];
  function supFaits(){store.__faits=store.__faits||{};return store.__faits}
  /* 5.12.128 : protocole en autonomie (SUPI.pq, tenu par le serveur) : où en est la personne, et retour rédigé après chaque test */
  function supPqView(){
    var q=SUPI.pq;if(!q)return null;
    var et='Étape '+(Math.min(q.i+1,q.n))+' sur '+q.n+(q.nom&&q.st!=='fini'?' : '+q.nom:''),info='',rl=false,d=function(t){return new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})};
    if(q.st==='wait')info='Bien reçu. Ton accompagnant prépare son retour : l’étape suivante s’ouvrira ensuite.';
    else if(q.st==='next')info=q.next&&q.next>Date.now()?'Étape terminée. La suivante'+(q.suite?' (« '+q.suite+' »)':'')+' s’ouvrira le '+d(q.next)+'.':'L’étape suivante est prête.';
    else if(q.st==='pause')info='Ton programme est en pause. Ton accompagnant va revenir vers toi.';
    else if(q.st==='fini'){et='Programme terminé';info='Bravo pour ce chemin. Ton accompagnant fera le point avec toi.'}
    if(SUPI.__pqStale)rl=true;
    return {titre:q.titre,etape:et,info:info,reload:rl};
  }
  /* retour rédigé à partir de l'analyse de l'appli : court, en phrases simples, sans note brute ni alerte */
  function supAutoRetour(tid,se){
    var t=TM.resolve(TM.tests[tid],se),a;try{a=TM.analyze(t,se)}catch(e){return ''}
    if(!a||(a.alerts&&a.alerts.length))return '';
    var S=(a.sections||[]).filter(function(x){return x&&x.mean!=null&&x.title}),dimT=function(x){return String(x.title).replace(/\s+/g,' ').trim()};
    if(!S.length)return '';
    var low=function(x){return String(x).charAt(0).toLowerCase()+String(x).slice(1)},list=function(L){L=L.map(function(x){return '« '+low(dimT(x))+' »'});return L.length>1?L.slice(0,-1).join(', ')+' et '+L[L.length-1]:L[0]};
    if(t.neutral){var top=S.slice().sort(function(x,y){return y.mean-x.mean}).slice(0,2);return '<p>Ce qui ressort le plus de tes réponses : '+esc(list(top))+'. Ce n’est ni bien ni mal : c’est ta façon de fonctionner, et ton accompagnant s’en servira pour adapter votre travail.</p>'}
    var hi=S.filter(function(x){return x.mean>=7}).sort(function(x,y){return y.mean-x.mean}).slice(0,2),lo=S.filter(function(x){return x.mean<5}).sort(function(x,y){return x.mean-y.mean}).slice(0,2),h='';
    if(hi.length)h+='<p><b>Tes appuis.</b> '+esc(list(hi))+' ressort'+(hi.length>1?'ent':'')+' comme '+(hi.length>1?'des points solides':'un point solide')+'. C’est sur '+(hi.length>1?'eux':'lui')+' que tu peux t’appuyer dans les semaines qui viennent.</p>';
    if(lo.length){h+='<p><b>Ce qui mérite ton attention.</b> '+esc(list(lo))+' '+(lo.length>1?'demandent':'demande')+' un peu plus de travail. Ce n’est pas un défaut : c’est la piste la plus utile pour progresser.</p>';
      var G=(typeof TM_GUIDES!=='undefined'?TM_GUIDES:(window.TM_GUIDES||{}))[tid],dm=G&&G.dims&&G.dims[lo[0].id],ex=null;
      try{var X=(typeof TM_EXO_DEF!=='undefined'?TM_EXO_DEF:(window.TM_EXO_DEF||{}))[tid];if(X){var L=X[lo[0].id]||[];ex=L[0]||null}}catch(e){}
      if(ex&&ex.titre)h+='<p><b>Une piste concrète.</b> '+esc(ex.titre)+(ex.duree?' ('+esc(ex.duree)+')':'')+(ex.objectif?' : '+esc(String(ex.objectif).replace(/\{\{[^}]*\}\}/g,'').trim())+(/[.!?]$/.test(String(ex.objectif).trim())?'':'.'):'.')+'</p>';
      else if(dm&&dm.piste)h+='<p><b>Une piste concrète.</b> '+esc(dm.piste)+'</p>';
      if(dm&&dm.question)h+='<p><b>Une question à garder en tête.</b> '+esc(dm.question)+'</p>'}
    if(!hi.length&&!lo.length)h+='<p>Tes réponses sont plutôt équilibrées, sans point qui se détache nettement.</p>';
    return h;
  }
  function supTodoData(){
    var af=SUPI.af||{},out={test:null,carnets:[],exos:[],msg:typeof af.m==='string'?af.m:'',comp:null,pq:supPqView()},fd=function(t){return t?new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):''};
    if(af.t&&TM.tests[af.t.id]&&supAllowed(af.t.id)){
      var id=af.t.id,since=new Date(af.t.at).toISOString().slice(0,10),recent=tmSorted(id).filter(function(se){return String(se.date||'')>=since}),se=recent.slice().reverse().find(function(x){return supEntry(id,x).complete})||recent[recent.length-1],T=TM.resolve(TM.tests[id],se||null);
      var st='start',href='',at='';
      if(se){var c=supEntry(id,se),sid='t'+supRid(se.id);if(c.complete&&supSentText(sid,String(se.updatedAt||''))){st='sent';at=fd(supSentAt(sid))}else if(c.complete){st='ready';href='#/t/'+id+'/'+se.id+'/resultat'}else if(!c.empty){st='resume';href='#/t/'+id+'/'+se.id+'/reprendre'}else{st='resume';href='#/t/'+id+'/'+se.id}
        if(st==='sent')href='#/t/'+id+'/'+se.id}
      out.test={id:id,title:T.title,dur:String(TM.tests[id].duration||''),state:st,href:href,sentAt:at,canSend:supCanSend()};
    }
    (Array.isArray(af.c)?af.c:[]).forEach(function(c){if(!window.carnetSendable||!window.carnetSendable(c.id))return;var n=(store.__carnets||[]).filter(function(e){return !e.deleted&&e.k===c.id}).length,ls=(store.__carSentK||{})[c.id];out.carnets.push({id:c.id,title:window.carnetTitle(c.id),n:n,last:ls?fd(ls):''})});
    if(af.e&&/^\d{4}-\d{2}-\d{2}$/.test(af.e.d||'')){var ed=new Date(af.e.d+'T12:00:00'),t0=new Date();t0=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate(),12);var J=Math.round((ed-t0)/864e5);out.comp={title:String(af.e.t||'Compétition'),date:ed.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),j:J}}
    var F=supFaits();
    (Array.isArray(af.x)?af.x:[]).forEach(function(x){var key=x.k+':'+x.id,l=(F[key]||[]).filter(function(t){return t>=(x.at||0)});out.exos.push({key:key,kind:x.k,title:x.t,dur:x.d||'',when:x.q||'',steps:Array.isArray(x.b)?x.b:[],obj:x.o||'',phrase:x.f||'',resp:x.r&&window.respOpenAt?x.r+'/'+(x.m||5):'',n:l.length,last:l.length?fd(l[l.length-1]):''})});
    return out;
  }
  function supAck(box,tid,se){
    var T=TM.resolve(TM.tests[tid],se),c=supEntry(tid,se);
    box.innerHTML='<section class="card sup-pt" id="sup-ack"><h2>'+(c.complete?'Merci':'Presque fini')+'</h2>'+(c.complete?'<p class="lead">Tes réponses à « '+esc(T.title)+' » partent chez ton accompagnant, chiffrées : lui seul peut les lire. Il en parlera avec toi lors de votre prochain échange.</p>':'<p class="lead">Il reste des réponses à compléter avant l’envoi à ton accompagnant.</p>')+(c.complete&&SUPI.pq?(function(){var R=supAutoRetour(tid,se);return R?'<div class="box" style="margin:10px 0"><h3 style="margin-top:0">Ton retour</h3>'+R+'<p class="tm-mut" style="margin:6px 0 0">Ce retour est tiré de tes réponses. Ton accompagnant les lira en détail et en reparlera avec toi.</p></div>':''})()+'<p class="tm-mut">Ta prochaine étape apparaîtra dans « À faire maintenant ».</p>':'')+'<div id="sup-delivery"></div><p class="actions"><a class="act" href="#/">Retour à mon espace</a> <a class="sec" href="#/t/'+esc(tid)+'/'+esc(se.id)+(c.complete?'':'/reprendre')+'">'+(c.complete?'Modifier mes réponses':'Reprendre')+'</a></p></section>';
    supResultSend(box,tid,se);
  }
  /* 5.12.124 : exercice d'imagerie : deux notes de 0 à 10 (netteté et contrôle de l'image) demandées à « Je l'ai fait », envoyées avec le dépôt ; « Passer » marque l'exercice fait sans note. */
  function supImgAsk(x,done,cancel){
    var m=supModal(),opts='<option value="">Choisir</option>'+[0,1,2,3,4,5,6,7,8,9,10].map(function(n){return '<option value="'+n+'">'+n+'</option>'}).join('');
    m.host.innerHTML='<div class="modal-box"><h3>'+esc(x.t)+'</h3><p class="tm-hint">Deux notes sur ton image, de 0 (pas du tout) à 10 (parfaitement). Elles aident ton accompagnant à suivre tes progrès.</p>'+
      '<label class="q" for="im-n">Netteté de l’image : la voyais-tu clairement ?</label><select id="im-n">'+opts+'</select>'+
      '<label class="q" for="im-c" style="margin-top:10px">Contrôle de l’image : faisait-elle ce que tu voulais ?</label><select id="im-c">'+opts+'</select>'+
      '<p id="im-st" class="tm-hint" role="status"></p><div class="actions" style="margin:12px 0 0"><button type="button" class="act" id="im-ok">Valider</button><button type="button" class="sec" id="im-skip">Passer</button><button type="button" class="sec" id="im-no">Annuler</button></div></div>';
    m.host.querySelector('#im-no').onclick=function(){m.close();cancel()};
    m.host.querySelector('#im-skip').onclick=function(){m.close();done(null)};
    m.host.querySelector('#im-ok').onclick=function(){var a=m.host.querySelector('#im-n').value,b=m.host.querySelector('#im-c').value;if(a===''||b===''){m.host.querySelector('#im-st').textContent='Choisis les deux notes, ou « Passer ».';return}m.close();done({n:+a,c:+b})};
    var f=m.host.querySelector('#im-n');if(f)f.focus();
  }
  function supExoDone(key,btn){
    var x=((SUPI.af||{}).x||[]).filter(function(y){return y.k+':'+y.id===key})[0]||(SUPAT&&store.__boite&&store.__boite[key])||null;if(!x)return;
    if(x.im)supImgAsk(x,function(im){supExoSave(key,x,im,btn)},function(){if(btn)btn.disabled=false});
    else supExoSave(key,x,null,btn);
  }
  function supRedrawAfterDone(){var hh=(location.hash||'').replace(/^#\/?/,'');if(hh==='progres'&&pdjOn())supPdjProg();else renderLanding()}
  function supExoSave(key,x,im,btn){
    function again(){if(btn&&btn.isConnected)btn.disabled=false}
    var F=supFaits();(F[key]=F[key]||[]).push(Date.now());F[key]=F[key].slice(-60);saveStore();
    var msg='Bravo, c’est noté.',dep={v:1,kind:'fait',xid:key,titre:x.t,label:'Exercice fait : '+x.t,at:new Date().toISOString()};if(im)dep.im=im;
    if(supCanSend())supDeposit('x'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),dep,String(Date.now())).then(function(){supRedrawAfterDone();again();supTodoMsg('Bravo : ton accompagnant le saura.')},function(){supRedrawAfterDone();again();supTodoMsg('C’est noté sur cet appareil ; non transmis pour le moment (hors ligne ?).')});
    else{supRedrawAfterDone();again();supTodoMsg(msg)}
  }
  /* 5.12.171 : « Avant notre séance » / « Un mot » : dépôt chiffré kind 'mot' ; l'accompagnant le lit dans le dossier (Ses mots) et dans « Ma préparation » */
  function supMotSend(sub){
    var t=document.getElementById('sup-mot-txt'),m=document.getElementById('sup-mot-msg'),b=document.getElementById('sup-mot-go'),say=function(x){if(m)m.textContent=x},tx=t?String(t.value||'').trim():'';
    if(SUPI.apercu){say('Aperçu en lecture seule : rien n’est envoyé.');return}
    if(!tx){say('Écris d’abord ton message.');return}
    if(!supCanSend()){say('Envoi impossible ici : ouvre ton espace avec ton lien personnel.');return}
    sub=sub==='avant'?'avant':'mot';if(b)b.disabled=true;say('Envoi…');
    supDeposit('m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),{v:1,kind:'mot',sub:sub,label:sub==='avant'?'Avant notre séance':'Un mot',txt:tx.slice(0,1000),at:new Date().toISOString()},String(Date.now())).then(function(){if(t)t.value='';if(b)b.disabled=false;say('Envoyé. Ton accompagnant le lira avant votre prochaine séance.')},function(e){if(b)b.disabled=false;say(e&&e.message==='plein'?'Trop d’envois pour le moment : réessaie plus tard.':'Non envoyé (hors ligne ?) : ton texte est gardé ici, réessaie.')})
  }
  function supTodoMsg(t){var m=document.getElementById('sup-todo-msg');if(m)m.textContent=t||''}
  function supCarGo(k){
    if(!window.carnetsRemote)return;var title=window.carnetTitle(k);
    window.carnetsRemote(k,{send:function(ents){return supDeposit('c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),{v:1,kind:'carnet',ck:k,ents:ents,label:'Carnet : '+title,at:new Date().toISOString()},String(Date.now())).catch(function(e){throw new Error(e&&e.message==='plein'?'plein':'http')})},
      last:function(key){return (store.__carSentK||{})[key]||''},mark:function(key,m){(store.__carSentK=store.__carSentK||{})[key]=m},close:function(){renderLanding()}});
  }
  function supPortraitPage(){
    var box=supFrame(),P=supPortraitCoach(),pl=supPlan(),h='<section class="card sup-pt"><h2>'+(SUPCS?'Mon portrait de coach':SUPAT?'Mon portrait d’athlète':'Ma pratique de coach')+'</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>'+(SUPPG?'':supSelfList());
    if(!P)h+='<p class="lead">Ton portrait apparaîtra dès que tu auras terminé au moins un questionnaire'+(SUPCS?' du parcours (hors point de départ)':'')+'</p>';
    else{
      h+='<p class="lead">Fait à partir de '+P.tests+' questionnaire'+(P.tests>1?'s':'')+' terminé'+(P.tests>1?'s':'')+'. Ce sont des repères pour réfléchir, pas un jugement.</p><h3>Ce qui t’appuie</h3><ul>';
      P.forces.forEach(function(x){h+='<li><b>'+esc(x.label)+'</b> <span class="tm-mut">('+esc(x.tt)+')</span></li>'});
      h+='</ul><h3>Ce qui mérite ton attention</h3>';
      if(P.pri.length){h+='<ul>';P.pri.forEach(function(x){h+='<li><b>'+esc(x.label)+'</b> <span class="tm-mut">('+esc(x.tt)+')</span></li>'});h+='</ul><p class="tm-mut">Un seul point à la fois : on commence par le premier.</p>'}
      else h+='<p class="tm-mut">Rien d’urgent pour l’instant : continue le parcours.</p>';
      h+='<h3>Mon plan sur 6 semaines</h3>';
      if(!pl)h+=P.pri.length?'<p class="tm-mut">Un exercice par semaine, deux semaines par priorité.</p><p><button type="button" class="act" data-pp="build">Créer mon plan</button></p>':'';
      else{
        var cur=supPlanWeek(pl);
        h+='<p class="tm-mut">Commencé le '+new Date(pl.start).toLocaleDateString('fr-FR')+' · semaine '+cur+' sur 6.</p><ol class="sup-weeks">';
        pl.weeks.forEach(function(w){
          h+='<li class="'+(w.done?'done':w.n===cur?'now':'')+'"><b>Semaine '+w.n+' · '+esc(w.titre)+'</b> <span class="tm-mut">'+esc(w.label)+(w.duree?' · '+esc(w.duree):'')+'</span><p>'+esc(w.consigne)+'</p>'+(w.objectif?'<p class="tm-mut">But : '+esc(w.objectif)+'</p>':'')+'<label class="chk"><input type="checkbox" data-pp="done" data-w="'+w.n+'"'+(w.done?' checked':'')+'> <span>Fait</span></label>'+supChkHtml(w)+'</li>'});
        h+='</ol><p><button type="button" class="sec" data-pp="ics">Ajouter les rappels à mon agenda (.ics)</button> <button type="button" class="sec" data-pp="build">Refaire mon plan</button></p>';
        var R=supPlanRetest(pl);h+='<h3>Retest et évolution</h3>';
        if(R.rows.length){h+='<table class="tm-tbl"><thead><tr><th>Priorité</th><th>Avant</th><th>Maintenant</th><th>Évolution</th></tr></thead><tbody>';R.rows.forEach(function(r){var d=r.after-r.before;h+='<tr><td>'+esc(r.label)+'</td><td>'+tmFmt(tmR1(r.before))+'</td><td>'+tmFmt(tmR1(r.after))+'</td><td>'+(Math.abs(d)<0.5?'stable':(d>0?'+':'')+tmFmt(tmR1(d)))+'</td></tr>'});h+='</tbody></table><p class="tm-mut">Une évolution de moins d’un demi-point est un simple bruit de mesure. Ce sont des repères, pas des preuves.</p>'}
        else h+='<p class="tm-mut">'+(supPlanDue(pl)?'Le plan est terminé : refais tes questionnaires prioritaires pour voir ce qui a changé.':'À partir de la semaine 7, refais tes questionnaires prioritaires pour voir ce qui a changé.')+'</p>';
        if(supPlanDue(pl)||R.rows.length){h+='<p>';R.tests.forEach(function(t){if(TM.tests[t])h+='<button type="button" class="sec tm-mini" data-new="'+t+'">Refaire : '+esc(TM.resolve(TM.tests[t],null).title)+'</button> '});h+='</p>'}
      }
    }
    h+=P&&pl&&(supPlanDue(pl)||pl.weeks.every(function(w){return w.done}))?'<p><button type="button" class="act" data-pp="close">Clore ce cycle et préparer le suivant</button></p><p class="tm-mut">Ton portrait du moment est archivé dans ton historique, puis le parcours repart avec un nouveau point de départ.</p>':'';
    h+=supHistoryHtml()+'<h3>Les temps forts de la saison</h3><p class="tm-mut">Avant-saison, mi-saison, fin de saison : à chacun, un nouveau cycle (point de départ, plan, retest). '+esc(supTempsForts().map(function(t){return t.label+' : '+t.date.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}).join(' · '))+'.</p><p><button type="button" class="sec" data-pp="tfics">Ajouter les temps forts à mon agenda (.ics)</button></p>';
    h+='<p class="tm-hint">Si une situation te dépasse (fatigue extrême, détresse, conflit grave), parles-en à un professionnel de santé ou à une personne de confiance : ce plan ne remplace pas un avis médical ou psychologique.</p></section>';
    box.innerHTML=h;
    box.onclick=function(ev){var nb=ev.target.closest('[data-new]');if(nb&&!SUPPG){ev.stopPropagation();var ns=tmCreate(nb.dataset.new);ns.sport='coach';ns.who='';saveStore();location.hash='#/t/'+nb.dataset.new+'/'+ns.id;return}var b=ev.target.closest('[data-pp]');if(!b)return;
      if(b.dataset.pp==='chk'&&supPlan()){var n=+b.dataset.w,w=supPlan().weeks[n-1];if(w){w.chk={at:Date.now(),prat:+box.querySelector('#ck-p'+n).value||1,ener:+box.querySelector('#ck-e'+n).value||3,note:box.querySelector('#ck-n'+n).value.replace(/[\u0000-\u001f<>]/g,' ').trim().slice(0,300)};saveStore();supPortraitPage()}return}
      if(b.dataset.pp==='ics'&&supPlan()){supDownload('mon-plan-6-semaines.ics',supPlanIcs(supPlan()));return}
      if(b.dataset.pp==='tfics'){supDownload('mes-temps-forts.ics',supTfIcs());return}
      if(b.dataset.pp==='close'&&supPlan()){if(!confirm('Clore ce cycle ? Ton portrait du moment est archivé dans ton historique et le parcours repart avec un nouveau point de départ. Tes questionnaires précédents restent consultables.'))return;supCycleClose();location.hash='#/';return}
      if(b.dataset.pp==='build'){if(supPlan()&&!confirm('Refaire ton plan ? Ton plan actuel et tes cases cochées seront remplacés.'))return;var Q=supPortraitCoach();if(Q&&Q.pri.length){supPlanBuild(Q);supPortraitPage()}}};
    box.onchange=function(ev){var b=ev.target.closest('[data-pp="done"]');if(!b||!supPlan())return;var w=supPlan().weeks[+b.dataset.w-1];if(w){w.done=b.checked?Date.now():0;saveStore();supPortraitPage()}};
  }

  function supMsg(t){var m=document.getElementById('sup-msg');if(m)m.textContent=t||''}
  /* ---------- 5.12.159 (décision de Darius) : menus de l'espace des coachs ----------
     Tableau de bord, Mes athlètes, Tests, Le terrain, Groupes, Outils, Mon suivi. Ordinateur : en haut ; tablette : à gauche ; téléphone : en bas avec « Plus ».
     Au niveau fiche, les menus réservés à l'accès complet restent visibles, grisés, et renvoient vers l'abonnement. L'espace de l'athlète suivi garde sa page unique. */
  function supNavOn(){return !SUPPAR&&(!SUPAT||SUPFULL)}
  function supCab(){return SUPAT&&supSport()==='cabinet'}
  function supBackHref(){if(!supNavOn())return '#/';var a=supNavActive(supH0());return a==='suivi'?'#/suivi':a==='terrain'?'#/terrain':'#/'}
  function supH0(){return (location.hash||'').replace(/^#\/?/,'').split('/')[0]}
  function supOnLanding(hh){hh=String(hh||'');if(SUPAT&&(hh==='documents'||hh==='programme'||hh==='suivi'))return true;hh=hh.split('/')[0];return hh===''||hh==='tests'||hh==='terrain'||hh==='athletes'||hh==='boite'||hh==='suivi'||hh==='abonnement'}
  function supView(){var h=supH0();if(SUPAT)return h==='documents'?'docs':h==='programme'||h==='suivi'?h:'today';return h==='tests'||h==='athletes'||h==='terrain'||h==='boite'||h==='suivi'||h==='abonnement'?h:'home'}
  function supTerrainOn(){return SUPFULL&&(supCoachOn()||supCarOn()||supPjOn())}
  function supPjSigN(){if(!supPjOn())return 0;var n=0;try{supPjEnv().forEach(function(e){if(supPjSig(e).length)n++})}catch(err){}return n}
  function supNavActive(h){
    if(SUPAT){if(h==='messages')return 'messages';if(h==='progres')return 'progres';if(h==='terrain'||h==='courbes')return 'terrain';if(h==='documents')return 'docs';if(h==='programme')return 'programme';if(h==='suivi'||h==='debriefs'||h==='photo')return 'suivi';return 'today'}
    if(h==='t'||h==='tests')return 'tests';if(h==='athletes')return 'athletes';if(h==='terrain'||h==='pdjc'||h==='pdjg')return 'terrain';
    if(h==='groupes')return 'groupes';if(h==='boite'||h==='outils')return 'boite';
    if(['suivi','trame','probleme','documents','debriefs','mois','portrait','photo'].indexOf(h)>-1)return 'suivi';return 'home'}
  function supNavProps(){
    if(SUPAT)return supAthNav();
    var sup=!SUPCS,it=[{id:'home',label:'Tableau de bord',href:'#/'}],sig=SUPFULL?supPjSigN():0;
    if(sup)it.push({id:'athletes',label:'Mes athlètes',href:'#/athletes',locked:!SUPFULL});
    it.push({id:'tests',label:'Tests',href:'#/tests'});
    if(sup||supTerrainOn())it.push({id:'terrain',label:'Le terrain',href:'#/terrain',locked:!SUPFULL,badge:sig});
    if(SUPI.groupes!==false)it.push({id:'groupes',label:'Groupes',href:'#/groupes',locked:!SUPFULL});
    it.push({id:'boite',label:'Outils',href:'#/boite'});
    it.push({id:'suivi',label:'Mon suivi',href:'#/suivi'});
    var ini=String(SUPI.nom||'').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0).toUpperCase()}).join('');
    return {items:it,active:supNavActive(supH0()),phone:it.slice(0,4).map(function(x){return x.id}),bell:sig+SUPRECVN,initials:ini,search:supFindList(it),searchHint:supCoachOn()?'Un athlète, un test, un outil…':'Un test, un outil…'};
  }
  /* 5.12.160 (décision de Darius) : menus de l'athlète suivi (« My Mental Training ») et du client du cabinet (« Mon espace »).
     Un menu sans contenu ouvert par Darius n'apparaît pas (Mes progrès, Le terrain). */
  function pdjDueNow(){if(!pdjOn())return false;try{return !!PDJ.due(SUPI.af.pj,PDJ.ymd(),pdjList())&&!pdjToday()}catch(e){return false}}
  function supAthNav(){
    var it=[{id:'today',label:'Aujourd’hui',href:'#/',badge:pdjDueNow()?1:0}],nd=(supADocsProps()||[]).filter(function(d){return d.isNew}).length;
    if(pdjOn()||pdjExos().length)it.push({id:'progres',label:'Mes progrès',href:'#/progres'});
    if(pdjOn())it.push({id:'terrain',label:supCab()?'Au quotidien':'Le terrain',href:'#/terrain'});
    if(supMsgOn())it.push({id:'messages',label:'Messages',href:'#/messages',badge:SUPMSGN});
    it.push({id:'docs',label:'Mes documents',href:'#/documents',badge:nd});
    it.push({id:'programme',label:'Mon programme',href:'#/programme'});
    it.push({id:'suivi',label:'Mon suivi',href:'#/suivi'});
    var ini=String(SUPI.nom||'').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0).toUpperCase()}).join('');
    return {items:it,active:supNavActive(supH0()),phone:it.slice(0,4).map(function(x){return x.id}),bell:nd+SUPMSGN+(pdjDueNow()?1:0),initials:ini,search:supFindList(it),searchHint:'Un document, un outil, un menu…'};
  }
  /* 5.12.161 : recherche des menus (rien n'est envoyé) : menus, athlètes, tests, outils, documents */
  function supFindList(items){
    var o=items.filter(function(x){return !x.locked}).map(function(x){return {label:x.label,kind:'Menu',href:x.href}});
    try{
      if(SUPAT){
        (supADocsProps()||[]).forEach(function(d){o.push({label:d.title,kind:'Document · '+d.kind,href:d.pdf?'#/documents':'#/documents/'+d.s})});
        if(pdjOn()||pdjExos().length)pdjExos().forEach(function(x){o.push({label:x.t,kind:'Outil · Mes progrès',href:'#/progres'})});
        [['Mon mois','#/programme'],['Mes courbes',pdjOn()?'#/terrain':''],['Ma photo','#/photo'],['Mes débriefs','#/debriefs']].forEach(function(x){if(x[1])o.push({label:x[0],kind:'Page',href:x[1]})});
        return o;
      }
      if(supCoachOn())supCoachs().forEach(function(c){o.push({label:c.rep,kind:'Athlète'+(SPORTS[c.sport]?' · '+SPORTS[c.sport].label:''),href:'#/choisir/'+encodeURIComponent(c.id)})});
      if(!SUPCS){o.push({label:'Ma trame',kind:'Mon suivi',href:'#/trame'},{label:'Mes problématiques',kind:'Mon suivi',href:'#/probleme'},{label:'Mes documents',kind:'Mon suivi',href:'#/documents'})}
      o.push({label:'Ma photo',kind:'Mon suivi',href:'#/photo'});
      if(SUPFULL)supOutilsOk().forEach(function(x){o.push({label:x.titre,kind:'Outil · Boîte à outils',href:'#/outils/'+encodeURIComponent(x.id)})});
      o.push({label:'Respiration guidée',kind:'Outil',href:'#/boite'});
      supTests().forEach(function(id){var t=TM.tests[id];if(t)o.push({label:TM.resolve(t,null).title,kind:'Test',href:'#/cherche/'+encodeURIComponent(TM.resolve(t,null).title)})});
    }catch(e){}
    return o;
  }
  function supDash(){
    var cur=supCoachCur(),now=Date.now();
    return {athletes:supCoachOn()?supCoachs().length:0,pending:(store.__envois||[]).filter(function(e){return !e.car&&!e.pj&&e.st==='attente'&&e.exp>now}).length,signals:SUPFULL?supPjSigN():0,cur:cur?{rep:cur.rep,label:SPORTS[cur.sport]?SPORTS[cur.sport].label:''}:null,terrain:supTerrainOn()};
  }
    function supFrame(){
    var ui=window.ADNCoach;ui.release(SUPAPP);SUPAPP.replaceChildren();
    ui.coachShell(SUPAPP,{nav:supNavOn()?supNavProps():undefined,header:{name:SUPI.nom||'',offer:SUPI.offre||'super',parent:SUPPAR,cabinet:SUPAT&&!SUPPAR&&supSport()==='cabinet',full:SUPFULL,expires:SUPI.exp,photo:supMyPhoto()},disclosure:supDisclosure(),warning:SUPFULL&&!supCanSend()?(SUPI.key?(SUPPAR?'Le chiffrement est indisponible ici. Ouvrez votre lien en HTTPS dans Chrome ou Safari. Vos brouillons sont conservés.':'Le chiffrement est indisponible ici. Ouvre ton lien en HTTPS dans Chrome ou Safari. Tes brouillons sont conservés.'):(SUPPAR?'Ce lien est trop ancien pour transmettre vos réponses. Demandez un nouveau lien à votre accompagnant ; vos brouillons sont conservés.':'Ce lien est trop ancien pour transmettre tes réponses. Demande un nouveau lien à ton accompagnant ; tes brouillons sont conservés.')):''});
    SUPAPP.classList.toggle('sup-navon',supNavOn());document.documentElement.style.setProperty('--appbar-offset','0px');supBox=document.getElementById('sup-view');bkStatus();return supBox;
  }


  /* ---------- Portrait et compte rendu au nom du coach (niveau complet) ----------
     Texte construit par règles à partir de l'analyse du moteur (aucune IA, rien d'envoyé). Pas de portrait pour les tests à réponses écrites,
     ni pour ceux qui portent une alerte ou des items sensibles (noAI) : la lecture se fait avec le coach, jamais en document remis. */
  var SUP_SIGN=supKey('adnwin_sup_sign');
  function supSign(){var o={};try{o=JSON.parse(localStorage.getItem(SUP_SIGN)||'{}')||{}}catch(e){}return {nom:String(o.nom==null?(SUPI.nom||''):o.nom).trim(),titre:String(o.titre||'').trim()}}
  function supSetSign(k,v){var o=supSign();o[k]=String(v||'').slice(0,60);try{localStorage.setItem(SUP_SIGN,JSON.stringify(o))}catch(e){}}
  function supPortrait(t,a){
    if(t.textOnly||t.alerts||(a.alerts&&a.alerts.length)||a.items.some(function(i){return i.noAI}))return null;
    var U=tmUnits(t,a).filter(function(x){return x.norm!=null&&!(t.sections||[]).some(function(c){return c.id===x.id&&c.noCR})});
    if(U.length<2)return null;
    var asc=U.slice().sort(function(x,y){return x.norm-y.norm}),desc=asc.slice().reverse(),f=desc.filter(function(x){return x.level==='strong'}).slice(0,3),none=!f.length;
    if(none)f=desc.slice(0,2);
    var low=asc[0],tens=low.level!=='strong'?asc.filter(function(x){return x.level==='weak'}).slice(0,2):[];
    if(!tens.length&&low.level!=='strong')tens=[low];
    var mv=[],lab=function(id){var u=U.filter(function(x){return x.id===id})[0];return u?u.label:(a.byId&&a.byId[id]?TM.chartLabel(a.byId[id]):'')};
    if(a.evolution)a.evolution.items.forEach(function(x){if(x.delta!=null&&Math.abs(x.delta)>=0.5&&lab(x.id))mv.push({label:lab(x.id),prev:x.prev,cur:x.cur,delta:x.delta})});
    mv.sort(function(x,y){return Math.abs(y.delta)-Math.abs(x.delta)});mv=mv.slice(0,4);
    return {forces:f,none:none,tens:tens,mv:mv,since:a.evolution?a.evolution.date:null,units:asc.slice().reverse(),qs:(a.sessionQuestions||[]).filter(function(q){return q.q})};
  }

  function supCrMd(t,se,P){
    var g=supSign(),s=supSport(),o=['# Mon portrait : '+t.title,'',[g.nom,g.titre].filter(Boolean).join(', ')+((g.nom||g.titre)?' · ':'')+(tmDate(se.date)||'')+(SPORTS[s]?' · '+SPORTS[s].label:''),''];
    o.push(P.none?'## Ce qui tient le mieux en ce moment':'## Ce qui est déjà solide','');
    P.forces.forEach(function(x){o.push('- **'+x.label+'** : '+TM_LVL_ATH[x.level])});
    if(P.tens.length){o.push('','## Ce qui mérite de l\'attention','');P.tens.forEach(function(x){o.push('- **'+x.label+'** : '+TM_LVL_ATH[x.level])});
      o.push('','## Par où commencer','','On peut commencer par **'+P.tens[0].label+'** : un seul point à la fois, avec des gestes simples à répéter avant la prochaine séance.')}
    if(P.mv.length){o.push('','## Ce qui a bougé depuis le '+tmDate(P.since),'');P.mv.forEach(function(x){o.push('- **'+x.label+'** : '+tmFmt(tmR1(x.prev))+' -> '+tmFmt(tmR1(x.cur))+' ('+(x.delta>0?'+':'')+tmFmt(x.delta)+')')})}
    o.push('','## Tous tes résultats','','| Domaine | Note sur 10 | Lecture |','| --- | --- | --- |');
    P.units.forEach(function(x){o.push('| '+x.label+' | '+tmFmt(tmR1(x.norm))+' | '+TM_LVL_ATH[x.level]+' |')});
    o.push('','> Ce document est un support de travail pour notre échange. Il décrit ta perception du moment : ce n\'est ni un diagnostic ni une évaluation de ta valeur.');
    return o.join('\n');
  }
  function supGuideMd(t,se,P){
    var o=['# Guide d\'entretien : '+t.title,'',(supSign().nom?supSign().nom+' · ':'')+(tmDate(se.date)||'')+' (pour moi, à ne pas remettre)',''];
    if(P.tens.length)o.push('## À explorer en priorité','',P.tens.map(function(x){return '- '+x.label}).join('\n'),'');
    o.push('## Questions pour l\'entretien','');
    if(P.qs.length)P.qs.forEach(function(q){o.push('- **'+q.label+'** : '+q.q)});
    else P.tens.forEach(function(x){o.push('- **'+x.label+'** : Dans quelles situations récentes cela s\'est-il vu ? Qu\'est-ce qui a aidé, même un peu ?')});
    o.push('','## À rappeler','','Ce sont des pistes d\'échange, pas des conclusions : l\'athlète reste l\'expert de son vécu.');
    return o.join('\n');
  }


  /* ---------- Offre athlète suivi : parcours, tests, comptes rendus (niveau complet) ---------- */
  /* Carte « Mon mois » (offre athlète suivi) : prochain bilan, message de l'éditeur, tests ouverts ce mois-ci et faits ou non */






  /* ---------- Carnet de suivi hebdomadaire des athlètes (5.12.31) ----------
     Offres coach mental (niveau complet) et coach sportif, outil « outilsuivi » ouvert par Darius. Le coach envoie à un athlète (un repère, jamais un nom) le carnet
     « Suivi de la semaine » (complet ou court) par un lien ; l'athlète le remplit sur son téléphone (page /repondre/), ses notes partent chiffrées (clé dans le lien,
     jamais lue par le serveur) ; le coach les relève ici (boîte à dépôts multiples, 30 jours, 60 envois), elles sont rangées par athlète (champ cid) dans store.__carnets.
     Rien n'est transmis à l'accompagnant ni à l'IA. Le moteur du carnet est celui de l'appli (carnets.js) ; l'athlète répond à ce qu'il veut, le carnet est reçu même incomplet. */
  window.__carnScope=function(){if(SUPAT)return null;var c=supCoachCur();return c?c.id:'__none'};
  function supCarOn(){return !!(SUPFULL&&window.carnetsOpen&&window.carnetTitle&&!SUPAT)}
  function supCarMsg(t){var m=document.getElementById('sup-car-msg');if(m)m.textContent=t||''}
  function supCarLink(e){
    var p={i:e.id,k:e.k,t:e.t,s:e.s||'',m:e.m?1:0,a:'car'};if(e.exp)p.e=e.exp;
    return location.origin+'/repondre/#/r/'+envB64u(new TextEncoder().encode(JSON.stringify(p)));
  }
  function supCarShow(e){
    var m=supModal();
    window.ADNCoach.shareLink(m.host,{url:supCarLink(e),message:'Bonjour,\n\nVoici ton carnet de la semaine, à remplir sur ton téléphone ou ton ordinateur. Tes notes restent sur ton appareil ; quand tu veux, tu les envoies : elles sont chiffrées et je suis le seul à pouvoir les lire. Tu réponds à ce que tu veux.\n',team:false,count:0,days:SEND_DAYS,phone:'',mail:'',onClose:m.close});
  }
  window.envoiCarnet=function(key){
    var c=supCoachCur();
    if(!c){supCarMsg('Choisis d’abord un athlète.');return}
    if(!window.crypto||!crypto.subtle){supCarMsg('Chiffrement indisponible ici : ouvre la page en HTTPS dans Chrome ou Safari.');return}
    if(navigator.onLine===false){supCarMsg('Pas de connexion : l’envoi par lien demande internet.');return}
    var m=supModal();
    window.ADNCoach.createLink(m.host,{title:window.carnetTitle(key),carnet:true,subject:'coache',days:SEND_DAYS,group:'',modes:[],choice:null,onClose:m.close,onSubmit:async function(opt){
      if(opt.major===null)throw new Error('Indique si l’athlète est majeur.');
      if(!opt.consent)throw new Error('Coche l’accord de l’athlète.');
      if(opt.major===false&&!confirm('Pour un athlète mineur, l’accord écrit d’un représentant légal est nécessaire avant d’envoyer ce lien. L’as-tu obtenu ?'))throw new Error('Recueille d’abord l’accord du représentant légal.');
      var open=(store.__envois||[]).filter(function(x){return x.st==='attente'&&x.exp>Date.now()}).length;
      if(open>=20)throw new Error('20 liens sont déjà ouverts : relève ou annule des envois avant d’en créer.');
      var e={id:envRand(16),k:envRand(32),rt:envRand(24),t:key,a:'car',car:1,s:c.sport||'',m:opt.major,at:new Date().toISOString(),exp:Date.now()+SEND_DAYS*864e5,st:'attente',n:60,cnt:0,got:[],rep:c.rep,cid:c.id};
      var hash=await envSha(e.rt),r=await envFetch('POST',e.id,{body:{h:hash,n:60}});
      if(!r.ok)throw new Error('Échec : '+(r.status===503?'service non configuré':r.status===429?'trop de liens créés en peu de temps, réessaie dans quelques minutes':'erreur '+r.status));
      (store.__envois=store.__envois||[]).push(e);saveStore();m.close();supCarShow(e);supList();
    }});
  };
  /* Relève des carnets : lit chaque boîte ouverte, déchiffre ici, range les notes dans le dossier de l'athlète (cid), puis efface chaque dépôt lu. */
  var SUPCARBUSY=false;
  function supCarPoll(){
    var pend=(store.__envois||[]).filter(function(e){return e.car&&e.st==='attente'});
    if(SUPCARBUSY||!pend.length||navigator.onLine===false||!window.crypto||!crypto.subtle||!window.carnetMerge)return Promise.resolve(0);
    SUPCARBUSY=true;var n=0,chain=Promise.resolve(),st0=store;
    pend.forEach(function(e){chain=chain.then(function(){
      if(e.exp<Date.now()){e.st='expiré';return}
      return envFetch('GET',e.id,{tok:e.rt}).then(function(r){
        if(r.status===404){e.st='expiré';return}
        if(!r.ok)return;
        return r.json().then(function(o){
          var c2=Promise.resolve();e.got=e.got||[];
          ((o&&o.items)||[]).forEach(function(it){c2=c2.then(function(){
            if(e.got.indexOf(it.x)>-1)return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
            return envDec(e.k,it).then(function(d){
              if(store!==st0)return;
              if(d&&d.a==='car'&&d.k===e.t)window.carnetMerge(d.ents,e.t,{cid:e.cid});
              e.got.push(it.x);e.cnt=(e.cnt||0)+1;e.last=Date.now();n++;
              return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
            }).catch(function(){});
          })});
          return c2;
        });
      }).catch(function(){});
    })});
    return chain.then(function(){SUPCARBUSY=false;saveStore();return n},function(){SUPCARBUSY=false;return 0});
  }
  window.envoiPollNow=function(){return supCarPoll()};
  /* 5.12.209 : test demandé par l'accompagnateur (un à la fois, avec son mot), en tête du tableau de bord et de la liste des tests */
  function supTodoCard(){
    var old=document.getElementById('sup-todo');if(old)old.remove();
    var td=SUPI.todo;if(!td||td.done||SUPAT)return;
    var hh=(location.hash||'').replace(/^#\/?/,'').split('/')[0];if(hh!==''&&hh!=='tests')return;
    var host=document.getElementById('sup-view');if(!host||!host.parentNode||!TM.tests[td.id])return;
    var ttl=td.id;try{ttl=TM.resolve(TM.tests[td.id],null,'coach').title||td.id}catch(e){}
    var d=document.createElement('section');d.id='sup-todo';d.className='card';d.style.margin='12px 0';
    d.innerHTML='<h2 style="margin:0 0 6px;font-size:1.05rem">À faire maintenant</h2><p style="margin:0 0 6px">Ton accompagnateur te demande de faire : <b>'+tmEsc(ttl)+'</b>.</p>'+(td.m?'<p style="margin:0 0 8px">'+tmEsc(td.m)+'</p>':'')+'<div class="actions"><button type="button" class="act" id="sup-todo-go">Faire ce test</button></div><p class="tm-mut" style="font-size:.85rem;margin:6px 0 0">Quand il est terminé, envoie-le à ton accompagnateur depuis sa page de résultat.</p>';
    host.parentNode.insertBefore(d,host);
    document.getElementById('sup-todo-go').onclick=function(){var se=tmCreate(td.id);se.sport='coach';se.who='';saveStore();location.hash='#/t/'+td.id+'/'+se.id}
  }
  function supCarCard(){
    if(!supCarOn())return;
    var old=document.getElementById('sup-car');if(old)old.remove();
    var host=document.getElementById('sup-view');if(!host||!host.parentNode)return;
    var cur=supCoachCur(),l=supCoachs().slice().sort(function(a,b){return String(a.rep).localeCompare(String(b.rep))});
    var env=(store.__envois||[]).filter(function(e){return e.car&&(!cur||e.cid===cur.id)}).sort(function(a,b){return a.at<b.at?1:-1}).slice(0,6);
    var nb=cur?(store.__carnets||[]).filter(function(x){return !x.deleted&&x.cid===cur.id&&(x.k==='suivi'||x.k==='suivic')}).length:0;
    var d=document.createElement('section');d.id='sup-car';d.className='card';d.style.margin='12px 0';
    d.innerHTML='<h2 style="margin:0 0 6px;font-size:1.05rem">Suivi de la semaine de tes athlètes</h2>'+
      '<p style="margin:0 0 8px">Envoie à un athlète un carnet à remplir chaque semaine sur son téléphone. Il répond à ce qu’il veut ; tu reçois ses notes chiffrées, que toi seul peux lire. Il faut l’accord de l’athlète, et celui d’un représentant légal s’il est mineur. Un lien reste ouvert 30 jours : renouvelle-le chaque mois.</p>'+
      '<label for="sup-car-sel" style="display:block;font-weight:600;margin:6px 0 4px">Athlète</label><select id="sup-car-sel" style="min-height:44px;width:100%;box-sizing:border-box">'+(cur?'':'<option value="">Choisir un athlète</option>')+l.map(function(c){return '<option value="'+tmEsc(c.id)+'"'+(cur&&c.id===cur.id?' selected':'')+'>'+tmEsc(c.rep)+'</option>'}).join('')+'</select>'+
      '<div style="display:flex;gap:8px;margin:8px 0;flex-wrap:wrap"><input id="sup-car-new" type="text" maxlength="40" placeholder="Nouveau repère (initiales ou numéro, jamais un nom)" aria-label="Nouveau repère" style="flex:1;min-width:180px;min-height:44px;box-sizing:border-box"><button type="button" class="act" data-sup-car="add">Ajouter</button></div>'+
      (cur?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"><button type="button" class="act" data-sup-car="send" data-k="suivi">Envoyer le carnet complet (environ 10 min)</button><button type="button" class="act" data-sup-car="send" data-k="suivic">Envoyer le carnet court (environ 5 min)</button></div>'+
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"><button type="button" class="act" data-sup-car="poll">Relever les retours</button><button type="button" class="act" data-sup-car="view">Voir les retours ('+nb+')</button></div>':'')+
      env.map(function(e){var st=e.st==='attente'&&e.exp<Date.now()?'expiré':e.st;return '<div style="font-size:13px;margin:3px 0">'+tmEsc(window.carnetTitle(e.t))+' · '+tmEsc(new Date(e.at).toLocaleDateString('fr-FR'))+' · '+(st==='attente'?'lien ouvert':'lien expiré')+' · '+(e.cnt||0)+' envoi'+((e.cnt||0)>1?'s':'')+' reçu'+((e.cnt||0)>1?'s':'')+'</div>'}).join('')+
      '<p id="sup-car-msg" role="status" style="margin:6px 0 0;font-size:13px"></p>';
    host.parentNode.insertBefore(d,host.nextSibling);
    d.addEventListener('change',function(ev){if(ev.target.id==='sup-car-sel'&&ev.target.value)supCoachSelect(ev.target.value)});
    d.addEventListener('click',function(ev){
      var b=ev.target.closest&&ev.target.closest('[data-sup-car]');if(!b)return;var a=b.dataset.supCar;
      if(a==='add'){var rep=String((document.getElementById('sup-car-new')||{}).value||'').trim().slice(0,40);if(!rep){supCarMsg('Écris un repère.');return}
        var ex=supCoachs().filter(function(c){return String(c.rep).toLowerCase()===rep.toLowerCase()})[0];
        if(ex){supCoachSelect(ex.id);return}
        var c={id:envRand(8),rep:rep,sport:''};supCoachs().push(c);supCoachSelect(c.id);return}
      if(a==='send'){window.envoiCarnet(b.dataset.k);return}
      if(a==='poll'){supCarMsg('Vérification…');supCarPoll().then(function(n){supCarCard();supCarMsg(n?n+' envoi'+(n>1?'s':'')+' relevé'+(n>1?'s':'')+'.':'Rien de nouveau pour l’instant.')});return}
      if(a==='view'){window.carnetsOpen({only:['suivi','suivic'],readonly:true})}
    });
  }
  /* ---------- 5.12.155 : point du jour des athlètes du coach accompagné (niveau complet) ----------
     Lien durable par athlète (boîte « pj » : 60 jours après la dernière relève, renouvelée à chaque relève), réglage dans le lien ; l'athlète remplit sur /repondre/,
     chaque point part chiffré (clé dans le lien) ; le coach relève ici, range dans store.__pdjc[cid], calcule les signaux sur son appareil. Darius ne voit rien de ces réponses. */
  function supPjOn(){return !!(SUPFULL&&!SUPAT&&window.PDJ)}
  function supPjEnv(cid){return (store.__envois||[]).filter(function(e){return e.pj&&e.st==='attente'&&(!cid||e.cid===cid)})}
  function supPjList(cid){var m=store.__pdjc||(store.__pdjc={});return m[cid]||(m[cid]=[])}
  function supPjLink(e){var p={i:e.id,k:e.k,a:'pdj',s:e.s||'',m:e.m?1:0,u:1,p:{q:e.q,f:e.f,s:e.sn||['douleur'],at:e.atMs||0}};return location.origin+'/repondre/#/r/'+envB64u(new TextEncoder().encode(JSON.stringify(p)))}
  function supPjShow(e){var m=supModal();window.ADNCoach.shareLink(m.host,{url:supPjLink(e),message:'Bonjour,\n\nVoici ton point du jour : 30 secondes, les jours prévus, sur ton téléphone. Tes réponses partent chiffrées : je suis le seul à pouvoir les lire. Ajoute la page à ton écran d’accueil pour la retrouver.\n',team:false,count:0,days:60,phone:'',mail:'',onClose:m.close})}
  function supPjMsg(t){var x=document.getElementById('sup-pj-msg');if(x)x.textContent=t||''}
  var SUPPJBUSY=false;
  function supPjPoll(){
    var pend=supPjEnv();if(SUPPJBUSY||!pend.length||navigator.onLine===false||!window.crypto||!crypto.subtle)return Promise.resolve(0);
    SUPPJBUSY=true;var n=0,chain=Promise.resolve(),st0=store;
    pend.forEach(function(e){chain=chain.then(function(){
      return envFetch('GET',e.id,{tok:e.rt}).then(function(r){
        if(r.status===404||r.status===410){e.st='expiré';return}if(!r.ok)return;e.exp=Date.now()+60*864e5;
        return r.json().then(function(o){var c2=Promise.resolve();
          ((o&&o.items)||[]).forEach(function(it){c2=c2.then(function(){return envDec(e.k,it).then(function(d){
            if(store!==st0)return;var x=d&&d.a==='pdj'&&d.e;
            if(x&&/^\d{4}-\d{2}-\d{2}$/.test(String(x.d))&&x.v&&typeof x.v==='object'){var L=supPjList(e.cid),v={};Object.keys(x.v).forEach(function(k){if(PDJ.ITEMS[k]&&typeof x.v[k]==='number'&&x.v[k]>=0&&x.v[k]<=10)v[k]=x.v[k]});
              var en={id:String(x.id||'').slice(0,40),d:x.d,at:String(x.at||''),v:v,m:String(x.m||'').slice(0,300),upd:String(x.upd||'')},i=L.findIndex(function(y){return y.id===en.id||y.d===en.d});
              if(i<0)L.push(en);else if((L[i].upd||'')<=en.upd)L[i]=en;e.cnt=(e.cnt||0)+1;e.last=Date.now();n++}
            return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){})}).catch(function(){})})});
          return c2})}).catch(function(){})})});
    return chain.then(function(){SUPPJBUSY=false;saveStore();return n},function(){SUPPJBUSY=false;return 0});
  }
  function supPjGroups(){var o=[];supPjEnv().forEach(function(e){if(e.g&&o.indexOf(e.g)<0)o.push(e.g)});return o.sort()}
  /* 5.12.158 : vue d'équipe du coach (même groupe, 3 athlètes au moins) : moyenne par question et par jour sur 14 jours (dès 3 réponses), membres en signal, sans calcul ailleurs que sur son appareil */
  function supPjTeam(g){
    var E=supPjEnv().filter(function(e){return e.g===g}),t=PDJ.ymd(),from=PDJ.add(t,-13),days={},ids=[],sig=[];
    E.forEach(function(e){PDJ.items({q:e.q},{min:e.m===false}).forEach(function(id){if(ids.indexOf(id)<0)ids.push(id)});
      PDJ.points(supPjList(e.cid)).filter(function(x){return x.d>=from}).forEach(function(x){var o=days[x.d]||(days[x.d]={});Object.keys(x.v).forEach(function(id){(o[id]=o[id]||[]).push(x.v[id])})});
      var sg=supPjSig(e);if(sg.length)sig.push({rep:e.rep,text:sg.map(function(z){return z.text}).join(' ; ')})});
    var L=Object.keys(days).sort().map(function(d){var v={};Object.keys(days[d]).forEach(function(id){var a=days[d][id];if(a.length>=3)v[id]=Math.round(a.reduce(function(p,q){return p+q},0)/a.length*10)/10});return {d:d,v:v,m:''}});
    return {n:E.length,ids:ids,L:L,sig:sig,from:from,t:t};
  }
  function supPjTeamPage(g){
    var box=supFrame();PDJ.css();var T=supPjTeam(g),h='<section class="card sup-pt"><h2>Vue d’équipe « '+tmEsc(g)+' »</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>';
    if(T.n<3)h+='<p>'+T.n+' athlète'+(T.n>1?'s':'')+' de ce groupe avec un point du jour : il en faut 3 au moins pour une moyenne.</p>';
    else{h+='<p class="tm-mut">'+T.n+' athlètes · moyenne du groupe sur 14 jours (un jour compte dès 3 réponses) · chiffre = moyenne des 7 derniers jours. Les athlètes n’en voient rien.</p>';
      h+=T.sig.length?'<h3>En signal</h3><ul>'+T.sig.map(function(x){return '<li><b>'+tmEsc(x.rep)+'</b> : '+tmEsc(x.text)+'</li>'}).join('')+'</ul>':'<p>Aucun athlète en signal.</p>';
      T.ids.forEach(function(id){var it=PDJ.ITEMS[id],w=T.L.filter(function(e){return e.d>PDJ.add(T.t,-7)&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});
        h+='<div class="pdj-row"><h4>'+tmEsc(it.n)+'<small>'+(w.length?String(Math.round(w.reduce(function(p,q){return p+q},0)/w.length*10)/10).replace('.',','):'—')+'</small></h4>'+PDJ.curve(T.L,id,T.from,T.t,{h:48,label:it.n+' : moyenne du groupe'})+'</div>'})}
    box.innerHTML=h+'</section>';
  }
  function supPjSeen(){return store.__pdjcSeen||(store.__pdjcSeen={})}
  function supPjSig(e){var L=supPjList(e.cid),seen=supPjSeen(),now=Date.now();return PDJ.signals({q:e.q,f:e.f,at:e.atMs},L,{min:e.m===false}).filter(function(x){var k=e.cid+'|'+x.key,q=seen[e.cid+'|q|'+x.type+'|'+(x.item||'')];return !seen[k]&&!(q&&now-q.at<3*864e5&&!(x.dev&&q.dev!=null&&x.dev>q.dev+0.5))})}
  function supPjCard(){
    if(!supPjOn())return;var old=document.getElementById('sup-pj');if(old)old.remove();
    var host=document.getElementById('sup-car')||document.getElementById('sup-view');if(!host||!host.parentNode)return;PDJ.css();
    var cur=supCoachCur(),act=supPjEnv(),rows=[];
    act.forEach(function(e){var c=supCoachs().filter(function(x){return x.id===e.cid})[0],sig=supPjSig(e);if(sig.length)rows.push({e:e,rep:c?c.rep:'?',sig:sig})});
    rows.sort(function(a,b){return a.sig[0].rank-b.sig[0].rank});
    var d=document.createElement('section');d.id='sup-pj';d.className='card';d.style.margin='12px 0';
    var h='<h2 style="margin:0 0 6px;font-size:1.05rem">Point du jour de tes athlètes</h2>';
    if(act.length){h+='<div style="margin:0 0 8px"><b>À regarder aujourd’hui</b>'+(rows.length?rows.map(function(x){return '<div style="border-top:1px solid var(--line,#dde);padding:6px 0"><b>'+tmEsc(x.rep)+'</b><ul style="margin:4px 0;padding-left:18px">'+x.sig.map(function(z){return '<li'+(z.type===1?' style="font-weight:600"':'')+'>'+tmEsc(z.text)+'</li>'}).join('')+'</ul><div class="actions" style="margin:4px 0 0;flex-wrap:wrap"><a class="sec tm-mini" href="#/pdjc/'+encodeURIComponent(x.e.cid)+'">Voir ses réponses</a><button type="button" class="sec tm-mini" data-sup-pj="seen" data-cid="'+tmEsc(x.e.cid)+'">J’ai vu, je m’en occupe</button></div></div>'}).join(''):'<p style="margin:4px 0">Tout va bien pour '+act.length+' athlète'+(act.length>1?'s':'')+'.</p>')+'</div>'}
    var GG=supPjGroups();if(GG.length)h+='<div class="actions" style="flex-wrap:wrap;margin:0 0 8px">'+GG.map(function(g){var n=supPjEnv().filter(function(e){return e.g===g}).length;return '<a class="sec tm-mini" href="#/pdjg/'+encodeURIComponent(g)+'">Vue d’équipe « '+tmEsc(g)+' » ('+n+')</a>'}).join('')+'</div>';
    h+='<p style="margin:0 0 8px">Un point de 30 secondes que ton athlète remplit les jours prévus. Tu vois ses courbes et des signaux calculés sur ton appareil : l’appli signale, tu décides. Il faut son accord, et celui d’un représentant légal s’il est mineur. Le lien reste ouvert tant que tu relèves ses réponses (au moins une fois tous les 60 jours).</p>';
    if(cur){var ce=supPjEnv(cur.id)[0];h+=ce?'<div class="actions" style="flex-wrap:wrap"><a class="act" href="#/pdjc/'+encodeURIComponent(cur.id)+'">Voir le point du jour de '+tmEsc(cur.rep)+'</a><button type="button" class="sec" data-sup-pj="link">Copier son lien</button></div>':'<button type="button" class="act" data-sup-pj="new">Proposer un point du jour à '+tmEsc(cur.rep)+'</button>'}
    else h+='<p class="tm-mut">Choisis un athlète'+(supNavOn()?' dans <a href="#/athletes">Mes athlètes</a>':' (carte ci-dessus)')+' pour lui proposer un point du jour.</p>';
    h+='<details style="margin-top:8px"><summary>Lire un point du jour et en parler avec son athlète</summary><ul style="padding-left:18px">'
      +'<li>Regarde la tendance, jamais un seul chiffre. Un point bas isolé est normal.</li><li>Commence l’échange par ce qu’il a écrit, pas par ses notes : « Tu as écrit… ».</li><li>Montre que tu le lis : c’est ce qui l’aide à continuer (« j’ai vu que tu dormais mal depuis mardi »).</li><li>Un silence n’est pas une faute : demande simplement comment il va.</li><li>Un mot inquiétant (envie d’arrêter, de disparaître, blessure) : parle-lui de vive voix ; si ça dépasse ton rôle, oriente vers un médecin, le 3114 ou le 15, et parles-en à ton accompagnateur.</li><li>Douleur : oriente vers le kiné ou le médecin, sans conseil sur le geste.</li></ul></details>';
    d.innerHTML=h+'<p id="sup-pj-msg" role="status" style="margin:6px 0 0;font-size:13px"></p>';
    host.parentNode.insertBefore(d,host.nextSibling);
    d.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-sup-pj]');if(!b)return;var a=b.dataset.supPj,c=supCoachCur();
      if(a==='new'&&c){supPjNew(c);return}
      if(a==='link'&&c){var e=supPjEnv(c.id)[0];if(e)supPjShow(e);return}
      if(a==='seen'){var e2=supPjEnv(b.dataset.cid)[0];if(!e2)return;var m=supPjSeen(),now=Date.now();supPjSig(e2).forEach(function(z){m[e2.cid+'|'+z.key]=now;m[e2.cid+'|q|'+z.type+'|'+(z.item||'')]={at:now,dev:z.dev==null?null:z.dev}});saveStore();supPjCard();supPjStat();return}});
  }
  function supPjNew(c){
    if(!window.crypto||!crypto.subtle){supPjMsg('Chiffrement indisponible ici : ouvre la page en HTTPS dans Chrome ou Safari.');return}
    if(navigator.onLine===false){supPjMsg('Pas de connexion : la création du lien demande internet.');return}
    var m=supModal(),lib=Object.keys(PDJ.ITEMS);
    m.host.innerHTML='<div class="modal-box"><h3>Point du jour de '+tmEsc(c.rep)+'</h3>'
      +'<fieldset style="border:0;padding:0;margin:0 0 10px"><legend class="q">Fréquence</legend>'+Object.keys(PDJ.FREQ).map(function(f){return '<label style="display:block;margin:4px 0"><input type="radio" name="pj-f" value="'+f+'"'+(f==='3'?' checked':'')+'> '+tmEsc(PDJ.FREQ[f])+'</label>'}).join('')+'</fieldset>'
      +'<fieldset style="border:0;padding:0;margin:0 0 10px"><legend class="q">Questions (6 au plus), de 0 à 10</legend>'+lib.map(function(id){var it=PDJ.ITEMS[id];return '<label style="display:block;margin:4px 0"><input type="checkbox" data-pj-q="'+id+'"'+(PDJ.DEF.indexOf(id)>=0?' checked':'')+'> <b>'+tmEsc(it.n)+'</b> <span class="tm-mut">« '+tmEsc(PDJ.label(id,{}))+' »'+(PDJ.NOT_MIN[id]?' (pas pour un mineur)':'')+'</span></label>'}).join('')+'</fieldset>'
      +'<fieldset style="border:0;padding:0;margin:0 0 10px"><legend class="q">L’athlète est</legend><label style="margin-right:12px"><input type="radio" name="pj-m" value="1"> majeur</label><label><input type="radio" name="pj-m" value="0"> mineur</label></fieldset>'
      +'<label class="q" for="pj-g">Équipe ou groupe (facultatif, pour la vue d’équipe)</label><input id="pj-g" type="text" maxlength="40" list="pj-gl" placeholder="Ex. : U18" style="width:100%;box-sizing:border-box;margin:0 0 10px"><datalist id="pj-gl">'+supPjGroups().map(function(g){return '<option value="'+tmEsc(g)+'">'}).join('')+'</datalist>'
      +'<label style="display:block;margin:0 0 10px"><input type="checkbox" id="pj-ok"> J’ai l’accord de l’athlète (et, s’il est mineur, l’accord écrit d’un représentant légal) pour ce suivi.</label>'
      +'<p class="tm-hint">Ses réponses à la question douleur restent hors de ses courbes. Sous chaque point : « Ce point n’est pas lu en temps réel. En cas de détresse : 3114 ; en urgence : 15 ou 112. »</p>'
      +'<p id="pj-st" class="tm-hint" role="status"></p><div class="actions"><button type="button" class="act" id="pj-go">Créer le lien</button><button type="button" class="sec" id="pj-no">Annuler</button></div></div>';
    m.host.querySelector('#pj-no').onclick=m.close;
    m.host.querySelector('#pj-go').onclick=async function(){
      var H=m.host,st=H.querySelector('#pj-st'),q=[].slice.call(H.querySelectorAll('[data-pj-q]')).filter(function(x){return x.checked}).map(function(x){return x.dataset.pjQ}),f=(H.querySelector('input[name="pj-f"]:checked')||{}).value||'3',mm=H.querySelector('input[name="pj-m"]:checked');
      if(!mm){st.textContent='Indique si l’athlète est majeur ou mineur.';return}if(!H.querySelector('#pj-ok').checked){st.textContent='Coche l’accord.';return}
      if(!q.length||q.length>6){st.textContent='Choisis de 1 à 6 questions.';return}
      var major=mm.value==='1';if(!major)q=q.filter(function(id){return !PDJ.NOT_MIN[id]});if(!q.length){st.textContent='Choisis au moins une question permise pour un mineur.';return}
      if(supPjEnv().length>=50){st.textContent='50 athlètes au plus ont un point du jour ouvert.';return}
      var e={id:envRand(16),k:envRand(32),rt:envRand(24),a:'pdj',pj:1,q:q,f:f,sn:['douleur'],s:c.sport||supSport()||'',m:major,at:new Date().toISOString(),atMs:Date.now(),exp:Date.now()+60*864e5,st:'attente',cnt:0,rep:c.rep,cid:c.id,g:String((H.querySelector('#pj-g')||{}).value||'').trim().slice(0,40)};
      this.disabled=true;var hash=await envSha(e.rt),r=await envFetch('POST',e.id,{body:{h:hash,pj:1}}).catch(function(){return {ok:false,status:0}});this.disabled=false;
      if(!r.ok){st.textContent='Échec : '+(r.status===503?'service non configuré':r.status===429?'trop de liens créés en peu de temps, réessaie plus tard':'réseau ou erreur '+r.status);return}
      (store.__envois=store.__envois||[]).push(e);saveStore();m.close();supPjShow(e);supList()};
  }
  /* 5.12.156 (décision de Darius) : quatre chiffres d'usage envoyés à l'accompagnateur, sans aucun contenu ni repère (CGU, article 5) ; au plus toutes les 12 heures, ou dès qu'ils changent */
  function supPjStat(){
    if(!supPjOn()||SUPI.apercu)return;var act=supPjEnv(),now=Date.now(),got=0,exp=0,o=0,t=0,seen=supPjSeen();
    act.forEach(function(e){var rt=PDJ.rate({q:e.q,f:e.f,at:e.atMs},supPjList(e.cid),28);got+=rt.got;exp+=rt.exp;o+=supPjSig(e).length});
    Object.keys(seen).forEach(function(k){if(k.indexOf('|q|')<0&&typeof seen[k]==='number'&&now-seen[k]<28*864e5)t++});
    var x={n:Math.min(50,act.length),r:exp?Math.round(100*got/exp):0,o:Math.min(1000,o),t:Math.min(5000,t)},js=JSON.stringify(x),K=supKey('adnwin_pjstat'),prev={};try{prev=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
    if(!act.length&&!prev.s)return;if(prev.s===js&&now-(prev.at||0)<12*36e5)return;
    syPost('stat',{s:x}).then(function(r){if(r&&r.ok)try{localStorage.setItem(K,JSON.stringify({s:js,at:now}))}catch(e){}}).catch(function(){});
  }
  /* Page d'un athlète : remplissage, signaux, courbes 28 jours, mots ; arrêt */
  function supPjPage(cid){
    var box=supFrame(),e=supPjEnv(cid)[0],c=supCoachs().filter(function(x){return x.id===cid})[0];PDJ.css();
    if(!e||!c){box.innerHTML='<section class="card sup-pt"><h2>Point du jour</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p><p>Aucun point du jour ouvert pour cet athlète.</p></section>';return}
    var L=supPjList(cid),pj={q:e.q,f:e.f,at:e.atMs},t=PDJ.ymd(),from=PDJ.add(t,-27),r7=PDJ.rate(pj,L,7,t),r28=PDJ.rate(pj,L,28,t),sig=PDJ.signals(pj,L,{min:e.m===false}),P=PDJ.points(L),last=P[P.length-1];
    var h='<section class="card sup-pt"><h2>Point du jour de '+tmEsc(c.rep)+'</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>'
      +'<p>'+tmEsc(PDJ.FREQ[e.f])+' · remplissage <b>'+(r7.exp?r7.got+' / '+r7.exp:'—')+'</b> sur 7 jours, <b>'+(r28.exp?r28.got+' / '+r28.exp:'—')+'</b> sur 28 jours'+(last?' · dernier point le '+tmEsc(new Date(last.d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'})):'')+'</p>'+PDJ.dots(pj,L,t);
    h+=sig.length?'<h3>Signaux</h3><ul>'+sig.map(function(z){return '<li'+(z.type===1?' style="font-weight:600"':'')+'>'+tmEsc(z.text)+'</li>'}).join('')+'</ul>':'<p class="tm-mut">Aucun signal.</p>';
    PDJ.items(pj,{min:e.m===false}).forEach(function(id){var it=PDJ.ITEMS[id];h+='<div class="pdj-row"><h4>'+tmEsc(it.n)+'<small>0 = '+tmEsc(it.lo)+' · 10 = '+tmEsc(it.hi)+'</small></h4>'+PDJ.curve(L,id,from,t,{label:it.n})+'</div>'});
    var W=P.filter(function(x){return x.m}).slice(-15).reverse();if(W.length)h+='<h3>Ses mots</h3><ul class="pdj-words">'+W.map(function(x){return '<li><small>'+tmEsc(new Date(x.d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}))+'</small>« '+tmEsc(x.m)+' »</li>'}).join('')+'</ul>';
    h+='<div class="actions" style="flex-wrap:wrap;margin-top:10px"><button type="button" class="sec" data-pjp="poll">Relever maintenant</button><button type="button" class="sec" data-pjp="grp">Groupe : '+tmEsc(e.g||'aucun')+'</button><button type="button" class="sec" data-pjp="link">Copier son lien</button><button type="button" class="sec danger" data-pjp="stop">Arrêter le point du jour</button></div><p id="sup-pj-msg" role="status" class="tm-hint"></p></section>';
    box.innerHTML=h;
    box.onclick=function(ev){var b=ev.target.closest('[data-pjp]');if(!b)return;var a=b.dataset.pjp;
      if(a==='poll'){supPjMsg('Vérification…');supPjPoll().then(function(n){supPjPage(cid);supPjMsg(n?n+' point'+(n>1?'s':'')+' relevé'+(n>1?'s':'')+'.':'Rien de nouveau pour l’instant.')});return}
      if(a==='grp'){var g=prompt('Équipe ou groupe (laisser vide pour aucun) :',e.g||'');if(g===null)return;e.g=String(g).trim().slice(0,40);saveStore();supPjPage(cid);return}
      if(a==='link'){supPjShow(e);return}
      if(a==='stop'){if(!confirm('Arrêter le point du jour de '+c.rep+' ? Son lien est fermé ; ses réponses déjà reçues restent ici.'))return;envFetch('DELETE',e.id,{tok:e.rt}).catch(function(){}).then(function(){e.st='arrêté';saveStore();location.hash='#/'})}};
  }
    function supList(){
    if(supNavOn()&&supView()==='terrain')SUPRECVN=0;var box=supFrame(),pl=SUPAT&&SUPFULL?Promise.all([supADocsLoad(),supProgLoad()]):null;renderLanding();var host=document.getElementById('sup-react-catalogue');if(host)supCatalogue(supTests());if(!supNavOn()||supView()==='terrain'){supCarCard();supPjCard()};supTodoCard()
    if(pl)pl.then(function(){var hh=(location.hash||'').replace(/^#\/?/,'');if(supOnLanding(hh)&&document.getElementById('sup-view'))renderLanding()});
  }
  var SUPPAYMSG='';
  /* aide « Comment ça marche » : ouverte à la première visite sur cet appareil, repliée ensuite */
  var SUPHELPOPEN=(function(){var k=supKey('adnwin_sup_help');try{if(localStorage.getItem(k))return false;localStorage.setItem(k,'1')}catch(e){}return true})();
  function supPay(btn){
    var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}
    if(!c||!window.fetch)return;btn.disabled=true;SUPPAYMSG='';
    fetch('/api/sup/pay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:c}),cache:'no-store'}).then(function(r){return r.json().then(function(j){return [r.status,j]})}).then(function(x){
      var j=x[1];if(j&&j.ok&&j.url){location.href=j.url;return}
      SUPPAYMSG=j&&j.e==='deja'?'Ton abonnement est déjà enregistré. Recharge la page.':j&&j.e==='cgu'?'Accepte d’abord les conditions d’utilisation.':'Le paiement n’est pas disponible pour le moment. Réessaie plus tard ou contacte ton accompagnateur.';btn.disabled=false;renderLanding();
    }).catch(function(){SUPPAYMSG='Connexion impossible. Vérifie ton réseau et réessaie.';btn.disabled=false;renderLanding()});
  }
  function renderLanding(){
    var s=supSport(),month=SUPI.mois||{},deb=month.deb||{},now=new Date(),bilan=month.bilan?new Date(month.bilan+'T12:00:00'):null;
    var monthly=supTests().filter(function(id){if(!deb[id])return false;var d=new Date(deb[id]);return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()}).map(function(id){var since=new Date(deb[id]).toISOString().slice(0,10),recent=tmSorted(id).filter(function(se){return String(se.date||'')>=since}),se=recent.slice().reverse().find(function(se){return supEntry(id,se).complete})||recent[recent.length-1];return {id:id,title:TM.resolve(TM.tests[id],null).title,state:se?supStateText(id,se):'À faire',session:se&&se.id,complete:!!se&&supEntry(id,se).complete}});
    window.ADNCoach.coachLanding(document.getElementById('sup-view'),{view:supNavOn()?supView():undefined,dash:supNavOn()?supDash():undefined,parent:SUPPAR,bkRemind:bkRemind(),oldPath:SUPI.parc==='ancien',skSent:SUPI.parc==='ancien'||trSkSent(),superNext:(SUPI.offre||'super')==='super'?(function(){var sk=SUPI.parc==='ancien'||trSkSent(),m=supSentMap(),n=Object.keys(m).filter(function(k){return k.indexOf('pb-')===0}).length;return !sk?{title:'Envoie ta trame de départ',why:'Mise en route, identité, diagnostic, bilan : une seule fois, quand elle est complète.',href:'#/trame',label:'Ouvrir ma trame'}:n?{title:'Envoie une autre problématique',why:n+' problématique'+(n>1?'s':'')+' déjà envoyée'+(n>1?'s':'')+'. Chaque fiche arrive dans « Mes documents ».',href:'#/probleme',label:'Mes problématiques'}:{title:'Envoie ta première problématique',why:'Choisis-en une que tu as réellement rencontrée et décris tes séances 4 et 5.',href:'#/probleme',label:'Mes problématiques'}})():undefined,offer:SUPI.offre||'super',full:SUPFULL,sport:s,sports:SUPSP.map(function(id){return {id:id,label:SPORTS[id].label}}),name:store['f-nom']||'',trialUntil:SUPI.essai&&SUPI.essai>Date.now()?new Date(SUPI.essai).toLocaleDateString('fr-FR'):'',trialEnded:!!SUPI.essai&&SUPI.niveau!=='complet',paymentFailed:!!SUPI.impaye,canPay:!!SUPI.payable,coachs:supCoachOn()?supCoachs().map(function(c){return {id:c.id,rep:c.rep,sport:c.sport,label:SPORTS[c.sport]?SPORTS[c.sport].label:'',n:supCoachCount(c),last:c.last||0}}):undefined,coachCur:store.__coachCur||'',sends:supCoachOn()?supSendRows():undefined,received:SUPRECV,helpOpen:SUPHELPOPEN,payMsg:SUPPAYMSG,restricted:Array.isArray(SUPI.tests),tools:supOutilsOk().length,groups:supGrpOn(),moisNote:SUPI.offre==='super'||SUPAT?supMoisNote():'',pratique:supAutoOn()?supSelfNote():'',debNote:SUPI.offre==='super'?(supDebNote()||'Un débrief de 2 minutes après chaque séance, et ta tendance.'):SUPAT?(supDebNote('expressathlete')||supDebNote('poulsathlete')||'Ton pouls de la semaine et ton débrief après chaque match.'):'',guide:SUPAT?undefined:supGuide(),todo:SUPAT?supTodoData():undefined,docs:SUPAT?supADocsProps():undefined,plan:SUPAT?(store.__planVu||null):undefined,sportLocked:SUPAT&&!!(SUPI.af&&SUPI.af.s&&SPORTS[SUPI.af.s]),testCount:supTests().length,courses:SUPAT&&typeof tmCourses==='function'?tmCourses(s,''):[],month:{date:bilan?isNaN(bilan)?month.bilan:bilan.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'',time:bilan&&month.bilanH?month.bilanH.replace(':','h'):'',tele:supRdvText(month.tele),note:month.note||'',tests:monthly},onChange:function(key,value){if(key==='help'){SUPHELPOPEN=value==='1';return}if(key==='ics-rdv'){supRdvIcs(value);return}if(key==='mot-send'){supMotSend(value);return}if(key==='coach-select'){supCoachSelect(value);return}if(key==='coach-add'){try{supCoachAdd(JSON.parse(value))}catch(e){}return}if(key==='coach-del'){supCoachDel(value);return}if(key==='coach-sport'){supCoachSport(value);return}if(key.indexOf('send-')===0){supSendClick(key,value);return}if(key==='sport'){supSetSport(value);supList()}else{store['f-nom']=value;saveStore();renderLanding()}}});
    supCartes();supPdj();supOnline();supCerts();supMyCoach();supMsgLink();supIntervNote();
  }
  /* ---------- 5.12.180 : suivi en ligne des athlètes d'un coach (tranche B1 : ouvrir, lien, état, supprimer) ----------
     Même principe que le suivi de Darius : l'accès est créé par l'op serveur `coach` (code du coach), la clé de chiffrement est générée ici et gardée dans store.__online
     (donc dans la copie chiffrée du coach), jamais envoyée au serveur ; le serveur ne garde qu'un repère. Réservé aux coachs dont Darius a ouvert `athl` et renseigné l'identité. */
  var ONL={items:null,load:false,busy:false,msg:'',mineur:false,err:''};
  function supOnlOn(){return SUPFULL&&!SUPAT&&!SUPPAR&&(SUPI.athl||0)>0}
  function supOnlMap(){return store.__online||(store.__online={})}
  function supOnlApi(body){var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}body.c=c;
    return fetch('/api/sup/coach',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok){var e=new Error(j.e||'http');e.code=j.e||'http';e.max=j.max;throw e}return j})})}
  function supOnlLink(o){return location.origin+'/superv/#'+o.code+(o.key?'~'+o.key:'')}
  function supOnlErr(e){return e.code==='limite'?'Tu as atteint le nombre d’athlètes ouverts à ton accès'+(e.max?' ('+e.max+')':'')+'. Demande à ton accompagnateur de l’augmenter.':e.code==='ident'?'Tes coordonnées (nom, e-mail, téléphone) ne sont pas encore renseignées : contacte ton accompagnateur.':e.code==='athl'?'Le serveur ne trouve pas de nombre d’athlètes sur ton accès (erreur athl) : ton accompagnateur doit le saisir à nouveau.':e.code==='acces'?'Ton accès n’est pas actif au niveau complet (erreur acces : suspendu, expiré ou essai terminé).':'Échec (réseau ou service). Réessaie.'}
  function supOnline(){
    var host=document.getElementById('sup-online');if(!host||!supOnlOn()){if(host)host.innerHTML='';return}
    var c=supCoachCur();if(!c){host.innerHTML='';return}
    var o=supOnlMap()[c.id],h='<section class="card" style="margin:10px 0"><h3 style="margin-top:0">Son espace en ligne</h3>';
    if(!SUPI.identOk)h+='<p class="tm-mut">Tes coordonnées (nom, e-mail, téléphone) ne sont pas encore renseignées : ton accompagnateur doit les saisir avant que tu puisses ouvrir un espace à un athlète.</p>';
    else if(!o){
      h+='<p class="tm-mut">Un espace personnel, avec un lien, où <b>'+esc(c.rep)+'</b> reçoit ce que tu lui ouvres et te renvoie ses réponses, chiffrées : toi seul peux les lire. Il accepte d’abord ses conditions d’utilisation, qui te nomment comme responsable de ses données. Le serveur ne garde que le repère « '+esc(c.rep)+' ».</p>'
        +'<label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="onl-min"'+(ONL.mineur?' checked':'')+'> Cet athlète est mineur (son représentant légal accepte les conditions)</label>'
        +'<div class="actions"><button type="button" class="act" data-onl="create"'+(ONL.busy?' disabled':'')+'>Ouvrir son espace en ligne</button></div>';
      /* 5.12.207 : espaces ouverts sur le serveur mais rattachés à aucun athlète d'ici (athlète supprimé avant la 5.12.207, essai d'aperçu) : ils comptent dans la limite */
      var mm=supOnlMap(),orph=(ONL.items||[]).filter(function(x){return !Object.keys(mm).some(function(i){return mm[i]&&mm[i].k===x.k})});
      if(orph.length)h+='<p class="tm-mut" style="margin-top:12px">'+orph.length+' espace'+(orph.length>1?'s':'')+' en ligne ne correspond'+(orph.length>1?'ent':'')+' à aucun de tes athlètes (supprimé'+(orph.length>1?'s':'')+' ici, ou ouvert'+(orph.length>1?'s':'')+' depuis un autre appareil). '+(orph.length>1?'Ils comptent':'Il compte')+' dans ta limite. S’il y en a un que tu n’utilises plus, supprime-le :</p><ul>'+orph.map(function(x){return '<li>'+esc(x.nom||'sans repère')+((x.c||x.at)?' <span class="tm-mut">(ouvert le '+supOnlDate(x.c||x.at)+(x.last?', dernière ouverture le '+supOnlDate(x.last):', jamais ouvert par l’athlète')+')</span>':'')+' <button type="button" class="sec tm-mini" data-onl="orph" data-k="'+esc(x.k)+'">Supprimer</button></li>'}).join('')+'</ul>';
    }else{
      var r=(ONL.items||[]).filter(function(x){return x.k===o.k})[0],st=!ONL.items?'état en cours de lecture…':!r?'espace introuvable sur le serveur (supprimé ?)':(r.actif===false?'suspendu':r.cgu?'conditions acceptées le '+new Date(r.cgu.at).toLocaleDateString('fr-FR')+(r.last?' · dernière ouverture le '+new Date(r.last).toLocaleDateString('fr-FR'):''):(r.envoi?'lien envoyé, conditions pas encore acceptées':'lien pas encore envoyé'));
      h+='<p><b>'+(o.mineur?'Athlète mineur':'Athlète majeur')+'</b> · '+esc(st)+((r&&r.c)||o.at?' · espace ouvert le '+supOnlDate((r&&r.c)||o.at):'')+'</p>'
        +'<p style="margin:6px 0"><label class="q" for="onl-eq">Équipe ou groupe (facultatif)</label> <input type="text" id="onl-eq" maxlength="40" value="'+esc(c.eq||'')+'" placeholder="ex. U15 filles" style="max-width:220px"> <span class="tm-mut" style="font-size:.85rem">Les athlètes du même groupe donnent une vue d’équipe du point du jour (3 au moins, sans noms dans les courbes). Reste chez toi.</span></p>'
        +'<div class="actions" style="flex-wrap:wrap"><button type="button" class="act" data-onl="copy">Copier son lien</button><button type="button" class="sec" data-onl="view" title="Ouvre son espace tel qu’il le voit, dans un nouvel onglet, sans rien enregistrer ni envoyer">Voir son espace</button><button type="button" class="sec" data-onl="poll"'+(ONL.busy?' disabled':'')+'>Relever ses retours</button><button type="button" class="sec" data-onl="del">Supprimer son espace</button></div>'
        +'<p class="tm-mut" style="font-size:.85rem">Envoie-lui le lien toi-même (message, e-mail). Il contient sa clé : ne le publie nulle part. Copier le lien le marque comme envoyé. Ses retours (tests, « Je l’ai fait », mots) sont relevés à l’ouverture de l’espace : déchiffrés ici, effacés du serveur. « Relever ses retours » force la relève.</p>';
    }
    host.innerHTML=h+(ONL.msg?'<p class="tm-hint" role="status">'+esc(ONL.msg)+'</p>':'')+(ONL.err?'<p class="tm-hint" role="alert">'+esc(ONL.err)+'</p>':'')+'</section>';
    if(!ONL.items&&!ONL.load&&(o||SUPI.identOk)){ONL.load=true;supOnlApi({act:'list'}).then(function(j){ONL.items=j.items||[];ONL.cat=j.catalogue||[]}).catch(function(){ONL.items=[]}).then(function(){ONL.load=false;supOnline()})}
    supAfMount()
  }
  document.addEventListener('change',function(ev){var t=ev.target;if(!t||t.id!=='onl-eq')return;var c=supCoachCur();if(!c)return;var v=String(t.value||'').trim().slice(0,40);if(v)c.eq=v;else delete c.eq;saveStore();supAfMount()});
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-onl]');if(!b||ONL.busy)return;var c=supCoachCur();if(!c)return;var a=b.dataset.onl,m=supOnlMap(),o=m[c.id];
    var done=function(msg,err){ONL.busy=false;ONL.msg=msg||'';ONL.err=err||'';supOnline()};
    if(a==='orph'){var ok=b.dataset.k;if(!ok||!confirm('Supprimer cet espace en ligne ? Son lien ne marchera plus et ses données du serveur seront effacées. Cette action est définitive.'))return;ONL.busy=true;ONL.msg='Suppression…';supOnline();supOnlApi({act:'del',k:ok}).then(function(){ONL.items=null;done('Espace supprimé.')},function(e){done('',supOnlErr(e))});return}
    if(a==='create'&&!o){var mi=!!(document.getElementById('onl-min')||{}).checked;ONL.mineur=mi;ONL.busy=true;ONL.msg='Ouverture…';ONL.err='';supOnline();
      var key=supB64(crypto.getRandomValues(new Uint8Array(32)));
      supOnlApi({act:'create',nom:String(c.rep).slice(0,80),mineur:mi}).then(function(j){m[c.id]={k:j.k,code:j.code,key:key,mineur:mi,at:Date.now()};saveStore();try{if(typeof syPush==='function')syPush()}catch(e){}ONL.items=null;done('Espace ouvert. Copie son lien pour le lui envoyer.')},function(e){done('',supOnlErr(e))});return}
    if(!o)return;
    /* 5.12.186 : aperçu de son espace (lien « #! » : lecture seule, stockage de l'onglet seulement, rien enregistré ni envoyé, voir public/superv) */
    if(a==='view'){var w=window.open(location.origin+'/superv/#!'+o.code+(o.key?'~'+o.key:''),'_blank');if(w)try{w.opener=null}catch(e){}if(!w)done('','Le navigateur a bloqué l’ouverture : autorise les fenêtres pour cette page.');return}
    if(a==='copy'){var u=supOnlLink(o),mark=function(){supOnlApi({act:'set',k:o.k,envoi:true}).then(function(){ONL.items=null;supOnline()}).catch(function(){})};
      try{navigator.clipboard.writeText(u).then(function(){done('Lien copié : il est marqué comme envoyé.');mark()},function(){prompt('Copie ce lien :',u);mark()})}catch(x){prompt('Copie ce lien :',u);mark()}return}
    if(a==='poll'){ONL.busy=true;ONL.msg='Relève…';ONL.err='';supOnline();supOnlPoll().then(function(n){done(n?(n>1?n+' retours relevés':'Un retour relevé')+' (déchiffrés ici, effacés du serveur).':'Rien de nouveau.')},function(e){done('',supOnlErr(e))});return}
    if(a==='del'){if(!confirm('Supprimer l’espace en ligne de '+c.rep+' ? Son lien ne marchera plus et ses données du serveur seront effacées. Ce que tu as déjà relevé reste chez toi.'))return;ONL.busy=true;ONL.msg='Suppression…';supOnline();
      supOnlApi({act:'del',k:o.k}).then(function(){delete m[c.id];saveStore();try{if(typeof syPush==='function')syPush()}catch(e){}ONL.items=null;done('Espace supprimé.')},function(e){done('',supOnlErr(e))})}
  });
  /* 5.12.182 (tranche B3) : relève des retours des athlètes ouverts par le coach (automatique comme chez Darius, bouton en secours ; aucune analyse automatique).
     Déchiffrés ici avec la clé de store.__online, rangés dans store.__onlRec[<dossier>] (fait / mot) ou comme passation du dossier (test), puis effacés du serveur. */
  /* ---------- 5.12.189 : certificats du coach (déposés par lui, vérifiés par Darius auprès de France Compétences, visibles de ses athlètes) ----------
     Fichiers PDF / PNG / JPEG de 500 Ko au plus, 2 au plus, sans chiffrement de bout en bout (ce ne sont pas des données de santé). Un nouveau dépôt annule la vérification. */
  var CRT={items:null,load:false,busy:false,msg:'',err:''},CRTST=['En attente de vérification par ton accompagnateur','Vérifié auprès de France Compétences','Non vérifié : formation non reconnue ou introuvable'];
  var IDC={msg:''};
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-idc]');if(!b)return;var g=function(i){return String((document.getElementById(i)||{}).value||'').trim()};
    supOnlApi({act:'idset',adr:g('idc-adr'),siret:g('idc-siret'),med:g('idc-med')}).then(function(j){SUPI.identCo=j.ident||SUPI.identCo;IDC.msg='Informations enregistrées.';supCerts()},function(e){IDC.msg='Enregistrement impossible. Réessaie.';supCerts()})});
  function supCrtOn(){return SUPFULL&&!SUPAT&&!SUPPAR&&(SUPI.offre==='super'||SUPI.offre==='coachsport')}
  function supCrtFd(t){return t?new Date(t).toLocaleDateString('fr-FR'):''}
  function supCerts(){
    var host=document.getElementById('sup-certs');if(!host)return;if(!supCrtOn()){host.innerHTML='';return}
    if(!CRT.items&&!CRT.load){CRT.load=true;supOnlApi({act:'glist'}).then(function(j){CRT.items=j.items||[]},function(e){CRT.items=[];CRT.err=e.code==='athl'?'':supOnlErr(e)}).then(function(){CRT.load=false;supCerts()})}
    var I0=SUPI.identCo||{},hid='<section class="card" style="margin:10px 0"><h3 style="margin-top:0">Mes informations professionnelles</h3><p class="tm-mut">Ces mentions figurent dans les conditions que tes athlètes acceptent : renseigne-les toi-même, elles sont indicatives et tu peux les modifier à tout moment.</p><label class="q" for="idc-adr">Adresse professionnelle</label><input id="idc-adr" maxlength="300" autocomplete="off" value="'+esc(I0.adr||'')+'"><label class="q" for="idc-siret">Numéro SIRET</label><input id="idc-siret" maxlength="300" autocomplete="off" value="'+esc(I0.siret||'')+'"><label class="q" for="idc-med">Médiateur de la consommation (facultatif)</label><input id="idc-med" maxlength="300" autocomplete="off" value="'+esc(I0.med||'')+'"><div class="actions"><button type="button" class="act" data-idc="save">Enregistrer</button></div>'+(IDC.msg?'<p class="tm-hint" role="status">'+esc(IDC.msg)+'</p>':'')+'</section>';
    var h=hid+'<section class="card" style="margin:10px 0"><h3 style="margin-top:0">Mes certificats</h3><p class="tm-mut">Dépose les certificats de tes formations de coach (PDF, PNG ou JPEG, 500 Ko au plus, deux au plus). Ton accompagnateur les vérifie auprès de France Compétences, puis tes athlètes les voient avec leur statut : « Vérifié » ou « Non vérifié ».</p>';
    if(!CRT.items)h+='<p class="tm-mut">Lecture…</p>';
    else{
      h+=CRT.items.map(function(c){return '<div style="border-top:1px solid var(--line,#dde);padding:8px 0"><b>'+esc(c.t)+'</b><br><small class="tm-mut">'+esc(c.o)+' · obtenu le '+esc(c.d)+'</small><br><span>'+esc(CRTST[c.st||0])+(c.st&&c.vu?' le '+supCrtFd(c.vu):'')+'</span><div class="actions"><button type="button" class="sec" data-crt="view" data-n="'+c.n+'">Ouvrir</button><button type="button" class="sec" data-crt="del" data-n="'+c.n+'">Supprimer</button></div></div>'}).join('');
      if(CRT.items.length<2)h+='<div style="border-top:1px solid var(--line,#dde);padding-top:8px"><label class="q" for="crt-t">Intitulé de la certification</label><input id="crt-t" maxlength="120" autocomplete="off"><label class="q" for="crt-o">Organisme de formation</label><input id="crt-o" maxlength="120" autocomplete="off"><label class="q" for="crt-d">Date d’obtention</label><input id="crt-d" type="date"><label class="q" for="crt-f">Fichier (PDF, PNG ou JPEG, 500 Ko au plus)</label><input id="crt-f" type="file" accept="application/pdf,image/png,image/jpeg"><div class="actions"><button type="button" class="act" data-crt="add"'+(CRT.busy?' disabled':'')+'>Déposer ce certificat</button></div></div>';
    }
    host.innerHTML=h+(CRT.msg?'<p class="tm-hint" role="status">'+esc(CRT.msg)+'</p>':'')+(CRT.err?'<p class="tm-hint" role="alert">'+esc(CRT.err)+'</p>':'')+'</section>'}
  function supCrtOpen(j){var bin=atob(j.f),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);window.open(URL.createObjectURL(new Blob([u],{type:j.mime})),'_blank')}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-crt]');if(!b||CRT.busy)return;var a=b.dataset.crt,n=Number(b.dataset.n);
    var done=function(msg,err){CRT.busy=false;CRT.msg=msg||'';CRT.err=err||'';supCerts()};
    if(a==='view'){supOnlApi({act:'gget',n:n}).then(supCrtOpen,function(e){done('',supOnlErr(e))});return}
    if(a==='del'){if(!confirm('Supprimer ce certificat ?'))return;CRT.busy=true;supOnlApi({act:'gdel',n:n}).then(function(j){CRT.items=j.items||[];done('Certificat supprimé.')},function(e){done('',supOnlErr(e))});return}
    if(a==='add'){var t=(document.getElementById('crt-t')||{}).value||'',o=(document.getElementById('crt-o')||{}).value||'',d=(document.getElementById('crt-d')||{}).value||'',f=((document.getElementById('crt-f')||{}).files||[])[0];
      if(!t.trim()||!o.trim()||!d||!f){done('','Renseigne l’intitulé, l’organisme, la date et le fichier.');return}
      if(['application/pdf','image/png','image/jpeg'].indexOf(f.type)<0){done('','Fichier refusé : PDF, PNG ou JPEG seulement.');return}
      if(f.size>500000){done('','Fichier trop lourd (500 Ko au plus).');return}
      var used={};(CRT.items||[]).forEach(function(c){used[c.n]=1});var slot=0;for(var i=1;i<=2;i++)if(!used[i]){slot=i;break}
      if(!slot){done('','Deux certificats ou diplômes au plus : supprime-en un.');return}
      CRT.busy=true;CRT.msg='Dépôt…';CRT.err='';supCerts();
      var rd=new FileReader();rd.onerror=function(){done('','Lecture du fichier impossible.')};
      rd.onload=function(){var f64=String(rd.result).split(',')[1]||'';supOnlApi({act:'gput',n:slot,t:t.trim(),o:o.trim(),d:d,mime:f.type,f:f64}).then(function(j){CRT.items=j.items||[];done('Certificat déposé. Ton accompagnateur le vérifiera.')},function(e){done('','Dépôt impossible (réseau ou service). Réessaie.')})};
      rd.readAsDataURL(f)}});
  /* côté athlète d'un coach : certificats de son coach avec leur statut, dans « Mes documents » */
  var MYC={items:null,load:false};
  function supMyCoach(){
    var host=document.getElementById('sup-mycoach');if(!host)return;var I=SUPI.coach;if(!SUPAT||!I||!Array.isArray(I.certs)){host.innerHTML='';return}
    var h='<section class="card" style="margin-bottom:12px"><h3 style="margin-top:0">Les certificats de '+esc(I.nom||'ton coach')+'</h3>';
    h+=I.certs.length?'<p class="tm-mut">Déposés par ton coach. Leur statut indique si Mental Win a pu les retrouver auprès de France Compétences (le registre officiel des certifications).</p>'+I.certs.map(function(c){return '<div style="border-top:1px solid var(--line,#dde);padding:8px 0"><b>'+esc(c.t)+'</b><br><small class="tm-mut">'+esc(c.o)+' · obtenu le '+esc(c.d)+'</small><br><span><b>'+(c.st===1?'Vérifié':'Non vérifié')+'</b> le '+supCrtFd(c.vu)+'</span><div class="actions"><button type="button" class="sec" data-myc="'+c.n+'">Ouvrir</button></div></div>'}).join(''):'<p class="tm-mut">Ton coach n’a pas encore de certificat vérifié à te montrer.</p>';
    host.innerHTML=h+'</section>'}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-myc]');if(!b)return;var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}
    fetch('/api/sup/cert',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:c,n:Number(b.dataset.myc)}),cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)supCrtOpen(j)}).catch(function(){})});
  function supOnlDecr(key,d){return crypto.subtle.importKey('raw',supUnb64(key),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:supUnb64(d.iv)},k,supUnb64(d.ct))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))})}
  function supOnlRec(cid){var m=store.__onlRec||(store.__onlRec={});return m[cid]||(m[cid]=[])}
  function supOnlFile(c,o,it,d){
    if(!d||typeof d!=='object')return false;var L=supOnlRec(c.id);if(L.some(function(x){return x.rid===it.id}))return true;
    var at=new Date(it.at||Date.now()).toISOString(),e={rid:it.id,at:at,kind:d.kind};
    if(d.kind==='fait'){if(!d.xid)return false;e.xid=String(d.xid).slice(0,80);e.titre=String(d.titre||'').slice(0,120);var im=d.im,ok=function(n){return typeof n==='number'&&n>=0&&n<=10&&Math.round(n)===n};if(im&&ok(im.n)&&ok(im.c))e.im={n:im.n,c:im.c}}
    else if(d.kind==='mot'){var tx=String(d.txt||'').trim().slice(0,1000);if(!tx)return false;e.txt=tx;e.sub=d.sub==='avant'?'avant':'mot'}
    else if(d.kind==='carnet'){var ck=String(d.ck||'').slice(0,20);if(!window.carnetMerge||AFC_CARN.indexOf(ck)<0)return false;var nn=window.carnetMerge(d.ents,ck,{cid:c.id});e.ck=ck;e.n=nn}
    else if(d.kind==='test'){
      if(!TM.tests[d.tid]||!d.se||!window.envSession)return false;
      var src=envSession(d.se);if(!src||typeof src!=='object'||!src.answers)return false;
      var se=tmCreate(d.tid);Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','athNom','recipientFirst','recipientLast','who','sport','fromLink'].indexOf(k)<0)se[k]=src[k]});
      se.who=c.rep;se.sport=c.s;se.fromLink=true;se.majeur=!o.mineur;tmCommit(se);e.tid=d.tid;e.sid=se.id}
    else return false;
    L.push(e);return true}
  function supOnlPoll(){
    var m=supOnlMap(),byK={},cs=supCoachs();cs.forEach(function(c){var o=m[c.id];if(o&&o.k)byK[o.k]={c:c,o:o}});
    if(!Object.keys(byK).length||!window.crypto||!crypto.subtle)return Promise.resolve(0);
    var n=0;
    return supOnlApi({act:'inbox'}).then(function(j){
      var chain=Promise.resolve();
      (j.items||[]).forEach(function(it){var t=byK[it.h];if(!t||!t.o.key)return;chain=chain.then(function(){
        return supOnlDecr(t.o.key,it.d).then(function(d){if(!supOnlFile(t.c,t.o,it,d))return;n++;saveStore();return supOnlApi({act:'rdel',h:it.h,id:it.id}).catch(function(){})}).catch(function(){})})});
      return chain}).then(function(){if(n){saveStore();try{if(typeof syPush==='function')syPush()}catch(e){}}return n})}
  function supAfYmd(t){var d=new Date(t);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function supAfBande(done,sentAt,daily){var s='',now=Date.now(),sd=supAfYmd(sentAt||now),n7=0,n28=0,e7=0;
    for(var i=27;i>=0;i--){var k=supAfYmd(now-i*864e5),f=!!done[k],after=k>=sd;if(f){s+='f';n28++;if(i<7)n7++}else if(!after)s+='x';else s+=daily?'m':'n';if(after&&i<7)e7++}
    return {b:s,n7:n7,n28:n28,e7:e7}}
  /* ---------- 5.12.181 : « À faire maintenant » de l'athlète d'un coach (tranche B2) ----------
     Le composant est celui de Darius (ADNCoach.athleteFollow) ; les envois passent par /api/sup/coach (code du coach), le serveur contrôle le champ af comme pour Darius.
     Tranche B2 : un test à la fois, exercices de la bibliothèque et respiration guidée, prochain bilan, téléconsultation, message du mois.
     Les carnets et les fiches courtes (pas dans l'outillage du coach) et la lecture des retours (tranche B3) ne sont pas affichés : aucun « pas encore fait » trompeur. */
  var AFC_CARN=['confiance','colere','attention','engagement','semaine','ancre','reperes','journal','apprentissages','sommeil','inquietude','rituels','transition','reprise','maplace','suivi','suivic','echanges'],AFC_NOFICHE=['planretour','matins'];
  var AFC={add:'',busy:false,msg:''},AFC_SUIVI=['poulsathlete','expressathlete','visioathlete'],AFC_IMG=/imag(e|erie|ine)|visualis/i;
  function supOnlDate(t){try{return new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})+' à '+new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
  function supAfRec(){var c=supCoachCur();if(!c)return null;var o=supOnlMap()[c.id];if(!o||!ONL.items)return null;return ONL.items.filter(function(x){return x.k===o.k})[0]||null}
  function supAfData(r){var a=(r&&r.af)||{};return {t:a.t||null,c:Array.isArray(a.c)?a.c:[],x:Array.isArray(a.x)?a.x:[]}}
  function supAfTitle(id){var l=ONL.cat||[];for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i].title;try{return TM.tests[id].title||id}catch(e){return id}}
  function supAfIm(x){if(!x||x.k==='resp')return false;var t=(String(x.t||'')+' '+(Array.isArray(x.b)?x.b:[]).join(' ')).replace(/image de (soi|moi)/gi,'');return AFC_IMG.test(t)}
  function supAfTok(x){x=String(x||'');try{return typeof tmTokE==='function'?tmTokE(x,''):x}catch(e){return x}}
  function supAfTests(){return (ONL.cat||[]).filter(function(i){return (i.offres||[]).indexOf('athlete')>-1&&AFC_SUIVI.indexOf(i.id)<0}).map(function(i){return {id:i.id,label:i.title,sub:'',group:'Tests'}})}
  function supAfCarCands(){return (window.carnetList?window.carnetList():[]).filter(function(x){return AFC_CARN.indexOf(x[0])>-1}).map(function(x){var d=window.carnetDetail?window.carnetDetail(x[0]):null,i=d?String(d.intro||''):'';return {id:x[0],label:x[1],sub:i.length>140?i.slice(0,137)+'…':i,group:'Carnets de suivi'}})}
  function supAfExoAll(){
    var out=[],seen={};
    if(typeof TM_EXO_DEF!=='undefined')Object.keys(TM_EXO_DEF).forEach(function(tid){var T=TM.tests[tid];if(!T||(T.only&&T.only.length)||AFC_SUIVI.indexOf(tid)>-1)return;var lib=TM.exoLib(tid)||{},tt=supAfTitle(tid);
      Object.keys(lib).forEach(function(d){(lib[d]||[]).forEach(function(e){if(e.only)return;var ti=supAfTok(e.titre),key=ti.toLowerCase();if(!ti||seen[key])return;seen[key]=1;var rx=window.respExr?window.respExr(e.id):null,o={k:'exo',id:tid+'.'+e.id,t:ti,d:String(e.duree||''),b:[supAfTok(e.consigne)],o:supAfTok(e.objectif),g:'Bibliothèque d’exercices',sub:tt+(e.niveau?' · '+e.niveau:'')};if(rx){o.r=rx.k;o.m=rx.m}out.push(o)})})});
    (window.respRhythms?window.respRhythms():[]).forEach(function(r){out.push({k:'resp',id:r.k,t:'Respiration : '+r.t,d:r.m+' min',b:[r.d],o:'',g:'Respiration guidée',sub:r.d+(r.ev?' · '+r.ev:''),r:r.k,m:r.m})});
    (window.AT_OUTILS||[]).forEach(function(f){if(f.fam||AFC_NOFICHE.indexOf(f.id)>-1)return;out.push({k:'fiche',id:f.id,t:f.titre,d:f.duree,q:f.quand,b:f.etapes.slice(),f:f.phrase,o:'',g:'Fiches courtes',sub:f.quand})});
    out.forEach(function(x){if(supAfIm(x))x.im=1});
    return out}
  function supAfView(r){
    var af=supAfData(r),fd=function(t){return new Date(t).toLocaleDateString('fr-FR')},c=supCoachCur(),c2=c,R=c?supOnlRec(c.id):[],last=function(l){var m=0;l.forEach(function(x){var t=Date.parse(x.at)||0;if(t>m)m=t});return m};
    var test=null;if(af.t){var got=R.filter(function(x){return x.kind==='test'&&x.tid===af.t.id&&(Date.parse(x.at)||0)>=af.t.at}),lt=last(got);test={id:af.t.id,label:supAfTitle(af.t.id),sent:fd(af.t.at),got:lt?fd(lt):''}}
    var carnets=af.c.map(function(c){var got=R.filter(function(x){return x.kind==='carnet'&&x.ck===c.id&&(Date.parse(x.at)||0)>=c.at}),lt=last(got),dn={},n=0;(store.__carnets||[]).forEach(function(e){if(!e.deleted&&e.k===c.id&&c2&&e.cid===c2.id){n++;if(e.date)dn[e.date]=1}});var bd=supAfBande(dn,c.at,false);return {id:c.id,label:(window.carnetTitle&&window.carnetTitle(c.id))||c.id,sent:fd(c.at),got:lt?fd(lt):'',n:n,band:bd.b,r7:bd.n7,r28:bd.n28}});
    var exos=af.x.map(function(x){var key=x.k+':'+x.id,got=R.filter(function(y){return y.kind==='fait'&&y.xid===key&&(Date.parse(y.at)||0)>=x.at}),lt=last(got),dn={};got.forEach(function(y){var t=Date.parse(y.at);if(t)dn[supAfYmd(t)]=1});var g=x.g>=1&&x.g<=6?x.g:7,bd=supAfBande(dn,x.at,g===7),gi=got.filter(function(y){return y.im}).sort(function(a,b){return (Date.parse(a.at)||0)-(Date.parse(b.at)||0)}).slice(-6);
      return {id:key,g:g,band:bd.b,r7:bd.n7,e7:Math.min(g,bd.e7),r28:bd.n28,label:x.t,kind:x.k==='resp'?'Respiration':x.k==='fiche'?'Fiche courte':'Exercice',sent:fd(x.at),n:got.length,got:lt?fd(lt):'',img:gi.length?'image : netteté '+gi.map(function(y){return y.im.n}).join(' → ')+', contrôle '+gi.map(function(y){return y.im.c}).join(' → '):''}});
    var list=AFC.add==='test'?supAfTests().filter(function(c){return !af.t||c.id!==af.t.id}):AFC.add==='carnet'?supAfCarCands().filter(function(c){return !af.c.some(function(y){return y.id===c.id})}):AFC.add==='exo'?supAfExoAll().map(function(x){return {id:x.k+':'+x.id,label:x.t,sub:(x.d?x.d+' · ':'')+x.sub,group:x.g}}).filter(function(c){return !af.x.some(function(y){return y.k+':'+y.id===c.id})}):null;
    return {test:test,carnets:carnets,exos:exos,add:AFC.add,cands:list,who:'l’athlète',maxC:af.c.length>=8,maxX:af.x.length>=10}}
  function supAfSee(ck){var c=supCoachCur();if(!c||!window.carnetText)return;var keep=store.__carnets;
    try{store.__carnets=(keep||[]).filter(function(e){return e.cid===c.id});var tx=window.carnetText(ck)}finally{store.__carnets=keep}
    var ov=document.createElement('div');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px';
    ov.innerHTML='<div class="card" style="max-width:640px;width:100%;max-height:85vh;overflow:auto"><h3 style="margin-top:0">'+esc((window.carnetTitle&&window.carnetTitle(ck))||ck)+' · notes de '+esc(c.rep)+'</h3><p style="white-space:pre-wrap">'+esc(tx||'Aucune note.')+'</p><div class="actions"><button type="button" class="act" data-afc-close="1">Fermer</button></div></div>';
    ov.addEventListener('click',function(e){if(e.target===ov||(e.target.closest&&e.target.closest('[data-afc-close]')))ov.remove()});document.body.appendChild(ov)}
  /* ---------- 5.12.184 : documents laissés à l'athlète (tranche B3 suite) ----------
     Emplacements a01 à a40, chiffrés avec la clé de l'athlète (store.__online) : le serveur ne lit jamais le contenu. Bilan écrit ou fichier HTML / PDF ; pas de compte rendu de séance (le coach n'a pas le centre de séance). */
  var ADC={k:'',busy:false,items:null,err:'',mode:''},ADC_SL=Array.apply(null,Array(40)).map(function(_,i){return 'a'+(i<9?'0':'')+(i+1)}),ADC_KIND={bilan:'Bilan',cr:'Compte rendu de séance',doc:'Document'};
  function supDocEnc(key,obj){return crypto.subtle.importKey('raw',supUnb64(key),'AES-GCM',false,['encrypt']).then(function(k){var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(obj))).then(function(ct){return {iv:supB64(iv),ct:supB64(new Uint8Array(ct))}})})}
  function supAdKey(){var c=supCoachCur(),o=c&&supOnlMap()[c.id];return o&&o.key?o:null}
  function supAdLoad(r){var o=supAdKey();ADC.k=r.k;ADC.busy=true;ADC.err='';
    supOnlApi({act:'dlist',k:r.k}).then(function(j){return Promise.all((j.items||[]).filter(function(d){return /^a\d\d$/.test(d.s)}).map(function(d){return (o?supOnlDecr(o.key,d.m):Promise.reject()).then(function(m){return {s:d.s,at:d.at,t:String(m&&m.titre||'Document'),kind:ADC_KIND[m&&m.kind]?m.kind:'doc',f:m&&m.f==='pdf'?'pdf':'html'}},function(){return {s:d.s,at:d.at,t:'Document (illisible)',kind:'doc',f:'html'}})}))})
      .then(function(l){if(ADC.k===r.k)ADC.items=l.sort(function(a,b){return b.at-a.at})}).catch(function(){if(ADC.k===r.k){ADC.items=ADC.items||[];ADC.err='Liste des documents illisible.'}}).then(function(){ADC.busy=false;supAfMount()})}
  function supAdHtml(t,txt,kind){var d=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),ps=String(txt||'').split(/\n\s*\n/).map(function(p){return '<p>'+esc(p.trim()).replace(/\n/g,'<br>')+'</p>'}).join('');
    return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(t)+'</title><style>body{margin:0;padding:32px 22px;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#1A1A1A;line-height:1.55;background:#fff}.w{max-width:760px;margin:0 auto}.k{display:inline-block;background:#DFF0D8;padding:6px 14px;border-radius:18px;font-size:13px;font-weight:700}h1{font-size:28px;margin:14px 0 4px}.d{color:#777;margin:0 0 22px}p{font-size:16px}.s{font-weight:800;margin-top:26px}@media print{body{padding:0}}</style></head><body><div class="w"><span class="k">'+esc(ADC_KIND[kind]||'Document')+'</span><h1>'+esc(t)+'</h1><p class="d">'+esc(d)+'</p>'+ps+(SUPI.nom?'<p class="s">'+esc(SUPI.nom)+'</p>':'')+'</div></body></html>'}
  function supAdPut(r,o){
    var k=supAdKey();if(!k){AFC.msg='Clé de chiffrement absente de cet appareil : le document ne peut pas être chiffré pour lui.';supAfMount();return Promise.resolve(false)}
    var used={};(ADC.items||[]).forEach(function(d){used[d.s]=1});var sl=ADC_SL.filter(function(x){return !used[x]})[0];if(!sl){AFC.msg='40 documents au maximum : supprime d’abord un ancien document.';supAfMount();return Promise.resolve(false)}
    ADC.busy=true;AFC.msg='Chiffrement et dépôt…';supAfMount();
    var meta={titre:o.titre,kind:o.kind,f:o.f},data={titre:o.titre,kind:o.kind,f:o.f};if(o.f==='pdf')data.pdf=o.pdf;else data.html=o.html;
    return Promise.all([supDocEnc(k.key,meta),supDocEnc(k.key,data)]).then(function(x){if(x[1].ct.length>900000)throw new Error('Document trop lourd après chiffrement (500 Ko maximum).');return supOnlApi({act:'dput',k:r.k,s:sl,m:x[0],d:x[1]})})
      .then(function(){ADC.mode='';AFC.msg='Document déposé : '+o.titre+'. Ton athlète peut le lire et le télécharger dans son espace.';supAdLoad(r);return true},function(e){ADC.busy=false;AFC.msg=(e&&e.message)||'Dépôt impossible.';supAfMount();return false})}
  function supAdFile(r){var f=document.getElementById('ad-file'),file=f&&f.files&&f.files[0];if(!file){AFC.msg='Choisis un fichier (HTML ou PDF).';supAfMount();return}
    if(file.size>500000){AFC.msg='Fichier trop lourd (500 Ko maximum).';supAfMount();return}
    var kind=(document.getElementById('ad-kind')||{}).value||'bilan',tt=String((document.getElementById('ad-title')||{}).value||'').trim(),pdf=/\.pdf$/i.test(file.name)||file.type==='application/pdf',fr=new FileReader();
    fr.onerror=function(){AFC.msg='Lecture du fichier impossible.';supAfMount()};
    fr.onload=function(){var res=String(fr.result||'');
      if(pdf){var b=res.slice(res.indexOf(',')+1);if(atob(b.slice(0,8)).indexOf('%PDF')!==0){AFC.msg='Ce fichier n’est pas un PDF valide.';supAfMount();return}supAdPut(r,{titre:(tt||file.name.replace(/\.pdf$/i,'')).slice(0,120),kind:kind,f:'pdf',pdf:b});return}
      if(!/<html|<body|<!doctype/i.test(res)){AFC.msg='Ce fichier n’est pas une page HTML.';supAfMount();return}
      var m=/<title[^>]*>([^<]{1,120})<\/title>/i.exec(res);supAdPut(r,{titre:(tt||(m&&m[1].trim())||file.name.replace(/\.html?$/i,'')||'Document').slice(0,120),kind:kind,f:'html',html:res})};
    if(pdf)fr.readAsDataURL(file);else fr.readAsText(file)}
  function supAdShow(title,html,pdf){
    var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:10000;background:var(--bg,#fff);display:flex;flex-direction:column';
    var bar=document.createElement('div');bar.style.cssText='padding:8px 12px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line,#ccc)';
    var bt=document.createElement('button');bt.type='button';bt.className='sec';bt.textContent='Fermer';bt.onclick=function(){o.remove()};var tt=document.createElement('strong');tt.textContent=title;bar.appendChild(bt);bar.appendChild(tt);o.appendChild(bar);
    if(pdf){var sc=document.createElement('div');sc.style.cssText='flex:1;overflow:auto;padding:12px;background:#eee';var box=document.createElement('div');box.style.cssText='max-width:900px;margin:0 auto';sc.appendChild(box);o.appendChild(sc);document.body.appendChild(o);supPdfView(box,pdf)}
    else{var f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-modals');f.setAttribute('title',title);f.style.cssText='flex:1;border:0;background:#fff';f.srcdoc=String(html);o.appendChild(f);document.body.appendChild(o)}}
  function supAdView(r){
    if(ADC.k!==r.k){ADC={k:r.k,busy:false,items:null,err:'',mode:''};supAdLoad(r)}
    return {busy:ADC.busy,mode:ADC.mode,err:ADC.err,hasKey:!!supAdKey(),noCr:true,items:ADC.items?ADC.items.map(function(d){return {s:d.s,title:d.t,kind:ADC_KIND[d.kind],pdf:d.f==='pdf',date:new Date(d.at).toLocaleDateString('fr-FR')}}):null,crs:[]}}
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('#sup-af [data-ad]');if(!b||ADC.busy)return;var a=b.dataset.ad,r=supAfRec();if(!r||ADC.k!==r.k)return;
    if(a==='mode'){ADC.mode=ADC.mode===b.dataset.m?'':b.dataset.m;AFC.msg='';supAfMount();return}
    if(a==='file'){supAdFile(r);return}
    if(a==='write'){var t=String((document.getElementById('ad-wt')||{}).value||'').trim(),x=String((document.getElementById('ad-wx')||{}).value||'').trim(),kd=(document.getElementById('ad-wk')||{}).value||'bilan';
      if(!t||!x){AFC.msg='Donne un titre et écris le texte.';supAfMount();return}supAdPut(r,{titre:t.slice(0,120),kind:kd,f:'html',html:supAdHtml(t,x,kd)});return}
    if(a==='open'){var k=supAdKey();if(!k)return;AFC.msg='Ouverture…';supAfMount();
      supOnlApi({act:'dget',k:r.k,s:b.dataset.s}).then(function(j){return supOnlDecr(k.key,j.d)}).then(function(o){AFC.msg='';supAfMount();supAdShow(String(o.titre||'Document'),String(o.html||''),o.pdf||'')}).catch(function(){AFC.msg='Ouverture impossible.';supAfMount()});return}
    if(a==='del'){if(!confirm('Supprimer ce document de son espace ? Il ne pourra plus le lire ni le télécharger.'))return;ADC.busy=true;supAfMount();
      supOnlApi({act:'ddel',k:r.k,s:b.dataset.s}).then(function(){AFC.msg='Document supprimé.';supAdLoad(r)},function(){ADC.busy=false;AFC.msg='Suppression impossible.';supAfMount()})}
  });
  /* ---------- 5.12.185 : point du jour de l'athlète (tranche D) ----------
     Réglage : af.pj (serveur, comme chez Darius). Lecture : copie automatique chiffrée de son espace (sget avec son code, clé dérivée de la clé de son lien), déchiffrée ici seulement ;
     rien n'est gardé sur l'appareil, jamais lu par Darius. Signaux et « depuis la mise en route » calculés ici ; mots d'alerte de l'appli (pas ceux de Darius). */
  var PDJCC={},PDJEC={};
  function supPdjLoad(r,force,cid){
    var c=PDJCC[r.k];if(c&&(c.st==='loading'||(!force&&c.st==='ok'&&Date.now()-c.t<120000)))return;
    var o=cid?(supOnlMap()[cid]||null):supAdKey();if(!o||!o.code||!o.key){PDJCC[r.k]={st:'nolink',t:Date.now()};return}
    PDJCC[r.k]={st:'loading',t:Date.now()};
    fetch('/api/sup/sget',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:o.code}),cache:'no-store'}).then(function(x){return x.json().then(function(j){return [x.status,j]})}).then(function(x){
      var j=x[1];if(x[0]===404||(j&&j.e==='vide')){PDJCC[r.k]={st:'ok',t:Date.now(),list:[],faits:{},moments:[],at:0};return}
      if(!j||!j.ok||!j.d)throw new Error('lecture');
      return crypto.subtle.digest('SHA-256',new TextEncoder().encode(o.key+'|sync')).then(function(h){return crypto.subtle.importKey('raw',h,'AES-GCM',false,['decrypt'])}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:supUnb64(j.d.iv)},k,supUnb64(j.d.ct))}).then(function(pt){
        var q=JSON.parse(new TextDecoder().decode(pt)),raw=q&&q.data&&q.data.adnwin_sup_store,st={};try{st=JSON.parse(raw||'{}')||{}}catch(e){}
        PDJCC[r.k]={st:'ok',t:Date.now(),list:Array.isArray(st.__pdj)?st.__pdj:[],faits:st.__faits&&typeof st.__faits==='object'?st.__faits:{},moments:Array.isArray(st.__moments)?st.__moments:[],at:j.at||0}})
    }).catch(function(){PDJCC[r.k]={st:'err',t:Date.now()}}).then(function(){supAfMount()})}
  function supPdjTrend(id,own,from){
    var it=PDJ.ITEMS[id],inP=own.filter(function(e){return e.d>=from&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]}),ref=own.filter(function(e){return e.d<from&&e.d>=PDJ.add(from,-28)&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});
    if(inP.length<2||ref.length<3)return '';var m=inP.reduce(function(a,b){return a+b},0)/inP.length,d=m-PDJ.median(ref);
    if(Math.abs(d)<1)return it.n+' stable';var worse=it.bad==='low'?d<0:it.bad==='high'?d>0:false;return it.n+' en '+(d<0?'baisse':'hausse')+(worse?' (à regarder)':'')}
  /* Depuis la mise en route (le coach n'a pas de centre de séance) : remplissage, tendances, mots */
  function supPdjSince(pj,own,ctx){
    var t=PDJ.ymd(),from=pj.at?PDJ.ymd(new Date(pj.at)):PDJ.add(t,-27),inP=own.filter(function(e){return e.d>=from});
    var n=Math.max(1,Math.round((new Date(t+'T12:00:00')-new Date(from+'T12:00:00'))/864e5)+1),rt=PDJ.rate(pj,own,n,t),parts=[(rt.exp?rt.got+' point'+(rt.got>1?'s':'')+' sur '+rt.exp+' prévu'+(rt.exp>1?'s':''):inP.length+' point'+(inP.length>1?'s':''))];
    PDJ.items(pj,ctx).forEach(function(id){var x=supPdjTrend(id,own,from);if(x)parts.push(x)});
    return {from:new Date(from+'T12:00:00').toLocaleDateString('fr-FR'),fromSeance:false,sentence:parts.join(' · '),words:inP.filter(function(e){return e.m}).map(function(e){return {d:new Date(e.d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}),m:e.m}}),got:[],noted:[],decide:'',decideShown:''}}
  /* 5.12.195 : progrès (habitudes, outils, moments difficiles), comme chez Darius : lus dans la copie chiffrée de l'athlète (__faits, __moments), calculés ici. */
  function supPdjProgress(r,pj,own,c,t){
    var F=c.faits||{},M=(c.moments||[]).filter(function(x){return x&&!x.deleted}),X=((r.af||{}).x||[]).filter(function(x){return x&&x.k!=='fiche'}),fdt=function(d){return d?new Date(d).toLocaleDateString('fr-FR'):''};
    var hab=(pj.h||[]).map(function(h){var a=PDJ.habitRate(h.id,own,7,t),b=PDJ.habitRate(h.id,own,28,t);return h.t+' : '+a.yes+' / '+a.n+' sur 7 jours, '+b.yes+' / '+b.n+' sur 28 jours'});
    var ex=X.map(function(x){var k=x.k+':'+x.id,m=PDJ.mastery(k,F,M),w=pj.w&&pj.w[k];return {t:x.t,st:m.st,label:m.label,detail:m.n+' fois dont '+m.real+' en situation réelle, sur '+m.weeks+' semaine'+(m.weeks>1?'s':'')+(w?' · cette semaine '+PDJ.weekCount(k,F,M,t)+' / '+w:'')}});
    var by={};M.forEach(function(e){if(typeof e.ta==='number'&&typeof e.tb==='number'){var o2=by[e.x]||(by[e.x]={n:0,s:0});o2.n++;o2.s+=e.ta-e.tb}});
    var best=Object.keys(by).filter(function(k){return by[k].n>=2&&by[k].s>0}).sort(function(a,b){return by[b].s/by[b].n-by[a].s/by[a].n}).slice(0,3).map(function(k){var x=X.filter(function(y){return y.k+':'+y.id===k})[0];return (x?x.t:k)+' : −'+String(Math.round(by[k].s/by[k].n*10)/10).replace('.',',')+' de tension en moyenne ('+by[k].n+' fois)'});
    return {habits:hab,exos:ex,best:best,moments:M.slice(-8).reverse().map(function(e){var x=X.filter(function(y){return y.k+':'+y.id===e.x})[0];return fdt(e.at)+' · '+e.sit+(x?' · '+x.t:'')+(typeof e.ta==='number'&&typeof e.tb==='number'?' · tension '+e.ta+' → '+e.tb:'')})}}
  /* 5.12.195 : vue d'équipe : les athlètes du même « Équipe ou groupe » (champ eq du dossier de l'athlète, chez le coach seulement) qui ont un espace et un point du jour actif ; 3 au moins, moyenne par jour dès 3 réponses, jamais de nom dans les courbes. */
  function supPdjTeam(r0){
    var cur=supCoachCur(),t0=cur&&String(cur.eq||'').trim();if(!t0)return null;
    var m=supOnlMap(),M=supCoachs().filter(function(c){return String(c.eq||'').trim().toLowerCase()===t0.toLowerCase()}).map(function(c){var o=m[c.id],r=o&&(ONL.items||[]).filter(function(x){return x.k===o.k})[0];return r&&r.af&&r.af.pj?{c:c,r:r}:null}).filter(Boolean);
    if(M.length<3)return {name:t0,n:M.length,few:true,rows:[],sig:[],wait:0};
    var t=PDJ.ymd(),from=PDJ.add(t,-13),days={},ids=[],sig=[],wait=0;
    M.forEach(function(x){supPdjLoad(x.r,false,x.c.id);var c=PDJCC[x.r.k];if(!c||c.st==='loading'){wait++;return}if(c.st!=='ok')return;var own=PDJ.points(c.list),pj=x.r.af.pj;
      PDJ.items(pj,{cab:false,min:!!(m[x.c.id]&&m[x.c.id].mineur)}).forEach(function(id){if(ids.indexOf(id)<0)ids.push(id)});
      own.filter(function(e){return e.d>=from}).forEach(function(e){var o=days[e.d]||(days[e.d]={});Object.keys(e.v).forEach(function(id){(o[id]=o[id]||[]).push(e.v[id])})});
      var sg=PDJ.signals(pj,own,{today:t,comp:(x.r.af||{}).e,min:!!(m[x.c.id]&&m[x.c.id].mineur),words:null});if(sg.length)sig.push({name:x.c.rep,text:sg.map(function(z){return z.text}).join(' ; ')})});
    var L=Object.keys(days).sort().map(function(d){var v={};Object.keys(days[d]).forEach(function(id){var a=days[d][id];if(a.length>=3)v[id]=Math.round(a.reduce(function(p,q){return p+q},0)/a.length*10)/10});return {d:d,v:v,m:''}});
    var rows=ids.map(function(id){var it=PDJ.ITEMS[id],w=L.filter(function(e){return e.d>PDJ.add(t,-7)&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});return {id:id,n:it.n,mean:w.length?String(Math.round(w.reduce(function(p,q){return p+q},0)/w.length*10)/10).replace('.',','):'—',html:PDJ.curve(L,id,from,t,{h:48,label:it.n+' : moyenne du groupe'})}});
    return {name:t0,n:M.length,few:false,rows:rows,sig:sig,wait:wait}}
  function supPdjView(r){
    if(!window.PDJ)return null;
    var pj=(r.af||{}).pj||null,ctx={cab:false,min:ONL&&supAdKey()?!!supAdKey().mineur:false},E=PDJEC[r.k],fdt=function(t){return t?new Date(t).toLocaleDateString('fr-FR'):''};
    var lib=Object.keys(PDJ.ITEMS).map(function(id){var it=PDJ.ITEMS[id];return {id:id,n:it.n,q:PDJ.label(id,ctx),min:!!PDJ.NOT_MIN[id]}});
    var freq=Object.keys(PDJ.FREQ).map(function(f){return {id:f,label:PDJ.FREQ[f]}});
    var o={habits:[0,1,2].map(function(i){var h=pj&&pj.h&&pj.h[i];return h?h.t:''}),targets:[],prog:null,mots:'',on:!!pj,edit:!!E,f:(E&&E.f)||(pj&&pj.f)||'3',q:(pj&&pj.q)||PDJ.DEF.slice(),s:(pj&&pj.s)||['douleur'],freq:freq,lib:lib,summary:'',lite:true,data:null};
    if(!pj)return o;
    PDJ.css();o.summary=PDJ.FREQ[pj.f]+' · depuis le '+fdt(pj.at);
    supPdjLoad(r);var c=PDJCC[r.k],empty={sig:[],learn:'',dots:'',rate7:'',rate28:'',rows:[],words:[],prog:{habits:[],exos:[],best:[],moments:[]}};
    if(!c||c.st==='loading'){o.data=Object.assign({state:'loading',note:''},empty);return o}
    if(c.st==='nolink'){o.data=Object.assign({state:'nolink',note:'Son lien n’est pas enregistré sur cet appareil : crée-lui un nouveau lien pour lire ses réponses.'},empty);return o}
    if(c.st==='err'){o.data=Object.assign({state:'err',note:'Lecture impossible pour le moment (réseau ou accès). Réessaie avec « Actualiser ».'},empty);return o}
    var t=PDJ.ymd(),from=PDJ.add(t,-27),own=PDJ.points(c.list),r7=PDJ.rate(pj,own,7,t),r28=PDJ.rate(pj,own,28,t),sens=pj.s||['douleur'],ids=PDJ.items(pj,ctx).slice(),last=own[own.length-1];
    o.data={state:'ok',note:(own.length?'dernier point : '+fdt(new Date(last.d+'T12:00:00')):'aucun point reçu pour l’instant')+(c.at?' · copie du '+new Date(c.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''),
      since:supPdjSince(pj,own,ctx),dots:PDJ.dots(pj,own,t),rate7:r7.exp?r7.got+' / '+r7.exp:'—',rate28:r28.exp?r28.got+' / '+r28.exp:'—',sig:PDJ.signals(pj,own,{today:t,comp:(r.af||{}).e,min:!!ctx.min,words:null}).map(function(x){return {text:x.text,type:x.type,state:''}}),learn:'',team:supPdjTeam(r),prog:supPdjProgress(r,pj,own,c,t),
      rows:ids.map(function(id){var it=PDJ.ITEMS[id],lv=null;for(var i=own.length-1;i>=0;i--)if(typeof own[i].v[id]==='number'){lv=own[i];break}
        return {id:id,n:it.n,anchors:'0 = '+it.lo+' · 10 = '+it.hi,last:lv?'dernier : '+String(lv.v[id]).replace('.',',')+' ('+new Date(lv.d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+')':'pas de réponse',html:PDJ.curve(own,id,from,t,{label:it.n,marks:[]}),sens:sens.indexOf(id)>=0}}),
      words:own.filter(function(e){return e.m&&e.d>=PDJ.add(t,-60)}).reverse().slice(0,20).map(function(e){return {d:new Date(e.d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}),m:e.m}})};
    return o}
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('#sup-af [data-pdjp]');if(!b||AFC.busy)return;var r=supAfRec();if(!r)return;var a=b.dataset.pdjp,d=supAfData(r),af={t:d.t,c:d.c.slice(),x:d.x.slice()};
    if(a==='edit'){PDJEC[r.k]={};supAfMount();return}
    if(a==='cancel'){delete PDJEC[r.k];supAfMount();return}
    if(a==='reload'){supPdjLoad(r,true);supAfMount();return}
    if(a==='print'||a==='csv'){var cc=PDJCC[r.k],pj0=(r.af||{}).pj;if(!cc||cc.st!=='ok'||!pj0)return;var own0=PDJ.points(cc.list),cx=supCoachCur(),mn=!!(supAdKey()&&supAdKey().mineur),ids0=PDJ.items(pj0,{cab:false,min:mn});
      if(a==='csv'){var q=function(x){x=String(x==null?'':x);return /[;"\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x},H=pj0.h||[],L=[['Date'].concat(ids0.map(function(id){return PDJ.ITEMS[id].n}),H.map(function(h){return h.t}),['Mot']).map(q).join(';')];
        own0.forEach(function(e){L.push([e.d].concat(ids0.map(function(id){return typeof e.v[id]==='number'?String(e.v[id]).replace('.',','):''}),H.map(function(h){return e.h&&typeof e.h[h.id]==='number'?(e.h[h.id]?'fait':'pas fait'):''}),[e.m||'']).map(q).join(';'))});
        supDownload('point-du-jour-'+String(cx?cx.rep:'athlete').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.csv','\ufeff'+L.join('\r\n'),'text/csv;charset=utf-8');return}
      var t1=PDJ.ymd(),from1=PDJ.add(t1,-27),E=function(x){return PDJ.esc(x)},fd1=function(d){return new Date(d+'T12:00:00').toLocaleDateString('fr-FR')},sg1=PDJ.signals(pj0,own0,{today:t1,comp:(r.af||{}).e,min:mn,words:null}),r28=PDJ.rate(pj0,own0,28,t1),W=own0.filter(function(e){return e.m&&e.d>=from1}).reverse();
      var h='<!doctype html><html lang="fr"><meta charset="utf-8"><title>Point du jour</title><style>body{font:14px/1.5 Georgia,serif;color:#16202a;max-width:760px;margin:28px auto;padding:0 18px}h1{font-size:22px;margin:0}h2{font-size:16px;margin:22px 0 6px;border-bottom:1px solid #ccd;padding-bottom:3px}.mut{color:#667}.row{margin:6px 0 12px;break-inside:avoid}.row b{display:block}.pdj-curve{color:#3b6ea5}table{border-collapse:collapse;width:100%;font-size:12px}td,th{border:1px solid #ccd;padding:3px 5px;text-align:left}@media print{button{display:none}}</style>'
        +'<h1>Point du jour de '+E(cx?cx.rep:'')+'</h1><p class="mut">Du '+E(fd1(from1))+' au '+E(fd1(t1))+' · '+E(PDJ.FREQ[pj0.f])+' · remplissage '+r28.got+' / '+r28.exp+' sur 28 jours</p>'
        +'<h2>Signaux</h2>'+(sg1.length?'<ul>'+sg1.map(function(z){return '<li>'+E(z.text)+'</li>'}).join('')+'</ul>':'<p class="mut">Aucun signal.</p>')
        +'<h2>Courbes (28 jours)</h2>'+ids0.map(function(id){var it=PDJ.ITEMS[id];return '<div class="row"><b>'+E(it.n)+' <span class="mut">(0 = '+E(it.lo)+', 10 = '+E(it.hi)+')</span></b>'+PDJ.curve(own0,id,from1,t1,{h:70,label:it.n})+'</div>'}).join('')
        +(W.length?'<h2>Ses mots</h2><ul>'+W.map(function(e){return '<li><span class="mut">'+E(fd1(e.d))+'</span> « '+E(e.m)+' »</li>'}).join('')+'</ul>':'')
        +'<h2>Réponses</h2><table><tr><th>Date</th>'+ids0.map(function(id){return '<th>'+E(PDJ.ITEMS[id].n)+'</th>'}).join('')+'</tr>'+own0.filter(function(e){return e.d>=from1}).map(function(e){return '<tr><td>'+E(e.d)+'</td>'+ids0.map(function(id){return '<td>'+(typeof e.v[id]==='number'?E(String(e.v[id]).replace('.',',')):'')+'</td>'}).join('')+'</tr>'}).join('')+'</table>'
        +'<p class="mut" style="margin-top:18px">Repères de suivi, pas un diagnostic.</p><p><button onclick="print()">Imprimer ou enregistrer en PDF</button></p></html>';
      var w=window.open('','_blank');if(!w){AFC.msg='Le navigateur a bloqué l’ouverture : autorise les fenêtres pour cette page.';supAfMount();return}w.document.write(h);w.document.close();return}
    if(a==='stop'){if(!confirm('Arrêter le point du jour ? Ses réponses déjà données restent lisibles tant que son espace existe ; le point disparaît de son espace à sa prochaine ouverture.'))return;supAfSave(r,af,'Arrêt…','Point du jour arrêté.',{pj:null});return}
    if(a==='save'){
      var box=document.getElementById('pdj-set');if(!box)return;var f=(box.querySelector('input[name="pdj-f"]:checked')||{}).value||'3';
      var q=[].slice.call(box.querySelectorAll('[data-pdj-q]')).filter(function(x){return x.checked}).map(function(x){return x.dataset.pdjQ});
      var sn=[].slice.call(box.querySelectorAll('[data-pdj-s]')).filter(function(x){return x.checked}).map(function(x){return x.dataset.pdjS}).filter(function(id){return q.indexOf(id)>=0});
      var hb=[].slice.call(box.querySelectorAll('[data-pdj-h]')).map(function(x,i){return {id:'h'+(i+1),t:x.value.trim()}}).filter(function(x){return x.t});
      if(!q.length){alert('Choisis au moins une question.');return}if(q.length>6){alert('Six questions au plus : décoche-en '+(q.length-6)+'.');return}
      var on=!!(r.af&&r.af.pj);delete PDJEC[r.k];
      supAfSave(r,af,'Enregistrement…',on?'Réglage du point du jour enregistré.':'Point du jour activé : il apparaît en tête de son espace à sa prochaine ouverture.',{pj:{q:q,f:f,s:sn,h:hb,w:{}}})}
  });
  /* ---------- 5.12.195 : planning de l'athlète (même éditeur que chez Darius, servi avec le niveau complet) ----------
     Les plans sont rangés par athlète dans store.__planc[<dossier>] (window.planStore) ; déposés chiffrés avec la clé de l'athlète dans l'emplacement « plan » (comme les documents). */
  window.planStore=function(){var c=supCoachCur();if(!c)return store;var m=store.__planc||(store.__planc={});return m[c.id]||(m[c.id]={})};
  window.afRedrawExt=function(){supAfMount()};
  window.afPlanDeposit=function(){
    var k=supAdKey(),r=supAfRec();if(!r)return Promise.resolve('Pas d’espace en ligne pour cet athlète.');
    if(!k)return Promise.resolve('Clé de chiffrement absente de cet appareil : crée-lui un nouveau lien.');
    var o=window.planPayload?window.planPayload():null;if(!o)return Promise.resolve('Rien à déposer : construis d’abord une semaine ou un programme.');
    return Promise.all([supDocEnc(k.key,{titre:'Planning',kind:'plan'}),supDocEnc(k.key,o)]).then(function(x){if(x[1].ct.length>900000)throw new Error('Planning trop lourd.');return supOnlApi({act:'dput',k:r.k,s:'plan',m:x[0],d:x[1]})})
      .then(function(){var P=window.planStore();P.__plandep=new Date().toISOString();saveStore();return o.w.length?'Programme de '+o.w.length+' semaine'+(o.w.length>1?'s':'')+' déposé dans son espace.':'Planning déposé dans son espace.'},function(e){return e&&e.message?e.message:'Dépôt impossible.'})};
  function supPlView(){
    if(!window.planPayload)return null;var o=window.planPayload(),dep=window.planStore().__plandep||'';
    return {has:!!o,weeks:o?o.w.length:0,start:o&&o.start?new Date(o.start+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):'',plans:o?o.p.length:0,dep:dep?new Date(dep).toLocaleDateString('fr-FR'):'',dirty:!!dep&&!!(window.planDirty&&window.planDirty(dep))}}
  function supAfPrefix(r){return r.cgu?'Espace ouvert : conditions acceptées.':r.envoi?'Lien envoyé, conditions pas encore acceptées.':'Lien pas encore envoyé : prépare son contenu, puis copie son lien.'}
  function supAfMount(){
    var host=document.getElementById('sup-af');if(!host)return;
    var r=supOnlOn()?supAfRec():null;if(!r||!window.ADNCoach||!window.ADNCoach.athleteFollow){if(window.ADNCoach&&window.ADNCoach.release)window.ADNCoach.release(host);host.replaceChildren();var ob=document.getElementById('sup-fil');if(ob)ob.remove();return}
    var c=supCoachCur(),to=r.tele?r.tele:'';
    window.ADNCoach.athleteFollow(host,{state:{k:r.k,status:supAfPrefix(r),todo:supAfView(r),docs:supAdView(r),pdj:supPdjView(r),plan:supPlView(),bilan:r.bilan||'',bilanH:r.bilanH||'',tele:to,note:r.note||'',trends:'',mots:supOnlRec(c.id).filter(function(x){return x.kind==='mot'}).map(function(x){return {id:x.rid,date:new Date(x.at).toLocaleDateString('fr-FR'),sub:x.sub==='avant'?'Avant notre séance':'Un mot pour toi',txt:x.txt}}),busy:AFC.busy,msg:AFC.msg,who:'l’athlète',hasLink:false,sent:true}});
    supMsgCoach(host,r);
  }
  /* 5.12.199 : fil de messages du coach avec son athlète ; clé du fil dans store.__online[<dossier>].fk (copie chiffrée du coach), déposée chiffrée avec la clé de l'athlète dans l'emplacement « fil » */
  var MSGC={busy:false,err:''};
  function supMsgCoach(host,r){
    var box=document.getElementById('sup-fil');
    var c=supCoachCur(),o=c&&supOnlMap()[c.id];
    if(!window.MWThread||!o||!o.key||!r){if(box)box.remove();return}
    if(!box){box=document.createElement('div');box.id='sup-fil';host.parentNode.insertBefore(box,host.nextSibling)}
    var T=o.fk||'',sig=r.k+'|'+(r.fil||'')+'|'+(T?1:0)+'|'+(MSGC.busy?1:0)+'|'+MSGC.err;
    if(box.getAttribute('data-sig')===sig)return;box.setAttribute('data-sig',sig);
    if(!r.fil||!T){box.innerHTML='<section class="card" style="margin:0 0 12px"><h3 style="margin:0 0 4px">Messages</h3><p class="tm-mut" style="margin:0 0 8px">'+(r.fil&&!T?'Le fil existe mais sa clé n’est pas sur cet appareil.':'Un fil de texte entre toi et ton athlète'+(r.mineur?' (mineur : son représentant légal pourra le lire si Mental Win l’y rattache)':'')+'. Texte seulement, chiffré : le serveur ne lit rien. Pas pour les urgences ni les sujets sensibles, qui se traitent de vive voix.')+'</p>'+(r.fil&&!T?'':'<div class="actions"><button type="button" class="act" data-cmsg="open"'+(MSGC.busy?' disabled':'')+'>Ouvrir le fil de messages</button></div>')+(MSGC.err?'<p class="tm-hint" role="status">'+esc(MSGC.err)+'</p>':'')+'</section>';return}
    box.textContent='';var th=document.createElement('div');box.appendChild(th);
    window.MWThread.mount(th,{title:'Messages',me:'o',all:true,seen:supKey('adnwin_sup_cmsgseen:'+r.k),names:{o:'Moi',a:String(c.rep||'Athlète'),p:'Parent'},
      notice:'Texte seulement, chiffré. Rien de sensible : cela se dit de vive voix.',
      key:function(){return Promise.resolve(T)},get:function(since){return supOnlApi({act:'mlist',k:r.k,since:since})},put:function(d){return supOnlApi({act:'mput',k:r.k,d:d})},del:function(id){return supOnlApi({act:'mdel',k:r.k,id:id})}});
  }
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#sup-fil [data-cmsg]');if(!b||MSGC.busy)return;var r=supAfRec(),c=supCoachCur(),o=c&&supOnlMap()[c.id];if(!r||!o||!o.key)return;
    MSGC.busy=true;MSGC.err='';var T=window.MWThread.newKey();supMsgCoach(document.getElementById('sup-af'),r);
    supOnlApi({act:'mlist',k:r.k,open:true}).then(function(){return Promise.all([supDocEnc(o.key,{titre:'Messages',kind:'fil'}),supDocEnc(o.key,{t:T})])}).then(function(x){return supOnlApi({act:'dput',k:r.k,s:'fil',m:x[0],d:x[1]})})
      .then(function(){o.fk=T;saveStore();return supOnlApi({act:'list'})}).then(function(j){ONL.items=j.items||[];MSGC.busy=false;supAfMount()},function(){MSGC.busy=false;MSGC.err='Ouverture impossible pour le moment. Réessaie.';var h=document.getElementById('sup-fil');if(h)h.removeAttribute('data-sig');supAfMount()})});
  function supAfRun(r,body,msg,ok){AFC.busy=true;AFC.msg=msg;supAfMount();body.k=r.k;
    return supOnlApi(body).then(function(){return supOnlApi({act:'list'})}).then(function(j){ONL.items=j.items||[];ONL.cat=j.catalogue||ONL.cat;AFC.busy=false;AFC.msg=ok;supAfMount();supOnline();return true}).catch(function(e){AFC.busy=false;AFC.msg=supOnlErr(e);supAfMount();return false})}
  function supAfSave(r,af,msg,ok,extra){
    var body={act:'set',af:{t:af.t?{id:af.t.id}:null,c:af.c.map(function(c){return {id:c.id}}),x:af.x.map(function(x){var o={k:x.k,id:x.id,t:x.t,d:x.d||'',o:x.o||'',q:x.q||'',f:x.f||'',b:Array.isArray(x.b)?x.b:[]};if(x.r){o.r=x.r;o.m=x.m||5}if(supAfIm(x))o.im=1;if(x.g>=1&&x.g<=6)o.g=x.g;return o}),s:''}};
    if(extra)Object.keys(extra).forEach(function(k){body.af[k]=extra[k]});
    return supAfRun(r,body,msg,ok)}
  document.addEventListener('click',function(ev){
    var host=document.getElementById('sup-af');var b=ev.target.closest&&ev.target.closest('#sup-af [data-af]');if(!b||!host||AFC.busy)return;
    var r=supAfRec();if(!r)return;var a=b.dataset.af,id=b.dataset.id||'',d=supAfData(r),af={t:d.t,c:d.c.slice(),x:d.x.slice()};
    if(a==='add'){AFC.add=AFC.add===b.dataset.what?'':b.dataset.what;AFC.msg='';supAfMount();return}
    if(a==='close'){AFC.add='';supAfMount();return}
    if(a==='pick'&&AFC.add==='test'){if(af.t&&!confirm('Remplacer le test en cours par « '+supAfTitle(id)+' » ? Les réponses déjà reçues restent chez toi.'))return;af.t={id:id};
      supAfSave(r,af,'Envoi du test…','Test envoyé : '+supAfTitle(id)+'. Il apparaît dans son espace à sa prochaine ouverture.').then(function(ok){if(ok){AFC.add='';supAfMount()}});return}
    if(a==='pick'&&AFC.add==='carnet'){if(af.c.length>=8)return;if(AFC_CARN.indexOf(id)<0)return;af.c.push({id:id});supAfSave(r,af,'Envoi du carnet…','Carnet envoyé.');return}
    if(a==='rmc'){af.c=af.c.filter(function(c){return c.id!==id});supAfSave(r,af,'Retrait…','Carnet retiré. Les notes déjà reçues restent chez toi.');return}
    if(a==='seec'){supAfSee(id);return}
    if(a==='plopen'){if(window.planOpen)window.planOpen();return}
    if(a==='pldep'){AFC.busy=true;AFC.msg='Dépôt du planning…';supAfMount();window.afPlanDeposit().then(function(m){AFC.busy=false;AFC.msg=m;supAfMount()});return}
    if(a==='plrm'){if(!confirm('Retirer le planning de son espace ?'))return;AFC.busy=true;supAfMount();supOnlApi({act:'ddel',k:r.k,s:'plan'}).then(function(){var P=window.planStore();delete P.__plandep;saveStore();AFC.busy=false;AFC.msg='Planning retiré de son espace.';supAfMount()},function(e){AFC.busy=false;AFC.msg=supOnlErr(e);supAfMount()});return}
    if(a==='pick'&&AFC.add==='exo'){if(af.x.length>=10)return;var e=supAfExoAll().filter(function(x){return x.k+':'+x.id===id})[0];if(!e)return;af.x.push(e);supAfSave(r,af,'Envoi de l’exercice…','Exercice envoyé : '+e.t+'.');return}
    if(a==='rmt'){if(!confirm('Retirer ce test de son espace ? Les réponses déjà reçues restent chez toi.'))return;af.t=null;supAfSave(r,af,'Retrait…','Test retiré.');return}
    if(a==='rmx'){af.x=af.x.filter(function(x){return x.k+':'+x.id!==id});supAfSave(r,af,'Retrait…','Exercice retiré.');return}
    if(a==='save'){var bv=(document.getElementById('af-bil')||{}).value||'',bh=bv?((document.getElementById('af-bilh')||{}).value||''):'',tl=(document.getElementById('af-tele')||{}).value||'',nv=String((document.getElementById('af-not')||{}).value||'').trim();
      supAfRun(r,{act:'set',bilan:bv||null,bilanH:bh||null,tele:tl||null,note:nv||null},'Enregistrement du suivi…','Suivi enregistré pour l’athlète.');return}
  });
  document.addEventListener('change',function(ev){var t=ev.target;if(!t||!t.dataset||t.dataset.afFreq==null||AFC.busy||!t.closest('#sup-af'))return;var r=supAfRec();if(!r)return;
    var d=supAfData(r),af={t:d.t,c:d.c.slice(),x:d.x.map(function(x){return Object.assign({},x)})},e=af.x.filter(function(x){return x.k+':'+x.id===t.dataset.afFreq})[0];if(!e)return;var g=parseInt(t.value,10);if(g>=1&&g<=6)e.g=g;else delete e.g;supAfSave(r,af,'Enregistrement…','Fréquence enregistrée.')});
  /* ---------- 5.12.102 : carte de la semaine (cartes de la pioche de Senseï), activée par Darius dans le dossier (af.w) ----------
     Calculée sur l'appareil (cartesSem) : rien n'est envoyé. Cinq cartes gardées au plus (store.__cartes = [identifiants]) : une sixième oblige à en retirer une. */
  var SUPCV='';
  /* ---------- 5.12.151 : « Mon point du jour » (suivi entre les séances, lot 1) ----------
     Activé par Darius dans le dossier (af.pj). Réponses gardées ici (store.__pdj, une entrée par jour) et transmises par la copie automatique chiffrée :
     Darius les lit sur tous ses appareils, le serveur ne peut pas les lire. Rien n'est montré en retour : ni score, ni couleur, ni analyse. */
  var PDJS={i:0,v:{},h:{},m:'',edit:false,sent:false};
  function pdjOn(){return !!(SUPAT&&!SUPPAR&&SUPI.af&&SUPI.af.pj&&window.PDJ)}
  function pdjCtx(){return {cab:supSport()==='cabinet',min:SUPI.mineur===true}}
  function pdjHabits(){var h=SUPI.af&&SUPI.af.pj&&SUPI.af.pj.h;return Array.isArray(h)?h:[]}
  function pdjSteps(){return PDJ.items(SUPI.af.pj,pdjCtx()).concat(pdjHabits().length?['__hab']:[],['__mot'])}
  function pdjMoments(){var l=store.__moments;if(!Array.isArray(l))l=store.__moments=[];return l}
  /* 5.12.155 (décision de Darius) : la personne garde tous les outils qu'il lui ouvre : boîte à outils locale (store.__boite), alimentée à chaque ouverture, jamais vidée par le retrait d'« À faire maintenant » */
  function pdjBoite(){var b=store.__boite;if(!b||typeof b!=='object'||Array.isArray(b))b=store.__boite={};var ch=false;((SUPI.af||{}).x||[]).forEach(function(x){if(!x||x.k==='fiche')return;var k=x.k+':'+x.id;if(!b[k]||b[k].t!==x.t){b[k]={k:x.k,id:x.id,t:x.t,d:x.d||'',o:x.o||'',q:x.q||'',f:x.f||'',b:Array.isArray(x.b)?x.b.slice(0,8):[],r:x.r||'',m:x.m||0,im:x.im?1:0,at:b[k]?b[k].at:Date.now()};ch=true}});if(ch)saveStore();return b}
  function pdjExos(){var b=pdjBoite();return Object.keys(b).map(function(k){return b[k]}).sort(function(x,y){return (x.at||0)-(y.at||0)})}
  function pdjList(){var l=store.__pdj;if(!Array.isArray(l))l=store.__pdj=[];return l}
  function pdjToday(){var t=PDJ.ymd();return pdjList().filter(function(e){return e&&!e.deleted&&e.d===t})[0]||null}
  function pdjComp(){var e=SUPI.af&&SUPI.af.e;if(!e||!e.d)return '';var n=Math.round((new Date(e.d+'T12:00:00')-new Date(PDJ.ymd()+'T12:00:00'))/864e5);if(n<0)return '';return n===0?esc(e.t)+' : aujourd’hui':esc(e.t)+' dans '+n+' jour'+(n>1?'s':'')}
  function pdjSend(){
    var t=PDJ.ymd(),l=pdjList(),now=new Date().toISOString(),cur=pdjToday();
    var e={id:cur?cur.id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:t,at:cur?cur.at:now,v:Object.assign({},PDJS.v),m:String(PDJS.m||'').trim().slice(0,300),upd:now};if(pdjHabits().length)e.h=Object.assign({},PDJS.h);
    if(cur)l.splice(l.indexOf(cur),1,e);else l.push(e);
    saveStore();PDJS={i:0,v:{},h:{},m:'',edit:false,sent:true};
    if(typeof syPush==='function')try{syPush()}catch(err){}
    supPdj();
  }
  function supPdj(){
    var host=document.getElementById('sup-pdj');if(!host)return;
    if(!pdjOn()){host.innerHTML='';return}
    PDJ.css();
    var pj=SUPI.af.pj,ctx=pdjCtx(),ids=PDJ.items(pj,ctx),t=PDJ.ymd(),list=pdjList(),done=pdjToday(),due=PDJ.due(pj,t,list),comp=pdjComp();
    var h='<section class="card pdj-card" aria-label="Mon point du jour"><div class="pdj-top"><h3 style="margin:0">Mon point du jour</h3><small>'+esc(new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+(comp?' · '+comp:'')+'</small></div>';
    var dc=SUPI.af.dc;if(dc&&dc.t)h+='<div class="pdj-dc" style="margin:4px 0 8px;padding:8px 10px;border-left:3px solid currentColor;background:rgba(127,127,127,.08);border-radius:6px"><small class="tm-mut">Ce qu’on a décidé'+(dc.d?' le '+esc(new Date(dc.d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'})):'')+'</small><p style="margin:2px 0 0;white-space:pre-wrap">'+esc(dc.t)+'</p></div>';
    if((due&&!done&&!PDJS.sent)||PDJS.edit){
      var steps=pdjSteps(),i=Math.min(PDJS.i,steps.length-1),id=steps[i];
      h+='<div class="pdj-prog" aria-hidden="true">'+steps.map(function(_,k){return '<i class="'+(k<i?'on':'')+'"></i>'}).join('')+'</div><div class="pdj-slide" id="pdj-step">';
      if(id==='__hab'){
        h+='<p class="pdj-q">Mes habitudes aujourd’hui</p>'+pdjHabits().map(function(x){var v=PDJS.h[x.id];return '<div class="pdj-hab"><span>'+esc(x.t)+'</span><span class="seg" role="group" aria-label="'+esc(x.t)+'"><button type="button" class="'+(v===1?'on':'')+'" data-pdj="h" data-h="'+esc(x.id)+'" data-n="1" aria-pressed="'+(v===1)+'">Fait</button><button type="button" class="'+(v===0?'on':'')+'" data-pdj="h" data-h="'+esc(x.id)+'" data-n="0" aria-pressed="'+(v===0)+'">Pas fait</button></span></div>'}).join('')
          +'<button type="button" class="act" data-pdj="hnext" style="width:100%;min-height:48px;margin-top:6px">Continuer</button>';
      }else if(id!=='__mot'){
        var it=PDJ.ITEMS[id],cur=PDJS.v[id];
        h+='<p class="pdj-q" id="pdj-ql">'+esc(PDJ.label(id,ctx))+'</p><p class="pdj-anch"><span>0 = '+esc(it.lo)+'</span><span>10 = '+esc(it.hi)+'</span></p><div class="pdj-keys" role="group" aria-labelledby="pdj-ql">';
        for(var n=0;n<=10;n++)h+='<button type="button" class="'+(cur===n?'act on':'sec')+'" data-pdj="v" data-n="'+n+'" aria-pressed="'+(cur===n)+'">'+n+'</button>';
        h+='</div>';
      }else{
        h+='<label class="pdj-q" for="pdj-mot">'+(ctx.min?'Un mot sur ton entraînement ?':'Un mot sur ta journée ?')+'</label><input id="pdj-mot" type="text" maxlength="300" autocomplete="off" value="'+esc(PDJS.m)+'" style="width:100%;margin:6px 0 10px">'
          +'<button type="button" class="act" data-pdj="send" style="width:100%;min-height:48px">Envoyer</button>';
      }
      h+='</div><div class="pdj-nav">'+(i>0?'<button type="button" class="sec tm-mini" data-pdj="back">‹ Précédent</button>':'<span></span>')+'<small class="tm-mut">'+(i+1)+' / '+steps.length+'</small>'+(PDJS.edit?'<button type="button" class="sec tm-mini" data-pdj="cancel">Annuler</button>':'<span></span>')+'</div>';
    }else{
      if(PDJS.sent)h+='<div class="pdj-done" role="status"><span class="pdj-ok" aria-hidden="true">✓</span><p><b>Merci, c’est bien reçu.</b></p>'+(navigator.onLine===false?'<p class="tm-mut">En attente d’envoi : il partira au retour du réseau.</p>':'')+'</div>';
      else if(done)h+='<p style="margin:4px 0">Fait aujourd’hui. Merci.</p>';
      else{var nx=PDJ.nextDue(pj,t,list);h+='<p style="margin:4px 0">Pas de point prévu aujourd’hui.'+(nx?' Prochain point : '+esc(PDJ.dayName(nx))+'.':'')+'</p>'}
      h+=PDJ.dots(pj,list,t)+'<p class="tm-mut" style="margin:0 0 8px;font-size:.85rem">C’est la répétition sur la durée qui compte, pas une série parfaite.</p>';
      h+='<div class="actions" style="flex-wrap:wrap"><a class="sec" href="#/progres">Mes progrès</a>'+(pdjExos().length?'<button type="button" class="sec" data-pdj="moment">J’ai utilisé un outil en vrai</button>':'')+(done?'<button type="button" class="sec" data-pdj="edit">Modifier celui d’aujourd’hui</button>':(!due?'<button type="button" class="sec" data-pdj="edit">Faire un point quand même</button>':''))+'</div>';
      h+='<details style="margin-top:8px"><summary>Un rappel sur mon téléphone</summary><p class="tm-mut" style="margin:6px 0">Une alarme les jours prévus, dans l’agenda de ton téléphone. Elle ne contient aucune de tes réponses.</p><label>Heure <input type="time" id="pdj-h" value="'+esc(supKeyGet('adnwin_pdj_h')||'19:00')+'"></label> <button type="button" class="sec" data-pdj="ics">Ajouter le rappel</button></details>';
    }
    h+='<p class="pdj-foot">'+esc(PDJ.FOOT)+'</p></section>';
    host.innerHTML=h;
    var mot=document.getElementById('pdj-mot');if(mot){mot.oninput=function(){PDJS.m=mot.value}}
  }
  function supKeyGet(k){try{return localStorage.getItem(supKey(k))||''}catch(e){return ''}}
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-pdj]');if(!b||!pdjOn())return;
    var a=b.dataset.pdj,ids=PDJ.items(SUPI.af.pj,pdjCtx()),steps=pdjSteps();
    if(a==='v'){var id=steps[PDJS.i];if(!id||id==='__mot')return;PDJS.v[id]=+b.dataset.n;PDJS.i=Math.min(PDJS.i+1,steps.length-1);supPdj();var f=document.querySelector('#pdj-step button,#pdj-mot');if(f&&PDJS.i===steps.length-1&&f.id==='pdj-mot')try{f.focus({preventScroll:true})}catch(e){}return}
    if(a==='back'){PDJS.i=Math.max(0,PDJS.i-1);supPdj();return}
    if(a==='h'){PDJS.h[b.dataset.h]=+b.dataset.n;supPdj();return}
    if(a==='hnext'){PDJS.i=Math.min(PDJS.i+1,steps.length-1);supPdj();return}
    if(a==='moment'){pdjMomentAsk();return}
    if(a==='send'){var miss=ids.filter(function(x){return typeof PDJS.v[x]!=='number'});if(miss.length){PDJS.i=ids.indexOf(miss[0]);supPdj();return}var m=document.getElementById('pdj-mot');if(m)PDJS.m=m.value;pdjSend();return}
    if(a==='edit'){var cur=pdjToday();PDJS={i:0,v:cur?Object.assign({},cur.v):{},h:cur&&cur.h?Object.assign({},cur.h):{},m:cur?cur.m||'':'',edit:true,sent:false};supPdj();return}
    if(a==='cancel'){PDJS={i:0,v:{},h:{},m:'',edit:false,sent:false};supPdj();return}
    if(a==='ics'){var hh=(document.getElementById('pdj-h')||{}).value||'19:00';try{localStorage.setItem(supKey('adnwin_pdj_h'),hh)}catch(e){}
      var blob=new Blob([PDJ.ics(SUPI.af.pj,hh,location.origin+'/superv/')],{type:'text/calendar'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='mon-point-du-jour.ics';document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(u);l.remove()},2000);return}
  });
  /* 5.12.154 : « J'ai utilisé un outil en vrai » : situation, tension avant / après (0 à 10), outil parmi les exercices envoyés ; gardé ici et transmis par la copie chiffrée */
  function pdjMomentAsk(pre){
    var X=pdjExos();if(!X.length)return;var m=supModal(),opts='<option value="">Choisir</option>'+[0,1,2,3,4,5,6,7,8,9,10].map(function(n){return '<option value="'+n+'">'+n+'</option>'}).join('');
    m.host.innerHTML='<div class="modal-box"><h3>J’ai utilisé un outil en vrai</h3><p class="tm-hint">Un moment réel (entraînement, compétition, vie de tous les jours) où tu as utilisé un de tes outils.</p>'
      +'<label class="q" for="mo-x">Outil</label><select id="mo-x">'+X.map(function(x){var k=x.k+':'+x.id;return '<option value="'+esc(k)+'"'+(pre===k?' selected':'')+'>'+esc(x.t)+'</option>'}).join('')+'</select>'
      +'<label class="q" for="mo-s" style="margin-top:10px">La situation, en une ligne</label><input id="mo-s" type="text" maxlength="160" style="width:100%">'
      +'<label class="q" for="mo-a" style="margin-top:10px">Ta tension avant (0 = calme, 10 = très tendu)</label><select id="mo-a">'+opts+'</select>'
      +'<label class="q" for="mo-b" style="margin-top:10px">Ta tension après</label><select id="mo-b">'+opts+'</select>'
      +'<p id="mo-st" class="tm-hint" role="status"></p><div class="actions" style="margin:12px 0 0"><button type="button" class="act" id="mo-ok">Enregistrer</button><button type="button" class="sec" id="mo-no">Annuler</button></div></div>';
    m.host.querySelector('#mo-no').onclick=m.close;
    m.host.querySelector('#mo-ok').onclick=function(){var q=function(id){return m.host.querySelector(id).value},sit=q('#mo-s').trim();if(!sit){m.host.querySelector('#mo-st').textContent='Écris la situation en quelques mots.';return}
      var ta=q('#mo-a'),tb=q('#mo-b'),now=new Date().toISOString(),e={id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:now,x:q('#mo-x'),sit:sit.slice(0,160),upd:now};if(ta!=='')e.ta=+ta;if(tb!=='')e.tb=+tb;
      pdjMoments().push(e);saveStore();if(typeof syPush==='function')try{syPush()}catch(err){}m.close();var hh=(location.hash||'').replace(/^#\/?/,'');if(hh==='progres')supPdjProg();else supPdj()};
    var f=m.host.querySelector('#mo-s');if(f)f.focus();
  }
  /* « Mes progrès » : régularité, ma semaine, habitudes, maîtrise des outils, vrais moments ; aucune note, aucune analyse */
  function supPdjProg(){
    var box=supFrame();PDJ.css();var pj=(SUPI.af&&SUPI.af.pj)||{},t=PDJ.ymd(),list=pdjList(),L=PDJ.points(list),F=supFaits(),M=pdjMoments().filter(function(x){return !x.deleted}),X=pdjExos(),H=pdjHabits(),W=pj.w||{};
    var d7=L.filter(function(e){return e.d>PDJ.add(t,-7)}).length,d30=L.filter(function(e){return e.d>PDJ.add(t,-30)}).length;
    var h='<section class="card sup-pt"><h2>Mes progrès</h2>'+(supNavOn()?'':'<p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>');
    if(pdjOn())h+='<h3>Ma régularité</h3>'+PDJ.dots(pj,list,t)+'<p style="margin:4px 0"><b>'+d7+'</b> point'+(d7>1?'s':'')+' sur les 7 derniers jours · <b>'+d30+'</b> sur les 30 derniers</p><p class="tm-mut" style="margin:0 0 10px">C’est la répétition sur la durée qui installe un geste, pas une série parfaite.</p>';
    /* 5.12.178 : jours où j'ai fait chaque exercice, 28 derniers jours ; aucun compteur de série, aucune note */
    if(X.length){var now0=Date.now(),days=function(k){var o={};(F[k]||[]).forEach(function(t){o[PDJ.ymd(new Date(+t))]=1});M.forEach(function(e){if(e.x===k)o[PDJ.ymd(new Date(e.at))]=1});return o};
      var rows=X.map(function(x){var k=x.k+':'+x.id,o=days(k),n=0,dots='';for(var i=27;i>=0;i--){var on=!!o[PDJ.ymd(new Date(now0-i*864e5))];if(on)n++;dots+='<i style="display:inline-block;width:9px;height:9px;margin:1px;border-radius:50%;background:'+(on?'#2f7d4f':'rgba(127,127,127,.25)')+'"></i>'}
        return n?'<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;gap:8px"><span>'+esc(x.t)+'</span><b>'+n+' jour'+(n>1?'s':'')+' sur 28</b></div><div role="img" aria-label="'+n+' jours sur 28">'+dots+'</div></div>':''}).join('');
      if(rows)h+='<h3>Mes exercices, jour par jour</h3>'+rows+'<p class="tm-mut" style="margin:0 0 10px">Chaque point vert est un jour où tu l’as fait, le plus ancien à gauche. Un jour sans point n’efface rien : reprends simplement.</p>'}
    var wk=Object.keys(W).filter(function(k){return X.some(function(x){return x.k+':'+x.id===k})});
    if(wk.length){h+='<h3>Ma semaine</h3>'+wk.map(function(k){var x=X.filter(function(y){return y.k+':'+y.id===k})[0],n=PDJ.weekCount(k,F,M,t),g=W[k];return '<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;gap:8px"><span>'+esc(x.t)+'</span><b>'+Math.min(n,g)+' / '+g+'</b></div><div class="pdj-gauge" role="img" aria-label="'+Math.min(n,g)+' sur '+g+'"><i style="width:'+Math.round(100*Math.min(n,g)/g)+'%"></i></div></div>'}).join('')+'<p class="tm-mut" style="margin:0 0 10px">Chaque lundi, une page blanche pour une nouvelle semaine.</p>'}
    if(H.length)h+='<h3>Mes habitudes</h3><ul style="padding-left:18px">'+H.map(function(x){var r=PDJ.habitRate(x.id,list,7,t);return '<li>'+esc(x.t)+' : fait <b>'+r.yes+'</b> fois sur '+r.n+' point'+(r.n>1?'s':'')+' ces 7 derniers jours</li>'}).join('')+'</ul>';
    if(X.length){
      var by={};M.forEach(function(e){if(typeof e.ta==='number'&&typeof e.tb==='number'){var o=by[e.x]||(by[e.x]={n:0,s:0});o.n++;o.s+=e.ta-e.tb}});
      var best=Object.keys(by).filter(function(k){return by[k].n>=2&&by[k].s>0}).sort(function(a,b){return by[b].s/by[b].n-by[a].s/by[a].n}).slice(0,3);
      h+='<h3>Mes outils qui marchent le mieux pour moi</h3>'+(best.length?'<ol style="padding-left:20px">'+best.map(function(k){var x=X.filter(function(y){return y.k+':'+y.id===k})[0];return '<li><b>'+esc(x?x.t:k)+'</b> : ta tension baisse de '+String(Math.round(by[k].s/by[k].n*10)/10).replace('.',',')+' point'+(by[k].s/by[k].n>=2?'s':'')+' en moyenne ('+by[k].n+' fois)</li>'}).join('')+'</ol>':'<p class="tm-mut">Note tes vrais moments (tension avant et après) : dès 2 moments pour un outil, tes outils les plus efficaces apparaîtront ici.</p>');
      h+='<h3>Ma boîte à outils</h3><p class="tm-hint" id="sup-todo-msg" role="status"></p><p class="tm-mut" style="margin:0 0 6px">Tous les outils que ton accompagnant t’a ouverts. Ils restent ici, même quand ils ne sont plus dans « À faire maintenant ».</p>'+X.map(function(x){var k=x.k+':'+x.id;return '<details class="card" style="margin:6px 0;padding:8px 10px"><summary><b>'+esc(x.t)+'</b>'+(x.d?' <span class="tm-mut">· '+esc(x.d)+'</span>':'')+'</summary>'+(x.q?'<p class="tm-mut">'+esc(x.q)+'</p>':'')+(x.b&&x.b.length>1?'<ol>'+x.b.map(function(y){return '<li>'+esc(y)+'</li>'}).join('')+'</ol>':x.b&&x.b.length?'<p>'+esc(x.b[0])+'</p>':'')+(x.o?'<p class="tm-mut"><b>Pourquoi :</b> '+esc(x.o)+'</p>':'')+(x.f?'<p><i>'+esc(x.f)+'</i></p>':'')+'<div class="actions" style="flex-wrap:wrap">'+(x.r&&window.respOpenAt?'<button type="button" class="act tm-mini" data-todo-resp="'+esc(x.r+'/'+(x.m||5))+'">Lancer la respiration guidée</button>':'')+'<button type="button" class="sec tm-mini" data-todo-done="'+esc(k)+'">Je l’ai fait</button></div></details>'}).join('');
      h+='<h3>Maîtrise de mes outils</h3>'+X.map(function(x){var k=x.k+':'+x.id,m=PDJ.mastery(k,F,M);return '<div style="margin:8px 0"><div>'+PDJ.stageDots(m.st)+'<b>'+esc(x.t)+'</b> · '+esc(m.label)+'</div><small class="tm-mut">'+esc(m.next)+'</small></div>'}).join('')+'<p class="tm-mut" style="margin:6px 0 10px">Découvert : fait une fois. Éprouvé : 3 fois, dont une en situation réelle. Intégré : 5 fois au moins, sur 3 semaines différentes.</p>';
      h+='<h3>Mes vrais moments</h3>'+(M.length?'<ul style="padding-left:18px">'+M.slice(-6).reverse().map(function(e){var x=X.filter(function(y){return y.k+':'+y.id===e.x})[0];return '<li>'+esc(new Date(e.at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))+' · '+esc(e.sit)+(x?' · '+esc(x.t):'')+(typeof e.ta==='number'&&typeof e.tb==='number'?' · tension '+e.ta+' → '+e.tb:'')+'</li>'}).join('')+'</ul>':'<p class="tm-mut">Pas encore de moment noté.</p>')
        +'<button type="button" class="act" data-pdj="moment">J’ai utilisé un outil en vrai</button>'}
    if(pdjOn())h+='<p style="margin-top:14px"><a class="sec" href="'+(supNavOn()?'#/terrain':'#/courbes')+'">Mes courbes</a></p>';
    box.innerHTML=h+'</section>';
  }
  /* « Mes courbes » : ses réponses dans le temps, sans analyse, sans items sensibles ni ligne libre */
  function supPdjCurves(){
    var box=supFrame();PDJ.css();var pj=SUPI.af.pj,ctx=pdjCtx(),sens=Array.isArray(pj.s)?pj.s:['douleur'],ids=PDJ.items(pj,ctx).filter(function(id){return sens.indexOf(id)<0}),t=PDJ.ymd(),span=+supKeyGet('adnwin_pdj_span')||28,from=PDJ.add(t,-span+1),list=pdjList();
    var h='<section class="card sup-pt"><h2>'+(supNavOn()?(supCab()?'Au quotidien':'Le terrain'):'Mes courbes')+'</h2>'+(supNavOn()?'':'<p><a class="sec" href="#/progres">‹ Mes progrès</a></p>')+'<p class="lead">Tes réponses à ton point du jour, jour après jour. Elles servent de base à tes échanges avec '+(supSport()==='cabinet'?'ton accompagnant':'ton accompagnant')+'.</p>'
      +'<div class="seg" role="group" aria-label="Période">'+[[28,'4 semaines'],[90,'3 mois']].map(function(x){return '<button type="button" class="'+(span===x[0]?'on':'')+'" data-pdjs="'+x[0]+'" aria-pressed="'+(span===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>';
    if(!PDJ.points(list).length)h+='<p class="tm-mut">Tes courbes apparaîtront après ton premier point.</p>';
    else ids.forEach(function(id){var it=PDJ.ITEMS[id];h+='<div class="pdj-row"><h4>'+esc(it.n)+'<small>0 = '+esc(it.lo)+' · 10 = '+esc(it.hi)+'</small></h4>'+PDJ.curve(list,id,from,t,{label:it.n})+'</div>'});
    box.innerHTML=h+(supNavOn()&&pdjExos().length?'<p style="margin-top:14px"><button type="button" class="act" id="pdj-mom">J’ai utilisé un outil dans un vrai moment</button></p>':'')+'</section>';var mb=box.querySelector('#pdj-mom');if(mb)mb.onclick=function(){pdjMomentAsk()};
    box.querySelectorAll('[data-pdjs]').forEach(function(b){b.onclick=function(){try{localStorage.setItem(supKey('adnwin_pdj_span'),b.dataset.pdjs)}catch(e){}supPdjCurves()}});
  }
  function supCartesKeep(){var s=store.__cartes;if(!Array.isArray(s))s=store.__cartes=[];return s}
  function supCartes(){
    var host=document.getElementById('sup-cartes');if(!host)return;
    var w=SUPAT&&SUPI.af&&SUPI.af.w;if(!w||!window.cartesSem){host.innerHTML='';return}
    var n=cartesSem.week(w.d),c=n>=0?cartesSem.pick(w.s,n):null,keep=supCartesKeep().filter(function(id){return cartesSem.find(id)});
    if(!c&&!keep.length){host.innerHTML='';return}
    cartesSem.css();
    var h='<section class="card" aria-label="Ma carte de la semaine" style="margin-bottom:12px"><h3>'+(c?'Ma carte de la semaine':'Mes cartes')+'</h3>';
    if(c){
      var has=keep.indexOf(c.id)>=0;
      h+=cartesSem.html(c)+'<div class="actions"><button type="button" class="'+(has?'sec':'act')+'" data-cs="keep" data-id="'+esc(c.id)+'">'+(has?'Gardée':'Garder')+'</button><button type="button" class="sec" data-cs="share" data-id="'+esc(c.id)+'">Partager</button></div>';
    }
    if(SUPCV==='swap'&&c&&keep.length>=5){
      h+='<p class="lead">Tu peux garder 5 cartes au plus. Choisis celle que tu retires pour garder la nouvelle :</p>'+keep.map(function(id){var k=cartesSem.find(id);return '<div style="margin:6px 0"><p style="margin:0;font-weight:600">« '+esc(k.text)+' »</p><button type="button" class="sec tm-mini" data-cs="swap" data-id="'+esc(id)+'">Retirer celle-ci</button></div>'}).join('')+'<button type="button" class="sec" data-cs="cancel">Annuler</button>';
    }else if(keep.length){
      h+='<details'+(SUPCV==='mine'?' open':'')+' id="cs-mine" style="margin-top:8px"><summary>Mes cartes gardées ('+keep.length+'/5)</summary>'+keep.map(function(id){var k=cartesSem.find(id);return cartesSem.html(k)+'<div class="actions"><button type="button" class="sec tm-mini" data-cs="share" data-id="'+esc(id)+'">Partager</button><button type="button" class="sec tm-mini" data-cs="drop" data-id="'+esc(id)+'">Retirer</button></div>'}).join('')+'</details>';
    }
    host.innerHTML=h+'</section>';
  }
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-cs]');if(!b||!window.cartesSem)return;
    var a=b.dataset.cs,id=b.dataset.id||'',keep=supCartesKeep();
    if(a==='share'){cartesSem.share(id,b);return}
    if(a==='keep'){if(keep.indexOf(id)>=0)return;if(keep.length>=5){SUPCV='swap';supCartes();return}keep.push(id);saveStore();supCartes();return}
    if(a==='swap'){var w=SUPI.af&&SUPI.af.w,n=w?cartesSem.week(w.d):-1,cur=n>=0?cartesSem.pick(w.s,n):null,i=keep.indexOf(id);if(i<0||!cur)return;keep.splice(i,1);keep.push(cur.id);SUPCV='mine';saveStore();supCartes();return}
    if(a==='cancel'){SUPCV='';supCartes();return}
    if(a==='drop'){var j=keep.indexOf(id);if(j>=0)keep.splice(j,1);SUPCV='mine';saveStore();supCartes();return}
  });

  function supCatalogue(ids){
    var s=supSport();window.ADNCoach.catalogue(document.getElementById('sup-react-catalogue'),{tests:ids.map(function(tid){var t=TM.resolve(TM.tests[tid],null);return {id:tid,title:t.title,description:t.description,parent:TM.tests[tid].respondent==='parent',mode:test_def_mode(tid),modes:t.modes||[],sendable:supCoachOn()&&!!supCoachCur()&&supSendable(tid),sessions:(SUPFULL?tmSorted(tid).slice().reverse().filter(function(se){var cc=supCoachOn()?supCoachCur():null;return !cc||!se.who||String(se.who).toLowerCase()===cc.rep.toLowerCase()}):[]).map(function(se){var at=supSentAt('t'+supRid(se.id));return {id:se.id,who:se.who||'',date:tmDate(se.date)||'',sport:se.sport||s,state:supState(tid,se),sentAt:at?new Date(at).toLocaleString('fr-FR'):'',complete:supEntry(tid,se).complete}})}}),themes:TM_THEMES,sports:SUPSP.map(function(id){return {id:id,label:SPORTS[id].label}}),sport:s,full:SUPFULL,offer:SUPI.offre||'super',query:supQ,remember:function(q){supQ=q},onSessionSport:function(tid,sid,value){var se=tmSession(tid,sid);if(se&&SPORTS[value]){se.sport=value;saveStore();supList()}}});
  }
  /* texte et version : src/legal.py (injectés par build.py) ; publiés aussi sur /cgu/ et /confidentialite/ */
  var SUP_CGU_VER='/*LEGAL_VER*/';
  var SUP_CGU=/*LEGAL_CGU*/[];
  /* conditions propres à l'offre athlète (consommateur majeur) */
  var SUP_CGU_VER_MIN='/*LEGAL_VER_MIN*/';
  var SUP_CGU_MIN=/*LEGAL_CGU_MIN*/[];
  var SUP_CGU_VER_ATH='/*LEGAL_VER_ATH*/';
  var SUP_CGU_ATH=/*LEGAL_CGU_ATH*/[];
  var SUP_CGU_VER_CO='/*LEGAL_VER_CO*/',SUP_CGU_VER_COM='/*LEGAL_VER_COM*/';
  var SUP_CGU_CO=/*LEGAL_CGU_CO*/[],SUP_CGU_COM=/*LEGAL_CGU_COM*/[];
  /* 5.12.178 : athlète d'un coach (accès créé par un coach : SUPI.coach) : conditions propres, identité du coach insérée à l'affichage */
  function supCo(){return SUPAT&&!!SUPI.coach}
  function supCoSections(){var I=SUPI.coach||{},rep={'{{COACH_NOM}}':I.nom,'{{COACH_ADR}}':I.adr,'{{COACH_SIRET}}':I.siret,'{{COACH_MAIL}}':I.mail,'{{COACH_MED}}':I.med||'celui que le Coach lui indique par écrit'},src=supMin()?SUP_CGU_COM:SUP_CGU_CO;
    return src.map(function(s){return [s[0],Object.keys(rep).reduce(function(h,k){return h.split(k).join(esc(rep[k]||'(non renseigné)'))},s[1])]})}
  var SUP_CGU_VER_PAR='/*LEGAL_VER_PAR*/';
  var SUP_CGU_PAR=/*LEGAL_CGU_PAR*/[];
  function supMin(){return SUPAT&&SUPI.mineur===true}
  function supCguVer(){return SUPPAR?SUP_CGU_VER_PAR:supCo()?(supMin()?SUP_CGU_VER_COM:SUP_CGU_VER_CO):supMin()?SUP_CGU_VER_MIN:SUPAT?SUP_CGU_VER_ATH:SUP_CGU_VER}
  /* preuve d'acceptation côté serveur (version et date, rattachées à l'accès) ; renvoyée à l'ouverture suivante si le réseau a manqué */
  var CGU_SENT=false;
  function supCguSend(){
    if(CGU_SENT)return;
    var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}
    if(!c||!window.fetch)return;CGU_SENT=true;
    fetch('/api/sup/cgu',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(SUPPAR?{c:c,v:SUP_CGU_VER_PAR,maj:true}:supCo()?(supMin()?{c:c,v:SUP_CGU_VER_COM,rl:true}:{c:c,v:SUP_CGU_VER_CO,maj:true}):supMin()?{c:c,v:SUP_CGU_VER_MIN,rl:true}:SUPAT?{c:c,v:SUP_CGU_VER_ATH,maj:true}:{c:c,v:SUP_CGU_VER}),cache:'no-store'})
      .then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&window.__SUP)window.__SUP.cgu=j.cgu}).catch(function(){CGU_SENT=false});
  }
  function supCguOk(){try{var v=JSON.parse(localStorage.getItem(supKey('adnwin_sup_cgu'))||'null');return !!(v&&v.v===supCguVer())}catch(e){return false}}
  function supCgu(next){
    if(supCguOk()){next();return}
    window.ADNCoach.consent(SUPAPP,{name:SUPI.nom||'',offer:SUPI.offre||'super',disclosure:supDisclosure(),minor:supMin(),parent:SUPPAR,sections:SUPPAR?SUP_CGU_PAR:supCo()?supCoSections():supMin()?SUP_CGU_MIN:SUPAT?SUP_CGU_ATH:SUP_CGU,onAccept:function(){
      try{localStorage.setItem(supKey('adnwin_sup_cgu'),JSON.stringify({v:supCguVer(),at:new Date().toISOString()}))}catch(e){}
      supCguSend();next();
    }});
  }
  /* ---------- Retour à l'accompagnant : dépôt chiffré ----------
     La clé (dans le lien, après « ~ ») ne quitte jamais l'appareil : le serveur garde seulement un texte chiffré qu'il ne peut pas lire, jusqu'à ce que l'accompagnant le relève.
     Auto : passations terminées de l'offre coach sportif et de l'offre athlète suivi ; manuel : trame, et passations de l'offre « accompagnement » (réponses d'un athlète). */
  var SUP_SENT=supKey('adnwin_sup_sent');
  function supSentMap(){try{return JSON.parse(localStorage.getItem(SUP_SENT)||'{}')||{}}catch(e){return {}}}
  function supSentSet(id,stamp){var m=supSentMap();m[id]=stamp;try{localStorage.setItem(SUP_SENT,JSON.stringify(m))}catch(e){}}
  function supB64(buf){var a=new Uint8Array(buf),s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function supUnb64(t){t=String(t).replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';var s=atob(t),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
  function supCanSend(){return !!(SUPI.key&&window.crypto&&crypto.subtle&&window.fetch)}
  function supRid(t){return String(t||'').replace(/[^A-Za-z0-9_-]/g,'').slice(0,38)}
  function supDeposit(id,payload,stamp,meta){
    if(!supCanSend())return Promise.reject(new Error('cle'));
    var code=SUPI.code||'';if(!code)try{code=localStorage.getItem('adnwin_supcode')||''}catch(e){}
    var iv=crypto.getRandomValues(new Uint8Array(12)),txt=JSON.stringify(payload);
    if(txt.length>180000)return Promise.reject(new Error('gros'));
    return crypto.subtle.importKey('raw',supUnb64(SUPI.key),'AES-GCM',false,['encrypt']).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(txt))}).then(function(ct){
      return fetch('/api/sup/dep',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({c:code,id:id,d:{iv:supB64(iv),ct:supB64(ct)}},meta||{})),cache:'no-store'})
    }).then(function(r){if(r.status===409){if(id==='squelette'){supSentSet('squelette',String(Date.now()))}throw new Error('deja')}if(!r.ok)throw new Error(r.status===429?'plein':'http');if(meta&&SUPI.todo&&meta.tid===SUPI.todo.id&&!SUPI.todo.done)SUPI.todo.done=Date.now();supSentSet(id,stamp||String(Date.now()));try{var dates=JSON.parse(localStorage.getItem(supKey('adnwin_sup_sent_at'))||'{}')||{};dates[id]=Date.now();localStorage.setItem(supKey('adnwin_sup_sent_at'),JSON.stringify(dates))}catch(e){}return r.json().catch(function(){return {}}).then(function(j){if(j&&j.pq){var old=SUPI.pq;SUPI.pq=j.pq;if(!old||old.i!==j.pq.i||old.st!==j.pq.st)SUPI.__pqStale=true}})});
  }
  function supTestPayload(tid,se){
    var t=TM.resolve(TM.tests[tid],se),out={};
    Object.keys(se).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId'].indexOf(k)<0)out[k]=se[k]});
    return {v:1,kind:'test',tid:tid,sid:se.id,label:t.title,at:new Date().toISOString(),sport:se.sport||supSport()||'',who:se.who||'',se:out};
  }
  var SUP_PENDING={},SUP_QUEUE={};
  function supSendTest(tid,se){if(!supEntry(tid,se).complete)return Promise.reject(new Error('incomplet'));var revision=String(se.updatedAt||''),key=se.id+'|'+revision;if(SUP_PENDING[key])return SUP_PENDING[key];var payload=supTestPayload(tid,se);payload=JSON.parse(JSON.stringify(payload));var prior=SUP_QUEUE[se.id]||Promise.resolve(),p=prior.catch(function(){}).then(function(){var meta={tid:tid};try{var A=TM.analyze(TM.resolve(TM.tests[tid],se),se);if(A.alerts&&A.alerts.length)meta.al=1}catch(e){}return supDeposit('t'+supRid(se.id),payload,revision,meta)});SUP_QUEUE[se.id]=p;SUP_PENDING[key]=p;p.then(function(){delete SUP_PENDING[key]},function(){delete SUP_PENDING[key]});return p}
  function supSentText(id,stamp){var m=supSentMap();return m[id]&&(!stamp||m[id]===stamp)}
  var SUP_SYNC=false;
  /* envoie, une à la fois, les passations terminées pas encore transmises (offres coach sportif et athlète suivi) */
  function supSyncAll(){
    if(SUP_SYNC||!SUPFULL||!(SUPCS||SUPAT)||!supCanSend()||navigator.onLine===false)return;
    var todo=[];
    supTests().forEach(function(tid){tmSorted(tid).forEach(function(se){
      try{var c=supEntry(tid,se);if(c.complete&&!supSentText('t'+supRid(se.id),String(se.updatedAt||'')))todo.push([tid,se])}catch(e){}
    })});
    if(!todo.length)return;
    SUP_SYNC=true;var n=0;
    todo.reduce(function(p,x){return p.then(function(){return supSendTest(x[0],x[1]).then(function(){n++},function(){})})},Promise.resolve()).then(function(){SUP_SYNC=false;if(n){if(!/^#\/t\//.test(location.hash))supList();supMsg(n>1?n+' passations transmises à ton accompagnant (chiffrées).':'Une passation transmise à ton accompagnant (chiffrée).')}else supMsg('Envoi non confirmé. Les réponses sont conservées ; réessaie depuis la synthèse ou rouvre cette liste.')});
  }
  /* ---------- Ma trame d'accompagnement (exercice à faire une fois) ----------
     Le coach accompagné décrit sa façon de mener un accompagnement en 6 séances : 4 étapes fixes (mise en route, identité, diagnostic, bilan)
     et, pour la séance 4 (selon les besoins) et la séance 5 (analyse, protocoles), une déclinaison par problématique.
     Brouillon local par accès ; transmission volontaire chiffrée ; export PDF ou texte, que le coach accompagné garde ou t'envoie. */
  var TR_KEY=supKey('adnwin_sup_trame');
  var TR_FIX=[
    ['s1','1. Mise en route','Poser le cadre et l\'état des lieux au début d\'un accompagnement. Prévois au moins un test de personnalité à la séance 1 ou 2 (Profil de personnalité).'],
    ['s2','2. Identité du sportif','Qui la personne veut être comme sportif. Si tu n\'as pas fait le test de personnalité à la séance 1, c\'est ici qu\'il trouve sa place.'],
    ['s3','3. Diagnostic des besoins','Repérer ce qui prime avant de choisir l\'axe de travail.'],
    ['s6','6. Bilan','Mesurer le chemin parcouru et décider de la suite.']
  ];
  var TR_Q=[['obj','Ce que je cherche à obtenir'],['dep','Comment je déroule la séance'],['out','Mes outils (même en dehors de l\'appli)'],['mq','Ce qui me manque'],['ok','À quoi je vois que la séance a atteint son but']];
  var TR_PB=[['conf','Manque de confiance'],['str','Stress'],['org','Organisation'],['mot','Motivation'],['com','Communication'],['sou','Soutien'],['fat','Fatigue'],['pp','Pression des parents'],['pc','Pression du coach ou du club'],['anc','Retrouver vite un état utile (ancre)'],['ble','Blessure d’un athlète'],['con','Concentration et distractions'],['err','Erreur et rebond'],['pre','Préparation de compétition'],['emo','Émotions de jeu (colère, frustration)'],['gro','Place dans le groupe (statut, temps de jeu)'],['tra','Transition (changement de club, fin de carrière, catégorie)']];
  function trLoad(){try{var o=JSON.parse(localStorage.getItem(TR_KEY)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
  var TRD=null;


  function trVal(a,b){return (TRD[a]&&TRD[a][b])||''}
  function trPbVal(id,f){return (TRD.pb&&TRD.pb[id]&&TRD.pb[id][f])||''}

  function trSkSent(){return !!(supSentMap().squelette)}
  function trStamp(){return String((TRD||trLoad()).__updatedAt||'')}


    var trCurrentStep=1,trMessage='',trBusy=false,trSaveFailed=false;
  function supTrame(){TRD=trLoad();trMessage='';try{trCurrentStep=Math.max(1,Math.min(6,+localStorage.getItem(supKey('adnwin_sup_tr_step'))||1))}catch(e){}supFrame();trRefresh()}
  function trRefresh(){
    var box=document.getElementById('sup-view');if(!box||!/^#\/trame/.test(location.hash))return;
    var values={},n=0;['deb','s1','s2','s3','s6','fin'].forEach(function(section){Object.keys(TRD[section]||{}).forEach(function(k){values[section+'.'+k]=TRD[section][k]})});TR_PB.forEach(function(p){['s4','s5','na'].forEach(function(k){values['pb.'+p[0]+'.'+k]=trPbVal(p[0],k)})});
    ['s1','s2','s3','s4','s5','s6'].forEach(function(id){if(id==='s4'||id==='s5'?TR_PB.some(function(x){return trPbVal(x[0],id).trim()||trPbVal(x[0],'na')}):TR_Q.some(function(q){return trVal(id,q[0]).trim()}))n++});
    var old=SUPI.parc==='ancien',locked=old||trSkSent(),steps=old?[1,2,3,4,5,6]:[1,2,3,6],fixed=old?TR_FIX:TR_FIX.map(function(f){return f[0]==='s6'?['s6','4. Bilan','Le modèle de bilan que tu utilises, quelle que soit la problématique : mesurer le chemin parcouru et décider de la suite.']:f});
    if(steps.indexOf(trCurrentStep)<0)trCurrentStep=1;
    var cnt=0;steps.forEach(function(id){var k='s'+id;if(id===4||id===5?TR_PB.some(function(x){return trPbVal(x[0],k).trim()||trPbVal(x[0],'na')}):TR_Q.some(function(q){return trVal(k,q[0]).trim()}))cnt++});
    var status=trSaveFailed?'Enregistrement local impossible : garde cet écran ouvert et exporte ta trame.':trMessage||(old?'Consultation seule : ta trame d\'origine est conservée telle quelle.':trSkSent()?'Trame de départ transmise'+(supSentAt('squelette')?' · '+new Date(supSentAt('squelette')).toLocaleString('fr-FR'):'')+'. Elle ne se renvoie plus : modifie ton document dans « Mes documents ».':!supCanSend()?'Ce lien est trop ancien pour transmettre : demande un nouveau lien à ton accompagnant. Le brouillon reste sur cet appareil.':'Brouillon enregistré sur cet appareil · pas encore transmis');
    window.ADNCoach.coachingPlan(box,{step:trCurrentStep,steps:steps,readOnly:locked,started:cnt,fixed:fixed,questions:TR_Q,problems:TR_PB,values:values,
      title:old?'Ma trame (consultation)':'Ma trame de départ',
      intro:old?['Voici la trame que tu as remplie au départ. Elle est conservée pour consultation : tu ne peux plus la modifier ni la renvoyer.','Pour une nouvelle problématique, utilise le formulaire « une problématique à la fois ».']:locked?['Ta trame de départ est transmise. Tes documents sont des fichiers que tu modifies toi-même.']:['Décris une seule fois comment tu conduis tes trois premières séances et ton bilan : mise en route, identité du sportif, diagnostic des besoins, bilan. Réponds dans tes mots, comme tu travailles aujourd’hui ; une réponse courte est normale.','Les problématiques (séances 4 et suivantes) ne sont pas ici : tu les enverras une par une après ta trame de départ.','Tes réponses restent sur cet appareil jusqu’à ton clic sur « Envoyer ma trame ». Elles sont alors chiffrées pour ton accompagnant. Une fois transmise, la trame ne se renvoie plus.'],
      nextLink:(old||locked)?{href:'#/probleme',label:'Envoyer une problématique'}:undefined,
      backHref:(old||locked)?'#/probleme':undefined,
      status:status,busy:trBusy,canSend:supCanSend()&&!locked,onUpdate:trUpdate,onStep:function(step){trStep(step,true)},onAction:trAction});
  }
  function trUpdate(key,value){if(SUPI.parc==='ancien'||trSkSent())return;var p=key.split('.');if(p[0]==='pb'){TRD.pb=TRD.pb||{};TRD.pb[p[1]]=TRD.pb[p[1]]||{};TRD.pb[p[1]][p[2]]=value}else{TRD[p[0]]=TRD[p[0]]||{};TRD[p[0]][p[1]]=value}TRD.__updatedAt=new Date().toISOString();trMessage='';trSave();trRefresh()}
  function trStep(step,focus){trCurrentStep=Math.max(1,Math.min(6,+step||1));try{localStorage.setItem(supKey('adnwin_sup_tr_step'),String(trCurrentStep))}catch(e){}trRefresh();if(focus){var h=document.querySelector('[data-tr-step="'+trCurrentStep+'"] h3');if(h){h.focus();h.scrollIntoView({block:'start'})}}}
  function trSave(){try{localStorage.setItem(TR_KEY,JSON.stringify(TRD));trSaveFailed=false}catch(e){trSaveFailed=true}}
  function trAction(action){
    if(action==='send'){
      if(SUPI.parc==='ancien'||trSkSent())return;
      if(trBusy)return;if(!['deb','s1','s2','s3','s6','fin'].some(function(k){return Object.keys(TRD[k]||{}).some(function(q){return String(TRD[k][q]||'').trim()})})){supMsg('Commence ta trame avant de la transmettre.');return}
      if(!/personnalit/i.test(JSON.stringify([TRD.s1||{},TRD.s2||{}]))&&!confirm('Ta trame ne mentionne aucun test de personnalité à la séance 1 ou 2. Il aide à adapter la suite de l’accompagnement. Transmettre quand même ?'))return;
      if(!confirm('Ta trame est-elle complète et es-tu sûr de vouloir la transmettre à ton accompagnant ? Elle ne s’envoie qu’une seule fois : elle ne pourra plus être renvoyée, et tes documents se modifient ensuite directement.'))return;
      trBusy=true;trMessage='Chiffrement et envoi…';trRefresh();var revision=trStamp();
      supDeposit('squelette',{v:2,kind:'squelette',label:'Trame de départ',at:new Date().toISOString(),data:{deb:TRD.deb||{},s1:TRD.s1||{},s2:TRD.s2||{},s3:TRD.s3||{},s6:TRD.s6||{},fin:TRD.fin||{}},md:trMdSq()},revision||String(Date.now())).then(function(){trMessage='Dépôt de ta trame de départ confirmé, chiffré.';pbNote='Ta trame de départ est transmise, chiffrée. Tu peux envoyer ta première problématique.';location.hash='#/probleme'},function(e){trMessage=e.message==='deja'?'Ta trame de départ a déjà été transmise (depuis un autre appareil). Passe à tes problématiques.':e.message==='plein'?'Trop d’envois en attente : ton accompagnant doit d’abord relever les précédents.':e.message==='gros'?'Trame trop volumineuse pour l’envoi : exporte-la en PDF.':'Envoi impossible pour le moment. Vérifie ton réseau et réessaie, ou exporte en PDF.'}).finally(function(){trBusy=false;trRefresh()});
    }else if(action==='pdf'){try{pdfDownload(tmFileName(['Trame-accompagnement']),SUPI.parc==='ancien'?trMd():trMdSq());supMsg('')}catch(e){supMsg('Impossible de créer le PDF sur cet appareil.')}}
    else if(action==='copy')supCopy(SUPI.parc==='ancien'?trMd():trMdSq()).then(function(ok){supMsg(ok?'Texte copié.':'Copie impossible sur cet appareil.')});
    else if(action==='clear'&&SUPI.parc!=='ancien'&&!trSkSent()&&confirm('Supprimer toute ta trame sur cet appareil ? Cette action est définitive.')){try{localStorage.removeItem(TR_KEY);TRD={};trSaveFailed=false;trMessage='';trRefresh()}catch(e){supMsg('Suppression impossible sur cet appareil.')}}
  }

  function trMd(){
    if(!TRD)TRD=trLoad();var L=['# Ma trame d\'accompagnement','','*Document personnel du coach accompagné.*',''],E0='(non renseigné)';
    function par(t){return (t||'').trim()||E0}
    L.push('## Mon point de départ','','**Public** : '+par(trVal('deb','pub')),'','**Durée et fréquence** : '+par(trVal('deb','rythme')),'');
    TR_FIX.forEach(function(f){
      L.push('## '+f[1],'');TR_Q.forEach(function(q){L.push('**'+q[1]+'**','',par(trVal(f[0],q[0])),'')});
      if(f[0]==='s3'){
        L.push('## 4. Selon les besoins, et 5. Analyse et protocoles','');
        TR_PB.forEach(function(x){
          var id=x[0];L.push('### '+x[1],'');
          if(trPbVal(id,'na'))L.push('*Je ne sais pas encore, ou je n\'ai pas d\'outil pour cette problématique.*','');
          L.push('**Séance 4 : ce que je fais, avec quoi**','',par(trPbVal(id,'s4')),'','**Séance 5 : comment j\'analyse, quel protocole**','',par(trPbVal(id,'s5')),'');
        });
      }
    });
    L.push('## Pour finir','','**Mon modèle en une phrase**','',par(trVal('fin','phrase')),'','**Là où je me sens le moins outillé**','',par(trVal('fin','manque')),'');
    return L.join('\n');
  }
  /* texte de la trame de départ (même forme que l'ancienne trame pour les étapes 1, 2, 3 et 6, sans problématique) */
  function trMdSq(){
    if(!TRD)TRD=trLoad();var L=['# Ma trame de départ','','*Document personnel du coach accompagné.*',''],E0='(non renseigné)';
    function par(t){return (t||'').trim()||E0}
    L.push('## Mon point de départ','','**Public** : '+par(trVal('deb','pub')),'','**Durée et fréquence** : '+par(trVal('deb','rythme')),'');
    TR_FIX.forEach(function(f){L.push('## '+f[1],'');TR_Q.forEach(function(q){L.push('**'+q[1]+'**','',par(trVal(f[0],q[0])),'')})});
    L.push('## Pour finir','','**Mon modèle en une phrase**','',par(trVal('fin','phrase')),'','**Là où je me sens le moins outillé**','',par(trVal('fin','manque')),'');
    return L.join('\n');
  }
  /* ---------- Une problématique à la fois (nouveau parcours) ----------
     Chaque problématique (17 proposées ou « Autre ») s'écrit puis s'envoie une fois (dépôt chiffré `pb-<id>`) ; l'accompagnant dépose sa fiche en retour. */
  var PB_KEY=supKey('adnwin_sup_pb'),PBD=null,pbCur='',pbBusy=false,pbMsg='',pbNote='';
  function pbLoad(){try{var o=JSON.parse(localStorage.getItem(PB_KEY)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
  function pbSave(){try{localStorage.setItem(PB_KEY,JSON.stringify(PBD))}catch(e){pbMsg='Enregistrement local impossible : garde cet écran ouvert.'}}
  function pbGet(id){return PBD[id]||{titre:'',s4:'',s5:'',na:false}}
  function pbLabel(id){if(id.charAt(0)==='x')return (pbGet(id).titre||'').trim()||'Autre problématique';var x=TR_PB.filter(function(p){return p[0]===id})[0];return x?x[1]:''}
  function pbSentMap(){var m=supSentMap(),o={};Object.keys(m).forEach(function(k){if(k.indexOf('pb-')===0){var id=k.slice(3);o[id]=pbLabel(id)||id}});return o}
  function pbMd(id){var v=pbGet(id);function par(t){return (t||'').trim()||'(non renseigné)'}return ['# Problématique : '+pbLabel(id),'','*Envoyée par le coach accompagné.*','',v.na?'*Je ne sais pas encore, ou je n\'ai pas d\'outil pour cette problématique.*\n':'','**Séance 4 : ce que je fais, avec quoi**','',par(v.s4),'','**Séance 5 : comment j\'analyse, quel protocole**','',par(v.s5),''].join('\n')}
  function pbNewOther(){var m=supSentMap(),n=1;while(PBD['x'+n]&&(String(PBD['x'+n].s4||'').trim()||String(PBD['x'+n].s5||'').trim()||String(PBD['x'+n].titre||'').trim())&&!m['pb-x'+n])n++;if(n===1&&m['pb-x1']){while(m['pb-x'+n])n++}return 'x'+n}
  function supProbleme(id){
    PBD=pbLoad();pbMsg=pbNote;pbNote='';pbCur=/^(conf|str|org|mot|com|sou|fat|pp|pc|anc|ble|con|err|pre|emo|gro|tra|x[0-9]{1,2})$/.test(id||'')?id:'';
    supFrame();pbRefresh();
  }
  function pbRefresh(){
    var box=document.getElementById('sup-view');if(!box||!/^#\/probleme/.test(location.hash))return;
    var sent=pbSentMap(),v=pbGet(pbCur),locked=!!(pbCur&&supSentMap()['pb-'+pbCur]),old=SUPI.parc==='ancien';
    window.ADNCoach.problemForm(box,{problems:TR_PB,current:pbCur,title:pbCur?pbLabel(pbCur):'',values:{s4:v.s4||'',s5:v.s5||'',na:!!v.na,titre:v.titre||''},sent:sent,locked:locked,
      status:pbMsg||(!supCanSend()?'Ce lien est trop ancien pour transmettre : demande un nouveau lien à ton accompagnant. Le brouillon reste sur cet appareil.':pbCur&&!locked?'Brouillon enregistré sur cet appareil · pas encore transmis':''),busy:pbBusy,canSend:supCanSend(),skeletonSent:old||trSkSent(),skeletonOld:old,
      onSelect:function(x){pbMsg='';pbCur=x==='x1'?pbNewOther():x;try{history.replaceState(null,'','#/probleme'+(pbCur?'/'+pbCur:''))}catch(e){}pbRefresh()},
      onUpdate:function(k,val){if(!pbCur||supSentMap()['pb-'+pbCur])return;PBD[pbCur]=PBD[pbCur]||{titre:'',s4:'',s5:'',na:false};PBD[pbCur][k]=val;PBD[pbCur].__updatedAt=new Date().toISOString();pbMsg='';pbSave();pbRefresh()},
      onAction:pbAction});
  }
  function pbAction(a){
    if(!pbCur)return;
    if(a==='copy'){supCopy(pbMd(pbCur)).then(function(ok){pbMsg=ok?'Texte copié.':'Copie impossible sur cet appareil.';pbRefresh()});return}
    if(a!=='send'||pbBusy||supSentMap()['pb-'+pbCur])return;
    var v=pbGet(pbCur);
    if(pbCur.charAt(0)==='x'&&!String(v.titre||'').trim()){pbMsg='Donne un nom à ta problématique avant de l\'envoyer.';pbRefresh();return}
    if(!String(v.s4||'').trim()&&!String(v.s5||'').trim()&&!v.na){pbMsg='Écris au moins une séance, ou coche « je ne sais pas encore », avant d\'envoyer.';pbRefresh();return}
    if(!(SUPI.parc==='ancien'||trSkSent())&&!confirm('Tu n\'as pas encore envoyé ta trame de départ. Envoyer quand même cette problématique ?'))return;
    if(!confirm('Envoyer cette problématique à ton accompagnant ? Elle ne pourra plus être renvoyée : tu recevras sa fiche, que tu modifies toi-même.'))return;
    var id=pbCur,label=pbLabel(id);pbBusy=true;pbMsg='Chiffrement et envoi…';pbRefresh();
    supDeposit('pb-'+id,{v:1,kind:'probleme',label:'Problématique : '+label,pid:id,titre:label,at:new Date().toISOString(),data:{s4:v.s4||'',s5:v.s5||'',na:!!v.na},md:pbMd(id)},String(Date.now())).then(function(){pbMsg='Problématique envoyée, chiffrée. Ton accompagnant va préparer sa fiche. Tu peux en envoyer une autre.'},function(e){pbMsg=e.message==='plein'?'Trop d’envois en attente : ton accompagnant doit d’abord relever les précédents.':e.message==='gros'?'Texte trop volumineux pour l’envoi.':'Envoi impossible pour le moment. Vérifie ton réseau et réessaie.'}).finally(function(){pbBusy=false;pbRefresh()});
  }
  /* ---------- Boîte à outils du coach sportif (offre coachsport, niveau complet) : fiches de test-coachsport-outils.js ---------- */
  function supOutilsOk(){return typeof TM_CSOUTILS==='undefined'||SUPAT?[]:TM_CSOUTILS.filter(function(x){return supAllowed('outil'+x.id)})}
  function supOutilMd(f,m){
    var v=f[m],o=['# '+f.titre+' ('+(m==='eq'?'équipe':'athlète seul')+')','','Durée : '+f.duree+' · '+f.niveau,'',f.but,'','Quand : '+v.quand,'','## Déroulé'];
    v.etapes.forEach(function(x,i){o.push((i+1)+'. '+x)});o.push('','## Phrases utiles');v.phrases.forEach(function(x){o.push('- '+x)});o.push('','## À éviter');v.eviter.forEach(function(x){o.push('- '+x)});
    o.push('','Trame de départ à adapter à ton équipe et à ton sport. En cas de douleur ou de détresse d\'un athlète, oriente vers un professionnel de santé.');return o.join('\n');
  }
  function supOutils(id,mode){var box=supFrame();window.ADNCoach.coachTools(box,{tools:supOutilsOk(),id:id||'',mode:mode==='ind'?'ind':'eq'})}
  /* ligne d'état en tête du résultat (offres coach sportif et athlète suivi) : envoi automatique de la passation terminée */
    function supResultSend(box,tid,se){
    if(!(SUPCS||SUPAT))return;
    var host=document.getElementById('sup-delivery'),text='',retry=false;if(!host)return;
    function draw(){if(host.isConnected)window.ADNCoach.deliveryStatus(host,{text:text,retry:retry,onRetry:send})}
    var state=supEntry(tid,se),id='t'+supRid(se.id),stamp=String(se.updatedAt||'');
    function update(){text=supState(tid,se)+' à ton accompagnant (chiffré)'+(supSentAt(id)?' · '+new Date(supSentAt(id)).toLocaleString('fr-FR'):'')+'. Dépôt confirmé ; la lecture par ton accompagnant n’est pas encore confirmée.';draw()}
    function send(){retry=false;text='Envoi à ton accompagnant, chiffré…';draw();supSendTest(tid,se).then(update,function(){text='Envoi non confirmé. Les réponses sont conservées.';retry=true;draw()})}
    if(!supCanSend()){text="L'envoi à ton accompagnant ne fonctionne pas avec ce lien, trop ancien. Demande-lui de t'envoyer un nouveau lien : tes réponses sont déjà enregistrées sur ton appareil.";draw();return}
    if(supSentText(id,stamp)){update();return}
    if(!state.complete){text=supState(tid,se)+' : les notes, écrits attendus et le thermomètre doivent être complétés avant la transmission.';draw();return}
    send();
  }




  /* « Mes documents » : trame d'accompagnement et retours de problématique déposés par l'accompagnant, chiffrés avec la clé du lien (jamais lue par le serveur) ; affichés dans un cadre isolé */
  function supDocCode(){var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}return c}
  function supDocDecr(d){return crypto.subtle.importKey('raw',supUnb64(SUPI.key),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:supUnb64(d.iv)},k,supUnb64(d.ct))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))})}
  function supDocPost(op,body){return fetch('/api/sup/'+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok&&r.status!==404)throw new Error('http');return {st:r.status,j:j}})})}
  /* 5.12.81 : documents laissés par l'accompagnant à l'athlète suivi (emplacements a01 à a40) : bilans, comptes rendus de séance, autres ; lus ici, téléchargeables. */
  var SUPADOCS=null,SUPADOCS_BUSY=false,SUPAK={bilan:'Bilan',cr:'Compte rendu de séance',doc:'Document'};
  function supADocSeen(){try{return JSON.parse(localStorage.getItem(supKey('adnwin_sup_docseen'))||'{}')||{}}catch(e){return {}}}
  function supADocMark(sl,at){try{var m=supADocSeen();m[sl]=at;localStorage.setItem(supKey('adnwin_sup_docseen'),JSON.stringify(m))}catch(e){}}
  function supADocsLoad(){
    if(SUPADOCS_BUSY||!SUPI.key||!(window.crypto&&crypto.subtle)||navigator.onLine===false)return Promise.resolve(SUPADOCS);SUPADOCS_BUSY=true;
    return supDocPost('docs',{c:supDocCode()}).then(function(r){return Promise.all(((r.j&&r.j.items)||[]).filter(function(d){return /^a\d\d$/.test(d.s)}).map(function(d){return supDocDecr(d.m).then(function(m){return {s:d.s,at:d.at,t:String(m.titre||'Document'),kind:SUPAK[m.kind]?m.kind:'doc',pdf:m.f==='pdf'}},function(){return null})}))})
      .then(function(l){SUPADOCS=l.filter(Boolean).sort(function(a,b){return b.at-a.at});return SUPADOCS},function(){return SUPADOCS}).then(function(x){SUPADOCS_BUSY=false;return x});
  }
  /* 5.12.199 : fil de messages (texte seul) de l'athlète ou du parent avec son accompagnant ; clé du fil déposée par l'accompagnant dans l'emplacement « fil » */
  var SUPMSGN=0,SUPMSGK=null;
  var SUPMSGT=0;
  /* lien « Messages » de l'espace parent (qui n'a pas de menus) et relève des messages non lus au plus une fois par minute */
  /* 5.12.202 : le coach voit quand son accompagnant est intervenu dans son espace (« Agir comme ») */
  function supIntervNote(){
    var v=document.getElementById('sup-view');if(!v||SUPAT||SUPPAR||SUPI.assist)return;var old=document.getElementById('sup-interv');if(old)old.remove();
    var l=SUPI.interv;if(!Array.isArray(l)||!l.length)return;
    var c=document.createElement('section');c.id='sup-interv';c.className='card';
    var h=document.createElement('p');h.className='tm-mut';h.style.margin='0';
    h.textContent='Ton accompagnant est intervenu dans ton espace '+(l.length>1?'à ces dates : ':'le ')+l.map(function(t){return new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}).join(', ')+'.';
    c.appendChild(h);v.insertBefore(c,v.firstChild)}
  function supMsgLink(){
    if(!supMsgOn())return;
    if(SUPPAR){var v=document.getElementById('sup-view');if(v&&!document.getElementById('mw-link')){var c=document.createElement('section');c.id='mw-link';c.className='card';c.innerHTML='<h3 style="margin:0 0 6px">Messages</h3><p class="tm-mut" style="margin:0 0 8px">Le fil partagé avec votre enfant et son accompagnant.</p><a class="act" href="#/messages">Ouvrir les messages'+(SUPMSGN?' ('+SUPMSGN+' nouveau'+(SUPMSGN>1?'x':'')+')':'')+'</a>';v.insertBefore(c,v.firstChild)}}
    if(Date.now()-SUPMSGT>60000){SUPMSGT=Date.now();supMsgPoll()}
  }
  function supMsgOn(){return !!(SUPAT&&SUPI.fil&&SUPI.key&&window.MWThread&&window.crypto&&crypto.subtle)}
  function supMsgSeenKey(){return supKey('adnwin_sup_msgseen')}
  function supMsgKey(){if(SUPMSGK)return Promise.resolve(SUPMSGK);return supDocPost('doc',{c:supDocCode(),s:'fil'}).then(function(r){if(r.st===404||!r.j||!r.j.d)return null;return supDocDecr(r.j.d).then(function(o){SUPMSGK=o&&o.t?String(o.t):null;return SUPMSGK})})}
  function supMsgPost(b){b.c=supDocCode();return supDocPost('msg',b).then(function(r){if(r.st===429)throw new Error('plein');return r.j||{}})}
  function supMsgPoll(){
    if(!supMsgOn()||navigator.onLine===false)return;
    supMsgPost({act:'list',since:window.MWThread.seenGet(supMsgSeenKey())}).then(function(j){var n=((j&&j.items)||[]).filter(function(m){return m.f!==j.me}).length;if(n!==SUPMSGN){SUPMSGN=n;if(supOnLanding(supH0()))renderLanding()}},function(){})}
  function supMsgPage(){
    var box=supFrame();
    box.innerHTML='<section class="card sup-pt"><h2>Messages</h2><p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p><div id="mw-host"></div></section>';
    var me=SUPPAR?'p':'a';
    window.MWThread.mount(box.querySelector('#mw-host'),{title:'Mon fil de messages',me:me,seen:supMsgSeenKey(),names:{o:SUPI.coach&&SUPI.coach.nom?SUPI.coach.nom:'Ton accompagnant',a:SUPPAR?'Son enfant':'Moi',p:SUPPAR?'Moi (parent)':'Parent'},
      notice:SUPPAR?'Ce fil est partagé entre vous, votre enfant et son accompagnant : chacun lit tout ce qui s’y écrit. Ne l’utilisez pas pour les sujets sensibles, qui se traitent de vive voix en séance.':(SUPI.mineur===true?'Ce fil est partagé entre toi, ton accompagnant et, si les parents y ont été rattachés, tes parents : ils peuvent lire tout ce qui s’y écrit. Les sujets sensibles se traitent de vive voix en séance.':'Ce fil est partagé entre toi et ton accompagnant : écris-y une question, une réussite, un message de passage. Les sujets sensibles se traitent de vive voix en séance.'),
      noKey:'Le fil n’est pas encore ouvert : ton accompagnant doit d’abord le préparer.',
      key:function(){return supMsgKey()},get:function(since){return supMsgPost({act:'list',since:since})},put:function(d){return supMsgPost({act:'put',d:d})},del:function(id){return supMsgPost({act:'del',id:id})},
      onSeen:function(){SUPMSGN=0}});
  }
  /* 5.12.82 : planning ou programme de semaines déposé par l'accompagnant (emplacement « plan »), gardé sur l'appareil pour l'usage hors ligne (store.__planVu) */
  var SUPPROG_BUSY=false;
  function supProgLoad(){
    if(SUPPROG_BUSY||!SUPI.key||!(window.crypto&&crypto.subtle)||navigator.onLine===false)return Promise.resolve();SUPPROG_BUSY=true;
    return supDocPost('doc',{c:supDocCode(),s:'plan'}).then(function(r){if(r.st===404||!r.j||!r.j.d){if(r.st===404&&store.__planVu){delete store.__planVu;saveStore()}return}return supDocDecr(r.j.d).then(function(o){if(o&&(Array.isArray(o.w)||Array.isArray(o.p))){var was=JSON.stringify(store.__planVu||null);o={start:/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')?o.start:'',w:(o.w||[]).slice(0,52),p:(o.p||[]).slice(0,12)};if(JSON.stringify(o)!==was){store.__planVu=o;saveStore()}}})}).catch(function(){}).then(function(){SUPPROG_BUSY=false});
  }
  function supProgIcs(wi){
    var P=store.__planVu;if(!P)return;var wk=P.w.length?P.w[wi]:P.p[wi];if(!wk)return;
    var base=P.w.length&&P.start?new Date(P.start+'T12:00:00'):null;if(base)base.setDate(base.getDate()+7*wi);else{base=new Date();base.setDate(base.getDate()-((base.getDay()+6)%7))}
    function pad(n){return ('0'+n).slice(-2)}var now=new Date(),out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mental Win//Mon programme//FR','CALSCALE:GREGORIAN'],n=0;
    function stamp(d){return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+pad(d.getUTCMinutes())+pad(d.getUTCSeconds())+'Z'}
    for(var i=0;i<7;i++)(wk.d[i]||[]).forEach(function(x){if(x[2]!=='me'||!/^\d\d:\d\d$/.test(x[0]))return;var d=new Date(base);d.setDate(base.getDate()+i);var ymd=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate()),st=x[0].replace(':','')+'00',en=/^\d\d:\d\d$/.test(x[1]||'')?x[1].replace(':','')+'00':(pad((+x[0].slice(0,2)+1)%24)+x[0].slice(3,5)+'00');
      n++;out.push('BEGIN:VEVENT','UID:mw-prog-'+Date.now().toString(36)+'-'+n+'@mentalwin','DTSTAMP:'+stamp(now),'DTSTART:'+ymd+'T'+st,'DTEND:'+ymd+'T'+en,'SUMMARY:'+('Exercice mental'+(x[3]?' : '+x[3]:'')).replace(/[\;,]/g,' ').replace(/[\r\n]+/g,' '),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Exercice mental','TRIGGER:-PT10M','END:VALARM','END:VEVENT')});
    out.push('END:VCALENDAR');if(!n){supTodoMsg('Aucun exercice mental dans cette semaine.');return}
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.join('\r\n')],{type:'text/calendar'}));a.download='exercices-mentaux.ics';document.body.appendChild(a);a.click();a.remove();
  }
  function supADocsProps(){var seen=supADocSeen();return SUPADOCS?SUPADOCS.map(function(d){return {s:d.s,title:d.t,kind:SUPAK[d.kind],pdf:d.pdf,date:new Date(d.at).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),isNew:seen[d.s]!==d.at}}):SUPADOCS_BUSY?null:[]}
  function supADocGet(sl){return supDocPost('doc',{c:supDocCode(),s:sl}).then(function(r){if(r.st===404||!r.j||!r.j.d)throw new Error('vide');return supDocDecr(r.j.d)})}
  function supFileName(t,ext){return (String(t||'document').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'document')+'.'+ext}
  function supPdfBlob(b64){var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:'application/pdf'})}
  function supADocDownload(sl,btn){
    if(btn)btn.disabled=true;
    supADocGet(sl).then(function(o){var pdf=!!o.pdf,blob=pdf?supPdfBlob(o.pdf):new Blob([String(o.html||'')],{type:'text/html;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=supFileName(o.titre,pdf?'pdf':'html');document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
      var d=(SUPADOCS||[]).filter(function(x){return x.s===sl})[0];if(d)supADocMark(sl,d.at)},function(e){supTodoMsg(e&&e.message==='vide'?'Ce document n’existe plus.':'Téléchargement impossible pour le moment (connexion ?).')}).then(function(){if(btn)btn.disabled=false})}
  /* 5.12.173 : lecture d'un PDF dans l'appli (pdf.js, servi par /superv/pdfjs/, chargé seulement ici) : pages dessinées à l'écran, document gardé en mémoire (rien n'est écrit sur l'appareil). Hors ligne ou en cas d'échec : le bouton « Télécharger » reste le recours. */
  function supPdfView(box,b64){
    var wrap=document.createElement('div'),st=document.createElement('p');wrap.id='sup-pdf';st.className='tm-mut';st.id='sup-pdf-st';st.textContent='Chargement du PDF…';wrap.appendChild(st);box.appendChild(wrap);
    function fail(){st.textContent='Impossible d’afficher ce PDF ici (connexion ?). Appuie sur « Télécharger » pour l’ouvrir sur ton appareil.'}
    var bin,u8;try{bin=atob(b64);u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i)}catch(e){fail();return}
    import('/superv/pdfjs/pdf.min.mjs').then(function(m){
      m.GlobalWorkerOptions.workerSrc='/superv/pdfjs/pdf.worker.min.mjs';
      return m.getDocument({data:u8,isEvalSupported:false,enableScripting:false}).promise;
    }).then(function(doc){
      var n=Math.min(doc.numPages,100),k=0,dpr=Math.min(window.devicePixelRatio||1,2);st.textContent=doc.numPages>100?'Les 100 premières pages sont affichées : télécharge le document pour voir la suite.':'';
      function next(){
        if(k>=n||!document.getElementById('sup-pdf'))return;k++;
        doc.getPage(k).then(function(pg){
          var w=Math.max(280,Math.min(wrap.clientWidth||360,900)),vp0=pg.getViewport({scale:1}),sc=w/vp0.width,vp=pg.getViewport({scale:sc*dpr}),cv=document.createElement('canvas');
          cv.width=Math.floor(vp.width);cv.height=Math.floor(vp.height);cv.style.cssText='display:block;width:100%;height:auto;margin:0 0 10px;background:#fff;border:1px solid var(--line,#ccc);border-radius:6px';cv.setAttribute('role','img');cv.setAttribute('aria-label','Page '+(k)+' sur '+doc.numPages);
          wrap.appendChild(cv);
          return pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise.then(function(){pg.cleanup()});
        }).then(next,function(){fail()});
      }
      next();
    }).catch(fail);
  }
  function supADocView(sl){
    var box=supFrame();box.innerHTML='<p><a class="sec" href="#/">‹ Mon espace</a></p><p class="lead" id="sup-doc-st">Ouverture…</p>';
    supADocGet(sl).then(function(o){
      var st=document.getElementById('sup-doc-st');if(!st)return;var d=(SUPADOCS||[]).filter(function(x){return x.s===sl})[0];if(d)supADocMark(sl,d.at);
      var h=document.createElement('div');h.innerHTML='<h2></h2><p class="actions"><button type="button" class="act" data-adoc-dl="'+tmEsc(sl)+'">Télécharger</button>'+(o.pdf?'':' <button type="button" class="sec" data-adoc-print="1">Imprimer ou enregistrer en PDF</button>')+'</p>';h.querySelector('h2').textContent=o.titre||'Document';st.replaceWith(h);
      if(o.pdf){supPdfView(box,o.pdf);return}
      var f=document.createElement('iframe');f.id='sup-adoc-frame';f.setAttribute('sandbox','allow-scripts allow-modals');f.setAttribute('title',o.titre||'Document');f.style.cssText='width:100%;height:80vh;border:1px solid var(--line,#ccc);border-radius:8px;background:#fff';f.srcdoc=String(o.html||'');box.appendChild(f);
      SUPADOC_HTML=String(o.html||'');
    }).catch(function(e){var st=document.getElementById('sup-doc-st');if(st)st.textContent=e&&e.message==='vide'?'Ce document n’existe plus.':'Impossible d’ouvrir ce document pour le moment. Vérifie ta connexion.'});
  }
  var SUPADOC_HTML='';
  function supADocPrint(){var w=window.open('','_blank');if(!w){supMsg('Autorise l’ouverture d’une fenêtre pour imprimer.');return}w.document.open();w.document.write(SUPADOC_HTML);w.document.close();setTimeout(function(){try{w.focus();w.print()}catch(e){}},400)}
  function supDocs(id){
    var box=supFrame(),back='<p><a class="sec" href="'+supBackHref()+'" data-back="1">‹ Retour</a></p>';
    if(!SUPI.key||!(window.crypto&&crypto.subtle)){box.innerHTML=back+'<h2>Mes documents</h2><p class="lead">Ce lien ne permet pas d\'ouvrir les documents (clé absente). Demande un nouveau lien à ton accompagnant, ouvre-le en HTTPS dans Chrome ou Safari.</p>';return}
    if(id){
      box.innerHTML='<p><a class="sec" href="#/documents">‹ Mes documents</a></p><p class="lead" id="sup-doc-st">Ouverture…</p>';
      supDocPost('doc',{c:supDocCode(),s:id}).then(function(r){if(r.st===404||!r.j||!r.j.d)throw new Error('vide');return supDocDecr(r.j.d)}).then(function(o){
        var f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-modals');f.setAttribute('title',o.titre||'Document');f.style.cssText='width:100%;height:80vh;border:1px solid var(--line,#ccc);border-radius:8px;background:#fff';f.srcdoc=String(o.html||'');
        var st=document.getElementById('sup-doc-st');if(st)st.replaceWith(Object.assign(document.createElement('h2'),{textContent:o.titre||'Document'}));box.appendChild(f);
      }).catch(function(e){var st=document.getElementById('sup-doc-st');if(st)st.textContent=e&&e.message==='vide'?'Ce document n\'existe plus.':'Impossible d\'ouvrir ce document pour le moment. Vérifie ta connexion ou demande un nouveau lien.'});
      return}
    box.innerHTML=back+'<h2>Mes documents</h2><p class="lead" id="sup-doc-st">Chargement…</p><div id="sup-doc-list"></div>';
    supDocPost('docs',{c:supDocCode()}).then(function(r){return Promise.all((r.j.items||[]).map(function(d){return supDocDecr(d.m).then(function(m){return {s:d.s,at:d.at,t:String(m.titre||'Document'),o:typeof m.o==='number'?m.o:null}},function(){return {s:d.s,at:d.at,t:'Document',o:null}})}))}).then(function(list){
      var st=document.getElementById('sup-doc-st'),host=document.getElementById('sup-doc-list');if(!st||!host)return;
      if(!list.length){st.textContent='Ton accompagnant n\'a encore rien déposé pour toi.';return}
      st.remove();
      var row=function(d,label){return '<div class="card" style="margin-bottom:8px"><b>'+tmEsc(label)+'</b><div class="tm-mut" style="margin:2px 0 8px">'+tmEsc(d.t)+' · déposé le '+tmEsc(new Date(d.at).toLocaleDateString('fr-FR'))+'</div><a class="act" href="#/documents/'+tmEsc(d.s)+'">Ouvrir</a></div>'},h='';
      list.filter(function(d){return d.s==='trame'}).forEach(function(d){h+='<h3>Trame d\'accompagnement</h3>'+row(d,'Trame à suivre')});
      list.filter(function(d){return d.s==='bilan'}).forEach(function(d){h+='<h3>Mon bilan</h3>'+row(d,'Bilan')});
      list.filter(function(d){return d.s==='exemple'}).forEach(function(d){h+='<h3>Exemple travaillé</h3>'+row(d,'Exemple')});
      var rk=function(d){return d.o==null?1e6+Number(d.s.slice(1)):d.o},rv=list.filter(function(d){return d.s!=='trame'&&d.s!=='bilan'&&d.s!=='exemple'}).sort(function(a,b){return rk(a)-rk(b)});
      if(rv.length){h+='<h3>Retours de problématique</h3>';rv.forEach(function(d,i){h+=row(d,'Retour '+(i+1))})}
      host.innerHTML=h;
    }).catch(function(){var st=document.getElementById('sup-doc-st');if(st)st.textContent='Impossible de charger les documents pour le moment. Réessaie plus tard.'})
  }


  /* Sauvegarde du coach accompagné : un fichier chiffré (mot de passe, PBKDF2 + AES-256-GCM) qu'il garde et restaure sur n'importe quel appareil ; rien n'est envoyé en ligne */
  var BK_KEYS=['adnwin_sup_store','adnwin_sup_trame','adnwin_sup_pb','adnwin_sup_sent','adnwin_sup_sent_at','adnwin_sup_sign','adnwin_sup_tr_step'],BK_LAST='adnwin_sup_backup_at';
  function bkDerive(pass,salt){return crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
  function bkRemind(){if(SUPPAR)return '';if(+syGet(SY_AT))return '';if(!SUPI.key&&syCode())return 'Ton lien est trop ancien pour la copie automatique : elle ne peut pas démarrer. Demande un nouveau lien à Darius ; en attendant, fais une sauvegarde en fichier.';var at=0,has=false;try{at=+localStorage.getItem(supKey(BK_LAST))||0;has=BK_KEYS.some(function(k){var v=localStorage.getItem(supKey(k));return v&&v!=='{}'&&v!=='[]'})}catch(e){}
    if(!has)return '';if(!at)return 'Tes données ne sont que sur cet appareil. Fais une sauvegarde : si tu changes d’appareil ou si ton lien est renouvelé, tu pourras tout retrouver.';
    if(Date.now()-at>30*864e5)return 'Ta dernière sauvegarde date du '+new Date(at).toLocaleDateString('fr-FR')+'. Refais-en une pour ne rien perdre.';return ''}
  function bkStatus(){var el=document.getElementById('sup-bk-status');if(!el)return;var at=0;try{at=+localStorage.getItem(supKey(BK_LAST))||0}catch(e){}
    var has=false;try{has=BK_KEYS.some(function(k){var v=localStorage.getItem(supKey(k));return v&&v!=='{}'&&v!=='[]'})}catch(e){}
    if(SUPI.apercu&&!SUPI.assist){var sa=+syGet(SY_AT);el.textContent=sa?'Aperçu en lecture seule : ses données telles qu’à sa dernière copie automatique ('+new Date(sa).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+'). Rien n’est enregistré ni envoyé.':'Aperçu : pas de copie automatique de ses données (elle se fait quand il travaille dans son espace). Rien n’est enregistré ni envoyé.';return}
    var sy=+syGet(SY_AT);if(sy){el.textContent='Copie automatique chiffrée active : ta dernière copie date du '+new Date(sy).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+'. Elle te suit d’un appareil à l’autre avec ton lien.'+(at?' Dernière sauvegarde en fichier : '+new Date(at).toLocaleDateString('fr-FR')+'.':'');return}
    if(!SUPI.key&&syCode()&&!sy){el.textContent='Copie automatique inactive : ton lien est trop ancien (il n’a pas de clé). Demande un nouveau lien à Darius.'+(at?' Dernière sauvegarde en fichier : '+new Date(at).toLocaleDateString('fr-FR')+'.':'');return}
    el.textContent=at?'Dernière sauvegarde : '+new Date(at).toLocaleDateString('fr-FR')+(Date.now()-at>30*864e5?' · pense à en refaire une.':'.'):(has?'Aucune sauvegarde pour le moment : fais-en une pour retrouver tes données si tu changes d’appareil.':'Tes données restent sur cet appareil. Après avoir saisi quelque chose, fais une sauvegarde pour les retrouver ailleurs.')}
  function bkAsk(title,confirmField){return new Promise(function(ok){
    var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(15,18,32,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999';
    o.innerHTML='<form class="card" style="max-width:420px;width:100%;margin:0"><b>'+tmEsc(title)+'</b><p class="tm-mut" style="margin:6px 0 10px">Choisis un mot de passe d’au moins 8 caractères. Il n’est enregistré nulle part : sans lui, la sauvegarde ne peut pas être ouverte.</p><label class="q" for="bk-p1">Mot de passe</label><input id="bk-p1" type="password" autocomplete="off" style="width:100%">'+(confirmField?'<label class="q" for="bk-p2" style="margin-top:8px">Répète le mot de passe</label><input id="bk-p2" type="password" autocomplete="off" style="width:100%">':'')+'<p id="bk-err" role="alert" style="color:var(--bad,#b3261e);min-height:1.2em;margin:8px 0 0"></p><div class="actions"><button type="submit" class="act">Valider</button><button type="button" class="sec" id="bk-x">Annuler</button></div></form>';
    document.body.appendChild(o);var f=o.querySelector('form'),p1=o.querySelector('#bk-p1');p1.focus();
    function done(v){o.remove();ok(v)}
    o.querySelector('#bk-x').onclick=function(){done(null)};
    f.onsubmit=function(e){e.preventDefault();var v=p1.value,er=o.querySelector('#bk-err');if(v.length<8){er.textContent='8 caractères au minimum.';return}if(confirmField&&o.querySelector('#bk-p2').value!==v){er.textContent='Les deux mots de passe ne sont pas identiques.';return}done(v)}})}
  function bkSave(){
    if(!(window.crypto&&crypto.subtle)){alert('Le chiffrement n’est pas disponible ici. Ouvre ton lien en HTTPS dans Chrome ou Safari.');return}
    bkAsk('Sauvegarder mes données',true).then(function(pass){if(!pass)return;
      var data={};BK_KEYS.forEach(function(k){try{var v=localStorage.getItem(supKey(k));if(v!==null)data[k]=v}catch(e){}});
      var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
      return bkDerive(pass,salt).then(function(key){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify({at:new Date().toISOString(),offre:SUPI.offre||'super',data:data})))}).then(function(ct){
        var file={app:'adnwin-sup',v:1,kdf:'PBKDF2-SHA256-250000',salt:supB64(salt),iv:supB64(iv),ct:supB64(ct)},blob=new Blob([JSON.stringify(file)],{type:'application/json'}),a=document.createElement('a');
        a.href=URL.createObjectURL(blob);a.download='adn-win-sauvegarde-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
        try{localStorage.setItem(supKey(BK_LAST),String(Date.now()))}catch(e){}bkStatus();var bc=document.getElementById('sup-bk-card');if(bc)bc.remove();var m=document.getElementById('sup-msg');if(m)m.textContent='Sauvegarde téléchargée. Garde le fichier et ton mot de passe.'})}).catch(function(){alert('La sauvegarde a échoué. Réessaie.')})}
  function bkRestore(file){
    var fr=new FileReader();fr.onerror=function(){alert('Lecture du fichier impossible.')};fr.onload=function(){
      var f;try{f=JSON.parse(String(fr.result||''))}catch(e){f=null}
      if(!f||f.app!=='adnwin-sup'||f.v!==1||!f.salt||!f.iv||!f.ct){alert('Ce fichier n’est pas une sauvegarde ADN Win des coachs accompagnés.');return}
      bkAsk('Restaurer une sauvegarde',false).then(function(pass){if(!pass)return;
        return bkDerive(pass,supUnb64(f.salt)).then(function(key){return crypto.subtle.decrypt({name:'AES-GCM',iv:supUnb64(f.iv)},key,supUnb64(f.ct))}).then(function(pt){
          var o=JSON.parse(new TextDecoder().decode(pt));if(!o||typeof o.data!=='object')throw new Error('x');
          if(!confirm('Restaurer la sauvegarde du '+new Date(o.at).toLocaleDateString('fr-FR')+' ? Les données actuelles de cet appareil pour cet accès seront remplacées.'))return;
          BK_KEYS.forEach(function(k){try{if(typeof o.data[k]==='string')localStorage.setItem(supKey(k),o.data[k]);else localStorage.removeItem(supKey(k))}catch(e){}});
          try{localStorage.setItem(supKey(BK_LAST),String(Date.now()))}catch(e){}
          location.hash='#/tests';location.reload()},function(){alert('Mot de passe incorrect ou fichier abîmé.')})})};
    fr.readAsText(file)}


  /* ---------- Copie automatique chiffrée sur le serveur (4.73) ----------
     Les données du coach (BK_KEYS) sont chiffrées ici (AES-256-GCM, clé dérivée de la clé de son lien, après « ~ ») avant l'envoi : le serveur garde un seul blob qu'il ne peut pas lire.
     Au démarrage : on reprend la copie si elle est plus récente (sans question si rien n'a changé ici) ; ensuite envoi après chaque changement. Sans clé dans le lien, rien n'est envoyé (la sauvegarde manuelle reste là). */
  var SY_AT=supKey('adnwin_sup_sync_at'),SY_H=supKey('adnwin_sup_sync_h'),SY_BUSY=false,SY_TIMER=0;
  function syEnc(t){return new TextEncoder().encode(t)}
  function syGet(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
  function sySet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function syData(){var d={};BK_KEYS.forEach(function(k){var v=syGet(supKey(k));if(v&&v!=='{}'&&v!=='[]')d[k]=v});return d}
  function syCode(){var c=SUPI.code||'';if(!c)try{c=localStorage.getItem('adnwin_supcode')||''}catch(e){}return c}
  function syHash(t){return crypto.subtle.digest('SHA-256',syEnc(t)).then(supB64)}
  function syKey(){return crypto.subtle.digest('SHA-256',syEnc(SUPI.key+'|sync')).then(function(h){return crypto.subtle.importKey('raw',h,'AES-GCM',false,['encrypt','decrypt'])})}
  function syPost(op,body){if(SUPPAR||(SUPI.apercu&&!SUPI.assist&&op!=='sget'))return Promise.resolve(new Response('{}',{status:403,headers:{'Content-Type':'application/json'}}));return fetch('/api/sup/'+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({c:syCode()},body)),cache:'no-store'})}
  function syOk(){return !!(supCanSend()&&navigator.onLine!==false&&syCode())}
  function syPush(){
    if(SY_BUSY||!syOk())return Promise.resolve();
    var d=syData(),text=JSON.stringify(d);if(!Object.keys(d).length)return Promise.resolve();
    SY_BUSY=true;
    return syHash(text).then(function(h){
      if(h===syGet(SY_H))return;
      if(text.length>1000000)return;
      var iv=crypto.getRandomValues(new Uint8Array(12));
      return syKey().then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,syEnc(JSON.stringify({at:new Date().toISOString(),offre:SUPI.offre||'super',data:d})))}).then(function(ct){
        return syPost('sput',{base:+syGet(SY_AT)||0,d:{iv:supB64(iv),ct:supB64(ct)}})}).then(function(r){
          if(r.status===409)return r.json().then(function(j){return syPull(true)});
          if(!r.ok)return;return r.json().then(function(j){if(j&&j.ok&&j.at){sySet(SY_AT,String(j.at));sySet(SY_H,h);bkStatus()}})})
    }).catch(function(){}).then(function(){SY_BUSY=false})}
  /* reprend la copie du serveur si elle est plus récente que celle que cet appareil connaît */
  function syPull(){
    if(!syOk())return Promise.resolve(false);
    return syPost('sget',{}).then(function(r){if(!r.ok)return false;return r.json()}).then(function(j){
      if(!j||!j.ok||!j.d)return false;
      var known=+syGet(SY_AT)||0;if(j.at<=known)return false;
      return syKey().then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:supUnb64(j.d.iv)},k,supUnb64(j.d.ct))}).then(function(pt){
        var o=JSON.parse(new TextDecoder().decode(pt));if(!o||typeof o.data!=='object')return false;
        var local=syData(),lt=JSON.stringify(local);
        return syHash(lt).then(function(lh){
          var changed=Object.keys(local).length>0&&lh!==syGet(SY_H);
          if(changed&&!confirm('Une copie de tes données du '+new Date(o.at).toLocaleDateString('fr-FR')+' existe depuis un autre appareil. La reprendre ? (Elle remplace les données de cet appareil.)')){sySet(SY_AT,String(j.at));return false}
          BK_KEYS.forEach(function(kk){if(typeof o.data[kk]==='string')sySet(supKey(kk),o.data[kk]);else{try{localStorage.removeItem(supKey(kk))}catch(e){}}});
          return syHash(JSON.stringify(syData())).then(function(nh){sySet(SY_AT,String(j.at));sySet(SY_H,nh);if(SUPI.apercu)try{sessionStorage.setItem('ap:__keep','1')}catch(e){}location.reload();return true})})
      })}).catch(function(){return false})}
  /* 5.12.148 (demande de Darius) : « Voir son espace » en lecture seule avec ses données : lecture de sa copie automatique chiffrée (sget), déchiffrée ici avec la clé
     du lien et gardée dans l'onglet seulement ; aucune copie renvoyée (sput bloqué), aucune relève de ses boîtes, aucun dépôt. */
  function apReadOnly(){
    syPull().then(function(done){if(done)return;var sa=+syGet(SY_AT),t='Aperçu en lecture seule'+(sa?' : ses données au '+new Date(sa).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):' : pas de copie automatique de ses données')+'. Rien n’est enregistré ni envoyé.';window.__apBase=t;var el=document.getElementById('ap-txt');if(el)el.textContent=t;bkStatus()});
  }
  function syStart(){
    if(!syOk())return;
    syPull().then(function(done){if(done)return;syPush();
      if(!SY_TIMER){SY_TIMER=setInterval(syPush,45000);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')syPush()})}})}
  /* 5.12.166 : « ‹ Retour » = la page consultée juste avant ; sans page précédente, le menu qui la contient (supBackHref) */
  var SUPH=[],SUPHB=false;
  function supNavNote(){var h=location.hash||'#/',t=SUPH[SUPH.length-1],p=SUPH[SUPH.length-2];if(SUPHB){SUPHB=false;return}if(t===h)return;if(p===h){SUPH.pop();return}SUPH.push(h);if(SUPH.length>60)SUPH.shift()}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-back]');if(!a||!SUPAPP.contains(a))return;if(SUPH.length>1){e.preventDefault();SUPH.pop();SUPHB=true;location.hash=SUPH[SUPH.length-1]}});
  function supGo(){
    supNavNote();
    if(SUPI.sk&&SUPI.parc!=='ancien'&&!trSkSent())supSentSet('squelette',String(SUPI.sk));
    if(location.hash.length>1&&location.hash.charAt(1)!=='/'){location.reload();return}
    if(window.ADNCoach&&!window.ADNCoach.allowed(SUPI)){tmFlush();window.ADNCoach.release(SUPAPP);SUPAPP.replaceChildren();window.ADNCoach.expired(SUPAPP);return}
    if(!SUPI.apercu&&!SUPI.assist&&!supCguOk()){supCgu(supGo);return}
    if(!SUPI.apercu&&!SUPI.assist&&!(window.__SUP&&window.__SUP.cgu&&window.__SUP.cgu.v===supCguVer()))supCguSend();
    var h=(location.hash||'').replace(/^#\/?/,'').split('/');window.scrollTo(0,0);SUPAPP.classList.toggle('sup-home',h[0]===''||h[0]==='tests'||h[0]==='plus');
    if(!SUPSTART&&SUPI.apercu&&!SUPI.assist){SUPSTART=true;apReadOnly()}
    if(!SUPSTART){SUPSTART=true;supCoachMigrate();syStart();supAutoPoll(true);if(!SUPAUTO){SUPAUTO=true;document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')supAutoPoll()});window.addEventListener('hashchange',function(){supAutoPoll()})}supCarPoll().then(function(n){if(n){var h2=(location.hash||'').replace(/^#\/?/,'');if(supOnLanding(h2))supList()}})}
    if(SUPFULL&&h[0]==='t'&&h[1]&&h[2]&&TM.tests[h[1]]&&supAllowed(h[1])){
      var se=tmSession(h[1],h[2]);if(!se){location.hash='#/tests';return}
      var own=se.sport==='coach'&&!SUPCS;window.TM_SELF=!!(own||SUPCS||SUPAT);if(!own){supSetSport(se.sport||supSport());store['f-nom']=se.who||''}
      var box=supFrame();
      if(own&&h[3]==='resultat'){tmViewResult(box,TM.tests[h[1]],se);return}
      if(SUPAT&&(h[3]==='resultat'||h[3]==='compterendu')&&AT_SUIVI.indexOf(h[1])<0){supAck(box,h[1],se);return}
      if(h[3]==='resultat'&&(SUPCS||SUPAT)){tmViewResult(box,TM.tests[h[1]],se);supResultSend(box,h[1],se)}
      else if(h[3]==='resultat'){tmViewResult(box,TM.tests[h[1]],se);if(supEntry(h[1],se).empty)return;
        var t=TM.resolve(TM.tests[h[1]],se),a=TM.analyze(t,se,tmPrevious(h[1],se)),portrait=supPortrait(t,a);
        window.ADNCoach.coachResultTools(document.getElementById('sup-result-extra'),{testId:h[1],sessionId:se.id,mode:se.mode||'',canSend:supCanSend(),complete:supEntry(h[1],se).complete,sent:!!supSentText('t'+supRid(se.id),String(se.updatedAt||'')),status:supStateText(h[1],se),portrait:portrait?Object.assign({},portrait,{date:tmDate(portrait.since)}):null,signature:supSign(),onSignature:supSetSign});}
      else if(h[3]==='compterendu'&&TM.exoLib(h[1]))tmViewCR(box,TM.tests[h[1]],se);
      else{tmViewRun(box,TM.tests[h[1]],se);if(h[3]==='reprendre')requestAnimationFrame(function(){var b=document.getElementById('tm-first-missing');if(b&&!b.hidden)b.click()})}
      return;
    }
    if(h[0]==='outils'&&(SUPCS||SUPI.offre==='super')&&SUPFULL&&typeof TM_CSOUTILS!=='undefined'){supOutils(h[1],h[2]);return}
    if(h[0]==='groupes'&&supGrpOn()){supGrpPage();return}
    if(h[0]==='pdjc'&&h[1]&&supPjOn()){supPjPage(decodeURIComponent(h[1]));return}
    if(h[0]==='pdjg'&&h[1]&&supPjOn()){supPjTeamPage(decodeURIComponent(h[1]));return}
    if((h[0]==='courbes'||(SUPAT&&h[0]==='terrain'))&&pdjOn()){supPdjCurves();return}
    if(h[0]==='progres'&&(pdjOn()||(SUPAT&&pdjExos().length))){supPdjProg();return}
    if(h[0]==='messages'&&supMsgOn()){supMsgPage();return}
    if(SUPAT&&(h[0]==='outils'||h[0]==='portrait'||h[0]==='mois'||h[0]==='tests')){location.replace('#/');return}
    if(h[0]==='portrait'&&((SUPPG&&SUPFULL)||supAutoOn())){supPortraitPage();return}
    if(h[0]==='debriefs'&&(SUPPG||SUPI.offre==='super')&&SUPFULL){supDebriefsPage();return}
    if(h[0]==='mois'&&(SUPPG||SUPI.offre==='super')&&SUPFULL){supMoisPage();return}
    if(h[0]==='photo'){supPhotoPage();return}
    if(h[0]==='trame'){if(h[1]!=='lecture'&&(SUPI.parc==='ancien'||trSkSent())){location.replace('#/probleme');return}supTrame();return}
    if(h[0]==='probleme'){supProbleme(h[1]);return}
    if(h[0]==='documents'&&SUPAT){if(h[1]&&/^a\d\d$/.test(h[1]))supADocView(h[1]);else if(supNavOn()){supList()}else location.replace('#/');return}
    if(h[0]==='documents'){supDocs(/^(trame|bilan|exemple|p(0[1-9]|1[0-9]|20))$/.test(h[1]||'')?h[1]:'');return}
    if(SUPAT&&supNavOn()&&(h[0]==='programme'||h[0]==='suivi')){supList();return}
    if(!SUPAT&&h[0]==='choisir'&&h[1]){var cc=decodeURIComponent(h[1]);if(supCoachs().some(function(x){return x.id===cc})){store.__coachCur=cc;var co=supCoachs().filter(function(x){return x.id===cc})[0];co.last=Date.now();store['f-nom']=co.rep;if(co.sport&&SUPSP.indexOf(co.sport)>-1)supSetSport(co.sport);else saveStore()}location.replace('#/tests');return}
    if(!SUPAT&&h[0]==='cherche'){supQ=decodeURIComponent(h.slice(1).join('/'));location.replace('#/tests');return}
    if(supNavOn()&&!SUPAT&&(h[0]==='athletes'||h[0]==='terrain')&&!SUPFULL){location.replace('#/abonnement');return}
    if(supNavOn()&&!SUPAT&&h[0]==='athletes'&&!supCoachOn()){location.replace('#/');return}
    if(supNavOn()&&!SUPAT&&h[0]==='terrain'&&!supTerrainOn()){location.replace('#/');return}
    supList();supSyncAll();
    if(h[0]==='abonnement')requestAnimationFrame(function(){var a=document.querySelector('#sup-app .sup-abo');if(a&&a.scrollIntoView)a.scrollIntoView({block:'center'})});
  }
  function supStart(){
    SUPAPP=document.getElementById('sup-app');loadStore();if(SUPCS){store['f-sport']='coach';store['f-nom']=SUPI.nom||'Moi';SUPAPP.classList.add('sup-cs')}
    if(SUPPAR){store.__role='parent'}
    if(SUPAT){store['f-nom']=SUPI.nom||'Moi';SUPAPP.classList.add('sup-cs');SUPAPP.classList.add('sup-at');var afs=SUPI.af&&SUPI.af.s;if(afs&&SPORTS[afs]&&store['f-sport']!==afs){store['f-sport']=afs;saveStore()}}
    var e=document.getElementById('f-sport');if(e)e.value=supSport();
    SUPAPP.addEventListener('input',function(e){if(e.target.closest('[data-react-portal="coaching-plan"],[data-react-portal="coach-landing"]'))return;
      if(e.target.id==='sp-nom'){store['f-nom']=e.target.value;saveStore()}
      else if(e.target.id==='sg-nom'){supSetSign('nom',e.target.value)}
      else if(e.target.id==='sg-titre'){supSetSign('titre',e.target.value)}
      else if(e.target.getAttribute&&e.target.getAttribute('data-tr')&&e.target.type!=='checkbox')trSet(e.target);
    });
    SUPAPP.addEventListener('change',function(e){if(e.target.closest('[data-react-portal="coaching-plan"],[data-react-portal="coach-landing"]'))return;if(e.target.getAttribute&&e.target.getAttribute('data-tr')&&e.target.type==='checkbox'){trSet(e.target);return}if(e.target.id==='sup-ia-ok'){var cb=document.getElementById('sup-ia-copy');if(cb)cb.disabled=!e.target.checked;return}if(e.target.id==='sp-sport'){supSetSport(e.target.value);supList();return}if(e.target.getAttribute&&e.target.getAttribute('data-ssp')){var q=e.target.getAttribute('data-ssp').split('/'),qs=tmSession(q[0],q[1]);if(qs&&SPORTS[e.target.value]){qs.sport=e.target.value;saveStore();supList()}}});
    SUPAPP.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(SUPAT&&b.dataset.adocDl){supADocDownload(b.dataset.adocDl,b);return}
      if(SUPAT&&b.dataset.adocPrint){supADocPrint();return}
      if(SUPAT&&b.dataset.planIcs!==undefined){supProgIcs(+b.dataset.planIcs);return}
      if(SUPAT&&b.dataset.pqReload){location.reload();return}
      if(SUPAT&&b.dataset.todoCar){supCarGo(b.dataset.todoCar);return}
      if(SUPAT&&b.dataset.todoResp){var rp=b.dataset.todoResp.split('/');if(window.respOpenAt)window.respOpenAt(rp[0],+rp[1]);return}
      if(SUPAT&&b.dataset.todoDone){b.disabled=true;supExoDone(b.dataset.todoDone,b);return}
      if(b.dataset.outilPdf||b.dataset.outilCopy){
        var oq=(b.dataset.outilPdf||b.dataset.outilCopy).split('/'),of=(typeof TM_CSOUTILS!=='undefined'?TM_CSOUTILS:[]).filter(function(x){return x.id===oq[0]})[0];if(!of)return;
        var omd=supOutilMd(of,oq[1]==='ind'?'ind':'eq');
        if(b.dataset.outilPdf){try{pdfDownload(tmFileName([of.titre,oq[1]==='ind'?'athlete':'equipe']),omd);supMsg('')}catch(x){supMsg('Impossible de créer le PDF sur cet appareil.')}}
        else supCopy(omd).then(function(ok){supMsg(ok?'Texte copié.':'Copie impossible sur cet appareil.')});
        return;
      }
      if(b.dataset.trNav){trStep(b.dataset.trNav,true);return}
      if(b.dataset.send){
        var sq=b.dataset.send.split('/'),sse=tmSession(sq[0],sq[1]);if(!sse)return;
        if(!supEntry(sq[0],sse).complete){supMsg('Complète les réponses attendues et le thermomètre avant l’envoi.');return}
        if(!confirm('Envoyer ces réponses à ton accompagnateur, chiffrées ? Elles contiennent les réponses de ton athlète : le repère ne doit contenir aucun nom, et ton athlète doit en être informé.'))return;
        if(b.disabled)return;b.disabled=true;var sm=document.getElementById('sup-send-msg');if(sm)sm.textContent='Envoi…';
        supSendTest(sq[0],sse).then(function(){if(sm)sm.textContent='Dépôt confirmé, chiffré · '+new Date().toLocaleString('fr-FR')+'.';var status=document.getElementById('sup-result-state');if(status&&status.dataset.sid===sse.id)status.textContent=supStateText(sq[0],sse)},function(){b.disabled=false;if(sm)sm.textContent='Envoi non confirmé. Tes réponses sont conservées : réessaie.'});
        return;
      }
      if(b.dataset.ia&&SUPFULL){
        var ip=b.dataset.ia.split('/'),it=TM.tests[ip[0]],ise=tmSession(ip[0],ip[1]);if(!it||!ise)return;
        try{
          var itr=TM.resolve(it,ise),ia=TM.analyze(itr,ise,tmPrevious(ip[0],ise));
          var own=itr.aiSystem?'\n\nConsignes propres à ce test :\n'+itr.aiSystem.split('le praticien').join('le coach').split('praticien').join('coach'):'';
          var txt=SUP_IA_HEAD+own+'\n\n---\n'+tmAiText(itr,ise,ia)+'\n---\n\n'+SUP_IA_TAIL;
          supCopy(txt).then(function(ok){var im=document.getElementById('sup-ia-msg');if(im)im.textContent=(ok?'Texte copié : colle-le dans ton outil d\'IA, puis compare avec ta propre lecture.':'Copie impossible sur cet appareil.')});
        }catch(x){var im2=document.getElementById('sup-ia-msg');if(im2)im2.textContent='Impossible de préparer le texte.'}
        return;
      }
      if(b.dataset.pcr||b.dataset.pguide){
        var pr=(b.dataset.pcr||b.dataset.pguide).split('/'),pt=TM.tests[pr[0]],pse=tmSession(pr[0],pr[1]);if(!pt||!pse)return;
        try{
          var ptr=TM.resolve(pt,pse),PP=supPortrait(ptr,TM.analyze(ptr,pse,tmPrevious(pr[0],pse)));if(!PP)return;
          var ps=supSport();pdfDownload(tmFileName([ptr.title,b.dataset.pcr?'compte-rendu':'guide-entretien',(pse.who||'').trim()||null,SPORTS[ps]?SPORTS[ps].label:null].filter(Boolean)),b.dataset.pcr?supCrMd(ptr,pse,PP):supGuideMd(ptr,pse,PP));
          var pm=document.getElementById('sup-pc-msg');if(pm)pm.textContent='';
        }catch(x){var pm2=document.getElementById('sup-pc-msg');if(pm2)pm2.textContent='Impossible de créer le PDF sur cet appareil.'}
        return;
      }
      if(b.dataset.kit){
        var s=supSport();if(!s){supMsg('Choisis d\'abord le sport de l’athlète : les formulations s\'y adaptent.');return}
        var kt=TM.tests[b.dataset.kit],fl=!!b.dataset.full&&SUPFULL,ms=document.getElementById('kitm-'+b.dataset.kit),mv=ms?ms.value:(b.dataset.mode||null);
        try{pdfDownload(tmFileName([TM.resolve(kt,null).title,fl?'kit-complet':'fiche-vierge',mv,SPORTS[s].label]),tmKitMd(kt,!fl,mv));supMsg('')}catch(x){supMsg('Impossible de créer le PDF sur cet appareil.')}
        return;
      }
      if(b.dataset.new&&SUPFULL){
        var nsel=document.getElementById('nsp-'+b.dataset.new),sp=(nsel&&nsel.value)||supSport();if(!sp||!SPORTS[sp]){supMsg(SUPAT?'Choisis d\'abord ton sport.':'Choisis d\'abord le sport de l’athlète.');return}
        supSetSport(sp);var se=tmCreate(b.dataset.new);se.sport=sp;se.who=(store['f-nom']||'').trim();saveStore();location.hash='#/t/'+b.dataset.new+'/'+se.id;return;
      }
      if(b.dataset.del&&SUPFULL){var p=b.dataset.del.split('/');if(confirm('Supprimer cette passation ?')){var l=(store.__tests&&store.__tests[p[0]])||[];store.__tests[p[0]]=l.filter(function(x){return x.id!==p[1]});saveStore();supList()}return}
      if(b.id==='sup-pay'){supPay(b);return}
      if(b.dataset.envoi&&SUPFULL){supSendDialog(b.dataset.envoi);return}
      if(b.id==='sup-bk-save'||b.id==='sup-bk-remind'){bkSave();return}
      if(b.id==='sup-bk-restore'){var bf=document.getElementById('sup-bk-file');if(bf)bf.click();return}
      if(b.id==='sup-wipe'){if(confirm('Supprimer les passations de cet accès sur cet appareil ? Cette action est définitive.')){var sp2=supSport();store={};store['f-sport']=sp2;if(SUPAT)store['f-nom']=SUPI.nom||'Moi';saveStore();location.hash='#/tests';supGo()}return}
    });
    SUPAPP.addEventListener('change',function(e){var t=e.target;if(t&&t.id==='sup-bk-file'){var f=t.files&&t.files[0];t.value='';if(f)bkRestore(f)}});
    window.addEventListener('hashchange',supGo);
    supGo();
  }
