  /* =====================================================================
     IMAGERIE ET VISUALISATION (tous espaces) : un outil, deux démarches distinctes (définies par Darius, 23/10/2026).
     - Visualisation : se voir ou voir une scène de l'extérieur, se représenter un résultat, voir le cheminement et la stratégie vers l'objectif.
     - Imagerie mentale : revivre une scène avec tous les sens et les émotions, de l'intérieur, de l'extérieur ou en alternance.
     Chaque script défile phrase par phrase (rythme réglable, voix de synthèse du navigateur facultative) ou se lit avec la voix enregistrée de Darius
     (MediaRecorder, fichier gardé dans IndexedDB `adnwin-imagerie`, jamais dans les sauvegardes ni les exports). Mesures avant / après, résumé copiable,
     enregistrement facultatif dans le dossier (`store.__imagerie`, fusionné par id, suppression par marqueur `deleted`, jamais envoyé à l'IA).
     Textes : trames de départ écrites par l'appli, niveau « À tester », à relire par Darius ; adaptation par sport (jetons {{...}} du vocabulaire, résolus par `TK`) validée par Darius le 2026-10-24.
     ===================================================================== */
  (function(){
    var KEY='adnwin_img';
    var PREF={speed:1,voice:false};
    try{var raw=JSON.parse(localStorage.getItem(KEY)||'null');if(raw)PREF=Object.assign(PREF,raw)}catch(e){}
    function savePref(){try{localStorage.setItem(KEY,JSON.stringify(PREF))}catch(e){}}
    var KINDS=[
      {id:'vis',t:'Visualisation',d:"Se voir de l'extérieur, se représenter le résultat, voir le chemin, la stratégie et les obstacles."},
      {id:'img',t:'Imagerie mentale',d:"Revivre une scène avec tous les sens et les émotions, de l'intérieur, de l'extérieur ou en alternance."},
      {id:'rel',t:'Relaxation et états',d:"Relaxation (Jacobson, training autogène), pleine conscience, auto-hypnose, ancrage et techniques de PNL."}
    ];
    var THEMES={vis:{objectif:'Atteindre un objectif',compet:"Avant l'échéance",reprise:'Reprise et retour'},img:{ressource:'Ressources et réussites',calme:'Calme et récupération',compet:"Situation à venir",geste:'Geste et reprise',phobie:'Peur et phobie',envie:'Envie et rechute'},rel:{phobie:'Peur et phobie',envie:'Envie et rechute',apaiser:'Inquiétude et deuil',relax:'Relaxation',pleine:'Pleine conscience',hypno:'Auto-hypnose',pnl:'PNL : ancrage et sous-modalités'}};
    var PERSP=[['int',"De l'intérieur"],['ext',"De l'extérieur"],['alt','En alternance']];
    var MS={
      clr:['Clarté du résultat',0,10,'0 = flou, 10 = très net'],
      clc:['Clarté du chemin',0,10,'0 = aucun repère, 10 = étapes nettes'],
      conf:['Confiance',0,10,'0 = aucune, 10 = totale'],
      mot:['Motivation',0,10,'0 = aucune, 10 = très forte'],
      viv:["Vivacité de l'image",0,10,'0 = aucune, 10 = comme réel'],
      ctl:["Contrôle de l'image",0,10,"0 = elle m'échappe, 10 = je la dirige"],
      emo:["Intensité de l'émotion",0,10,'0 = aucune, 10 = très forte'],
      tens:['Tension du corps',0,10,'0 = détendu, 10 = très tendu'],
      vue:['Vue',0,10,"0 = rien, 10 = très net"],
      son:['Sons',0,10,"0 = rien, 10 = très net"],
      corp:['Sensations du corps',0,10,"0 = rien, 10 = très net"],
      cal:['Calme',0,10,'0 = agité, 10 = très calme'],
      eta:["Intensité de l'état ressource",0,10,'0 = absent, 10 = très présent'],
      gen:['Gêne liée à la situation',0,10,'0 = aucune, 10 = très forte'],
      peur:['Niveau de peur',0,100,'0 = aucune, 100 = maximale'],
      env:['Intensité de l\'envie',0,100,'0 = aucune, 100 = irrésistible']
    };
    var SAFE_VIS="Si une image dérange ou si la tension monte : ouvre les yeux, regarde autour de toi et arrête quand tu veux.";
    var SAFE_IMG="Choisis une scène plutôt agréable ou maîtrisée. Si un souvenir pénible ou une image dérangeante surgit : ouvre les yeux, regarde autour de toi, nomme trois choses visibles et arrête. Cet outil ne traite pas les souvenirs difficiles.";
    var SAFE_REL="Ne pratique pas en conduisant ni dans une situation où tu dois rester vigilant. Si tu as un vertige, un malaise ou une émotion trop forte : ouvre les yeux, bouge, respire normalement et arrête. Outil de préparation, il ne traite pas un traumatisme.";
    var LEAD={
      int:"Place-toi dans ton corps, comme si tu y étais : tu vois par tes propres yeux, tu entends et tu ressens ce que tu ressentais.",
      ext:"Regarde-toi de l'extérieur, comme sur un film, en gardant le ressenti de ce moment.",
      alt:"Commence de l'intérieur, dans ton corps. Je te dirai quand regarder de l'extérieur, puis quand revenir dedans."
    };
    var ALT_SWITCH="Maintenant, sors de ton corps et regarde-toi de l'extérieur, quelques secondes. Observe ta posture, ton visage.";
    var ALT_BACK="Reviens dans ton corps, de l'intérieur, avec tout ce que tu ressens.";
    var SC=[
      {id:'v_objectif',kind:'vis',theme:'objectif',t:'Voir mon objectif atteint et le chemin',lvl:'À tester',m:['clr','clc','conf','mot'],post:[],
       intro:"Se voir de l'extérieur le jour de la réussite, puis remonter les étapes, les moyens et les obstacles.",
       steps:[["Installe-toi confortablement. Ferme les yeux ou fixe un point. Laisse ta respiration se faire.",14],
        ["Pense à l'objectif que tu veux atteindre. Dis-le-toi en une phrase simple.",12],
        ["Place-toi à quelques mètres, comme devant un écran. Regarde la scène de l'extérieur : tu te vois, le jour où l'objectif est atteint.",16],
        ["Observe le décor, les personnes présentes, ce qui montre que c'est réussi.",12],
        ["Regarde-toi : ta posture, ton visage, ce que tu fais à cet instant précis.",12],
        ["Remonte le film à l'envers. Quelle est l'étape juste avant la réussite ?",14],
        ["Remonte encore. Quelle est l'étape d'avant ? Reviens jusqu'à aujourd'hui en repérant trois ou quatre étapes.",20],
        ["À chaque étape, regarde ce qui doit être en place : habitudes, moyens, appuis, personnes.",16],
        ["Repère un obstacle probable sur ce chemin. Vois-toi le rencontrer.",12],
        ["Vois-toi y répondre : quelle réponse concrète, quel plan B ?",16],
        ["Redescends le chemin, d'aujourd'hui jusqu'à la réussite, en une seule fois, calmement.",20],
        ["Choisis la première action que tu feras dans les prochains jours. Vois-toi la faire.",14],
        ["Reviens doucement ici. Bouge un peu les mains, ouvre les yeux. Note l'action choisie.",10]]},
      {id:'v_echeance',kind:'vis',theme:'compet',t:"Me voir réussir l'échéance et préparer ma stratégie",lvl:'À tester',m:['clr','clc','conf'],post:[],
       intro:"Voir l'échéance de l'extérieur, la stratégie, les moments clés et les réponses prévues.",
       steps:[["Installe-toi. Ferme les yeux ou fixe un point. Trois respirations lentes.",14],
        ["Pense à l'échéance qui approche ({{cadre}}) : où, quand, avec qui.",10],
        ["Regarde la scène de l'extérieur, comme une retransmission : {{lieu}}, l'ambiance, les personnes.",14],
        ["Vois-toi arriver, calme et prêt. Regarde ton allure et ta façon de te préparer.",14],
        ["Vois {{dep}} : les premiers instants, comment tu les abordes selon ton plan.",14],
        ["Repère les deux ou trois moments clés dans {{cadre}}. Qu'est-ce que tu fais à chacun ?",18],
        ["Vois un moment difficile arriver (par exemple {{err}}). Regarde-toi appliquer ta réponse prévue.",16],
        ["Vois la fin : le résultat que tu vises, et la façon dont tu le vis.",14],
        ["Reviens à aujourd'hui. Qu'est-ce qui reste à mettre en place d'ici là ?",14],
        ["Choisis une action pour demain. Vois-toi la faire.",12],
        ["Reviens ici, ouvre les yeux. Note l'action et le moment clé le plus important.",10]]},
      {id:'v_reprise',kind:'vis',theme:'reprise',t:'Voir mon retour étape par étape',lvl:'À tester',m:['clr','clc','conf','mot'],post:[],
       intro:"Se représenter les étapes du retour avec les repères donnés par l'équipe soignante. Ne remplace pas leur avis.",
       steps:[["Installe-toi. Ferme les yeux ou fixe un point. Respire calmement.",12],
        ["Rappelle-toi les étapes de reprise validées avec ton kinésithérapeute ou ton médecin. Ce film suit leur cadre.",14],
        ["Regarde de l'extérieur la prochaine étape : ce que tu fais, avec quelle intensité, avec quelle aide.",16],
        ["Vois-toi la réussir calmement, en respectant les signaux de ton corps.",14],
        ["Avance dans le film : vois l'étape suivante, puis celle d'après, jusqu'au retour que tu vises.",20],
        ["Vois le jour du retour : où, avec qui, ce que tu fais.",14],
        ["Repère un moment où tu pourrais avoir peur ou douter. Vois-toi t'en apercevoir et te rappeler ton cadre.",16],
        ["Reviens à aujourd'hui. Choisis un geste concret pour cette semaine, dans ton cadre.",14],
        ["Reviens ici, ouvre les yeux. Note ce geste.",8]]},
      {id:'i_reussite',kind:'img',theme:'ressource',t:'Revivre une réussite',lvl:'À tester',m:['viv','ctl','emo','tens','conf'],post:['vue','son','corp'],
       intro:"Revivre une réussite passée avec tous les sens et les émotions, puis l'ancrer par un mot ou un geste.",
       steps:[["Installe-toi. Ferme les yeux. Trois respirations lentes.",12],
        ["Choisis un moment où tu as réussi, où tu t'es senti bien. Laisse-le venir.",14],
        ["@persp",12],
        ["Qu'est-ce que tu vois ? Les couleurs, la lumière, les personnes, le lieu. Rends l'image plus nette.",16],
        ["Qu'est-ce que tu entends ? Les voix, les bruits, le silence, ta propre respiration.",14],
        ["Qu'est-ce que tu ressens dans ton corps ? Les appuis, le contact, la chaleur, le mouvement.",16],
        ["Si tu veux, ajoute les odeurs et les goûts de ce moment.",10],
        ["Quelle émotion est là ? Laisse-la grandir un peu, sans la forcer.",14],
        ["Où la sens-tu dans ton corps ? Laisse-la s'installer.",12],
        ["Choisis un mot ou un geste simple qui rappelle cet état. Fais-le maintenant.",14],
        ["Reste encore quelques secondes dans cette scène.",10],
        ["Reviens doucement ici. Sens ton poids, ouvre les yeux. Tu peux retrouver cet état avec ton mot ou ton geste.",12]]},
      {id:'i_calme',kind:'img',theme:'calme',t:'Revivre un moment de calme',lvl:'À tester',m:['viv','emo','tens','conf'],post:['vue','son','corp'],
       intro:"Revivre un moment réel de calme et de sécurité avec tous les sens, pour retrouver cet état.",
       steps:[["Installe-toi. Ferme les yeux. Laisse tes épaules descendre.",12],
        ["Choisis un moment ou un lieu où tu t'es senti calme et en sécurité.",14],
        ["@persp",12],
        ["Que vois-tu autour de toi ? Prends le temps de regarder les détails.",16],
        ["Que entends-tu ? Des sons doux, lointains ou proches.",14],
        ["Que ressens-tu sur ta peau, dans tes appuis ? La température, le contact.",16],
        ["Si tu veux, retrouve aussi une odeur agréable de cet endroit.",10],
        ["Sens la détente dans ton corps : le visage, la nuque, les épaules, le ventre.",18],
        ["Choisis un mot qui résume cet état. Répète-le doucement.",12],
        ["Reste encore un moment dans cette scène.",14],
        ["Reviens doucement ici. Bouge les doigts, ouvre les yeux. Tu peux revenir à ce lieu quand tu veux.",12]]},
      {id:'i_avenir',kind:'img',theme:'compet',t:"Vivre à l'avance une situation à venir",lvl:'À tester',m:['viv','ctl','emo','tens','conf'],post:['vue','son','corp'],
       intro:"S'imprégner d'une situation à venir avec les sens et les émotions, y compris un moment difficile bien géré.",
       steps:[["Installe-toi. Ferme les yeux. Trois respirations lentes.",12],
        ["Choisis la situation à venir : un moment précis dans {{cadre}} (par exemple {{dep}}), pas toute l'échéance.",14],
        ["@persp",12],
        ["Que vois-tu ? Regarde {{lieu}}, la lumière, les personnes autour de toi.",16],
        ["Que entends-tu ? L'ambiance, les voix, les bruits.",14],
        ["Que ressens-tu dans ton corps en arrivant ? Les appuis, le souffle, le rythme du cœur.",16],
        ["Vis le début de la situation, calmement, comme si c'était maintenant.",16],
        ["Un moment difficile apparaît (par exemple {{err}}). Remarque ce que tu ressens, puis vis ta réponse : ce que tu fais, ce que tu te dis.",20],
        ["Vois et ressens que tu as repris la main. Sens l'émotion qui accompagne ça.",14],
        ["Vis la fin de la situation, comme tu veux la vivre.",14],
        ["Choisis un mot ou un geste qui rappelle cet état de maîtrise. Fais-le.",12],
        ["Reviens doucement ici. Ouvre les yeux. Tu peux retrouver cet état à l'approche de la situation.",12]]}      ,
      {id:'i_geste4',kind:'img',theme:'geste',t:'Répéter une action en 4 phases',lvl:'Plausible',m:['viv','ctl','tens','conf'],post:['vue','corp'],
       intro:"Répéter mentalement une action en quatre phases : se centrer, la regarder au ralenti de l'extérieur, la vivre de l'intérieur à vitesse réelle, puis l'ancrer. Ne remplace pas l'entraînement réel ni l'avis de l'entraîneur.",
       steps:[["Installe-toi. Ferme les yeux ou fixe un point. Quelques respirations lentes, expiration plus longue que l'inspiration.",16],
        ["Laisse les épaules, la nuque et les mains se relâcher. Laisse passer les bruits et les pensées, sans t'y accrocher.",14],
        ["Choisis l'action à répéter : {{act}}. Un moment précis, du début à la fin.",12],
        ["Regarde-toi la faire de l'extérieur, comme sur un écran, au ralenti.",18],
        ["Repère les grandes étapes : le départ, le milieu, la fin. Observe les trajectoires, les placements, l'enchaînement.",20],
        ["Ne cherche pas à corriger. Regarde simplement, puis laisse l'image revenir à la vitesse réelle.",12],
        ["Maintenant, entre dans ton corps. Tu vois par tes propres yeux, à vitesse réelle.",14],
        ["Vis l'action du début à la fin : les appuis, les tensions, le contact, le rythme de ta respiration, l'équilibre.",24],
        ["Sens ce que tu ressens quand elle est bien faite : le toucher, le retour, la sensation de justesse.",16],
        ["Choisis un mot court ou un geste simple qui rappelle cette sensation juste. Dis-le ou fais-le maintenant.",14],
        ["Revis l'action une dernière fois, de l'intérieur, en terminant par ton mot ou ton geste.",18],
        ["Reviens doucement ici. Bouge les doigts, ouvre les yeux. Tu peux retrouver cette sensation avec ton mot ou ton geste.",12]]},
      {id:'i_reprisegeste',kind:'img',theme:'geste',t:"Reprendre un geste ou une capacité",lvl:'À tester',m:['viv','ctl','tens','conf'],post:['vue','corp'],
       intro:"Se représenter, après un arrêt ou une blessure, un geste ou une capacité que l'on reprend, dans le cadre validé par l'équipe soignante. Ne remplace pas leur avis ni la rééducation.",
       steps:[["Installe-toi. Ferme les yeux ou fixe un point. Respire calmement, expiration plus longue que l'inspiration.",14],
        ["Rappelle-toi le cadre validé avec ton kinésithérapeute, ton médecin ou ton thérapeute. Cette image reste dans ce cadre.",14],
        ["Choisis un geste ou une capacité que tu reprends en ce moment, simple et précis.",12],
        ["Regarde-toi le faire de l'extérieur, au ralenti, avec calme. Observe l'enchaînement sans chercher à le corriger.",20],
        ["Entre dans ton corps, à vitesse réelle, en respectant les signaux de ton corps : appuis, souffle, sensations.",20],
        ["Remarque ce qui est confortable et ce qui demande encore de l'attention. Reste dans l'intensité autorisée.",16],
        ["Choisis un mot court qui rappelle la sensation de justesse. Dis-le doucement.",12],
        ["Reviens à aujourd'hui. Qu'est-ce que tu peux faire cette semaine, dans ton cadre, pour avancer ?",14],
        ["Reviens ici, ouvre les yeux. Note ce geste.",8]]},
      {id:'i_erreur',kind:'img',theme:'geste',t:"Reprendre après une erreur",lvl:'À tester',m:['viv','ctl','emo','tens','conf'],post:['vue','corp'],
       intro:"Revenir sur une erreur récente en la remontant à l'envers, repérer le moment où ça a basculé, ajuster le ressenti, puis rejouer l'action comme tu veux la faire. Choisis une erreur ordinaire, pas un souvenir très pénible.",
       steps:[["Installe-toi. Ferme les yeux ou fixe un point. Trois respirations lentes.",12],
        ["Choisis une erreur récente et ordinaire : {{err}}. Pas un souvenir très douloureux.",12],
        ["Stop. Fige l'image à l'instant du résultat. Constate simplement ce qui s'est passé, sans te juger.",14],
        ["Rembobine, image par image, en remontant à rebours : ton corps, ton regard, ce que tu te disais, les tensions.",24],
        ["Arrête-toi juste avant que ça bascule. Qu'est-ce qui a changé à cet instant : le regard, une tension, une pensée ?",18],
        ["Repère ce signe en une phrase courte. C'est ton point de bascule.",12],
        ["Ajuste le ressenti : ton souffle, tes appuis, ta cible d'attention. Sens ce qui est différent.",18],
        ["Rejoue l'action depuis ce point, de l'intérieur, à vitesse réelle, comme tu veux la faire : {{act}}.",22],
        ["Choisis un mot court qui rappelle la bonne sensation. Dis-le avant de passer à l'action.",12],
        ["Reviens doucement ici. Ouvre les yeux. Note ton point de bascule et ton mot.",10]]},
      {id:'r_jacobson',kind:'rel',theme:'relax',t:'Relaxation musculaire progressive (Jacobson)',lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Contracter puis relâcher chaque groupe de muscles pour repérer les tensions et ressentir la détente.",
       steps:[["Installe-toi assis ou allongé. Ferme les yeux. Contracte sans aller jusqu'à la douleur et saute un groupe musculaire si tu es blessé ou si cela fait mal.",14],
        ["Les mains : serre les poings, assez fort sans te faire mal.",6],["Relâche d'un coup. Sens la différence : lourdeur, chaleur, picotements.",14],
        ["Les bras : plie les coudes et contracte les biceps.",6],["Relâche. Laisse les bras reposer, lourds.",14],
        ["Les épaules et la nuque : monte les épaules vers les oreilles.",6],["Relâche. Laisse les épaules retomber.",14],
        ["Le visage : plisse le front, serre les yeux, serre les mâchoires.",6],["Relâche. Le front lisse, les mâchoires desserrées, la langue souple.",14],
        ["Le dos et le ventre : creuse légèrement le dos et contracte le ventre.",6],["Relâche. Laisse le tronc se poser.",14],
        ["Les jambes : serre les cuisses et pointe les pieds vers toi.",6],["Relâche. Sens les jambes lourdes et chaudes.",14],
        ["Parcours ton corps du regard intérieur. S'il reste une tension, contracte-la un instant, puis relâche.",20],
        ["Reste quelques respirations dans cette détente.",16],
        ["Reviens doucement : bouge les doigts et les orteils, étire-toi, ouvre les yeux.",12]]},
      {id:'r_jacobson_long',kind:'rel',theme:'relax',t:'Relaxation musculaire progressive (Jacobson), version longue',lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Version complète : contraction de 7 secondes puis relâchement long, groupe par groupe. Environ 10 minutes. Ne contracte jamais jusqu'à la douleur ; saute un groupe musculaire si tu es blessé.",
       steps:(function(){
         var g=[["La main et l'avant-bras droits : serre le poing.","la main droite"],["La main et l'avant-bras gauches : serre le poing.","la main gauche"],
          ["Le bras droit : plie le coude et contracte le biceps.","le bras droit"],["Le bras gauche : plie le coude et contracte le biceps.","le bras gauche"],
          ["Le front : relève les sourcils, plisse le front.","le front"],["Les yeux et le nez : ferme fort les yeux, plisse le nez.","le haut du visage"],
          ["La mâchoire et la bouche : serre les dents, tire les lèvres.","le bas du visage"],["La nuque : appuie doucement la tête vers l'arrière.","la nuque"],
          ["Les épaules : monte-les vers les oreilles.","les épaules"],["Le dos : creuse légèrement le bas du dos.","le dos"],
          ["Le ventre : contracte les abdominaux, comme pour recevoir un coup.","le ventre"],["Les fesses et les cuisses : serre-les.","les cuisses"],
          ["Les mollets : pointe les pieds vers toi.","les mollets"],["Les pieds : étire les orteils vers le bas.","les pieds"]];
         var out=[["Installe-toi assis ou allongé. Ferme les yeux. Laisse ta respiration se faire. Contracte sans aller jusqu'à la douleur et saute un groupe musculaire si tu es blessé.",18]];
         g.forEach(function(x){out.push([x[0],7]);out.push(["Relâche d'un coup. Sens "+x[1]+" devenir lourd, chaud, détendu. Respire calmement.",25])});
         out.push(["Parcours maintenant tout ton corps du regard intérieur. Si une tension reste, contracte-la un instant, puis relâche.",30]);
         out.push(["Compte lentement de cinq à un : à chaque nombre, tu t'enfonces un peu plus dans la détente.",24]);
         out.push(["Reste quelques respirations dans cet état, sans rien faire.",30]);
         out.push(["Reviens doucement : bouge les doigts et les orteils, étire-toi, ouvre les yeux.",14]);
         return out})()},
      {id:'r_schultz',kind:'rel',theme:'relax',t:'Training autogène (Schultz)',lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Six formules répétées en silence : lourdeur, chaleur, cœur, respiration, ventre, front. À pratiquer régulièrement, sans se forcer.",
       steps:[["Installe-toi confortablement. Ferme les yeux. Laisse venir les formules sans effort.",12],
        ["Lourdeur. Répète en toi : « Mon bras droit est lourd. » Puis le bras gauche, les jambes.",24],
        ["Chaleur. Répète en toi : « Mon bras droit est chaud. » Puis le bras gauche, les jambes.",24],
        ["Cœur. Répète en toi : « Mon cœur bat calmement. »",18],
        ["Respiration. Répète en toi : « Ça respire en moi. » Laisse le souffle faire.",20],
        ["Ventre. Répète en toi : « Mon ventre est chaud. »",18],
        ["Front. Répète en toi : « Mon front est frais. »",18],
        ["Reste un moment dans cet état, sans rien faire.",16],
        ["Reprise : serre les poings, respire profondément, étire-toi, puis ouvre les yeux.",12]]},
      {id:'r_schultz_long',kind:'rel',theme:'relax',t:'Training autogène (Schultz), version longue',lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Les six formules, chacune répétée trois fois, avec un temps de ressenti. Environ 8 minutes. À pratiquer régulièrement, sans te forcer.",
       steps:(function(){
         var F=[["Lourdeur","Mon bras droit est lourd.","Mon bras gauche est lourd.","Mes jambes sont lourdes."],
                ["Chaleur","Mon bras droit est chaud.","Mon bras gauche est chaud.","Mes jambes sont chaudes."],
                ["Cœur","Mon cœur bat calmement.","Mon cœur bat calmement et régulièrement.","Mon cœur bat calmement, tout est tranquille."],
                ["Respiration","Ça respire en moi.","Ça respire en moi, tout seul.","Ça respire en moi, calmement."],
                ["Ventre","Mon ventre est chaud.","Mon ventre est chaud et détendu.","La chaleur rayonne dans mon ventre."],
                ["Front","Mon front est frais.","Mon front est frais et dégagé.","Mon front est frais, ma tête est claire."]];
         var out=[["Installe-toi confortablement, assis ou allongé. Ferme les yeux. Laisse venir les formules sans effort, sans chercher à ressentir à tout prix.",16]];
         F.forEach(function(f,i){
           out.push([f[0]+". Répète doucement en toi : « "+f[1]+" »",14]);
           out.push(["« "+f[2]+" » Laisse la sensation venir, sans la forcer.",16]);
           out.push(["« "+f[3]+" » Reste un instant avec ce que tu ressens.",18]);
         });
         out.push(["Reste un moment dans cet état, sans rien faire. Laisse le corps faire.",24]);
         out.push(["Reprise : serre les poings, respire profondément, étire-toi, puis ouvre les yeux.",14]);
         return out})()},
      {id:'r_pleine',kind:'rel',theme:'pleine',t:"Ancrage dans l'instant (pleine conscience)",lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Porter l'attention sur la respiration et les sensations, sans juger, et revenir quand l'esprit s'éloigne.",
       steps:[["Installe-toi, le dos droit mais détendu. Ferme les yeux ou baisse le regard.",12],
        ["Sens les points de contact : les pieds, le siège, les mains.",16],
        ["Porte l'attention sur ta respiration, là où tu la sens le mieux : narines, thorax ou ventre.",20],
        ["Suis une inspiration entière, puis une expiration entière. Rien à changer.",20],
        ["Une pensée arrive : remarque-la, nomme-la « pensée », puis reviens au souffle.",22],
        ["Une sensation ou une émotion est là : remarque-la sans la repousser, puis reviens au souffle.",22],
        ["Élargis l'attention au corps entier, assis, qui respire.",16],
        ["Ajoute les sons autour de toi, sans les suivre ni les juger.",16],
        ["Reviens doucement : bouge les mains, ouvre les yeux. Garde cette attention pour la suite.",12]]},
      {id:'r_pleine_long',kind:'rel',theme:'pleine',t:"Ancrage dans l'instant (pleine conscience), version longue",lvl:'À tester',m:['tens','cal'],post:[],
       intro:"Dix minutes d'attention à la respiration, au corps, aux pensées et aux sons, avec des silences plus longs.",
       steps:[["Installe-toi, le dos droit mais détendu. Ferme les yeux ou baisse le regard.",16],
        ["Sens les points de contact : les pieds, le siège, les mains, le dos. Laisse le poids se poser.",30],
        ["Porte l'attention sur ta respiration, là où tu la sens le mieux : narines, thorax ou ventre.",40],
        ["Suis une inspiration entière, puis une expiration entière. Rien à changer, juste observer.",45],
        ["Reste avec le souffle. Chaque fois que l'esprit s'éloigne, c'est normal : remarque-le, puis reviens.",60],
        ["Une pensée arrive : remarque-la, nomme-la « pensée », laisse-la passer comme un nuage, puis reviens au souffle.",50],
        ["Une sensation ou une émotion est là : remarque où elle se trouve dans le corps, sans la repousser ni la suivre, puis reviens au souffle.",50],
        ["Parcours ton corps de la tête aux pieds, lentement, en observant simplement ce qui est là.",70],
        ["Élargis l'attention au corps entier, assis, qui respire.",30],
        ["Ajoute les sons autour de toi, proches et lointains, sans les suivre ni les juger.",45],
        ["Reste ouvert à tout ce qui se présente : souffle, corps, sons, pensées, sans rien chercher.",60],
        ["Reviens doucement : bouge les mains, les pieds, ouvre les yeux. Garde cette attention pour la suite.",16]]},
      {id:'r_pleine_compet',kind:'rel',theme:'pleine',t:"Se poser avant l'échéance (souffle et appuis)",lvl:'À tester',m:['tens','cal','conf'],post:[],
       intro:"Deux minutes pour arriver présent avant une échéance : les appuis, le souffle, puis la cible.",
       steps:[["Pose-toi, debout ou assis. Sens tes appuis : les pieds au sol, le poids du corps.",14],
        ["Laisse tes épaules descendre. Relâche la mâchoire.",12],
        ["Porte l'attention sur ton souffle. Trois respirations lentes, l'expiration un peu plus longue.",24],
        ["Une pensée sur ce qui va se passer ? Remarque-la, nomme-la « pensée », reviens aux appuis et au souffle.",18],
        ["Sens ton énergie : ni trop haute, ni trop basse. Ajuste-la avec ta respiration.",18],
        ["Choisis ta première action : {{dep}}. Porte toute ton attention sur elle.",14],
        ["Ouvre les yeux. Tu es là, prêt pour le premier geste.",8]]},
      {id:'h_auto',kind:'rel',theme:'hypno',t:"Auto-hypnose vers un état ressource",lvl:'À tester',m:['cal','eta','tens'],post:[],
       intro:"Fixation, induction, approfondissement, suggestion d'un état ressource choisi, puis retour complet. Séance menée par le praticien ou à apprendre pour s'entraîner seul.",
       steps:[["Choisis avant de commencer l'état que tu veux retrouver : calme, confiance, concentration. Dis-le-toi en un mot.",14],
        ["Installe-toi. Fixe un point devant toi. Laisse tes yeux se fatiguer.",16],
        ["À chaque expiration, tes paupières deviennent plus lourdes. Quand tu veux, laisse-les se fermer.",18],
        ["Sens ton corps s'alourdir : le front, le visage, la nuque, les épaules.",18],
        ["Descends en toi comme dans un escalier de dix marches. À chaque marche, tu te détends davantage. Compte lentement de dix à un.",30],
        ["Tu es à l'aise. Une partie de toi écoute, une autre se repose. Rien à faire, rien à réussir.",16],
        ["Laisse venir l'état que tu as choisi. Imagine qu'il prend place dans ton corps : où le sens-tu, comment se manifeste-t-il ?",24],
        ["Dis-toi : « Cet état est à moi. Je peux le retrouver quand j'en ai besoin, en prenant une respiration et en pressant mon pouce contre mon index. »",24],
        ["Vois-toi, dans {{cadre}} à venir, avec cet état déjà présent. Observe ce que tu fais.",22],
        ["Reste un instant dans cet état. Tout ce qui est utile reste en toi.",16],
        ["Je vais compter de un à cinq. À cinq, tu seras complètement revenu, éveillé, plein d'énergie. Un : tu reprends conscience du corps. Deux : tu bouges les doigts. Trois : tu respires plus largement.",22],
        ["Quatre : tu t'étires. Cinq : ouvre les yeux, bien présent, bien éveillé.",10]]},
      {id:'h_ancre',kind:'rel',theme:'hypno',t:"Ancrage hypnotique en 4 phases (calme, explosivité, focus)",lvl:'À tester',m:['cal','eta','tens','conf'],post:[],
       intro:"Trame de Darius en quatre phases : induction, approfondissement et état cible, pose de l'ancrage (geste et mot), puis test à froid et projection en situation de pression. À mener avec le praticien ; à apprendre ensuite pour s'entraîner seul. Les phrases sont des transitions courtes, à adapter à ta façon.",
       steps:[["Choisis l'état à ancrer : calme, explosivité ou focus. Dis-le-toi en un mot. Installe-toi.",14],
        ["Fixe un point précis devant toi, ou sens le contact de tes appuis au sol.",16],
        ["Respire au rythme 4-6 : inspire quatre secondes, expire six secondes. Laisse le tonus parasite descendre.",30],
        ["Laisse ton regard périphérique s'effacer. Ton attention se resserre sur ma voix et sur ton corps.",16],
        ["Je compte de cinq à un. À chaque chiffre, tu t'éloignes un peu de ce qui t'entoure. Cinq, quatre, trois, deux, un.",22],
        ["Reconnecte-toi à une situation où tu étais au meilleur de toi-même : lucide, juste, maître de toi. Ou construis l'état idéal.",20],
        ["Vue : le champ est clair, les détails sont précis, la cible est nette.",16],
        ["Sons : un silence intérieur, les sons utiles bien nets, le bruit de fond s'éteint.",16],
        ["Corps : le centre de gravité est stable, les muscles sont fluides, le cœur est régulier et puissant.",18],
        ["Laisse ces sensations de maîtrise monter, doucement, jusqu'à leur plus haut niveau.",18],
        ["Au sommet, fais ton geste : ferme le poing droit, ou serre l'index et le pouce, en disant ton mot dans ta tête.",12],
        ["Garde le geste. Laisse l'image et l'état se fondre avec lui.",7],
        ["Relâche le geste. Respire profondément.",10],
        ["Bouge les yeux, étire-toi, pense à autre chose un instant.",12],
        ["Sans rien évoquer, fais ton geste. Observe ce que ton corps fait tout seul : souffle, regard, tonus.",16],
        ["Vois une situation tendue qui t'attend, dans {{cadre}}. Au moment critique, fais ton geste. Observe la bascule vers la lucidité et la maîtrise.",24],
        ["Je compte de un à trois. Un : tu retrouves le tonus ordinaire. Deux : tu reprends contact avec l'espace. Trois : ouvre les yeux, bien présent.",18]]},
      {id:'h_ancre_long',kind:'rel',theme:'hypno',t:"Ancrage hypnotique en 4 phases, version longue (script de Darius)",lvl:'À tester',m:['cal','eta','tens','conf'],post:[],
       intro:"Script complet de Darius, en six temps : induction, approfondissement, état ressource de lucidité sous pression, pose de l'ancrage (pouce et index, mot « Clair »), test à froid avec projection, puis sortie. À lire d'une voix posée, qui descend en fin de phrase. Les pauses du texte sont des attentes de 3 secondes, les silences de 5 secondes.",
       steps:[["Installe-toi confortablement sur ton siège. Les pieds bien à plat sur le sol, les mains posées sur les cuisses.",12],
        ["Fixe un point devant toi. Un détail précis sur le mur, ou simplement une micro-texture sur la surface en face de toi. Garde ton regard posé exactement là.",18],
        ["Pendant que tes yeux restent fixés sur ce point, commence à observer l'air qui entre par tes narines à chaque inspiration… et l'air légèrement plus tiède qui s'en échappe à chaque expiration. Rien d'autre à modifier. Juste sentir le rythme naturel de ton souffle.",24],
        ["À chaque souffle, tes épaules peuvent descendre d'un ou deux millimètres. La mâchoire se desserre. Les petits muscles autour des yeux commencent à se détendre.",18],
        ["Le champ visuel périphérique s'élargit peut-être un peu, le point devient flou… et à la prochaine expiration complète, laisse simplement tes paupières se fermer. Ferme les yeux maintenant.",18],
        ["Les yeux sont fermés, et l'attention se tourne complètement vers l'intérieur. Je vais compter à rebours, de cinq jusqu'à un. À chaque chiffre, ton corps intègre un relâchement plus profond, pendant que ton esprit gagne en netteté et en présence.",22],
        ["Cinq : le poids de ton corps s'installe dans le dossier et l'assise. Les points de contact deviennent solides, ancrés.",12],
        ["Quatre : tout le bruit extérieur commence à reculer. Les bruits de la pièce ou de l'environnement s'éloignent, comme mis en sourdine.",12],
        ["Trois : un ralentissement net du rythme intérieur. Le diaphragme s'abaisse librement. L'esprit devient comme la surface d'un lac sans rides.",12],
        ["Deux : une sensation de stabilité complète, du sommet du crâne jusqu'au bout des doigts.",10],
        ["Un : présence totale. Corps stable, esprit alerte, parfaitement disponible.",12],
        ["Rappelle-toi maintenant un instant précis où tu as agi sous une contrainte extrême avec une clarté absolue. Un moment où le résultat comptait, où la pression était là, mais où tout en toi fonctionnait avec une grande précision. Si aucun souvenir précis ne monte, laisse ton cerveau créer l'image parfaite de cette maîtrise.",28],
        ["Retrouve ce moment à la première personne, à travers tes propres yeux. Vois ce que tu vois quand tu es dans cette zone de lucidité. Regarde comme le champ de vision se structure : ce qui est inutile disparaît, la cible ou l'action devient parfaitement nette, contrastée. Le temps semble même ralentir légèrement.",30],
        ["Écoute ce qui se passe à l'intérieur. Le silence du dialogue interne. Plus de commentaires, plus de doutes. Juste des perceptions claires, des prises d'informations directes.",20],
        ["Ressens ce qui se passe dans ton corps. Le centre de gravité bas, ancré. Le tonus juste : aucune contraction inutile dans les trapèzes ou les mâchoires, mais une disponibilité motrice instantanée. Un calme solide, puissant, bien maîtrisé. Sens cette maîtrise s'étendre dans ta poitrine, descendre dans tes bras, tes mains, tes jambes.",34],
        ["Laisse maintenant cette sensation de lucidité et de contrôle monter d'un cran. Imagine que tu augmentes l'intensité de cet état, comme si tu tournais un potentiomètre. Plus net. Plus précis.",22],
        ["Et au moment exact où cette clarté atteint son pic d'intensité, maintenant : presse fermement le pouce et l'index de ta main dominante l'un contre l'autre. Maintiens cette pression franche, et dis mentalement, avec force et autorité : « Clair ».",20],
        ["Garde la pression. Laisse ton corps associer ce contact physique et ce mot à cet état de calme solide, de vision ralentie, d'alignement parfait.",16],
        ["Relâche la pression des doigts. Laisse ta main s'ouvrir. Prends une grande inspiration par le nez, et souffle longuement par la bouche.",14],
        ["Laisse l'image s'effacer quelques secondes. Pense à la couleur du mur derrière toi, ou bouge très légèrement les orteils pour neutraliser l'esprit.",12],
        ["Maintenant, sans chercher à recréer l'état mentalement : presse à nouveau fermement le pouce et l'index ensemble en répétant intérieurement : « Clair ».",14],
        ["Constate le signal réflexe. Le recentrage immédiat du regard, la détente automatique des épaules, le silence qui s'installe instantanément. Relâche la pression.",16],
        ["Projette-toi maintenant dans une situation future à très fort enjeu. Vois l'environnement tendu, l'opposition, le chronomètre qui défile, ou le regard des autres. Sens la montée d'adrénaline.",22],
        ["Et pile au moment où la tension est maximale : active l'ancre. Presse le pouce et l'index, mot-signal : « Clair ».",14],
        ["Regarde comme la bascule opère en une fraction de seconde. L'adrénaline ne te submerge plus : elle devient une énergie utile. Ton regard se focalise, ton corps s'organise, la prise de décision redevient fluide, évidente. L'action s'exécute sans hésitation.",28],
        ["Relâche les doigts. Intègre la certitude que ce déclencheur est actif, disponible, prêt à chaque fois que la contrainte s'élève.",16],
        ["Reprends conscience de la pièce autour de toi. Du contact de tes pieds sur le sol, de tes mains sur tes cuisses. Je vais compter de un à trois pour ramener ton corps à un niveau d'énergie optimal.",18],
        ["Un : la respiration redevient ample et dynamisante. Une énergie fraîche circule dans les bras et les jambes.",10],
        ["Deux : tu peux bouger les doigts, les chevilles, étirer doucement le dos et la nuque.",10],
        ["Trois : prends une inspiration complète, ouvre les yeux, et reviens ici et maintenant, calme et disponible.",10]]},
      {id:'h_auto_long',kind:'rel',theme:'hypno',t:"Auto-hypnose vers un état ressource, version longue",lvl:'À tester',m:['cal','eta','tens'],post:[],
       intro:"Version complète d'environ 11 minutes : fixation, induction, approfondissement lent, suggestion de l'état choisi, ancrage par une respiration et un geste, projection, retour. Cadre, voir la note de sécurité : jamais en conduisant.",
       steps:[["Choisis avant de commencer l'état que tu veux retrouver : calme, confiance, concentration. Dis-le-toi en un mot, et garde-le en tête.",18],
        ["Installe-toi confortablement, assis ou allongé. Pose les mains, les pieds. Fixe un point devant toi, toujours le même.",20],
        ["Pendant que tu regardes ce point, remarque que ta respiration se fait plus lente, plus régulière.",18],
        ["À chaque expiration, tes paupières deviennent un peu plus lourdes. Elles clignent plus lentement. Quand tu veux, laisse-les se fermer.",24],
        ["Laisse ton corps s'alourdir. Le front se détend. Les yeux. Les joues. La mâchoire. La langue se pose.",24],
        ["La détente descend dans la nuque, dans les épaules, qui s'abaissent. Elle descend dans les bras, jusqu'au bout des doigts.",26],
        ["Elle descend dans le dos, dans le ventre. Chaque expiration t'enfonce un peu plus dans le siège.",24],
        ["Elle descend dans les jambes, jusqu'aux pieds. Tout ton corps est lourd, chaud, à l'aise.",24],
        ["Tu vas maintenant descendre en toi, comme dans un escalier de dix marches. À chaque marche, tu te détends deux fois plus. Dix. Neuf. Huit.",34],
        ["Sept. Six. Cinq. Tu t'enfonces dans une détente de plus en plus profonde.",28],
        ["Quatre. Trois. Deux. Un. Tu es arrivé en bas, dans un état calme et profond, où tu es en sécurité.",30],
        ["Tu es à l'aise. Une partie de toi écoute, une autre se repose. Rien à faire, rien à réussir.",22],
        ["Dans cet état, laisse venir ton état ressource, celui que tu as choisi. Dis-toi son nom en toi.",24],
        ["Où le sens-tu dans ton corps ? Poitrine, ventre, mains, tête. Laisse-le prendre de la place.",30],
        ["Comment se manifeste-t-il ? Une chaleur, une légèreté, une solidité, une clarté. Rends-le plus net.",30],
        ["À quoi ressemble ta posture quand tu es dans cet état ? Ton regard, ton souffle, tes appuis. Laisse ton corps les prendre.",30],
        ["Maintenant, prends une respiration profonde et, en même temps, presse doucement ton pouce contre ton index. Cet état est à toi.",28],
        ["Relâche le geste et le souffle, en gardant l'état. Recommence : une respiration, pouce contre index, tout l'état est là.",30],
        ["Dis-toi : « Cet état est à moi. Je peux le retrouver quand j'en ai besoin, en prenant une respiration et en pressant mon pouce contre mon index. »",28],
        ["Vois-toi maintenant dans {{cadre}} à venir, à un moment où tu en auras besoin. Vois où tu es ({{lieu}}), qui est là.",26],
        ["Fais ton geste avec une respiration. Sens l'état arriver. Vois-toi agir avec cet état déjà présent : ce que tu fais, ta façon de bouger.",36],
        ["Observe comment la situation se déroule quand tu es dans cet état. Tout ce qui est utile reste en toi.",28],
        ["Reste encore un instant dans cet état, simplement.",24],
        ["Je vais compter de un à cinq. À cinq, tu seras complètement revenu, éveillé, plein d'énergie. Un : tu reprends conscience du corps, des appuis.",22],
        ["Deux : tu bouges les doigts, les orteils. Trois : tu respires plus largement, les sons reviennent.",20],
        ["Quatre : tu t'étires, tu te sens bien et reposé. Cinq : ouvre les yeux, bien présent, bien éveillé.",14]]},
      {id:'n_ancrage',kind:'rel',theme:'pnl',t:"Ancrage d'un état ressource (PNL)",lvl:'À tester',m:['eta','cal','conf'],post:[],
       intro:"Associer un geste discret à un état ressource revécu, puis le tester et l'utiliser avant une situation.",
       steps:[["Choisis l'état à ancrer : confiance, calme, concentration, énergie. Dis-le-toi en un mot.",12],
        ["Choisis un geste discret et facile à refaire : presser le pouce et l'index, poser la main sur le poignet.",12],
        ["Retrouve un moment précis où tu as vécu cet état. Revis-le de l'intérieur : ce que tu vois, entends, ressens.",24],
        ["Quand l'état monte, au sommet de l'intensité, fais ton geste. Garde-le quelques secondes, puis relâche.",16],
        ["Sors de la scène. Secoue les mains, respire, regarde autour de toi quelques secondes.",12],
        ["Répète : retrouve la scène, laisse l'état monter, fais le geste au sommet, relâche.",30],
        ["Sors de la scène. Pense à autre chose quelques secondes.",10],
        ["Test : fais ton geste sans repenser à la scène. Observe ce qui revient.",14],
        ["Imagine {{cadre}} à venir, à un moment où tu en auras besoin. Fais le geste juste avant, et vois-toi agir avec cet état.",22],
        ["Reviens ici. Note le geste choisi et ce que tu as ressenti au test.",10]]},
      {id:'n_ancrage_long',kind:'rel',theme:'pnl',t:"Ancrage d'un état ressource, version longue (PNL)",lvl:'À tester',m:['eta','cal','conf'],post:[],
       intro:"Quatre cycles d'ancrage avec test, puis un deuxième état empilé sur le même geste, et projection dans une situation à venir. Environ 10 minutes. Le geste est libre.",
       steps:(function(){
         var out=[["Choisis le premier état à ancrer : confiance, calme, concentration, énergie. Dis-le-toi en un mot.",14],
          ["Choisis ton geste, discret et facile à refaire n'importe où : presser deux doigts, poser la main sur le poignet, serrer légèrement le poing. Garde-le toujours le même.",20],
          ["Installe-toi, respire calmement. Fais une première fois ton geste sans état particulier, pour le repérer.",14]];
         function cycle(n,state){
           out.push(["Cycle "+n+" : retrouve un moment précis où tu as vécu cet état ("+state+"). Revis-le de l'intérieur : ce que tu vois, entends, ressens.",26]);
           out.push(["Laisse l'état monter. Quand il est à son maximum, fais ton geste et garde-le quelques secondes. Relâche.",18]);
           out.push(["Sors de la scène. Secoue les mains, respire, regarde autour de toi.",12]);
           out.push(["Test : fais ton geste sans repenser à la scène. Qu'est-ce qui revient ? Plus c'est net, mieux c'est.",16]);
         }
         for(var i=1;i<=4;i++)cycle(i,"le premier état");
         out.push(["Pense à autre chose quelques secondes. Compte à rebours de dix à un.",14]);
         out.push(["Test final : fais ton geste. Observe l'état qui revient dans le corps.",16]);
         out.push(["Empiler un deuxième état : choisis-en un autre qui te sert (par exemple calme et confiance). Dis-le-toi en un mot.",16]);
         out.push(["Retrouve un moment précis où tu as vécu ce deuxième état. Revis-le de l'intérieur.",24]);
         out.push(["Quand il est à son maximum, fais le même geste, le même, et garde-le. Relâche. Sors de la scène.",20]);
         out.push(["Recommence une fois : retrouve ce deuxième état, geste au maximum, relâche. Sors de la scène.",34]);
         out.push(["Test : fais ton geste. Sens les deux états ensemble, mélangés. Ajuste ta respiration si besoin.",20]);
         out.push(["Projection : imagine {{cadre}} à venir, à un moment où tu en auras besoin. Fais ton geste juste avant. Vois-toi agir avec ces états présents.",32]);
         out.push(["Vois-toi lors d'un moment difficile ({{err}}) : fais ton geste, respire, reviens à ton état. Vois comment tu réponds.",30]);
         out.push(["Reviens ici. Note ton geste, les états ancrés et ce que tu as ressenti au test final.",12]);
         return out})()},
      {id:'n_swish',kind:'rel',theme:'pnl',t:"Swish : remplacer une image déclenchante (PNL)",lvl:'À tester',m:['gen','eta'],post:[],
       intro:"Remplacer rapidement l'image qui déclenche un comportement ou une émotion gênants par l'image de toi tel que tu veux être.",
       steps:[["Pense à la situation gênante, à son déclencheur : l'image que tu vois juste avant que la gêne arrive.",18],
        ["Regarde cette image de déclenchement : grande, en couleurs, devant toi.",12],
        ["Fabrique maintenant l'image de toi tel que tu veux être dans cette situation : posé, efficace, sûr de toi. Rends-la attirante.",20],
        ["Vérification écologique : cette image de toi te convient-elle ? Y a-t-il quelque chose d'utile à garder ? Ajuste-la au besoin.",14],
        ["Place cette image de maîtrise en petit, sombre, dans le coin en bas à gauche de la première image.",12],
        ["Swish : en un instant, l'image de maîtrise grandit, s'éclaire et recouvre l'image de déclenchement, avec un petit bruit de souffle.",8],
        ["Ouvre les yeux ou fixe un point, une seconde. Efface l'écran.",6],
        ["Recommence : image de déclenchement, image de maîtrise en petit, swish, effacer. Fais-le plus vite.",12],
        ["Encore une fois, très rapidement.",8],["Encore une fois.",8],
        ["Teste : pense au déclencheur. Qu'est-ce qui apparaît maintenant ?",14],
        ["Reviens ici. Note ce qui a changé et ce que tu veux refaire.",10]]},
      {id:'n_swish_long',kind:'rel',theme:'pnl',t:"Swish : remplacer une image déclenchante, version longue (PNL)",lvl:'À tester',m:['gen','eta'],post:[],
       intro:"Vérification écologique, construction de l'image de maîtrise, sept swish de plus en plus rapides, test et projection. Environ 6 minutes.",
       steps:(function(){
         var out=[["Pense à la situation gênante, à son déclencheur : l'image que tu vois juste avant que la gêne arrive. Repère-la clairement.",20],
          ["Regarde cette image de déclenchement : grande, en couleurs, devant toi. Note ce que tu ressens.",16],
          ["Fabrique l'image de toi tel que tu veux être dans cette situation : posé, efficace, sûr de toi. Vois ta posture, ton visage, ce que tu fais.",26],
          ["Vérification écologique. Cette image de toi te convient-elle vraiment ? Est-ce que tu te reconnais en elle ? Y a-t-il quelque chose de positif que tu perdrais en changeant ta réaction ?",30],
          ["Si un point gêne, ajuste l'image de maîtrise pour qu'elle garde ce qui est utile. Quand elle te convient, rends-la attirante : plus lumineuse, plus proche, plus vivante.",26],
          ["Place cette image de maîtrise en petit, sombre, dans le coin en bas à gauche de l'image de déclenchement.",14]];
         [10,8,6,5,4,3,3].forEach(function(t,i){
           out.push([(i===0?"Swish 1 : l":"Swish "+(i+1)+" : l")+"'image de maîtrise grandit, s'éclaire et recouvre l'image de déclenchement, avec un bruit de souffle. Puis efface l'écran.",t+4]);
           out.push(["Regarde de nouveau l'image de déclenchement, l'image de maîtrise en petit dans le coin.",Math.max(4,t)]);
         });
         out.push(["Efface l'écran. Respire. Ouvre les yeux ou fixe un point.",10]);
         out.push(["Test : pense au déclencheur. Qu'est-ce qui apparaît maintenant ? Si l'ancienne image revient, la nouvelle vient avec ?",24]);
         out.push(["Projection : imagine {{cadre}} à venir. Vois-toi y entrer avec l'image de maîtrise déjà présente.",22]);
         out.push(["Reviens ici. Note ce qui a changé et ce que tu veux refaire.",12]);
         return out})()},
      {id:'n_sousmod',kind:'rel',theme:'pnl',t:"Sous-modalités : réduire l'impact d'une image gênante (PNL)",lvl:'À tester',m:['gen','cal'],post:[],
       intro:"Modifier la taille, la distance, la lumière et le son d'une image mentale pour diminuer la gêne ressentie.",
       steps:[["Pense à une situation qui te gêne. Laisse venir l'image.",14],
        ["Note ce qu'elle a de précis : grande ou petite, proche ou loin, en couleurs ou en noir et blanc, fixe ou animée.",20],
        ["Éloigne l'image, doucement, comme sur un écran qui recule. Observe ce qui change dans ton corps.",16],
        ["Réduis sa taille, puis fais-la passer en noir et blanc.",14],
        ["Baisse le son, ou donne aux voix un ton plus comique, plus lointain.",14],
        ["Choisis la combinaison qui t'apaise le plus. Garde-la quelques secondes.",14],
        ["Reviens à l'image d'origine. Qu'est-ce qui a changé dans ta gêne ?",14],
        ["Ouvre les yeux. Note la modification qui t'a le plus aidé.",10]]},
      {id:'n_sousmod_long',kind:'rel',theme:'pnl',t:"Sous-modalités, version longue : tester chaque réglage (PNL)",lvl:'À tester',m:['gen','cal'],post:[],
       intro:"On modifie un par un sept réglages de l'image gênante (distance, taille, couleur, luminosité, son, mouvement, cadre) en mesurant la gêne à chaque fois, puis on combine les plus efficaces. Environ 6 minutes.",
       steps:(function(){
         var out=[["Pense à une situation qui te gêne. Laisse venir l'image, comme sur un écran.",14],
          ["Donne une note de gêne de 0 à 10. Garde ce chiffre en tête.",12]];
         [["la distance","Éloigne l'image, comme sur un écran qui recule, de plus en plus loin."],["la taille","Réduis l'image, de plus en plus petite."],
          ["la couleur","Retire les couleurs : passe l'image en noir et blanc."],["la luminosité","Baisse la luminosité : l'image devient sombre, terne."],
          ["le son","Baisse le volume des sons et des voix, ou donne-leur un ton comique, lointain."],["le mouvement","Si l'image bouge, fige-la en photo. Si elle est fixe, fais-la défiler en accéléré."],
          ["le cadre","Encadre l'image dans un petit cadre épais, loin devant toi, ou vois-la sur un petit écran de télévision."]].forEach(function(x){
           out.push(["Réglage : "+x[0]+". "+x[1]+" Observe ce qui change dans ta gêne.",18]);
           out.push(["Note la gêne de 0 à 10. A-t-elle baissé, monté, ou pas bougé ? Remets ce réglage comme avant avant de passer au suivant.",12]);
         });
         out.push(["Parmi les réglages, repère les deux ou trois qui ont le plus fait baisser la gêne.",16]);
         out.push(["Combine-les : applique ensemble les réglages les plus efficaces sur l'image. Observe la gêne.",24]);
         out.push(["Garde l'image ainsi transformée quelques secondes. Puis ramène-la à son aspect d'origine : que ressens-tu maintenant ?",24]);
         out.push(["Ouvre les yeux. Note les réglages qui t'ont le plus aidé et la gêne finale.",12]);
         return out})()},
      {id:'n_sousmod_inv',kind:'rel',theme:'pnl',t:"Sous-modalités inversées : renforcer une image ressource (PNL)",lvl:'À tester',m:['eta','conf'],post:[],
       intro:"On fait l'inverse : une image ressource ou un objectif désirable est rapprochée, agrandie et rendue plus lumineuse pour augmenter son attrait et son énergie. Environ 3 minutes.",
       steps:[["Choisis une image qui te donne de la force : un moment réussi, un objectif, une version de toi à ton meilleur. Laisse-la venir.",16],
        ["Donne une note de 0 à 10 à l'énergie ou à l'envie que cette image te donne.",10],
        ["Rapproche l'image, doucement, comme un écran qui avance vers toi. Observe ce qui change.",16],
        ["Agrandis-la, de plus en plus grande, jusqu'à t'entourer.",14],
        ["Ajoute de la couleur, rends les couleurs plus vives, plus riches.",14],
        ["Augmente la luminosité : l'image devient claire, lumineuse.",14],
        ["Ajoute ou renforce les sons : une voix encourageante, une musique, un souffle. Rends-les plus présents.",16],
        ["Mets-la en mouvement, comme un film en cours. Sens l'énergie que cela donne.",14],
        ["Note de nouveau l'énergie ou l'envie, de 0 à 10. Garde les réglages qui ont le plus augmenté ce chiffre.",16],
        ["Ancre cet état avec ton geste libre, en le pressant au maximum de l'image. Relâche.",16],
        ["Ouvre les yeux. Note les réglages qui ont le mieux fonctionné pour cette image.",10]]}      ,
      {id:'r_envie',kind:'rel',theme:'envie',t:'Surfer sur l\'envie (envie de fumer, de boire, de jouer, de consulter)',lvl:'À tester',m:['env','cal'],post:['env','cal'],
       safe:"Pratique-la quand une envie monte, sans chercher à la supprimer. Si l'envie est liée à un manque physique important (alcool, opiacés), ne t'arrête pas seul : avis médical. Outil d'accompagnement, il ne remplace pas un suivi addictologique.",
       intro:"Observer une envie comme une vague qui monte, atteint un sommet et redescend, sans lui obéir ni la combattre. Trame de départ (pleine conscience et prévention de la rechute), environ 6 minutes.",
       steps:[["Installe-toi. Note l'intensité de l'envie maintenant, de 0 à 100. Respire tranquillement.",14],
        ["Nomme l'envie sans la juger : « Il y a une envie. » Où la sens-tu dans le corps ?",14],
        ["Pose l'attention sur cet endroit : gorge, ventre, mains, poitrine. Décris la sensation : chaleur, serrement, tension, vide.",18],
        ["Imagine l'envie comme une vague. Elle monte, elle grossit. Tu n'as pas à la repousser ni à lui obéir. Tu la regardes monter.",18],
        ["Respire doucement dans la sensation. À l'expiration, laisse un peu de place autour d'elle.",20],
        ["Observe ce que disent les pensées (« j'en ai besoin », « juste une fois »). Ce sont des pensées, tu peux les laisser passer comme des nuages.",18],
        ["Reste avec la vague. Si elle devient plus forte, c'est normal : elle approche de son sommet. Continue de respirer.",20],
        ["Remarque le moment où elle commence à changer : elle baisse, elle se déplace, elle s'élargit. Une envie dure en général quelques minutes.",20],
        ["Note de nouveau l'intensité de l'envie. Qu'est-ce qui a changé ?",14],
        ["Choisis une petite action alternative pour les prochaines minutes (boire un verre d'eau, marcher, appeler quelqu'un) et fais-la.",16]]},
      {id:'i_sans',kind:'img',theme:'envie',t:'Me voir tenir dans une situation à risque',lvl:'À tester',m:['env','conf'],post:['env','conf'],
       safe:"Choisis une situation à risque que tu sais gérer en partie, jamais la plus difficile pour commencer. Si l'envie devient trop forte, ouvre les yeux, respire, et arrête. Outil d'accompagnement, il ne remplace pas un suivi addictologique.",
       intro:"Répéter en imagination une situation où l'envie est forte et se voir appliquer sa réponse prévue (plan de prévention de la rechute). Environ 6 minutes.",
       steps:[["Installe-toi. Ferme les yeux. Trois respirations lentes.",14],
        ["Choisis une situation à risque que tu as notée dans ton plan : un lieu, un moment, des personnes, une émotion.",14],
        ["Note l'intensité de l'envie et ta confiance pour tenir. Garde ces chiffres.",12],
        ["@persp",12],
        ["Décris la scène au présent : l'endroit, les sons, les odeurs, qui est là, ce que tu ressens dans le corps.",18],
        ["L'envie arrive. Laisse-la monter. Qu'est-ce que tu te dis ? Quelle sensation viens-tu de remarquer ?",18],
        ["Applique la réponse que tu as prévue : surfer sur l'envie, parler à quelqu'un, changer de lieu, boire, bouger. Fais-le dans la scène, pas à pas.",25],
        ["Observe l'envie après ta réponse : elle baisse, elle bouge. Vois-toi tenir.",20],
        ["Ressens ce que tu éprouves à avoir tenu : fierté, soulagement, calme. Garde cette sensation dans le corps.",18],
        ["Reviens ici, ouvre les yeux. Sens ton poids, respire. Note l'envie et ta confiance, et ce qui t'a aidé.",14]]},
      {id:'r_inquietude',kind:'rel',theme:'apaiser',t:'Poser l\'inquiétude (prendre du recul sur un souci qui tourne)',lvl:'À tester',m:['tens','cal'],post:['tens','cal'],
       safe:"Si l'inquiétude devient un malaise important ou si des idées sombres apparaissent, ouvre les yeux, respire et arrête ; parle-en à quelqu'un. Outil d'accompagnement, il ne remplace pas un suivi.",
       intro:"Remarquer un souci qui tourne, le regarder comme une pensée et non comme un fait, et décider ce qui relève d'une action ou de l'incertitude. Trame de départ (défusion et acceptation), environ 6 minutes.",
       steps:[["Installe-toi. Respire doucement. Note ta tension et ton calme.",14],
        ["Laisse venir le souci qui tourne en ce moment. Dis-le-toi en une phrase.",14],
        ["Ajoute devant : « Je remarque que j'ai la pensée que… ». Redis la phrase en entier.",16],
        ["Imagine la pensée sur un écran, ou écrite sur une feuille qui flotte sur une rivière. Tu la regardes passer sans la suivre.",20],
        ["Demande-toi : puis-je agir sur ce souci aujourd'hui ? Si oui, quelle toute petite action ? Si non, c'est une incertitude à laisser passer.",20],
        ["Si c'est une action, décide quand tu la feras (jour et heure). Fais-la entrer dans ton agenda.",16],
        ["Si c'est une incertitude, dis-toi : « Je ne peux pas savoir. Je peux faire ce qui compte pour moi maintenant. »",18],
        ["Reviens à ta respiration. Sens l'air entrer et sortir, les pieds, le poids du corps.",20],
        ["Choisis ce qui compte pour toi dans la prochaine heure et oriente ton attention vers cela.",14],
        ["Ouvre les yeux. Note ta tension et ton calme.",10]]},
      {id:'r_lien',kind:'rel',theme:'apaiser',t:'Retrouver le lien (souvenir bienveillant d\'une personne perdue)',lvl:'À tester',m:['emo','cal'],post:['emo','cal'],
       safe:"Cet exercice peut faire monter une grande tristesse, c'est normal. Va à ton rythme ; si l'émotion est trop forte, ouvre les yeux, regarde autour de toi, respire et arrête. S'il apparaît des idées de mort, parles-en tout de suite à ton praticien ; 3114 en cas d'urgence.",
       intro:"Se relier à un souvenir chaleureux d'une personne disparue, d'une relation qui s'est terminée ou d'un lieu perdu, en gardant ce qui reste vivant. Trame de départ, environ 6 minutes. À faire en séance au début.",
       steps:[["Installe-toi. Respire doucement. Note l'intensité de l'émotion et ton calme.",14],
        ["Pense à la personne (ou à la relation, au lieu) que tu as perdue. Laisse venir un souvenir chaleureux, simple, qui te fait du bien.",20],
        ["Regarde la scène : où êtes-vous, qui est là, la lumière, les couleurs.",16],
        ["Écoute : sa voix, son rire, les bruits autour. Sens ce que tu ressentais à ce moment.",18],
        ["Repère dans ton corps où tu sens ce lien : chaleur, serrement, douceur. Laisse cette sensation exister.",18],
        ["Dis-lui dans ta tête ce que tu voudrais lui dire : un merci, un regret, une chose que tu n'as pas dite.",25],
        ["Imagine ce qu'elle te répondrait avec bienveillance. Laisse venir la réponse sans la forcer.",20],
        ["Demande-toi : qu'est-ce que je garde d'elle, de lui, de cette relation ? Une valeur, une habitude, un geste à prolonger.",20],
        ["Remercie ce souvenir. Reviens doucement à ta respiration, aux appuis du corps.",14],
        ["Ouvre les yeux. Note l'émotion et ton calme, et ce que tu veux garder.",10]]},
      {id:'i_exposition',kind:'img',theme:'phobie',t:'Exposition imaginée à une peur (palier choisi)',lvl:'À tester',m:['peur','tens','conf'],post:['peur','tens','conf'],
       safe:"Choisis un palier supportable de ta hiérarchie, jamais le plus difficile pour commencer. Reste dans la scène tant que tu le peux ; si la peur devient trop forte, ouvre les yeux, regarde autour de toi, respire lentement et arrête. Outil d'accompagnement, il ne remplace pas un avis clinique.",
       intro:"Se confronter en imagination à un palier de la hiérarchie, avec une prédiction avant et une note de peur pendant. À faire avec le praticien au début. Environ 6 minutes.",
       steps:[["Installe-toi. Ferme les yeux. Trois respirations lentes, sans chercher à te calmer à tout prix.",14],
        ["Choisis le palier de ta hiérarchie que tu vas imaginer : une situation autour de 30 à 40 sur 100.",12],
        ["Dis-toi ce que tu crains qu'il arrive dans cette scène, et à quel point tu y crois, de 0 à 100.",14],
        ["Note ton niveau de peur maintenant. Garde ce chiffre.",10],
        ["@persp",12],
        ["Décris-toi la scène au présent : le lieu, la lumière, les sons, ce qui est là.",16],
        ["Avance d'un pas vers ce qui te fait peur dans la scène. Reste présent à ce que tu ressens, sans le combattre.",20],
        ["Reste dans la scène. Observe les sensations du corps, laisse-les monter et redescendre. Pas de geste pour te rassurer.",25],
        ["Regarde ce qui se passe vraiment dans la scène. Est-ce que ce que tu craignais arrive ? Observe les faits.",18],
        ["Note ton niveau de peur. Reste encore quelques instants dans la scène.",18],
        ["Reste jusqu'à ce que la peur ait un peu baissé, ou que tu aies vu que ce que tu craignais ne se produit pas.",25],
        ["Reviens ici, ouvre les yeux. Sens ton poids, respire. Note ce que tu as appris et ce que tu as vu arriver.",14]]},
      {id:'r_tension',kind:'rel',theme:'phobie',t:'Tension appliquée (phobie du sang, des piqûres, des blessures)',lvl:'À tester',m:['tens','cal'],post:[],
       safe:"À pratiquer assis. Ne la pratique pas en cas d'hypertension ou de problème cardiaque sans avis médical. Si tu as un vertige ou une douleur, relâche et arrête. Elle sert à faire remonter la tension artérielle quand elle chute face au sang, aux piqûres ou aux blessures ; elle ne remplace pas un avis médical en cas de malaises répétés.",
       intro:"Cinq cycles : tendre tout le corps pendant 15 secondes jusqu'à sentir de la chaleur au visage, puis relâcher 30 secondes. À répéter chaque jour avant d'appliquer l'exercice face à ce qui fait peur. Environ 5 minutes.",
       steps:(function(){var o=[["Installe-toi assis, le dos soutenu. Respire normalement. Tu vas tendre les muscles sans retenir ta respiration.",14],["Je te guide pour cinq cycles. À chaque cycle : tension pendant 15 secondes, puis relâchement pendant 30 secondes.",12]];
         for(var i=1;i<=5;i++){o.push(["Cycle "+i+" : tends les bras, les épaules, le torse et les jambes en même temps, fort, sans douleur. Garde la tension jusqu'à sentir la chaleur monter au visage.",15]);o.push(["Relâche tout. Laisse la chaleur se répandre, respire calmement. Observe le changement.",30])}
         o.push(["Retour à ta respiration normale. Quand tu es face à ce qui te fait peur, tu peux faire un cycle dès que tu sens la première sensation de malaise.",14]);return o})()}
    ];
    var filterSets={},listScroll=0,runClock=0;
    function filters(){return filterSets[kind]||(filterSets[kind]={query:'',theme:'',duration:''})}
    function playedMs(){return (cur&&cur.elapsedMs||0)+(run&&!run.paused&&runClock?Date.now()-runClock:0)}
    var ov=null,mode='home',kind=null,cur=null,run=null,rec=null,info='',saveStatus='',have={},timer=0,remain=0,tStart=0,wake=null,audio=null,audioUrl='',aTick=0;
    var mr=null,chunks=[],recTick=0,recStart=0,stream=null;
    var voiceOk=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance),recOk=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
    function esc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $i(id){return ov&&ov.querySelector('#'+id)}
    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
    function fmt(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
    function findSc(id){return SC.filter(function(x){return x.id===id})[0]}
    /* Étapes d'un script avec la perspective choisie (imagerie) : les phrases « @persp » deviennent la consigne de perspective, et l'alternance ajoute deux bascules. */
    function TK(x){try{return typeof tmTok==='function'&&typeof sport==='function'?tmTok(x,sport()):x}catch(e){return x}}
    function stepsFor(sc,persp){
      var out=[];
      sc.steps.forEach(function(s,i){
        if(s[0]==='@persp'){out.push([LEAD[persp]||LEAD.int,s[1]])}
        else out.push([TK(s[0]),s[1]]);
      });
      if(sc.kind==='img'&&persp==='alt'){
        var n=out.length,a=Math.max(3,Math.floor(n*0.45)),b=Math.max(a+1,Math.floor(n*0.7));
        out.splice(b,0,[ALT_BACK,10]);out.splice(a,0,[ALT_SWITCH,12]);
      }
      return out;
    }
    function minutes(sc){var t=0;stepsFor(sc,'int').forEach(function(s){t+=s[1]});return Math.max(1,Math.round(t/60))}
    /* ---------- enregistrements de la voix (IndexedDB à part) ---------- */
    function adb(mode,fn){
      return new Promise(function(res,rej){
        var r=indexedDB.open('adnwin-imagerie',1);
        r.onupgradeneeded=function(){r.result.createObjectStore('audio')};
        r.onerror=function(){rej(r.error)};
        r.onsuccess=function(){var t=r.result.transaction('audio',mode),q=fn(t.objectStore('audio'));t.oncomplete=function(){res(q&&q.result);r.result.close()};t.onerror=function(){rej(t.error)}};
      });
    }
    function loadHave(){
      return adb('readonly',function(s){return s.getAllKeys()}).then(function(keys){have={};(keys||[]).forEach(function(k){have[k]=1});render()},function(){});
    }
    /* ---------- feuille de style ---------- */
    function css(){
      if(document.getElementById('img-css'))return;
      var st=document.createElement('style');st.id='img-css';
      st.textContent='#img{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#101820;color:#e9eef2;font-family:inherit;overflow:auto}'+
      '#img .im-panel{max-width:760px;width:100%;margin:0 auto;padding:16px 16px 40px;box-sizing:border-box}'+
      '#img h2{margin:0;font-size:19px}#img h3{margin:16px 0 6px;font-size:15px}'+
      '#img .im-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}'+
      '#img .im-note{font-size:13.5px;opacity:.8;margin:6px 0}#img .im-val{font-size:13px;opacity:.75;font-weight:400}'+
      '#img .im-chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
      '#img button,#img textarea{min-height:44px;border-radius:12px;border:1px solid #3a4b5b;background:#223040;color:#e9eef2;padding:0 14px;font:inherit;cursor:pointer}'+
      '#img textarea{width:100%;min-height:80px;padding:8px 12px;cursor:text;box-sizing:border-box}'+
      '#img button.on{background:#256a9c;border-color:#256a9c;color:#fff}#img button.go{background:#2e7d4f;border-color:#2e7d4f;color:#fff;font-weight:700;min-width:140px}'+
      '#img button:disabled{opacity:.5;cursor:default}'+
      '#img .im-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}@media(max-width:560px){#img .im-cards{grid-template-columns:1fr}}'+
      '#img .im-card{display:flex;flex-direction:column;gap:6px;text-align:left;padding:16px;min-height:120px;height:auto}#img .im-card b{font-size:17px}#img .im-card span{font-size:14px;opacity:.85;line-height:1.35}'+
      '#img .im-ex{display:block;width:100%;text-align:left;margin:4px 0;padding:8px 14px;min-height:48px;height:auto}'+
      '#img .im-script{margin:6px 0 12px}#img .im-script .im-chips{margin:4px 0 0 4px}'+
      '#img .im-lvl{display:inline-block;font-size:11px;padding:1px 8px;border-radius:9px;background:#3a4b5b;margin-left:6px;vertical-align:middle}'+
      '#img .im-row{margin:10px 0}#img .im-row>b{display:block;font-size:13px;opacity:.85;margin-bottom:4px;font-weight:600}#img input[type=range]{width:100%;min-height:32px}'+
      '#img .im-steps{margin:6px 0 0;padding-left:22px}#img .im-steps li{margin:6px 0;font-size:15px;line-height:1.4}'+
      '#img table{border-collapse:collapse;width:100%;font-size:13.5px}#img td,#img th{border-bottom:1px solid #2b3a48;padding:4px 6px;text-align:left}'+
      '#img .im-run{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:22px;padding:24px 20px;text-align:center}'+
      '#img .im-count{font-size:14px;opacity:.7}#img .im-text{font-size:clamp(22px,4.6vw,34px);line-height:1.35;max-width:780px}'+
      '#img .im-bar{width:min(520px,80vw);height:4px;background:#2b3a48;border-radius:2px;overflow:hidden}'+
      '#img .im-bar i{display:block;height:100%;width:100%;background:#4cc9f0;transform-origin:left;animation:imgbar linear forwards}@keyframes imgbar{from{transform:scaleX(0)}to{transform:scaleX(1)}}'+
      '@media(prefers-reduced-motion:reduce){#img .im-bar i{animation:none;transform:none}}';
      document.head.appendChild(st);
    }
    /* ---------- rendu ---------- */
    function state(){
      var scripts=kind?SC.filter(function(x){return x.kind===kind}).map(function(x){return {id:x.id,kind:x.kind,theme:x.theme,t:TK(x.t),lvl:x.lvl,intro:TK(x.intro),m:x.m,post:x.post,count:stepsFor(x,'int').length,minutes:minutes(x)}}):[];
      var hist=(store.__imagerie||[]).filter(function(h){return !h.deleted}).slice().reverse().map(function(h){return {id:h.id,date:h.date,title:h.title,kind:h.kind,persp:h.persp||'',pre:h.pre||{},after:h.after||{},note:h.note,completed:h.completed,reached:h.reached,durationSeconds:h.durationSeconds}});
      var c=null;
      if(cur)c={script:{id:cur.sc.id,kind:cur.sc.kind,theme:cur.sc.theme,t:TK(cur.sc.t),lvl:cur.sc.lvl,intro:TK(cur.sc.intro),m:cur.sc.m,post:cur.sc.post,count:0,minutes:0},persp:cur.persp,pre:cur.pre,after:cur.after,note:cur.note,completed:cur.completed,reached:cur.reached,duration:fmt(cur.durationSeconds||0),steps:cur.steps.map(function(s){return s[0]})};
      if(run&&!run.audio){var left=Math.max(0,remain-(run.paused?0:Date.now()-tStart))/1000;run.remainingPercent=Math.max(0,Math.min(100,left/run.secs*100));cur.steps.slice(run.idx+1).forEach(function(x){left+=x[1]/PREF.speed});run.remaining=fmt(Math.ceil(left))}
      return {mode:mode,kind:kind,filters:filters(),kinds:KINDS,themes:kind?THEMES[kind]:{},scripts:scripts,have:Object.keys(have),metrics:MS,perspectives:PERSP,cur:c,run:run,rec:rec,speed:PREF.speed,voice:PREF.voice,voiceOk:voiceOk,recOk:recOk,history:hist,dossier:dossier(),safe:cur&&cur.sc.safe?cur.sc.safe:cur&&cur.sc.kind==='img'?SAFE_IMG:cur&&cur.sc.kind==='rel'?SAFE_REL:SAFE_VIS,info:info,saveStatus:saveStatus,onChange:onChange};
    }
    function render(){var h=$i('im-host');if(!h)return;window.ADNReact.imageryPanel(h,{state:state()})}
    function onChange(key,val){
      if(key.indexOf('filter:')===0){filters()[key.slice(7)]=String(val);render();return}
      if(!cur)return;
      if(key.indexOf('clear:')===0){var z=key.split(':');delete cur[z[1]][z[2]];render();return}
      if(key==='note')cur.note=String(val);
      else{var p=key.split(':');(p[0]==='pre'?cur.pre:cur.after)[p[1]]=+val}
      render();
    }
    function setMode(m){if(mode==='list'&&ov)listScroll=ov.scrollTop;mode=m;info='';saveStatus='';render();requestAnimationFrame(function(){if(ov)ov.scrollTop=m==='list'?listScroll:0})}
    /* ---------- lecture ---------- */
    function stopSpeech(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
    function speak(t){
      if(!PREF.voice||!voiceOk)return;
      try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=0.9*Math.min(1.1,Math.max(0.8,PREF.speed<1?0.9:PREF.speed>1?1.1:1));speechSynthesis.speak(u)}catch(e){}
    }
    function clearTimer(){if(timer){clearTimeout(timer);timer=0}}
    function showStep(i){
      var st=cur.steps;if(i<0)i=0;
      if(i>=st.length){endRun(true);return}
      if(run){cur.elapsedMs=playedMs()}runClock=Date.now();
      var secs=Math.round(st[i][1]/PREF.speed*10)/10;
      run={idx:i,total:st.length,text:st[i][0],secs:secs,paused:false,audio:false,elapsed:''};
      remain=secs*1000;tStart=Date.now();clearTimer();timer=setTimeout(function(){showStep(i+1)},remain);
      speak(st[i][0]);render();
    }
    function wakeOn(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){wake=w}).catch(function(){})}catch(e){}}
    function wakeOff(){try{if(wake){wake.release();wake=null}}catch(e){}}
    function startRun(){
      mode='run';info='';cur.elapsedMs=0;runClock=Date.now();wakeOn();
      if(have[cur.sc.id]){
        adb('readonly',function(s){return s.get(cur.sc.id)}).then(function(rec0){
          if(!rec0||!rec0.blob){showStep(0);return}
          audioUrl=URL.createObjectURL(rec0.blob);audio=new Audio(audioUrl);
          run={idx:0,total:1,text:'',secs:0,paused:false,audio:true,elapsed:'0:00'};
          audio.onended=function(){endRun(true)};
          audio.play().then(function(){render();aTick=setInterval(function(){if(audio&&run){run.elapsed=fmt(audio.currentTime)+(isFinite(audio.duration)?' / '+fmt(audio.duration):'');render()}},1000)},function(){info="Lecture impossible : touche l'écran puis recommence.";mode='pre';freeAudio();render()});
        },function(){showStep(0)});
      }else {showStep(0);aTick=setInterval(render,1000)};
    }
    function freeAudio(){
      if(aTick){clearInterval(aTick);aTick=0}
      if(audio){try{audio.pause()}catch(e){}audio=null}
      if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl=''}
    }
    function stopRun(){clearTimer();stopSpeech();freeAudio();wakeOff();run=null}
    function endRun(completed){cur.durationSeconds=Math.round(playedMs()/1000);cur.completed=!!completed;cur.reached=run?(run.audio?(completed?cur.steps.length:0):run.idx+1):0;stopRun();mode='post';cur.after={};render();if(ov)ov.scrollTop=0}
    function pauseRun(){
      if(!run)return;
      cur.elapsedMs=playedMs();runClock=run.paused?Date.now():0;
      if(run.audio&&audio){if(run.paused){audio.play();run.paused=false}else{audio.pause();run.paused=true}render();return}
      if(run.paused){run.paused=false;tStart=Date.now();clearTimer();var i=run.idx;timer=setTimeout(function(){showStep(i+1)},remain);try{if(PREF.voice&&window.speechSynthesis)speechSynthesis.resume()}catch(e){}}
      else{run.paused=true;remain=Math.max(300,remain-(Date.now()-tStart));clearTimer();try{if(window.speechSynthesis)speechSynthesis.pause()}catch(e){}}
      render();
    }
    /* ---------- enregistrement de la voix ---------- */
    function recDraw(){if(rec){rec.secs=fmt((Date.now()-recStart)/1000)}render()}
    function recStartF(){
      if(rec&&rec.url){URL.revokeObjectURL(rec.url)}
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
        stream=s;chunks=[];mr=new MediaRecorder(s);
        mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
        mr.onstop=function(){
          clearInterval(recTick);recTick=0;try{stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
          var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});rec={state:'review',secs:'',url:URL.createObjectURL(blob),blob:blob};render();
        };
        mr.start();recStart=Date.now();rec={state:'rec',secs:'0:00',url:''};recTick=setInterval(recDraw,500);render();
      },function(){info="Micro indisponible : autorise l'accès au micro dans le navigateur.";render()});
    }
    function recStop(){if(mr&&mr.state!=='inactive')mr.stop()}
    function recCleanup(){
      try{if(mr&&mr.state!=='inactive'){mr.onstop=null;mr.stop()}}catch(e){}
      if(recTick){clearInterval(recTick);recTick=0}
      try{if(stream)stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
      if(rec&&rec.url)URL.revokeObjectURL(rec.url);rec=null;mr=null;stream=null;
    }
    /* ---------- actions ---------- */
    function summaryText(){
      var c=cur,L=[c.sc.t+' · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')+(c.sc.kind==='img'?' · perspective : '+(PERSP.filter(function(p){return p[0]===c.persp})[0]||['',''])[1].toLowerCase():'')];
      L.push((c.completed?'Exercice terminé':'Exercice interrompu')+' · étape '+c.reached+' sur '+c.steps.length+' · durée active '+fmt(c.durationSeconds||0));
      c.sc.m.concat(c.sc.post).forEach(function(k){L.push(MS[k][0]+' : avant '+(c.pre[k]!==undefined?c.pre[k]:'Non renseigné')+' ; après '+(c.after[k]!==undefined?c.after[k]:'Non renseigné'))});
      if(c.note)L.push('Note : '+c.note);
      return L.join('\n');
    }
    window.imgMd=function(x){
      var pre=x.pre||{},af=x.after||{},L=['**'+String(x.title||'Imagerie').replace(/\*/g,'')+'**'];
      Array.from(new Set(Object.keys(pre).concat(Object.keys(af)))).forEach(function(k){if(MS[k])L.push('- '+MS[k][0]+' : avant '+(pre[k]!==undefined?pre[k]:'Non renseigné')+' ; après '+(af[k]!==undefined?af[k]:'–'))});
      if(x.note)L.push('- '+x.note);
      return L.join('\n');
    };
    function onClick(e){
      var t=e.target.closest('button');if(!t)return;
      if(t.id==='im-quit'){close();return}
      if(t.dataset.imKind){kind=t.dataset.imKind;setMode('list');return}
      if(t.dataset.imSc){
        var sc=findSc(t.dataset.imSc);if(!sc)return;
        cur={sc:sc,persp:'int',pre:{},after:{},note:'',steps:stepsFor(sc,'int')};
        setMode('pre');return;
      }
      if(t.dataset.imPersp){cur.persp=t.dataset.imPersp;cur.steps=stepsFor(cur.sc,cur.persp);render();return}
      if(t.dataset.imSpeed){PREF.speed=+t.dataset.imSpeed;savePref();render();return}
      if(t.dataset.imRec){
        var s2=findSc(t.dataset.imRec);if(!s2)return;
        cur={sc:s2,persp:'int',pre:{},after:{},note:'',steps:stepsFor(s2,'int')};rec={state:'idle',secs:'',url:''};setMode('rec');return;
      }
      if(t.dataset.imDel){
        var h=(store.__imagerie||[]).filter(function(x){return x.id===t.dataset.imDel})[0];
        if(h){h.deleted=true;h.upd=new Date().toISOString();saveStore();render()}return;
      }
      var a=t.dataset.imA;if(!a)return;
      if(a==='filters-clear'){filterSets[kind]={query:'',theme:'',duration:''};render();return}
      if(a==='home'){recCleanup();stopRun();cur=null;kind=null;setMode('home')}
      else if(a==='hist')setMode('hist');
      else if(a==='back'){recCleanup();cur=null;setMode('list')}
      else if(a==='voice'){PREF.voice=!PREF.voice;savePref();render()}
      else if(a==='start')startRun();
      else if(a==='pause')pauseRun();
      else if(a==='prev'){if(run&&!run.audio)showStep(run.idx-1)}
      else if(a==='next'){if(run&&!run.audio)showStep(run.idx+1)}
      else if(a==='stop')endRun(false);
      else if(a==='finish')setMode('done');
      else if(a==='copy'){var tx=summaryText();try{navigator.clipboard.writeText(tx).then(function(){saveStatus='Résumé copié.';render()},function(){saveStatus='Copie impossible.';render()})}catch(er){saveStatus='Copie impossible.';render()}}
      else if(a==='save'){
        if(!dossier()){saveStatus="Aucun dossier ouvert : ouvre ou crée la personne avant d'enregistrer.";render();return}
        var now=new Date().toISOString();
        (store.__imagerie=store.__imagerie||[]).push({id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:now,upd:now,date:now.slice(0,10),sc:cur.sc.id,kind:cur.sc.kind,title:cur.sc.t,persp:cur.sc.kind==='img'?cur.persp:'',pre:JSON.parse(JSON.stringify(cur.pre)),after:JSON.parse(JSON.stringify(cur.after)),note:cur.note,completed:!!cur.completed,reached:cur.reached,durationSeconds:cur.durationSeconds});
        saveStore();saveStatus='Enregistré dans le dossier de '+dossier()+'.';render();
      }
      else if(a==='rec-start')recStartF();
      else if(a==='rec-stop')recStop();
      else if(a==='rec-save'){
        if(!rec||!rec.blob)return;
        var id=cur.sc.id,bl=rec.blob;
        adb('readwrite',function(s){return s.put({blob:bl,at:Date.now()},id)}).then(function(){have[id]=1;rec={state:'idle',secs:'',url:''};info='Enregistrement gardé sur cet appareil.';render()},function(){info="Enregistrement impossible : stockage de l'appareil refusé.";render()});
      }
      else if(a==='rec-del'){
        var id2=cur.sc.id;
        adb('readwrite',function(s){return s.delete(id2)}).then(function(){delete have[id2];info='Enregistrement supprimé.';render()});
      }
    }
    function onKey(e){if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape')close();else if(e.key===' '&&run){e.preventDefault();pauseRun()}}
    function onVis(){if(document.hidden&&run&&!run.audio&&!run.paused)pauseRun()}
    function close(){
      stopRun();recCleanup();
      if(ov){window.ADNReact.release(ov.querySelector('#im-host'));ov.remove();ov=null}
      document.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVis);
    }
    function open(){
      if(ov)return;css();mode='home';kind=null;cur=null;info='';saveStatus='';
      ov=document.createElement('div');ov.id='img';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Imagerie et visualisation');
      var host=document.createElement('div');host.id='im-host';host.style.display='contents';ov.appendChild(host);document.body.appendChild(ov);
      ov.addEventListener('click',onClick);document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onVis);
      render();loadHave();
    }
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-img]');if(b){e.preventDefault();open()}});
    window.imgOpen=open;
  })();
