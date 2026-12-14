  /* =====================================================================
     TEST : QUESTIONNAIRE DE DÉBUT DE SAISON (fourni par Darius : Questionnaire_U18.pdf, U18 G1 basket, saison 2026-2027).
     40 questions écrites sans note : 27 « sur le plan individuel » (dont « pour qui je joue » en pourcentages et la liste de mots de la compétition
     à choisir et trier en pourcentages, total 100) et 13 « sur le plan collectif ». Aucun score : lecture par l'analyse IA (option `aiSystem`),
     hypothèses à confirmer en séance. basket = textes d'origine ; autres sports = formulations génériques écrites par l'appli (à valider par Darius) ;
     partie collective réservée aux sports collectifs (`section.only`) ; pas de variante cabinet (`not:['cabinet']`).
     Options moteur : `textOnly` (complétion = questions répondues), `section.only`. Les pourcentages sont écrits en texte (pas de contrôle du total).
     ===================================================================== */
  (function(){
    function Q(id,n,label,prompt,hint){var it={id:id,code:'Q'+n,label:label,short:label,prompt:prompt,unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'};if(hint)it.hint=hint;return it}
    var ind=[
      Q('q1',1,'Qualités',{base:"Quelles sont tes qualités d'athlète selon toi ?",basket:"Quelles sont tes qualités de basketteur selon toi ?"}),
      Q('q2',2,'À travailler',{base:"Qu'est-ce que tu penses devoir travailler pour devenir un meilleur athlète ?",basket:"Qu'est-ce que tu penses devoir travailler pour devenir un meilleur joueur ?"}),
      Q('q3',3,'Image souhaitée',{base:"Qu'est-ce que tu aimerais que l'on dise de toi quand on te voit pratiquer ? Plus concrètement, quel type d'athlète aimerais-tu devenir ?",basket:"Qu'est-ce que tu aimerais que l'on dise de toi quand on te voit sur le terrain ? Plus concrètement, quel type de joueur aimerais-tu devenir ?"}),
      Q('q4',4,'Point fort mental',"Quel est ton plus grand point fort mentalement ?"),
      Q('q5',5,'Objectifs',"Quels sont tes objectifs personnels cette saison ?"),
      Q('q6',6,'Défi',"Quel est le plus grand défi personnel que tu aimerais relever cette année ?"),
      Q('q7',7,'Ressenti sur le terrain',{base:"Qu'est-ce que tu ressens quand tu pratiques, à l'entraînement et en compétition ?",basket:"Qu'est-ce que tu ressens quand tu es sur le terrain ?"}),
      Q('q8',8,'Description de soi',"Comment te décrirais-tu à quelqu'un qui ne te connaît pas ?"),
      Q('q9',9,'Trois mots',"Quels sont les trois mots qui te définissent le mieux ? Pourquoi ces mots en particulier ?"),
      Q('q10',10,'Fierté',{base:"De quoi es-tu le plus fier aujourd'hui, dans ta vie (pas forcément le sport) ?",basket:"De quoi es-tu le plus fier aujourd'hui, dans ta vie (pas forcément le basket) ?"}),
      Q('q11',11,'Valeurs',"Quelles sont les valeurs les plus importantes pour toi ?"),
      Q('q12',12,'Bonne humeur',"Qu'est-ce qui te fait rire ou te met de bonne humeur ?"),
      Q('q13',13,'Colère et frustration',"Qu'est-ce qui te met en colère ou te frustre ?"),
      Q('q14',14,'Meilleur et pire souvenir',{base:"Quel est ton meilleur et ton pire souvenir de sport ? Qu'en as-tu retenu ?",basket:"Quel est ton meilleur et ton pire souvenir de basket ? Qu'en as-tu retenu ?"}),
      Q('q15',15,'Critique',"Quand quelqu'un te critique, comment réagis-tu ?"),
      Q('q16',16,'Pression',"Quelles sont tes réactions quand tu es dans une situation sous pression ?"),
      Q('q17',17,'Pour qui je joue',{base:"Pour qui est-ce que je pratique ? La question peut paraître simple, mais elle est plus complexe qu'il ne semble. Ensuite, à combien je pratique pour qui ? L'idée est d'essayer de quantifier (en pourcentages).",basket:"Pour qui est-ce que je joue ? La question peut paraître simple, mais elle est plus complexe qu'il ne semble. Ensuite, à combien je joue pour qui ? L'idée est d'essayer de quantifier (en pourcentages)."},"Écris les personnes ou les raisons avec un pourcentage chacune, par exemple : « moi 50 %, mes parents 30 %, mon entourage 20 % ». Le total fait 100 %."),
      Q('q18',18,'Motivations',{base:"Quelles sont les motivations qui te font pratiquer ton sport ? (10 au maximum)",basket:"Quelles sont les motivations qui te font pratiquer le basket ? (10 au maximum)"}),
      Q('q19',19,'Donner le meilleur',"Qu'est-ce qui te pousse à donner le meilleur de toi-même ?"),
      Q('q20',20,'Fierté après effort',{base:"Qu'est-ce qui te rend fier de toi après un entraînement ou une compétition ?",basket:"Qu'est-ce qui te rend fier de toi après un entraînement ou un match ?"}),
      Q('q21',21,'Plaisir dans la saison',"À quel moment prends-tu le plus de plaisir dans une saison ?"),
      Q('q22',22,'Erreur et échec',"Quand tu fais une erreur ou que tu es en échec, comment gères-tu la situation ?"),
      Q('q23',23,'Personne inspirante',"Quelle personne t'inspire le plus ? Pourquoi ?"),
      Q('q24',24,'Changer une chose',"Si tu pouvais changer une chose chez toi, ce serait quoi ?"),
      Q('q25',25,'Demander de l\'aide',"Est-il facile pour toi de demander de l'aide ?"),
      Q('q26',26,'Reconnaître son erreur',"Est-il facile pour toi de reconnaître que tu t'es trompé ?"),
      Q('q27',27,'Mots de la compétition',"Voici une liste de mots. Choisis ceux qui te définissent quand on parle de compétition (il faut choisir, pas tout prendre !). Puis trie-les : mets un pourcentage sur chaque mot choisi pour les classer selon leur importance (le total doit faire 100 %).",
        "Performance · Progresser · Comparaison aux autres · S'entraîner · Image de soi · Comparaison à soi · Me valoriser · Goût de l'effort · Identité sociale · Faire avec ses capacités du moment · Gagner pour me sentir plus fort · Se connaître · Confrontation · Accepter la défaite · Être le meilleur · Accepter de ne pas être meilleur · Être 1er · Dépassement de soi")
    ];
    var col=[
      Q('c1',28,"Notion d'équipe","La notion d'« équipe », ça veut dire quoi pour toi ?"),
      Q('c2',29,'Bonne équipe',"Selon toi, qu'est-ce qui fait une bonne équipe ?"),
      Q('c3',30,'Bon coéquipier',"Qu'est-ce qu'un bon coéquipier pour toi ?"),
      Q('c4',31,'Remarque d\'un coéquipier',"Comment réagis-tu quand un coéquipier te fait une remarque ?"),
      Q('c5',32,'Dire ce qui ne va pas',"Est-ce facile pour toi de dire quand quelque chose ne va pas dans l'équipe ?"),
      Q('c6',33,'Important pour l\'équipe',"Qu'est-ce qui te fait sentir important pour l'équipe ?"),
      Q('c7',34,'Ce qui détruit une équipe',"Qu'est-ce qui détruit le plus une équipe selon toi ?"),
      Q('c8',35,'Utile au groupe',"À quel moment as-tu le sentiment d'être utile au groupe ?"),
      Q('c9',36,'Confiance dans l\'équipe',"Quand te sens-tu vraiment en confiance dans une équipe ?"),
      Q('c10',37,'Ce qui blesse',"Quelle est la chose qui te blesse le plus dans une équipe ?"),
      Q('c11',38,'Ce qu\'une équipe ne doit pas accepter',"Selon toi, qu'est-ce qu'une équipe ne doit jamais accepter ?"),
      Q('c12',39,'Fierté d\'appartenir',"Qu'est-ce qui te rend fier d'appartenir à un groupe ?"),
      Q('c13',40,'Regard des coéquipiers',"Qu'aimerais-tu que tes coéquipiers disent de toi en fin de saison ?")
    ];
    TM.register({
      id:'questionnaire',
      title:"Questionnaire de début de saison",
      subtitle:"Pour mieux te connaître : toi, ta motivation, ton équipe",
      description:"40 questions écrites pour faire connaissance : qualités, objectifs, valeurs, réactions à la critique, à la pression et à l'échec, motivations, place dans le collectif. Pas de note : l'analyse IA propose un profil à confirmer en séance.",
      duration:'30 à 45 min',
      instructions:"Ce questionnaire sert à te connaître. Il n'y a pas de bonnes ou de mauvaises réponses : l'important est d'être honnête et de répondre le plus précisément possible. Tes réponses sont privées : seul ton préparateur mental y a accès.",
      not:['cabinet','coach'],
      textOnly:true,
      noGlobal:true,
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      scoreNote:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      aiSystem:[
        "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit le questionnaire de début de saison d'un athlète, avant ou au début de leur travail commun.",
        "Tu reçois les réponses écrites (individuel, puis collectif si présent). Il n'y a aucune note : tout est dans les textes. Deux réponses sont chiffrées en pourcentages : « pour qui je joue » et les mots choisis pour la compétition.",
        "Règles impératives : français, concis, sans émoji ; aucun diagnostic ni étiquette psychologique ; tout est une hypothèse à confirmer ou infirmer en séance, le praticien décide ; appuie-toi uniquement sur les textes, cite-les entre guillemets, n'invente rien ; désigne la personne par « l'athlète » ; une réponse vide n'est pas un signe, signale-la simplement ; ne propose aucune correction technique du geste ; si une réponse évoque une détresse, une souffrance, du harcèlement, de la violence, un danger ou une douleur, signale-le en tout premier, avec orientation vers le praticien (douleur physique : kinésithérapeute ou médecin).",
        "Pour les pourcentages : vérifie que le total fait 100 et dis-le sinon. Pour la liste de mots de la compétition, une lecture possible (hypothèse) oppose des mots tournés vers la comparaison et le résultat (performance, comparaison aux autres, image de soi, être le meilleur, être 1er, gagner pour se sentir plus fort, identité sociale, me valoriser, confrontation) et des mots tournés vers la progression et la maîtrise (progresser, s'entraîner, comparaison à soi, goût de l'effort, se connaître, dépassement de soi, accepter la défaite ou de ne pas être meilleur, faire avec ses capacités du moment) : décris la répartition de l'athlète sans jugement et rapproche-la de ses autres réponses.",
        "Structure avec des titres « ## » :",
        "## Signaux à vérifier en premier (détresse, souffrance, relations difficiles, douleur ; sinon écrire « Aucun signal repéré dans les réponses »)",
        "## Portrait en quelques lignes (qui est l'athlète, valeurs, ce qui le fait rire ou le met en colère)",
        "## Motivations et pour qui il joue (sources de motivation, pourcentages, orientation vers le résultat ou vers la progression)",
        "## Rapport à l'erreur, à la critique et à la pression (réactions décrites, demande d'aide, reconnaissance de l'erreur)",
        "## Place dans le collectif (si la partie collective est présente : notion d'équipe, rôle, confiance, ce qui blesse ; sinon l'omettre)",
        "## Points d'appui à valoriser",
        "## Axes de travail possibles (hypothèses, 3 maximum, avec une piste concrète de préparation mentale chacun)",
        "## Questions à poser lors du premier entretien (6 maximum)",
        "## Pour l'athlète : ce qu'on peut lui renvoyer sans risque (3 phrases valorisantes et sans interprétation intime)"
      ].join('\n'),
      aiContext:"Questionnaire de début de saison à réponses écrites (40 questions, sans note), fourni par le praticien : qualités et axes de travail, objectifs et défi de la saison, ressenti sur le terrain, description de soi, valeurs, humeur et colère, souvenirs, réactions à la critique, à la pression et à l'échec, pour qui l'athlète joue (en pourcentages), motivations, mots choisis et pondérés pour la compétition, rapport à l'aide et à l'erreur, puis place dans le collectif. Lecture uniquement qualitative, en hypothèses.",
      sections:[
        {id:'ind',noNum:true,noCR:true,title:"Sur le plan individuel",intro:"Réponds librement, avec tes mots. Il n'y a pas de bonne ou de mauvaise réponse.",items:ind},
        {id:'col',noNum:true,noCR:true,only:TM_COLLECTIF,title:"Sur le plan collectif",intro:"Pense à ton équipe et à ce que tu vis avec tes coéquipiers.",items:col}
      ]
    });
  })();
