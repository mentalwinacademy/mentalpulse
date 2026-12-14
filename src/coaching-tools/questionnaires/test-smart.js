  /* =====================================================================
     TEST : QUALITÉ DE MON OBJECTIF (SMART ?). Construit à partir du formulaire Notion « Objectifs SMART » de Darius (SM1) : objectif de résultat
     et de processus avec indicateurs, obstacle et réponse, appropriation, engagement. Ajouts demandés : pourquoi, comment, avec qui, moyens, quand.
     Trois temps : (1) l'objectif écrit (sans note), (2) le plan (pourquoi, comment, avec qui, moyens, quand, obstacles ; sans note),
     (3) regard de l'athlète sur son objectif, 0 à 10, 5 dimensions S / M / A / R / T + sens, engagement et plan. Pas de score global.
     Le verdict « smart ou non », la reformulation et les pistes viennent de l'analyse IA (option `aiSystem`, consigne propre à ce test),
     jamais d'un diagnostic ; le praticien décide. Formulations génériques pour les 12 sports ; cabinet = projet ou objectif de suivi (à relire).
     ===================================================================== */
  (function(){
    function T(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,prompt:prompt,hint:hint,unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
    function S(id,dim,code,label,prompt,low,high,lever){return {id:id,code:code,label:label,short:label,prompt:prompt,hasText:false,scaleTitle:label,low:low,high:high,dim:dim,levers:{weak:lever}}}
    TM.register({
      id:'smart',
      title:{base:"Qualité de mon objectif (SMART)",cabinet:"Qualité de mon objectif (SMART)", coach: "Qualité de mon objectif (SMART)"},
      subtitle:"Mon objectif est-il précis, mesurable, atteignable, réaliste et daté ?",
      description:{base:"Tu écris ton objectif de résultat et de processus, ton plan (pourquoi, comment, avec qui, quand), puis tu juges ton objectif. L'analyse IA dit s'il est SMART, comment le rendre SMART et par quelles pistes.",
        cabinet:"Tu écris ton objectif, ton plan (pourquoi, comment, avec qui, quand), puis tu juges ton objectif. L'analyse IA dit s'il est SMART, comment le rendre SMART et par quelles pistes.", coach: "Tu écris ton objectif, ton plan (pourquoi, comment, avec qui, quand), puis tu juges ton objectif. L'analyse IA dit s'il est SMART, comment le rendre SMART et par quelles pistes."},
      duration:'15 à 25 min',
      instructions:"Écris ton objectif avec tes mots, puis ton plan pour y arriver. À la fin, note de 0 à 10 ce que tu penses de ton propre objectif. Il n'y a pas de bonne ou de mauvaise réponse : l'objectif est de le rendre le plus clair et le plus utile possible.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"Notes sur 10 : plus c'est haut, plus l'athlète juge son objectif clair, mesurable, atteignable, réaliste, daté et porteur de sens. C'est son avis ; le verdict SMART vient de l'analyse des textes.",
      aiSystem:[
        "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui examine l'objectif écrit par un athlète.",
        "Tu reçois les textes de l'athlète (objectif de résultat et indicateur, objectif de processus et indicateur, échéance, pourquoi, comment, avec qui, moyens, quand, obstacle et réponse, rôle) et ses auto-évaluations de 0 à 10 sur cinq critères SMART.",
        "Règles impératives : français, concis, sans émoji ; aucun diagnostic ; appuie-toi uniquement sur les textes fournis, cite-les entre guillemets ; n'invente aucune donnée ; désigne la personne par « l'athlète » ; ne propose aucune correction technique du geste ; une douleur ou une détresse signalée est mentionnée en premier avec orientation vers le praticien, un kinésithérapeute ou un médecin ; les décisions restent au praticien.",
        "Critères : S spécifique (précis, une seule chose, compréhensible par un tiers) ; M mesurable (indicateur concret, chiffré ou observable) ; A atteignable (dépend de l'athlète, dans ses moyens) ; R réaliste et motivant (niveau, temps, contexte, sens pour l'athlète) ; T temporel (échéance et étapes datées).",
        "Structure avec des titres « ## » :",
        "## Verdict : l'objectif est-il SMART ? (réponse nette : oui, en partie ou non ; puis un tableau court critère par critère S, M, A, R, T avec statut Oui / Partiel / Non et la raison en une phrase appuyée sur le texte ; objectif de résultat et de processus examinés séparément)",
        "## Équilibre résultat et processus (la part de ce que l'athlète contrôle ; un résultat sans processus, ou l'inverse, est signalé)",
        "## Écart entre le texte et l'auto-évaluation (là où l'athlète se juge plus ou moins sévèrement que le texte ne le montre)",
        "## Comment le rendre SMART (reformulation proposée de l'objectif de résultat et de l'objectif de processus, en une phrase chacune, avec indicateur et échéance ; indiquer ce qui reste à préciser avec l'athlète plutôt que l'inventer)",
        "## Pistes et moyens (pour chaque point : Pourquoi, Comment, Avec qui, Avec quels moyens, Quand : ce que l'athlète a déjà écrit, ce qui manque, une piste concrète)",
        "## Obstacles et plan B (l'obstacle et la réponse prévus sont-ils crédibles ? piste « si… alors… »)",
        "## Questions à poser à l'athlète en séance (5 maximum)"
      ].join('\n'),
      aiContext:"Objectif d'un athlète écrit avec ses indicateurs, son plan et ses auto-évaluations sur les critères SMART (spécifique, mesurable, atteignable, réaliste, temporel). Les textes sont la matière à analyser ; les notes de 0 à 10 sont l'avis de l'athlète sur son propre objectif. Questionnaire propre à l'appli, construit sur le formulaire d'objectifs du praticien, pas un outil validé.",
      dimensions:[{id:'s',title:'Spécifique',short:'S'},{id:'m',title:'Mesurable',short:'M'},{id:'a',title:'Atteignable',short:'A'},{id:'r',title:'Réaliste',short:'R'},{id:'t',title:'Temporel',short:'T'},{id:'sens',title:'Sens et engagement',short:'Sens'},{id:'plan',title:'Plan et soutiens',short:'Plan'}],
      sections:[
        {id:'obj',noNum:true,noCR:true,title:"Mon objectif",intro:"Écris avec tes mots, en une ou deux phrases pour chaque case.",items:[
          T('o1','O1','Objectif de résultat',{base:"Ce que je veux atteindre cette saison (résultat visé)",cabinet:"Ce que je veux atteindre d'ici ma prochaine échéance (résultat visé)", coach: "Ce que je veux atteindre d'ici ma prochaine échéance (résultat visé)"},"Temps de jeu, classement, sélection, score, niveau, projet..."),
          T('o2','O2','Indicateur de résultat',"Comment je saurai que c'est atteint (indicateur concret)","Un chiffre, un fait observable, une date."),
          T('o3','O3','Objectif de processus',"Ce qui dépend de moi pour y arriver (effort, attitude, exécution)","Ce que tu peux contrôler, au quotidien."),
          T('o4','O4','Indicateur de processus',"Comment je saurai que cela fonctionne (indicateur concret)","Combien de fois, à quelle fréquence, quel critère."),
          T('o5','O5','Échéance',"Pour quand ? (date ou période de l'objectif)","Une date, un match, une fin de saison, une échéance précise.")]},
        {id:'plan',noNum:true,noCR:true,title:"Mon plan",intro:"Réponds comme si tu expliquais ton plan à quelqu'un qui doit t'aider.",items:[
          T('p1','P1','Pourquoi',"Pourquoi cet objectif compte pour moi ?","Ce qui te motive vraiment, ce que ça changerait pour toi."),
          T('p2','P2','Comment',"Comment je vais m'y prendre : les actions concrètes","Trois actions précises que tu peux commencer cette semaine."),
          T('p3','P3','Avec qui',"Avec qui : qui peut m'aider, me conseiller ou me suivre ?","Entraîneur, préparateur, {{pair}}, famille, kiné, autre."),
          T('p4','P4','Moyens',"Avec quels moyens : temps, lieu, matériel, séances, aide dont j'ai besoin","Ce qu'il te faut pour tenir ton plan."),
          T('p5','P5','Quand',"Quand : mes étapes et mes dates de contrôle","Un point d'étape dans 2 semaines, 1 mois, mi-parcours..."),
          T('p6','P6','Obstacle anticipé',"Qu'est-ce qui pourrait m'empêcher d'y arriver ?",""),
          T('p7','P7','Réponse si obstacle',"Qu'est-ce que je fais si ça arrive ?",""),
          T('p8','P8','Mon rôle',{base:"Mon rôle dans mon projet ou ma situation (en une phrase)",collectif:"Mon rôle dans le collectif cette saison (en une phrase)"},"")]},
        {id:'ev',noNum:true,noCR:true,title:"Évaluer, réajuster, qui je deviens",intro:"Trois cases pour aller plus loin que le plan.",items:[
          T('v1','V1','Évaluer',"Comment et quand je ferai le point sur mon avancée ?","Une date, ce que je regarde (mon indicateur), avec qui je le fais."),
          T('v2','V2','Réajuster',"Qu'est-ce que je change dans mon objectif ou mon plan si je constate que ça n'avance pas comme prévu ?","Ce que je garde, ce que j'adapte, ce que j'arrête."),
          T('v3','V3','Qui je deviens',"En atteignant cet objectif, quelle personne ou quel athlète je deviens ?","Une phrase qui commence par « Je suis quelqu'un qui... ».")]},
        {id:'reg',title:"Mon regard sur mon objectif",intro:"Note de 0 à 10 ce que tu penses de ton objectif tel que tu viens de l'écrire.",items:[
          S('s1','s','S1','Précision',"Mon objectif est précis : quelqu'un d'autre comprendrait exactement ce que je vise.",'très flou','très précis',"réécrire l'objectif en une phrase qu'un tiers comprend sans explication."),
          S('s2','s','S2','Une seule chose',"Mon objectif porte sur une seule chose à la fois, pas sur plusieurs.",'beaucoup de choses mélangées','une seule cible nette',"choisir l'objectif prioritaire et mettre les autres de côté."),
          S('m1','m','M1','Indicateur',"J'ai un indicateur concret (chiffre ou fait observable) pour dire si c'est atteint.",'aucun indicateur','indicateur très clair',"ajouter un chiffre ou un fait observable à chaque objectif."),
          S('m2','m','M2','Suivi',"Je peux suivre mes progrès régulièrement, pas seulement à la fin.",'impossible à suivre','suivi facile et régulier',"prévoir un moyen simple de noter ses progrès chaque semaine."),
          S('a1','a','A1','Capacité',"Je me sens capable de l'atteindre en y mettant les moyens.",'pas du tout capable','tout à fait capable',"découper l'objectif en étapes plus petites et repérer les ressources déjà acquises."),
          S('a2','a','A2','Contrôle',"L'essentiel de ce qu'il faut faire dépend de moi.",'presque rien ne dépend de moi','presque tout dépend de moi',"ajouter un objectif de processus qui dépend de l'athlète."),
          S('r1','r','R1','Réalisme',"Mon objectif est réaliste compte tenu de mon niveau, de mon temps et de mon contexte.",'irréaliste','tout à fait réaliste',"ajuster l'ambition ou le délai avec le praticien."),
          S('r2','r','R2','Défi',"Mon objectif est un vrai défi : ni trop facile, ni hors de portée.",'trop facile ou hors de portée','défi bien calibré',"recalibrer la difficulté pour qu'elle reste motivante."),
          S('t1','t','T1','Échéance',"J'ai une échéance précise pour cet objectif.",'aucune échéance','échéance précise',"fixer une date ou une période."),
          S('t2','t','T2','Étapes',"J'ai des étapes datées entre aujourd'hui et l'échéance.",'aucune étape','étapes claires et datées',"poser 2 ou 3 points d'étape avec une date."),
          S('e1','sens','E1','Sens',"Cet objectif compte vraiment pour moi, il n'est pas là seulement pour répondre.",'juste pour répondre','il compte vraiment pour moi',"revenir sur le pourquoi : qu'est-ce qui rend cet objectif important pour l'athlète ?"),
          S('e2','sens','E2','Engagement',"Je suis prêt à y consacrer du temps chaque semaine, même quand c'est difficile.",'pas prêt','tout faire pour y arriver',"clarifier le temps réellement disponible et ce qu'il faut lâcher."),
          S('l1','plan','L1','Plan',"Je sais ce que je fais cette semaine pour avancer.",'aucune idée','plan clair pour la semaine',"écrire les trois actions de la semaine."),
          S('l2','plan','L2','Soutiens',"Je sais qui peut m'aider et je lui ai demandé ou je vais le faire.",'je suis seul','soutiens identifiés et sollicités',"nommer une personne ressource et fixer un moment pour lui en parler.")]}
      ]
    });
  })();
