  /* =====================================================================
     TEST : DÉBUT D'ACCOMPAGNEMENT (demandé par Darius le 06/10/2026, d'après le « Questionnaire de début d'accompagnement » des coachs).
     15 questions écrites sans note pour faire connaissance avant la première séance : situation, ce qui amène, ce qui a déjà été essayé, ce qui va bien,
     ce qui pèse, objectif, attentes, corps et sommeil, soutiens, rythme, inquiétudes. Tous les sports ; variante cabinet (hors sport) ; `not:['coach']`.
     Pas un doublon du « Questionnaire de début de saison » (fourni par Darius, basket U18, saison et collectif) : celui-ci est individuel, hors saison, sans
     liste de mots ni partie collective. Lecture par l'analyse IA seulement (`aiSystem`), hypothèses ; formulation propre à l'appli, à relire par Darius.
     ===================================================================== */
  (function(){
    function Q(id,n,label,prompt,hint){var it={id:id,code:'Q'+n,label:label,short:label,prompt:prompt,unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'};if(hint)it.hint=hint;return it}
    var items=[
      Q('d1',1,'Mon parcours',{base:"Mon parcours : comment j'ai commencé mon sport, les clubs ou structures, le niveau atteint, les moments marquants (bons et moins bons).",cabinet:"Mon parcours : études, métiers, événements marquants de ma vie."}),
      Q('d2',2,'Ma situation actuelle',{base:"Ma situation aujourd'hui : niveau ou catégorie, club ou structure, volume d'entraînement, études ou travail à côté.",cabinet:"Ma situation aujourd'hui : activité, rythme de vie, entourage proche."}),
      Q('d3',3,'Ce qui m\'amène',{base:"Ce qui m'amène à travailler avec un préparateur mental maintenant.",cabinet:"Ce qui m'amène à demander un accompagnement maintenant."}),
      Q('d4',4,'Ce que j\'ai déjà essayé',"Ce que j'ai déjà essayé pour avancer, seul ou avec quelqu'un (préparation mentale, psychologue, coach, lectures, outils…), et ce que j'en garde."),
      Q('d5',5,'Ce qui va bien',{base:"Ce qui va bien en ce moment dans mon sport et dont je suis fier.",cabinet:"Ce qui va bien en ce moment dans ma vie et dont je suis fier."}),
      Q('d6',6,'Ce qui me met en difficulté',{base:"Ce qui me met le plus en difficulté dans mon sport (en compétition, à l'entraînement, avec les autres, dans ma tête).",cabinet:"Ce qui me met le plus en difficulté en ce moment."}),
      Q('d7',7,'Une situation qui m\'a marqué',"Une situation récente qui m'a marqué ou que je n'arrive pas à oublier (sans citer de noms : décris la personne par son rôle)."),
      Q('d8',8,'Mon objectif',"Ce que je voudrais obtenir concrètement de cet accompagnement."),
      Q('d9',9,'Dans six mois',"Ce que je voudrais avoir changé dans six mois."),
      Q('d10',10,'Ce que j\'attends de toi',{base:"Ce que j'attends de mon préparateur mental, et ce que je ne veux pas.",cabinet:"Ce que j'attends de l'accompagnement, et ce que je ne veux pas."}),
      Q('d11',11,'Mon corps et mon sommeil',{base:"Mon sommeil, ma forme, mes blessures ou douleurs en cours (je le dis ici ; pour une douleur, c'est le kinésithérapeute ou le médecin qui s'en occupe).",cabinet:"Mon sommeil, ma forme et ce que je veux bien dire de ma santé en ce moment (pour la santé physique, c'est le médecin qui s'en occupe)."},"Tu peux ne rien écrire si tu préfères en parler en séance."),
      Q('d12',12,'Mes soutiens et mes pressions',{base:"Qui me soutient (famille, entraîneur, {{pairs}}, amis) et qui ou quoi me met de la pression.",cabinet:"Qui me soutient (famille, amis, collègues) et qui ou quoi me met de la pression."}),
      Q('d13',13,'Mon rythme',{base:"Mes disponibilités et le rythme de séances que je souhaite, avec mes contraintes (compétitions, examens, déplacements).",cabinet:"Mes disponibilités et le rythme de séances que je souhaite, avec mes contraintes."}),
      Q('d14',14,'Ce qui m\'inquiète',"Ce qui m'inquiète ou ce que je voudrais savoir avant de commencer."),
      Q('d15',15,'Ce que je veux ajouter',"Ce que je n'ai pas pu écrire plus haut et que je veux que tu saches.")
    ];
    TM.register({
      id:'debutaccomp',
      title:"Début d'accompagnement",
      subtitle:"Pour faire connaissance avant la première séance",
      description:{base:"15 questions écrites pour faire connaissance : situation, ce qui t'amène, ce que tu as déjà essayé, ce qui va bien et ce qui pèse, ton objectif, tes attentes, ton rythme. Pas de note : l'analyse IA propose un portrait à confirmer en séance.",cabinet:"15 questions écrites pour faire connaissance avant la première séance : situation, ce qui t'amène, ce que tu as déjà essayé, ce qui va bien et ce qui pèse, ton objectif, tes attentes, ton rythme. Pas de note : l'analyse IA propose un portrait à confirmer en séance."},
      duration:"20 à 30 min",
      instructions:"Ce questionnaire sert à te connaître avant notre première séance. Il n'y a pas de bonne ou de mauvaise réponse : sois honnête et réponds avec tes mots. Ne mets aucun nom de personne : décris-la par son rôle (mon entraîneur, {{pair}}…). Tu peux laisser une case vide. Tes réponses sont privées : seul ton préparateur y a accès.",
      not:['coach'],
      textOnly:true,
      noGlobal:true,
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      scoreNote:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      aiSystem:[
        "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit le questionnaire de début d'accompagnement d'une personne (athlète, ou client du cabinet), avant la première séance.",
        "Tu reçois uniquement des réponses écrites, sans note. Règles impératives : français, concis, sans émoji ; aucun diagnostic ni étiquette psychologique ; tout est une hypothèse à confirmer en séance, le praticien décide ; appuie-toi uniquement sur les textes, cite-les entre guillemets, n'invente rien ; désigne la personne par « l'athlète » ou « le client » selon le contexte ; une réponse vide n'est pas un signe, signale-la simplement ; aucune correction technique du geste ; toute douleur physique est orientée vers un kinésithérapeute ou un médecin ; si une réponse évoque une détresse, des idées noires, de la violence, du harcèlement, un danger ou un trouble du sommeil marqué, signale-le en tout premier avec orientation vers le praticien.",
        "Structure avec des titres « ## » :",
        "## Signaux à vérifier en premier (sinon écrire « Aucun signal repéré dans les réponses »)",
        "## Portrait en quelques lignes (situation, parcours, ce qui va bien)",
        "## Demande et objectif (ce qui amène, objectif concret, ce qui a déjà été essayé, écart éventuel entre demande exprimée et difficultés décrites)",
        "## Ressources et pressions (soutiens, pressions, corps et sommeil, contraintes)",
        "## Attentes et cadre (ce qu'il attend, ce qu'il refuse, rythme, inquiétudes) et projet de contrat (objectifs, rythme, format)",
        "## Points d'appui à valoriser",
        "## Axes de travail possibles (hypothèses, 3 maximum, avec une piste concrète chacun)",
        "## Questions à poser lors du premier entretien (6 maximum)",
        "## Pour la personne : ce qu'on peut lui renvoyer sans risque (3 phrases valorisantes et sans interprétation intime)"
      ].join('\n'),
      aiContext:"Questionnaire de début d'accompagnement à réponses écrites (15 questions, sans note) : parcours, situation, ce qui amène, ce qui a déjà été essayé, ce qui va bien, difficultés, situation marquante, objectif, ce qu'il attend, corps et sommeil, soutiens et pressions, rythme, inquiétudes. Lecture uniquement qualitative, en hypothèses.",
      sections:[{id:'d',noNum:true,noCR:true,title:"Faisons connaissance",intro:"Réponds librement, avec tes mots. Il n'y a pas de bonne ou de mauvaise réponse.",items:items}]
    });
  })();
