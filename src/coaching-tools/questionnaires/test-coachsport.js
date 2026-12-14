  /* =====================================================================
     PARCOURS COACH SPORTIF (entraîneur d'équipe ou de sport individuel) : fichier à part pour pouvoir le réserver à l'accès payant (niveau complet,
     offre `coachsport`) : le serveur ne l'envoie jamais au niveau fiche ni à une autre offre. Copie du constructeur `coachTest` de test-coachs.js.
     ===================================================================== */
  (function(){
    var ACC={scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord"};
    var FRE={scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours"};
    function W(id,label,prompt,hint){return {id:id,code:id.toUpperCase(),label:label,short:label,prompt:prompt,hint:hint||'',unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
    function SYS(sujet,extra){return [
      "Tu assistes un accompagnateur de coachs, psychologue et préparateur mental (le praticien, qui n'est pas médecin), qui prépare une séance d'accompagnement avec un coach.",
      "Tu reçois les réponses d'un questionnaire sur : "+sujet+" (réponses notées, textes écrits par le coach et analyse chiffrée déjà calculée par l'outil). Le coach peut accompagner des sportifs, des dirigeants, des équipes ou tout autre public.",
      "Règles impératives : français, concis, sans émoji ; aucun diagnostic ni jugement sur la valeur du coach ; formule des hypothèses de travail dont le praticien décide ; appuie-toi uniquement sur les données fournies, cite les textes du coach entre guillemets ; n'invente rien ; désigne la personne par « le coach » ; signale en premier toute détresse, tout épuisement marqué ou tout danger évoqué et recommande d'en parler au praticien.",
      extra,
      "Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Cohérence entre notes et textes ; ## Points d'appui ; ## Axes de travail en accompagnement (hypothèses) ; ## Questions à poser au coach (5 maximum) ; ## Pistes pour la suite (3 objectifs maximum, concrets)."
    ].join('\n')}
    /* cfg : id, title, subtitle, description, duration, kind ('acc'|'fre'), dims [[id,titre,court]], Q [[id,dim,texte,inversé]], words [[id,label,prompt,hint]], note, ctx, sys, readings */
    function coachTest(c){
      var K=c.kind==='fre'?FRE:ACC,n=0;
      var items=c.Q.map(function(r){n++;var it={id:r[0],code:String(n),label:'Question '+n,short:'Q'+n,prompt:r[2],hasText:false,scaleTitle:K.scaleTitle,low:K.low,high:K.high,dim:r[1]};if(r[3])it.inverted=true;return it});
      var sections=c.Q.length?[{id:'p1',title:'Questions',intro:c.instructions,items:items}]:[];
      if(c.words&&c.words.length)sections.push({id:'w1',noNum:true,noCR:true,title:c.wordsTitle||'Mes mots',intro:c.wordsIntro||"Réponds avec tes mots, quelques phrases suffisent. Tu peux laisser une case vide.",items:c.words.map(function(w){return W(w[0],w[1],w[2],w[3])})});
      TM.register({
        id:c.id,only:c.open?undefined:['coach'],title:c.title,subtitle:c.subtitle,description:c.description,duration:c.duration,
        instructions:c.instructions,scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,
        scoreNote:c.note||"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Notes d'appui pour la discussion en accompagnement, pas un jugement sur le coach.",
        aiContext:c.ctx,aiSystem:SYS(c.ctx,c.sys||''),
        dimensions:c.dims?c.dims.map(function(d){return {id:d[0],title:d[1],short:d[2]}}):undefined,textOnly:c.textOnly,
        readings:c.readings,alerts:c.alerts,
        sections:sections
      });
    }
    function G(sections){var g={};sections.forEach(function(x){g[x.id]=x.mean});return g}
    function raw(its,id){var i=its.filter(function(x){return x.id===id})[0];return i&&typeof i.raw==='number'?i.raw:null}
      /* =====================================================================
       COACH SPORTIF (entraîneur d'équipe ou de sport individuel) : parcours savoir-être et émotions demandé par Darius (2026-10-15, plan validé),
       pour accompagner un entraîneur qui n'est pas coach mental. Questionnaires de formulation propre à l'appli (pas des outils validés, ni leurs
       items ni leurs seuils), niveau « À tester », à relire par Darius. Formulations valables pour une équipe comme pour un sport individuel
       (« mes athlètes », « le groupe ou l'athlète »). Construits sur des dimensions décrites dans la littérature : émotions et usure de l'entraîneur,
       coaching qui soutient l'autonomie, structure, contrôle. Aucun diagnostic, pas de note globale.
       ===================================================================== */
    var CSP="Ici le coach est un entraîneur sportif (équipe ou sport individuel), pas un coach mental : le praticien l'accompagne sur son savoir-être, ses émotions et ses outils avec ses athlètes. Raisonne en conséquence (séances, matchs, vestiaire, dirigeants, parents), sans parler d'accompagnement de coaching.";
    var CSPI="Pense à ta pratique d'entraîneur ces dernières semaines, avec ton équipe ou tes athlètes. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).";
    var CSPF="Pense à tes dernières semaines d'entraîneur. Indique à quelle fréquence chaque affirmation est vraie : de 1 (presque jamais) à 5 (presque toujours).";

    /* ---------- S1. Mes émotions de coach sportif ---------- */
    coachTest({id:'emotionssport',title:"Mes émotions de coach sportif",subtitle:"Déclencheurs, ce qui se voit, reprendre la main, récupérer",
      description:"20 affirmations et 4 questions écrites sur tes émotions d'entraîneur : ce qui te fait monter, ce qui se voit, comment tu reprends la main sur le moment et comment tu répares et récupères après.",
      duration:"10 à 15 min",kind:'fre',instructions:CSPF,
      note:"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Repères de l'appli pour la discussion, pas un outil validé : un moment difficile ne fait pas un mauvais entraîneur.",
      ctx:"Émotions d'un entraîneur sportif en situation (colère, déception, peur, pression du résultat) : ce qui le déclenche, ce qui se voit chez lui, sa capacité à reprendre la main sur le moment (pause, nommer l'émotion, respiration), sa façon de réparer et de récupérer après. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; aucun diagnostic.",
      sys:CSP+" Examine surtout l'écart entre ce que le coach ressent, ce qui se voit, et ce qu'il fait ensuite ; repère les déclencheurs récurrents, les stratégies déjà efficaces et celles qui l'épuisent (se taire, ruminer, exploser). Propose des micro-expériences à tester à la prochaine séance.",
      dims:[["dec","Ce qui me déclenche","Déclencheurs"],["vis","Ce qui se voit","Ce qui se voit"],["reg","Reprendre la main sur le moment","Reprendre la main"],["rec","Réparer et récupérer après","Réparer et récupérer"]],
      Q:[
        ["em1","dec","Une erreur répétée d'un athlète me fait perdre patience.",1],
        ["em2","dec","Une décision d'arbitrage ou de juge me met hors de moi.",1],
        ["em3","dec","Je prends comme une attaque personnelle le manque d'effort ou d'attention d'un athlète.",1],
        ["em4","dec","La pression du résultat change ma façon de coacher.",1],
        ["em5","dec","Je repère à l'avance les situations qui me font monter.",0],
        ["em6","vis","Mes athlètes voient tout de suite quand je suis agacé.",1],
        ["em7","vis","Il m'arrive de hausser la voix ou de dire des mots que je regrette.",1],
        ["em8","vis","Ma déception se lit sur mon visage ou dans mon corps après une erreur.",1],
        ["em9","vis","Je peux rester calme en apparence même quand ça bout à l'intérieur.",0],
        ["em10","vis","Quand je suis contrarié, je me ferme ou je me tais au lieu de m'exprimer.",1],
        ["em11","reg","Je sais me donner quelques secondes avant de réagir.",0],
        ["em12","reg","Je peux nommer ce que je ressens (colère, déception, peur…) pendant que je le vis.",0],
        ["em13","reg","J'ai un geste ou une respiration qui m'aide à redescendre pendant la séance.",0],
        ["em14","reg","Quand je sens que je vais trop loin, je m'arrête.",0],
        ["em15","reg","Je choisis mes mots même sous pression.",0],
        ["em16","rec","Après une séance ou un match difficile, je rumine longtemps.",1],
        ["em17","rec","Je reviens vers un athlète quand j'ai été trop dur avec lui.",0],
        ["em18","rec","Je me calme avant de rentrer chez moi pour ne pas ramener ma tension.",0],
        ["em19","rec","Je parle de ce que je vis avec quelqu'un de confiance.",0],
        ["em20","rec","Je tire un enseignement de mes réactions pour la fois suivante.",0]
      ],
      words:[
        ["ew1","La situation qui me fait le plus réagir","La situation qui me fait le plus réagir en tant qu'entraîneur."],
        ["ew2","Ce que mes athlètes voient de moi","Ce que mes athlètes voient de moi à ce moment-là."],
        ["ew3","Ce qui m'aide à redescendre","Ce qui m'aide à redescendre, même un peu."],
        ["ew4","Ce que je voudrais changer","Ce que je voudrais changer dans ma façon de réagir."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.dec!=null&&g.dec<5&&g.reg!=null&&g.reg<5)o.push({tone:'warn',text:"Beaucoup de situations qui font monter et peu de moyens de reprendre la main sur le moment : commencer par un geste de pause simple (dix secondes, expiration longue) avant d'élargir."});
        if(g.vis!=null&&g.vis<5&&g.reg!=null&&g.reg>=6)o.push({tone:'info',text:"Le coach pense savoir se réguler mais cela se voit encore : demander à un tiers de confiance ce qui se perçoit (miroir)."});
        if(g.rec!=null&&g.rec<5)o.push({tone:'warn',text:"Peu de réparation ou de décharge après coup : travailler le retour vers les athlètes et un rituel de coupure."});
        if(g.dec!=null&&g.dec>=7&&g.vis!=null&&g.vis>=7&&g.reg!=null&&g.reg>=7)o.push({tone:'good',text:"Émotions bien tenues : s'appuyer sur ce qui marche déjà pour le transmettre aux athlètes."});
        return o}
    });

    /* ---------- S2. Mon savoir-être de coach ---------- */
    coachTest({id:'savoiretresport',title:"Mon savoir-être de coach",subtitle:"Écoute, équité, cohérence, rapport à l'erreur, façon de dire les choses",
      description:"20 affirmations et 3 questions écrites sur ta posture d'entraîneur : écoute, justesse et équité, cohérence et exemplarité, rapport à l'erreur, façon de dire les choses.",
      duration:"10 à 15 min",kind:'acc',instructions:CSPI,
      ctx:"Savoir-être d'un entraîneur sportif : écoute, justesse et équité entre les athlètes, cohérence et exemplarité, rapport à l'erreur (la sienne et celle des athlètes), façon de dire les choses (ton, moment, clarté). Affirmations notées de 1 à 5, 10 = posture favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; auto-évaluation du coach, à confronter au regard des athlètes ; aucun diagnostic.",
      sys:CSP+" Examine la cohérence entre les notes et les textes, les angles morts probables (auto-évaluation généreuse, favoritisme perçu, ton qui change quand l'enjeu monte), et propose d'obtenir le regard des athlètes pour confronter l'auto-évaluation.",
      dims:[["eco","Écoute","Écoute"],["jus","Justesse et équité","Équité"],["coh","Cohérence et exemplarité","Cohérence"],["err","Rapport à l'erreur","Erreur"],["dir","Façon de dire les choses","Façon de dire"]],
      Q:[
        ["sv1","eco","Je laisse mes athlètes finir leurs phrases avant de répondre.",0],
        ["sv2","eco","Je demande l'avis d'un athlète avant de donner le mien.",0],
        ["sv3","eco","Je repère qu'un athlète ne va pas bien, même quand il ne dit rien.",0],
        ["sv4","eco","Je reformule ce que j'ai compris avant de répondre.",0],
        ["sv5","jus","Je traite de la même façon les athlètes qui performent et ceux qui peinent.",0],
        ["sv6","jus","J'explique mes choix de sélection, de rôle ou de répartition du temps de travail.",0],
        ["sv7","jus","J'ai des préférés et mes athlètes le ressentent.",1],
        ["sv8","jus","Je reconnais quand j'ai été injuste.",0],
        ["sv9","coh","Je m'applique à moi-même ce que j'exige de mes athlètes (ponctualité, respect, sang-froid).",0],
        ["sv10","coh","Mes consignes d'aujourd'hui sont cohérentes avec celles d'hier.",0],
        ["sv11","coh","Ce que je dis devant le groupe et ce que je dis en tête à tête sont cohérents.",0],
        ["sv12","coh","Mes règles changent selon mon humeur du jour.",1],
        ["sv13","err","Une erreur est pour moi une information avant d'être une faute.",0],
        ["sv14","err","Je corrige sans humilier.",0],
        ["sv15","err","Je sais dire « je me suis trompé » devant mes athlètes.",0],
        ["sv16","err","Je critique plus que je ne félicite.",1],
        ["sv17","dir","Je dis les choses difficiles de façon claire et respectueuse.",0],
        ["sv18","dir","Je choisis le bon moment pour un retour difficile, pas à chaud devant tout le monde.",0],
        ["sv19","dir","J'adapte ma façon de parler à chaque athlète.",0],
        ["sv20","dir","Mon ton devient sec ou sarcastique quand l'enjeu monte.",1]
      ],
      words:[
        ["sw1","Le coach que je veux être","Le coach que je veux être pour mes athlètes, en trois mots, et pourquoi."],
        ["sw2","Un moment où je n'ai pas été à la hauteur","Un moment récent où je n'ai pas été le coach que je voulais être."],
        ["sw3","Un moment dont je suis fier","Un moment récent où j'ai été fier de ma façon d'être avec mes athlètes."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.jus!=null&&g.jus<5)o.push({tone:'warn',text:"Équité ressentie fragile (préférés, décisions peu expliquées) : vérifier le regard des athlètes, expliquer les critères de choix."});
        if(g.dir!=null&&g.dir<5&&g.err!=null&&g.err<5)o.push({tone:'warn',text:"Ton et rapport à l'erreur sous tension : le retour peut être vécu comme un jugement sur la personne. Travailler « le fait, pas le verdict »."});
        if(g.coh!=null&&g.coh<5)o.push({tone:'info',text:"Cohérence à renforcer (règles variables selon l'humeur, écart public / privé) : définir trois règles stables que le coach s'applique aussi."});
        if(g.eco!=null&&g.eco>=7&&g.jus!=null&&g.jus>=7&&g.dir!=null&&g.dir>=7)o.push({tone:'good',text:"Posture d'écoute et de justesse bien installée : en faire un appui, la confronter au regard des athlètes."});
        return o}
    });

    /* ---------- S3. Soutien à l'autonomie et structure ---------- */
    coachTest({id:'autonomiesport',title:"Soutien à l'autonomie et structure",subtitle:"Laisser de la place, cadre clair, contrôle et pression, chaleur",
      description:"24 affirmations et 3 questions écrites sur ta façon d'entraîner : laisser de la place aux athlètes, donner un cadre clair, éviter le contrôle et la pression, montrer de l'intérêt pour la personne.",
      duration:"10 à 15 min",kind:'acc',instructions:CSPI,
      note:"10 = style favorable ; les affirmations sur le contrôle sont déjà inversées (10 = peu de contrôle). Repères de l'appli pour la discussion, pas un outil validé.",
      ctx:"Style d'entraînement d'un entraîneur sportif selon des dimensions décrites dans la littérature : soutien à l'autonomie (choix, explications, initiative des athlètes), structure (attentes claires, règles, retours précis), contrôle et pression (menace, comparaison, retrait d'attention), chaleur et intérêt pour la personne. Affirmations notées de 1 à 5, 10 = style favorable (contrôle inversé) ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; auto-évaluation du coach ; aucun diagnostic.",
      sys:CSP+" Examine l'équilibre entre laisser de la place et donner un cadre : beaucoup de cadre sans autonomie (style directif), beaucoup de liberté sans repères (flou), contrôle et pression. Cherche ce que le coach protège en contrôlant (résultat, image, peur de perdre la main) et propose de petits changements concrets à tester.",
      dims:[["aut","Laisser de la place","Autonomie"],["str","Cadre clair","Structure"],["ctl","Éviter le contrôle et la pression","Peu de contrôle"],["lie","Chaleur et intérêt","Chaleur"]],
      Q:[
        ["au1","aut","Je propose des choix à mes athlètes dans la manière de s'entraîner ou de se préparer.",0],
        ["au2","aut","J'explique pourquoi je demande un exercice ou une règle.",0],
        ["au3","aut","J'invite mes athlètes à proposer des solutions avant de leur donner les miennes.",0],
        ["au4","aut","J'accepte qu'un athlète s'y prenne autrement que moi, tant que l'objectif est atteint.",0],
        ["au5","aut","Je tiens compte de ce que mes athlètes ressentent quand je prépare une séance.",0],
        ["au6","str","Mes athlètes savent ce que j'attends d'eux à chaque séance.",0],
        ["au7","str","Mes règles sont connues et appliquées de la même façon pour tous.",0],
        ["au8","str","Je donne des retours précis sur ce qui est réussi et sur ce qui est à ajuster.",0],
        ["au9","str","Je fixe des objectifs adaptés au niveau de chaque athlète.",0],
        ["au10","str","Mes athlètes savent où ils en sont de leur progression.",0],
        ["au11","ctl","Je décide de tout sans demander l'avis de mes athlètes.",1],
        ["au12","ctl","J'utilise la peur de perdre sa place ou la comparaison pour motiver.",1],
        ["au13","ctl","Je retire mon attention ou ma bienveillance à un athlète qui me déçoit.",1],
        ["au14","ctl","Je pousse mes athlètes à faire ce que je veux, même quand ils expriment des réserves.",1],
        ["au15","ctl","Je critique l'athlète qui ne suit pas exactement mes consignes.",1],
        ["au21","ctl","Je montre plus d'attention aux athlètes qui réussissent qu'à ceux qui échouent.",1],
        ["au22","ctl","Je promets du temps de jeu ou des avantages pour obtenir ce que je veux.",1],
        ["au23","ctl","Je hausse le ton ou j'intimide pour me faire obéir.",1],
        ["au24","ctl","Je veux contrôler le moindre détail de ce que font mes athlètes, y compris en dehors de l'entraînement.",1],
        ["au16","lie","Je m'intéresse à mes athlètes en dehors de leurs performances.",0],
        ["au17","lie","Mes athlètes se sentent écoutés quand ils me parlent de leurs difficultés.",0],
        ["au18","lie","Je montre à mes athlètes que je crois en eux.",0],
        ["au19","lie","Je prends un moment individuel avec chaque athlète, même bref.",0],
        ["au20","lie","Mes athlètes osent me dire quand quelque chose ne va pas.",0]
      ],
      words:[
        ["aw1","Ce que je décide seul et que je pourrais partager","Une décision que je prends seul et que je pourrais partager avec mes athlètes."],
        ["aw2","Ce que mes athlètes attendent de moi","Ce que mes athlètes attendent de moi, à mon avis, et ce que j'ignore peut-être."],
        ["aw3","Un petit changement à tester","Un petit changement que je pourrais tester cette semaine dans ma façon d'entraîner."]
      ],
      alerts:function(its,sections){var o=[],i=raw(its,'au23');
        if(i!=null&&i>=4)o.push({text:"Le coach dit hausser le ton ou intimider pour se faire obéir : explorer ce que cela produit chez les athlètes ; si des mineurs sont concernés, revenir sur le cadre de protection (voir « Cadre et limites ») et, en cas de danger, 119. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.str!=null&&g.str>=6&&g.aut!=null&&g.aut<5)o.push({tone:'info',text:"Cadre clair mais peu de place laissée aux athlètes (style plutôt directif) : tester deux options à choisir et une explication en une phrase."});
        if(g.aut!=null&&g.aut>=6&&g.str!=null&&g.str<5)o.push({tone:'info',text:"Beaucoup de liberté mais peu de repères : risque de flou. Clarifier les attentes en trois lignes et donner des retours plus précis."});
        if(g.ctl!=null&&g.ctl<5)o.push({tone:'warn',text:"Style contrôlant marqué (décisions seul, menace, retrait d'attention) : explorer ce que le coach cherche à protéger (résultat, image, peur de perdre la main) et remplacer la menace par l'explication du bénéfice."});
        if(g.lie!=null&&g.lie<5)o.push({tone:'info',text:"Peu de temps relationnel individuel : une minute par athlète en début ou fin de séance suffit pour commencer."});
        return o}
    });

    /* ---------- S4. Ma présence sur le terrain ---------- */
    coachTest({id:'presencesport',title:"Ma présence sur le terrain",subtitle:"Être là, lire le groupe ou l'athlète, prendre du recul",
      description:"15 affirmations et 3 questions écrites sur ta présence d'entraîneur : être vraiment là pendant la séance, sentir le groupe ou l'athlète, savoir faire une pause et prendre du recul.",
      duration:"8 à 10 min",kind:'acc',instructions:CSPI,
      ctx:"Présence attentionnelle d'un entraîneur sportif (inspirée des approches de pleine conscience appliquées aux entraîneurs) : être présent pendant la séance, lire le groupe ou l'athlète, s'apercevoir de l'effet de son propre état, faire des pauses et garder du recul en compétition. Affirmations notées de 1 à 5, 10 = présence favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; aucun diagnostic.",
      sys:CSP+" Examine ce qui sort le coach de l'instant (téléphone, soucis, anticipation), sa lecture du groupe et l'effet de son propre état sur les athlètes ; propose des pratiques courtes de recentrage avant et pendant les séances.",
      dims:[["att","Présence pendant la séance","Présence"],["lec","Lecture du groupe et de l'athlète","Lecture"],["pau","Pause et recul","Recul"]],
      Q:[
        ["pr1","att","Pendant mes séances, je suis vraiment là, pas en train de penser à autre chose.",0],
        ["pr2","att","Mon téléphone ou mes soucis personnels me détournent de ce qui se passe sur le terrain.",1],
        ["pr3","att","Je remarque les détails (regards, postures, ambiance) pendant les exercices.",0],
        ["pr4","att","Je reviens à l'instant quand je m'aperçois que mon esprit est parti.",0],
        ["pr5","att","Je prends le temps d'observer avant d'intervenir.",0],
        ["pr6","lec","Je sens l'ambiance du groupe ou l'état de l'athlète en arrivant.",0],
        ["pr7","lec","Je repère un athlète en difficulté avant qu'il ne me le dise.",0],
        ["pr8","lec","J'adapte mon énergie à l'état du groupe ou de l'athlète du jour.",0],
        ["pr9","lec","Je perçois quand mon propre état influence mes athlètes.",0],
        ["pr10","lec","Dans une tension, je distingue ce qui m'appartient de ce qui appartient à l'athlète.",0],
        ["pr11","pau","Je m'accorde de courts moments de recul pendant la séance.",0],
        ["pr12","pau","Je me laisse quelques instants avant de répondre à une provocation ou à une critique.",0],
        ["pr13","pau","Je prends un moment de recentrage avant d'entrer sur le terrain ou dans le vestiaire.",0],
        ["pr14","pau","Je laisse de côté ma journée avant de commencer à entraîner.",0],
        ["pr15","pau","En match ou en compétition, je garde une vue d'ensemble.",0]
      ],
      words:[
        ["pw1","Ce qui me fait quitter l'instant","Ce qui me fait quitter l'instant pendant une séance ou un match."],
        ["pw2","Ma façon de me recentrer","Ma façon de me recentrer quand je m'en aperçois."],
        ["pw3","Un moment où ma présence a changé quelque chose","Un moment où ma présence a changé quelque chose pour un athlète ou pour le groupe."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.att!=null&&g.att<5)o.push({tone:'warn',text:"Présence entamée pendant les séances (téléphone, soucis, anticipation) : commencer par une arrivée en trois respirations et un créneau sans téléphone."});
        if(g.pau!=null&&g.pau<5)o.push({tone:'info',text:"Peu de pauses et de recul : prévoir un point d'arrêt de trente secondes entre deux exercices et un sas avant d'entrer sur le terrain."});
        if(g.lec!=null&&g.lec>=7&&g.pau!=null&&g.pau<5)o.push({tone:'info',text:"Bonne lecture du groupe mais peu de recul pour soi : le coach capte tout et peut s'user. Protéger des temps de pause."});
        return o}
    });

    /* ---------- S5. Charge et récupération du coach sportif ---------- */
    coachTest({id:'chargesport',title:"Charge et récupération du coach sportif",subtitle:"Charge et rythme, pression extérieure, soutien et solitude, récupération et plaisir",
      description:"24 affirmations et 4 questions écrites pour repérer ce qui pèse et ce qui recharge dans ton métier d'entraîneur : charge, pression des résultats et de l'entourage, soutien, récupération, plaisir.",
      duration:"10 à 15 min",kind:'fre',instructions:CSPF,
      note:"10 = bien. Repères de l'appli pour la discussion, pas un outil validé ni un diagnostic d'épuisement : en cas de signes durables, orienter vers un médecin. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Charge et récupération d'un entraîneur sportif : charge et rythme (week-ends, cumul de rôles), pression extérieure (résultats, dirigeants, parents, peur de perdre sa place), soutien et solitude, récupération et plaisir à entraîner. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = bien ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; aucun diagnostic.",
      sys:CSP+" Signale en premier tout signe d'épuisement marqué, de détresse ou d'envie d'arrêter qui s'installe, et recommande d'en parler au praticien et, si les signes durent, de consulter un médecin. Distingue la charge de travail, la pression extérieure et le manque de soutien. Aucun diagnostic.",
      dims:[["cha","Charge et rythme","Charge"],["pre","Pression extérieure","Pression"],["sou","Soutien et solitude","Soutien"],["rec","Récupération et plaisir","Récupération"]],
      Q:[
        ["ch1","cha","Mes soirées et mes week-ends sont pris par le sport.",1],
        ["ch2","cha","Je cumule plusieurs rôles (entraîneur, organisateur, chauffeur, administratif…).",1],
        ["ch3","cha","J'ai du mal à décrocher du sport même quand je ne suis pas sur le terrain.",1],
        ["ch4","cha","Je prends de vrais jours de repos.",0],
        ["ch5","cha","Je me sens débordé par ce que j'ai à gérer.",1],
        ["ch6","pre","La pression du résultat pèse sur ma façon de travailler.",1],
        ["ch7","pre","Les attentes des dirigeants ou du club m'inquiètent.",1],
        ["ch8","pre","Les parents ou l'entourage des athlètes me mettent sous tension.",1],
        ["ch9","pre","Je me sens soutenu par mon club ou ma structure.",0],
        ["ch10","pre","J'ai peur de perdre ma place si les résultats ne viennent pas.",1],
        ["ch11","sou","J'ai quelqu'un à qui parler de mes doutes d'entraîneur.",0],
        ["ch12","sou","Je me sens seul dans mes décisions.",1],
        ["ch13","sou","J'échange avec d'autres entraîneurs.",0],
        ["ch14","sou","Je peux demander de l'aide à mon staff ou à mon club.",0],
        ["ch15","sou","J'ose montrer que je suis fatigué ou en difficulté.",0],
        ["ch16","rec","Je dors correctement, même les veilles de match.",0],
        ["ch17","rec","Je prends du temps pour moi, sans lien avec le sport.",0],
        ["ch18","rec","J'ai encore du plaisir à entraîner.",0],
        ["ch19","rec","Mon rôle d'entraîneur a du sens pour moi.",0],
        ["ch20","rec","Je pense à arrêter l'entraînement.",1],
        ["ch21","pre","Mon club ou ma structure change souvent ses attentes ou ses règles.",1],
        ["ch22","pre","Les décisions du club ou des dirigeants me sont mal expliquées.",1],
        ["ch23","pre","Je manque de moyens (temps, lieux, matériel, staff) pour faire correctement mon travail.",1],
        ["ch24","pre","Les tensions au sein de mon staff ou de mon club m'usent.",1]
      ],
      words:[
        ["cw1","Ce qui me pèse le plus","Ce qui me pèse le plus dans mon rôle d'entraîneur en ce moment."],
        ["cw2","Ce qui me recharge","Ce qui me recharge le plus."],
        ["cw3","Ce que je pourrais déléguer ou lâcher","Ce que je pourrais déléguer, reporter ou lâcher dans les prochaines semaines."],
        ["cw4","Mon besoin de soutien","Le soutien dont j'aurais besoin, et de qui."]
      ],
      alerts:function(its,sections){var o=[],c=null,r=null;
        (sections||[]).forEach(function(x){if(x.id==='cha')c=x.mean;if(x.id==='rec')r=x.mean});
        if(c!=null&&c<3)o.push({text:"Charge très lourde (moyenne "+(Math.round(c*10)/10).toString().replace('.',',')+"/10) : en parler avec le coach ; si la fatigue dure, l'orienter vers un médecin. Cette alerte n'est pas dans le compte rendu."});
        if(r!=null&&r<3)o.push({text:"Récupération et plaisir très bas (moyenne "+(Math.round(r*10)/10).toString().replace('.',',')+"/10) : explorer le sommeil, le sens du rôle et le soutien ; orienter vers un médecin si les signes durent. Cette alerte n'est pas dans le compte rendu."});
        var d=raw(its,'ch20');if(d!=null&&d>=4)o.push({text:"Le coach pense souvent à arrêter l'entraînement : explorer le sens du rôle, la charge et la pression. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.pre!=null&&g.pre<5&&g.sou!=null&&g.sou<5)o.push({tone:'warn',text:"Forte pression extérieure et peu de soutien : risque d'usure. Pistes : un pair de confiance, clarifier les attentes avec le club, déléguer."});
        if(g.cha!=null&&g.cha<4)o.push({tone:'warn',text:"Charge et rythme lourds : l'usure peut venir du volume (cumul de rôles, week-ends) plus que de la relation aux athlètes. Piste : un jour sans sport, déléguer une tâche."});
        if(g.rec!=null&&g.rec>=7&&g.cha!=null&&g.cha<4)o.push({tone:'info',text:"Plaisir et sens préservés malgré une charge lourde : le coach tient par la passion. Le protéger avant que l'usure n'atteigne le plaisir."});
        return o}
    });

    /* ---------- S5b. Cadre et limites du coach sportif (demandé par Darius le 2026-10-27 : manque repéré, entraîneurs souvent auprès de mineurs) ----------
       Formulation propre à l'appli, niveau « À tester », à relire par Darius. Ni contrôle déontologique ni avis juridique ; alertes praticien seulement. */
    coachTest({id:'cadresport',title:"Cadre et limites du coach sportif",subtitle:"Cadre posé, protection des mineurs, limites de rôle, frontières, parents et club",
      description:"25 affirmations et 4 questions écrites sur ton cadre d'entraîneur : cadre et confidentialité, protection des athlètes (surtout mineurs), limites de ton rôle et orientation, frontières relationnelles, relations avec les parents, le club et les dirigeants.",
      duration:"10 à 15 min",kind:'acc',instructions:CSPI,
      note:"10 = cadre solide. Repères de l'appli pour la discussion, pas un contrôle déontologique ni un avis juridique. Les affirmations formulées négativement sont déjà inversées. En cas de danger pour un mineur : 119 et le responsable du club ou de la fédération.",
      ctx:"Cadre professionnel d'un entraîneur sportif : cadre posé et confidentialité, protection des athlètes (notamment mineurs : signes de danger, alerte, situations à éviter), limites du rôle et orientation vers un médecin ou un professionnel, frontières relationnelles, relations avec les parents, le club et les dirigeants. Affirmations notées de 1 à 5, 10 = cadre solide ; plus des questions écrites. Questionnaire propre à l'appli, pas un contrôle déontologique ni un avis juridique.",
      sys:CSP+" Signale en premier tout point qui touche à la sécurité d'un athlète, surtout mineur (danger, violence, mal-être grave, comportement inquiétant d'un adulte) : rappelle qu'en cas de danger l'entraîneur alerte sans attendre (119, responsable du club ou de la fédération) et que le praticien en parle avec lui. Ne donne aucun avis juridique : indique ce qui est à clarifier avec le club, la fédération ou un juriste. Propose des questions de séance et des mises en situation.",
      dims:[["con","Cadre et confidentialité","Cadre"],["sec","Protection des athlètes","Protection"],["lim","Limites du rôle et orientation","Limites"],["fro","Frontières relationnelles","Frontières"],["tie","Parents, club et dirigeants","Tiers"]],
      Q:[
        ["sk1","con","Je pose un cadre clair (objectifs, règles, sanctions) avec les athlètes et leurs parents dès le début de la saison.",0],
        ["sk2","con","Je sais ce que je peux dire à un parent, à un dirigeant ou à un autre entraîneur de ce qu'un athlète m'a confié.",0],
        ["sk3","con","Je préviens l'athlète (et ses parents s'il est mineur) quand je dois transmettre une information le concernant.",0],
        ["sk4","con","Je diffuse parfois des photos, vidéos ou résultats d'athlètes sans m'assurer de l'accord de leurs parents.",1],
        ["sk5","con","Mes échanges avec les athlètes (messageries, réseaux) restent dans un cadre clair, pas seulement en privé.",0],
        ["sk6","sec","Je sais quoi faire si un athlète me confie des violences, des menaces ou un mal-être grave.",0],
        ["sk7","sec","Je connais les personnes à alerter en cas de danger pour un mineur (responsable du club, fédération, 119).",0],
        ["sk8","sec","J'évite d'être seul avec un mineur à l'abri des regards (déplacements, vestiaires, bureau).",0],
        ["sk9","sec","Il m'est arrivé de laisser passer un comportement inquiétant (d'un adulte ou d'un athlète envers un autre).",1],
        ["sk10","sec","Je remarque les changements de comportement d'un athlète (repli, peur, blessures répétées, fatigue inhabituelle).",0],
        ["sk11","lim","Je repère les signes qui relèvent du médical ou du psychologique (douleur persistante, troubles alimentaires, détresse).",0],
        ["sk12","lim","J'oriente sans attendre vers un médecin ou un professionnel quand une situation dépasse mon rôle.",0],
        ["sk13","lim","Je donne des conseils de santé, de nutrition ou de poids qui ne relèvent pas de mon rôle.",1],
        ["sk14","lim","Il m'arrive de faire jouer ou s'entraîner un athlète blessé ou très fatigué à cause du résultat.",1],
        ["sk15","lim","Je connais des professionnels vers qui orienter (médecin du sport, kinésithérapeute, psychologue).",0],
        ["sk16","fro","Je garde une distance professionnelle avec mes athlètes, même les plus proches de moi.",0],
        ["sk17","fro","J'ai des favoris, et cela se voit.",1],
        ["sk18","fro","Il m'arrive de plaisanter ou de parler d'une façon qui peut mettre un athlète mal à l'aise (corps, physique, vie privée).",1],
        ["sk19","fro","J'évite les contacts physiques ou les remarques qui pourraient être mal interprétés.",0],
        ["sk20","fro","Je sais refuser un cadeau ou une demande qui sort de mon rôle.",0],
        ["sk21","tie","Je sais qui est mon interlocuteur quand plusieurs personnes sont impliquées (athlète, parents, club).",0],
        ["sk22","tie","Je sais dire non à un parent ou à un dirigeant qui veut orienter mes choix au détriment de l'athlète.",0],
        ["sk23","tie","Je cède à la pression du résultat même quand ce n'est pas bon pour un athlète.",1],
        ["sk24","tie","Je sais à qui parler dans mon club ou ma fédération en cas de difficulté sur un sujet sensible.",0],
        ["sk25","tie","Je reste respectueux avec les parents, y compris quand ils me contestent.",0]
      ],
      words:[
        ["sw1","Une situation où j'ai hésité sur mon cadre","Une situation récente où tu as hésité sur ce que tu pouvais ou devais faire."],
        ["sw2","Si un athlète me confiait un danger","Ce que tu ferais, concrètement et dans l'ordre, si un athlète te confiait un danger."],
        ["sw3","Ce que je clarifierais avec mon club ou les parents","Ce que tu aimerais clarifier avec ton club ou avec les parents."],
        ["sw4","Mon besoin de soutien","Le soutien dont tu aurais besoin sur ces sujets, et de qui."]
      ],
      alerts:function(its,sections){var o=[],sc=null;
        (sections||[]).forEach(function(x){if(x.id==='sec')sc=x.mean});
        var a=raw(its,'sk6'),b=raw(its,'sk7'),l=raw(its,'sk9');
        if(l!=null&&l>=4)o.push({text:"Le coach dit avoir laissé passer un comportement inquiétant : en parler en premier, sans jugement ; si un mineur est ou a été concerné, l'amener à alerter (responsable du club ou de la fédération, 119). Cette alerte n'est pas dans le compte rendu."});
        if((a!=null&&a<=2)||(b!=null&&b<=2))o.push({text:"Le coach ne sait pas quoi faire ni qui alerter si un athlète lui confie un danger : le lui dire clairement (119, responsable du club ou de la fédération) et l'orienter vers le référent de sa structure ou une formation. Cette alerte n'est pas dans le compte rendu."});
        if(sc!=null&&sc<5)o.push({text:"Protection des athlètes basse (moyenne "+(Math.round(sc*10)/10).toString().replace('.',',')+"/10) : y revenir en séance ; si une situation actuelle est en jeu, aider le coach à alerter. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.fro!=null&&g.fro<5)o.push({tone:'warn',text:"Frontières relationnelles fragiles : favoris, remarques ou contacts pouvant gêner. Piste : fixer deux ou trois règles personnelles simples et en parler à un pair ou au responsable du club."});
        if(g.tie!=null&&g.tie<5&&g.lim!=null&&g.lim<5)o.push({tone:'warn',text:"Pression des tiers et limites du rôle floues : le coach peut décider seul ce qui relève d'un médecin ou du club. Piste : clarifier qui décide de quoi (blessure, sélection, orientation)."});
        if(g.con!=null&&g.con<5)o.push({tone:'info',text:"Cadre et confidentialité à poser : un cadre expliqué en début de saison aux athlètes et à leurs parents évite beaucoup de malentendus."});
        return o}
    });

    /* ---------- S5c. Questionnaire de début de parcours du coach sportif (sans note) ---------- */
    coachTest({id:'debutsport',title:"Questionnaire de début de parcours",subtitle:"Mon contexte, mon parcours d'entraîneur, mes attentes",
      description:"14 questions écrites pour faire connaissance avant de commencer : ton contexte (sport, niveau, âge des athlètes, équipe ou individuel), ton parcours d'entraîneur, ce qui t'amène, tes attentes et ton cadre. Pas de note.",
      duration:"15 à 20 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Ce questionnaire sert à te connaître avant de commencer. Il n'y a pas de bonne ou de mauvaise réponse. Ne mets aucun nom d'athlète : décris-le par un repère. Tu peux laisser une case vide.",
      wordsTitle:"Faisons connaissance",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Formulation propre à l'appli, à relire par Darius.",
      ctx:"Questionnaire de début de parcours d'un entraîneur sportif : sport, niveau et âge des athlètes, équipe ou sport individuel, staff, parcours d'entraîneur, ce qui l'amène, forces, difficultés, situation préoccupante, attentes, ce qu'il ne veut pas, rythme, soutiens, souhait de changement. Réponses écrites, sans note.",
      sys:CSP+" Tu reçois uniquement des textes. Propose un portrait de l'entraîneur (contexte, parcours, façon de travailler), ses motivations et ses attentes, les points de vigilance repérés (charge, isolement, pression du club ou des parents, cadre flou, mineurs) et un projet de parcours (objectifs, rythme, étapes). Signale en premier tout danger évoqué pour un athlète ou pour le coach.",
      words:[
        ["dd1","Mon contexte","Mon sport, mon niveau, l'âge de mes athlètes, la taille du groupe, équipe ou individuel, et mon club ou ma structure."],
        ["dd2","Mon rôle","Mon rôle (entraîneur principal, adjoint, préparateur, bénévole ou salarié) et mon staff."],
        ["dd3","Mon parcours","Mon parcours de sportif et d'entraîneur : depuis quand j'entraîne, ce qui m'y a mené."],
        ["dd4","Mes formations","Mes formations et diplômes d'entraîneur."],
        ["dd5","Ce qui m'amène","Ce qui m'amène à ce parcours maintenant."],
        ["dd6","Ce que je fais bien","Ce que je fais bien dans mon métier d'entraîneur et dont je suis fier."],
        ["dd7","Ce qui me met en difficulté","Ce qui me met le plus en difficulté (émotions, groupe, parents, dirigeants, charge…)."],
        ["dd8","Une situation qui me préoccupe","Une situation actuelle qui me préoccupe (sans nom d'athlète)."],
        ["dd9","Mes relations avec le club et les parents","Comment se passent mes relations avec mon club, les dirigeants et les parents."],
        ["dd10","Ce que j'attends","Ce que j'attends de cet accompagnement."],
        ["dd11","Ce que je ne veux pas","Ce que je ne veux pas dans cet accompagnement."],
        ["dd12","Mon rythme","Ma disponibilité et mon calendrier sportif (compétitions, coupures) qui comptent pour le rythme."],
        ["dd13","Mes soutiens","Qui me soutient dans mon métier d'entraîneur (staff, pairs, entourage) ?"],
        ["dd14","Dans six mois","Ce que je voudrais avoir changé dans six mois."]
      ]
    });

    /* ---------- S5d. Débrief après un match ou une séance (sans note) ---------- */
    coachTest({id:'debriefsport',title:"Débrief après un match ou une séance",subtitle:"Ce qui a marché, ce qui a coincé, ce que je retiens",
      description:"8 questions écrites pour débriefer un match, une compétition ou une séance : ce qui a fonctionné, ce qui a coincé, ce que tu as ressenti et dit au groupe, ce que tu referais ou ferais autrement. Pas de note.",
      duration:"10 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Débriefe un match, une compétition ou une séance que tu as dirigé. Ne mets aucun nom d'athlète : décris-le par un repère. Tu peux laisser une case vide.",
      wordsTitle:"Mon débrief",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Formulation propre à l'appli, à relire par Darius.",
      ctx:"Débrief réflexif par un entraîneur sportif d'un match, d'une compétition ou d'une séance : contexte et déroulé, ce qui a fonctionné, ce qui a coincé, ce qu'il a ressenti, ce qu'il a dit et fait auprès du groupe, ce qu'il referait ou ferait autrement, ce qu'il apprend sur lui, ce qu'il fait avant la prochaine échéance. Réponses écrites, sans note.",
      sys:CSP+" Tu reçois uniquement des textes. Repère ce que le coach attribue aux athlètes, à l'arbitrage ou aux circonstances et ce qu'il s'attribue, l'écart entre ce qui a coincé et ce qu'il dit qu'il ferait autrement, le lien entre son état émotionnel et ce qu'il a dit ou fait ; propose des questions de séance et une micro-expérience à tester à la prochaine échéance. Signale en premier tout mot ou geste humiliant évoqué, toute violence ou toute inquiétude pour un athlète.",
      words:[
        ["ds1","Le match ou la séance en quelques lignes","Le match, la compétition ou la séance en quelques lignes (sans nom) : le contexte, l'enjeu, le déroulé."],
        ["ds2","Ce qui a bien fonctionné","Ce qui a bien fonctionné, dans le groupe et dans ma façon de diriger."],
        ["ds3","Ce qui a coincé","Ce qui a coincé ou ce qui m'a gêné."],
        ["ds4","Mon état avant et pendant","Mon état avant et pendant (stress, colère, calme, fatigue) et à quel moment il a changé."],
        ["ds5","Ce que j'ai dit et fait","Ce que j'ai dit et fait auprès des athlètes pendant et juste après, y compris un mot ou un geste que je regrette."],
        ["ds6","Ce que je referais","Ce que j'ai fait et que je referais."],
        ["ds7","Ce que je ferais autrement","Ce que je ferais autrement."],
        ["ds8","Avant la prochaine échéance","Ce que je fais avant la prochaine échéance et ce que j'apprends sur moi."]
      ]
    });

    /* ---------- S5e. Bilan de fin de parcours du coach sportif (sans note) ---------- */
    coachTest({id:'bilansport',title:"Bilan de fin de parcours",subtitle:"Ce qui a changé, ce qui a servi, la suite",
      description:"10 questions écrites pour clore le parcours : tes objectifs de départ, ce qui a changé dans ta façon d'entraîner, ce qui t'a servi, ce qui reste à travailler et tes prochaines étapes. Pas de note.",
      duration:"15 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Fais le point sur ce parcours. Il n'y a pas de bonne ou de mauvaise réponse : sois franc, cela sert à ajuster la suite. Ne mets aucun nom d'athlète.",
      wordsTitle:"Mon bilan",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. À rapprocher du « Questionnaire de début de parcours » et de « Mes engagements ». Formulation propre à l'appli, à relire par Darius.",
      ctx:"Bilan de fin de parcours d'un entraîneur sportif : objectifs de départ, changements dans sa façon d'entraîner et de réagir, ce que les athlètes ou le staff ont remarqué, ce qui a le plus et le moins servi, ce qui est mis en pratique, ce qui reste difficile, ce qu'il garde, ce dont il a encore besoin et ses prochaines étapes. Réponses écrites, sans note.",
      sys:CSP+" Tu reçois uniquement des textes. Compare les objectifs de départ et les changements décrits (accomplis, partiels, non traités), repère ce qui a servi et ce qui a manqué, distingue ce que le coach constate de ce que d'autres ont remarqué, et propose les suites possibles (poursuivre, espacer, travailler un nouveau sujet). Signale en premier tout signe d'usure ou de détresse.",
      words:[
        ["bs1","Mes objectifs du début","Mes objectifs au début de ce parcours."],
        ["bs2","Ce qui a changé dans ma façon d'entraîner","Ce qui a changé dans ma façon d'entraîner et de diriger."],
        ["bs3","Ce qui a changé dans mes réactions","Ce qui a changé dans mes réactions sous pression (émotions, mots, gestes)."],
        ["bs4","Ce que les autres ont remarqué","Ce que mes athlètes, mon staff ou mon club ont remarqué (sans nom)."],
        ["bs5","Ce qui m'a le plus servi","Ce qui m'a le plus servi dans ce parcours."],
        ["bs6","Ce qui m'a le moins servi","Ce qui m'a le moins servi ou ce qui a manqué."],
        ["bs7","Ce que je mets en pratique","Ce que je mets déjà en pratique sur le terrain."],
        ["bs8","Ce qui reste difficile","Ce qui reste difficile pour moi."],
        ["bs9","Ce que je garde","Ce que je garde de ce parcours."],
        ["bs10","La suite","Ce dont j'ai encore besoin et mon prochain cap, avec comment je saurai que j'y suis."]
      ]
    });

    /* ---------- S5g. Mon efficacité d'entraîneur (concept : efficacité du coach, quatre domaines ; items propres à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'efficacitesport',title:"Mon efficacité d'entraîneur",subtitle:"Technique, stratégie de jeu, motivation, construction du caractère",
      description:"20 affirmations et 4 questions écrites sur la confiance que tu as dans ta capacité à entraîner : technique, stratégie de jeu, motivation des athlètes, construction du caractère et des valeurs.",
      duration:"10 min",kind:'acc',instructions:"Pense à ta pratique d'entraîneur ces dernières semaines. Indique ton degré d'accord avec chaque affirmation, de 1 (pas du tout d'accord) à 5 (tout à fait d'accord) : je me sens capable de…",
      note:"10 = grande confiance dans cette capacité. C'est la confiance du coach en lui, pas une mesure de sa compétence réelle : à confronter au regard des athlètes et du staff. Repères de l'appli pour la discussion, pas un outil validé.",
      ctx:"Confiance d'un entraîneur sportif dans sa capacité à entraîner, selon quatre domaines décrits dans la littérature (efficacité du coach) : technique (observer, corriger, adapter, expliquer), stratégie de jeu (préparer, lire l'adversaire, adapter, décider), motivation (donner envie, relancer, soutenir, garder le groupe uni) et construction du caractère (valeurs, règles de vie, exemplarité, accepter la défaite). Affirmations notées de 1 à 5, 10 = grande confiance ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé.",
      sys:CSP+" Compare les quatre domaines : une grande confiance dans la technique avec une faible confiance dans la motivation ou le caractère, ou l'inverse, est une piste de séance. Une confiance très haute partout peut cacher un angle mort, une confiance très basse partout peut signaler un doute plus large ou de l'usure : signale-le avec prudence. Rappelle qu'il s'agit de la confiance déclarée, à confronter au regard des athlètes. Aucun jugement sur la compétence réelle du coach.",
      dims:[["tec","Technique","Technique"],["str","Stratégie de jeu","Stratégie"],["mot","Motivation","Motivation"],["car","Construction du caractère","Caractère"]],
      Q:[
        ["ef1","tec","Je me sens capable de repérer ce qui limite la progression technique d'un athlète.",0],
        ["ef2","tec","Je me sens capable de corriger un geste ou une action sans que l'athlète le prenne comme une critique.",0],
        ["ef3","tec","Je me sens capable d'adapter un exercice au niveau de chaque athlète.",0],
        ["ef4","tec","Je me sens capable d'expliquer clairement une consigne ou un geste.",0],
        ["ef5","tec","Je me sens capable d'évaluer honnêtement le niveau de mes athlètes.",0],
        ["ef6","str","Je me sens capable de préparer un plan de jeu adapté à l'échéance.",0],
        ["ef7","str","Je me sens capable de lire ce que fait l'adversaire.",0],
        ["ef8","str","Je me sens capable de changer mon plan en cours de match ou de compétition.",0],
        ["ef9","str","Je me sens capable de décider vite quand la situation est tendue.",0],
        ["ef10","str","Je me sens capable de faire comprendre mon plan de jeu à tout le groupe.",0],
        ["ef11","mot","Je me sens capable de donner envie à mes athlètes de s'entraîner.",0],
        ["ef12","mot","Je me sens capable de relancer un athlète ou le groupe après un échec.",0],
        ["ef13","mot","Je me sens capable de soutenir un athlète qui doute.",0],
        ["ef14","mot","Je me sens capable de garder le groupe uni dans la difficulté.",0],
        ["ef15","mot","Je me sens capable de maintenir l'engagement de mes athlètes sur toute la saison.",0],
        ["ef16","car","Je me sens capable de transmettre des valeurs de respect et d'esprit sportif.",0],
        ["ef17","car","Je me sens capable d'aider un athlète à grandir au-delà du sport.",0],
        ["ef18","car","Je me sens capable de faire respecter les règles de vie du groupe.",0],
        ["ef19","car","Je me sens capable d'être un modèle par mon comportement.",0],
        ["ef20","car","Je me sens capable d'aider un athlète à accepter une défaite sans amertume.",0]
      ],
      words:[
        ["ew1","Là où je me sens le plus solide","Là où je me sens le plus solide comme entraîneur, avec un exemple récent."],
        ["ew2","Là où je me sens le moins sûr","Là où je me sens le moins sûr, avec un exemple récent."],
        ["ew3","Ce que mes athlètes diraient de moi","Ce que mes athlètes diraient de moi, à mon avis, et ce qui pourrait m'étonner."],
        ["ew4","Une compétence que je voudrais développer","Une compétence que je voudrais développer cette saison et comment."]
      ],
      readings:function(items,sections){var g=G(sections),o=[],v=[];
        ['tec','str','mot','car'].forEach(function(k){if(g[k]!=null)v.push(g[k])});
        if(v.length===4){var mx=Math.max.apply(null,v),mn=Math.min.apply(null,v);
          if(mx-mn>=3)o.push({tone:'info',text:"Écart marqué entre les domaines (plus de 3 points) : explorer ce qui fait la différence entre le domaine où le coach se sent le plus solide et celui où il l'est le moins."});
          if(mn>=8)o.push({tone:'info',text:"Confiance très haute partout : vérifier auprès des athlètes ou du staff, car les entraîneurs se jugent en général plus efficaces que ne les jugent leurs athlètes."});
          if(mx<4)o.push({tone:'warn',text:"Confiance basse dans tous les domaines : explorer le doute, l'usure et le soutien dont dispose le coach (voir « Charge et récupération »)."})}
        return o}
    });

    /* ---------- S5i. Mon point de départ (repérage de départ du parcours autonome : une affirmation par thème, sert à ordonner les étapes ; formulation propre à l'appli, « À tester », à relire) ---------- */
    coachTest({id:'departsport',title:"Mon point de départ",subtitle:"Dix affirmations pour choisir par où commencer",
      description:"10 affirmations, une par thème du parcours, pour repérer tes trois priorités et ordonner tes prochaines étapes. 3 minutes.",
      duration:"3 min",kind:'acc',instructions:CSPI,
      note:"Repérage rapide, pas un bilan : une seule affirmation par thème. Il sert à ordonner les étapes du parcours, pas à te juger. 10 = point d'appui. Formulation propre à l'appli.",
      ctx:"Repérage de départ d'un entraîneur sportif : une affirmation par thème du parcours (émotions, savoir-être, autonomie des athlètes, présence, efficacité, groupe, charge, cadre, parents, relation avec les athlètes). Notes de 1 à 5, 10 = point d'appui. Sert seulement à ordonner les étapes du parcours.",
      sys:CSP+" Une seule affirmation par thème : ne tire aucune conclusion ferme, propose seulement des pistes sur l'ordre des étapes.",
      dims:[["emotionssport","Mes émotions","Émotions"],["savoiretresport","Mon savoir-être","Savoir-être"],["autonomiesport","Autonomie et structure","Autonomie"],["presencesport","Ma présence","Présence"],["efficacitesport","Mon efficacité","Efficacité"],["groupesport","Mon groupe","Groupe"],["chargesport","Charge et récupération","Charge"],["cadresport","Cadre et limites","Cadre"],["parentssport","Relations avec les parents","Parents"],["relationsport","Relation avec mes athlètes","Relation"]],
      Q:[
        ["dp1","emotionssport","Je garde mon calme quand une séance ou un match tourne mal.",0],
        ["dp2","savoiretresport","Je suis cohérent entre ce que je demande à mes athlètes et ce que je fais.",0],
        ["dp3","autonomiesport","Je laisse mes athlètes faire des choix et prendre des initiatives.",0],
        ["dp4","presencesport","Pendant les séances, je suis vraiment présent à mes athlètes.",0],
        ["dp5","efficacitesport","Je me sens capable de faire progresser mes athlètes.",0],
        ["dp6","groupesport","Le climat du groupe est bon et chacun connaît son rôle.",0],
        ["dp7","chargesport","Je récupère bien et mon rôle d'entraîneur reste un plaisir.",0],
        ["dp8","cadresport","Mon cadre est clair et protège mes athlètes, surtout les mineurs.",0],
        ["dp9","parentssport","Mes relations avec les parents sont sereines.",0],
        ["dp10","relationsport","Mes athlètes osent me dire ce qu'ils pensent.",0]
      ],
      words:[["dpw1","Ce qui m'amène","Ce que je voudrais changer ou améliorer en priorité dans ma façon d'entraîner."]]
    });

    /* ---------- S5i. Débrief express (demandé par Darius le 2026-10-27 ; version courte et notée de « Débrief après un match ou une séance », réutilisable à chaque match ; formulation propre à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'expresssport',title:"Débrief express",subtitle:"Six affirmations après un match ou une séance, 2 minutes",
      description:"Six affirmations à remplir juste après un match ou une séance, en 2 minutes. Refais-le à chaque fois : tu vois ta tendance sur la durée.",
      duration:"2 min",kind:'acc',instructions:"Pense à ce match ou à cette séance, à chaud. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"Repère rapide à refaire souvent. Une seule passation ne dit presque rien : regarde la tendance sur plusieurs débriefs. 10 = point d'appui. Formulation propre à l'appli.",
      ctx:"Débrief express d'un entraîneur sportif après un match ou une séance : six affirmations notées de 1 à 5 (moi, mes athlètes, la séance), une phrase libre. À lire sur plusieurs passations, jamais sur une seule.",
      sys:CSP+" Une passation isolée ne permet aucune conclusion : propose seulement des pistes sur ce que le coach pourrait observer au prochain match.",
      dims:[["moi","Moi pendant le match","Moi"],["ath","Mes athlètes","Athlètes"],["sea","La séance ou le match","Séance"]],
      Q:[
        ["ex1","moi","J'ai gardé mon calme dans les moments tendus.",0],
        ["ex2","moi","Mes mots et mon ton étaient ceux que je voulais.",0],
        ["ex3","ath","Mes athlètes ont pu s'exprimer et prendre des initiatives.",0],
        ["ex4","ath","J'ai su rester juste avec chacun, y compris ceux qui ont moins bien joué.",0],
        ["ex5","sea","Mes consignes étaient claires et utiles.",0],
        ["ex6","sea","Je repars avec une idée précise de ce que je vais ajuster.",0]
      ],
      words:[["exw1","Une chose à garder","Une chose à garder pour la prochaine fois, en une phrase."]]
    });

    /* ---------- S5j. Pouls du groupe (demandé par Darius le 2026-10-27 ; rempli par les athlètes via un lien de groupe ou un lien individuel ; formulation propre à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'poulsgroupe',open:true,title:"Pouls du groupe",subtitle:"Six affirmations, une minute, avant une séance ou un match",
      alerts:function(its){var i=its.filter(function(x){return x.id==='ps6'})[0];return i&&typeof i.raw==='number'&&i.raw>=4?[{text:"Douleur ou gêne physique signalée (question "+i.code+", réponse "+i.raw+"/5) : à voir avec un kiné ou un médecin. Pas de conseil sur le geste ni sur la douleur."}]:[]},
      description:"Six affirmations pour dire comment tu te sens aujourd'hui. Une minute, aucune bonne ni mauvaise réponse.",
      duration:"1 min",kind:'acc',instructions:"Pense à aujourd'hui. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"Repère du moment, à refaire souvent. 10 = favorable ; les affirmations sur la pression et la douleur sont déjà inversées. Une seule passation dit peu : regarde l'évolution.",
      ctx:"Pouls du moment d'un ou plusieurs athlètes : énergie, pression ressentie, confiance, sommeil, envie, corps (douleur ou gêne physique, inversée). Notes de 1 à 5. Une douleur se signale à un kiné ou un médecin : aucun conseil sur la douleur.",
      sys:"Un repère du moment, jamais un diagnostic. Propose seulement des pistes simples pour l'entraîneur.",
      dims:[["energie","Énergie","Énergie"],["pression","Pression ressentie","Pression"],["confiance","Confiance","Confiance"],["sommeil","Sommeil","Sommeil"],["envie","Envie","Envie"],["corps","Corps","Corps"]],
      Q:[
        ["ps1","energie","J'ai de l'énergie aujourd'hui.",0],
        ["ps2","pression","Je me sens sous pression en ce moment.",1],
        ["ps3","confiance","Je me sens confiant pour la prochaine séance ou le prochain match.",0],
        ["ps4","sommeil","J'ai bien dormi ces derniers jours.",0],
        ["ps5","envie","J'ai envie d'y aller.",0],
        ["ps6","corps","J'ai une douleur ou une gêne physique cette semaine.",1]
      ]
    });

    /* ---------- S5h. Mes relations avec les parents (demandé par Darius le 2026-10-27 ; recoupe en partie « tiers » de Cadre et limites, plus large ; formulation propre à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'parentssport',title:"Mes relations avec les parents",subtitle:"Cadre et communication, attentes et pression, bord du terrain, partenariat",
      description:"20 affirmations et 4 questions écrites sur ta façon de travailler avec les parents de tes athlètes : cadre et communication, attentes et pression, comportement au bord du terrain, partenariat.",
      duration:"10 min",kind:'fre',instructions:CSPF,
      note:"10 = relations favorables. C'est la perception du coach, pas celle des parents : repères de l'appli pour la discussion, pas un outil validé. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Relations d'un entraîneur sportif avec les parents de ses athlètes (surtout mineurs) : cadre et communication (rôle, canaux, informations sur compositions et temps de jeu), attentes et pression (contestation, temps de jeu, sentiment d'être jugé), comportement au bord du terrain (encouragements, consignes, critiques de l'arbitre, rappel du cadre), partenariat (ce que les parents peuvent apporter, respect, passer la main au club, ne pas répéter les confidences d'un athlète). Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; perception du coach.",
      sys:CSP+" Signale en premier toute menace, violence ou crainte pour la sécurité d'un athlète ou du coach liée au comportement d'un parent, et recommande d'en parler au responsable du club et, en cas de danger, aux services d'urgence. Distingue la pression ressentie, le manque de cadre et le manque de communication. Rappelle qu'il s'agit de la perception du coach, à confronter à celle des parents et des athlètes.",
      dims:[["cad","Cadre et communication","Cadre"],["att","Attentes et pression","Attentes"],["bor","Au bord du terrain","Bord du terrain"],["par","Partenariat","Partenariat"]],
      Q:[
        ["pp1","cad","Je présente en début de saison mon rôle, mes règles et ce que j'attends des parents.",0],
        ["pp2","cad","Les parents savent par quel canal et à quels moments me parler.",0],
        ["pp3","cad","Je communique clairement sur les compositions, le temps de jeu et les sélections.",0],
        ["pp4","cad","Les parents apprennent trop tard ou de façon confuse une information importante (blessure, absence, changement).",1],
        ["pp5","cad","Le groupe de messagerie des parents fonctionne sans règles claires.",1],
        ["pp6","att","Les attentes des parents sur le temps de jeu ou le niveau de leur enfant me mettent sous tension.",1],
        ["pp7","att","Je sais répondre à un parent qui conteste mes choix sans me justifier à l'excès.",0],
        ["pp8","att","Je me sens jugé par les parents.",1],
        ["pp9","att","Certains parents veulent orienter mes décisions sportives.",1],
        ["pp10","att","Je distingue ce que dit un parent de ce que vit réellement son enfant.",0],
        ["pp11","bor","Les parents encouragent leur enfant sans lui donner de consignes pendant les matchs.",0],
        ["pp12","bor","J'ai un moyen de rappeler le cadre aux parents (charte, réunion, mot en début de saison).",0],
        ["pp13","bor","Il m'est arrivé de craindre pour ma sécurité ou celle d'athlètes à cause du comportement d'un parent.",1],
        ["pp14","bor","Des athlètes me disent que la présence de leurs parents au bord du terrain leur met la pression.",1],
        ["pp15","bor","J'interviens quand un parent a un comportement déplacé (cris, insultes à l'arbitre ou aux adversaires).",0],
        ["pp16","par","Je sais ce que les parents peuvent apporter (logistique, soutien, écoute) et je le leur dis.",0],
        ["pp17","par","Je reste respectueux avec un parent difficile.",0],
        ["pp18","par","Je sais quand passer la main au responsable du club (conflit durable, agressivité).",0],
        ["pp19","par","Quand je rencontre un parent, je parle des progrès de son enfant autant que des résultats.",0],
        ["pp20","par","Je tiens les parents informés sans leur répéter ce qu'un athlète m'a confié.",0]
      ],
      words:[
        ["pw1","Une situation difficile avec un parent","Une situation récente difficile avec un parent (sans nom) : ce qui s'est passé et ce que j'ai fait."],
        ["pw2","Ce que je fais déjà bien avec les parents","Ce que je fais déjà bien avec les parents."],
        ["pw3","Ce que je voudrais clarifier","Ce que je voudrais clarifier avec les parents ou avec mon club."],
        ["pw4","Ce que j'aimerais que les parents sachent sur mon rôle","Ce que j'aimerais que les parents comprennent de mon rôle."]
      ],
      alerts:function(its,sections){var o=[],c=raw(its,'pp13');
        if(c!=null&&c>=4)o.push({text:"Le coach dit avoir craint pour sa sécurité ou celle d'athlètes à cause d'un parent : explorer ce qui s'est passé, l'amener à en parler au responsable du club et à protéger les athlètes concernés ; en cas de danger immédiat, services d'urgence. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.cad!=null&&g.cad<5&&g.att!=null&&g.att<5)o.push({tone:'warn',text:"Cadre flou et attentes qui pèsent : les tensions viennent souvent d'informations absentes ou tardives. Pistes : une réunion de début de saison, un canal de communication unique, des règles écrites pour le groupe de parents."});
        if(g.bor!=null&&g.bor<5)o.push({tone:'warn',text:"Bord du terrain tendu : les athlètes ressentent la pression de leurs parents. Pistes : une charte du bord du terrain lue à la réunion, un rappel calme et bref pendant la saison, un relais par le responsable du club."});
        if(g.par!=null&&g.par<5)o.push({tone:'info',text:"Peu de partenariat avec les parents : leur dire concrètement ce qu'ils peuvent apporter et parler des progrès autant que des résultats."});
        return o}
    });

    /* ---------- S5f. Mon groupe : climat, rôles, tensions, leadership (formulation propre à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'groupesport',title:"Mon groupe : climat, rôles et tensions",subtitle:"Climat, rôles et places, tensions et conflits, leadership, progrès ou rivalité",
      description:"25 affirmations et 4 questions écrites sur la façon dont tu fais vivre ton groupe (équipe ou groupe d'athlètes) : climat, rôles et places, tensions et conflits, leadership et discours collectif, climat de progrès ou de rivalité.",
      duration:"10 à 15 min",kind:'fre',instructions:CSPF,
      note:"10 = situation favorable. Repères de l'appli pour la discussion, pas un outil validé : la perception du coach, pas celle de ses athlètes. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Gestion du groupe par un entraîneur sportif : climat du groupe (soutien, mise à l'écart, accueil des nouveaux, parole libre), rôles et places (attentes claires, critères connus, athlètes qui jouent peu, équité d'attention), tensions et conflits (repérer tôt, intervenir sans prendre parti, réparer), leadership (athlètes repères, discours collectifs, règles non négociables), climat de progrès (effort et progrès, rivalité entre athlètes, erreur comme apprentissage ou comme faute, reconnaissance inégale, rôle important de chacun). Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; perception du coach.",
      sys:CSP+" Signale en premier toute mise à l'écart, moquerie répétée ou humiliation entre athlètes, surtout de mineurs, et recommande d'en parler au praticien et au responsable du club. Distingue ce qui relève du climat, des rôles, des conflits et du leadership. Reste prudent : c'est la perception du coach, à confronter à celle des athlètes.",
      dims:[["cli","Climat du groupe","Climat"],["rol","Rôles et places","Rôles"],["con","Tensions et conflits","Conflits"],["ldr","Leadership dans le groupe","Leadership"],["pro","Climat de progrès","Progrès"]],
      Q:[
        ["g1","cli","Dans mon groupe, les athlètes se soutiennent entre eux.",0],
        ["g2","cli","Certains athlètes sont régulièrement mis à l'écart ou moqués.",1],
        ["g3","cli","L'ambiance se dégrade vite quand les résultats ne viennent pas.",1],
        ["g4","cli","Les athlètes osent dire quand quelque chose ne va pas.",0],
        ["g5","cli","Les nouveaux sont accueillis facilement.",0],
        ["g6","rol","Chaque athlète sait ce que j'attends de lui.",0],
        ["g7","rol","Les critères de composition ou de sélection sont connus du groupe.",0],
        ["g8","rol","Les athlètes qui jouent peu gardent une place utile dans le groupe.",0],
        ["g9","rol","Je parle plus souvent à certains athlètes qu'à d'autres.",1],
        ["g10","rol","Il m'arrive de laisser un athlète deviner sa place.",1],
        ["g11","con","Je repère tôt les tensions entre athlètes.",0],
        ["g12","con","J'interviens trop tard quand un conflit s'installe.",1],
        ["g13","con","Je sais mener un échange avec deux athlètes en désaccord sans prendre parti.",0],
        ["g14","con","Je règle les conflits devant tout le groupe.",1],
        ["g15","con","Après un conflit, je vérifie que la relation est réparée.",0],
        ["g16","ldr","Je m'appuie sur des athlètes repères (capitaine, anciens) sans leur faire porter ma place.",0],
        ["g17","ldr","Mes athlètes repères me disent ce qu'ils voient dans le groupe.",0],
        ["g18","ldr","Mes discours collectifs (avant-match, mi-temps) sont courts et clairs.",0],
        ["g19","ldr","Je dis la même chose à tout le monde, même quand les situations sont différentes.",1],
        ["g20","ldr","Le groupe sait ce qui est non négociable et ce qui peut se discuter.",0],
        ["g21","pro","Dans mon groupe, l'effort et le progrès comptent autant que le résultat.",0],
        ["g22","pro","Les athlètes sont mis en concurrence directe les uns avec les autres.",1],
        ["g23","pro","Une erreur est un sujet d'apprentissage, pas une faute à punir.",0],
        ["g24","pro","Certains athlètes reçoivent beaucoup plus de reconnaissance que les autres.",1],
        ["g25","pro","Chaque athlète a le sentiment d'avoir un rôle important pour le groupe.",0]
      ],
      words:[
        ["gw1","Le climat de mon groupe en ce moment","Le climat de mon groupe en ce moment, en quelques mots."],
        ["gw2","Un athlète ou un duo qui m'inquiète","Un athlète ou un duo qui m'inquiète dans le groupe (sans nom : un repère)."],
        ["gw3","Ce qui fonctionne le mieux","Ce qui fonctionne le mieux dans mon groupe."],
        ["gw4","Ce que je voudrais changer","Ce que je voudrais changer dans la vie du groupe."]
      ],
      alerts:function(its,sections){var o=[],c=raw(its,'g2');
        if(c!=null&&c>=4)o.push({text:"Le coach décrit des athlètes régulièrement mis à l'écart ou moqués : explorer sans jugement ce qui se passe ; si des mineurs sont concernés, l'amener à en parler au responsable du club et à agir (119 en cas de danger). Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.con!=null&&g.con<5&&g.cli!=null&&g.cli<5)o.push({tone:'warn',text:"Tensions mal gérées et climat fragile : un conflit non réglé peut abîmer le groupe. Pistes : intervenir tôt, recevoir chacun séparément, fixer une règle commune."});
        if(g.rol!=null&&g.rol<5)o.push({tone:'info',text:"Rôles et critères flous : les athlètes devinent leur place. Piste : annoncer les critères avant de les appliquer et dire à chacun ce qu'on attend de lui."});
        if(g.pro!=null&&g.pro<5)o.push({tone:'warn',text:"Climat plutôt tourné vers la rivalité, la comparaison ou la punition des erreurs : cela peut freiner la prise de risque et le plaisir des athlètes. Pistes : valoriser l'effort et le progrès, traiter l'erreur comme un apprentissage, donner un rôle important à chacun."});
        if(g.ldr!=null&&g.ldr<5)o.push({tone:'info',text:"Peu d'appui sur les athlètes repères ou discours collectifs trop longs ou uniformes. Piste : un échange régulier avec un ou deux repères, un mot de mi-temps plus court."});
        return o}
    });

    /* ---------- S6. Sous pression : mises en situation (sans note) ---------- */
    (function(){
      var HINT="Ce que je ressens, ce que je fais réellement, ce que je dis, et ce que je referais.";
      var C=[
        ["La défaite lourde","Ton équipe ou ton athlète vient de perdre lourdement alors que tout était préparé. Tu es déçu, peut-être en colère. Que fais-tu dans les cinq premières minutes ?"],
        ["L'arbitrage","Une décision d'arbitrage ou de juge te paraît injuste et fait basculer la rencontre. Tes athlètes te regardent."],
        ["La contestation devant tous","Un athlète conteste ta consigne devant les autres, sur un ton agressif."],
        ["La même erreur","Le même athlète répète pour la cinquième fois la même erreur malgré tes corrections."],
        ["Le parent ou le proche","Un parent ou un proche d'un athlète t'interpelle au bord du terrain pour contester la sélection ou le temps de jeu."],
        ["Le dirigeant","Un dirigeant te dit que ta place dépend des prochains résultats."],
        ["L'athlète qui craque","Un athlète s'effondre ou fond en larmes juste avant une compétition importante."],
        ["Le conflit dans le groupe","Deux athlètes, ou un athlète et toi, sont en conflit ouvert et cela contamine le groupe."],
        ["Mon mauvais jour","Tu arrives à l'entraînement épuisé et irritable après une mauvaise nuit, alors que la séance est importante."],
        ["Trop dur devant les autres","Tu viens d'être trop dur avec un athlète devant tout le groupe. Que fais-tu ensuite ?"]
      ];
      coachTest({id:'pressionsport',title:"Sous pression : mises en situation",subtitle:"Dix situations de terrain à traiter par écrit",
        description:"10 mises en situation à traiter par écrit : une défaite lourde, un arbitrage, une contestation, une erreur répétée, un parent, un dirigeant, un athlète qui craque, un conflit, ton mauvais jour, un mot de trop. Pas de note : l'analyse IA relève ce qui est solide et ce qui est à travailler.",
        duration:"30 à 40 min",kind:'acc',textOnly:true,Q:[],
        instructions:"Pour chaque situation, écris ce que tu ferais réellement, avec tes mots, et ce que tu ressentirais. Il n'y a pas de bonne réponse : ce qui compte est de montrer ta façon de réagir. Ne cite aucun nom. Tu peux laisser une case vide.",
        wordsTitle:"Les situations",
        note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Ce n'est pas une évaluation de la compétence du coach.",
        ctx:"Dix mises en situation de terrain proposées à un entraîneur sportif (défaite lourde, arbitrage, contestation publique, erreur répétée, parent, dirigeant, athlète qui craque, conflit dans le groupe, mauvais jour du coach, mot de trop). Réponses écrites, sans note.",
        sys:CSP+" Pour chaque situation, relève ce qui est solide dans la réponse (régulation, respect de l'athlète, clarté, réparation) et ce qui est à travailler (réaction à chaud, humiliation, évitement, contrôle). Un athlète en détresse ou des idées noires : orientation et conduite à tenir (3114 pour la détresse suicidaire) ; un athlète mineur : référent du club, parents, protocole ; propos violents ou humiliants envers un athlète : le signaler en premier. Propose une micro-expérience par situation à tester.",
        words:C.map(function(c,i){return ["ps"+(i+1),c[0],c[1],HINT]})
      });
    })();

    /* ---------- S7. Mes trois engagements (sans note) ---------- */
    coachTest({id:'engagementsport',title:"Mes engagements de coach",subtitle:"Ce que je garde, ce que je change, comment je saurai que ça marche",
      description:"7 questions écrites pour clore un travail avec l'entraîneur : ce qu'il garde, ce qu'il change en premier, une situation test, son signal d'alerte, son geste de régulation, son soutien, comment il saura que ça marche. Pas de note.",
      duration:"10 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Fais le point sur ce travail. Ne cite aucun nom. Tu peux laisser une case vide.",
      wordsTitle:"Mes engagements",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      ctx:"Bilan d'un travail d'accompagnement d'un entraîneur sportif sur son savoir-être et ses émotions : ce qu'il garde, ce qu'il change en premier, une situation de test, son signal d'alerte personnel, son geste de régulation, son soutien, comment il saura que ça marche à quatre semaines. Réponses écrites, sans note.",
      sys:CSP+" Tu reçois uniquement des textes. Vérifie que chaque engagement est précis, observable et réaliste ; reformule-les en trois engagements maximum, et propose un indicateur simple à quatre semaines.",
      words:[
        ["ee1","Ce que je garde de ce travail","Ce que je garde de ce travail, ce qui m'a le plus servi."],
        ["ee2","Ce que je change en premier","La première chose que je change dans ma façon d'entraîner, concrètement."],
        ["ee3","Ma situation test","La situation précise où je vais tester ce changement."],
        ["ee4","Mon signal d'alerte","Le signal (dans mon corps, mes pensées, mon comportement) qui me dit que je vais trop loin."],
        ["ee5","Mon geste de régulation","Le geste ou la phrase que je fais à ce moment-là."],
        ["ee6","Qui me soutient","La personne qui peut me soutenir ou me dire quand je dérape."],
        ["ee7","Comment je saurai que ça marche","Ce que je verrai ou ce que mes athlètes diront dans quatre semaines si ça marche."]
      ]
    });
  })();
