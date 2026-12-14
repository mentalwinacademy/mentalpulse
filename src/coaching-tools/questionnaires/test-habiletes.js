  /* =====================================================================
     TEST : PROFIL DES HABILETÉS MENTALES (outil unique, trois versions : courte 18, standard 30, complète 83 questions)
     Base : questionnaire d'habiletés mentales en 6 dimensions (UMSAT-6, Huyghe, CC BY-NC-SA 4.0), complété par les dimensions
     de l'OMSAT (confiance, engagement, contrôle de la peur, pratique mentale) et du TOPS compétition (dialogue interne,
     contrôle émotionnel, automaticité, pensées négatives). Licences détenues par Darius. Aucune source n'est affichée à l'athlète.
     L'ordre des questions est volontairement mélangé : les noms de dimensions ne sont montrés que dans les résultats.
     Seuils (fort >= 7, à travailler <= 4 sur 10) : choix de l'appli, pas ceux des outils d'origine. Deux items UMSAT (u4, u19) affichés mais non notés.
     Pensées négatives : sens inversé par rapport au TOPS d'origine pour que 10 = bien maîtrisé sur toutes les dimensions.
     ===================================================================== */
  (function(){
    var AGR=['pas du tout d\'accord','pas d\'accord','pas vraiment d\'accord','ni oui ni non','plutôt d\'accord','d\'accord','tout à fait d\'accord'];
    var FREQ=['jamais','rarement','quelques fois','souvent','toujours'];
    /* [id, dimension, texte, inversé] */
    var U=[
      ['u1','conc',"Je peux maintenir ma concentration toute la durée d'un entraînement ou d'une compétition."],
      ['u2','act',"Je peux facilement augmenter mon niveau d'activation si nécessaire (même fatigué)."],
      ['u3','img',"Je peux créer facilement des images dans ma tête ({{img}})."],
      ['u4',null,"En compétition, je m'inquiète des risques de blessures et des conséquences négatives pour moi."],
      ['u5','rec',"En compétition, je peux facilement relâcher des tensions musculaires (avant ou après un geste technique par exemple)."],
      ['u6','anx',"Avant ou pendant une compétition, je sens mon corps tendu, mes mains moites et/ou l'estomac lourd.",1],
      ['u7','conc',"En entraînement ou en compétition, je focalise parfois sur {{err}} ou un imprévu et perds alors mes automatismes.",1],
      ['u8','act',"Je connais les sensations et/ou le mental qui correspondent à mon niveau d'activation optimal."],
      ['u9','anx',"Avant ou pendant une épreuve, je m'inquiète souvent des conséquences de mauvais résultats ou de gestes imparfaits.",1],
      ['u10','img',"Mes visualisations mentales sont quotidiennes ou planifiées."],
      ['u11','plan',"J'organise mes entraînements avec des objectifs réalisables de difficulté progressive."],
      ['u12','rec',"La compétition terminée, j'arrive le soir à relâcher mon corps, m'alimenter et/ou m'endormir."],
      ['u13','conc',"J'ai du mal à réengager ma concentration après une distraction ou un événement imprévu.",1],
      ['u14','act',"Je peux augmenter ou réduire mon degré d'activation selon les besoins ou moments d'une compétition."],
      ['u15','anx',"Je trouve que mes sensations et/ou mes pensées sont très différentes en compétition par rapport à l'entraînement.",1],
      ['u16','rec',"Pour me détendre, je laisse mon esprit vagabonder sur des souvenirs agréables ou je fais des choses éloignées de mon sport."],
      ['u17','img',"Je me parle à moi-même (discours intérieur) pour réguler mon stress, ma concentration et/ou ma motivation."],
      ['u18','plan',"Je planifie une série de choses à faire ou à penser avant ou pendant une compétition."],
      ['u19',null,"Dans mon sport, les encouragements, les récompenses ou la peur de décevoir boostent le plus ma motivation."],
      ['u20','plan',"Je peux facilement adapter mes entraînements si je ressens une fatigue persistante (>72 heures)."],
      ['u21','conc',"J'estime que dans ma discipline, la concentration est un élément clé de la performance."],
      ['u22','img',"Je peux ressentir {{ress}}."],
      ['u23','plan',"Je planifie mes entraînements et mes périodes de repos avec le même soin."],
      ['u24','rec',"En déplacement, je respecte une routine pour facilement m'endormir (réduction des écrans, qualité des repas, etc.)."],
      ['u25','act',"Dans mon sport, mon accomplissement personnel et le plaisir {{plaisir}} sont les moteurs les plus puissants de ma motivation."],
      ['u26','anx',"Je peux distinguer dans mon corps les sensations liées à une émotion et celles qui sont juste liées à l'effort."],
      ['u27','conc',"Je déplace facilement mon attention vers mes sensations ou vers les éléments extérieurs selon le(s) besoin(s) {{jeu}}."],
      ['u28','img',"Je mime {{mime}} ou fais des visualisations mentales pour préparer une performance."],
      ['u29','rec',"Immobilisé par une blessure, je maintiens mon agilité avec le mime, l'observation d'actions et/ou l'imagerie mentale."],
      ['u30','plan',"J'utilise des rituels de pré-compétition ou des routines de performance pour booster ma confiance et/ou ma concentration{{rit}}."]
    ];
    var O=[
      ['o2','conf',"Je peux réussir dans mon sport même si je rencontre des obstacles."],
      ['o4','peur',"Je n'ai peur de rien quand je pratique mon sport."],
      ['o7','eng',"Dans mon sport, je suis déterminé à tout faire pour réussir."],
      ['o12','conf',"J'ai confiance même dans les moments difficiles."],
      ['o13','prat',"Je n'utilise pas d'images mentales pour pratiquer mon sport.",1],
      ['o16','peur',"J'ai peur de faire des erreurs quand je m'entraîne.",1],
      ['o17','eng',"Je suis décidé à m'investir pour devenir un athlète de haut niveau."],
      ['o21','prat',"Je m'entraîne dans ma tête en imaginant des mouvements bien réussis."],
      ['o24','peur',"J'ai peur de perdre en compétition.",1],
      ['o28','conf',"Je ne suis pas sûr de réussir dans mon sport.",1],
      ['o30','eng',"Je ne suis pas prêt à faire des sacrifices pour réussir dans mon sport.",1],
      ['o35','prat',"Je pratique mon sport dans ma tête."],
      ['o39','eng',"Je suis déterminé à travailler dans mon sport pour m'améliorer."],
      ['o43','peur',"J'ai peur de décevoir les autres.",1],
      ['o45','prat',"Je m'entraîne en imaginant des situations de compétition."],
      ['o48','conf',"Je suis confiant dans mes capacités à réaliser une performance."]
    ];
    var T=[
      ['t9','neg',"Mon discours intérieur en compétition est négatif.",1],
      ['t11','auto',"Je réalise ma performance en compétition sans réfléchir de manière consciente à son exécution."],
      ['t14','neg',"Pendant la compétition, j'ai des pensées d'échec.",1],
      ['t21','dial',"J'ai des mots ou des phrases clefs spécifiques que je me dis à moi-même pour m'aider dans la réalisation de ma performance pendant la compétition."],
      ['t24','emo',"Quand je fais une erreur en compétition, j'éprouve des difficultés à retrouver ma concentration.",1],
      ['t30','auto',"Pendant la compétition, je réalise ma performance en « pilote » automatique."],
      ['t31','emo',"Quand quelque chose me contrarie en compétition, la réalisation de ma performance en souffre.",1],
      ['t32','neg',"Je maintiens mes pensées positives pendant les compétitions."],
      ['t33','dial',"Je me parle à moi-même pour m'aider dans la réalisation de ma performance en compétition."],
      ['t36','dial',"Je gère mon discours interne de manière efficace pendant la compétition."],
      ['t41','auto',"Pendant la compétition, je ne réfléchis pas trop à l'exécution de ma performance… je la laisse simplement s'effectuer."],
      ['t54','auto',"Pendant la compétition, je réalise ma performance de manière instinctive avec peu d'effort conscient."],
      ['t56','neg',"Pendant une compétition, j'imagine me planter.",1],
      ['t57','dial',"Je me parle à moi-même de manière positive pour tirer le meilleur des compétitions."],
      ['t62','emo',"Mes émotions m'empêchent d'exprimer mon meilleur niveau de performance en compétition.",1],
      ['t63','emo',"Mes émotions deviennent hors contrôle sous la pression de la compétition.",1]
    ];
    var DIMS=[
      ['conc','Concentration','Concentration'],['img','Imagerie mentale','Imagerie'],['plan','Planification','Planification'],
      ['act','Activation','Activation'],['anx',"Gestion de l'anxiété précompétitive",'Anxiété'],['rec','Récupération','Récupération'],
      ['conf','Confiance','Confiance'],['eng','Engagement','Engagement'],['peur','Contrôle de la peur','Peur'],['prat','Pratique mentale','Pratique'],
      ['but','Objectifs','Objectifs'],['relax','Relaxation','Relaxation'],['recent','Recentrage','Recentrage'],['dial','Dialogue interne','Dialogue'],['emo','Contrôle émotionnel','Émotions'],['auto','Automaticité','Automaticité'],['mot','Motivation et plaisir','Motivation'],['acc','Accepter et agir','Acceptation'],['neg','Maîtrise des pensées négatives','Pensées nég.']
    ];
    var CATS={conf:'base',eng:'base',plan:'base',but:'base',relax:'psy',recent:'cog',anx:'psy',peur:'psy',act:'psy',emo:'psy',rec:'psy',conc:'cog',img:'cog',prat:'cog',dial:'cog',auto:'cog',mot:'base',neg:'cog',acc:'psy'};
    var CAB={
 "n16": "Je m'investis d'abord parce que j'y prends du plaisir.",
 "n17": "Je me sens libre de choisir comment je m'organise et me prépare.",
 "n20": "Je sais pourquoi je fais cet effort, au-delà du résultat.",
 "n22": "Je peux agir avec ma nervosité sans chercher à la faire disparaître.",
 "n24": "Je fais ce qui compte pour moi dans mon activité, même quand je ne me sens pas bien.",
 "n26": "J'accepte d'avoir des émotions désagréables dans les situations à enjeu sans qu'elles décident de ce que je fais.",
 "u1": "Je peux maintenir ma concentration pendant toute la durée d'une activité ou d'une situation à enjeu.",
 "u4": "En situation à enjeu, je m'inquiète des risques de blessure et des conséquences négatives pour moi.",
 "u5": "En situation à enjeu, je peux facilement relâcher des tensions musculaires (avant ou après une action importante par exemple).",
 "u6": "Avant ou pendant une situation à enjeu, je sens mon corps tendu, mes mains moites et/ou l'estomac lourd.",
 "u7": "Dans ma pratique ou en situation à enjeu, je focalise parfois sur {{err}} ou un imprévu et perds alors mes automatismes.",
 "u9": "Avant ou pendant une échéance, je m'inquiète souvent des conséquences de mauvais résultats ou de gestes imparfaits.",
 "u11": "J'organise ma préparation avec des objectifs réalisables de difficulté progressive.",
 "u12": "Une fois la situation à enjeu terminée, j'arrive le soir à relâcher mon corps, m'alimenter et/ou m'endormir.",
 "u14": "Je peux augmenter ou réduire mon degré d'activation selon les besoins ou moments d'une situation à enjeu.",
 "u15": "Je trouve que mes sensations et/ou mes pensées sont très différentes en situation à enjeu par rapport à d'habitude.",
 "u16": "Pour me détendre, je laisse mon esprit vagabonder sur des souvenirs agréables ou je fais des choses éloignées de mon activité principale.",
 "u18": "Je planifie une série de choses à faire ou à penser avant ou pendant une situation à enjeu.",
 "u19": "Dans mon activité, les encouragements, les récompenses ou la peur de décevoir boostent le plus ma motivation.",
 "u20": "Je peux facilement adapter ma préparation si je ressens une fatigue persistante (>72 heures).",
 "u21": "J'estime que dans mon activité, la concentration est un élément clé de la réussite.",
 "u23": "Je planifie mes périodes d'effort et mes périodes de repos avec le même soin.",
 "u25": "Dans mon activité, mon accomplissement personnel et le plaisir d'agir sont les moteurs les plus puissants de ma motivation.",
 "u30": "J'utilise des rituels avant une échéance ou des routines de performance pour booster ma confiance et/ou ma concentration.",
 "o2": "Je peux réussir dans mon activité même si je rencontre des obstacles.",
 "o4": "Je n'ai peur de rien quand je pratique mon activité.",
 "o7": "Dans mon activité, je suis déterminé à tout faire pour réussir.",
 "o13": "Je n'utilise pas d'images mentales pour pratiquer mon activité.",
 "o16": "J'ai peur de faire des erreurs quand je me prépare.",
 "o17": "Je suis décidé à m'investir pour atteindre un haut niveau dans mon activité.",
 "o21": "Je m'entraîne dans ma tête en imaginant des mouvements ou des actions bien réussis.",
 "o24": "J'ai peur d'échouer dans une situation à enjeu.",
 "o28": "Je ne suis pas sûr de réussir dans mon activité.",
 "o30": "Je ne suis pas prêt à faire des sacrifices pour réussir dans mon activité.",
 "o35": "Je pratique mon activité dans ma tête.",
 "o39": "Je suis déterminé à travailler dans mon activité pour m'améliorer.",
 "o45": "Je m'entraîne en imaginant des situations à enjeu.",
 "t9": "Mon discours intérieur en situation à enjeu est négatif.",
 "t11": "Je réalise ma performance en situation à enjeu sans réfléchir de manière consciente à son exécution.",
 "t14": "Pendant une situation à enjeu, j'ai des pensées d'échec.",
 "t21": "J'ai des mots ou des phrases clefs spécifiques que je me dis à moi-même pour m'aider dans la réalisation de ma performance pendant une situation à enjeu.",
 "t24": "Quand je fais une erreur en situation à enjeu, j'éprouve des difficultés à retrouver ma concentration.",
 "t30": "Pendant une situation à enjeu, je réalise ma performance en « pilote » automatique.",
 "t31": "Quand quelque chose me contrarie en situation à enjeu, la réalisation de ma performance en souffre.",
 "t32": "Je maintiens mes pensées positives pendant les situations à enjeu.",
 "t33": "Je me parle à moi-même pour m'aider dans la réalisation de ma performance en situation à enjeu.",
 "t36": "Je gère mon discours interne de manière efficace pendant une situation à enjeu.",
 "t41": "Pendant une situation à enjeu, je ne réfléchis pas trop à l'exécution de ma performance… je la laisse simplement s'effectuer.",
 "t54": "Pendant une situation à enjeu, je réalise ma performance de manière instinctive avec peu d'effort conscient.",
 "t56": "Pendant une situation à enjeu, j'imagine me planter.",
 "t57": "Je me parle à moi-même de manière positive pour tirer le meilleur des situations à enjeu.",
 "t62": "Mes émotions m'empêchent d'exprimer mon meilleur niveau de performance en situation à enjeu.",
 "t63": "Mes émotions deviennent hors contrôle sous la pression d'une situation à enjeu."
};
    /* compléments (version complète) : objectifs, relaxation, recentrage, réaction au stress (items originaux, rattachés à emo pour le stress) */
    var N=[
      ['n1','but',"Je me fixe des objectifs précis, que je peux mesurer."],
      ['n2','but',"Mes objectifs sont assez difficiles pour me stimuler, mais atteignables."],
      ['n3','but',"Je vérifie régulièrement où j'en suis par rapport à mes objectifs."],
      ['n4','but',"Quand je n'atteins pas un objectif, je l'ajuste au lieu de l'abandonner."],
      ['n5','relax',"Je sais me détendre volontairement quand je le décide."],
      ['n6','relax',"Avant {{cadre}}, je sais utiliser ma respiration pour me calmer."],
      ['n7','relax',"Je repère vite les tensions dans mon corps et je peux les relâcher."],
      ['n8','relax',"Même en essayant, j'ai du mal à me détendre quand je suis sous pression.",1],
      ['n9','recent',"Quand quelque chose autour de moi me distrait, je reviens vite à l'essentiel."],
      ['n10','recent',"Après {{err}}, je retrouve vite mon attention sur ce que je dois faire maintenant."],
      ['n11','recent',"J'ai un repère (un mot, un geste, une respiration) qui me ramène au moment présent."],
      ['n12','recent',"Une interruption ou un parasite me fait perdre le fil pendant longtemps.",1],
      ['n13','emo',"Quand le stress monte, je remarque ce qui change en moi avant d'être submergé."],
      ['n14','emo',"Sous pression, mes réactions (colère, agitation, blocage) prennent le dessus sur moi.",1],
      ['n15','emo',"Après un moment de stress intense, je retrouve vite mon calme."],
      ['n16','mot',"Je m'investis d'abord parce que j'y prends du plaisir."],
      ['n17','mot',"Je me sens libre de choisir comment je m'entraîne et me prépare."],
      ['n18','mot',"Je sens que je progresse et que je deviens plus compétent dans ce que je fais."],
      ['n19','mot',"Je continue surtout pour faire plaisir aux autres ou éviter leurs reproches.",1],
      ['n20','mot',"Je sais pourquoi je fais cet effort, au-delà du résultat."],
      ['n21','mot',"Quand c'est difficile, je garde l'envie de continuer."],
      /* 5.12.124 (veille de décembre, validé par Darius) : « Accepter et agir », approches par l'acceptation (MAC, ACT), à côté des dimensions de contrôle */
      ['n22','acc',"Je peux jouer avec ma nervosité sans chercher à la faire disparaître."],
      ['n23','acc',"Quand une pensée gênante arrive pendant l'action, je la laisse passer et je reviens à ce que j'ai à faire."],
      ['n24','acc',"Je fais ce qui compte pour moi dans mon sport, même quand je ne me sens pas bien."],
      ['n25','acc',"Je dépense beaucoup d'énergie à essayer de ne plus avoir peur ou de ne plus penser à l'enjeu.",1],
      ['n26','acc',"J'accepte d'avoir des émotions désagréables en compétition sans qu'elles décident de mon jeu."]
    ];
    var n=0;
    function mk(row,scaleTitle,low,high,sc){
      n++;
      var it={id:row[0],code:String(n),label:'Question '+n,short:'Q'+n,prompt:CAB[row[0]]?{base:row[2],cabinet:CAB[row[0]], coach: CAB[row[0]]}:row[2],hasText:false,scaleTitle:scaleTitle,low:low,high:high};
      if(row[1])it.dim=row[1];else it.unscored=true;
      if(row[3])it.inverted=true;
      if(sc)it.scale=sc;
      return it;
    }
    var p1=U.map(function(r){return mk(r,"Ton degré d'accord",AGR[0],AGR[6])});
    var p2=O.concat(N).map(function(r){return mk(r,"Ton degré d'accord",AGR[0],AGR[6])});
    var p3=T.map(function(r){return mk(r,"À quelle fréquence",FREQ[0],FREQ[4],{min:1,max:5})});
    var SF18=['u1','u2','u3','u11','u5','u6','u7','u8','u9','u10','u20','u12','u13','u14','u15','u16','u17','u18'];
    var LF30=U.map(function(r){return r[0]});
    var ALL=LF30.concat(O.map(function(r){return r[0]}),N.map(function(r){return r[0]}),T.map(function(r){return r[0]}));
    TM.register({
      id:'habiletes',
      title:'Profil des habiletés mentales',
      subtitle:'Concentration, imagerie, anxiété, confiance, engagement…',
      description:'Un profil de 19 habiletés mentales, en trois versions : courte (18 questions), standard (30) ou complète (88).',
      duration:'5 à 20 min selon la version',
      instructions:'Réponds spontanément, en pensant à ta pratique habituelle. Il n\'y a pas de bonne ou de mauvaise réponse.',
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:'10 = habileté bien maîtrisée, y compris pour l\'anxiété, la peur et les pensées négatives',
      aiContext:"Profil d'habiletés mentales : questions fermées, sans texte libre, regroupées en dimensions (concentration, imagerie, planification, activation, gestion de l'anxiété précompétitive, récupération, et en version complète objectifs, relaxation, recentrage, confiance, engagement, contrôle de la peur, pratique mentale, dialogue interne, contrôle émotionnel, automaticité, maîtrise des pensées négatives, motivation et plaisir, accepter et agir : jouer avec la nervosité au lieu de lutter contre elle). Chaque dimension est notée sur 10 avec 10 = bien maîtrisée (les items formulés à l'envers sont déjà inversés). Pas de score global. Deux questions de la version standard (inquiétude des blessures, source de motivation) ne sont pas notées. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:DIMS.map(function(d){return {id:d[0],title:d[1],short:d[2],cat:CATS[d[0]]}}),
      catLabels:{base:'Habiletés de base',psy:'Habiletés psychosomatiques',cog:'Habiletés cognitives'},
      modes:[
        {id:'court',label:'Courte (18)',desc:'18 questions, environ 5 minutes : 6 habiletés de base, 3 questions chacune.',items:SF18},
        {id:'standard',label:'Standard (30)',desc:'30 questions, environ 10 minutes : 6 habiletés de base.',items:LF30},
        {id:'complet',label:'Complète (88)',desc:'88 questions, 15 à 20 minutes : 19 habiletés, dont motivation et plaisir, accepter et agir, confiance, engagement, peur, pratique mentale, dialogue interne, émotions, automaticité et pensées négatives.',items:ALL}
      ],
      defaultMode:'standard',
      sections:[
        {id:'p1',title:'Partie 1',intro:'Indique ton degré d\'accord, de 1 (pas du tout d\'accord) à 7 (tout à fait d\'accord).',items:p1},
        {id:'p2',title:'Partie 2',intro:'Même échelle : de 1 (pas du tout d\'accord) à 7 (tout à fait d\'accord).',items:p2},
        {id:'p3',title:'Partie 3',intro:'Indique à quelle fréquence, de 1 (jamais) à 5 (toujours).',items:p3}
      ]
    });
  })();
