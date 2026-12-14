  /* =====================================================================
     TEST : CHECK-UP DE L'ATHLÈTE (entretien écrit, issu du classeur Check-up.xlsx)
     Un test = un objet TM.register({...}). Pour en ajouter un : copier ce fichier, adapter la définition,
     l'ajouter à la liste TEST_FILES de build.py.
     Variantes par sport : tout texte peut être un objet { base, famille, sport } (priorité sport > famille > base,
     comme adj() ailleurs dans l'appli). `adult` remplace prompt/hint quand l'athlète est majeur.
     ===================================================================== */
  TM.register({
    id:'checkup',
    title:{base:"Check-up de l'athlète",cabinet:"Check-up de la personne", coach: "Check-up de la personne"},
    subtitle:'Entretien écrit individualisé',
    description:{base:'12 questions en 5 blocs : objectifs, motivation, relations, stress et récupération, vécu en compétition. Réponse écrite et note de 0 à 10.',cabinet:"12 questions en 5 blocs : objectifs, motivation, relations, stress et récupération, situations importantes. Réponse écrite et note de 0 à 10.", coach: "12 questions en 5 blocs : objectifs, motivation, relations, stress et récupération, situations importantes. Réponse écrite et note de 0 à 10."},
    duration:'30 à 45 min',
    instructions:"Lis chaque question, écris ta réponse dans la zone de texte, puis donne-toi une note de 0 à 10.",
    scale:{min:0,max:10},
    thresholds:{strong:7,weak:4},
    thermometer:{label:'Comment te sens-tu en ce moment, globalement ?',min:0,max:10,low:'très mal',high:'excellent'},
    aiContext:"Le test est un entretien écrit de préparation mentale en 12 questions. La question 8 (stress) est inversée : 0 = aucun stress. Q8b (récupération) et Q8c (place du plaisir) ont été ajoutées en 5.12.124 : les anciennes passations ne les ont pas.",
    sections:[
      {id:'objectifs',title:'Objectifs et projet',items:[
        {id:'q1',code:'Q1',label:'Confiance dans les objectifs à court terme',short:'Objectifs CT',
          prompt:"Quels sont tes objectifs à court terme (moins d'un mois) ?",
          hint:{base:'Cite 1 à 3 objectifs concrets et mesurables (performance, technique, mental).',cabinet:"Cite 1 à 3 objectifs concrets et mesurables (travail, santé, relations, activité).", coach: "Cite 1 à 3 objectifs concrets et mesurables (travail, santé, relations, activité)."},
          scaleTitle:'Confiance dans tes objectifs à court terme',kitNote:'Note ta confiance dans ces objectifs.',low:'aucune confiance',high:'totalement confiant(e)',
          levers:{weak:'reformuler 1 à 3 objectifs concrets et mesurables, puis les découper en étapes atteignables.'},
          followUp:"Sur lequel de tes objectifs doutes-tu le plus, et qu'est-ce qui te ferait gagner un point ?"},
        {id:'q2',code:'Q2',label:'Clarté du projet à moyen et long terme',short:'Projet MT/LT',
          prompt:'Quel est ton projet à moyen et long terme (6 mois à plusieurs années) ?\nQuels moyens te donnes-tu pour le réaliser ?',
          hint:'Distingue ton rêve à long terme, tes objectifs à 6 mois et les actions concrètes que tu mets en place.',
          scaleTitle:'Clarté de ton projet à moyen et long terme',low:'flou total',high:'projet très clair',
          levers:{weak:'clarifier la trajectoire : rêve à long terme, objectifs à 6 mois, actions concrètes de la semaine.'},
          followUp:"Dans deux ans, à quoi ressemble ta situation idéale, et que fais-tu dès cette semaine pour t'en approcher ?"}
      ]},
      {id:'motivation',title:{base:'Motivation et entraînement',cabinet:"Motivation et quotidien", coach: "Motivation et quotidien"},items:[
        {id:'q3',code:'Q3',label:'Niveau de motivation',short:'Motivation',
          prompt:{base:"Quelles sont actuellement tes motivations vis-à-vis de ton sport ?\n(Qu'est-ce qui te pousse à pratiquer ? Qu'est-ce qui t'intéresse dans ton sport ?)",cabinet:"Quelles sont actuellement tes motivations vis-à-vis de ton activité principale (travail, projet, loisir) ?\n(Qu'est-ce qui te pousse à t'y investir ? Qu'est-ce qui t'y intéresse ?)", coach: "Quelles sont actuellement tes motivations vis-à-vis de ton activité principale (travail, projet, loisir) ?\n(Qu'est-ce qui te pousse à t'y investir ? Qu'est-ce qui t'y intéresse ?)"},
          hint:"Distingue la motivation interne (plaisir, dépassement) de la motivation externe (résultats, regard des autres). Qu'est-ce qui a changé depuis tes débuts ?",
          scaleTitle:'Niveau de motivation',low:'plus du tout motivé(e)',high:'motivation maximale',
          levers:{weak:'explorer les sources de motivation (interne / externe), ce qui a changé depuis les débuts, et réactiver le plaisir et le sens.'},
          followUp:{base:"Qu'est-ce qui te donnait envie de t'entraîner au début, et qu'en reste-t-il aujourd'hui ?",cabinet:"Qu'est-ce qui te donnait envie de t'y investir au début, et qu'en reste-t-il aujourd'hui ?", coach: "Qu'est-ce qui te donnait envie de t'y investir au début, et qu'en reste-t-il aujourd'hui ?"}},
        {id:'q4',code:'Q4',label:{base:"Satisfaction à l'entraînement",cabinet:"Satisfaction au quotidien", coach: "Satisfaction au quotidien"},short:{base:'Entraînement',cabinet:'Quotidien', coach: 'Quotidien'},
          prompt:{base:'Comment considères-tu tes entraînements ?\n(Te plaisent-ils ? Quelles améliorations envisagerais-tu ?)',cabinet:"Comment considères-tu ton quotidien dans cette activité ?\n(Qu'est-ce qui te plaît ? Quelles améliorations envisagerais-tu ?)", coach: "Comment considères-tu ton quotidien dans cette activité ?\n(Qu'est-ce qui te plaît ? Quelles améliorations envisagerais-tu ?)"},
          hint:'Qualité du travail, ambiance, charge, récupération. Ce qui fonctionne bien et ce qui te bloque.',
          scaleTitle:{base:'Satisfaction à l\'entraînement',cabinet:"Satisfaction au quotidien", coach: "Satisfaction au quotidien"},low:'très insatisfait(e)',high:'pleinement satisfait(e)',
          levers:{weak:{base:"identifier ce qui bloque (qualité, charge, ambiance, récupération) et ce que l'athlète peut modifier lui-même.",cabinet:"identifier ce qui bloque (qualité, charge, ambiance, récupération) et ce que la personne peut modifier elle-même.", coach: "identifier ce qui bloque (qualité, charge, ambiance, récupération) et ce que la personne peut modifier elle-même."}},
          followUp:{base:"Quel est le moment de l'entraînement où tu es le plus à ta place, et celui où tu l'es le moins ?",cabinet:"Quel est le moment de ta journée où tu es le plus à ta place, et celui où tu l'es le moins ?", coach: "Quel est le moment de ta journée où tu es le plus à ta place, et celui où tu l'es le moins ?"}}
      ]},
      {id:'relations',title:'Relations et environnement',items:[
        {id:'q5',code:'Q5',label:{base:"Relation avec l'entraîneur",cabinet:"Relation avec les accompagnants", coach: "Relation avec les accompagnants",golf:'Relation avec le prof',tennis:'Relation avec le prof'},short:{base:'Rel. entraîneur',cabinet:"Rel. accompagnants", coach: "Rel. accompagnants",golf:'Rel. prof',tennis:'Rel. prof'},
          prompt:{
            base:"Quelles sont tes relations avec ton ou tes entraîneurs et les autres intervenants ?\n(Facilitent-elles ta progression ? Comment améliorerais-tu vos rapports ? Comprends-tu leurs exigences ?)",cabinet:"Quelles sont tes relations avec les personnes qui t'accompagnent ou t'encadrent (responsable, collègues, professionnels de santé) ?\n(Facilitent-elles ta progression ? Comment améliorerais-tu vos rapports ? Comprends-tu leurs attentes ?)", coach: "Quelles sont tes relations avec les personnes qui t'accompagnent ou t'encadrent (responsable, collègues, professionnels de santé) ?\n(Facilitent-elles ta progression ? Comment améliorerais-tu vos rapports ? Comprends-tu leurs attentes ?)",
            golf:"Quelles sont tes relations avec ton prof et les autres intervenants ?\n(Facilitent-elles ta progression ? Comment améliorerais-tu vos rapports ? Comprends-tu leurs exigences ?)",
            tennis:"Quelles sont tes relations avec ton prof et les autres intervenants ?\n(Facilitent-elles ta progression ? Comment améliorerais-tu vos rapports ? Comprends-tu leurs exigences ?)"},
          hint:'Confiance, communication, feedback. Y a-t-il des tensions ou des non-dits ? Qu\'apprécies-tu particulièrement ?',
          scaleTitle:{base:"Qualité de la relation avec l'entraîneur",cabinet:"Qualité de la relation avec les accompagnants", coach: "Qualité de la relation avec les accompagnants",golf:'Qualité de la relation avec le prof',tennis:'Qualité de la relation avec le prof'},low:'très difficile',high:'excellente relation',
          levers:{weak:{base:"travailler la communication avec l'entraîneur (demande de feedback, expression des besoins, compréhension des exigences).",cabinet:"travailler la communication avec les accompagnants (demande de retour, expression des besoins, compréhension des attentes).", coach: "travailler la communication avec les accompagnants (demande de retour, expression des besoins, compréhension des attentes).",golf:"travailler la communication avec le prof (demande de feedback, expression des besoins, compréhension des exigences).",tennis:"travailler la communication avec le prof (demande de feedback, expression des besoins, compréhension des exigences)."}},
          followUp:{base:"Qu'aimerais-tu que ton entraîneur comprenne de toi qu'il ne sait pas aujourd'hui ?",cabinet:"Qu'aimerais-tu que ton accompagnant comprenne de toi qu'il ne sait pas aujourd'hui ?", coach: "Qu'aimerais-tu que ton accompagnant comprenne de toi qu'il ne sait pas aujourd'hui ?",golf:"Qu'aimerais-tu que ton prof comprenne de toi qu'il ne sait pas aujourd'hui ?",tennis:"Qu'aimerais-tu que ton prof comprenne de toi qu'il ne sait pas aujourd'hui ?"}},
        {id:'q6',code:'Q6',label:'Ambiance de groupe',short:'Ambiance groupe',
          prompt:{
            base:'Quelles sont tes relations avec tes équipiers et les autres athlètes ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)',cabinet:"Quelles sont tes relations avec les personnes qui partagent ton activité (collègues, amis, groupe) ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)", coach: "Quelles sont tes relations avec les personnes qui partagent ton activité (collègues, amis, groupe) ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)",
            precision:"Quelles sont tes relations avec tes partenaires d'entraînement et le groupe du club ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)",
            raquette:"Quelles sont tes relations avec tes partenaires d'entraînement et le groupe du club ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)",
            combat:"Quelles sont tes relations avec tes partenaires d'entraînement et le groupe ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)",
            endurance:"Quelles sont tes relations avec tes partenaires d'entraînement et le groupe du club ?\n(Cela facilite-t-il ta progression ? Comment améliorerais-tu vos rapports ?)"},
          hint:{base:'Solidarité, entraide, émulation, conflits. Comment le collectif influence-t-il ta performance individuelle ?',cabinet:"Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ce que tu fais ?", coach: "Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ce que tu fais ?",
            precision:'Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ta performance individuelle ?',
            raquette:'Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ta performance individuelle ?',
            combat:'Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ta performance individuelle ?',
            endurance:'Solidarité, entraide, émulation, conflits. Comment le groupe influence-t-il ta performance individuelle ?'},
          scaleTitle:'Ambiance de groupe',low:'très mauvaise',high:'excellente cohésion',
          levers:{weak:{base:"explorer la place de l'athlète dans le groupe (rôle, entraide, conflits) et ses leviers d'action sur la cohésion.",cabinet:"explorer la place de la personne dans le groupe (rôle, entraide, conflits) et ses leviers d'action sur la cohésion.", coach: "explorer la place de la personne dans le groupe (rôle, entraide, conflits) et ses leviers d'action sur la cohésion."}},
          followUp:'Avec qui te sens-tu le mieux dans le groupe, et qu\'est-ce que cela change pour toi ?'},
        {id:'q7',code:'Q7',label:'Soutien familial',short:'Soutien familial',
          prompt:{base:"Penses-tu que tes parents te soutiennent dans ton investissement et soutiennent le travail réalisé par l'entraîneur ?",cabinet:"Penses-tu que tes proches te soutiennent dans ton investissement et dans le travail que tu fais avec ton accompagnant ?", coach: "Penses-tu que tes proches te soutiennent dans ton investissement et dans le travail que tu fais avec ton accompagnant ?"},
          adult:{prompt:{base:"Penses-tu que tes proches te soutiennent dans ton investissement et dans le travail que tu réalises avec ton entraîneur ?",cabinet:"Penses-tu que tes proches te soutiennent dans ton investissement et dans le travail que tu fais avec ton accompagnant ?", coach: "Penses-tu que tes proches te soutiennent dans ton investissement et dans le travail que tu fais avec ton accompagnant ?"},
            hint:{base:'Présence aux compétitions, soutien émotionnel, compréhension de tes contraintes. Y a-t-il des pressions difficiles à gérer ?',cabinet:"Présence, soutien émotionnel, compréhension de tes contraintes. Y a-t-il des pressions difficiles à gérer ?", coach: "Présence, soutien émotionnel, compréhension de tes contraintes. Y a-t-il des pressions difficiles à gérer ?"}},
          hint:{base:'Présence aux compétitions, soutien émotionnel, compréhension des contraintes. Y a-t-il des pressions difficiles à gérer ?',cabinet:"Présence, soutien émotionnel, compréhension des contraintes. Y a-t-il des pressions difficiles à gérer ?", coach: "Présence, soutien émotionnel, compréhension des contraintes. Y a-t-il des pressions difficiles à gérer ?"},
          scaleTitle:'Soutien familial',low:'aucun soutien',high:'soutien total',
          levers:{weak:{base:"clarifier ce que l'athlète attend de ses proches et comment le formuler ; aborder les pressions ressenties.",cabinet:"clarifier ce que la personne attend de ses proches et comment le formuler ; aborder les pressions ressenties.", coach: "clarifier ce que la personne attend de ses proches et comment le formuler ; aborder les pressions ressenties."}},
          followUp:{base:'De quel type de soutien aurais-tu besoin de la part de tes proches avant une compétition ?',cabinet:"De quel type de soutien aurais-tu besoin de la part de tes proches avant une situation importante ?", coach: "De quel type de soutien aurais-tu besoin de la part de tes proches avant une situation importante ?"}}
      ]},
      {id:'stress',title:'Stress et gestion mentale',items:[
        {id:'q8',code:'Q8',label:'Niveau de stress',effLabel:'Gestion du stress',short:'Stress (inversé)',inverted:true,
          prompt:{base:"Quels sont les facteurs qui te stressent ?\n(Études, parents, entraînement, compétition, relations avec l'entraîneur, opinion des autres…)",cabinet:"Quels sont les facteurs qui te stressent ?\n(Travail, famille, santé, finances, relations, opinion des autres…)", coach: "Quels sont les facteurs qui te stressent ?\n(Travail, famille, santé, finances, relations, opinion des autres…)"},
          adult:{prompt:{base:"Quels sont les facteurs qui te stressent ?\n(Études ou travail, proches, entraînement, compétition, relations avec l'entraîneur, opinion des autres…)",cabinet:"Quels sont les facteurs qui te stressent ?\n(Travail, famille, santé, finances, relations, opinion des autres…)", coach: "Quels sont les facteurs qui te stressent ?\n(Travail, famille, santé, finances, relations, opinion des autres…)"}},
          hint:"Classe-les par ordre d'importance. Comment gères-tu ce stress actuellement ? Quelles stratégies fonctionnent, ou pas ?",
          scaleTitle:'Niveau de stress',low:'aucun stress',high:'stress maximal',
          levers:{weak:'repérer les sources de stress hiérarchisées et les stratégies actuelles ; installer des outils de régulation (respiration, routines, recentrage).'},
          followUp:'Quand ton stress monte, que se passe-t-il dans ton corps et dans ta tête, et que fais-tu à ce moment-là ?'},
        {id:'q8b',code:'Q8b',label:'Récupération',short:'Récupération',
          prompt:{base:"Comment récupères-tu après un entraînement ou une compétition difficile ?",cabinet:"Comment récupères-tu après une journée ou une période difficile ?", coach: "Comment récupères-tu après une journée ou une période difficile ?",endurance:"Comment récupères-tu après un entraînement ou une course difficile ?"},
          hint:{base:"Sommeil, repos, ce qui t'aide à couper, le temps qu'il te faut pour retrouver ton énergie.",cabinet:"Sommeil, repos, ce qui t'aide à couper, le temps qu'il te faut pour retrouver ton énergie.", coach: "Sommeil, repos, ce qui t'aide à couper, le temps qu'il te faut pour retrouver ton énergie."},
          scaleTitle:'Qualité de ta récupération',low:'je ne récupère pas',high:'je récupère très bien',
          levers:{weak:{base:"repérer ce qui empêche de récupérer (sommeil, ruminations, charge) et installer un temps de coupure après les séances et les compétitions.",cabinet:"repérer ce qui empêche de récupérer (sommeil, ruminations, charge) et installer un temps de coupure dans la journée.", coach: "repérer ce qui empêche de récupérer (sommeil, ruminations, charge) et installer un temps de coupure dans la journée."}},
          followUp:{base:"Qu'est-ce qui t'aide vraiment à couper après une séance difficile, et que fais-tu à la place quand tu n'y arrives pas ?",cabinet:"Qu'est-ce qui t'aide vraiment à couper après une journée difficile, et que fais-tu à la place quand tu n'y arrives pas ?", coach: "Qu'est-ce qui t'aide vraiment à couper après une journée difficile, et que fais-tu à la place quand tu n'y arrives pas ?"}},
        {id:'q8c',code:'Q8c',label:'Place du plaisir',short:'Plaisir',
          prompt:{base:"Quelle place a le plaisir dans ta pratique en ce moment ?",cabinet:"Quelle place a le plaisir dans ton quotidien en ce moment ?", coach: "Quelle place a le plaisir dans ton quotidien en ce moment ?"},
          hint:{base:"Ce qui te fait encore plaisir, ce qui en a enlevé, depuis quand.",cabinet:"Ce qui te fait encore plaisir, ce qui en a enlevé, depuis quand.", coach: "Ce qui te fait encore plaisir, ce qui en a enlevé, depuis quand."},
          scaleTitle:'Place du plaisir',low:'plus aucun plaisir',high:'beaucoup de plaisir',
          levers:{weak:{base:"retrouver ce qui faisait plaisir dans la pratique et le remettre dans la semaine ; vérifier la fatigue et la pression autour.",cabinet:"retrouver ce qui faisait plaisir et le remettre dans la semaine ; vérifier la fatigue et la pression autour.", coach: "retrouver ce qui faisait plaisir et le remettre dans la semaine ; vérifier la fatigue et la pression autour."}},
          followUp:{base:"À quel moment de ta pratique as-tu eu du plaisir pour la dernière fois, et qu'est-ce qui se passait ?",cabinet:"À quel moment as-tu eu du plaisir pour la dernière fois, et qu'est-ce qui se passait ?", coach: "À quel moment as-tu eu du plaisir pour la dernière fois, et qu'est-ce qui se passait ?"}}
      ]},
      {id:'competition',title:{base:'Vécu en compétition',cabinet:"Situations importantes", coach: "Situations importantes"},items:[
        {id:'q9',code:'Q9',label:{base:'Fiabilité en compétition',cabinet:'Fiabilité en situation importante', coach: 'Fiabilité en situation importante'},short:{base:'Fiabilité compét.',cabinet:'Fiabilité', coach: 'Fiabilité'},
          prompt:{
            base:"Peux-tu te souvenir d'une compétition particulièrement réussie ?\n(Comment t'étais-tu préparé(e) ? Qu'as-tu retenu de cette expérience ?)",cabinet:"Peux-tu te souvenir d'une situation importante particulièrement réussie ?\n(Comment t'étais-tu préparé(e) ? Qu'as-tu retenu de cette expérience ?)", coach: "Peux-tu te souvenir d'une situation importante particulièrement réussie ?\n(Comment t'étais-tu préparé(e) ? Qu'as-tu retenu de cette expérience ?)",
            endurance:"Peux-tu te souvenir d'une course ou d'une épreuve particulièrement réussie ?\n(Comment t'étais-tu préparé(e) ? Qu'as-tu retenu de cette expérience ?)"},
          hint:"Décris l'état mental dans lequel tu étais. Quels éléments étaient sous ton contrôle ? Que ferais-tu pareil la prochaine fois ?",
          scaleTitle:{base:'Fiabilité en compétition',cabinet:'Fiabilité en situation importante', coach: 'Fiabilité en situation importante'},low:'très peu fiable',high:'toujours au niveau',
          levers:{weak:{base:'analyser les compétitions réussies pour identifier les conditions de réussite et bâtir une routine de préparation.',cabinet:"analyser les situations réussies pour identifier les conditions de réussite et bâtir une routine de préparation.", coach: "analyser les situations réussies pour identifier les conditions de réussite et bâtir une routine de préparation."}},
          followUp:{base:"Qu'est-ce qui est différent entre les jours où tu es au niveau et ceux où tu n'y es pas ?",endurance:"Qu'est-ce qui est différent entre les courses où tu es au niveau et celles où tu n'y es pas ?"}},
        {id:'q10',code:'Q10',label:'Capacité de rebond',short:'Rebond',
          prompt:{
            base:"Peux-tu te souvenir d'une compétition particulièrement difficile ou catastrophique ?\n(Comment l'expliques-tu ? Qu'en as-tu appris ?)",cabinet:"Peux-tu te souvenir d'une situation importante particulièrement difficile ?\n(Comment l'expliques-tu ? Qu'en as-tu appris ?)", coach: "Peux-tu te souvenir d'une situation importante particulièrement difficile ?\n(Comment l'expliques-tu ? Qu'en as-tu appris ?)",
            endurance:"Peux-tu te souvenir d'une course ou d'une épreuve particulièrement difficile ou catastrophique ?\n(Comment l'expliques-tu ? Qu'en as-tu appris ?)"},
          hint:"Analyse sans jugement : facteurs internes et externes. Qu'aurais-tu pu contrôler ? Quel apprentissage en retires-tu ?",
          scaleTitle:'Capacité de rebond',low:"j'abandonne vite",high:'rebond immédiat',
          levers:{weak:"travailler l'analyse sans jugement des échecs (interne / externe, contrôlable) et un protocole de rebond après une contre-performance."},
          followUp:{base:'Après une mauvaise compétition, combien de temps te faut-il pour repartir, et qu\'est-ce qui t\'aide ?',cabinet:"Après une situation difficile, combien de temps te faut-il pour repartir, et qu'est-ce qui t'aide ?", coach: "Après une situation difficile, combien de temps te faut-il pour repartir, et qu'est-ce qui t'aide ?",endurance:'Après une mauvaise course, combien de temps te faut-il pour repartir, et qu\'est-ce qui t\'aide ?'}}
      ]}
    ],
    /* Lectures croisées (valeurs ramenées sur 0-10 ; le stress est déjà inversé : 10 = bien géré). */
    insights:[
      {tone:'warn',all:[{item:'q3',op:'>=',v:7},{item:'q4',op:'<=',v:4}],text:{base:"Motivation forte mais entraînements peu satisfaisants : la motivation est là, l'écart vient probablement de la qualité ou du contenu des séances plutôt que de l'envie.",cabinet:"Motivation forte mais quotidien peu satisfaisant : la motivation est là, l'écart vient probablement de la qualité ou du contenu de l'activité plutôt que de l'envie.", coach: "Motivation forte mais quotidien peu satisfaisant : la motivation est là, l'écart vient probablement de la qualité ou du contenu de l'activité plutôt que de l'envie."}},
      {tone:'warn',all:[{item:'q1',op:'>=',v:7},{item:'q2',op:'<=',v:4}],text:'Confiance dans le court terme mais projet flou à long terme : risque de perte de sens, la trajectoire est à clarifier.'},
      {tone:'info',all:[{item:'q1',op:'<=',v:4},{item:'q2',op:'>=',v:7}],text:'Projet clair mais peu de confiance à court terme : découper en étapes mesurables pour relier le projet au quotidien.'},
      {tone:'warn',all:[{item:'q8',op:'<=',v:4},{item:'q9',op:'<=',v:4}],text:{base:"Stress élevé et faible fiabilité en compétition : le stress pèse peut-être sur l'expression du niveau. Priorité possible : outils de régulation avant et pendant la compétition.",cabinet:"Stress élevé et faible fiabilité en situation importante : le stress pèse peut-être sur l'expression du niveau. Priorité possible : outils de régulation avant et pendant la situation.", coach: "Stress élevé et faible fiabilité en situation importante : le stress pèse peut-être sur l'expression du niveau. Priorité possible : outils de régulation avant et pendant la situation."}},
      {tone:'warn',all:[{item:'q8',op:'<=',v:4},{item:'q10',op:'<=',v:4}],text:'Stress élevé et rebond difficile : la récupération après un échec est sans doute alourdie par la charge de stress.'},
      {tone:'warn',all:[{item:'q5',op:'<=',v:4},{item:'q6',op:'<=',v:4}],text:{base:"Relation à l'encadrement et ambiance de groupe faibles : l'environnement relationnel est fragile dans son ensemble.",cabinet:"Relation aux accompagnants et ambiance de groupe faibles : l'environnement relationnel est fragile dans son ensemble.", coach: "Relation aux accompagnants et ambiance de groupe faibles : l'environnement relationnel est fragile dans son ensemble."}},
      {tone:'warn',all:[{item:'q7',op:'<=',v:4},{item:'q8',op:'<=',v:4}],text:"Soutien familial faible et stress élevé : vérifier si des pressions de l'entourage alimentent le stress."},
      {tone:'info',all:[{item:'q9',op:'>=',v:7},{item:'q10',op:'<=',v:4}],text:'Fiable quand tout va bien, fragile après un échec : le rebond est le levier prioritaire.'},
      {tone:'good',all:[{item:'q10',op:'>=',v:7},{item:'q9',op:'<=',v:4}],text:"Bon rebond mais fiabilité irrégulière : s'appuyer sur la capacité de rebond pour stabiliser la préparation."},
      {tone:'warn',all:[{item:'q3',op:'>=',v:7},{item:'q8c',op:'<=',v:4}],text:"Motivation haute mais peu de plaisir : l'investissement tient peut-être par devoir ou par pression ; à explorer avec la fatigue et la récupération."},
      {tone:'warn',all:[{item:'q8',op:'<=',v:4},{item:'q8b',op:'<=',v:4}],text:"Stress élevé et récupération difficile : la charge s'accumule peut-être ; à croiser avec le sommeil et la fatigue."},
      {tone:'good',all:[{item:'q5',op:'>=',v:7},{item:'q6',op:'>=',v:7}],text:{base:"Environnement relationnel solide (encadrement et groupe) : une vraie ressource à utiliser dans le plan de travail.",cabinet:"Environnement relationnel solide (accompagnants et groupe) : une vraie ressource à utiliser dans le plan de travail.", coach: "Environnement relationnel solide (accompagnants et groupe) : une vraie ressource à utiliser dans le plan de travail."}}
    ]
  });
