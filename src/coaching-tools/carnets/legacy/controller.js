  /* =====================================================================
     CARNETS DE SUIVI (tous espaces, pensé pour le cabinet) : carnets courts (4.27 : seize onglets, dont colère, concentration, motivation, semaine et ancre) remplis entre les séances ou en séance : sommeil, inquiétude, rituels, deuil, douleur,
     échanges (couple / famille), changement de vie. Un formulaire par carnet décrit dans CARN (champs, résumé) ; liste récente, résumé chiffré, copie.
     Trame de départ, niveau « À tester » (carnets de TCC : sommeil / inquiétude / rituels / douleur ; carnets de repères pour les autres). Aucun diagnostic, aucun conseil médical ;
     l'efficacité du sommeil est un repère de suivi (seuil de 85 % de la littérature), les consignes de restriction du sommeil restent décidées par le praticien.
     TCC-I (2.94, demandée par Darius qui en prend la responsabilité clinique) : onglet « TCC-I » = questions préalables (contre-indications à la restriction), fenêtre de sommeil calculée
     d'après le carnet de sommeil, ajustement hebdomadaire proposé (+15 min si efficacité >= 85 %, -15 min si < 80 %, plancher 5 h), fiches contrôle du stimulus / hygiène / cognitif à copier.
     Protocole classique de TCC-I (restriction, contrôle du stimulus, volet cognitif) ; les décisions restent celles du praticien. Entrées k:'tcci' (kind 'ci' = questions préalables, kind 'fen' = fenêtres).
     Données dans le dossier ouvert : store.__carnets = entrées { id, k:<carnet>, at, upd, date, …champs, deleted? }, fusionnées par id, jamais envoyées à l'IA.
     Demandé par Darius le 2026-10-24.
     ===================================================================== */
  (function(){
    var ov=null,cur='sommeil',msg='',remote=null,sendBusy=false,view=null;
    /* 5.12.31 : dans le portail des coachs accompagnés, les carnets d'un athlète sont rangés par athlète (champ cid) et la vue est limitée à certains carnets (view.only). */
    function scope(){try{return window.__carnScope?window.__carnScope():null}catch(e){return null}}
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function dossier(){if(remote)return 'carnet';return (typeof v==='function'&&v('f-nom'))||''}
    function nid(){return 'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function nowIso(){return new Date().toISOString()}
    function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function dstr(x){try{return new Date(x+'T12:00:00').toLocaleDateString('fr-FR')}catch(e){return ''}}
    function act(k){var sc=scope();return (store.__carnets||[]).filter(function(x){return !x.deleted&&x.k===k&&(!sc||x.cid===sc)}).sort(function(a,b){return (a.date||'')<(b.date||'')?1:(a.date||'')>(b.date||'')?-1:(a.at<b.at?1:-1)})}
    function put(o){var sc=scope();if(sc)o.cid=sc;o.upd=nowIso();if(!o.at)o.at=o.upd;var a=(store.__carnets=store.__carnets||[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);saveStore()}
    function del(id){var a=store.__carnets||[],i=a.findIndex(function(x){return x.id===id});if(i>=0){a[i]={id:id,deleted:true,at:nowIso(),upd:nowIso()};saveStore()}}
    function F(n){return String(Math.round(n*10)/10).replace('.',',')}
    function mins(t){if(!t)return null;var p=t.split(':');return (+p[0])*60+(+p[1])}
    /* efficacité du sommeil = temps réellement dormi / temps passé au lit */
    function eff(e){var c=mins(e.coucher),l=mins(e.lever);if(c==null||l==null)return null;var tib=(l-c+1440)%1440;if(!tib)return null;var dormi=tib-(+e.lat||0)-(+e.eveil||0);return Math.max(0,Math.min(100,Math.round(100*dormi/tib)))}
    /* champs : [id, libellé, type (d date, t heure, n nombre, x texte, r curseur 0-10 ou 0-100, s choix), options] */
    var CARN={
      sommeil:{t:'Sommeil',intro:"Carnet de sommeil à remplir chaque matin pendant au moins deux semaines. L'efficacité (temps dormi sur temps passé au lit) est un repère de suivi ; les consignes (horaires, restriction) restent décidées par le praticien.",
        f:[['date','Nuit du','d'],['coucher','Heure du coucher','t'],['lever','Heure du lever','t'],['lat','Temps pour s’endormir (min)','n'],['rev','Réveils dans la nuit','n'],['eveil','Temps éveillé la nuit (min)','n'],['q','Qualité ressentie','r',10,'0 = très mauvaise, 10 = très bonne'],['note','Note (café, écrans, stress…)','x']],
        line:function(e){var x=eff(e);return 'Couché '+esc(e.coucher||'?')+', levé '+esc(e.lever||'?')+' · endormissement '+(e.lat||0)+' min · réveils '+(e.rev||0)+' · qualité '+(e.q!=null?e.q:'?')+'/10'+(x!=null?' · <b>efficacité '+x+' %</b>':'')},
        stat:function(L){var xs=L.slice(0,7).map(eff).filter(function(x){return x!=null});if(!xs.length)return '';var m=xs.reduce(function(a,b){return a+b},0)/xs.length;return 'Efficacité moyenne sur '+xs.length+' nuit'+(xs.length>1?'s':'')+' : <b>'+Math.round(m)+' %</b> (repère de la littérature : 85 % ou plus).'}},
      inquietude:{t:'Inquiétude',intro:"À remplir quand un souci revient en boucle. Le but est de distinguer ce qui relève d'un problème à résoudre (on agit) de ce qui relève de l'incertitude (on apprend à la supporter).",
        f:[['date','Date','d'],['sujet','Le souci en une phrase','x'],['int','Intensité','r',100,'0 = aucune, 100 = maximale'],['type','C’est…','s',[['agir','Un problème sur lequel je peux agir'],['lacher','Une incertitude que je ne contrôle pas']]],['plan','Ce que je fais (action prévue, ou ce que je laisse passer)','x'],['dur','Temps passé à m’inquiéter (min)','n']],
        line:function(e){return esc(e.sujet||'')+' · '+(e.int!=null?e.int+'/100':'')+' · '+(e.type==='agir'?'à agir':'à laisser')+(e.dur?' · '+e.dur+' min':'')+(e.plan?' · '+esc(e.plan):'')},
        stat:function(L){if(!L.length)return '';var a=L.filter(function(e){return e.type==='agir'}).length;return L.length+' souci'+(L.length>1?'s':'')+' noté'+(L.length>1?'s':'')+' : '+a+' à agir, '+(L.length-a)+' à laisser · temps moyen '+F(L.reduce(function(s,e){return s+(+e.dur||0)},0)/L.length)+' min.'}},
      rituels:{t:'Rituels',intro:"À remplir après une obsession ou un rituel. Noter aussi quand la personne a résisté : c'est la mesure de progrès, pas l'absence de pensée.",
        f:[['date','Date','d'],['decl','Déclencheur (lieu, situation)','x'],['obs','La pensée ou le doute','x'],['int','Angoisse avant','r',100,'0 = aucune, 100 = maximale'],['res','Résultat','s',[['resiste','J’ai résisté au rituel'],['cede','J’ai fait le rituel']]],['dur','Durée du rituel (min)','n'],['apres','Angoisse après','r',100,'0 = aucune, 100 = maximale']],
        line:function(e){return esc(e.decl||'')+' · '+(e.res==='resiste'?'résisté':'rituel fait')+' · '+(e.int!=null?e.int:'?')+' → '+(e.apres!=null?e.apres:'?')+(e.dur?' · '+e.dur+' min':'')},
        stat:function(L){if(!L.length)return '';var r=L.filter(function(e){return e.res==='resiste'}).length;return L.length+' épisode'+(L.length>1?'s':'')+' : résisté '+r+' ('+Math.round(100*r/L.length)+' %) · durée moyenne des rituels '+F(L.reduce(function(s,e){return s+(+e.dur||0)},0)/L.length)+' min.'}},
      deuil:{t:'Deuil',intro:"Carnet de repères pour traverser un deuil ou une séparation : moments difficiles, ce qui aide, souvenirs à garder. Aucun rythme imposé.",
        f:[['date','Date','d'],['mom','Moment difficile (ou beau souvenir)','x'],['int','Intensité de l’émotion','r',100,'0 = aucune, 100 = maximale'],['aide','Ce qui m’a aidé','x'],['souv','Un souvenir à garder','x']],
        line:function(e){return esc(e.mom||'')+' · '+(e.int!=null?e.int+'/100':'')+(e.aide?' · aidé par : '+esc(e.aide):'')},
        stat:function(L){if(!L.length)return '';return L.length+' note'+(L.length>1?'s':'')+' · intensité moyenne '+Math.round(L.reduce(function(s,e){return s+(+e.int||0)},0)/L.length)+'/100.'}},
      douleur:{t:'Douleur',intro:"À remplir chaque soir. Le but est de repérer le lien entre activité, humeur et douleur, pas de la supprimer. Toute douleur nouvelle ou inexpliquée relève d'un avis médical.",
        f:[['date','Date','d'],['int','Douleur moyenne','r',10,'0 = aucune, 10 = maximale'],['fait','Activité faite malgré la douleur','x'],['evite','Activité évitée','x'],['hum','Humeur','r',10,'0 = très mauvaise, 10 = très bonne'],['aide','Ce qui a aidé','x']],
        line:function(e){return 'Douleur '+(e.int!=null?e.int:'?')+'/10 · humeur '+(e.hum!=null?e.hum:'?')+'/10'+(e.fait?' · fait : '+esc(e.fait):'')+(e.evite?' · évité : '+esc(e.evite):'')},
        stat:function(L){var a=L.slice(0,7);if(!a.length)return '';return 'Moyenne des '+a.length+' dernier'+(a.length>1?'s':'')+' jour'+(a.length>1?'s':'')+' : douleur '+F(a.reduce(function(s,e){return s+(+e.int||0)},0)/a.length)+'/10, humeur '+F(a.reduce(function(s,e){return s+(+e.hum||0)},0)/a.length)+'/10.'}},
      echanges:{t:'Échanges',intro:"Carnet d'un échange difficile avec un proche : ce qui s'est passé, le ressenti, le besoin, ce qui a été dit, le résultat. Du point de vue de la personne qui le remplit, sans juger l'autre.",
        f:[['date','Date','d'],['sit','La situation en une phrase','x'],['ress','Ce que j’ai ressenti','x'],['bes','Ce dont j’avais besoin','x'],['dit','Ce que j’ai dit ou fait','x'],['res','Comment ça s’est terminé','x'],['int','Tension ressentie','r',10,'0 = aucune, 10 = maximale']],
        line:function(e){return esc(e.sit||'')+' · tension '+(e.int!=null?e.int:'?')+'/10'+(e.bes?' · besoin : '+esc(e.bes):'')+(e.res?' · fin : '+esc(e.res):'')},
        stat:function(L){if(!L.length)return '';return L.length+' échange'+(L.length>1?'s':'')+' noté'+(L.length>1?'s':'')+' · tension moyenne '+F(L.reduce(function(s,e){return s+(+e.int||0)},0)/L.length)+'/10.'}},
      transition:{t:'Changement',intro:"Carnet de repères pour un changement de vie : ce qui a changé, ce qui manque, ce qui reste solide, un petit pas.",
        f:[['date','Date','d'],['chg','Ce qui a changé cette semaine','x'],['man','Ce qui me manque','x'],['sol','Ce qui reste solide','x'],['pas','Le petit pas que je fais','x'],['hum','Moral','r',10,'0 = très bas, 10 = très bon']],
        line:function(e){return esc(e.chg||'')+(e.pas?' · petit pas : '+esc(e.pas):'')+' · moral '+(e.hum!=null?e.hum:'?')+'/10'},
        stat:function(L){if(!L.length)return '';return L.length+' note'+(L.length>1?'s':'')+' · moral moyen '+F(L.reduce(function(s,e){return s+(+e.hum||0)},0)/L.length)+'/10.'}}
    };
    CARN.reprise={t:'Reprise',intro:"Carnet de reprise après une blessure, rempli après chaque séance de rééducation ou d'entraînement. Il suit la douleur, la confiance et la peur de se blesser à nouveau. Le palier franchi est celui que le kiné ou le médecin a validé : le carnet ne décide jamais de la charge. Toute douleur nouvelle, gonflement ou instabilité : retour au kiné ou au médecin.",
        f:[['date','Date','d'],['pal','Palier validé par le kiné (ce que j’ai fait)','x'],['dou','Douleur pendant ou après','r',10,'0 = aucune, 10 = maximale'],['conf','Confiance dans mon membre ou mon corps','r',10,'0 = aucune, 10 = totale'],['peur','Peur de me blesser à nouveau','r',100,'0 = aucune, 100 = maximale'],['evite','Geste évité ou retenu','x'],['aide','Ce qui m’a aidé','x']],
        line:function(e){return esc(e.pal||'')+' · douleur '+(e.dou!=null?e.dou:'?')+'/10 · confiance '+(e.conf!=null?e.conf:'?')+'/10 · peur '+(e.peur!=null?e.peur:'?')+'/100'+(e.evite?' · évité : '+esc(e.evite):'')},
        stat:function(L){var a=L.slice(0,5);if(!a.length)return '';function m(k){return a.reduce(function(s,e){return s+(+e[k]||0)},0)/a.length}return 'Moyenne des '+a.length+' dernier'+(a.length>1?'s':'')+' : douleur '+F(m('dou'))+'/10, confiance '+F(m('conf'))+'/10, peur '+Math.round(m('peur'))+'/100.'}};
    CARN.arret={t:'Arrêt',intro:"Carnet à remplir une fois par semaine pendant un arrêt (blessure, maladie, arrêt de travail). Il garde trace de l'humeur, du lien avec le groupe ou les collègues, d'un objectif de la semaine, des soins ou de la rééducation et de ce que tu fais de ce temps. Il ne remplace pas l'avis du kiné ou du médecin ; humeur très basse ou douleur nouvelle : en parler à un professionnel de santé.",
        f:[['date','Semaine du','d'],['hum','Humeur de la semaine','r',10,'0 = très mauvaise, 10 = très bonne'],['lien','Contact avec mon groupe, mon équipe ou mes collègues','s',[['oui','J’ai eu un vrai contact'],['peu','Peu de contact'],['non','Aucun contact']]],['role','Ce que j’ai gardé comme rôle ou comme présence','x'],['obj','Mon objectif de la semaine (ce que je contrôle)','x'],['reed','Rééducation ou soins faits','r',10,'0 = rien, 10 = tout ce qui était prévu'],['tps','Ce que j’ai fait de ce temps (choses que je ne faisais plus, travail sur moi, pour un athlète : mental, vidéo)','x'],['aide','Ce qui m’a aidé','x']],
        line:function(e){return 'Humeur '+(e.hum!=null?e.hum:'?')+'/10 · soins '+(e.reed!=null?e.reed:'?')+'/10 · contact '+(e.lien==='oui'?'oui':e.lien==='peu'?'peu':e.lien==='non'?'aucun':'?')+(e.obj?' · objectif : '+esc(e.obj):'')+(e.tps?' · temps utile : '+esc(e.tps):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';function m(k){return a.reduce(function(s,e){return s+(+e[k]||0)},0)/a.length}return 'Moyenne des '+a.length+' dernière'+(a.length>1?'s':'')+' semaine'+(a.length>1?'s':'')+' : humeur '+F(m('hum'))+'/10, soins ou rééducation '+F(m('reed'))+'/10.'}};
    /* 5.12.142 (champs validés par Darius le 07/12/2026) : carnet du parent, rempli dans son espace parent ; jamais montré à l'athlète.
       Notes croisées dans le dossier de l'enfant (« Regard des parents ») avec ses propres retours ; la perception du parent n'est pas un fait. */
    CARN.parentobs={t:'Ce que j’observe à la maison',intro:"Carnet du parent, à remplir chaque semaine ou après un événement (compétition, souci, bonne nouvelle). Il aide Darius à connaître l’environnement de l’athlète. Notez ce que vous observez, sans chercher à interpréter. Ce carnet n’est jamais montré à votre enfant. En cas d’inquiétude sérieuse ou de danger, n’attendez pas : appelez le 3114 (24 h sur 24), le 119 pour un mineur en danger, ou le 15.",
        f:[['date','Date','d'],['mom','Moment concerné','s',[['sem','Semaine ordinaire'],['avant','Avant une compétition'],['apres','Après une compétition'],['evt','Événement particulier']]],['som','Sommeil observé','r',10,'0 = très mauvais, 10 = très bon'],['fat','Fatigue observée','r',10,'0 = aucune, 10 = épuisé'],['hum','Humeur à la maison','r',10,'0 = très basse, 10 = très bonne'],['cha','Charge scolaire ou de travail','r',10,'0 = légère, 10 = très lourde'],['dit','Ce qu’il ou elle dit de son sport à la maison','x'],['comp','Comportement avant ou après la compétition','x'],['evt','Événement familial, scolaire ou de santé à signaler (facultatif)','x'],['inq','Ce qui m’inquiète ou me questionne (facultatif)','x'],['bien','Ce qui va bien (facultatif)','x']],
        line:function(e){var M={sem:'semaine',avant:'avant compétition',apres:'après compétition',evt:'événement'};return (M[e.mom]?M[e.mom]+' · ':'')+'sommeil '+(e.som!=null?e.som:'?')+'/10 · fatigue '+(e.fat!=null?e.fat:'?')+'/10 · humeur '+(e.hum!=null?e.hum:'?')+'/10 · charge '+(e.cha!=null?e.cha:'?')+'/10'+(e.inq?' · inquiétude : '+esc(e.inq):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';function m(k){var v=a.filter(function(e){return e[k]!=null&&e[k]!==''});return v.length?v.reduce(function(s,e){return s+(+e[k]||0)},0)/v.length:null}function f(k,l){var x=m(k);return x==null?'':l+' '+F(x)+'/10'}return 'Moyenne des '+a.length+' dernière'+(a.length>1?'s':'')+' note'+(a.length>1?'s':'')+' : '+[f('som','sommeil'),f('fat','fatigue'),f('hum','humeur'),f('cha','charge')].filter(Boolean).join(', ')+'.'}};
    /* 5.12.129 : phase 4 de l'accompagnement de la blessure (retrouver sa place, rebondir plus fort). Trame À TESTER, propre à l'appli. */
    CARN.maplace={t:'Ma place',intro:"Carnet à remplir une fois par semaine après le retour de blessure, ou quand la place dans le groupe (temps de jeu, sélection, statut) pose question. Il suit la place dans le groupe, les échanges avec l'entraîneur, la confiance en jeu, les gestes encore retenus et ce que la blessure a appris. Toute douleur nouvelle, gonflement ou instabilité : retour au kiné ou au médecin.",
        f:[['date','Semaine du','d'],['place','Ma place cette semaine','r',10,'0 = loin de ma place, 10 = ma place retrouvée'],['tj','Temps de jeu, sélection ou classement','x'],['coach','Échange avec mon entraîneur','s',[['oui','Un vrai échange'],['peu','Quelques mots'],['non','Aucun échange']]],['act','Ce que j’ai montré à l’entraînement','x'],['conf','Ma confiance en jeu','r',10,'0 = aucune, 10 = totale'],['ret','Geste encore retenu (après une blessure)','x'],['app','Ce que la blessure m’a appris, ce que je garde','x']],
        line:function(e){return 'Place '+(e.place!=null?e.place:'?')+'/10 · confiance '+(e.conf!=null?e.conf:'?')+'/10 · entraîneur '+(e.coach==='oui'?'échange':e.coach==='peu'?'quelques mots':e.coach==='non'?'aucun':'?')+(e.tj?' · '+esc(e.tj):'')+(e.ret?' · retenu : '+esc(e.ret):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';function m(k){return a.reduce(function(s,e){return s+(+e[k]||0)},0)/a.length}return 'Moyenne des '+a.length+' dernière'+(a.length>1?'s':'')+' semaine'+(a.length>1?'s':'')+' : place '+F(m('place'))+'/10, confiance '+F(m('conf'))+'/10.'}};
    /* 5.12.131 : retour au travail après un arrêt (protocole « Arrêt de travail », temps 3 et 4). Trame À TESTER, propre à l'appli. */
    CARN.retourtravail={t:'Mon retour au travail',intro:"Carnet à remplir une fois par semaine, dès la préparation du retour puis pendant les premiers mois. Il suit ton énergie, ta place dans l'équipe, les échanges avec ton responsable, les limites que tu tiens et les signaux d'alerte. Tu n'as pas à y noter d'information sur ta santé. Signal d'alerte qui revient ou humeur très basse : en parler à ton médecin ou au médecin du travail.",
        f:[['date','Semaine du','d'],['ene','Mon énergie de la semaine','r',10,'0 = épuisé(e), 10 = en forme'],['place','Ma place dans l’équipe','r',10,'0 = loin de ma place, 10 = ma place retrouvée'],['resp','Échange avec mon responsable','s',[['oui','Un vrai échange'],['peu','Quelques mots'],['non','Aucun échange']]],['mont','Ce que j’ai bien fait cette semaine','x'],['lim','Une limite que j’ai tenue (ou refusée, déléguée)','x'],['alerte','Signal d’alerte repéré','s',[['non','Aucun'],['un','Un signal, je l’ai pris en compte'],['plus','Plusieurs signaux']]],['note','Ce qui m’a pesé, ce qui m’a aidé','x']],
        line:function(e){return 'Énergie '+(e.ene!=null?e.ene:'?')+'/10 · place '+(e.place!=null?e.place:'?')+'/10 · responsable '+(e.resp==='oui'?'échange':e.resp==='peu'?'quelques mots':e.resp==='non'?'aucun':'?')+' · alerte '+(e.alerte==='plus'?'plusieurs signaux':e.alerte==='un'?'un signal':e.alerte==='non'?'aucune':'?')+(e.lim?' · limite : '+esc(e.lim):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';function m(k){return a.reduce(function(s,e){return s+(+e[k]||0)},0)/a.length}var al=a.filter(function(e){return e.alerte==='plus'}).length;return 'Moyenne des '+a.length+' dernière'+(a.length>1?'s':'')+' semaine'+(a.length>1?'s':'')+' : énergie '+F(m('ene'))+'/10, place '+F(m('place'))+'/10'+(al?' ; plusieurs signaux d’alerte sur '+al+' semaine'+(al>1?'s':''):'')+'.'}};
    CARN.confiance={t:'Confiance',intro:"Carnet de confiance, à remplir après chaque entraînement ou match pendant au moins deux semaines : une réussite, ce que j'ai fait précisément, une note de confiance et la phrase que je me suis dite. Trame de départ À TESTER, propre à l'appli. Il prolonge l'exercice « Preuves de réussite » dans la durée ; ce n'est ni un test ni un jugement.",
        f:[['date','Date','d'],['sit','Entraînement ou match','x'],['reu','Une réussite, même petite','x'],['fait','Ce que j’ai fait précisément pour y arriver','x'],['conf','Ma confiance aujourd’hui','r',10,'0 = aucune, 10 = totale'],['phr','La phrase que je me suis dite','x']],
        line:function(e){return esc(e.sit||'')+(e.reu?' · réussite : '+esc(e.reu):'')+' · confiance '+(e.conf!=null?e.conf:'?')+'/10'+(e.phr?' · phrase : '+esc(e.phr):'')},
        stat:function(L){var a=L.slice(0,5);if(!a.length)return '';var m=a.reduce(function(s,e){return s+(+e.conf||0)},0)/a.length;return a.length+' entrée'+(a.length>1?'s':'')+' récente'+(a.length>1?'s':'')+' · confiance moyenne '+F(m)+'/10.'}};
    /* 4.27 (demande de Darius du 29/10/2026) : carnets des protocoles qui n'en avaient pas. Trames de départ À TESTER, propres à l'appli ; ni tests ni jugements. */
    function moy(L,k){var a=L.filter(function(e){return e[k]!=null&&e[k]!==''});return a.length?F(a.reduce(function(s,e){return s+(+e[k]||0)},0)/a.length):'?'}
    CARN.colere={t:'Colère',intro:"Carnet à remplir après chaque match ou entraînement où la colère ou la frustration est montée : la situation, le premier signal, ce que j'ai fait à ce signal, le résultat. Le progrès se lit dans les fois où j'ai repris la main, pas dans l'absence de colère. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Date','d'],['sit','La situation en une phrase','x'],['sig','Mon premier signal (corps, pensée, geste)','x'],['int','Intensité de la colère','r',10,'0 = aucune, 10 = maximale'],['fait','Ce que j’ai fait à ce signal','x'],['res','Résultat','s',[['repris','J’ai repris la main'],['deborde','Ça a débordé']]],['rep','À réparer ou à refaire autrement','x']],
        line:function(e){return esc(e.sit||'')+' · '+(e.int!=null?e.int:'?')+'/10 · '+(e.res==='repris'?'repris la main':e.res==='deborde'?'débordé':'?')+(e.fait?' · fait : '+esc(e.fait):'')},
        stat:function(L){var a=L.slice(0,8);if(!a.length)return '';var r=a.filter(function(e){return e.res==='repris'}).length;return a.length+' épisode'+(a.length>1?'s':'')+' récent'+(a.length>1?'s':'')+' : repris la main '+r+' fois ('+Math.round(100*r/a.length)+' %) · intensité moyenne '+moy(a,'int')+'/10.'}};
    CARN.attention={t:'Concentration',intro:"Carnet à remplir après chaque match ou entraînement : ce qui m'a fait décrocher, combien de temps pour revenir, ce qui m'a servi (mot-clé, respiration, cible). Le but est de revenir plus vite, pas de ne jamais décrocher. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Date','d'],['sit','Entraînement ou match','x'],['dec','Ce qui m’a fait décrocher','x'],['ret','Temps pour revenir','s',[['vite','Moins de 10 secondes'],['moyen','Quelques actions'],['long','Longtemps']]],['outil','Ce qui m’a servi pour revenir','x'],['foc','Ma concentration sur l’ensemble','r',10,'0 = très dispersée, 10 = totale']],
        line:function(e){return esc(e.sit||'')+(e.dec?' · décroché : '+esc(e.dec):'')+' · retour '+(e.ret==='vite'?'rapide':e.ret==='moyen'?'en quelques actions':e.ret==='long'?'long':'?')+' · concentration '+(e.foc!=null?e.foc:'?')+'/10'},
        stat:function(L){var a=L.slice(0,8);if(!a.length)return '';var v=a.filter(function(e){return e.ret==='vite'}).length;return a.length+' entrée'+(a.length>1?'s':'')+' récente'+(a.length>1?'s':'')+' · retour rapide '+v+' fois · concentration moyenne '+moy(a,'foc')+'/10.'}};
    CARN.engagement={t:'Motivation',intro:"Carnet à remplir une fois par semaine : l'engagement pris (assez petit pour être tenu), tenu ou non, l'envie de la semaine, un moment de plaisir ou de sens, ce qui a freiné. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Semaine du','d'],['eng','Mon engagement de la semaine','x'],['tenu','Tenu ?','s',[['oui','Tenu'],['part','En partie'],['non','Pas tenu']]],['env','Mon envie cette semaine','r',10,'0 = aucune, 10 = très forte'],['pla','Un moment de plaisir ou de sens','x'],['fre','Ce qui a freiné','x']],
        line:function(e){return esc(e.eng||'')+' · '+(e.tenu==='oui'?'tenu':e.tenu==='part'?'en partie':e.tenu==='non'?'pas tenu':'?')+' · envie '+(e.env!=null?e.env:'?')+'/10'+(e.pla?' · plaisir : '+esc(e.pla):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';var t=a.filter(function(e){return e.tenu==='oui'}).length;return a.length+' semaine'+(a.length>1?'s':'')+' : engagement tenu '+t+' fois · envie moyenne '+moy(a,'env')+'/10.'}};
    CARN.semaine={t:'Semaine',intro:"Carnet d'organisation à remplir une fois par semaine : ce qui était prévu (trois priorités au plus), ce qui a été fait, ce qui a débordé ou sauté, la charge ressentie et un seul ajustement pour la semaine suivante. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Semaine du','d'],['prev','Mes priorités prévues','x'],['fait','Ce qui a été fait','x'],['deb','Ce qui a débordé ou sauté','x'],['ch','Charge ressentie','r',10,'0 = très légère, 10 = débordé(e)'],['adj','Un ajustement pour la semaine prochaine','x']],
        line:function(e){return 'Charge '+(e.ch!=null?e.ch:'?')+'/10'+(e.deb?' · débordé : '+esc(e.deb):'')+(e.adj?' · ajustement : '+esc(e.adj):'')},
        stat:function(L){var a=L.slice(0,4);if(!a.length)return '';return a.length+' semaine'+(a.length>1?'s':'')+' · charge moyenne '+moy(a,'ch')+'/10.'}};
    CARN.ancre={t:'Ancre',intro:"Carnet à remplir à chaque essai de l'ancre : le contexte (à froid, situation facile, situation réelle), l'état visé, l'état avant et après de 0 à 10, ce que j'ai remarqué. Il complète le test « Mon ancre ». Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Date','d'],['ctx','Contexte','s',[['froid','À froid, au calme'],['facile','Situation facile'],['reelle','Situation réelle']]],['etat','État visé (calme, explosivité, concentration…)','x'],['av','État avant','r',10,'0 = loin de l’état visé, 10 = pleinement dedans'],['ap','État après','r',10,'0 = loin de l’état visé, 10 = pleinement dedans'],['rem','Ce que j’ai remarqué','x']],
        line:function(e){return (e.ctx==='froid'?'À froid':e.ctx==='facile'?'Situation facile':e.ctx==='reelle'?'Situation réelle':'?')+(e.etat?' · '+esc(e.etat):'')+' · '+(e.av!=null?e.av:'?')+' → '+(e.ap!=null?e.ap:'?')+'/10'},
        stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var g=a.filter(function(e){return e.av!=null&&e.ap!=null&&e.av!==''&&e.ap!==''});var m=g.length?F(g.reduce(function(s,e){return s+(+e.ap-(+e.av))},0)/g.length):'?';var r=a.filter(function(e){return e.ctx==='reelle'}).length;return a.length+' essai'+(a.length>1?'s':'')+' dont '+r+' en situation réelle · gain moyen '+m+' point'+(m!=='?'&&Math.abs(parseFloat(m.replace(',','.')))>=2?'s':'')+'.'}};
    /* 5.06 : carnet entre les séances du protocole « Souvenir marquant ou trauma » : repérer ce qui se réactive et ce qui aide, sans raconter le souvenir par écrit. Trame de départ À TESTER, propre à l'appli ; le praticien décide. */
    CARN.reperes={t:'Repères entre les séances',intro:"À remplir quand quelque chose se réactive (une situation, une sensation, une pensée, un cauchemar). Ne raconte pas le souvenir : note seulement ce qui a déclenché, l'intensité, ce que tu as fait pour te stabiliser et l'effet. Si c'est trop fort ou que tu ne te sens pas en sécurité, arrête et contacte ton praticien ; en urgence, 15 ou 112 ; 3114 en cas d'idées de te faire du mal. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Date','d'],['decl','Ce qui a déclenché (sans détailler le souvenir)','x'],['av','Intensité au plus fort','r',10,'0 = aucune gêne, 10 = très fort'],['res','Ce que j’ai fait pour me stabiliser','s',[['resp','Respiration'],['lieu','Lieu sûr ou image ressource'],['ancre','Ancre ou geste d’apaisement'],['contact','Contact avec une personne'],['autre','Autre chose'],['rien','Rien, ça a passé']]],['ap','Intensité après','r',10,'0 = aucune gêne, 10 = très fort'],['cauch','Cauchemar cette nuit','s',[['non','Non'],['oui','Oui']]],['dire','À dire en séance','x']],
        line:function(e){return (e.decl?esc(e.decl).slice(0,60):'Réactivation')+' · '+(e.av!=null?e.av:'?')+' → '+(e.ap!=null?e.ap:'?')+'/10'+(e.cauch==='oui'?' · cauchemar':'')},
        stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var g=a.filter(function(e){return e.av!=null&&e.ap!=null&&e.av!==''&&e.ap!==''});var m=g.length?F(g.reduce(function(s,e){return s+(+e.av-(+e.ap))},0)/g.length):'?';var c=a.filter(function(e){return e.cauch==='oui'}).length;return a.length+' repère'+(a.length>1?'s':'')+' récent'+(a.length>1?'s':'')+' · baisse moyenne '+m+' point'+(m!=='?'&&Math.abs(parseFloat(m.replace(',','.')))>=2?'s':'')+' · '+c+' cauchemar'+(c>1?'s':'')+'.'}};
    /* 5.12.07 : carnet du protocole « Peur d'être quitté et évitement du lien ». Trame de départ À TESTER, propre à l'appli. */
    CARN.liens={t:'Donner, recevoir, rester',intro:"À remplir après un moment avec quelqu'un (ou un moment où tu as évité quelqu'un). Note ce que tu as donné, ce que tu attendais, ce que tu as reçu, la pensée qui est venue et ce que tu as fait. Ce n'est pas un compte à tenir : c'est pour voir ce qui se passe vraiment, avec ton praticien. Si tu te sens très mal ou que tu ne te sens pas en sécurité, contacte ton praticien ; en urgence, 15 ou 112 ; 3114 en cas d'idées de te faire du mal. Trame de départ À TESTER, propre à l'appli.",
        f:[['date','Date','d'],['qui','Avec qui, dans quelle situation','x'],['don','Ce que j’ai donné ou fait','x'],['att','Ce que j’attendais en retour','x'],['rec','Ce que j’ai reçu','x'],['pen','La pensée qui est venue (par exemple « il va partir »)','x'],['av','Inquiétude au plus fort','r',10,'0 = aucune, 10 = très forte'],['act','Ce que j’ai fait ensuite','s',[['rest','Je suis resté en contact'],['ret','Je me suis retiré'],['ctr','J’ai repris le contrôle'],['dem','J’ai dit ce que je ressentais'],['aut','Autre chose']]],['dire','À dire en séance','x']],
        line:function(e){return (e.qui?esc(e.qui).slice(0,50):'Moment avec quelqu\u2019un')+' · '+(e.av!=null&&e.av!==''?e.av+'/10':'?')+(e.act==='ret'?' · retrait':e.act==='rest'?' · resté':'')},
        stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var r=a.filter(function(e){return e.act==='rest'||e.act==='dem'}).length,t=a.filter(function(e){return e.act==='ret'||e.act==='ctr'}).length;return a.length+' moment'+(a.length>1?'s':'')+' noté'+(a.length>1?'s':'')+' · '+r+' resté'+(r>1?'s':'')+' en contact ou dit ce qu\u2019il ressentait · '+t+' retrait'+(t>1?'s':'')+' ou reprise de contrôle.'}};
    /* 5.12.14 : carnet « Moments seul » (protocole « Peur de la solitude et dépendance affective »). Trame de départ À TESTER, propre à l'appli. */
    CARN.solitude={t:'Moments seul',intro:"À remplir autour d'un moment seul que tu as choisi (même court). Note ce que tu pensais ressentir avant, ce qui est venu pendant, ce que tu as fait, et ce qui s'est passé après. Le but n'est pas de tenir longtemps : c'est de voir ce que le vide fait vraiment quand on ne le remplit pas, avec ton praticien. Si l'angoisse devient trop forte ou que tu ne te sens pas en sécurité, contacte ton praticien ; en urgence, 15 ou 112 ; 3114 en cas d'idées de te faire du mal. Trame de départ À TESTER, propre à l'appli.",
      f:[['date','Date','d'],['dur','Durée prévue (minutes)','n'],['quoi','Ce que j’ai choisi de faire seul','x'],['pred','Ce que je pensais ressentir avant','x'],['av','Vide, ennui ou angoisse avant','r',10,'0 = aucun, 10 = très fort'],['pen','Ce qui est venu pendant (pensée, image, envie)','x'],['pic','Au plus fort pendant','r',10,'0 = aucun, 10 = très fort'],['act','Ce que j’ai fait quand c’est monté','s',[['rest','Je suis resté avec, avec mon geste choisi'],['ecr','J’ai regardé un écran ou mon téléphone'],['app','J’ai appelé ou écrit à quelqu’un'],['sor','Je suis sorti'],['stop','J’ai arrêté plus tôt'],['aut','Autre chose']]],['ap','Vide, ennui ou angoisse après','r',10,'0 = aucun, 10 = très fort'],['app2','Ce que j’ai remarqué','x'],['dire','À dire en séance','x']],
      line:function(e){return (e.quoi?esc(e.quoi).slice(0,50):'Moment seul')+' · '+(e.av!=null&&e.av!==''?e.av:'?')+' → '+(e.ap!=null&&e.ap!==''?e.ap:'?')+'/10'+(e.act==='rest'?' · resté':e.act==='stop'?' · arrêté plus tôt':'')},
      stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var g=a.filter(function(e){return e.av!=null&&e.av!==''&&e.ap!=null&&e.ap!==''});var r=a.filter(function(e){return e.act==='rest'}).length;var d=g.length?g.reduce(function(s,e){return s+(+e.av-(+e.ap))},0)/g.length:null;return a.length+' moment'+(a.length>1?'s':'')+' seul noté'+(a.length>1?'s':'')+' · '+r+' traversé'+(r>1?'s':'')+' sans remplir'+(d!=null?' · baisse moyenne avant/après '+(Math.round(d*10)/10)+' point(s) sur 10':'')+'.'}};
    /* 4.89 (demande de Darius du 06/11/2026, cahier d'exercices du manuel TCC) : quatre carnets de TCC. Trames de départ À TESTER, propres à l'appli ; le praticien décide. */
    CARN.secca={t:'Analyse fonctionnelle',intro:"Grille d'analyse du cercle vicieux, à remplir en séance (ou entre deux séances) pour une situation précise : la situation, l'émotion et les sensations, la pensée, ce qui a été fait, ce qui est redouté ensuite. La suite décrit l'histoire du problème : ce qui fragilise, ce qui l'a déclenché, ce qui l'entretient aujourd'hui. Trame de départ À TESTER (grille SECCA, volet synchronique et diachronique).",
      f:[['date','Date','d'],['sit','Situation (où, quand, avec qui, déclencheur)','x'],['emo','Émotions et sensations du corps','x'],['int','Intensité de l’émotion','r',100,'0 = aucune, 100 = maximale'],['cog','Pensées ou images juste avant et pendant','x'],['comp','Ce que j’ai fait (évitement, comportement de sécurité, réaction)','x'],['ant','Ce que je redoute qu’il arrive ensuite','x'],['pred','Ce qui fragilisait déjà (histoire, tempérament, croyances anciennes)','x'],['init','Le premier épisode ou l’événement de départ','x'],['prec','Ce qui l’a relancé récemment (stress, changement)','x'],['mai','Ce qui l’entretient aujourd’hui (soulagement par l’évitement, réassurance)','x']],
      line:function(e){return esc(e.sit||'')+' · '+(e.int!=null?e.int+'/100':'')+(e.cog?' · pensée : '+esc(e.cog):'')+(e.comp?' · fait : '+esc(e.comp):'')+(e.mai?' · entretient : '+esc(e.mai):'')},
      stat:function(L){if(!L.length)return '';return L.length+' situation'+(L.length>1?'s':'')+' analysée'+(L.length>1?'s':'')+' · intensité moyenne '+moy(L,'int')+'/100.'}};
    CARN.colonnes={t:'Registre de pensées',intro:"Registre de Beck en cinq colonnes, à remplir après une émotion forte : situation, émotion et intensité, pensée automatique et croyance dans cette pensée, réponse plus réaliste, puis ce qui change (croyance et intensité de l’émotion de nouveau notées). Le but est d’examiner la pensée, pas de la remplacer par une pensée positive. Trame de départ À TESTER.",
      f:[['date','Date','d'],['sit','Situation (quand, où, avec qui, quoi)','x'],['emo','Émotion ressentie','x'],['int','Intensité de l’émotion','r',100,'0 = aucune, 100 = maximale'],['pen','Pensée automatique ou image','x'],['cr','Croyance dans cette pensée','r',100,'0 = pas du tout, 100 = totale'],['dis','Distorsion repérée','s',[['aucune','Pas de distorsion repérée'],['catastrophe','Catastrophisme'],['toutrien','Tout ou rien'],['lecture','Lecture de pensée'],['oracle','Prédiction du pire'],['sur','Surgénéralisation'],['perso','Personnalisation'],['filtre','Filtre sur le négatif'],['emo','Raisonnement émotionnel'],['devoir','Devoirs et obligations']]],['rep','Réponse réaliste : preuves pour et contre, autre explication','x'],['cr2','Croyance dans la pensée après','r',100,'0 = pas du tout, 100 = totale'],['int2','Intensité de l’émotion après','r',100,'0 = aucune, 100 = maximale']],
      line:function(e){return esc(e.sit||'')+' · émotion '+(e.int!=null?e.int:'?')+' → '+(e.int2!=null?e.int2:'?')+' · croyance '+(e.cr!=null?e.cr:'?')+' → '+(e.cr2!=null?e.cr2:'?')+(e.pen?' · pensée : '+esc(e.pen):'')},
      stat:function(L){var g=L.filter(function(e){return e.int!=null&&e.int!==''&&e.int2!=null&&e.int2!==''});if(!g.length)return L.length+' registre'+(L.length>1?'s':'')+'.';var d=g.reduce(function(s,e){return s+(+e.int-(+e.int2))},0)/g.length;return L.length+' registre'+(L.length>1?'s':'')+' · baisse moyenne de l’intensité '+F(d)+' point'+(Math.abs(d)>=2?'s':'')+' sur 100.'}};
    CARN.conso={t:'Consommation',intro:"Journal de consommation et d’envies : une ligne par jour ou par épisode. Il sert à voir les moments à risque (jour, lieu, émotion, travail) sans jugement, puis à mesurer les jours sans. Un arrêt brutal chez une personne dépendante peut être dangereux : avis du médecin avant tout arrêt. Trame de départ À TESTER.",
      f:[['date','Jour','d'],['verres','Nombre de verres standard','n'],['envie','Envie la plus forte','r',10,'0 = aucune, 10 = très forte'],['ctx','Où, avec qui, à quelle heure','x'],['emo','Émotion ou pensée juste avant','x'],['fait','Ce que j’ai fait','x']],
      line:function(e){return 'Verres : '+(e.verres!=null?e.verres:'?')+' · envie '+(e.envie!=null?e.envie:'?')+'/10 · '+esc(e.ctx||'')},
      stat:function(L){var a=L.slice(0,14);if(!a.length)return '';var z=a.filter(function(e){return e.verres===0||e.verres==='0'}).length;return a.length+' jour'+(a.length>1?'s':'')+' notés · '+z+' sans consommation.'}};
    /* 5.12.124 (veille) : carnet des envies pour l'arrêt du tabac, rempli entre les séances (moment, intensité, ce que j'ai fait). Trame de départ À TESTER. */
    CARN.envies={t:'Envies de fumer',intro:"Carnet des envies, à remplir entre les séances à chaque envie forte de fumer : le moment, l'intensité de 0 à 10 et ce que tu as fait. Il sert à voir que l'envie monte puis redescend, et à repérer les moments à risque, sans jugement. Trame de départ À TESTER.",
      f:[['date','Jour','d'],['mom','Moment (heure, lieu, avec qui, ce qui se passait)','x'],['int','Intensité de l’envie','r',10,'0 = aucune, 10 = très forte'],['fait','Ce que j’ai fait','x']],
      line:function(e){return 'Envie '+(e.int!=null?e.int:'?')+'/10 · '+esc(e.mom||'')+(e.fait?' · '+esc(e.fait):'')},
      stat:function(L){var a=L.slice(0,14).filter(function(e){return e.int!=null&&e.int!==''});if(!a.length)return L.length?L.length+' envie'+(L.length>1?'s':'')+' notée'+(L.length>1?'s':'')+'.':'';var m=a.reduce(function(s,e){return s+(+e.int||0)},0)/a.length;return a.length+' dernière'+(a.length>1?'s':'')+' envie'+(a.length>1?'s':'')+' : intensité moyenne '+F(m)+'/10.'}};
    CARN.blocs={t:'Blocs de travail',intro:"Planification par blocs courts : une tâche, un temps réaliste, une pause. Pour chaque bloc, note la tâche, la durée prévue et faite, et ce qui t’a fait décrocher. Il sert à repérer ton vrai rythme, à découper en petits pas et à installer des rappels visibles. Trame de départ À TESTER (accompagnement de l’attention et de l’organisation, hors traitement).",
      f:[['date','Jour','d'],['tache','Tâche (un seul verbe d’action)','x'],['prev','Durée prévue (minutes)','n'],['fait','Durée tenue (minutes)','n'],['decr','Ce qui m’a fait décrocher','x'],['aide','Ce qui m’a aidé','x']],
      line:function(e){return esc(e.tache||'')+' · prévu '+(e.prev!=null?e.prev:'?')+' min, tenu '+(e.fait!=null?e.fait:'?')+' min'},
      stat:function(L){var a=L.slice(0,14).filter(function(e){return e.prev>0&&e.fait!=null});if(!a.length)return '';var p=0,f=0;a.forEach(function(e){p+=+e.prev;f+=+e.fait});return a.length+' bloc'+(a.length>1?'s':'')+' récents · '+Math.round(100*f/p)+' % du temps prévu tenu.'}};
    CARN.demarrage={t:'Démarrer une tâche',intro:"Pour une tâche que tu remets à plus tard : écris la tâche, le plus petit premier geste (moins de 2 minutes), le moment précis et le signal qui te le rappelle. Note ensuite si tu as démarré et ce qui a aidé ou bloqué. Trame de départ À TESTER.",
      f:[['date','Jour','d'],['tache','Tâche remise à plus tard','x'],['geste','Plus petit premier geste','x'],['quand','Quand et signal de rappel','x'],['dem','Démarré ?','s',[['oui','Oui'],['non','Non']]],['frein','Ce qui a aidé ou bloqué','x']],
      line:function(e){return esc(e.tache||'')+' · '+(e.dem==='oui'?'démarré':e.dem==='non'?'pas démarré':'?')},
      stat:function(L){var a=L.slice(0,14);if(!a.length)return '';var o=a.filter(function(e){return e.dem==='oui'}).length;return o+' démarrage'+(o>1?'s':'')+' sur '+a.length+' tâche'+(a.length>1?'s':'')+' récentes.'}};
    CARN.impuls={t:'Impulsivité et émotions',intro:"Après un moment où tu as réagi trop vite (parole, achat, colère, consommation) : situation, émotion et intensité, ce que tu as fait, ce que tu aurais préféré faire, et le geste d’arrêt qui pourrait te servir (respirer, compter jusqu’à 10, sortir). Il sert à repérer les moments où un frein visible aiderait. Trame de départ À TESTER.",
      f:[['date','Jour','d'],['sit','Situation','x'],['emo','Émotion','x'],['int','Intensité','r',100,'0 à 100'],['fait','Ce que j’ai fait','x'],['pref','Ce que j’aurais préféré faire','x'],['frein','Geste d’arrêt à essayer','x']],
      line:function(e){return esc(e.sit||'')+' · '+esc(e.emo||'')+(e.int!=null?' '+e.int+'/100':'')},
      stat:function(L){var a=L.slice(0,14).filter(function(e){return e.int!=null});if(!a.length)return '';return a.length+' épisode'+(a.length>1?'s':'')+' · intensité moyenne '+moy(a,'int')+'/100.'}};
    CARN.activation={t:'Activation',intro:"Journal d’activité de la semaine : pour chaque activité, deux notes de 0 à 10, le plaisir ressenti et le sentiment de maîtrise ou d’accomplissement. Il sert à repérer ce qui fait du bien, puis à planifier des activités par petits pas. Une humeur très basse persistante ou des idées de se faire du mal relèvent d’un avis médical (3114). Trame de départ À TESTER (activation comportementale).",
      f:[['date','Jour','d'],['cren','Moment','s',[['matin','Matin'],['midi','Début d’après-midi'],['soir1','Fin d’après-midi'],['soir2','Soirée']]],['act','Activité réalisée','x'],['plai','Plaisir ressenti','r',10,'0 = aucun, 10 = très fort'],['mait','Maîtrise ou accomplissement','r',10,'0 = aucun, 10 = très fort']],
      line:function(e){return (e.cren==='matin'?'Matin':e.cren==='midi'?'Début d’après-midi':e.cren==='soir1'?'Fin d’après-midi':e.cren==='soir2'?'Soirée':'?')+' · '+esc(e.act||'')+' · plaisir '+(e.plai!=null?e.plai:'?')+'/10 · maîtrise '+(e.mait!=null?e.mait:'?')+'/10'},
      stat:function(L){var a=L.slice(0,14);if(!a.length)return '';return a.length+' activité'+(a.length>1?'s':'')+' récente'+(a.length>1?'s':'')+' · plaisir moyen '+moy(a,'plai')+'/10, maîtrise moyenne '+moy(a,'mait')+'/10.'}};
    CARN.interoc={t:'Exposition aux sensations',intro:"Pour la peur des sensations du corps (panique) : provoquer volontairement une sensation redoutée, en séance d’abord, jusqu’à ce que la peur baisse sans réassurance. À ne proposer qu’après un avis médical sur l’état du cœur et de la respiration, et jamais en cas de grossesse, d’épilepsie, de maladie cardiaque ou respiratoire non stabilisée, de malaise récent ; le praticien décide et arrête quand il veut. Trame de départ À TESTER.",
      f:[['date','Date','d'],['med','Avis médical préalable obtenu','s',[['oui','Oui'],['non','Non (ne pas faire l’exercice)']]],['test','Exercice','s',[['hyper','Respirer vite pendant 60 secondes'],['chaise','Tourner sur une chaise (30 à 45 secondes)'],['paille','Respirer par une paille fine (1 à 2 minutes)'],['marche','Marche rapide ou montée de marches (1 minute)'],['tete','Tête entre les genoux puis se redresser (30 secondes)']]],['sens','Sensations ressenties','x'],['sim','Ressemblance avec une vraie crise','r',100,'0 = aucune, 100 = identique'],['suds','Peur au pic','r',100,'0 = aucune, 100 = maximale'],['rec','Temps pour récupérer (minutes)','n'],['sec','Réassurance ou geste de sécurité utilisé','s',[['non','Aucun'],['oui','Oui']]]],
      line:function(e){return (e.test==='hyper'?'Respiration rapide':e.test==='chaise'?'Chaise tournante':e.test==='paille'?'Paille':e.test==='marche'?'Marche rapide':e.test==='tete'?'Tête entre les genoux':'?')+' · peur '+(e.suds!=null?e.suds:'?')+'/100 · ressemblance '+(e.sim!=null?e.sim:'?')+'/100'+(e.rec?' · récupération '+e.rec+' min':'')+(e.sec==='oui'?' · avec geste de sécurité':'')+(e.med==='non'?' · AVIS MÉDICAL MANQUANT':'')},
      stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var s=a.filter(function(e){return e.sec==='non'}).length;return a.length+' exercice'+(a.length>1?'s':'')+' récent'+(a.length>1?'s':'')+' · peur moyenne au pic '+moy(a,'suds')+'/100 · sans geste de sécurité '+s+' fois.'}};
    CARN.tcci={t:'TCC-I',f:[],line:function(){return ''},stat:function(){return ''}};

    /* 5.12.30 (demande de Darius du 16/11/2026) : carnet de suivi hebdomadaire de l'athlète, en deux versions envoyables par lien : « Suivi de la semaine » (complète, environ 10 minutes, adultes de haut niveau) et « Suivi de la semaine (court) » (environ 5 minutes, thème tournant sur trois semaines, jeunes et mineurs avec accord du représentant légal). Aucun champ n'est obligatoire : un champ laissé vide reste « non renseigné » ; le carnet est reçu même incomplet. Les mesures de la montre sont recopiées par l'athlète, jamais exigées (pas d'appareil à acheter). Trame de départ À TESTER, propre à l'appli. */
    var SU_EXT={ot:1,mt:1,sa:1},SU_TH={pr:0,rb:0,eq:1,pe:1,vh:2,rm:2};
    function suWeek(){return Math.floor(Date.now()/(7*864e5))%3}
    var SU_F=[
      ['h0','Repères de la semaine','h'],
      ['date','Semaine du','d'],
      ['sf','Séances d’entraînement faites','n'],['sp','Séances prévues','n'],
      ['rpe','Intensité perçue moyenne des séances','q',10,'0 = très facile, 10 = maximale'],
      ['comp','Compétition ou match cette semaine','z',[['oui','Oui'],['non','Non']]],
      ['cres','Résultat en un mot','x'],
      ['evt','Événement marquant (voyage, examen, changement de coach…)','x'],
      ['ot','L’objectif de la semaine a-t-il été tenu ?','z',[['oui','Oui'],['part','En partie'],['non','Non']]],
      ['h1','Mesures de la montre','h',"Recopie ce que ton appareil indique, en moyenne sur la semaine."],
      ['mon','Marque et modèle','x'],
      ['wsl','Sommeil moyen par nuit (heures:minutes)','t'],
      ['fcr','Fréquence cardiaque au repos (battements par minute)','n'],
      ['vfc','Variabilité de la fréquence cardiaque, VFC (valeur de ta marque)','n'],
      ['rsc','Score de récupération de ta marque (valeur)','n'],['rsn','Nom de ce score','x'],
      ['pas','Pas par jour (moyenne)','n'],
      ['h2','Mon sommeil, sans appareil','h'],
      ['cou','Heure habituelle du coucher','t'],['lev','Heure habituelle du lever','t'],
      ['nrv','Réveils dans la nuit (en moyenne)','n'],
      ['qs','Qualité de mon sommeil','q',10,'0 = très mauvaise, 10 = très bonne'],
      ['h3','Mon ressenti de la semaine','h','10 = très bien, sauf mention.'],
      ['so','Sommeil : j’ai bien dormi et je me suis réveillé reposé','q',10,''],
      ['en','Énergie : je me suis senti en forme, sans fatigue qui s’accumule','q',10,''],
      ['st','Stress : je me suis senti tendu ou sous pression','q',10,'0 = pas du tout, 10 = très tendu'],
      ['co','Confiance : j’ai cru en mes moyens à l’entraînement et en match','q',10,''],
      ['mo','Motivation : j’avais envie de m’entraîner et de progresser','q',10,''],
      ['pl','Plaisir : j’ai pris du plaisir dans mon sport','q',10,''],
      ['hu','Humeur : mon moral cette semaine','q',10,''],
      ['cc','Concentration : j’ai su rester dans la tâche malgré les distractions','q',10,''],
      ['bl','Blessure ou douleur','z',[['non','Aucune gêne physique'],['leg','Une gêne légère'],['inq','Une douleur qui m’inquiète']]],
      ['blw','Où et depuis quand','x'],
      ['h4','Autour de moi','h','10 = très bien, sauf mention.'],
      ['pr','Pression venant du coach, du club, de l’équipe ou de ma famille','q',10,'0 = aucune, 10 = beaucoup'],
      ['rb','Rebond : après une erreur ou une défaite, j’ai su repartir vite','q',10,''],
      ['eq','Relation à mon équipe ou à mon coach : je m’y sens bien','q',10,''],
      ['pe','Préparation : je me sens prêt pour la prochaine échéance, mon objectif est clair','q',10,''],
      ['vh','Vie hors sport : mes études, mon travail ou ma famille m’ont pris beaucoup d’énergie','q',10,'0 = pas du tout, 10 = beaucoup'],
      ['rm','Récupération mentale : j’ai pu me couper du sport','q',10,''],
      ['h5','Mes mots','h'],
      ['mt','Ce que j’ai travaillé en mental cette semaine (exercices faits)','a'],
      ['bien','Ce qui s’est bien passé cette semaine','a'],
      ['dur','Ce qui a été difficile','a'],
      ['sa','Ce dont j’aimerais parler en séance','a']
    ];
    function suVal(e,k){return e[k]!=null&&e[k]!==''?e[k]:'–'}
    function suLine(e){return 'Sommeil '+suVal(e,'so')+' · énergie '+suVal(e,'en')+' · stress '+suVal(e,'st')+' · confiance '+suVal(e,'co')+' · motivation '+suVal(e,'mo')+' · plaisir '+suVal(e,'pl')+' · humeur '+suVal(e,'hu')+(e.bl==='inq'?' · <b>douleur qui inquiète</b>':e.bl==='leg'?' · gêne légère':'')}
    function suStat(L){var a=L.slice(0,4);if(!a.length)return '';return a.length+' semaine'+(a.length>1?'s':'')+' récente'+(a.length>1?'s':'')+' · sommeil '+moy(a,'so')+', énergie '+moy(a,'en')+', stress '+moy(a,'st')+', confiance '+moy(a,'co')+', plaisir '+moy(a,'pl')+', humeur '+moy(a,'hu')+' (sur 10, réponses données seulement).'}
    CARN.suivi={t:'Suivi de la semaine',intro:"Un retour par semaine, environ dix minutes : repères de la semaine, mesures de la montre, sommeil, ressenti, entourage et quelques mots. Tu réponds à ce que tu veux et tu laisses le reste vide : tes notes sont reçues même incomplètes. Si tu as une montre, recopie ses chiffres ; sinon, passe à la suite. Trame de départ À TESTER, propre à l'appli ; ce n'est ni un test ni un diagnostic.",f:SU_F,line:suLine,stat:suStat};
    CARN.suivic={t:'Suivi de la semaine (court)',intro:"Un retour par semaine, environ cinq minutes : repères de la semaine, mesures de la montre, sommeil, ressenti de base et un thème qui change toutes les trois semaines. Tu réponds à ce que tu veux et tu laisses le reste vide : tes notes sont reçues même incomplètes. Trame de départ À TESTER, propre à l'appli ; ce n'est ni un test ni un diagnostic.",f:SU_F,line:suLine,stat:suStat,
      vis:function(f){var id=f[0];if(SU_EXT[id])return false;if(id==='h4')return true;if(SU_TH[id]!=null)return SU_TH[id]===suWeek();return true}};

    /* 5.12.122 (demande de Darius du 29/11/2026, champs validés sport par sport) : « Journal de compétition », un retour par semaine (match, compétition, tournoi ou entraînement marquant) : statistiques du sport choisi, toutes facultatives, et ressentis avant / pendant / après. Envoyable par lien à tous ; à l'athlète suivi via « À faire maintenant ». */
    var JC_SP=[['basket','Basket'],['foot','Football'],['hand','Handball'],['volley','Volley-ball'],['tennis','Tennis'],['golf','Golf'],['tir','Tir / Arc'],['combat','Combat (MMA, boxe)'],['running','Course à pied'],['velo','Cyclisme'],['natation','Natation'],['autre','Autre sport']];
    var JC_ST={
      basket:[['bmin','Minutes jouées','n'],['bpts','Points','n'],['b2r','Tirs à 2 points réussis','n'],['b2t','Tirs à 2 points tentés','n'],['b3r','Tirs à 3 points réussis','n'],['b3t','Tirs à 3 points tentés','n'],['blr','Lancers francs réussis','n'],['blt','Lancers francs tentés','n'],['breb','Rebonds','n'],['bpd','Passes décisives','n'],['bint','Interceptions','n'],['bbp','Balles perdues','n'],['bfa','Fautes','n']],
      foot:[['fmin','Minutes jouées','n'],['fpos','Poste','x'],['fbut','Buts','n'],['fpd','Passes décisives','n'],['ftir','Tirs','n'],['ftc','Tirs cadrés','n'],['fdg','Duels gagnés','n'],['fdp','Duels perdus','n'],['fcar','Cartons','x'],['fga','Gardien : arrêts','n'],['fge','Gardien : buts encaissés','n']],
      hand:[['hmin','Minutes jouées','n'],['hpos','Poste','x'],['hbut','Buts','n'],['htir','Tirs tentés','n'],['h7r','Jets de 7 m réussis','n'],['h7t','Jets de 7 m tentés','n'],['hpd','Passes décisives','n'],['hbp','Ballons perdus','n'],['hex','Exclusions de 2 minutes','n'],['hga','Gardien : arrêts','n'],['hgt','Gardien : tirs reçus','n']],
      volley:[['vpos','Poste','x'],['vpts','Points marqués','n'],['var','Attaques réussies','n'],['vat','Attaques tentées','n'],['vace','Aces','n'],['vfs','Fautes au service','n'],['vrb','Réceptions bonnes','n'],['vrf','Fautes en réception','n'],['vblk','Blocs','n']],
      tennis:[['tsc','Score par set','x'],['tpb','Premières balles (en %)','n'],['tace','Aces','n'],['tdf','Doubles fautes','n'],['tpg','Points gagnés','n'],['tfd','Fautes directes','n'],['tbs','Balles de break sauvées (sur combien)','x']],
      golf:[['gsc','Score','n'],['gpar','Par du parcours','n'],['gput','Putts','n'],['gfw','Fairways touchés','n'],['ggr','Greens en régulation','n'],['gbk','Sorties de bunker réussies','n'],['gpen','Pénalités','n']],
      tir:[['rsc','Score total','n'],['rser','Score par série','x'],['rdix','Nombre de dix (ou de mouches)','n'],['rpl','Place','n'],['rhors','Tirs ou flèches hors du score attendu','n']],
      combat:[['cres','Issue','z',[['vic','Victoire'],['def','Défaite'],['nul','Match nul']]],['cmet','Méthode','z',[['dec','Décision'],['ko','KO ou TKO'],['sou','Soumission'],['arb','Arrêt de l’arbitre']]],['crd','Round de fin','n'],['crds','Rounds disputés','n'],['cpoi','Poids à la pesée par rapport à la limite','x']],
      running:[['kdis','Distance','x'],['ktps','Temps','x'],['kall','Allure moyenne','x'],['kpl','Place au général','n'],['kcat','Place en catégorie','n'],['kfc','Fréquence cardiaque moyenne (si mesurée)','n'],['kden','Dénivelé (m)','n']],
      velo:[['ydis','Distance','x'],['ytps','Temps','x'],['yvit','Vitesse moyenne','x'],['ypl','Place','n'],['ypw','Puissance moyenne en watts (si mesurée)','n'],['yden','Dénivelé (m)','n']],
      natation:[['nep','Épreuve (nage et distance)','x'],['ntps','Temps','x'],['npl','Place','n'],['npas','Temps de passage','x'],['nrp','Record personnel','z',[['oui','Oui'],['non','Non']]]],
      autre:[['os1n','Statistique 1 : laquelle','x'],['os1','Statistique 1 : valeur','x'],['os2n','Statistique 2 : laquelle','x'],['os2','Statistique 2 : valeur','x']]
    };
    var JC_OF={};Object.keys(JC_ST).forEach(function(k){JC_ST[k].forEach(function(f){JC_OF[f[0]]=k})});
    var JC_TY={match:'Match',compet:'Compétition',tournoi:'Tournoi',entr:'Entraînement'};
    var JC_F=[['h0','Ce que je raconte','h'],['date','Date','d'],['typ','Type','z',[['match','Match'],['compet','Compétition'],['tournoi','Tournoi'],['entr','Entraînement marquant']]],['qui','Adversaire, lieu ou épreuve','x'],['enj','Enjeu','x'],['res','Résultat','x'],['role','Mon rôle ou mon temps de jeu (titulaire, remplaçant, minutes…)','x'],['perf','Ma performance','q',10,'0 = très en dessous de mon niveau, 10 = mon meilleur niveau'],
      ['h1','Mes statistiques','h','Toutes facultatives. Laisse vide pour un entraînement.'],['sp','Mon sport','z',JC_SP]]
      .concat(Object.keys(JC_ST).reduce(function(a,k){return a.concat(JC_ST[k])},[]))
      .concat([['h2','Avant','h','10 = beaucoup.'],['jen','Mon énergie','q',10,''],['jco','Ma confiance','q',10,''],['jst','Mon stress','q',10,'0 = aucun, 10 = très fort'],['jpr','Ma préparation','q',10,'0 = pas prêt, 10 = tout à fait prêt'],
        ['h3','Pendant','h'],['jfo','Le moment fort','a'],['jdi','Le moment difficile, et ce que j’ai fait','a'],['jem','L’émotion dominante','x'],
        ['h4','Après','h'],['jsa','Ma satisfaction','q',10,'0 = pas du tout satisfait, 10 = très satisfait'],['jbi','Ce que j’ai bien fait','a'],['jch','Ce que je changerais','a']]);
    function jcLine(e){var st=(JC_ST[e.sp]||[]).filter(function(f){return e[f[0]]!=null&&e[f[0]]!==''}).slice(0,6).map(function(f){var v=e[f[0]];if(f[2]==='z'){var o=(f[3]||[]).filter(function(x){return x[0]===v})[0];v=o?o[1]:v}return f[1].replace(/ \(.*\)$/,'').toLowerCase()+' '+esc(v)}).join(', ');
      return '<b>'+(JC_TY[e.typ]||'Retour')+'</b>'+(e.qui?' · '+esc(e.qui):'')+(e.res?' · '+esc(e.res):'')+' · perf '+suVal(e,'perf')+' · confiance avant '+suVal(e,'jco')+' · stress '+suVal(e,'jst')+' · satisfaction '+suVal(e,'jsa')+(st?' · '+st:'')}
    function jcStat(L){var a=L.slice(0,6);if(!a.length)return '';var c=a.filter(function(e){return e.typ&&e.typ!=='entr'}).length;return a.length+' retour'+(a.length>1?'s':'')+' récent'+(a.length>1?'s':'')+' (dont '+c+' en compétition) · performance '+moy(a,'perf')+', confiance avant '+moy(a,'jco')+', stress avant '+moy(a,'jst')+', satisfaction '+moy(a,'jsa')+' (sur 10, réponses données seulement).'}
    CARN.journal={t:'Journal de compétition',intro:"Un retour par semaine : le match, la compétition ou le tournoi de la semaine, ou à défaut un entraînement marquant. Choisis ton sport pour afficher tes statistiques, toutes facultatives, puis dis ce que tu as vécu avant, pendant et après. Remplis ce que tu veux : ton retour est reçu même incomplet. Trame de départ À TESTER, propre à l'appli ; ce n'est ni un test ni un diagnostic.",f:JC_F,line:jcLine,stat:jcStat};

    /* 5.12.123 : graphique d'évolution du journal (praticien seul) : ressentis 0-10 et une statistique du sport au choix, 20 derniers retours. */
    var JC_SER=[['perf','Performance','#163e9b',''],['jco','Confiance avant','#2e7d32','6 3'],['jst','Stress avant','#c0392b','2 3'],['jsa','Satisfaction','#ef6c00','9 3 2 3']],jcStatSel='';
    function jcNum(e,k){var x=e[k];return x==null||x===''||isNaN(+x)?null:+x}
    function jcChart(W,series,max,title){
      var w=640,hh=260,l=40,r=12,t=14,bt=56,n=W.length,X=function(i){return n<2?l+(w-l-r)/2:l+i*(w-l-r)/(n-1)},Y=function(v){return t+(hh-t-bt)*(1-v/max)};
      var g='<svg viewBox="0 0 '+w+' '+hh+'" width="100%" role="img" aria-label="'+esc(title)+'" style="display:block;max-width:100%;background:var(--surface,#fff)">';
      [0,.25,.5,.75,1].forEach(function(q){var v=Math.round(max*q*10)/10,y=Y(max*q);g+='<line x1="'+l+'" x2="'+(w-r)+'" y1="'+y+'" y2="'+y+'" stroke="#dbe4ea" stroke-width="1"/><text x="'+(l-6)+'" y="'+(y+4)+'" font-size="15" text-anchor="end" fill="#5b6b78">'+v+'</text>'});
      var step=Math.max(1,Math.ceil(n/8));W.forEach(function(e,i){if(i%step&&i!==n-1)return;var d=String(e.date||e.at||'').slice(0,10).split('-');g+='<text x="'+X(i)+'" y="'+(hh-bt+20)+'" font-size="15" text-anchor="'+(i===n-1&&n>1?'end':(i===0&&n>1?'start':'middle'))+'" fill="#5b6b78">'+(d.length===3?d[2]+'/'+d[1]:'')+'</text>'});
      series.forEach(function(sr){var pts=W.map(function(e,i){var v=sr.get(e);return v==null?null:[X(i),Y(Math.min(max,v)),e]}),path='',pen=false;
        pts.forEach(function(p){if(!p){pen=false;return}path+=(pen?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)+' ';pen=true});
        if(path)g+='<path d="'+path+'" fill="none" stroke="'+sr.c+'" stroke-width="2.2"'+(sr.d?' stroke-dasharray="'+sr.d+'"':'')+'/>';
        pts.forEach(function(p){if(!p)return;var comp=p[2].typ&&p[2].typ!=='entr';g+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4" fill="'+(comp?sr.c:'#fff')+'" stroke="'+sr.c+'" stroke-width="2"><title>'+esc(sr.n+' : '+sr.get(p[2])+' ('+(JC_TY[p[2].typ]||'retour')+(p[2].qui?', '+p[2].qui:'')+')')+'</title></circle>'})});
      var lx=l;series.forEach(function(sr){g+='<line x1="'+lx+'" x2="'+(lx+22)+'" y1="'+(hh-12)+'" y2="'+(hh-12)+'" stroke="'+sr.c+'" stroke-width="2.2"'+(sr.d?' stroke-dasharray="'+sr.d+'"':'')+'/><text x="'+(lx+26)+'" y="'+(hh-7)+'" font-size="15" fill="#33414d">'+esc(sr.n)+'</text>';lx+=42+sr.n.length*7.6});
      return g+'</svg>';
    }
    function jcView(){
      var L=act('journal').slice().reverse(),W=L.slice(-20);if(W.length<2)return W.length?'<p class="ca-note">Le graphique d’évolution apparaît à partir de deux retours.</p>':'';
      var h='<div class="ca-card"><b>Évolution (ta vue, jamais montrée à l’athlète)</b><div class="ca-note">'+W.length+' derniers retours. Point plein = match, compétition ou tournoi ; point creux = entraînement. Un trou = non renseigné.</div>';
      h+=jcChart(W,JC_SER.map(function(x){return {n:x[1],c:x[2],d:x[3],get:function(e){return jcNum(e,x[0])}}}),10,'Ressentis de 0 à 10');
      var cnt={};W.forEach(function(e){if(e.sp)cnt[e.sp]=(cnt[e.sp]||0)+1});var sp=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0];
      var nf=(JC_ST[sp]||[]).filter(function(f){return f[2]==='n'&&W.some(function(e){return jcNum(e,f[0])!=null})});
      if(nf.length){if(!nf.some(function(f){return f[0]===jcStatSel}))jcStatSel=nf[0][0];var F=nf.filter(function(f){return f[0]===jcStatSel})[0],vals=W.map(function(e){return e.sp===sp?jcNum(e,F[0]):null}),mx=Math.max.apply(null,vals.filter(function(v){return v!=null}).concat([1]));mx=Math.ceil(mx*1.15);
        h+='<label for="ca-jc-stat" style="display:block;margin-top:12px">Statistique ('+esc((JC_SP.filter(function(x){return x[0]===sp})[0]||['',''])[1])+')</label><select id="ca-jc-stat">'+nf.map(function(f){return '<option value="'+f[0]+'"'+(f[0]===jcStatSel?' selected':'')+'>'+esc(f[1])+'</option>'}).join('')+'</select>';
        var WS=W.filter(function(e){return e.sp===sp&&jcNum(e,F[0])!=null});h+=WS.length<2?'<p class="ca-note">Il faut au moins deux retours avec cette statistique pour tracer la courbe.</p>':jcChart(WS,[{n:F[1].replace(/ \(.*\)$/,''),c:'#7b1fa2',d:'',get:function(e){return e.sp===sp?jcNum(e,F[0]):null}}],mx,F[1])}
      var hi=W.filter(function(e){return jcNum(e,'jco')!=null&&jcNum(e,'jco')>=7&&jcNum(e,'perf')!=null}),lo=W.filter(function(e){return jcNum(e,'jco')!=null&&jcNum(e,'jco')<7&&jcNum(e,'perf')!=null});
      if(hi.length>=3&&lo.length>=3)h+='<p class="ca-note">Hypothèse à vérifier avec l’athlète : performance moyenne '+moy(hi,'perf')+' quand la confiance avant est de 7 ou plus, '+moy(lo,'perf')+' en dessous.</p>';
      var st=W.filter(function(e){return jcNum(e,'jst')!=null&&jcNum(e,'perf')!=null}),sh=st.filter(function(e){return jcNum(e,'jst')>=7}),sl=st.filter(function(e){return jcNum(e,'jst')<7});
      if(sh.length>=3&&sl.length>=3)h+='<p class="ca-note">Hypothèse à vérifier : performance moyenne '+moy(sh,'perf')+' quand le stress avant est de 7 ou plus, '+moy(sl,'perf')+' en dessous.</p>';
      return h+'</div>';
    }
    function jcSync(init){
      var sel=$x('ca-f-sp');if(!sel)return;
      if(init&&!sel.value){var g='';try{g=(remote&&remote.sport)||(typeof v==='function'&&v('f-sport'))||localStorage.getItem('adnwin_jc_sp')||''}catch(e){}if(g&&JC_ST[g])sel.value=g}
      var spv=sel.value;try{if(spv)localStorage.setItem('adnwin_jc_sp',spv)}catch(e){}
      Array.prototype.forEach.call(document.querySelectorAll('#carnets [data-jcs]'),function(w){var on=w.getAttribute('data-jcs')===spv;w.hidden=!on;if(!on){var el=w.querySelector('input,select,textarea');if(el&&el.value!==''){el.value='';if(el.dataset)delete el.dataset.caSet}}});
    }

    /* 5.12.125 (demande de Darius du 06/12/2026, dossier « boîte à outils de l'étudiant ») : « Journal des apprentissages » : après chaque épreuve, analyse bienveillante en quatre questions dans les 48 heures, constat sur la méthode plutôt que jugement sur soi, et une seule leçon à relire avant la session suivante. Formulation propre à l'appli, À TESTER. */
    var AP_TY=[['exam','Examen ou partiel'],['devoir','Devoir ou dossier rendu'],['oral','Oral ou soutenance'],['concours','Concours'],['entretien','Entretien (stage, emploi)'],['autre','Autre']];
    var AP_PE=[['conn','Connaissances'],['meth','Méthode'],['stress','Stress'],['temps','Gestion du temps'],['consigne','Consigne mal lue'],['autre','Autre']];
    function apLbl(L,v){var o=L.filter(function(x){return x[0]===v})[0];return o?o[1]:''}
    CARN.apprentissages={t:'Journal des apprentissages',intro:"Après chaque examen, devoir, oral ou concours, de préférence dans les 48 heures, une fois l'émotion retombée : 15 minutes pour comprendre ce qui a marché et ce qui a coûté des points, sans te juger. Tu termines par une seule leçon, à relire avant chaque nouvelle session d'épreuves. Trame de départ À TESTER, propre à l'appli.",
      f:[['date','Date','d'],['typ','Épreuve','z',AP_TY],['mat','Matière ou intitulé','x'],['res','Note ou résultat','x'],['exp','Ce que j’attendais','x'],
        ['h1','Mon analyse','h','Réponds avec des faits, pas avec un jugement sur toi.'],
        ['ok','Ce qui a fonctionné dans ma préparation','a'],['ou','Où j’ai perdu le plus de points','z',AP_PE],['oud','Ce qui s’est passé exactement','a'],['sig','Le signal que j’aurais pu repérer plus tôt','a'],['regle','La règle concrète que j’applique dès la prochaine épreuve','a'],
        ['h2','Ce que je me suis dit','h','Un jugement sur toi (« je suis nul ») se change difficilement ; une méthode se change facilement.'],
        ['dit','Ce que je me suis dit après','a'],['meth','La même chose, en constat sur ma méthode','a','Exemple : « ma façon de réviser ce chapitre ne préparait pas aux exercices d’examen »'],
        ['h3','Ma leçon','h'],['lecon','Ma leçon en une phrase (à relire avant la prochaine session)','x'],['emo','Comment je me sens maintenant','q',10,'0 = très mal, 10 = bien']],
      line:function(e){return '<b>'+esc(apLbl(AP_TY,e.typ)||'Épreuve')+'</b>'+(e.mat?' · '+esc(e.mat):'')+(e.res?' · '+esc(e.res):'')+(e.ou?' · points perdus : '+esc(apLbl(AP_PE,e.ou).toLowerCase()):'')+(e.lecon?' · leçon : '+esc(e.lecon):'')},
      stat:function(L){if(!L.length)return '';var c={};L.forEach(function(e){if(e.ou)c[e.ou]=(c[e.ou]||0)+1});var k=Object.keys(c).sort(function(a,b){return c[b]-c[a]});
        var le=L.filter(function(e){return e.lecon}).slice(0,10);
        return L.length+' épreuve'+(L.length>1?'s':'')+' analysée'+(L.length>1?'s':'')+(k.length?' · points perdus surtout : '+k.slice(0,2).map(function(x){return apLbl(AP_PE,x).toLowerCase()+' ('+c[x]+')'}).join(', '):'')+(le.length?'<br>Mes leçons à relire avant la prochaine session : '+le.map(function(e){return '« '+esc(e.lecon)+' »'}).join(' · '):'')}};

    /* 5.12.126 (demande de Darius du 06/12/2026) : « Concentration au travail » pour les étudiants : à remplir après un bloc de travail ; la question « ce que je retiens sans regarder » est elle-même un petit test de rappel. À TESTER. */
    var CE_ME=[['test','Me tester (questions, fiches, annales)'],['expl','Expliquer à voix haute ou par écrit'],['exo','Faire des exercices'],['redig','Rédiger, construire un plan'],['fiche','Faire des fiches ou un résumé'],['relire','Relire ou surligner'],['autre','Autre']];
    var CE_TEL=[['hors','Hors de la pièce'],['sac','Éteint ou dans le sac'],['silence','En silence, à portée de main'],['allume','Allumé, notifications actives']];
    CARN.concetude={t:'Concentration au travail',intro:"À remplir juste après un bloc de travail (révision, devoir, mémoire). Le but n'est pas de ne jamais décrocher, mais de tenir un peu plus longtemps, de revenir plus vite et de choisir les méthodes qui font vraiment apprendre. La dernière question est elle-même un exercice : écrire ce que tu retiens sans regarder tes notes. Trame de départ À TESTER, propre à l'appli.",
      f:[['date','Date','d'],['tache','Ce que j’ai travaillé','x'],['prev','Durée prévue (minutes)','n'],['tenu','Durée vraiment concentrée (minutes)','n'],['meth','Méthode utilisée','z',CE_ME],['tel','Mon téléphone','z',CE_TEL],
        ['ndec','Nombre de décrochages','n'],['dec','Ce qui m’a fait décrocher','x'],['ret','Ce qui m’a ramené','x'],['nrj','Mon énergie au départ','q',10,'0 = épuisé, 10 = en forme'],['eff','Ce bloc m’a fait avancer','q',10,'0 = pas du tout, 10 = beaucoup'],
        ['rap','Ce que je retiens, écrit sans regarder mes notes','a','Quelques lignes ou mots-clés : c’est le meilleur moyen de vérifier ce qui est appris.']],
      line:function(e){var m=CE_ME.filter(function(x){return x[0]===e.meth})[0],t=CE_TEL.filter(function(x){return x[0]===e.tel})[0];return '<b>'+esc(e.tache||'Bloc')+'</b>'+(e.tenu?' · '+esc(e.tenu)+' min tenues'+(e.prev?' sur '+esc(e.prev):''):'')+(m?' · '+esc(m[1].toLowerCase()):'')+(t?' · téléphone : '+esc(t[1].toLowerCase()):'')+(e.ndec?' · '+esc(e.ndec)+' décrochage(s)':'')+' · avancé '+suVal(e,'eff')},
      stat:function(L){var a=L.slice(0,10);if(!a.length)return '';var tn=a.filter(function(e){return e.tenu!=null&&e.tenu!==''&&!isNaN(+e.tenu)}),moyT=tn.length?Math.round(tn.reduce(function(s,e){return s+(+e.tenu)},0)/tn.length):null;
        var act=a.filter(function(e){return ['test','expl','exo','redig'].indexOf(e.meth)>-1}).length,pas=a.filter(function(e){return e.meth==='relire'}).length,hors=a.filter(function(e){return e.tel==='hors'||e.tel==='sac'}).length,av=a.filter(function(e){return e.tel==='silence'||e.tel==='allume'});
        var o=a.length+' bloc'+(a.length>1?'s':'')+' récent'+(a.length>1?'s':'')+(moyT!=null?' · concentration tenue en moyenne : '+moyT+' min':'')+' · méthodes actives (se tester, expliquer, exercices, rédiger) : '+act+' sur '+a.length+(pas?' · relire ou surligner : '+pas:'')+' · téléphone hors de portée : '+hors+' sur '+a.length+'.';
        if(av.length>=2){var e1=av.filter(function(e){return e.eff!=null&&e.eff!==''}),e2=a.filter(function(e){return (e.tel==='hors'||e.tel==='sac')&&e.eff!=null&&e.eff!==''});if(e1.length>=2&&e2.length>=2)o+='<br>Avancée ressentie : '+moy(e2,'eff')+' téléphone hors de portée, '+moy(e1,'eff')+' téléphone à portée (sur 10).'}
        return o}};
    var ORD=['parentobs','sommeil','tcci','inquietude','rituels','deuil','douleur','arret','reprise','maplace','retourtravail','echanges','transition','confiance','colere','attention','engagement','semaine','ancre','secca','colonnes','activation','interoc','conso','envies','blocs','demarrage','impuls','reperes','liens','solitude','suivi','suivic','journal','apprentissages','concetude'];
    function css(){
      if($x('ca-css'))return;
      var st=document.createElement('style');st.id='ca-css';
      st.textContent='#carnets{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#carnets .ca-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#carnets .ca-top h2{margin:0;font-size:18px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '#carnets button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}'+
      '#carnets button.ca-p{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}#carnets button.ca-s{min-height:36px;font-size:13px;padding:0 10px}'+
      '#carnets .ca-wrap{flex:1;min-height:0;display:flex;flex-direction:column}'+
      '#carnets .ca-tabs{padding:8px 14px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee);max-height:50vh;overflow:auto}#carnets .ca-tabs input[type=search]{width:100%;box-sizing:border-box;min-height:44px;padding:0 10px;font:inherit;margin:8px 0}'+
      '#carnets .ca-pick>summary{cursor:pointer;min-height:40px;display:flex;align-items:center;gap:8px}#carnets .ca-kick{font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#5c6b7a);font-weight:700}'+
      '#carnets .ca-grp{margin:2px 0}#carnets .ca-grp>summary{cursor:pointer;font-size:12px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;color:var(--muted,#5c6b7a);padding:10px 4px 4px}'+
      '#carnets .ca-tg{display:flex;flex-direction:column;gap:2px}#carnets button.ca-item{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:0;background:none;min-height:42px;font-weight:500;padding:0 10px;border-radius:8px}#carnets button.ca-item:hover{background:var(--line,#e3e8ee)}'+
      '#carnets button.ca-item[aria-pressed=true]{background:var(--accent,#1f6feb);color:#fff;font-weight:700}#carnets .ca-bdg{font-size:12px;border-radius:99px;padding:1px 8px;background:var(--line,#e3e8ee);color:var(--muted,#5c6b7a);font-weight:600}#carnets .ca-item[aria-pressed=true] .ca-bdg{background:rgba(255,255,255,.25);color:#fff}'+
      '#carnets .ca-h1{font-size:24px;line-height:1.2;margin:4px 0 8px}#carnets .ca-intro{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-left:4px solid var(--accent,#1f6feb);border-radius:10px;padding:10px 14px;font-size:14px;line-height:1.5;margin:8px 0 12px;color:var(--text,#12202e)}'+
      '@media(max-width:999px){#carnets .ca-pick>summary::after{content:"Changer ▾";margin-left:auto;font-size:13px;color:var(--muted,#5c6b7a)}}'+
      '#carnets .ca-form{padding:6px 18px 18px;border-radius:14px}#carnets .ca-fld>label{margin-top:12px}#carnets .ca-fld>h3{margin-top:14px!important;padding-top:12px;border-top:1px solid var(--line,#e3e8ee)}#carnets .ca-save{margin-top:16px;justify-content:flex-end}#carnets .ca-save .ca-p{min-width:180px}'+
      '@media(min-width:700px){#carnets .ca-form{display:grid;grid-template-columns:1fr 1fr;column-gap:18px}#carnets .ca-fld.full,#carnets .ca-save{grid-column:1/-1}#carnets .ca-fld[hidden]{display:none!important}}'+
      '@media(min-width:1000px){#carnets .ca-wrap{flex-direction:row}#carnets .ca-tabs{flex:0 0 300px;max-height:none;border-bottom:0;border-right:1px solid var(--line,#e3e8ee);padding:16px 12px;background:var(--surface,#fff)}#carnets .ca-tabs details{border:0!important;background:none!important;box-shadow:none!important;padding:0!important;margin:0!important}#carnets .ca-tabs:not([hidden])+.ca-body{max-width:820px!important;margin:0 auto!important;padding:28px 32px 48px!important}#carnets .ca-pick>summary{pointer-events:none;font-size:15px}#carnets .ca-pick>summary::-webkit-details-marker{display:none}}'+
      '#carnets .ca-body{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#carnets .ca-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 12px;margin:8px 0}'+
      '#carnets .ca-note{color:var(--muted,#5c6b7a);font-size:13px;margin:6px 0}#carnets .ca-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#carnets .ca-grow{flex:1;min-width:0}'+
      '#carnets input[type=text],#carnets input[type=number],#carnets input[type=date],#carnets input[type=time],#carnets select{width:100%;box-sizing:border-box;border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:10px;font:inherit;background:var(--surface,#fff);color:inherit;min-height:44px}'+
      '#carnets input[type=range]{width:100%}#carnets label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}#carnets .ca-ok{color:#1b7a3a;font-size:13px}';
      document.head.appendChild(st);
    }
    function field(f){
      var id='ca-f-'+f[0],t=f[2];
      if(t==='d')return '<label for="'+id+'">'+f[1]+'</label><input type="date" id="'+id+'" value="'+today()+'">';
      if(t==='t')return '<label for="'+id+'">'+f[1]+'</label><input type="time" id="'+id+'">';
      if(t==='n')return '<label for="'+id+'">'+f[1]+'</label><input type="number" id="'+id+'" min="0" step="1" inputmode="numeric">';
      if(t==='x')return '<label for="'+id+'">'+f[1]+'</label><input type="text" id="'+id+'" maxlength="200">';
      if(t==='r'){var mid=f[3]>10?50:5;return '<label for="'+id+'">'+f[1]+' : <b id="'+id+'v">'+mid+'</b></label><input type="range" id="'+id+'" min="0" max="'+f[3]+'" step="'+(f[3]>10?5:1)+'" value="'+mid+'" data-ca-rng="'+id+'"><div class="ca-note">'+f[4]+'</div>'}
      if(t==='s')return '<label for="'+id+'">'+f[1]+'</label><select id="'+id+'">'+f[3].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select>';
      /* 5.12.30 : champs du carnet de suivi hebdomadaire. h = intertitre ; a = texte long ; q = curseur sans valeur de départ (pas de réponse tant qu'on n'y touche pas) ; z = choix avec une ligne vide. */
      if(t==='h')return '<h3 style="margin:18px 0 2px;font-size:15px">'+f[1]+'</h3>'+(f[3]?'<div class="ca-note">'+f[3]+'</div>':'');
      if(t==='a')return '<label for="'+id+'">'+f[1]+'</label><textarea id="'+id+'" rows="3" maxlength="1500" style="width:100%;box-sizing:border-box;border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:10px;font:inherit;background:var(--surface,#fff);color:inherit"></textarea>';
      if(t==='q')return '<label for="'+id+'">'+f[1]+' : <b id="'+id+'v">–</b></label><input type="range" id="'+id+'" min="0" max="'+f[3]+'" step="1" value="5" data-ca-rng="'+id+'" data-ca-q="1" aria-valuetext="pas de réponse"><div class="ca-note">'+(f[4]||'')+'</div>';
      if(t==='z')return '<label for="'+id+'">'+f[1]+'</label><select id="'+id+'"><option value="">–</option>'+f[3].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select>';
      return '';
    }

    /* ---------- TCC-I ---------- */
    var CI=[['epi','Épilepsie ou antécédent de crises'],['bip','Trouble bipolaire ou épisode maniaque'],['apn','Apnée du sommeil suspectée ou non traitée'],['risk','Somnolence au volant ou métier à risque (conduite, machines, hauteur)'],['grave','Trouble psychique sévère non stabilisé (psychose, dépression sévère, idées de mort)'],['alc','Consommation élevée d’alcool ou de somnifères, ou sevrage en cours']];
    var FICHES={
      stim:['Contrôle du stimulus',"1. Je vais au lit seulement quand j’ai sommeil, pas simplement fatigué(e).\n2. Le lit sert au sommeil (et à l’intimité) : pas d’écran, de repas, de travail ni de soucis au lit.\n3. Si je ne m’endors pas au bout d’environ 20 minutes (sans regarder l’heure), je me lève, je fais une activité calme sous une lumière douce, et je ne retourne au lit que quand j’ai sommeil.\n4. Je répète autant de fois que nécessaire dans la nuit.\n5. Je me lève à la même heure chaque jour, même après une mauvaise nuit.\n6. Pendant la phase de restriction, j’évite les siestes."],
      hyg:['Hygiène du sommeil (complément)',"Ces conseils aident mais ne suffisent pas seuls.\n- Lumière naturelle dès le réveil et dans la journée.\n- Activité physique régulière, pas juste avant le coucher.\n- Caféine : pas après le début d’après-midi. Alcool : il endort puis fragmente le sommeil.\n- Repas du soir léger, chambre fraîche, sombre et calme.\n- Écrans éteints une heure avant le coucher, ou lumière réduite.\n- Une routine calme de 30 minutes avant le lit (douche, lecture légère, respiration)."],
      cog:['Volet cognitif',"1. Je repère mes croyances sur le sommeil (« il me faut 8 heures », « si je dors mal, je serai incapable de travailler », « je vais devenir malade ») et je les nuance : la plupart des gens fonctionnent après une mauvaise nuit.\n2. Je ne regarde pas l’heure la nuit et je ne calcule pas ce qui me reste de sommeil.\n3. Je me donne un temps d’inquiétude de 15 à 20 minutes en fin d’après-midi, sur papier : le souci, et ce que je peux faire ou laisser.\n4. Je note ce qui me reste à faire avant de me coucher, pour ne plus le porter au lit.\n5. Je me dis : « Le repos allongé, même sans dormir, me repose déjà. » Je ne force pas le sommeil."]
    };
    function hm(m){m=((m%1440)+1440)%1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2)}
    function dur(m){return Math.floor(m/60)+' h '+('0'+(m%60)).slice(-2)}
    function nights(){return act('sommeil').filter(function(e){return mins(e.coucher)!=null&&mins(e.lever)!=null})}
    function tcciData(){
      var N=nights(),W=act('tcci').filter(function(x){return x.kind==='fen'}),w=W[0]||null,use=N;
      if(w)use=N.filter(function(e){return e.date>=w.date});
      use=use.slice(0,7);
      var sl=use.map(function(e){var tib=(mins(e.lever)-mins(e.coucher)+1440)%1440;return tib-(+e.lat||0)-(+e.eveil||0)});
      var ef=use.map(eff).filter(function(x){return x!=null});
      return {N:N,W:W,w:w,n:use.length,sleep:sl.length?sl.reduce(function(a,b){return a+b},0)/sl.length:null,eff:ef.length?ef.reduce(function(a,b){return a+b},0)/ef.length:null,lever:use.length?use[0].lever:''};
    }
    function r15(x){return Math.round(x/15)*15}
    function tcciView(){
      var ci=(act('tcci').filter(function(x){return x.kind==='ci'})[0])||{checks:{}},D=tcciData(),h='';
      h+='<p class="ca-note">TCC-I : traitement cognitivo-comportemental de l’insomnie (restriction du sommeil, contrôle du stimulus, volet cognitif). Elle s’appuie sur le carnet de sommeil, à remplir au moins une semaine. Les décisions restent celles du praticien.</p>';
      h+='<div class="ca-card"><b>1. Questions préalables</b><div class="ca-note">Si l’une est cochée, demander un avis médical avant toute restriction du sommeil. Liste non exhaustive, à compléter par ton jugement.</div>'+
        CI.map(function(c){return '<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" data-ca-ci="'+c[0]+'"'+(ci.checks&&ci.checks[c[0]]?' checked':'')+' style="margin-top:3px;min-width:20px;min-height:20px"> '+esc(c[1])+'</label>'}).join('')+
        ((ci.checks&&Object.keys(ci.checks).some(function(k){return ci.checks[k]}))?'<p class="ca-note" style="color:#b3261e"><b>Avis médical conseillé avant la restriction du sommeil.</b></p>':'')+'</div>';
      h+='<div class="ca-card"><b>2. Le carnet de sommeil</b>';
      if(D.n<5)h+='<div class="ca-note">'+D.n+' nuit'+(D.n>1?'s':'')+' exploitable'+(D.n>1?'s':'')+(D.w?' depuis la fenêtre du '+dstr(D.w.date):'')+'. Au moins 5 nuits sont nécessaires pour proposer une fenêtre ou un ajustement.</div>';
      else h+='<div class="ca-note">Sur '+D.n+' nuits : sommeil moyen <b>'+dur(Math.round(D.sleep))+'</b>, efficacité moyenne <b>'+Math.round(D.eff)+' %</b>.</div>';
      h+='</div>';
      h+='<div class="ca-card"><b>3. Fenêtre de sommeil</b>';
      if(D.w)h+='<div class="ca-note">Fenêtre en cours depuis le '+dstr(D.w.date)+' : coucher <b>'+esc(D.w.coucher)+'</b>, lever <b>'+esc(D.w.lever)+'</b> ('+dur(D.w.dur)+').</div>';
      var sug=null,rule='';
      if(D.n>=5){
        if(D.w){var d=D.w.dur;if(D.eff>=85){d+=15;rule='Efficacité de '+Math.round(D.eff)+' % (85 % ou plus) : avancer le coucher de 15 minutes.'}else if(D.eff<80){d=Math.max(300,d-15);rule='Efficacité de '+Math.round(D.eff)+' % (sous 80 %) : reculer le coucher de 15 minutes, sans passer sous 5 h.'}else rule='Efficacité de '+Math.round(D.eff)+' % (80 à 84 %) : maintenir la fenêtre.';sug=d}
        else{sug=Math.max(300,r15(D.sleep));rule='Fenêtre proposée : temps de sommeil moyen arrondi, avec un plancher de 5 h.'}
        h+='<div class="ca-note"><b>Proposition :</b> '+rule+' Durée proposée : <b>'+dur(sug)+'</b>.</div>';
      }
      var lv=D.w?D.w.lever:(D.lever||'07:00');
      h+='<div class="ca-row"><div class="ca-grow"><label for="ca-tl">Heure de lever (fixe)</label><input type="time" id="ca-tl" value="'+esc(lv)+'"></div><div class="ca-grow"><label for="ca-td">Durée de la fenêtre (min)</label><input type="number" id="ca-td" min="300" step="15" value="'+(sug||(D.w?D.w.dur:420))+'"></div></div>'+
        '<div class="ca-row" style="margin-top:10px"><button type="button" class="ca-p" data-ca="tfen">Enregistrer la fenêtre</button></div>';
      D.W.slice(0,6).forEach(function(w){h+='<div class="ca-row ca-note"><span class="ca-grow">'+dstr(w.date)+' · coucher '+esc(w.coucher)+' · lever '+esc(w.lever)+' · '+dur(w.dur)+'</span><button type="button" class="ca-s" data-ca="del" data-id="'+esc(w.id)+'">Supprimer</button></div>'});
      h+='<div class="ca-note">Prévenir de la somnolence possible les premières semaines (prudence au volant). Le plancher est de 5 h.</div></div>';
      h+='<div class="ca-card"><b>4. Fiches à remettre</b>'+Object.keys(FICHES).map(function(k){return '<details style="margin:6px 0"><summary><b>'+esc(FICHES[k][0])+'</b></summary><div class="ca-note" style="white-space:pre-line">'+esc(FICHES[k][1])+'</div><button type="button" class="ca-s" data-ca="tfiche" data-id="'+k+'">Copier la fiche</button></details>'}).join('')+'</div>';
      return h;
    }

    /* ---------- Vue du praticien pour le suivi hebdomadaire (5.12.30) : courbes, alertes, vue d'équipe. Jamais montrée à l'athlète ni envoyée à l'IA. ---------- */
    var SU_SER=[['so','Sommeil',0],['en','Énergie',0],['st','Stress',1],['co','Confiance',0],['mo','Motivation',0],['pl','Plaisir',0],['hu','Humeur',0],['cc','Concentration',0],['pr','Pression extérieure',1],['rb','Rebond',0],['eq','Relation équipe ou coach',0],['pe','Préparation',0],['vh','Vie hors sport (charge)',1],['rm','Récupération mentale',0],['qs','Qualité du sommeil (sans appareil)',0]];
    function suAll(){return act('suivi').concat(act('suivic')).sort(function(a,b){var x=a.date||a.at||'',y=b.date||b.at||'';return x<y?-1:x>y?1:0})}
    function suNum(e,k){return e[k]!=null&&e[k]!==''&&isFinite(+e[k])?+e[k]:null}
    function suSpark(vals,label,hi){
      var W=220,H=44,n=vals.length,pts=[],ok=vals.filter(function(v){return v!=null}),m=ok.length?ok.reduce(function(a,b){return a+b},0)/ok.length:null;
      vals.forEach(function(v,i){if(v!=null)pts.push([n>1?6+i*(W-12)/(n-1):W/2,H-4-(v/10)*(H-8)])});
      var d=pts.map(function(q,i){return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('');
      var my=m!=null?(H-4-(m/10)*(H-8)).toFixed(1):null,last=ok.length?ok[ok.length-1]:null;
      return '<div class="ca-card ca-row" style="padding:6px 10px"><span style="min-width:150px;font-size:13px"><b>'+esc(label)+'</b>'+(hi?' <span class="ca-note">(10 = beaucoup)</span>':'')+'<br><span class="ca-note" style="margin:0">'+(last!=null?'dernier : '+last+'/10':'non renseigné')+(m!=null?' · moyenne '+F(m):'')+' · '+ok.length+'/'+n+' sem.</span></span>'+
        '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="Courbe '+esc(label)+'" style="flex:0 0 auto;max-width:100%">'+(my?'<line x1="0" x2="'+W+'" y1="'+my+'" y2="'+my+'" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3 3"/>':'')+
        (d?'<path d="'+d+'" fill="none" stroke="var(--accent,#1f6feb)" stroke-width="2"/>':'')+pts.map(function(q){return '<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="2.6" fill="var(--accent,#1f6feb)"/>'}).join('')+'</svg></div>';
    }
    function suAlerts(L){
      var A=[],a=L.slice(-4),last=L[L.length-1];
      function low(k,th,n){var r=L.slice(-n).map(function(e){return suNum(e,k)});return r.length===n&&r.every(function(v){return v!=null&&v<=th})}
      if(last&&last.bl==='inq')A.push('Douleur qui inquiète signalée'+(last.blw?' ('+esc(last.blw)+')':'')+' : avis d’un médecin ou d’un kinésithérapeute, sans conseil de ta part sur la douleur.');
      else if(L.slice(-3).filter(function(e){return e.bl==='leg'}).length>=2)A.push('Gêne physique légère signalée sur plusieurs semaines : à suivre, avec orientation vers un kinésithérapeute ou un médecin si elle persiste.');
      if(low('hu',3,2))A.push('Humeur basse (3 ou moins) deux semaines de suite : en parler en séance ; si la baisse dure ou si des idées de se faire du mal apparaissent, orientation vers un médecin ou un professionnel de santé (3114 en cas d’idées suicidaires).');
      if(low('so',3,2))A.push('Sommeil très perturbé (3 ou moins) deux semaines de suite : à explorer en séance ; au-delà de quelques semaines, avis médical.');
      var pl=L.slice(-5,-1).map(function(e){return suNum(e,'pl')}).filter(function(v){return v!=null}),pn=last&&suNum(last,'pl');
      if(pn!=null&&pl.length>=2){var pm=pl.reduce(function(x,y){return x+y},0)/pl.length;if(pm-pn>=3)A.push('Plaisir en baisse nette (moyenne précédente '+F(pm)+', dernière semaine '+pn+') : souvent le premier signe d’un désengagement.')}
      var mn=last&&suNum(last,'mo');if(mn!=null&&mn<=3&&low('mo',3,2))A.push('Motivation très basse deux semaines de suite.');
      if(last&&last.date){var gap=Math.round((Date.now()-new Date(last.date+'T12:00:00'))/864e5);if(gap>=21)A.push('Aucun retour depuis '+gap+' jours : information, pas une alerte. Un silence prolongé peut valoir une prise de contact.')}
      var vid=L.slice(-3);if(vid.length===3&&vid.every(function(e){return suNum(e,'so')==null&&suNum(e,'hu')==null}))A.push('Sommeil et humeur non renseignés depuis trois semaines : information, pas une alerte.');
      return A;
    }
    function suCharge(L){return L.map(function(e){var f=suNum(e,'sf'),r=suNum(e,'rpe');return f!=null&&r!=null?f*r:null})}
    function suView(){
      var L=suAll();if(!L.length)return '';
      var al=suAlerts(L),h='<div class="ca-card"><b>Ta vue (jamais montrée à l’athlète)</b>';
      h+=al.length?'<ul style="margin:6px 0 4px 18px;padding:0">'+al.map(function(x){return '<li class="ca-note" style="margin:3px 0">'+x+'</li>'}).join('')+'</ul>':'<p class="ca-note">Aucune alerte sur les dernières semaines.</p>';
      h+='</div>';
      var W=L.slice(-12);
      h+='<div class="ca-note"><b>Courbes des '+W.length+' dernières semaines</b> (trait pointillé = sa propre moyenne ; un point manquant = non renseigné)</div>';
      SU_SER.forEach(function(sr){var vals=W.map(function(e){return suNum(e,sr[0])});if(vals.some(function(v){return v!=null}))h+=suSpark(vals,sr[1],sr[2])});
      var wsl=W.map(function(e){return e.wsl?mins(e.wsl):null});
      function tab(lbl,vals,u){var ok=vals.filter(function(v){return v!=null});return ok.length?'<tr><td>'+lbl+'</td><td>'+vals.map(function(v){return v==null?'–':(u==='h'?dur(v):v)}).join(' · ')+'</td></tr>':''}
      var mt=tab('Sommeil montre',wsl,'h')+tab('Sommeil estimé (coucher à lever)',W.map(function(e){return e.cou&&e.lev?(mins(e.lev)-mins(e.cou)+1440)%1440:null}),'h')+tab('Réveils par nuit',W.map(function(e){return suNum(e,'nrv')}))+tab('FC repos',W.map(function(e){return suNum(e,'fcr')}))+tab('VFC',W.map(function(e){return suNum(e,'vfc')}))+tab('Score marque',W.map(function(e){return suNum(e,'rsc')}))+tab('Charge (séances × intensité)',suCharge(W));
      if(mt)h+='<div class="ca-card"><b>Mesures et charge</b> <span class="ca-note">(de la plus ancienne à la plus récente ; les scores de marque ne se comparent pas entre marques, seul l’écart à sa propre moyenne compte)</span><table style="width:100%;font-size:13px;margin-top:6px">'+mt+'</table></div>';
      /* croisement ressenti / montre : hypothèse, jamais une conclusion */
      var cx=[];W.forEach(function(e){var so=suNum(e,'so'),w=e.wsl?mins(e.wsl):null;if(so!=null&&w!=null){if(so<=3&&w>=420)cx.push('semaine du '+dstr(e.date)+' : sommeil mesuré '+dur(w)+' mais ressenti '+so+'/10');if(so>=8&&w<360)cx.push('semaine du '+dstr(e.date)+' : sommeil mesuré '+dur(w)+' mais ressenti '+so+'/10')}});
      if(cx.length)h+='<div class="ca-card"><b>Écarts ressenti / montre</b> <span class="ca-note">(hypothèses à explorer en séance)</span><ul style="margin:6px 0 0 18px;padding:0">'+cx.slice(-4).map(function(x){return '<li class="ca-note" style="margin:3px 0">'+x+'</li>'}).join('')+'</ul></div>';
      var T=W.slice(-4).filter(function(e){return e.bien||e.dur||e.sa||e.mt});
      if(T.length)h+='<div class="ca-card"><b>Ses mots</b>'+T.reverse().map(function(e){return '<div class="ca-note"><b>'+dstr(e.date)+'</b>'+(e.bien?'<br>Ça va bien : '+esc(e.bien):'')+(e.dur?'<br>Difficile : '+esc(e.dur):'')+(e.mt?'<br>Mental travaillé : '+esc(e.mt):'')+(e.sa?'<br>À aborder : '+esc(e.sa):'')+'</div>'}).join('')+'</div>';
      return h+suTeam();
    }
    /* vue d'équipe anonyme : dernière semaine de chaque athlète du même groupe et du même sport, minimum 3 athlètes, aucun nom */
    function suTeam(){
      try{
        var me=(typeof v==='function'&&v('f-equipe')||'').trim().toLowerCase(),sp=(typeof v==='function'&&v('f-sport'))||'';if(!me)return '';
        var all=DB.peek?DB.peek():DB.all(),rows=[],cutoff=Date.now()-14*864e5;
        Object.keys(all.players||{}).forEach(function(id){var P=all.players[id];if(!P||P.deleted||!P.data)return;var d=P.data;
          if(String(d['f-equipe']||'').trim().toLowerCase()!==me||(d['f-sport']||'')!==sp||d.__role==='parent'||sp==='coach'||sp==='cabinet')return;
          var E=(d.__carnets||[]).filter(function(x){return !x.deleted&&(x.k==='suivi'||x.k==='suivic')&&(x.date||'')>=new Date(cutoff).toISOString().slice(0,10)}).sort(function(a,b){return (a.date||'')<(b.date||'')?1:-1});
          if(E.length)rows.push(E[0])});
        if(rows.length<3)return '<p class="ca-note">Vue d’équipe : '+rows.length+' athlète'+(rows.length>1?'s':'')+' du groupe avec un retour de moins de 15 jours ; il en faut au moins 3.</p>';
        var out=SU_SER.filter(function(sr){return sr[0]!=='qs'}).map(function(sr){var vs=rows.map(function(e){return suNum(e,sr[0])}).filter(function(x){return x!=null});return vs.length>=3?'<tr><td>'+esc(sr[1])+'</td><td><b>'+F(vs.reduce(function(a,b){return a+b},0)/vs.length)+'</b>/10 <span class="ca-note">('+vs.length+' réponses)</span></td></tr>':''}).join('');
        return '<div class="ca-card"><b>Vue d’équipe (anonyme)</b> <span class="ca-note">'+rows.length+' athlètes, retours des 14 derniers jours, moyennes seulement ; un thème n’apparaît qu’avec au moins 3 réponses.</span><table style="width:100%;font-size:13px;margin-top:6px">'+out+'</table></div>';
      }catch(e){return ''}
    }
    var GRP=[['Sommeil et anxiété',['sommeil','tcci','inquietude','rituels','interoc','reperes']],['Humeur et pensées',['activation','colonnes','secca']],['Deuil et douleur',['deuil','douleur']],['Arrêt et retour au travail',['retourtravail']],['Relations et liens',['liens','solitude']],['Addiction',['envies','conso']],['Attention et organisation',['attention','concetude','blocs','demarrage','impuls','semaine','apprentissages']],['Parents',['parentobs']],['Sport et performance',['suivi','suivic','journal','arret','reprise','maplace','confiance','colere','engagement','ancre','echanges','transition']]],caQ='',CKW={parentobs:'parent parents famille maison observation environnement sommeil humeur fatigue école scolaire mineur enfant',retourtravail:'travail arrêt de travail reprise retour entreprise collègues responsable manager limites rechute burn-out épuisement',arret:'blessure arrêt convalescence semaine humeur rééducation temps utile',maplace:'blessure retour place concurrence temps de jeu entraîneur sélection confiance',reprise:'blessure reprise palier peur récidive kiné',concetude:'concentration travail etudes etudiant revisions bloc telephone distraction methode se tester apprendre efficacite memoire',apprentissages:'apprentissages examen partiel devoir oral concours note echec erreur lecon revisions etudiant etudes autopsie',journal:'journal competition match tournoi statistiques stats resultat ressenti',suivi:'suivi hebdomadaire semaine athlète sommeil fatigue stress confiance motivation montre blessure retour hebdo',suivic:'suivi hebdomadaire semaine court jeunes mineurs athlète',solitude:'solitude seul vide ennui angoisse dépendance affective être entouré',liens:'abandon attachement lien évitement réciprocité donner recevoir relation peur d\u2019être quitté',reperes:'trauma emdr souvenir déclencheur stabilisation cauchemar réactivation',blocs:'tdah attention organisation temps',demarrage:'tdah procrastination démarrer',impuls:'tdah impulsivité émotions colère',conso:'alcool cannabis consommation envie',secca:'analyse fonctionnelle tcc',colonnes:'pensées automatiques beck tcc',activation:'dépression humeur plaisir',interoc:'panique sensations exposition',tcci:'insomnie',inquietude:'rumination tag',rituels:'toc obsessions'};
    function drawTabs(){
      var q=caQ.toLowerCase().trim(),seen={},wide=window.innerWidth>=1000;
      var h='<details class="ca-pick"'+((wide||q)?' open':'')+'><summary><span class="ca-kick">Carnet</span> <b>'+esc(CARN[cur]?CARN[cur].t:'')+'</b></summary><input type="search" id="ca-q" placeholder="Chercher un carnet" autocomplete="off" value="'+esc(caQ)+'" aria-label="Chercher un carnet">';
      var gs=GRP.map(function(g){g[1].forEach(function(k){seen[k]=1});return view&&view.only?[g[0],g[1].filter(function(k){return view.only.indexOf(k)>-1})]:g});
      var rest=ORD.filter(function(k){return !seen[k]&&CARN[k]&&(!view||!view.only||view.only.indexOf(k)>-1)});if(rest.length)gs=gs.concat([['Autres',rest]]);
      /* 5.12.127 : dossier coché « Étudiant » : groupe « Pour un étudiant » en tête, ouvert. */
      if(!remote&&typeof store!=='undefined'&&store&&store['f-etudiant']){var EK=['concetude','apprentissages','blocs','demarrage'].filter(function(k){return !view||!view.only||view.only.indexOf(k)>-1});if(EK.length)gs.unshift(['Pour un étudiant',EK,1])}
      var any=false;
      gs.forEach(function(g){
        var ks=g[1].filter(function(k){return CARN[k]&&(!q||(CARN[k].t+' '+g[0]+' '+(CKW[k]||'')+' '+String(CARN[k].intro||'')).toLowerCase().indexOf(q)>-1)});if(!ks.length)return;any=true;
        h+='<details class="ca-grp"'+((q||g[2]||ks.indexOf(cur)>-1)?' open':'')+'><summary>'+esc(g[0])+' <span class="ca-bdg">'+ks.length+'</span></summary><div class="ca-tg">'+ks.map(function(k){var n=act(k).length;return '<button type="button" class="ca-item" data-ca-tab="'+k+'" aria-pressed="'+(cur===k)+'"><span class="ca-grow">'+esc(CARN[k].t)+'</span>'+(n?'<span class="ca-bdg">'+n+'</span>':'')+'</button>'}).join('')+'</div></details>'});
      if(!any)h+='<p class="ca-note">Aucun carnet ne correspond.</p>';
      h+='</details>';
      $x('ca-tabs').innerHTML=h;var qi=$x('ca-q');if(qi&&q){qi.focus();qi.setSelectionRange(qi.value.length,qi.value.length)}
    }
    function render(){
      var b=$x('ca-body');if(!b)return;
      if(!remote&&!(document.activeElement&&document.activeElement.id==='ca-q'))drawTabs();
      var c=CARN[cur],L=act(cur),h='<h1 class="ca-h1">'+esc(c.t)+'</h1>'+(remote?'<div class="ca-card"><div class="ca-note" style="margin:0 0 8px">Tes notes restent sur cet appareil. Quand tu veux, envoie-les : elles sont chiffrées avant l’envoi et seul ton accompagnant peut les lire. Tu peux envoyer plusieurs fois.</div><div class="ca-row"><button type="button" class="ca-p" data-ca="rsend">Envoyer mes notes</button></div></div>':'')+(dossier()?'':'<p class="ca-note">Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.</p>')+(msg?'<p class="ca-ok" role="status">'+esc(msg)+'</p>':'');
      if(cur==='tcci'){h+=tcciView()+'<p class="ca-note">Idées de mort : 3114, 15 ou 112 en urgence. Outil de suivi, il ne remplace pas un avis médical. Données gardées dans le dossier, jamais envoyées à l’IA.</p>';b.innerHTML=h;msg='';return}
      h+=(view&&view.readonly?'<p class="ca-note">Les retours de ton athlète arrivent ici une fois relevés. Il remplit le carnet sur son téléphone.</p>':'<div class="ca-intro">'+c.intro+'</div><div class="ca-card ca-form">'+(c.vis?c.f.filter(c.vis):c.f).map(function(f){return '<div class="ca-fld'+('rqhax'.indexOf(f[2])>-1?' full':'')+'"'+(cur==='journal'&&JC_OF[f[0]]?' data-jcs="'+JC_OF[f[0]]+'" hidden':'')+'>'+field(f)+'</div>'}).join('')+'<div class="ca-row ca-save"><button type="button" class="ca-p" data-ca="save">Enregistrer</button></div></div>');
      var st=c.stat(L);if(st)h+='<p class="ca-note"><b>'+st+'</b></p>';if(!remote&&(cur==='suivi'||cur==='suivic'))h+=suView();if(!remote&&cur==='journal')h+=jcView();
      L.slice(0,14).forEach(function(e){h+='<div class="ca-card ca-row"><span class="ca-grow ca-note" style="margin:0"><b>'+dstr(e.date||e.at.slice(0,10))+'</b> · '+c.line(e)+'</span><button type="button" class="ca-s" data-ca="del" data-id="'+esc(e.id)+'">Supprimer</button></div>'});
      if(L.length)h+='<div class="ca-row"><button type="button" data-ca="copy">Copier le carnet</button>'+(!remote&&dossier()&&window.envoiCarnet?'<button type="button" data-ca="rlink">Envoyer ce carnet par lien</button><button type="button" data-ca="rcheck">Relever les notes reçues</button>':'')+'</div>';
      else if(!remote&&dossier()&&window.envoiCarnet)h+='<div class="ca-row"><button type="button" data-ca="rlink">Envoyer ce carnet par lien</button><button type="button" data-ca="rcheck">Relever les notes reçues</button></div>';
      h+='<p class="ca-note">Idées de mort ou de danger : 3114 (prévention du suicide), 15 ou 112 en urgence. Outil de suivi, il ne remplace ni un avis médical ni un diagnostic. '+(remote?'Tes notes ne sont envoyées qu’à ton accompagnant.':'Données gardées dans le dossier, jamais envoyées à l’IA.')+'</p>';
      b.innerHTML=h;msg='';if(cur==='journal')jcSync(true);
    }
    function textOf(){
      var c=CARN[cur],L=act(cur).slice().reverse(),T=[c.t+' · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')];
      L.forEach(function(e){T.push(dstr(e.date||e.at.slice(0,10))+' : '+c.line(e).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"'))});
      var st=c.stat(act(cur));if(st)T.push(st.replace(/<[^>]+>/g,''));return T.join('\n');
    }
    function onClick(e){
      var t=e.target.closest&&e.target.closest('button');if(!t||!ov||!ov.contains(t))return;
      if(t.dataset.caClose){close();return}
      if(t.dataset.caAll){var o=t.dataset.caAll==='1';[].forEach.call($x('ca-tabs').querySelectorAll('details'),function(d){d.open=o});return}
      if(t.dataset.caTab){cur=t.dataset.caTab;render();return}
      var a=t.dataset.ca;if(!a)return;
      if(a==='del'){if(!confirm('Supprimer cette ligne ?'))return;del(t.dataset.id);render();return}
      if(a==='copy'){var s=textOf();try{navigator.clipboard.writeText(s).then(function(){msg='Carnet copié.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}return}
      if(a==='tfiche'){var fi=FICHES[t.dataset.id];if(fi){var tx=fi[0]+'\n\n'+fi[1];try{navigator.clipboard.writeText(tx).then(function(){msg='Fiche copiée.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}}return}
      if(a==='tfen'){
        if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.';render();return}
        var lv=$x('ca-tl').value,du=Math.max(300,Math.round(parseFloat($x('ca-td').value)||0));
        if(!lv||!du){msg='Indique l’heure de lever et la durée.';render();return}
        put({id:nid(),k:'tcci',kind:'fen',date:today(),lever:lv,dur:du,coucher:hm(mins(lv)-du)});msg='Fenêtre enregistrée.';render();return}
      if(a==='rlink'){var k0=cur;close();window.envoiCarnet(k0);return}
      if(a==='rcheck'){msg='Vérification…';render();(window.envoiPollNow?window.envoiPollNow():Promise.resolve(0)).then(function(n){msg=n?n+' envoi'+(n>1?'s':'')+' reçu'+(n>1?'s':'')+' : le carnet est à jour.':'Rien de nouveau pour l’instant.';render()});return}
      if(a==='rsend'){
        if(sendBusy||!remote)return;
        var last=(remote.last?remote.last(cur):store.__carSent)||'',ents=(store.__carnets||[]).filter(function(x){return x.k===cur&&(x.upd||'')>last});
        if(!ents.length){msg='Rien de nouveau à envoyer.';render();return}
        sendBusy=true;msg='Chiffrement et envoi…';render();var mark=nowIso();
        remote.send(ents).then(function(){if(remote.mark)remote.mark(cur,mark);else store.__carSent=mark;saveStore();sendBusy=false;msg=ents.length+' note'+(ents.length>1?'s':'')+' envoyée'+(ents.length>1?'s':'')+', chiffrée'+(ents.length>1?'s':'')+'. Merci.';render()},function(er){sendBusy=false;var m=er&&er.message;msg=m==='closed'?'Ce lien est fermé ou a expiré : demande-en un nouveau.':m==='plein'?'Le nombre maximum d’envois est atteint.':m==='rate'?'Trop d’envois en peu de temps : réessaie dans quelques minutes.':'Envoi impossible pour l’instant (connexion ?). Tes notes sont gardées sur cet appareil.';render()});return}
      if(a==='save'){
        if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.';render();return}
        var o={id:nid(),k:cur},any=false;
        CARN[cur].f.forEach(function(f){var el=$x('ca-f-'+f[0]);if(!el||f[2]==='h')return;var val=el.value;
          if(f[2]==='q'){if(el.dataset.caSet==='1'){o[f[0]]=parseFloat(val);any=true}return}
          if(f[2]==='z'){if(val){o[f[0]]=val;any=true}return}
          if(f[2]==='n'||f[2]==='r'){if(val===''){return}o[f[0]]=parseFloat(val);if(f[2]==='n')any=true}
          else{o[f[0]]=val.trim?val.trim():val;if((f[2]==='x'||f[2]==='a'||f[2]==='t')&&o[f[0]])any=true}});
        if(!any&&cur!=='sommeil'){msg='Remplis au moins un champ.';render();return}
        o.date=o.date||today();put(o);msg='Enregistré.';render();return}
    }
    function onChange(e){var t=e.target;if(t.id==='ca-f-sp'){jcSync(false);return}if(t.id==='ca-jc-stat'){jcStatSel=t.value;render();return}if(t.dataset&&t.dataset.caCi){if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.';render();return}var d=(act('tcci').filter(function(x){return x.kind==='ci'})[0])||{id:'tcci-ci',k:'tcci',kind:'ci',checks:{}};d.checks=d.checks||{};d.checks[t.dataset.caCi]=!!t.checked;d.date=today();put(d);render()}}
    function onInput(e){var t=e.target;if(t.id==='ca-q'){caQ=t.value;drawTabs();return}if(t.dataset&&t.dataset.caRng){var o=$x(t.dataset.caRng+'v');if(o)o.textContent=t.value;if(t.dataset.caQ){t.dataset.caSet='1';t.removeAttribute('aria-valuetext')}}}
    function onKey(e){if(e.key==='Escape')close()}
    function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey);if(remote&&remote.close){var f=remote.close;remote=null;f()}}
    function open(){
      if(ov)return;css();msg='';
      ov=document.createElement('div');ov.id='carnets';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Carnets de suivi');
      ov.innerHTML=remote?'<div class="ca-top"><h2>'+esc(CARN[cur].t)+'</h2>'+(remote.close?'<button type="button" data-ca-close="1">Fermer</button>':'')+'</div><div class="ca-wrap"><div class="ca-tabs" id="ca-tabs" hidden></div><div class="ca-body" id="ca-body"></div></div>':'<div class="ca-top"><h2>Carnets de suivi'+(dossier()?' · '+esc(dossier()):'')+'</h2><button type="button" data-ca-close="1">Fermer</button></div><div class="ca-wrap"><div class="ca-tabs" id="ca-tabs"></div><div class="ca-body" id="ca-body"></div></div>';
      document.body.appendChild(ov);document.addEventListener('keydown',onKey);
      ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);ov.addEventListener('change',onChange);
      render();
    }
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-carnets]');if(b){e.preventDefault();open()}});
    window.carnetsOpen=function(o){remote=null;view=o||null;if(view&&view.only&&view.only.indexOf(cur)<0)cur=view.only[0];open()};
    /* Envoi par lien (5.01) : le client remplit un carnet sur son appareil (page /repondre/), envoie ses notes chiffrées ; le praticien les relève dans le dossier. */
    window.carnetsRemote=function(key,opt){if(!CARN[key]||key==='tcci')return false;view=null;remote=opt;cur=key;if(ov){ov.remove();ov=null}open();return true};
    window.carnetTitle=function(k){return CARN[k]?CARN[k].t:''};
    window.carnetList=function(){return Object.keys(CARN).filter(function(k){return k!=='tcci'}).map(function(k){return [k,CARN[k].t]})};
    window.carnetSendable=function(k){return !!CARN[k]&&k!=='tcci'};
    window.carnetMerge=function(list,key,extra){
      if(!CARN[key]||key==='tcci'||!Array.isArray(list))return 0;var ok={id:1,k:1,at:1,upd:1,date:1,deleted:1},cid=extra&&extra.cid?String(extra.cid).slice(0,40):'';CARN[key].f.forEach(function(f){ok[f[0]]=1});var n=0;
      list.slice(0,300).forEach(function(x){
        if(!x||typeof x!=='object'||x.k!==key||!/^[A-Za-z0-9_-]{4,40}$/.test(String(x.id||'')))return;
        var o={};Object.keys(x).forEach(function(f){if(!ok[f])return;var val=x[f];if(typeof val==='number'&&isFinite(val))o[f]=val;else if(typeof val==='string')o[f]=val.slice(0,2000);else if(f==='deleted'&&val===true)o[f]=true});
        o.id=String(x.id);o.k=key;if(cid)o.cid=cid;if(!o.upd)o.upd=nowIso();if(!o.at)o.at=o.upd;
        var a=(store.__carnets=store.__carnets||[]),i=a.findIndex(function(y){return y.id===o.id});
        if(i>=0&&(a[i].upd||'')>=o.upd)return;if(i>=0)a[i]=o;else a.push(o);n++});
      return n};
    /* 5.12.138 : texte des notes d'un carnet (ids donnés) pour l'analyse automatique des suivis ; le masquage des noms est fait par l'appelant. */
    window.carnetText=function(k,ids){var c=CARN[k];if(!c)return '';var W={};(ids||[]).forEach(function(i){W[i]=1});
      var L=(store.__carnets||[]).filter(function(x){return x.k===k&&!x.deleted&&(!ids||W[x.id])}).sort(function(a,b){return String(a.date||a.at||'')<String(b.date||b.at||'')?-1:1});
      return L.map(function(x){return c.f.filter(function(f){return f[2]!=='h'&&x[f[0]]!=null&&x[f[0]]!==''}).map(function(f){var val=x[f[0]];
        if(f[2]==='s'&&Array.isArray(f[3])){var o=f[3].filter(function(y){return y[0]===val})[0];if(o)val=o[1]}
        else if(f[2]==='r'&&typeof f[3]==='number')val=val+' / '+f[3]+(f[4]?' ('+f[4]+')':'');
        return '- '+String(f[1]).replace(/<[^>]+>/g,'')+' : '+String(val).replace(/\s+/g,' ')}).join('\n')}).filter(Boolean).join('\n\n');
    };
    window.carnetDetail=function(k){var c=CARN[k];if(!c)return null;return {t:c.t,intro:String(c.intro||''),f:c.f.filter(function(x){return x[2]!=='h'}).map(function(x){return String(x[1]).replace(/<[^>]+>/g,'')})}};
    window.carnetsCatalog=function(){return ORD.filter(function(k){return CARN[k]}).map(function(k){return {id:k,titre:CARN[k].t,but:String(CARN[k].intro||'').slice(0,300)}})};
  })();
