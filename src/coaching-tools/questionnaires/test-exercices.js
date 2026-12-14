  /* =====================================================================
     EXERCICES PAR DIMENSION (bibliothèque par défaut, carte blanche donnée par Darius le 2026-10-02 ; il la fera évoluer
     avec l'usage : modification possible dans l'appli, écran « Exercices », enregistrée sur l'appareil).
     niveau : Solide / Plausible / À tester. « Solide » seulement quand une source est donnée dans la page Sources (clé src).
     Les textes peuvent contenir des jetons {{...}} (vocab.js). Aucun nom d'outil ni de source côté athlète.
     ===================================================================== */
  var TM_EXO_DEF={
    habiletes:{
      conc:[
        {id:'conc1',titre:"Routine de recentrage en 3 temps",duree:"1 min",consigne:"Après une distraction ou {{err}} : 1) une expiration lente, 2) un mot-clé court (par exemple « ici »), 3) un regard sur une cible précise. Répète-la à l'entraînement jusqu'à ce qu'elle soit automatique.",objectif:"Revenir à l'action en moins de dix secondes après une perturbation.",niveau:"Plausible",src:"routine"},
        {id:'conc2',titre:"Attention sur un point fixe",duree:"5 min",consigne:"Assis, fixe un point ou ta respiration. Dès que ton esprit part, note-le mentalement (« pensée ») et reviens au point. Compte combien de fois tu reviens : c'est ça, l'entraînement.",objectif:"Muscler le retour de l'attention, pas l'empêcher de partir.",niveau:"Plausible"},
        {id:'conc3',titre:"Entraînement avec distractions",duree:"10 min",consigne:"Pendant une séance, demande à un partenaire de créer des distractions (bruit, remarques, mouvements) pendant que tu fais {{act}}. Applique ta routine de recentrage à chaque fois.",objectif:"S'habituer aux perturbations avant de les rencontrer en compétition.",niveau:"Plausible"}],
      img:[
        {id:'img1',titre:"Imagerie guidée courte",duree:"5 min",consigne:"Yeux fermés, revis {{act}} réussi : ce que tu vois, entends et ressens dans ton corps. Reste à la vitesse réelle. Termine par la sensation de réussite.",objectif:"Rendre l'image nette, vivante et ressentie.",niveau:"Solide",src:"imag"},
        {id:'img2',titre:"Imagerie fidèle à la situation",duree:"5 min",consigne:"Place-toi dans la tenue, le lieu et la posture de {{cadre}}, puis imagine {{act}} dans cette situation. Le plus proche possible du réel : mêmes sensations, même rythme.",objectif:"Rapprocher l'image de la situation vécue.",niveau:"Plausible",src:"imag"},
        {id:'img3',titre:"Carnet d'images",duree:"3 min",consigne:"Après l'entraînement, écris en trois lignes l'image que tu viens de travailler et ce que tu as ressenti. Relis-la avant la prochaine séance.",objectif:"Installer une habitude quotidienne ou planifiée.",niveau:"À tester"}],
      plan:[
        {id:'plan1',titre:"Un objectif de progrès par séance",duree:"3 min",consigne:"Avant chaque séance, écris un objectif précis, difficile mais atteignable, qui dépend de toi (pas du résultat). Note en fin de séance s'il est atteint.",objectif:"Donner une direction concrète à chaque entraînement.",niveau:"Solide",src:"goal"},
        {id:'plan2',titre:"Plan en trois moments",duree:"10 min",consigne:"Pour {{cadre}} : écris ce que tu fais avant, pendant et juste après. Trois lignes par moment, pas plus. Relis-le la veille.",objectif:"Arriver avec un déroulé clair, sans improviser sous pression.",niveau:"Plausible"},
        {id:'plan3',titre:"Semaine type entraînement et repos",duree:"10 min",consigne:"Dessine ta semaine : séances, récupération, sommeil. Donne à chaque période de repos le même soin qu'à une séance. Ajuste si la fatigue dure plus de trois jours.",objectif:"Planifier le repos avec autant de soin que l'effort.",niveau:"Plausible"}],
      act:[
        {id:'act1',titre:"Repérer ma zone optimale",duree:"2 min / séance",consigne:"Avant et après chaque séance ou {{cadre}}, note ton niveau d'activation de 1 à 10 et ta performance. Au bout de quelques semaines, repère la zone où tu es le meilleur.",objectif:"Connaître les sensations qui correspondent à ton meilleur niveau.",niveau:"Plausible"},
        {id:'act2',titre:"Monter en activation",duree:"2 min",consigne:"Quand tu es trop bas : respirations plus rapides et dynamiques, mouvements vifs, musique, mot-clé énergique. Teste ce qui marche pour toi et garde-le.",objectif:"Se mettre en énergie à la demande, même fatigué.",niveau:"Plausible"},
        {id:'act3',titre:"Descendre en activation",duree:"3 min",consigne:"Quand tu es trop haut : inspire par le nez, expire lentement par la bouche, environ six respirations par minute. Relâche les épaules et la mâchoire à chaque expiration.",objectif:"Redescendre en quelques minutes.",niveau:"Solide",src:"breath"}],
      anx:[
        {id:'anx1',titre:"Respiration lente avant {{cadre}}",duree:"5 min",consigne:"Cinq secondes d'inspiration, cinq secondes d'expiration, pendant cinq minutes. Pratique-la tous les jours, pas seulement quand tu stresses.",objectif:"Calmer le corps et rendre l'outil disponible le jour J.",niveau:"Solide",src:"breath"},
        {id:'anx2',titre:"Relire mes sensations",duree:"5 min",consigne:"Note les sensations de ton corps avant {{cadre}} (mains moites, estomac, cœur). Pour chacune, écris : « mon corps se prépare ». Distingue ce qui vient de l'émotion et ce qui vient de l'effort.",objectif:"Ne plus interpréter chaque sensation comme un danger.",niveau:"Plausible",src:"anx"},
        {id:'anx3',titre:"Préparer les « et si »",duree:"10 min",consigne:"Liste trois inquiétudes fréquentes (mauvais résultat, geste raté…). Pour chacune, écris ce que tu fais concrètement si ça arrive. Relis la veille.",objectif:"Remplacer l'inquiétude vague par un plan.",niveau:"Plausible"}],
      rec:[
        {id:'rec1',titre:"Routine de coupure après {{cadre}}",duree:"10 min",consigne:"Toujours le même enchaînement : respiration lente, étirements doux, repas, écran éteint. Le but est de dire à ton corps que c'est fini.",objectif:"Relâcher le corps et préparer le sommeil.",niveau:"Plausible"},
        {id:'rec2',titre:"Routine de sommeil en déplacement",duree:"15 min",consigne:"Prépare une trousse : même ordre chaque soir, écrans coupés, dîner léger, chambre sombre. Emporte tes repères (oreiller, musique douce).",objectif:"S'endormir aussi bien ailleurs que chez soi.",niveau:"Plausible"},
        {id:'rec3',titre:"Relaxation musculaire guidée",duree:"10 min",consigne:"Contracte puis relâche chaque groupe musculaire, des pieds à la tête, en gardant une respiration lente. Fais-le allongé, de préférence le soir.",objectif:"Apprendre à relâcher les tensions à la demande.",niveau:"Plausible"}],
      conf:[
        {id:'conf1',titre:"Carnet de réussites",duree:"3 min / jour",consigne:"Chaque soir, note trois choses que tu as bien faites aujourd'hui, même petites, avec le fait précis (pas un jugement). Relis la liste avant {{cadre}}.",objectif:"Fonder la confiance sur des preuves vécues.",niveau:"Plausible"},
        {id:'conf2',titre:"Rejouer une réussite",duree:"5 min",consigne:"Choisis une réussite récente. Revis-la en détail : ce que tu faisais, pensais, ressentais. Termine par la phrase qui résume ce que tu sais faire.",objectif:"Se reconnecter à ses meilleures sensations.",niveau:"Plausible",src:"imag"},
        {id:'conf3',titre:"Après une erreur : le fait, pas le verdict",duree:"3 min",consigne:"Écris ce qui s'est passé en une phrase factuelle, puis ce que tu feras différemment. Évite « je suis nul » : décris l'action, pas la personne.",objectif:"Garder confiance quand les choses se passent mal.",niveau:"Plausible"}],
      eng:[
        {id:'eng1',titre:"Mon pourquoi",duree:"10 min",consigne:"Écris pourquoi tu pratiques ton sport, en quelques lignes, avec tes mots. Garde la phrase qui te touche le plus et affiche-la là où tu t'entraînes.",objectif:"Relier l'effort à ce qui compte vraiment pour toi.",niveau:"Plausible"},
        {id:'eng2',titre:"Engagement de la semaine",duree:"5 min",consigne:"Choisis un engagement concret et mesurable pour la semaine (par exemple trois séances complètes). Dis-le à quelqu'un de confiance. Fais le bilan dimanche.",objectif:"Transformer l'envie en actes.",niveau:"Plausible"},
        {id:'eng3',titre:"Choisir plutôt que subir",duree:"5 min",consigne:"Pour chaque sacrifice (sorties, repos, temps), écris : « Je choisis de… parce que… ». Si tu ne trouves pas de « parce que », c'est un sujet à aborder en séance.",objectif:"Vivre l'effort comme un choix.",niveau:"Plausible"}],
      peur:[
        {id:'peur1',titre:"Nommer et classer mes peurs",duree:"10 min",consigne:"Liste tes peurs (perdre, se tromper, décevoir) et note chacune de 1 à 10. Commence à travailler par la plus faible.",objectif:"Rendre les peurs précises pour pouvoir les travailler.",niveau:"Plausible"},
        {id:'peur2',titre:"S'exposer par paliers",duree:"à chaque séance",consigne:"À l'entraînement, crée une situation qui déclenche légèrement la peur (enjeu, regard, chrono). Reste-y quelques minutes, puis monte d'un cran la fois suivante.",objectif:"Habituer le corps et la tête à la situation redoutée.",niveau:"Plausible"},
        {id:'peur3',titre:"Pire, meilleur, probable",duree:"5 min",consigne:"Écris le pire scénario, le meilleur, puis le plus probable. Décide ce que tu fais dans chacun. Le plus probable est presque toujours gérable.",objectif:"Remettre la peur à sa taille réelle.",niveau:"Plausible"}],
      prat:[
        {id:'prat1',titre:"Séance mentale après l'entraînement",duree:"5 min",consigne:"Juste après la séance, rejoue mentalement les trois moments les mieux réussis : ce que tu fais, vois et ressens. Pas besoin de bouger.",objectif:"Prolonger le travail technique sans fatigue.",niveau:"Solide",src:"imag"},
        {id:'prat2',titre:"Rejouer une situation de {{cadre}}",duree:"10 min",consigne:"Imagine une situation de {{cadre}} du début à la fin, avec les décisions, les gestes et les émotions. Imagine aussi comment tu réagis à un problème.",objectif:"Se préparer mentalement à des scénarios variés.",niveau:"Plausible",src:"imag"},
        {id:'prat3',titre:"Mimer avant d'agir",duree:"2 min",consigne:"Avant la séance, mime lentement {{mime}} en ressentant le mouvement, puis lance-toi.",objectif:"Activer le geste sans le sur-contrôler.",niveau:"Plausible"}],
      dial:[
        {id:'dial1',titre:"Mots-clés personnels",duree:"10 min",consigne:"Choisis deux ou trois mots courts, adaptés à ce dont tu as besoin : un mot d'instruction (« cible », « souple ») pour la technique, un mot d'énergie (« vas-y ») pour la motivation. Entraîne-les pendant les séances.",objectif:"Avoir un discours intérieur utile, prêt à l'emploi.",niveau:"Solide",src:"self"},
        {id:'dial2',titre:"Écouter ma voix intérieure",duree:"5 min",consigne:"Pendant un entraînement, note ce que tu te dis après {{err}}. Après la séance, écris à côté la phrase que tu aurais aimé te dire.",objectif:"Repérer le discours qui nuit et préparer le remplaçant.",niveau:"Plausible",src:"self"},
        {id:'dial3',titre:"La phrase d'avant {{act}}",duree:"1 min",consigne:"Choisis une phrase courte et crédible à te dire juste avant {{act}}. Elle doit parler de ce que tu fais, pas du résultat.",objectif:"Installer un point d'appui avant le moment clé.",niveau:"Plausible",src:"self"}],
      emo:[
        {id:'emo1',titre:"Reset en 10 secondes",duree:"10 s",consigne:"Après {{err}} : un geste physique (frotter les mains, secouer les épaules), une expiration, puis on repart. Toujours le même geste.",objectif:"Couper la montée d'émotion et revenir à l'action.",niveau:"Plausible",src:"routine"},
        {id:'emo2',titre:"Mettre un mot sur l'émotion",duree:"2 min",consigne:"Quand tu sens monter une émotion, dis-toi précisément : « là, je ressens de la colère » (ou déception, peur). Nommer calme l'émotion.",objectif:"Prendre de la distance avec ce qu'on ressent.",niveau:"Plausible"},
        {id:'emo3',titre:"Plan « si… alors… »",duree:"10 min",consigne:"Écris trois phrases du type : « Si je suis contrarié par une décision, alors je fais ma respiration et je regarde ma cible. » Relis-les avant {{cadre}}.",objectif:"Décider à l'avance de la réaction, pour ne pas la subir.",niveau:"Plausible"}],
      auto:[
        {id:'auto1',titre:"Focus sur l'effet, pas sur le geste",duree:"à chaque séance",consigne:"Pendant {{act}}, porte ton attention sur la cible ou sur l'effet recherché plutôt que sur la position de ton corps. Compare avec les moments où tu te concentres sur le mouvement.",objectif:"Laisser les automatismes s'exprimer.",niveau:"Plausible"},
        {id:'auto2',titre:"Répéter en conditions variées",duree:"10 min",consigne:"Répète {{act}} en changeant les conditions (fatigue, bruit, enjeu, consigne simple). L'objectif est que le geste tienne sans que tu y penses.",objectif:"Rendre le geste fiable sous pression.",niveau:"Plausible"},
        {id:'auto4',titre:"Réécrire mes consignes : du corps vers l'effet",duree:"10 min",consigne:"Note les consignes que tu te donnes pendant {{act}} (par exemple « garde le coude verrouillé »). Réécris chacune en pensant à l'effet ou à la cible (par exemple « envoie la balle à travers la cible »). Garde pour la séance celle qui te parle le plus, et repère si le geste devient plus fluide.",objectif:"Remplacer une consigne centrée sur une partie du corps par une consigne centrée sur l'effet.",niveau:"Plausible"},
        {id:'auto5',titre:"Deux repères externes et un mot-clé de relâchement",duree:"5 min",consigne:"Choisis deux repères hors de ton corps pour {{act}} (une cible, une trajectoire, une image comme « pousser le sol ») et un mot court qui évoque le relâchement au moment de l'action. Utilise-les à l'entraînement avant de les garder pour {{cadre}}.",objectif:"Garder l'attention tournée vers l'extérieur au moment d'agir, sans rigidité.",niveau:"À tester"},
        {id:'auto3',titre:"Se faire confiance",duree:"1 min",consigne:"Avant {{act}}, dis-toi « je sais le faire » puis agis sans commenter. Après coup seulement, analyse.",objectif:"Séparer le moment d'agir du moment d'analyser.",niveau:"Plausible"}],
      mot:[
        {id:'mot1',titre:"Trois raisons personnelles",duree:"5 min",consigne:"Écris trois raisons pour lesquelles tu fais cet effort, qui viennent de toi et pas des autres. Relis-les quand l'envie baisse.",objectif:"Relier l'effort à ce qui compte pour toi.",niveau:"Plausible"},
        {id:'mot2',titre:"Un choix qui m'appartient",duree:"5 min",consigne:"Choisis une chose dans ta préparation que tu décides toi-même cette semaine (un exercice, un horaire, un objectif) et fais-la à ta façon.",objectif:"Renforcer le sentiment de liberté de choix.",niveau:"À tester"},
        {id:'mot3',titre:"Preuves de progrès",duree:"3 min",consigne:"Chaque semaine, note une chose que tu fais mieux qu'il y a un mois. Relis la liste quand tu doutes.",objectif:"Nourrir le sentiment de compétence.",niveau:"Plausible"}],
      neg:[
        {id:'neg1',titre:"Pensée, puis alternative réaliste",duree:"5 min",consigne:"Écris une pensée négative fréquente (« je vais encore rater »). À côté, écris une alternative réaliste, pas forcée (« je me suis préparé, je fais ce que je sais faire »).",objectif:"Remplacer les pensées d'échec par des pensées utiles.",niveau:"Plausible",src:"self"},
        {id:'neg2',titre:"Observer la pensée",duree:"2 min",consigne:"Quand une pensée négative arrive, dis : « je remarque que je pense que… », puis reviens à ton action. La pensée peut rester, elle n'a pas à décider.",objectif:"Ne plus se laisser embarquer par le dialogue négatif.",niveau:"À tester"},
        {id:'neg3',titre:"Phrase d'ancrage",duree:"5 min",consigne:"Écris une phrase vraie et positive sur toi comme athlète, appuyée sur un fait. Répète-la avant {{cadre}} et après une erreur.",objectif:"Garder un point d'appui quand les pensées négatives arrivent.",niveau:"Plausible",src:"self"}],
      /* 5.12.124 : « Accepter et agir » (approches par l'acceptation, MAC et ACT : méta-analyses favorables contre l'anxiété de compétition, classement des méthodes imprécis) */
      acc:[
        {id:'acc1',titre:"Nommer et laisser passer",duree:"2 min",consigne:"Quand une pensée gênante arrive, dis-toi : « j'ai la pensée que… » (par exemple « j'ai la pensée que je vais rater »). Ne cherche ni à la chasser ni à la discuter, puis ramène ton attention sur la prochaine chose à faire.",objectif:"Prendre du recul avec ses pensées sans lutter contre elles.",niveau:"Plausible"},
        {id:'acc2',titre:"Mon geste de la journée",duree:"5 min",consigne:"Le matin, choisis une action qui compte pour toi dans {{act}} (par exemple : « je vais au contact », « je demande le ballon »). Pendant la séance, fais-la même si tu es nerveux. Le soir, note si tu l'as faite, pas comment tu te sentais.",objectif:"Agir selon ce qui compte, avec la nervosité plutôt que contre elle.",niveau:"Plausible"}]
    }
  };

  /* Autres tests : les exercices sont rattachés aux blocs (pas de dimensions). On réutilise ceux du Profil quand ils conviennent. */
  (function(){
    TM_EXO_DEF.habiletes.but=[
      {id:'but1',titre:"Un objectif précis, mesurable, daté",duree:"5 min",consigne:"Écris un objectif pour les deux prochaines semaines avec un chiffre et une date (par exemple « 4 séances sur 5 faites »). Remplace tout objectif vague (« progresser », « être meilleur ») par une version mesurable.",objectif:"Savoir à tout moment si l'objectif est atteint ou non.",niveau:"Plausible"},
      {id:'but2',titre:"Objectif de résultat, de performance, de processus",duree:"10 min",consigne:"Pour {{cadre}}, écris trois objectifs : un de résultat (ce que j'obtiens), un de performance (ce que je réalise, indépendamment des autres) et un de processus (ce que je fais, dans mon contrôle). Garde le processus comme repère principal.",objectif:"Ancrer l'attention sur ce que tu contrôles.",niveau:"Plausible"},
      {id:'but3',titre:"Bilan et ajustement hebdomadaire",duree:"5 min",consigne:"Chaque semaine, note si l'objectif est atteint, ce qui a aidé ou gêné, puis ajuste-le (plus facile, plus difficile ou reformulé) au lieu de l'abandonner.",objectif:"Garder des objectifs vivants et ajustés.",niveau:"Plausible"}];
    TM_EXO_DEF.habiletes.relax=[
      {id:'rlx1',titre:"Respiration à expiration longue",duree:"3 min",consigne:"Inspire 4 secondes, expire 6 à 8 secondes, pendant 3 minutes. Pratique-la d'abord au calme, puis avant {{cadre}}.",objectif:"Disposer d'un outil simple de détente utilisable partout.",niveau:"Plausible"},
      {id:'rlx2',titre:"Contracter puis relâcher",duree:"8 min",consigne:"Allongé ou assis, contracte un groupe musculaire 5 secondes (mains, bras, épaules, jambes), puis relâche 15 secondes en observant la différence. Fais le tour du corps.",objectif:"Repérer les tensions et apprendre à les relâcher à la demande.",niveau:"Plausible"},
      {id:'rlx3',titre:"Balayage corporel rapide",duree:"2 min",consigne:"Avant {{cadre}} ou entre deux efforts, passe mentalement du visage aux pieds : mâchoire, épaules, mains, ventre. Relâche chaque zone sur une expiration.",objectif:"Détendre le corps en quelques instants, sans matériel.",niveau:"À tester"}];
    TM_EXO_DEF.habiletes.recent=[
      {id:'rcn1',titre:"Mot-clé de retour au présent",duree:"2 min",consigne:"Choisis un mot ou un geste court (« ici », presser le pouce contre l'index). Utilise-le à chaque perte de fil, d'abord à l'entraînement, puis dans les situations importantes.",objectif:"Raccourcir le temps pour revenir à l'essentiel.",niveau:"Plausible"},
      {id:'rcn2',titre:"Plan de distractions",duree:"10 min",consigne:"Liste les trois distractions les plus fréquentes autour de {{cadre}} (bruit, public, pensées, interruptions). Pour chacune, écris la réponse précise : « Si cela arrive, alors je… ».",objectif:"Ne plus subir les parasites mais les anticiper.",niveau:"Plausible"},
      {id:'rcn3',titre:"Après {{err}} : respirer, nommer, repartir",duree:"1 min",consigne:"Après {{err}}, prends une expiration, nomme en un mot ce qui vient d'arriver, puis tourne-toi vers la prochaine action. Répète-le dans les situations d'entraînement avant de l'utiliser en compétition.",objectif:"Enchaîner sans ruminer.",niveau:"Plausible"}];
    var H={};Object.keys(TM_EXO_DEF.habiletes).forEach(function(d){TM_EXO_DEF.habiletes[d].forEach(function(e){H[e.id]=e})});
    function pick(ids){return ids.map(function(i){return JSON.parse(JSON.stringify(H[i]))})}
    TM_EXO_DEF.ppi={
      conf:pick(['conf1','conf2','conf3']),
      eneg:pick(['emo1','emo2','anx1']),
      att:pick(['conc1','conc2','conc3']),
      vis:pick(['img1','img2','img3']),
      mot:pick(['eng1','eng2','eng3']),
      epos:[
        {id:'pp_e1',titre:"Trois moments de plaisir",duree:"3 min",consigne:"Après chaque séance, note trois moments où tu as pris du plaisir ou ressenti de l'énergie. Relis-les avant la prochaine.",objectif:"Repérer et réactiver les sources d'énergie positive.",niveau:"Plausible"},
        {id:'pp_e2',titre:"Aimer {{cadre}} malgré les difficultés",duree:"5 min",consigne:"Écris trois raisons pour lesquelles tu aimes {{cadre}}, même quand c'est dur, et relis-les juste avant.",objectif:"Garder du plaisir dans les moments difficiles.",niveau:"Plausible"},
        {id:'pp_e3',titre:"Célébrer une petite réussite",duree:"1 min",consigne:"À chaque bonne action ou bonne séance, marque un geste ou une phrase de satisfaction, même discrète.",objectif:"Nourrir les émotions positives pendant l'effort.",niveau:"À tester"}],
      atti:pick(['neg1','dial1','neg3'])
    };
    var REL=[
      {id:'rel1',titre:"Demander un retour précis",duree:"5 min",consigne:"Après une séance, demande à ton coach ou à un partenaire : « Une chose que j'ai bien faite, une chose à améliorer ». Écoute sans te défendre et note-les.",objectif:"Utiliser l'entourage comme ressource.",niveau:"Plausible"},
      {id:'rel2',titre:"Remercier et reconnaître",duree:"2 min",consigne:"À la fin de chaque séance, dis merci à une personne (partenaire, coach, bénévole) en précisant ce qu'elle a fait. Une fois par séance, pas plus.",objectif:"Renforcer le climat de respect et d'entraide.",niveau:"À tester"},
      {id:'rel3',titre:"Écoute active d'un partenaire",duree:"5 min",consigne:"Pendant une pause, demande à un partenaire comment il vit la séance. Reformule ce qu'il dit sans donner de conseil.",objectif:"Développer l'humilité et l'écoute.",niveau:"À tester"}];
    var RIG=[
      {id:'rig1',titre:"Routine d'entraînement fixe",duree:"10 min",consigne:"Écris toujours les mêmes étapes avant une séance : tenue, échauffement, objectif du jour. Fais-les dans le même ordre, même quand tu n'en as pas envie.",objectif:"S'appuyer sur la routine plutôt que sur la motivation du moment.",niveau:"Plausible",src:"routine"},
      {id:'rig2',titre:"Journal de séance",duree:"3 min",consigne:"Après chaque séance : ce que j'ai fait, ce que j'ai tenu, ce que je change. Trois lignes. Relis-le une fois par semaine.",objectif:"Mesurer sa constance dans le temps.",niveau:"Plausible"},
      {id:'rig3',titre:"Si… alors… pour les jours sans",duree:"5 min",consigne:"Écris : « Si je n'ai pas envie de m'entraîner, alors je fais au moins les dix premières minutes. » Applique-la dès la prochaine fois.",objectif:"Tenir ses engagements même quand l'envie baisse.",niveau:"Plausible"}];
    var ADA=[
      {id:'ada1',titre:"Préparer un plan B",duree:"10 min",consigne:"Pour {{cadre}}, écris trois imprévus possibles (météo, retard, adversaire différent) et ce que tu fais dans chaque cas.",objectif:"S'ajuster vite aux imprévus.",niveau:"Plausible"},
      {id:'ada2',titre:"S'entraîner à l'imprévu",duree:"10 min",consigne:"Change une condition de ta séance (horaire, lieu, partenaire, règle). Note comment tu t'ajustes et ce qui t'a aidé.",objectif:"Rendre l'adaptation naturelle.",niveau:"À tester"},
      {id:'ada3',titre:"Préparer ma séance seul",duree:"10 min",consigne:"Une fois par semaine, construis toi-même ta séance (objectif, contenu, bilan) avant d'en parler avec ton coach.",objectif:"Gagner en autonomie.",niveau:"Plausible",src:"goal"}];
    var OBJ=[
      {id:'obj1',titre:"Objectif de saison en étapes",duree:"15 min",consigne:"Écris ton objectif de la saison, puis découpe-le à l'envers : ce qu'il faut avoir fait dans trois mois, un mois, une semaine. Relis-le chaque lundi.",objectif:"Relier le projet à l'action de la semaine.",niveau:"Solide",src:"goal"},
      {id:'obj2',titre:"Bilan d'objectifs avec le coach",duree:"15 min",consigne:"En fin de saison ou de cycle : ce qui est atteint, ce qui ne l'est pas, pourquoi, et le nouvel objectif. À faire avec ton coach ou tes parents.",objectif:"Mesurer ses progrès et les relancer.",niveau:"Plausible"}];
    TM_EXO_DEF.habiletesbase={
      obj:OBJ.concat(pick(['plan1'])),
      rel:pick(['act3','anx1','rec3']),
      img:pick(['img1','img2','prat3']),
      conc:pick(['conc1','conc2','conc3'])};
    TM_EXO_DEF.forcementale={
      engagement:pick(['eng1','eng2','eng3']),
      rigueur:RIG,
      relations:REL,
      mental:pick(['conf1','conf2','emo1','dial1']),
      adaptation:ADA};
    TM_EXO_DEF.checkup={
      objectifs:OBJ.concat(pick(['plan1'])),
      motivation:pick(['eng1','eng2','eng3']),
      relations:REL,
      stress:pick(['anx1','act3','anx3','rec1']),
      competition:pick(['plan2','conc1','conf3','emo1'])};
  })();

  /* Cabinet (hors sport) : exercices d'activité physique (only:['cabinet']) et bibliothèque du test « Rapport à l'activité physique ». */
  (function(){
    var C={
      act:{id:'cab_act',titre:"Marche attentive de dix minutes",duree:"10 min",consigne:"Marche à ton rythme et porte ton attention sur les appuis des pieds, la respiration, les bruits autour de toi. Quand l'esprit part, reviens à tes pas.",objectif:"Se mettre en mouvement et se recentrer, sans performance à réaliser.",niveau:"Plausible",only:['cabinet']},
      conf:{id:'cab_conf',titre:"Un mouvement choisi par jour",duree:"5 min / jour",consigne:"Choisis un mouvement simple (marche, étirements, escaliers, vélo) et fais-le chaque jour à la même heure. Coche-le dans ton agenda. Tu peux t'arrêter à deux minutes les jours difficiles.",objectif:"Retrouver confiance par des petites réussites répétées.",niveau:"Plausible",only:['cabinet']},
      eng:{id:'cab_eng',titre:"Un rendez-vous sportif fixe",duree:"1 fois / semaine",consigne:"Fixe un créneau hebdomadaire (jour, heure, lieu, éventuellement avec quelqu'un) pour une activité physique. Traite-le comme un rendez-vous important.",objectif:"Installer un engagement régulier et concret.",niveau:"Plausible",only:['cabinet']}};
    function addTo(tid,dim,e){var l=TM_EXO_DEF[tid][dim];if(l)l.push(JSON.parse(JSON.stringify(e)))}
    addTo('habiletes','act',C.act);addTo('habiletes','conf',C.conf);addTo('habiletes','eng',C.eng);
    addTo('forcementale','engagement',C.eng);addTo('forcementale','mental',C.conf);addTo('habiletesbase','rel',C.act);
    /* Coach sportif (2.13) : exercices de régulation et de posture pour l'entraîneur, trames de départ à relire par Darius (niveaux « Plausible » ou « À tester » seulement). */
    TM_EXO_DEF.emotionssport={
      dec:[
        {id:'em_d1',titre:"Mon carnet de déclencheurs",duree:"3 min / séance",consigne:"Après chaque séance, note la situation qui t'a fait monter (un mot ou une scène), son intensité de 1 à 10 et ce que tu as senti dans ton corps. Au bout de deux semaines, repère ce qui revient.",objectif:"Passer de « ça m'énerve » à des situations précises et prévisibles.",niveau:"Plausible"},
        {id:'em_d2',titre:"L'histoire que je me raconte",duree:"5 min",consigne:"Pour un déclencheur, écris la phrase que tu te dis à ce moment-là (« il le fait exprès », « je perds mon temps »). Écris ensuite une autre explication possible, plus neutre.",objectif:"Desserrer l'interprétation qui nourrit l'émotion.",niveau:"Plausible"},
        {id:'em_d3',titre:"Préparer le scénario",duree:"5 min",consigne:"Choisis un déclencheur fréquent. Écris : « Quand cela arrive, je fais… » avec un geste et une phrase précis. Relis-le avant la prochaine séance.",objectif:"Anticiper pour réagir moins à chaud.",niveau:"Plausible"}],
      vis:[
        {id:'em_v1',titre:"Le miroir d'un tiers",duree:"10 min",consigne:"Demande à une personne de confiance (adjoint, collègue, athlète majeur) : « Qu'est-ce qui se voit chez moi quand je suis agacé ? ». Note sans te justifier et remercie.",objectif:"Connaître ce que les autres perçoivent réellement.",niveau:"À tester"},
        {id:'em_v2',titre:"Filmer dix minutes de séance",duree:"15 min",consigne:"Avec l'accord des athlètes (et du club ou des parents pour des mineurs), filme dix minutes de séance. Regarde d'abord sans le son (posture, visage), puis avec (ton, mots). Note un geste à garder et un à changer.",objectif:"Voir ce que les athlètes voient.",niveau:"À tester"},
        {id:'em_v3',titre:"Le ton avant les mots",duree:"2 min",consigne:"Avant de parler à un athlète après une erreur, baisse le volume et ralentis le débit d'un cran. Observe l'effet sur sa réaction.",objectif:"Garder une voix posée au moment où l'on est tenté de la durcir.",niveau:"À tester"}],
      reg:[
        {id:'em_r1',titre:"Les dix secondes",duree:"1 min",consigne:"Dès que tu sens la montée, compte dix secondes en silence avant de parler ou d'agir, les pieds bien posés au sol. Entraîne-toi d'abord sur de petites contrariétés pour que cela devienne un réflexe.",objectif:"Mettre un espace entre l'émotion et la réaction.",niveau:"Plausible"},
        {id:'em_r2',titre:"Nommer ce que je ressens",duree:"1 min",consigne:"Dis-toi intérieurement, en une phrase : « là, c'est de la colère » ou « de la déception » ou « de la peur ». Mettre un mot dessus aide souvent à prendre de la distance.",objectif:"Prendre du recul en mettant des mots sur l'émotion.",niveau:"Plausible"},
        {id:'em_r3',titre:"Expirer plus long",duree:"3 min",consigne:"Inspire par le nez en quatre secondes, expire lentement par la bouche en six à huit secondes, pendant une à trois minutes. Pratique-le chaque jour, puis utilise-le entre deux exercices. L'outil Respiration de l'appli propose des rythmes guidés.",objectif:"Calmer le corps pour retrouver des moyens de réfléchir.",niveau:"Plausible"}],
      rec:[
        {id:'em_c1',titre:"Sas de décompression",duree:"5 min",consigne:"Avant de monter en voiture ou de rentrer chez toi, prends cinq minutes : expirations lentes, étirements, puis une phrase pour clore la séance (« c'est fini pour aujourd'hui »).",objectif:"Ne pas ramener la tension du terrain à la maison.",niveau:"Plausible"},
        {id:'em_c2',titre:"Réparer avec l'athlète",duree:"5 min",consigne:"Si tu as été trop dur, reviens vers l'athlète au prochain contact : décris ce qui s'est passé, reconnais ta part, dis ce que tu feras différemment. Sans te justifier.",objectif:"Réparer la relation et montrer l'exemple.",niveau:"À tester"},
        {id:'em_c3',titre:"Trois lignes de bilan",duree:"3 min",consigne:"Le soir, écris : ce qui s'est passé, ce que j'ai fait, ce que je retiens pour la prochaine fois. Décris des actions, pas un jugement sur toi.",objectif:"Transformer une réaction en apprentissage.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.savoiretresport={
      eco:[
        {id:'sv_e1',titre:"Trois questions avant ma consigne",duree:"5 min",consigne:"Avant de corriger, pose trois questions ouvertes à l'athlète : « Qu'est-ce que tu as ressenti ? », « Qu'est-ce que tu veux essayer ? », « De quoi as-tu besoin ? ». Écoute jusqu'au bout.",objectif:"Écouter avant de diriger.",niveau:"À tester"},
        {id:'sv_e2',titre:"Le temps de parole",duree:"2 min / séance",consigne:"À chaque séance, note combien d'athlètes ont pris la parole en dehors de toi. Cherche à augmenter ce nombre d'une séance à l'autre.",objectif:"Faire de la place à la parole des athlètes.",niveau:"À tester"}],
      jus:[
        {id:'sv_j1',titre:"Compter mes attentions",duree:"1 séance",consigne:"Pendant une séance, note discrètement combien de retours tu donnes à chaque athlète. Regarde qui en reçoit peu ou beaucoup et réajuste à la séance suivante.",objectif:"Repérer les écarts de traitement dont on n'a pas conscience.",niveau:"À tester"},
        {id:'sv_j2',titre:"Expliquer une décision en trois phrases",duree:"5 min",consigne:"Pour une décision de sélection ou de rôle, prépare trois phrases : le critère, ce que tu as constaté, ce que l'athlète peut faire pour évoluer. Dis-les en tête à tête.",objectif:"Rendre les décisions compréhensibles, même quand elles déçoivent.",niveau:"Plausible"}],
      coh:[
        {id:'sv_c1',titre:"Mes trois règles pour moi",duree:"10 min",consigne:"Écris trois règles que tu demandes à tes athlètes (ponctualité, respect, sang-froid). Note chaque soir si tu les as appliquées à toi-même.",objectif:"Aligner ce qu'on demande et ce qu'on fait.",niveau:"À tester"},
        {id:'sv_c2',titre:"Même message partout",duree:"5 min",consigne:"Avant une prise de parole difficile, écris ce que tu diras au groupe et ce que tu diras en tête à tête. Cherche les écarts et ajuste pour que le fond soit le même.",objectif:"Rester cohérent entre public et privé.",niveau:"À tester"}],
      err:[
        {id:'sv_f1',titre:"Le fait, l'effet, l'essai",duree:"2 min",consigne:"Pour un retour sur une erreur : ce que j'ai vu (un fait), l'effet sur le jeu ou la séance, ce qu'on essaie la prochaine fois. Pas de jugement sur la personne.",objectif:"Corriger sans humilier.",niveau:"Plausible"},
        {id:'sv_f2',titre:"Dire « je me suis trompé »",duree:"1 min",consigne:"Cette semaine, reconnais une erreur devant le groupe en une phrase, sans te justifier, puis dis ce que tu fais pour la corriger.",objectif:"Montrer par l'exemple que l'erreur est normale.",niveau:"À tester"}],
      dir:[
        {id:'sv_d1',titre:"Le bon moment, le bon lieu",duree:"3 min",consigne:"Pour un retour difficile, décide à l'avance quand, où et qui est présent. Privilégie le tête-à-tête et un délai de quelques heures plutôt que la réaction à chaud.",objectif:"Donner un retour que l'athlète peut entendre.",niveau:"Plausible"},
        {id:'sv_d2',titre:"Reformuler avant de corriger",duree:"1 min",consigne:"Avant de corriger, reformule en une phrase ce que l'athlète essayait de faire : « Tu voulais… ». Corrige ensuite.",objectif:"Montrer qu'on a compris avant de dire ce qui ne va pas.",niveau:"À tester"}]
    };
    TM_EXO_DEF.autonomiesport={
      aut:[
        {id:'au_a1',titre:"Deux options",duree:"2 min",consigne:"Pour un exercice, propose deux variantes valables et laisse l'athlète choisir. Observe ce qui change dans son engagement.",objectif:"Donner de l'initiative sans perdre le cadre.",niveau:"Plausible"},
        {id:'au_a2',titre:"Le pourquoi en une phrase",duree:"1 min",consigne:"Pour chaque exercice ou règle, donne la raison en une phrase (« pour que… »). Évite « parce que c'est comme ça ».",objectif:"Expliquer le sens de ce qu'on demande.",niveau:"Plausible"}],
      str:[
        {id:'au_s1',titre:"Mes attentes en trois lignes",duree:"10 min",consigne:"Écris pour le groupe ou pour chaque athlète ce que tu attends de la séance : l'effort, le comportement, l'objectif. Dis-le au début de la séance.",objectif:"Rendre le cadre clair et partagé.",niveau:"Plausible"},
        {id:'au_s2',titre:"Retour précis en deux temps",duree:"1 min",consigne:"Pour chaque retour : un point réussi (précis), un point à ajuster (précis) et comment. Évite « bien » et « pas bien ».",objectif:"Donner des informations utilisables pour progresser.",niveau:"Plausible"}],
      ctl:[
        {id:'au_k1',titre:"Remplacer la menace",duree:"5 min",consigne:"Repère les phrases qui jouent sur la peur de perdre sa place (« si tu continues, tu ne joues pas »). Remplace-les par une phrase qui explique le bénéfice de ce que tu demandes.",objectif:"Motiver sans pression ni peur.",niveau:"Plausible"},
        {id:'au_k2',titre:"Demander avant de décider",duree:"3 min",consigne:"Une fois par semaine, demande l'avis d'un athlète avant une décision qui le concerne. Tu peux ensuite décider autrement, en lui expliquant pourquoi.",objectif:"Partager un peu le pouvoir sans le perdre.",niveau:"À tester"}],
      lie:[
        {id:'au_l1',titre:"Une minute par athlète",duree:"1 min / athlète",consigne:"En début ou en fin de séance, prends une minute avec un athlète pour lui demander comment il va, sans parler de performance. Fais-le à tour de rôle.",objectif:"Montrer de l'intérêt pour la personne.",niveau:"À tester"},
        {id:'au_l2',titre:"Dire que j'y crois",duree:"1 min",consigne:"Une fois par semaine, dis à un athlète précis ce que tu vois de lui qui te fait croire en lui, avec un exemple concret.",objectif:"Nourrir la confiance de l'athlète.",niveau:"À tester"}]
    };
    TM_EXO_DEF.presencesport={
      att:[
        {id:'pr_a1',titre:"Arriver sur le terrain",duree:"1 min",consigne:"Avant la séance, fais trois respirations lentes, regarde le lieu, puis dis-toi en une phrase ce que tu veux voir aujourd'hui.",objectif:"Arriver vraiment présent.",niveau:"Plausible"},
        {id:'pr_a2',titre:"Cinq minutes sans téléphone",duree:"5 min",consigne:"Range ton téléphone pendant toute la séance. Pendant cinq minutes, observe sans intervenir : regards, postures, ambiance.",objectif:"Remettre l'attention sur ce qui se passe.",niveau:"À tester"}],
      lec:[
        {id:'pr_l1',titre:"Météo du groupe",duree:"1 min",consigne:"En arrivant, note en un mot l'ambiance du groupe ou l'état de l'athlète. Vérifie ensuite auprès d'un athlète si tu t'es trompé.",objectif:"Affiner la lecture de ceux qu'on entraîne.",niveau:"À tester"},
        {id:'pr_l2',titre:"Mon état, leur état",duree:"2 min",consigne:"Avant la séance, note ton état de 1 à 10. Observe pendant la séance si le groupe ou l'athlète suit ton énergie, en bien ou en mal.",objectif:"Voir l'effet de son propre état sur les autres.",niveau:"À tester"}],
      pau:[
        {id:'pr_p1',titre:"Le point d'arrêt",duree:"30 s",consigne:"Prévois dans la séance un moment de trente secondes entre deux exercices : tu ne dis rien, tu regardes l'ensemble, tu respires.",objectif:"Garder du recul pendant l'action.",niveau:"À tester"},
        {id:'pr_p2',titre:"Laisser ma journée à la porte",duree:"1 min",consigne:"Avant d'entrer sur le terrain, nomme une chose que tu laisses à l'extérieur et que tu reprendras à la sortie.",objectif:"Séparer sa journée de sa séance.",niveau:"À tester"}]
    };
    TM_EXO_DEF.chargesport={
      cha:[
        {id:'ca_c1',titre:"Mon semainier",duree:"15 min",consigne:"Écris tous tes engagements de la semaine. Barre ce qui peut être délégué ou reporté. Protège un créneau de repos.",objectif:"Alléger la charge visible.",niveau:"Plausible"},
        {id:'ca_c2',titre:"Un jour sans sport",duree:"1 jour",consigne:"Garde un jour par semaine sans sport, sans messages ni préparation. Préviens ton entourage sportif à l'avance.",objectif:"Se donner une vraie coupure.",niveau:"À tester"}],
      pre:[
        {id:'ca_p1',titre:"Ce qui dépend de moi",duree:"10 min",consigne:"Liste tes pressions (résultats, dirigeants, parents). Sépare ce qui dépend de toi de ce qui n'en dépend pas. Choisis une seule chose sur laquelle agir cette semaine.",objectif:"Concentrer son énergie sur ce qu'on peut changer.",niveau:"Plausible"},
        {id:'ca_p2',titre:"Clarifier mes attentes avec le club",duree:"30 min",consigne:"Demande un temps d'échange avec ton responsable pour définir ensemble les objectifs de la saison et ce que tu peux maîtriser. Note ce qui est convenu.",objectif:"Réduire la pression due au flou des attentes.",niveau:"À tester"}],
      sou:[
        {id:'ca_s1',titre:"Un pair de confiance",duree:"20 min / mois",consigne:"Choisis un entraîneur avec qui parler de tes doutes. Propose-lui un échange de vingt minutes par mois, à tour de rôle.",objectif:"Sortir de la solitude de la décision.",niveau:"Plausible"},
        {id:'ca_s2',titre:"Demander de l'aide",duree:"5 min",consigne:"Choisis une tâche à confier à un adjoint, un bénévole ou un parent, et demande-le clairement.",objectif:"Partager la charge.",niveau:"À tester"}],
      rec:[
        {id:'ca_r1',titre:"Rituel de fin de semaine",duree:"30 min",consigne:"Chaque fin de semaine, prends trente minutes pour toi : marche, activité physique pour toi, ou toute activité sans lien avec le coaching.",objectif:"Recharger ses ressources.",niveau:"Plausible"},
        {id:'ca_r2',titre:"Mes trois sources de plaisir",duree:"10 min",consigne:"Liste trois moments de ton métier où tu ressens de la joie. Programme-en un cette semaine.",objectif:"Retrouver le plaisir d'entraîner.",niveau:"À tester"}]
    };
    TM_EXO_DEF.cadresport={
      con:[
        {id:'cs_c1',titre:"Mon cadre en une page",duree:"20 min",consigne:"Écris sur une page ce que tu annonces aux athlètes et aux parents en début de saison : objectifs, règles, ce qui est confidentiel, ce qui ne l'est pas. Relis-la avec un pair ou le responsable du club.",objectif:"Rendre le cadre explicite.",niveau:"Plausible"},
        {id:'cs_c2',titre:"Avant de transmettre",duree:"5 min",consigne:"Avant de répéter une information sur un athlète, demande-toi : à qui je la dis, pourquoi, et l'athlète (ou ses parents) le sait-il ? Note trois situations où tu t'es posé la question.",objectif:"Prendre l'habitude de prévenir.",niveau:"À tester"}],
      sec:[
        {id:'cs_s1',titre:"Qui alerter, dans quel ordre",duree:"15 min",consigne:"Écris les personnes à joindre si un athlète te confie un danger : responsable du club, référent de la fédération, 119 pour un mineur. Note leurs coordonnées dans ton téléphone.",objectif:"Savoir agir sans improviser.",niveau:"Plausible"},
        {id:'cs_s2',titre:"Mes règles de déplacement et de vestiaire",duree:"15 min",consigne:"Liste tes situations avec un mineur (voiture, vestiaire, bureau, messages). Pour chacune, fixe une règle simple : porte ouverte, deuxième adulte, message dans un groupe.",objectif:"Se protéger et protéger les athlètes.",niveau:"À tester"}],
      lim:[
        {id:'cs_l1',titre:"Ce qui est mon rôle, ce qui ne l'est pas",duree:"15 min",consigne:"Fais deux colonnes : ce que je peux décider ou conseiller, ce que je laisse au médecin, au kiné ou à un psychologue. Garde la liste sous la main.",objectif:"Clarifier les limites du rôle.",niveau:"Plausible"},
        {id:'cs_l2',titre:"Mon carnet d'adresses",duree:"20 min",consigne:"Rassemble les coordonnées d'un médecin du sport, d'un kiné et d'un psychologue vers qui orienter. Prépare une phrase pour proposer l'orientation à un athlète ou à ses parents.",objectif:"Orienter sans attendre.",niveau:"À tester"}],
      fro:[
        {id:'cs_f1',titre:"Mes trois règles personnelles",duree:"10 min",consigne:"Choisis trois règles de distance professionnelle (remarques, contacts, cadeaux, messages privés). Dis-les à un pair de confiance.",objectif:"Poser ses propres frontières.",niveau:"À tester"},
        {id:'cs_f2',titre:"Un regard sur mes favoris",duree:"10 min",consigne:"Note, pour chaque athlète, le temps de parole et d'attention que tu lui accordes sur une séance. Repère les écarts et choisis un geste pour les réduire.",objectif:"Équité dans l'attention.",niveau:"Plausible"}],
      tie:[
        {id:'cs_t1',titre:"Clarifier qui décide de quoi",duree:"30 min",consigne:"Avec ton responsable de club, liste les décisions (sélection, blessure, orientation, communication aux parents) et qui tranche pour chacune.",objectif:"Réduire la pression des tiers.",niveau:"Plausible"},
        {id:'cs_t2',titre:"Une réponse calme au parent qui conteste",duree:"10 min",consigne:"Prépare une phrase courte et respectueuse pour fixer un autre moment d'échange quand un parent te conteste au bord du terrain, puis un créneau pour en parler.",objectif:"Garder son calme et un cadre.",niveau:"À tester"}]
    };
    TM_EXO_DEF.groupesport={
      cli:[
        {id:'gs_c1',titre:"Le tour de météo",duree:"5 min",consigne:"Au début de la séance, chaque athlète dit en un mot comment il arrive. Écoute sans commenter, puis adapte la séance si besoin.",objectif:"Donner la parole à chacun.",niveau:"À tester"},
        {id:'gs_c2',titre:"Accueillir un nouveau",duree:"10 min",consigne:"Désigne un athlète repère pour accompagner chaque nouveau pendant ses deux premières semaines. Demande au nouveau, au bout de deux semaines, ce qui l'a aidé.",objectif:"Faciliter l'intégration.",niveau:"Plausible"}],
      rol:[
        {id:'gs_r1',titre:"Le rôle de chacun en une phrase",duree:"20 min",consigne:"Écris pour chaque athlète une phrase : ce que j'attends de lui dans son rôle actuel. Dis-la-lui en entretien court ou en début de séance.",objectif:"Éviter qu'un athlète devine sa place.",niveau:"Plausible"},
        {id:'gs_r2',titre:"Mes critères de composition",duree:"15 min",consigne:"Écris les critères avec lesquels tu composes (présence, niveau, attitude…). Annonce-les au groupe avant la prochaine composition.",objectif:"Rendre les décisions lisibles.",niveau:"À tester"}],
      con:[
        {id:'gs_o1',titre:"Mon thermomètre des tensions",duree:"10 min",consigne:"Note chaque semaine, pour le groupe, un niveau de tension de 0 à 10 et la situation qui l'explique. Repère à quel niveau tu interviens d'habitude et avance-le d'un cran.",objectif:"Intervenir plus tôt.",niveau:"À tester"},
        {id:'gs_o2',titre:"Deux versions avant de trancher",duree:"15 min",consigne:"Quand deux athlètes sont en désaccord, écoute chacun séparément avant de les réunir. Note ce que chacun veut vraiment.",objectif:"Ne pas prendre parti trop vite.",niveau:"Plausible"}],
      ldr:[
        {id:'gs_l1',titre:"Un rendez-vous avec mes repères",duree:"15 min",consigne:"Vois chaque semaine un ou deux athlètes repères cinq minutes : ce qu'ils voient dans le groupe, ce qui les inquiète. Écoute, ne décide pas à chaud.",objectif:"S'appuyer sur le groupe sans lui faire porter ma place.",niveau:"À tester"},
        {id:'gs_l2',titre:"Mon mot en trente secondes",duree:"10 min",consigne:"Écris ton prochain discours collectif en trois phrases (ce qui marche, un ajustement, une phrase pour repartir). Dis-le à voix haute en chronométrant.",objectif:"Être court et clair.",niveau:"À tester"}],
      pro:[
        {id:'gs_p1',titre:"L'erreur du jour",duree:"5 min",consigne:"Pendant une semaine, quand un athlète fait une erreur, pose une question avant tout commentaire : « qu'est-ce que tu as appris ? ». Note comment les athlètes réagissent.",objectif:"Traiter l'erreur comme un apprentissage.",niveau:"À tester"},
        {id:'gs_p2',titre:"Reconnaître l'effort",duree:"5 min",consigne:"À la fin de chaque séance, cite un effort ou un progrès précis chez trois athlètes différents, en alternant ceux que tu cites d'habitude et les autres.",objectif:"Répartir la reconnaissance.",niveau:"Plausible"}]
    };

    TM_EXO_DEF.efficacitesport={
      tec:[
        {id:'es_t1',titre:"Une correction, une question",duree:"10 min",consigne:"Pendant une séance, remplace trois de tes corrections par une question (« qu'est-ce que tu as senti ? »). Note ce que l'athlète trouve seul.",objectif:"Corriger sans que cela soit pris comme une critique.",niveau:"À tester"},
        {id:'es_t2',titre:"Un exercice, trois niveaux",duree:"15 min",consigne:"Prépare un exercice avec une version plus facile et une plus difficile. Laisse chaque athlète choisir son niveau puis note ce qu'il choisit.",objectif:"Adapter au niveau de chacun.",niveau:"Plausible"}],
      str:[
        {id:'es_s1',titre:"Mon plan en une page",duree:"20 min",consigne:"Avant la prochaine échéance, écris ton plan de jeu en dix lignes : une idée de jeu, deux consignes, un plan B. Relis-le avec ton staff.",objectif:"Clarifier le plan et le rendre partageable.",niveau:"À tester"},
        {id:'es_s2',titre:"Trois décisions à chaud",duree:"15 min",consigne:"Après un match, note trois décisions prises sous tension, ce qui les a guidées et ce que tu referais. Cherche ta façon habituelle de décider vite.",objectif:"Mieux décider sous pression.",niveau:"À tester"}],
      mot:[
        {id:'es_m1',titre:"Ce qui donne envie",duree:"10 min",consigne:"Demande à deux ou trois athlètes ce qui leur donne envie de venir à l'entraînement. Note ce qui revient et ce que tu peux garder ou ajouter.",objectif:"Appuyer la motivation sur ce que disent les athlètes.",niveau:"Plausible"},
        {id:'es_m2',titre:"Après un échec : trois phrases",duree:"10 min",consigne:"Écris trois phrases à dire après un échec : une qui reconnaît la déception, une qui rappelle ce qui reste solide, une qui ouvre la suite. Teste-les.",objectif:"Relancer sans minimiser.",niveau:"À tester"}],
      car:[
        {id:'es_c1',titre:"Mes trois valeurs en actes",duree:"15 min",consigne:"Choisis trois valeurs que tu veux transmettre. Pour chacune, écris un geste ou une règle concrète qui la rend visible dans ta séance.",objectif:"Relier les valeurs à des gestes.",niveau:"Plausible"},
        {id:'es_c2',titre:"Accepter la défaite ensemble",duree:"15 min",consigne:"Après une défaite, demande à chaque athlète une chose dont il est fier et une chose à garder. Parle en dernier, brièvement.",objectif:"Aider à accepter la défaite sans amertume.",niveau:"À tester"}]
    };
    TM_EXO_DEF.parentssport={
      cad:[
        {id:'ps_c1',titre:"Ma réunion de début de saison",duree:"30 min",consigne:"Prépare cinq points pour la réunion : mon rôle, mes règles, ce que j'attends des parents, comment me joindre, comment je décide des compositions. Écris-les en une page à remettre.",objectif:"Poser le cadre dès le début.",niveau:"Plausible"},
        {id:'ps_c2',titre:"Un seul canal",duree:"15 min",consigne:"Choisis le canal officiel (groupe, mail, réunion) et les horaires où tu réponds. Annonce-les aux parents avec trois règles pour le groupe de messagerie.",objectif:"Éviter les messages à toute heure.",niveau:"À tester"}],
      att:[
        {id:'ps_a1',titre:"Ce que dit le parent, ce que vit l'enfant",duree:"10 min",consigne:"Après un échange tendu, note ce que le parent a dit, puis ce que son enfant vit peut-être. Choisis une phrase qui s'adresse aux deux.",objectif:"Garder le fil de l'athlète.",niveau:"À tester"},
        {id:'ps_a2',titre:"Trois phrases pour répondre à une contestation",duree:"10 min",consigne:"Écris trois phrases calmes : une qui reconnaît la déception, une qui explique tes critères, une qui propose un autre moment pour en parler. Entraîne-toi à les dire.",objectif:"Répondre sans se justifier à l'excès.",niveau:"Plausible"}],
      bor:[
        {id:'ps_b1',titre:"La charte du bord du terrain",duree:"20 min",consigne:"Écris cinq règles simples pour les parents au bord du terrain (encourager, pas de consignes, respect de l'arbitre et des adversaires…). Lis-les à la réunion et affiche-les.",objectif:"Donner un cadre visible.",niveau:"Plausible"},
        {id:'ps_b2',titre:"Qui parle au parent qui dérape",duree:"15 min",consigne:"Convenir à l'avance, avec ton club, de qui intervient quand un parent a un comportement déplacé, et avec quelle phrase.",objectif:"Ne pas régler cela seul, à chaud.",niveau:"À tester"}],
      par:[
        {id:'ps_p1',titre:"Ce que les parents peuvent apporter",duree:"15 min",consigne:"Liste trois façons concrètes dont les parents peuvent aider (trajets, goûters, écoute, encouragements). Propose-les-leur.",objectif:"Donner un rôle utile aux parents.",niveau:"Plausible"},
        {id:'ps_p2',titre:"Parler des progrès",duree:"10 min",consigne:"Avant chaque rencontre avec un parent, prépare deux progrès précis de son enfant à citer avant de parler du résultat ou du temps de jeu.",objectif:"Ancrer l'échange sur la progression.",niveau:"À tester"}]
    };
    /* Coachs mentaux en accompagnement (2.20) : exercices du compte rendu pour le coach accompagné, trames de départ écrites par l'appli à la demande de Darius
       (périmètre validé le 2026-10-15), niveaux « Plausible » ou « À tester » seulement, à relire par Darius. Pas d'exercice pour l'épuisement : en cas
       d'alerte, orientation vers un médecin. Pas pour le cadre et l'éthique, le style et le projet (décisions et entretien, pas des exercices). */
    function X(id,titre,duree,consigne,objectif,niveau){return {id:id,titre:titre,duree:duree,consigne:consigne,objectif:objectif,niveau:niveau||"À tester"}}
    TM_EXO_DEF.identitecoach={
      cla:[
        X("ic_c1","Ma phrase de posture","10 min","Complète par écrit : « Quand j'accompagne quelqu'un, mon rôle est de… et ce que je ne fais pas, c'est… ». Relis-la avant chaque séance pendant deux semaines, puis ajuste les mots.","Clarifier ce que tu fais et ce que tu ne fais pas.","Plausible"),
        X("ic_c2","Trois séances, trois verbes","10 min","Pour trois séances récentes, note le verbe qui décrit le mieux ce que tu as fait (écouter, guider, conseiller, rassurer, confronter…). Regarde ce qui revient et ce que tu aimerais voir davantage.","Voir la posture réellement adoptée, au-delà de la posture voulue.")
      ],
      val:[
        X("ic_v1","Mes cinq valeurs en séance","15 min","Écris cinq valeurs qui comptent pour toi dans ton métier. Pour chacune, donne un comportement précis qui la montre en séance et un comportement qui la trahirait.","Relier les valeurs à des gestes observables.","Plausible"),
        X("ic_v2","Le dilemme récent","10 min","Reprends une situation où tes valeurs et une contrainte (temps, argent, demande du client) tiraient dans deux sens. Écris ce que tu as fait, ce que tu referais, et ce que cela dit de ta hiérarchie de valeurs.","Rendre conscients les arbitrages que tu fais déjà.")
      ],
      spe:[
        X("ic_s1","Ce que les personnes retiennent de moi","10 min","Demande à trois personnes accompagnées (ou à un pair) : « Qu'est-ce que tu retiens de notre travail que tu ne trouverais pas ailleurs ? ». Note les mots utilisés, sans te justifier.","Repérer ta singularité telle que les autres la perçoivent."),
        X("ic_s2","Mes influences, mon style","15 min","Liste les personnes, lectures et formations qui t'ont marqué, puis ce que tu en gardes, ce que tu en as transformé, ce que tu as laissé. Termine par une phrase : « Ma manière à moi, c'est… ».","Distinguer ce que tu as reçu et ce que tu as construit.")
      ],
      rec:[
        X("ic_r1","Qui me reconnaît, sur quoi","10 min","Écris trois personnes dont le regard compte pour toi dans ton métier et ce qu'elles reconnaissent chez toi. Repère ce qui manque : un regard que tu attends, ou que tu cherches trop.","Voir d'où vient ta reconnaissance professionnelle."),
        X("ic_r2","Recevoir un retour","5 min","Après une séance, demande une chose qui a aidé et une chose à ajuster. Note les deux, remercie, et ne réponds pas tout de suite.","S'entraîner à recevoir un retour sans le prendre comme un verdict.")
      ],
      evo:[
        X("ic_e1","Où j'étais, où je vais","15 min","Écris comment tu te présentais comme coach il y a deux ans, comment tu te présentes aujourd'hui, et comment tu aimerais te présenter dans deux ans. Note trois actions pour avancer vers la troisième version.","Donner une direction à l'évolution de ton identité.","Plausible"),
        X("ic_e2","Un apprentissage par mois","5 min / mois","Chaque fin de mois, écris la chose la plus importante que tu as apprise sur ta pratique et ce que tu changes à cause d'elle.","Installer l'habitude de construire ton identité pas à pas.")
      ],
      mot:[
        X("ic_m1","Pourquoi je coache","10 min","Écris cinq raisons pour lesquelles tu fais ce métier. Classe-les de la plus importante à la moins importante, puis demande-toi lesquelles dépendent de la réussite ou de la gratitude des autres.","Voir ce qui te porte vraiment, et ce qui te rend dépendant du regard des autres."),
        X("ic_m2","Ce que je cherche à réparer","10 min","Demande-toi : « Quelle histoire personnelle me rend sensible à certains accompagnements ? ». Note ce que tu as compris, et ce que tu en fais pour que cela serve la personne et pas toi. À explorer si possible en accompagnement.","Repérer ce qui t'attire dans certaines situations pour garder la bonne distance.")
      ]
    };
    TM_EXO_DEF.legitimecoach={
      imp:[
        X("lg_i1","Dossier de preuves","10 min","Note dix situations où une personne accompagnée a avancé, avec ce que tu as fait pour y contribuer. Relis cette liste avant une séance qui t'inquiète.","Rappeler des faits quand le sentiment d'imposteur monte.","Plausible"),
        X("lg_i2","Faits et verdict","5 min","Après une séance difficile, écris sur deux colonnes ce qui s'est réellement passé et ce que tu en conclus sur toi. Garde les faits et questionne le verdict.","Séparer les faits de l'interprétation qui t'accuse.","Plausible")
      ],
      pos:[
        X("lg_p1","Dire mon tarif et mon cadre à voix haute","10 min","À voix haute ou devant un pair, énonce ton tarif, ta durée et tes règles comme une information, sans t'excuser. Répète jusqu'à ce que le ton soit neutre.","S'entraîner à poser le cadre sans s'excuser."),
        X("lg_p2","Une position nette par séance","5 min","À chaque séance, prépare une chose que tu dis clairement (un désaccord, une limite, une proposition) au lieu de la suggérer. Note l'effet après coup.","Passer de la suggestion prudente à la position claire.")
      ],
      dou:[
        X("lg_d1","Le doute utile","5 min","Quand un doute apparaît, note ce qu'il t'apprend : une compétence à travailler, un point à clarifier, une aide à demander. Puis choisis une seule action.","Faire du doute un signal plutôt qu'un frein."),
        X("lg_d2","Ma dernière erreur, racontée à un pair","15 min","Raconte à un pair ou en accompagnement une erreur de pratique récente : ce qui s'est passé, ce que tu as appris. Observe ce que ça change de la dire à voix haute.","Normaliser l'erreur dans le métier.","Plausible")
      ],
      eff:[
        X("lg_e1","Trois séances qui ont marché","10 min","Pour trois séances réussies, décris ce que tu as fait précisément. Dégage deux gestes ou attitudes que tu peux reproduire à volonté.","Appuyer la confiance sur des actions précises.","Plausible"),
        X("lg_e2","Un défi mesuré","10 min","Choisis une situation un peu au-dessus de ton aisance actuelle (un type de public, une technique, un tarif). Prépare-la, tente-la, puis écris ce que tu as réussi, même partiellement.","Élargir ta zone de confiance par petites marches.")
      ],
      app:[
        X("lg_a1","Ma carte d'appuis","10 min","Dessine les personnes et lieux qui te soutiennent dans ton métier (pairs, accompagnateur, réseau, lectures). Entoure ce qui manque et nomme une personne à contacter cette semaine.","Voir ton réseau de soutien et le renforcer."),
        X("lg_a2","Un pair régulier","30 min / mois","Convenez d'un rendez-vous mensuel avec un pair pour parler de situations de pratique, pas de résultats. Alternez qui apporte une situation.","Sortir de l'isolement professionnel.","Plausible")
      ]
    };
    TM_EXO_DEF.competencescoach={
      eco:[
        X("cp_e1","Écouter sans conseiller","10 min","Pendant dix minutes d'un entretien, interdis-toi tout conseil et toute question qui dirige. Reformule seulement. Note ce que la personne dit en plus.","Réduire le réflexe de conseiller.","Plausible"),
        X("cp_e2","Silence de trois secondes","2 min / séance","Après une réponse de la personne, attends trois secondes avant de parler. Note ce qu'elle ajoute dans ce temps.","Laisser de la place à la suite de la pensée.")
      ],
      que:[
        X("cp_q1","Questions ouvertes","10 min","Écris cinq questions fermées que tu poses souvent et transforme chacune en question ouverte (« Qu'est-ce qui… », « Comment… »). Essaie-en une par séance.","Élargir ta palette de questions.","Plausible"),
        X("cp_q2","Reformuler pour vérifier","5 min / séance","Trois fois par séance, reformule en une phrase ce que tu as compris et demande : « C'est bien ça ? ». Note les fois où la personne corrige.","Vérifier ta compréhension avant d'avancer.","Plausible")
      ],
      cad:[
        X("cp_c1","Ouvrir et clore la séance","10 min","Prépare une phrase d'ouverture (objectif du jour) et une de clôture (ce qu'on retient, ce qu'on fait avant la prochaine). Utilise-les trois séances de suite.","Installer un cadre simple et répété."),
        X("cp_c2","Un objectif reformulé","5 min","Prends un objectif flou donné par une personne (« aller mieux ») et reformule-le avec elle en comportement observable, avec une échéance.","Aider à passer d'un souhait à un objectif travaillable.")
      ],
      rel:[
        X("cp_r1","Le premier quart d'heure","10 min","Observe la façon dont tu accueilles : ton, posture, première question. Demande à la personne ce qui l'a mise à l'aise ou non lors d'une première séance.","Soigner l'entrée en relation."),
        X("cp_r2","Réparer une rupture","5 min","Après un malentendu ou un silence tendu, nomme-le à la séance suivante : « La dernière fois, j'ai senti… Comment l'as-tu vécu ? ». Écoute sans te justifier.","S'entraîner à réparer la relation.")
      ],
      out:[
        X("cp_o1","Ma boîte à outils en une page","15 min","Liste les outils que tu utilises, avec pour chacun : à quoi il sert, quand l'éviter, ce qu'il ne règle pas. Repère les trous et un outil à apprendre.","Connaître tes outils et leurs limites."),
        X("cp_o2","Un outil, un cas, un retour","10 min","Choisis un outil que tu utilises peu. Utilise-le avec une personne, puis demande-lui ce qu'elle en a retiré. Note si tu le gardes.","Élargir tes outils par essais mesurés.")
      ],
      emo:[
        X("cp_m1","Nommer ce qui me traverse","3 min / séance","Pendant la séance, repère une émotion qui te traverse et nomme-la mentalement (agacement, peine, ennui, peur). Note-la à la fin avec son contexte.","Repérer tes émotions sans agir dessus.","Plausible"),
        X("cp_m2","Sas entre deux séances","3 min","Entre deux séances, respire lentement une minute, étire-toi et dis-toi une phrase de clôture. Prépare l'ouverture suivante.","Éviter de porter une séance dans la suivante.","Plausible")
      ],
      eth:[
        X("cp_h1","Ma charte en dix lignes","20 min","Écris tes règles : confidentialité, limites de compétence, situations où tu orientes, gestion des cadeaux et des contacts hors séance. Relis-la avec ton accompagnateur.","Rendre explicites tes règles de pratique."),
        X("cp_h2","Cas limite préparé","10 min","Choisis une situation éthique qui t'inquiète (un secret, une demande hors cadre). Écris ce que tu ferais et comment tu le dirais. Parles-en en accompagnement.","Anticiper les situations délicates avant qu'elles arrivent.")
      ],
      ref:[
        X("cp_f1","Journal de pratique","10 min / semaine","Chaque semaine, note une séance : ce que tu as fait, ce que tu ressentais, ce que tu en comprends, ce que tu changes. Apporte une entrée à l'accompagnement.","Nourrir la réflexion sur ta pratique.","Plausible"),
        X("cp_f2","Séance observée","1 h","Fais observer une séance (accord de la personne) ou enregistre-la, puis débriefe-la avec un pair ou en accompagnement avec le test « Débrief de séance » de l'appli.","S'appuyer sur un regard extérieur pour progresser.","Plausible")
      ]
    };
    TM_EXO_DEF.alliancecoach={
      obj:[
        X("al_o1","Objectifs d'accompagnement en deux phrases","10 min","Écris chacun deux phrases : ce que tu attends de l'accompagnement et ce que tu attends de moi. Comparons-les en début de séance.","Partager des objectifs explicites."),
        X("al_o2","Point d'étape à mi-parcours","15 min","À la moitié du parcours, faites le point : ce qui avance, ce qui manque, ce qu'on ajuste dans les objectifs.","Réajuster les objectifs en cours de route.")
      ],
      tac:[
        X("al_t1","Choisir la forme de la séance","5 min","En début de séance, indique si tu préfères travailler sur un cas, sur un outil, ou sur ta posture. Nous alternons selon ton besoin.","Rendre la méthode choisie et non subie."),
        X("al_t2","Ce que je ferai avant la prochaine fois","5 min","À la fin de la séance, note une action concrète (lecture, essai, observation) et ce que tu veux en rapporter.","Relier les séances par un fil de travail.")
      ],
      lie:[
        X("al_l1","Ce qui m'aide dans la relation","5 min","Écris ce qui t'aide à te sentir en confiance en accompagnement et ce qui te gêne. Partage-le au début de la prochaine séance.","Parler du lien pour le renforcer."),
        X("al_l2","Réparer une séance difficile","5 min","Si une séance t'a laissé mal à l'aise, dis-le au début de la suivante : ce qui s'est passé, ce dont tu as besoin.","Entraîner la réparation de la relation d'accompagnement.")
      ],
      sec:[
        X("al_s1","Dire un doute en ouverture","5 min","Au début de la séance, nomme un doute que tu as sur ta pratique. On part de là.","Rendre le doute dicible dès l'ouverture."),
        X("al_s2","La situation que je n'ose pas apporter","10 min","Écris une situation de pratique que tu hésites à apporter, et ce qui t'en empêche. Tu choisis ensuite ce que tu veux en dire, et à quelle séance.","Identifier ce qui limite la sécurité et avancer à ton rythme.")
      ],
      uti:[
        X("al_u1","Ce qui a changé dans ma pratique","10 min","Note trois choses que tu fais autrement depuis le début de l'accompagnement, avec une situation précise pour chacune.","Rendre visible l'utilité de l'accompagnement."),
        X("al_u2","Ce qui manque encore","5 min","Écris ce que tu aimerais obtenir de l'accompagnement et que tu n'as pas encore. Nous en discutons à la séance suivante.","Réajuster pour que l'accompagnement serve.")
      ]
    };
    TM_EXO_DEF.reactionscoach={
      ide:[
        X("rx_i1","Ce qui est à elle, ce qui est à moi","5 min","Après une séance qui t'a touché, écris sur deux colonnes ce qui appartient à la personne et ce qui appartient à ton histoire. Note ce que tu peux laisser à l'extérieur.","Garder la bonne distance quand une histoire résonne.","Plausible"),
        X("rx_i2","Le prénom de l'autre","3 min","Avant une séance qui te rappelle quelqu'un ou toi-même, dis-toi mentalement : « Ce n'est pas moi, ce n'est pas lui. C'est cette personne, aujourd'hui ». Note l'effet.","Marquer la frontière entre toi et la personne.")
      ],
      irr:[
        X("rx_r1","Ce que l'agacement dit","5 min","Après un agacement, note : ce que la personne a fait, ce que j'ai ressenti, à quoi cela me renvoie. Cherche s'il y a une information utile pour la séance.","Utiliser l'agacement comme information plutôt que comme défaut.","Plausible"),
        X("rx_r2","Respirer avant de répondre","1 min","Quand l'agacement monte, expire lentement deux fois avant de parler. Reformule d'abord, puis réponds.","Éviter de répondre sur l'élan.")
      ],
      evi:[
        X("rx_e1","Le sujet que j'évite","10 min","Note un sujet que tu évites avec une personne (argent, échec, deuil, conflit). Écris ce que tu crains qu'il se passe et une manière douce de l'ouvrir.","Repérer et préparer les sujets évités."),
        X("rx_e2","Une question de plus","3 min / séance","Quand un sujet sensible apparaît et que tu veux passer à autre chose, pose une question de plus. Observe ce qui s'ouvre.","Rester avec le sujet un instant de plus.")
      ],
      imp:[
        X("rx_m1","Jauge d'implication","2 min / séance","À la fin de chaque séance, note de 1 à 10 combien tu te sens impliqué émotionnellement. Repère les pics et à quelles personnes ils correspondent.","Rendre visible ton niveau d'implication."),
        X("rx_m2","Ce que je porte et ce que je rends","5 min","Pour une personne qui te préoccupe, écris ce qui dépend d'elle, ce qui dépend de toi et ce que tu peux lui rendre comme responsabilité.","Rendre à la personne ce qui lui appartient.","Plausible")
      ],
      ret:[
        X("rx_t1","Sas de fin de séance","3 min","Avant de passer à la suite, note ce qui t'a touché et ce qui est à la personne, pas à toi. Respire, puis clos la séance par une phrase.","Fermer la séance avant de passer à autre chose.","Plausible"),
        X("rx_t2","Ma ressource après une séance lourde","10 min","Choisis une activité qui te recharge (marche, sport, musique, appel à un proche) et planifie-la après les séances les plus lourdes. Note si ça marche.","Prévoir une récupération réelle après les séances intenses.")
      ]
    };
    TM_EXO_DEF.usurecoach={
      cha:[
        X("us_c1","Séances lourdes et séances légères","5 min","Sur une semaine, classe tes séances de 1 (légère) à 5 (lourde émotionnellement). Évite d'en enchaîner plus de deux lourdes dans la même journée.","Répartir la charge émotionnelle.","Plausible"),
        X("us_c2","Dire ce que j'ai porté","20 min","Une fois par mois, parle en accompagnement d'une situation qui t'a marqué, avec les faits d'abord puis ce que tu as ressenti.","Ne pas garder seul ce qui pèse.","Plausible")
      ],
      sat:[
        X("us_s1","Ce qui me nourrit","5 min / semaine","Chaque semaine, note un moment du métier qui t'a donné de l'énergie ou du sens, et ce qui l'a rendu possible. Cherche à en reproduire un.","Repérer et protéger ce qui te nourrit.","Plausible"),
        X("us_s2","Revoir mon portefeuille","15 min","Liste ce qui te plaît dans ton activité et ce qui t'use. Choisis une chose à développer et une chose à réduire dans les trois mois.","Rééquilibrer ton activité vers ce qui a du sens.")
      ],
      sol:[
        X("us_o1","Un pair par mois","30 min / mois","Programme une rencontre mensuelle avec un pair de confiance pour parler de situations, pas de résultats.","Sortir de la solitude professionnelle.","Plausible"),
        X("us_o2","Mon cercle de pratique","15 min","Cherche ou rejoins un groupe de pairs (intervision, réseau, communauté de pratique). Note trois options et inscris-toi à une.","Construire un collectif autour de ta pratique.")
      ],
      eco:[
        X("us_e1","Ma semaine réelle","15 min","Note le temps passé en séances, en préparation, en administration et en déplacement sur une semaine. Compare à ce que tu avais imaginé.","Voir la charge réelle de travail."),
        X("us_e2","Un plafond de séances","10 min","Fixe un nombre maximal de séances par jour et par semaine, et un jour sans séance. Note ce que cela change pour toi et pour ton revenu.","Protéger ta capacité de travail sur la durée.")
      ],
      rec:[
        X("us_r1","Mon rituel de coupure","5 min","Choisis un geste qui marque la fin de ta journée de travail (fermer l'ordinateur, une marche, un changement de vêtements). Fais-le chaque soir pendant deux semaines.","Séparer clairement travail et vie personnelle.","Plausible"),
        X("us_r2","Un temps de récupération planifié","10 min","Place dans ton agenda un temps de récupération par semaine, traité comme un rendez-vous client. Note ce que tu y fais et ce que tu en retires.","Donner à la récupération la même place qu'une séance.")
      ]
    };
    /* Complément 2.21 : exercices pour le cadre et l'éthique, le style, le projet et l'épuisement (ajoutés à la demande de Darius ; trames de départ, niveau
       « À tester » ou « Plausible », à relire). Pas de conseil financier ni juridique (projet) ; épuisement : exercices de récupération seulement, pas de
       prise en charge : si l'alerte se déclenche, orienter vers un médecin. */
    TM_EXO_DEF.cadrecoach={
      con:[
        X("cd_c1","Mon contrat en une page","20 min","Écris ce que tu dis à chaque nouvelle personne : objectifs, durée, tarif, annulation, confidentialité et ses limites. Relis-le comme si tu le recevais, et corrige ce qui est flou. Fais-le relire par un pair.","Avoir un contrat clair, dit et écrit.","Plausible"),
        X("cd_c2","Dire les limites de la confidentialité","5 min","Prépare la phrase où tu expliques à qui tu peux parler de la séance (accompagnement, tiers) et dans quels cas tu devrais rompre le secret. Dis-la à voix haute trois fois, puis utilise-la en première séance.","Poser la confidentialité sans inquiéter ni se cacher.")
      ],
      lim:[
        X("cd_l1","Liste de mes orientations","15 min","Écris les situations où tu orientes (douleur, détresse, trouble de l'alimentation, idées noires, dépendance) et vers qui : médecin, psychologue, service d'urgence. Note les numéros utiles et garde la liste à portée de main.","Savoir quoi faire et vers qui orienter avant d'en avoir besoin.","Plausible"),
        X("cd_l2","Le jour où j'ai dépassé","10 min","Repère une situation où tu es allé au-delà de ce que tu sais faire. Écris ce qui t'y a poussé (envie d'aider, peur de décevoir) et ce que tu ferais maintenant.","Reconnaître ce qui pousse à dépasser ses limites.")
      ],
      fro:[
        X("cd_f1","Mes règles de contact","15 min","Écris ce que tu acceptes et refuses en dehors des séances : messages, appels, réseaux sociaux, cadeaux, invitations. Précise un délai de réponse. Transmets-les en première séance.","Poser des frontières relationnelles explicites."),
        X("cd_f2","Le signe d'alerte","5 min","Note trois signes qui te disent que la relation glisse (je pense beaucoup à la personne, je fais des exceptions, je cache quelque chose). Choisis ce que tu fais quand l'un apparaît, dont en parler en accompagnement.","Repérer tôt un glissement de relation.")
      ],
      dep:[
        X("cd_d1","Objectif de fin d'accompagnement","10 min","Dès la première séance, écris avec la personne ce qui lui permettra de se passer de toi. Reviens-y à chaque point d'étape.","Viser l'autonomie de la personne dès le départ.","Plausible"),
        X("cd_d2","Espacer les séances","5 min","Quand les objectifs sont atteints, propose d'espacer (3 semaines, puis 6) et d'évaluer. Note ce que la personne fait seule entre-temps.","Réduire progressivement la dépendance à la séance.")
      ],
      tie:[
        X("cd_t1","Qui peut savoir quoi","15 min","Pour chaque tiers (parents, club, employeur, coach), écris ce que tu leur dis, ce que tu ne dis jamais et l'accord de la personne nécessaire. Fais-le écrire dans ton contrat.","Éviter les fuites d'information vers les tiers."),
        X("cd_t2","Rencontre avec un parent ou un club","10 min","Avant un échange avec un parent, un club ou un employeur, prépare ce que tu diras, ce que tu ne diras pas et ce que tu demanderas à la personne accompagnée de valider.","Garder la confiance de la personne face aux tiers.")
      ]
    };
    TM_EXO_DEF.stylecoach={
      neu:[
        X("sy_n1","Mes jugements de séance","10 min","Après une séance, note trois jugements qui t'ont traversé sur la personne (« paresseux », « lunatique », « pas motivé »). Réécris chacun en fait observable. Regarde ce qui change dans ta façon de la voir.","Repérer et suspendre les jugements.","Plausible"),
        X("sy_n2","Curiosité d'abord","3 min / séance","Quand tu sens un jugement, pose une question de curiosité (« Qu'est-ce qui rend ça difficile pour toi ? ») avant de réagir.","Remplacer le jugement par la curiosité.")
      ],
      aut:[
        X("sy_a1","Avant de proposer, demander","5 min / séance","Trois fois par séance, demande « Qu'est-ce qui t'a déjà aidé ? » ou « Qu'est-ce que tu ferais ? » avant de proposer une idée. Note les solutions que la personne trouve seule.","Laisser la personne trouver ses propres solutions.","Plausible"),
        X("sy_a2","Le choix de la personne","5 min","Offre deux ou trois options à la personne et laisse-la choisir celle qu'elle veut. Si elle n'en choisit aucune, demande-lui ce qu'elle ajouterait.","Redonner de la place au choix de la personne.","Plausible")
      ],
      dir:[
        X("sy_d1","Quand j'ai un cadre à poser","10 min","Choisis une situation où tu dois guider davantage (cadre flou, objectif qui dérive). Prépare une phrase nette : « Je te propose de… parce que… ». Utilise-la et note la réaction.","Guider sans perdre la relation."),
        X("sy_d2","Directif ou accompagnant, selon quoi","10 min","Écris dans quelles situations tu guides et dans lesquelles tu laisses faire. Vérifie si c'est un choix ou un réflexe.","Choisir ton niveau de guidage plutôt que le subir.")
      ],
      con:[
        X("sy_c1","Dire une vérité difficile","10 min","Prépare une phrase pour dire une chose délicate : « Je remarque… et je me demande si… ». Dis-la à un pair avant de la dire à la personne.","Confronter avec respect."),
        X("sy_c2","Confronter après avoir soutenu","5 min","Avant de confronter, nomme un point d'appui réel (« Tu as déjà… »). Puis amène l'écart. Observe si la personne l'entend mieux.","Combiner soutien et franchise.")
      ],
      ech:[
        X("sy_e1","Ma réaction à l'échec de l'autre","10 min","Rappelle-toi la dernière fois qu'une personne a échoué. Note ce que tu as ressenti, dit et fait. Repère si tu as rassuré trop vite, cherché une cause ou laissé de la place à ce qu'elle ressentait.","Voir comment tu accueilles l'échec de l'autre.","Plausible"),
        X("sy_e2","Accueillir avant d'analyser","3 min","Après un échec raconté, attends un temps avant l'analyse. Reformule d'abord l'émotion (« Tu es déçu »), puis seulement propose de regarder ce qui s'est passé.","Accueillir l'émotion avant de chercher les causes.","Plausible")
      ]
    };
    TM_EXO_DEF.projetcoach={
      off:[
        X("pj_o1","Ma personne type","15 min","Décris la personne que tu aides le mieux (âge, contexte, besoin, ce qu'elle dit au départ). Précise ce que tu ne fais pas ou plus. Compare avec tes accompagnements réels du dernier trimestre.","Clarifier ton offre et ton public."),
        X("pj_o2","Mon offre en deux phrases","10 min","Écris : « J'aide… à… grâce à… ». Teste cette phrase auprès de trois personnes qui ne te connaissent pas. Note ce qu'elles ont compris.","Rendre ton offre simple à comprendre.")
      ],
      vis:[
        X("pj_v1","Où mes personnes me trouvent","10 min","Demande à tes trois dernières personnes comment elles t'ont connu. Classe les réponses : bouche-à-oreille, réseaux, partenaires, autre. Garde l'effort sur ce qui marche.","Savoir d'où viennent tes contacts."),
        X("pj_v2","Un contenu par mois","30 min / mois","Écris un contenu simple par mois (article, post, vidéo) qui répond à une question réelle posée par une personne. Note les retours.","Se rendre visible sans s'épuiser.")
      ],
      eco:[
        X("pj_e1","Mes chiffres réels","20 min","Note sur trois mois : séances, temps passé (préparation, administration, déplacements), revenus. Calcule ce que représente une heure de séance une fois tout compté. Pour toute décision de prix ou de statut, demande l'avis d'un comptable ou d'un conseiller.","Voir la réalité économique de ton activité."),
        X("pj_e2","Un seuil de décision","10 min","Écris à partir de quel niveau d'activité tu ferais un choix précis (embaucher, arrêter une prestation, prendre un temps de formation). Relis-le tous les trois mois.","Décider selon un seuil prévu plutôt que sous pression.")
      ],
      dev:[
        X("pj_d1","Ce que je dois apprendre","15 min","Liste les situations qui te mettent en difficulté dans ta pratique. Pour chacune, note la formation, la lecture ou l'accompagnement qui y répondrait. Choisis une seule action pour les trois mois.","Orienter ta formation sur tes besoins réels."),
        X("pj_d2","Un apprentissage appliqué","20 min","Après une formation ou une lecture, écris trois choses que tu vas faire différemment avec la prochaine personne. Vérifie lesquelles tu as appliquées après un mois.","Transformer l'apprentissage en pratique.")
      ],
      pro:[
        X("pj_p1","Ma vision à deux ans","15 min","Décris une semaine type dans deux ans : qui tu vois, ce que tu fais, ce que tu ne fais plus. Note trois étapes pour y aller.","Donner une direction claire à ton projet."),
        X("pj_p2","Un test avant de me lancer","20 min","Avant un nouveau projet (offre, public, lieu), définis un test simple en un mois, le résultat attendu et le point où tu arrêtes. Évalue-le avec ton accompagnateur.","Tester à petite échelle avant de s'engager.")
      ]
    };
    TM_EXO_DEF.usurecoach.epu=[
      X("us_p1","Mon indicateur d'énergie","2 min / jour","Chaque soir, note ton énergie de 1 à 10 et ce qui l'a le plus fait varier. Au bout de deux semaines, repère les jours et les situations qui te vident.","Suivre l'usure par un indicateur simple.","Plausible"),
      X("us_p2","Une soupape par semaine","10 min","Choisis une activité qui te recharge vraiment et place-la dans ta semaine avant d'autres engagements. Si la fatigue dure plusieurs semaines malgré le repos, parles-en à un médecin.","Protéger de l'énergie avant l'épuisement.","Plausible")
    ];
    /* Poids (2.22) : repères généraux tirés du consensus d'experts de l'ACSM (Burke et al., 2021) et de la prise de position de l'ISSN (2025), page Sources.
       Repères, pas des prescriptions : aucun plan individuel, aucun protocole de coupe rapide (sauna, combinaison de sudation, restriction des liquides,
       déshydratation volontaire). Niveau « Plausible » ou « À tester » seulement. À valider avec un médecin ou un diététicien du sport. Mineurs : aucune perte ciblée. */
    TM_EXO_DEF.poids={
      pds:[
        X("pd_p1","Mon poids habituel, mon poids de catégorie","10 min","Note ton poids habituel hors préparation, ton poids de catégorie visé, et l'écart en kilos et en pourcentage. Si l'écart dépasse quelques pour cent, demande-toi si la catégorie est adaptée et parles-en à ton entraîneur et à un médecin du sport ou un diététicien. Si tu es mineur, aucune perte de poids ciblée sans avis médical : la croissance prime.","Regarder l'écart réel et la pertinence de la catégorie.","Plausible"),
        X("pd_p2","Perte progressive, pas de dernière minute","10 min","Le consensus d'experts recommande de perdre du poids progressivement, sur plusieurs semaines ou mois, plutôt que dans les derniers jours (par exemple pas plus d'environ 1,5 % du poids de corps par semaine). Écris un calendrier avec ton diététicien ou ton médecin : date de la pesée, étapes, jours de repos. Tout calendrier qui repose sur les derniers jours est à revoir.","Anticiper pour éviter la coupe de dernière minute.","Plausible")
      ],
      met:[
        X("pd_m1","Ce que je ne fais pas","10 min","Écris les méthodes que tu t'interdis : sauna ou bain chaud pour transpirer, combinaison de sudation, vêtements chauds à l'effort pour perdre de l'eau, restriction forte des liquides, laxatifs, diurétiques, jeûne prolongé. Des décès ont été documentés avec ces pratiques, surtout chez les jeunes. Si l'une est utilisée dans ton entourage, parles-en à un médecin du sport.","Fixer tes limites avant la préparation.","Plausible"),
        X("pd_m2","Hydratation au quotidien","5 min","Bois régulièrement dans la journée, avant, pendant et après l'effort, sans attendre la soif en séance longue ou à la chaleur. Repère la couleur de tes urines (jaune pâle = repère habituel) et note ton poids avant et après l'entraînement pour voir ce que tu perds en sueur. L'objectif est de rester bien hydraté, pas de perdre de l'eau.","Installer une hydratation régulière.","Plausible"),
        X("pd_m3","Alimentation pendant la perte de poids","15 min","Avec un diététicien du sport : une réduction modérée des apports, des protéines réparties dans la journée pour protéger la masse maigre, des glucides gardés autour des entraînements, et le moins de restrictions possible les jours d'entraînement intense. Écris ce que tu manges un jour type, sans le juger, et apporte-le à la consultation.","Préparer une consultation utile plutôt qu'un régime improvisé.","Plausible")
      ],
      hum:[
        X("pd_h1","Mon humeur, semaine par semaine","5 min / sem.","Chaque semaine de préparation, note de 0 à 10 ton humeur, ton irritabilité, ton énergie et ton sommeil. Si l'humeur baisse nettement, si l'irritabilité monte, si tu penses à la nourriture en permanence ou si tu es épuisé, c'est un signal : parles-en à ton entraîneur et à un médecin ou à ton psychologue, et ne continue pas à couper seul.","Repérer tôt l'effet de la perte de poids sur l'humeur.","Plausible"),
        X("pd_h2","Me parler pendant la privation","10 min","Écris ce que tu te dis les jours de faim ou de fatigue, puis une phrase plus juste et plus calme (« Je suis dans un plan, je ne suis pas en punition »). Garde-la sur ton téléphone pour les jours difficiles.","Réduire la dureté du dialogue interne pendant la préparation.")
      ],
      ali:[
        X("pd_a1","Le jour de la pesée : après la pesée","10 min","Prépare à l'avance, avec ton diététicien ou ton médecin, ton plan de récupération. Repères du consensus : boire progressivement environ 150 % du liquide perdu avec du sodium, puis manger en petites prises des glucides faciles à digérer (environ 1 g par kg et par heure), avec 20 à 25 g de protéines. Teste-le d'abord à l'entraînement, jamais pour la première fois le jour du combat. Ne remplace pas l'avis d'un professionnel de santé.","Préparer une récupération simple et testée.","Plausible"),
        X("pd_a2","Poids stable entre deux préparations","10 min","Hors période de pesée, vise un poids stable et pas trop éloigné de ta catégorie (la prise de position ISSN évoque un poids d'environ 12 à 15 % au-dessus en dehors de la préparation pour les adultes). Note ton poids une fois par semaine et ce qui t'aide à rester stable. En cas de reprises de poids rapides après chaque préparation, parles-en à un diététicien.","Éviter les grands allers-retours de poids.","À tester"),
        X("pd_a3","Mon rapport à la nourriture","10 min","Repère si la nourriture devient une source de culpabilité, de contrôle strict ou de crises. Note ce que tu ressens avant et après avoir mangé pendant une semaine. Si ces pensées sont fortes ou envahissantes, parles-en à un professionnel : c'est un sujet de santé, pas de volonté.","Repérer une relation à l'alimentation qui se tend.","Plausible")
      ],
      rec:[
        X("pd_r1","Mon équipe de soutien","10 min","Écris qui t'aide pour le poids (entraîneur, médecin, diététicien, famille, partenaire d'entraînement) et qui t'ajoute de la pression. Choisis une personne à qui tu demandes un soutien précis cette semaine.","Entourer la gestion du poids de personnes ressources.","Plausible"),
        X("pd_r2","Sommeil et récupération","10 min","Pendant la préparation, protège le sommeil : horaires réguliers, pas d'écran au lit, pas d'entraînement tardif quand c'est possible. Note ta nuit de 0 à 10 chaque matin. La perte de poids associée à un mauvais sommeil augmente la fatigue et les blessures.","Protéger la récupération pendant la perte de poids.","Plausible")
      ]
    };
    /* SMART (2.22) : exercices pour reformuler et suivre un objectif ; trames de départ écrites par l'appli, à relire par Darius. */
    TM_EXO_DEF.smart={
      s:[X("sm_s1","Réécrire en une phrase","10 min","Écris ton objectif en une phrase qui répond à : quoi, où, avec quel comportement observable. Retire les mots flous (« mieux », « plus »). Relis-la à un proche : comprend-il ce que tu feras ?","Rendre l'objectif précis.","Plausible")],
      m:[X("sm_m1","Un chiffre, une mesure","10 min","Choisis un indicateur simple (nombre, pourcentage, note de 0 à 10) et comment tu le relèves : quand, où, avec quoi. Note la valeur de départ aujourd'hui.","Pouvoir dire où tu en es.","Plausible")],
      a:[X("sm_a1","Ce dont j'ai besoin","10 min","Liste ce qu'il te faut pour réussir (temps, matériel, aide, compétence) et ce que tu as déjà. Pour chaque manque, écris une action pour le combler ou une version plus petite de l'objectif.","Vérifier que l'objectif est atteignable avec tes moyens.","Plausible")],
      r:[X("sm_r1","Ce qui m'en éloigne","10 min","Écris ce qui peut rendre l'objectif irréaliste en ce moment (charge, blessure, calendrier, autres priorités). Garde l'objectif tel quel, ajuste-le ou reporte-le, et note ta décision.","Ajuster l'objectif à la réalité plutôt qu'à l'envie.","Plausible")],
      t:[X("sm_t1","Date et étapes","10 min","Fixe une date finale et trois étapes intermédiaires datées. Place la première cette semaine, puis un point de contrôle toutes les deux semaines.","Donner un calendrier à l'objectif.","Plausible"),
         X("sm_t2","Si... alors...","10 min","Écris une phrase « Si [situation précise], alors je [action précise] » pour le moment où tu risques de tout repousser.","Passer de l'intention à l'action.","Plausible")],
      sens:[X("sm_se1","Pourquoi c'est important","10 min","Écris trois raisons pour lesquelles cet objectif compte pour toi (pas pour les autres). Garde la raison la plus forte et relis-la quand la motivation baisse.","Relier l'objectif à ce qui compte vraiment.")],
      plan:[X("sm_pl1","Mon plan en une page","15 min","Note : première action, moyens, personne qui peut t'aider, obstacle probable et ta réponse. Puis programme un rendez-vous de suivi avec cette personne.","Passer de l'objectif au plan et au soutien.","Plausible")]
    };
    TM_EXO_DEF.cohesion={
      role:[
        {id:'co_r1',titre:"Mon rôle en une phrase",duree:"5 min",consigne:"Écris en une phrase ce que l'équipe attend de toi pendant {{cadre}}, puis valide-la avec ton entraîneur. Compare les deux versions.",objectif:"Aligner ce que tu crois devoir faire et ce qu'on attend de toi.",niveau:"Plausible"},
        {id:'co_r2',titre:"Le rôle des autres",duree:"10 min",consigne:"Pour chaque poste ou coéquipier proche de toi, écris ce dont il a besoin de ta part. Échange avec l'un d'eux pour vérifier.",objectif:"Mieux comprendre les rôles de chacun et s'ajuster.",niveau:"Plausible"},
        {id:'co_r3',titre:"Valoriser un rôle de l'ombre",duree:"3 min",consigne:"Après une séance, note une action discrète d'un coéquipier qui a servi l'équipe et dis-lui merci.",objectif:"Faire sentir que chaque rôle compte.",niveau:"À tester"}],
      comm:[
        {id:'co_c1',titre:"Mots courts pendant {{cadre}}",duree:"10 min",consigne:"Avec l'équipe, définissez 3 à 5 mots ou appels courts et clairs pour les moments clés. Utilisez-les à l'entraînement avant {{cadre}}.",objectif:"Se parler de façon claire et rapide sous pression.",niveau:"Plausible"},
        {id:'co_c2',titre:"Retour en trois temps",duree:"5 min",consigne:"Pour une remarque à un coéquipier : un fait observé, l'effet sur l'équipe, ce que tu proposes. Évite le jugement sur la personne.",objectif:"Dire les choses sans créer de tension.",niveau:"Plausible"},
        {id:'co_c3',titre:"Le tour de table",duree:"10 min",consigne:"Après une séance, chacun dit en une phrase une chose qui a marché et une chose à ajuster. Personne ne répond avant la fin du tour.",objectif:"Faire circuler l'information et écouter sans se défendre.",niveau:"À tester"}],
      obj:[
        {id:'co_o1',titre:"Charte d'objectifs de l'équipe",duree:"20 min",consigne:"En groupe, écrivez trois objectifs de la saison (un de résultat, un de jeu, un de vie de groupe). Chacun explique ce qu'il fera pour y contribuer.",objectif:"Partager des objectifs clairs et se les approprier.",niveau:"Plausible"},
        {id:'co_o2',titre:"Mon objectif au service du collectif",duree:"5 min",consigne:"Relie un de tes objectifs personnels à un objectif de l'équipe et écris comment l'un fait avancer l'autre.",objectif:"Concilier ambition individuelle et intérêt collectif.",niveau:"Plausible"},
        {id:'co_o3',titre:"Bilan collectif court",duree:"10 min",consigne:"Toutes les deux ou trois semaines, l'équipe fait le point : ce qui est atteint, ce qui reste, un ajustement.",objectif:"Garder les objectifs vivants pour tout le groupe.",niveau:"À tester"}],
      conf:[
        {id:'co_f1',titre:"Soutien après {{err}}",duree:"5 min",consigne:"Convenez ensemble d'un geste ou d'un mot de soutien après {{err}} (par exemple un geste de la main, « on repart »). Utilisez-le à l'entraînement dès cette semaine.",objectif:"Renforcer le sentiment de soutien.",niveau:"Plausible"},
        {id:'co_f2',titre:"Je peux compter sur…",duree:"5 min",consigne:"Écris pour chaque coéquipier proche une situation où tu peux compter sur lui. Dis-le à deux d'entre eux.",objectif:"Mettre des mots sur la confiance déjà là.",niveau:"À tester"},
        {id:'co_f3',titre:"Exercice de dépendance",duree:"10 min",consigne:"Un exercice d'entraînement où chacun dépend d'un autre pour réussir (passes à l'aveugle guidées, tâche à deux). Débriefez ce qui a fait confiance.",objectif:"Vivre concrètement la confiance mutuelle.",niveau:"À tester"}],
      clim:[
        {id:'co_k1',titre:"Rituel de groupe",duree:"5 min",consigne:"Mettez en place un rituel simple et régulier (cri, cercle, geste) avant ou après chaque séance, choisi ensemble.",objectif:"Créer une identité et un sentiment d'appartenance.",niveau:"Plausible"},
        {id:'co_k2',titre:"Temps hors terrain",duree:"1 h",consigne:"Organisez un moment ensemble hors entraînement (repas, sortie) où l'on ne parle pas uniquement de sport.",objectif:"Renforcer les liens entre les personnes, pas seulement entre les postes.",niveau:"Plausible"},
        {id:'co_k3',titre:"Reconnaissance du jour",duree:"2 min",consigne:"En fin de séance, chacun cite une personne et une chose qu'il a appréciée chez elle. Règle : un seul message, positif et précis.",objectif:"Installer un climat de respect pour tous les niveaux.",niveau:"À tester"}],
      soc:[
        {id:'co_s1',titre:"Personne à l'écart",duree:"selon le moment",consigne:"Repère un coéquipier qui joue moins ou reste à part, et propose-lui un moment avec le groupe en dehors du sport.",objectif:"Intégrer chacun, pas seulement ceux qui jouent le plus.",niveau:"À tester"}]
    };
    TM_EXO_DEF.blessure={
      corps:[
        {id:'bl_c1',titre:"Échelle de sensations",duree:"2 min",consigne:"Pendant la reprise, note sur une échelle de 0 à 10 ta sensation dans la zone concernée, avant, pendant et après. Convenez avec ton kinésithérapeute du seuil au-delà duquel tu t'arrêtes.",objectif:"Distinguer une sensation normale d'un signal d'alerte.",niveau:"Plausible"},
        {id:'bl_c2',titre:"Petite réussite du jour",duree:"3 min",consigne:"Chaque jour, note une chose que ton corps a bien faite ou bien supportée aujourd'hui, même minime.",objectif:"Rebâtir la confiance par des preuves concrètes.",niveau:"À tester"},
        {id:'bl_c3',titre:"Paliers de reprise écrits",duree:"10 min",consigne:"Avec ton kinésithérapeute, écris les étapes de reprise (du plus simple au plus exigeant) et les critères pour passer à la suivante. Coche chaque étape franchie.",objectif:"Savoir précisément où tu en es et ce qui vient ensuite.",niveau:"Plausible"}],
      peur:[
        {id:'bl_p1',titre:"Nommer la peur, puis le plan",duree:"5 min",consigne:"Écris la crainte précise (« j'ai peur que… »), puis ce que tu fais si elle se produit et ce que tu fais pour la limiter. Garde la feuille avec toi.",objectif:"Transformer une peur floue en plan concret.",niveau:"Plausible"},
        {id:'bl_p2',titre:"Imagerie de la reprise réussie",duree:"5 min",consigne:"Les yeux fermés, imagine une reprise réussie, étape par étape, avec les sensations d'un corps qui répond bien. Termine sur une image de confiance.",objectif:"Se familiariser mentalement avec la reprise avant de la vivre.",niveau:"Plausible"},
        {id:'bl_p3',titre:"Exposition progressive",duree:"selon la séance",consigne:"Avec ton encadrant, reprends d'abord les situations qui t'inquiètent le moins, puis monte d'un cran quand l'étape précédente est vécue sans inquiétude excessive.",objectif:"Réduire la crainte par l'expérience, sans brûler les étapes.",niveau:"Plausible"}],
      motiv:[
        {id:'bl_m1',titre:"Objectifs de processus",duree:"5 min",consigne:"Fixe des objectifs sur ce que tu fais (séances de rééducation tenues, exercices faits), pas seulement sur la date de reprise.",objectif:"Garder le contrôle et la motivation quand la guérison prend du temps.",niveau:"Plausible"},
        {id:'bl_m2',titre:"Courbe de progrès",duree:"3 min",consigne:"Note chaque semaine un indicateur simple (amplitude, charge, durée). Regarde la courbe plutôt que le jour par jour.",objectif:"Voir les progrès lents.",niveau:"À tester"},
        {id:'bl_m3',titre:"Lettre à moi-même",duree:"10 min",consigne:"Écris-toi une lettre pour le jour où tu auras repris : pourquoi tu t'accroches, ce que tu auras appris de cette période.",objectif:"Redonner du sens à l'attente.",niveau:"À tester"}],
      soutien:[
        {id:'bl_s1',titre:"Dire ce dont j'ai besoin",duree:"5 min",consigne:"Écris trois choses précises que tu voudrais de ton entourage (une visite, une question, un coup de main) et demande-en une cette semaine.",objectif:"Obtenir un soutien utile.",niveau:"Plausible"},
        {id:'bl_s2',titre:"Rester dans le groupe",duree:"selon le moment",consigne:"Garde un rôle pendant ton arrêt : assister à une séance, aider à préparer, analyser des vidéos, échanger avec un coéquipier.",objectif:"Ne pas se sentir mis à l'écart.",niveau:"À tester"},
        {id:'bl_s3',titre:"Liste des interlocuteurs",duree:"5 min",consigne:"Écris à qui t'adresser selon la question : douleur ou doute physique (médecin, kinésithérapeute), reprise (encadrant), moral (proche, accompagnant).",objectif:"Savoir vers qui se tourner.",niveau:"Plausible"}],
      ident:[
        {id:'bl_i1',titre:"Ce que je suis au-delà de ma pratique",duree:"10 min",consigne:"Écris cinq qualités ou valeurs qui font partie de toi indépendamment de ta pratique (persévérance, humour, loyauté…). Relis-les.",objectif:"Élargir l'identité pour ne pas la réduire à une activité.",niveau:"Plausible"},
        {id:'bl_i2',titre:"Un autre défi pendant l'arrêt",duree:"selon le projet",consigne:"Choisis un projet réalisable pendant l'arrêt (apprendre quelque chose, aider, préparer la reprise) et avance un peu chaque jour.",objectif:"Trouver d'autres sources de fierté.",niveau:"À tester"},
        {id:'bl_i3',titre:"Bilan d'apprentissage",duree:"5 min",consigne:"Chaque semaine, écris une chose que cette période t'apprend sur toi, sur ton corps ou sur ta pratique.",objectif:"Donner du sens à l'arrêt.",niveau:"À tester"}]
    };
    TM_EXO_DEF.relationcoach={
      conf:[
        {id:'rc_c1',titre:"Ce que je sais de {{coach}}",duree:"5 min",consigne:"Écris trois choses que tu apprécies chez {{coach}} et une situation où tu as pu compter dessus. Relis-les avant votre prochaine séance.",objectif:"Se rappeler les appuis qui existent déjà dans la relation.",niveau:"À tester"},
        {id:'rc_c2',titre:"Faire connaître mes points forts",duree:"10 min",consigne:"Écris tes trois points forts et un exemple concret pour chacun. Partage-les avec {{coach}} à un moment calme.",objectif:"Aider l'autre à bien te connaître.",niveau:"Plausible"},
        {id:'rc_c3',titre:"Un geste de confiance",duree:"selon la séance",consigne:"Choisis un moment de la semaine où tu suis une consigne de {{coach}} sans la discuter, puis note ce que cela change pour toi.",objectif:"Vivre la confiance par l'expérience.",niveau:"À tester"}],
      comm:[
        {id:'rc_m1',titre:"Dire ce que je pense en trois phrases",duree:"5 min",consigne:"Prépare par écrit : ce que j'ai observé, ce que j'en ressens, ce que je demande. Dis-le à {{coach}} avec ces trois phrases, sans reproche.",objectif:"Exprimer un désaccord ou un besoin sans tension.",niveau:"Plausible"},
        {id:'rc_m2',titre:"Reformuler pour vérifier",duree:"1 min",consigne:"Après une consigne importante, reformule-la : « Si je comprends bien, tu veux que je… ». Attends la confirmation.",objectif:"Éviter les malentendus.",niveau:"Plausible"},
        {id:'rc_m3',titre:"Le point hebdomadaire",duree:"5 min",consigne:"Demande un court échange régulier (5 minutes) pour dire ce qui va, ce qui ne va pas, ce dont tu as besoin.",objectif:"Installer un moment de parole régulier.",niveau:"À tester"}],
      attentes:[
        {id:'rc_a1',titre:"Ce que j'attends, ce qu'on attend de moi",duree:"10 min",consigne:"Écris deux colonnes : ce que tu penses que {{coach}} attend de toi, ce que tu attends de {{coach}}. Compare-les ensemble.",objectif:"Mettre les attentes sur la table.",niveau:"Plausible"},
        {id:'rc_a2',titre:"Demander le pourquoi",duree:"2 min",consigne:"Quand une décision te surprend, demande calmement : « Peux-tu m'expliquer ce choix ? ». Note ce que tu apprends.",objectif:"Comprendre les décisions plutôt que les subir.",niveau:"Plausible"},
        {id:'rc_a3',titre:"Objectifs partagés",duree:"10 min",consigne:"Fixez ensemble deux ou trois objectifs précis pour la période à venir et notez-les, avec une date de bilan.",objectif:"Avoir les mêmes repères.",niveau:"Plausible"}],
      retours:[
        {id:'rc_r1',titre:"Demander un retour précis",duree:"2 min",consigne:"Après une séance, demande : « Une chose que j'ai bien faite, une chose à améliorer, comment ? ». Note les réponses.",objectif:"Recevoir des retours utilisables.",niveau:"Plausible"},
        {id:'rc_r2',titre:"Écouter une critique sans se défendre",duree:"1 min",consigne:"Respire une fois, écoute jusqu'au bout, puis demande une précision avant de répondre.",objectif:"Garder la critique utile.",niveau:"À tester"},
        {id:'rc_r3',titre:"Garder ce qui m'aide",duree:"5 min",consigne:"Après chaque retour, écris ce que tu gardes, ce que tu mets de côté, ce que tu veux clarifier.",objectif:"Trier plutôt que subir.",niveau:"À tester"}],
      soutien:[
        {id:'rc_s1',titre:"Dire ce qui m'aide",duree:"5 min",consigne:"Écris trois façons dont {{coach}} peut t'aider dans les moments difficiles (mots, attitude, silence…) et partage-en une.",objectif:"Obtenir un soutien qui correspond à ton besoin.",niveau:"Plausible"},
        {id:'rc_s2',titre:"Remercier précisément",duree:"1 min",consigne:"Remercie {{coach}} pour une chose précise qui t'a aidé cette semaine.",objectif:"Nourrir la relation dans les deux sens.",niveau:"À tester"},
        {id:'rc_s3',titre:"Parler de ce qui se passe autour",duree:"5 min",consigne:"Décide ce que tu veux partager de ta vie (fatigue, école, travail, famille) quand cela pèse sur ta pratique, et dis-le en une phrase.",objectif:"Permettre à l'autre de s'ajuster.",niveau:"Plausible"}],
      eng:[
        {id:'rc_e1',titre:"Ce qui me fait rester",duree:"10 min",consigne:"Écris ce qui te donne envie de continuer avec {{coach}} et ce qui t'en fait douter. Choisis une chose à lui dire lors de votre prochain échange.",objectif:"Mettre des mots sur son engagement dans la relation.",niveau:"À tester"}]
    };
    TM_EXO_DEF.stress={
      tension:[
        {id:'st_t1',titre:"Relâchement musculaire progressif",duree:"8 min",consigne:"Allongé ou assis, contracte un groupe musculaire 5 secondes (mâchoires, épaules, mains, jambes), puis relâche 15 secondes en observant la différence. Fais le tour du corps.",objectif:"Repérer les tensions et apprendre à les relâcher.",niveau:"Plausible"},
        {id:'st_t2',titre:"Pause épaules et mâchoire",duree:"1 min, plusieurs fois par jour",consigne:"Trois fois par jour, abaisse les épaules, desserre les dents, expire lentement. Mets une alarme discrète pour y penser.",objectif:"Casser l'accumulation de tension dans la journée.",niveau:"À tester"},
        {id:'st_t3',titre:"Mobilité douce du cou et du haut du dos",duree:"5 min",consigne:"Quelques rotations lentes de la tête et des épaules, sans forcer. Si une douleur persiste ou revient, parles-en à ton médecin ou à ton kinésithérapeute.",objectif:"Soulager les tensions sans forcer.",niveau:"À tester"}],
      physique:[
        {id:'st_p1',titre:"Respiration à expiration longue",duree:"3 min",consigne:"Inspire 4 secondes, expire 6 à 8 secondes, pendant 3 minutes, matin et soir.",objectif:"Apaiser l'activation du corps.",niveau:"Plausible"},
        {id:'st_p2',titre:"Routine du soir",duree:"15 min",consigne:"Fixe une heure de coucher régulière, baisse les écrans 30 minutes avant, garde les mêmes gestes chaque soir.",objectif:"Soutenir le sommeil et la récupération.",niveau:"Plausible"},
        {id:'st_p3',titre:"Parler de ce que je ressens à mon médecin",duree:"selon le besoin",consigne:"Pour des symptômes physiques qui durent (palpitations, vertiges, troubles digestifs, hypertension…), prends rendez-vous avec ton médecin plutôt que de les interpréter seul.",objectif:"Faire vérifier le corps par un professionnel de santé.",niveau:"Plausible"}],
      emotion:[
        {id:'st_e1',titre:"Nommer l'émotion",duree:"2 min",consigne:"Quand une émotion monte, dis-toi : « Là, je ressens… » avec un seul mot précis (colère, peur, tristesse, frustration). Note-le le soir.",objectif:"Mettre de la distance avec l'émotion.",niveau:"Plausible"},
        {id:'st_e2',titre:"Pause de 90 secondes",duree:"90 s",consigne:"Quand tu sens la montée, arrête-toi, respire lentement pendant 90 secondes avant de répondre ou d'agir.",objectif:"Laisser retomber l'intensité avant de réagir.",niveau:"À tester"},
        {id:'st_e3',titre:"Carnet d'humeur",duree:"3 min / jour",consigne:"Chaque soir, note ton humeur de 0 à 10 et un fait qui l'explique. Relis la semaine le dimanche.",objectif:"Repérer ce qui fait varier l'humeur.",niveau:"À tester"}],
      relation:[
        {id:'st_r1',titre:"Un contact par jour",duree:"5 min",consigne:"Chaque jour, un message ou un appel à une personne qui te fait du bien, même court.",objectif:"Garder le lien quand l'envie de s'isoler monte.",niveau:"Plausible"},
        {id:'st_r2',titre:"Dire ma limite calmement",duree:"5 min",consigne:"Prépare une phrase simple : « Là, j'ai besoin de… ». Utilise-la avant que l'irritation ne s'installe.",objectif:"Éviter l'accumulation de ressentiments.",niveau:"Plausible"},
        {id:'st_r3',titre:"Écoute à 100 %",duree:"5 min",consigne:"Pendant une conversation, pose le téléphone et reformule ce que tu viens d'entendre avant de répondre.",objectif:"Retrouver du plaisir à écouter.",niveau:"À tester"}],
      perception:[
        {id:'st_c1',titre:"Trois choses positives du jour",duree:"3 min",consigne:"Chaque soir, note trois choses qui se sont bien passées, même petites, et pourquoi.",objectif:"Rééquilibrer l'attention vers ce qui va bien.",niveau:"Plausible"},
        {id:'st_c2',titre:"Pensée, fait, alternative",duree:"5 min",consigne:"Pour une pensée négative récurrente, écris : la pensée, les faits qui la soutiennent ou non, une version plus nuancée.",objectif:"Remettre les situations à leur taille.",niveau:"Plausible"},
        {id:'st_c3',titre:"Découper la montagne",duree:"10 min",consigne:"Choisis une situation qui te paraît énorme et découpe-la en trois petites étapes. Ne fais que la première aujourd'hui.",objectif:"Redonner prise face à une situation écrasante.",niveau:"À tester"}],
      motivation:[
        {id:'st_m1',titre:"La première minute",duree:"1 min",consigne:"Pour une tâche difficile à démarrer, engage-toi à la faire une minute seulement. Tu peux ensuite t'arrêter ou continuer.",objectif:"Faciliter le démarrage.",niveau:"Plausible"},
        {id:'st_m2',titre:"Une seule priorité",duree:"3 min",consigne:"Chaque matin, choisis une seule chose qui compte aujourd'hui et fais-la en premier.",objectif:"Sortir de la dispersion et du strict minimum.",niveau:"Plausible"},
        {id:'st_m3',titre:"Un petit plaisir planifié",duree:"15 min",consigne:"Planifie dans la semaine une activité simple qui te plaisait avant et fais-la, même sans envie au départ.",objectif:"Relancer l'envie par l'action.",niveau:"Plausible"}],
      comportement:[
        {id:'st_b1',titre:"Repas et pauses fixes",duree:"selon la journée",consigne:"Garde des heures de repas régulières et une vraie pause de quelques minutes sur chaque demi-journée.",objectif:"Remettre un cadre simple qui protège le corps.",niveau:"Plausible"},
        {id:'st_b2',titre:"Réduire un excitant",duree:"1 semaine",consigne:"Choisis un seul excitant à diminuer (café, alcool, cigarettes) et note comment tu te sens en fin de journée.",objectif:"Mesurer l'effet sur le stress.",niveau:"À tester"},
        {id:'st_b3',titre:"Ralentir un geste",duree:"2 min",consigne:"Choisis une activité du quotidien (te laver, manger, marcher) et réalise-la à moitié de vitesse, en observant.",objectif:"Baisser le rythme et la précipitation.",niveau:"À tester"}],
      intellect:[
        {id:'st_i1',titre:"Vider la tête sur papier",duree:"5 min",consigne:"Écris tout ce qui tourne dans ta tête, sans ordre, puis entoure une seule chose à traiter demain.",objectif:"Calmer le tourbillon d'idées.",niveau:"Plausible"},
        {id:'st_i2',titre:"Heure des soucis",duree:"15 min",consigne:"Réserve 15 minutes par jour à tes soucis, à heure fixe. En dehors, note-les pour plus tard.",objectif:"Contenir la rumination.",niveau:"Plausible"},
        {id:'st_i3',titre:"Une tâche à la fois",duree:"10 min",consigne:"Pendant dix minutes, une seule tâche, notifications coupées. Note ce que tu as réussi à garder en tête.",objectif:"Soutenir la concentration et la mémoire.",niveau:"Plausible"}],
      existence:[
        {id:'st_x1',titre:"Mes valeurs en trois mots",duree:"10 min",consigne:"Écris trois valeurs qui comptent pour toi et une action récente qui les respectait.",objectif:"Se reconnecter à ce qui a du sens.",niveau:"Plausible"},
        {id:'st_x2',titre:"Une action utile aux autres",duree:"selon l'action",consigne:"Fais cette semaine une petite chose utile à quelqu'un (aide, message, service) et note ce que cela te fait.",objectif:"Retrouver un sentiment d'utilité.",niveau:"À tester"},
        {id:'st_x3',titre:"En parler à une personne de confiance",duree:"selon la personne",consigne:"Choisis une personne de confiance et dis-lui en une phrase comment tu vas vraiment. Si tu te sens à bout ou si des pensées sombres reviennent, parles-en à un professionnel : le 3114 répond 24 h/24.",objectif:"Ne pas rester seul avec ce qui pèse.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.estime={
      pos:[
        {id:'es_p1',titre:"Trois réussites du jour",duree:"3 min",consigne:"Chaque soir, écris trois choses que tu as réussies aujourd'hui, même petites, et ce que cela dit de toi.",objectif:"Remplacer le réflexe de ne voir que ce qui manque.",niveau:"Plausible"},
        {id:'es_p2',titre:"Mes qualités, avec des preuves",duree:"10 min",consigne:"Écris cinq qualités que tu as et, pour chacune, un moment précis où elle s'est vue. Relis la liste une fois par semaine.",objectif:"Ancrer l'estime de soi dans des faits.",niveau:"Plausible"},
        {id:'es_p3',titre:"Accepter un compliment",duree:"1 min",consigne:"Quand on te fait un compliment, réponds simplement « merci » sans le minimiser, puis note-le le soir.",objectif:"Laisser entrer ce qui est positif.",niveau:"À tester"}],
      neg:[
        {id:'es_n1',titre:"Parler comme à un ami",duree:"5 min",consigne:"Quand tu te critiques, écris ce que tu dirais à un ami proche dans la même situation, puis relis-le comme s'il t'était adressé.",objectif:"Réduire l'autocritique dure.",niveau:"Plausible"},
        {id:'es_n2',titre:"Pensée, fait, version nuancée",duree:"5 min",consigne:"Pour une phrase du type « je suis nul », écris les faits qui la soutiennent, ceux qui la contredisent, puis une version plus juste.",objectif:"Remettre les jugements sur soi à leur juste taille.",niveau:"Plausible"},
        {id:'es_n3',titre:"Séparer l'erreur de la personne",duree:"3 min",consigne:"Après un échec, complète : « J'ai fait une erreur de…, ce n'est pas ce que je suis. Ce que j'apprends : … ».",objectif:"Garder sa valeur même quand on se trompe.",niveau:"Plausible"},
        {id:'es_n4',titre:"En parler à une personne de confiance",duree:"selon la personne",consigne:"Si des pensées très négatives sur toi reviennent souvent, dis-le à une personne de confiance ou à un professionnel. Tu n'as pas à rester seul avec ça.",objectif:"Ne pas porter seul un ressenti qui pèse.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.stai={
      p1:[
        {id:'sa_1',titre:"Respiration à expiration longue",duree:"3 min",consigne:"Inspire 4 secondes, expire 6 à 8 secondes, pendant 3 minutes, matin et soir. Utilise-la dès que tu sens la tension monter.",objectif:"Apaiser le corps pour calmer les pensées.",niveau:"Plausible"},
        {id:'sa_2',titre:"Pensée, fait, version nuancée",duree:"5 min",consigne:"Pour une inquiétude qui revient, écris : la pensée, les faits qui la soutiennent ou non, puis une version plus juste.",objectif:"Remettre les inquiétudes à leur juste taille.",niveau:"Plausible"},
        {id:'sa_3',titre:"L'heure des soucis",duree:"15 min",consigne:"Réserve 15 minutes par jour à tes soucis, à heure fixe. En dehors, note-les rapidement pour plus tard et reviens à ce que tu fais.",objectif:"Contenir la rumination sans la nier.",niveau:"Plausible"},
        {id:'sa_4',titre:"Ancrage par les cinq sens",duree:"2 min",consigne:"Nomme cinq choses que tu vois, quatre que tu touches, trois que tu entends, deux que tu sens, une que tu goûtes.",objectif:"Revenir au moment présent quand l'esprit s'emballe.",niveau:"À tester"},
        {id:'sa_5',titre:"Un effort physique régulier",duree:"20 à 30 min",consigne:"Planifie dans la semaine trois moments de marche rapide, de vélo ou de course légère. Note comment tu te sens après.",objectif:"Soutenir la régulation du stress et de l'humeur.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.projet={
      projet:[
        {id:'pj_1',titre:"Ma phrase d'excellence",duree:"10 min",consigne:"Écris en une phrase ce que « faire le choix de l'excellence » veut dire pour toi concrètement cette semaine (trois comportements précis). Relis-la chaque matin.",objectif:"Traduire l'ambition en comportements quotidiens.",niveau:"Plausible"},
        {id:'pj_2',titre:"Du projet aux actions",duree:"15 min",consigne:"Écris ton objectif principal, puis trois actions mesurables (quantité et process) pour le mois à venir, avec une date de bilan.",objectif:"Relier le projet à des actions concrètes.",niveau:"Plausible"}],
      pratique:[
        {id:'pj_3',titre:"Créneaux de répétition personnels",duree:"10 min",consigne:"Bloque dans ta semaine deux créneaux courts de pratique ou de préparation en dehors des moments encadrés. Note ce que tu y travailles.",objectif:"Se donner du temps de répétition autonome.",niveau:"Plausible"},
        {id:'pj_4',titre:"Planning équilibré",duree:"15 min",consigne:"Pose sur une page ta semaine (études ou travail, pratique, repos, vie personnelle) et repère où l'équilibre se rompt. Ajuste une chose.",objectif:"Tenir sa pratique sans sacrifier le reste.",niveau:"Plausible"}],
      voyage:[
        {id:'pj_5',titre:"Check-list de départ",duree:"10 min",consigne:"Prépare une liste de ce qui te fait sentir chez toi en déplacement (objets, routines, contacts). Prends-la à chaque départ.",objectif:"Rendre les déplacements plus confortables.",niveau:"Plausible"},
        {id:'pj_6',titre:"Une personne ressource à rencontrer",duree:"15 min",consigne:"Choisis une personne qui pourrait t'aider, même loin, prépare trois questions précises et prends contact cette semaine.",objectif:"Oser aller chercher des ressources hors de son cocon.",niveau:"À tester"}],
      sens:[
        {id:'pj_7',titre:"Un objectif par séance",duree:"2 min",consigne:"Avant chaque séance, écris un seul objectif. À la fin, note de 0 à 10 dans quelle mesure il est atteint et pourquoi.",objectif:"Donner du sens à chaque séance.",niveau:"Plausible"},
        {id:'pj_8',titre:"Ma boîte à exercices",duree:"15 min",consigne:"Liste cinq exercices qui te font du bien (entraînement, récupération) et note quand les utiliser.",objectif:"Savoir se préparer et récupérer efficacement.",niveau:"À tester"}],
      connaitre:[
        {id:'pj_9',titre:"Mes chiffres de référence",duree:"15 min",consigne:"Note trois indicateurs de ta pratique (statistiques, temps, résultats) et compare-les à ceux de ta catégorie ou de ton niveau.",objectif:"Se situer avec des repères objectifs.",niveau:"Plausible"},
        {id:'pj_10',titre:"Pensées parasites et pensées parades",duree:"10 min",consigne:"Écris tes trois pensées parasites les plus fréquentes, puis pour chacune une phrase « parade » courte que tu peux te dire.",objectif:"Mieux connaître ses pensées et avoir une réponse prête.",niveau:"Plausible"}],
      habite:[
        {id:'pj_11',titre:"Pourquoi c'est important pour moi",duree:"10 min",consigne:"Écris trois raisons profondes pour lesquelles ce projet compte pour toi, et pour qui tu le fais. Relis-les avant une période difficile.",objectif:"Nourrir le sentiment de mission.",niveau:"Plausible"},
        {id:'pj_12',titre:"Mon style",duree:"10 min",consigne:"Décris en trois mots la façon dont tu veux être reconnu(e) dans ta pratique et un geste de cette semaine qui l'a montré.",objectif:"Affirmer une identité personnelle.",niveau:"À tester"}],
      entourer:[
        {id:'pj_13',titre:"Cartographier mon entourage",duree:"15 min",consigne:"Dessine les personnes qui t'aident (techniquement, physiquement, mentalement, moralement) et repère ce qui manque.",objectif:"Savoir bien s'entourer.",niveau:"Plausible"},
        {id:'pj_14',titre:"Demander de la disponibilité",duree:"5 min",consigne:"Prépare une phrase claire pour demander un moment à une personne ressource : ce dont tu as besoin, combien de temps, pour quand.",objectif:"Obtenir de l'aide sans attendre.",niveau:"Plausible"}],
      defi:[
        {id:'pj_15',titre:"Mon pourquoi et mon cap",duree:"10 min",consigne:"Complète : « Je suis là pour…, je veux aller vers…, ce qui va m'aider à progresser, c'est… ».",objectif:"Clarifier la direction.",niveau:"Plausible"},
        {id:'pj_16',titre:"Un défi à ma portée",duree:"10 min",consigne:"Choisis un défi un peu au-dessus de ton niveau actuel pour les deux prochaines semaines et découpe-le en trois étapes.",objectif:"Entretenir le goût du dépassement.",niveau:"Plausible"}],
      decisif:[
        {id:'pj_17',titre:"Mon atout principal",duree:"10 min",consigne:"Identifie le geste ou la qualité sur lequel tu t'appuies le plus et prévois deux occasions de l'entretenir cette semaine.",objectif:"S'appuyer sur un point fort fiable.",niveau:"Plausible"},
        {id:'pj_18',titre:"Le bon moment pour être décisif",duree:"10 min",consigne:"Repère trois situations où il faut faire la différence et décris pour chacune ce qui te dit « c'est le moment ». Mets-les en pratique à l'entraînement.",objectif:"Décider au bon moment, ni trop tôt ni trop tard.",niveau:"À tester"}]
    };
    TM_EXO_DEF.confiance={
      tec:[
        {id:'cf_t1',titre:"Preuves de réussite (confiance trop basse)",duree:"10 min",consigne:"Écris trois situations récentes où tes choix ou ton exécution ont été justes, avec ce que tu as fait précisément. Relis-les avant {{cadre}}.",objectif:"Appuyer la confiance sur des faits.",niveau:"Plausible"},
        {id:'cf_t2',titre:"Routine de décision (confiance trop basse)",duree:"5 min",consigne:"Définis une mini-routine en trois temps avant une décision importante : regarder, choisir, s'engager. Entraîne-la sur des situations simples avant de l'utiliser quand l'enjeu monte.",objectif:"Décider sans douter.",niveau:"À tester"},
        {id:'cf_t3',titre:"Chercher l'erreur probable (confiance trop haute)",duree:"5 min",consigne:"Avant {{cadre}}, écris les deux erreurs les plus probables de ta part et ce que tu feras si elles arrivent.",objectif:"Garder une marge d'humilité sans perdre en assurance.",niveau:"Plausible"},
        {id:'cf_t4',titre:"Comparer perception et résultats (confiance trop haute)",duree:"10 min",consigne:"Après {{cadre}}, note ton niveau de confiance avant, puis compare-le à ce que tu as réellement réussi. Repère les écarts répétés.",objectif:"Ajuster la confiance à la réalité.",niveau:"À tester"}],
      men:[
        {id:'cf_m1',titre:"Phrase d'ancrage (confiance trop basse)",duree:"5 min",consigne:"Choisis une phrase courte, vraie et à ta portée (ex. : « je sais quoi faire »). Répète-la à voix basse avant les moments sous pression.",objectif:"Soutenir la confiance dans l'instant.",niveau:"Plausible"},
        {id:'cf_m2',titre:"Rebond en trois temps (confiance trop basse)",duree:"1 min",consigne:"Après {{err}} : une expiration, un mot pour nommer ce qui s'est passé, puis tourne-toi vers la prochaine action.",objectif:"Ne pas laisser une erreur entamer la confiance.",niveau:"Plausible"},
        {id:'cf_m3',titre:"Garder l'attention sur le présent (confiance trop haute)",duree:"5 min",consigne:"Quand tout va bien, choisis un point d'attention concret (un geste, un repère) et reviens-y à chaque temps mort pour ne pas te relâcher.",objectif:"Éviter le relâchement après une bonne séquence.",niveau:"À tester"},
        {id:'cf_m4',titre:"Scénario « et si ça tourne mal »",duree:"10 min",consigne:"Imagine une situation importante qui se passe moins bien que prévu. Écris ce que tu fais, pas à pas, pour reprendre le contrôle.",objectif:"Rester solide quand la confiance est mise à l'épreuve.",niveau:"Plausible"}],
      eng:[
        {id:'cf_e1',titre:"Petits objectifs de séance (confiance trop basse)",duree:"5 min",consigne:"Fixe-toi un objectif simple et mesurable avant chaque séance. Note à la fin s'il est atteint.",objectif:"Accumuler des réussites visibles.",niveau:"Plausible"},
        {id:'cf_e2',titre:"Demander un retour précis (confiance trop basse)",duree:"5 min",consigne:"Demande à {{coach}} une chose que tu fais bien et une chose à améliorer. Note-les sans te justifier.",objectif:"Appuyer la confiance sur un regard extérieur.",niveau:"Plausible"},
        {id:'cf_e3',titre:"Test de réalité avec {{coach}} (confiance trop haute)",duree:"10 min",consigne:"Présente à {{coach}} ton niveau de préparation tel que tu le vois et demande-lui où il voit des écarts. Note ce qui t'étonne.",objectif:"Confronter son autoévaluation à un regard extérieur.",niveau:"À tester"},
        {id:'cf_e4',titre:"Exigence maintenue (confiance trop haute)",duree:"5 min",consigne:"Après une bonne période, fixe-toi un objectif légèrement plus exigeant que d'habitude et décide de ce que tu changes pour l'atteindre.",objectif:"Garder l'effort quand les résultats sont là.",niveau:"À tester"}]
    };
    TM_EXO_DEF.precompet={
      prep:[
        {id:'pc_p1',titre:"Routine de la veille au jour J",duree:"10 min",consigne:"Écris ta routine en quatre temps : la veille (repas, sommeil, matériel), le matin, l'échauffement, les dix dernières minutes avant {{cadre}}. Teste-la à l'entraînement.",objectif:"Remplacer l'improvisation par une routine connue.",niveau:"Plausible"},
        {id:'pc_p2',titre:"Preuves de réussite",duree:"10 min",consigne:"Note trois situations récentes où tu as été performant et ce que tu faisais précisément. Relis-les la veille.",objectif:"Appuyer la confiance sur des faits.",niveau:"Plausible"},
        {id:'pc_p3',titre:"Visualisation avant {{cadre}}",duree:"5 min",consigne:"Imagine ta journée de la préparation jusqu'au premier geste, en voyant et en ressentant chaque étape, y compris un moment difficile que tu traverses bien.",objectif:"Rendre l'échéance familière.",niveau:"Plausible"}],
      forces:[
        {id:'pc_f1',titre:"Trois forces, trois usages",duree:"10 min",consigne:"Écris tes trois principales forces et, pour chacune, une situation de {{cadre}} où tu vas t'en servir.",objectif:"Passer de la liste au plan d'utilisation.",niveau:"Plausible"},
        {id:'pc_f2',titre:"Si… alors… pour mes points à risque",duree:"10 min",consigne:"Pour chacun de tes deux points à risque, écris : « Si cela arrive, alors je… » avec une action simple.",objectif:"Préparer la compensation à l'avance.",niveau:"À tester"},
        {id:'pc_f3',titre:"Regard extérieur",duree:"5 min",consigne:"Demande à {{coach}} de nommer deux de tes forces et un point à surveiller. Compare avec ta liste.",objectif:"Ajuster ta lucidité.",niveau:"À tester"}],
      adv:[
        {id:'pc_a1',titre:"Fiche de trois infos utiles",duree:"10 min",consigne:"Rassemble trois informations utiles sur ce que tu vas rencontrer (adversaires, parcours, conditions) et déduis-en une consigne pour toi.",objectif:"Transformer l'analyse en action.",niveau:"Plausible"},
        {id:'pc_a2',titre:"Plan en trois temps",duree:"10 min",consigne:"Écris ton plan pour le début, le milieu et la fin, avec un ajustement prévu si le déroulement change.",objectif:"Avoir un plan clair et souple.",niveau:"Plausible"},
        {id:'pc_a3',titre:"Un seul point de focus",duree:"3 min",consigne:"Choisis une consigne unique centrée sur ce que tu contrôles et écris-la sur un support visible (main, carte, téléphone).",objectif:"Garder l'attention sur l'essentiel.",niveau:"À tester"}],
      mental:[
        {id:'pc_m1',titre:"Carte de mes déclencheurs",duree:"10 min",consigne:"Liste deux ou trois choses qui peuvent te faire sortir de ton jeu pendant {{cadre}} et, pour chacune, ta réponse (respiration, mot-clé, geste).",objectif:"Anticiper plutôt que subir.",niveau:"Plausible"},
        {id:'pc_m2',titre:"Recentrage en trois temps",duree:"1 min",consigne:"Après {{err}} : une expiration lente, un mot-clé, puis la prochaine action. Répète-le à l'entraînement avant {{cadre}}.",objectif:"Enchaîner sans ruminer.",niveau:"Plausible"},
        {id:'pc_m3',titre:"Respiration 4-6",duree:"3 min",consigne:"Inspire en comptant quatre, expire en comptant six, pendant trois minutes, avant les moments sous pression. Repère l'effet sur ton corps.",objectif:"Faire baisser la tension avant l'enjeu.",niveau:"Plausible"}],
      obj:[
        {id:'pc_o1',titre:"Trois objectifs, un mot chacun",duree:"5 min",consigne:"Résume en une phrase ton objectif de résultat, de performance et de processus. Garde celui de processus comme boussole pendant {{cadre}}.",objectif:"Clarifier ce que tu contrôles.",niveau:"Plausible"},
        {id:'pc_o2',titre:"Pourquoi cette échéance compte",duree:"5 min",consigne:"Écris trois raisons personnelles pour lesquelles cette échéance compte pour toi. Relis-les la veille.",objectif:"Renforcer la motivation.",niveau:"Plausible"},
        {id:'pc_o3',titre:"Scénario plan B",duree:"10 min",consigne:"Imagine un début difficile. Écris ta première action, ton mot-clé et la façon dont tu reviens à ton plan.",objectif:"Rester dans l'échéance si ça tourne mal.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.postcompet={
      perf:[
        {id:'po_p1',titre:"Trois réussites, trois erreurs",duree:"10 min",consigne:"Quelques heures après {{cadre}}, écris trois choses réussies et trois erreurs, chacune avec ce qui l'explique. Termine par une phrase sur ce que tu en retiens.",objectif:"Analyser sans se juger.",niveau:"Plausible"},
        {id:'po_p2',titre:"Séparer faits et jugements",duree:"5 min",consigne:"Écris ce qui s'est passé en deux colonnes : les faits observables, puis ce que tu en as pensé. Relis surtout la colonne des faits.",objectif:"Prendre du recul sur le vécu.",niveau:"Plausible"},
        {id:'po_p3',titre:"Ce que je referais",duree:"3 min",consigne:"Note une action que tu referais exactement pareil la prochaine fois.",objectif:"Ancrer ce qui fonctionne.",niveau:"À tester"}],
      adv:[
        {id:'po_a1',titre:"Fiche de ce que j'ai rencontré",duree:"10 min",consigne:"Note trois choses que tu as rencontrées pendant {{cadre}} (difficultés, points faibles ou points forts en face) et ta réponse à chacune.",objectif:"Transformer l'expérience en information.",niveau:"Plausible"},
        {id:'po_a2',titre:"Ligne du temps des tournants",duree:"10 min",consigne:"Dessine une ligne du début à la fin et marque les deux ou trois tournants. Pour chacun, note ce que tu as fait et ce que tu aurais pu faire.",objectif:"Repérer les moments décisifs.",niveau:"Plausible"},
        {id:'po_a3',titre:"Repérer mes signaux",duree:"5 min",consigne:"Pour un tournant, écris ce que tu pensais, ressentais et faisais juste avant. Cherche le signal qui revient.",objectif:"Mieux anticiper la prochaine fois.",niveau:"À tester"}],
      appr:[
        {id:'po_r1',titre:"Deux ajustements pour la prochaine fois",duree:"5 min",consigne:"Écris deux ajustements concrets et mesurables pour la prochaine échéance. Garde-les sous les yeux avant de t'entraîner.",objectif:"Passer du bilan à l'action.",niveau:"Plausible"},
        {id:'po_r2',titre:"Mots précis sur mon vécu",duree:"5 min",consigne:"Choisis trois mots pour {{cadre}} (émotion, sensation, état d'esprit) et écris une phrase pour chacun.",objectif:"Nommer ses émotions avec précision.",niveau:"Plausible"},
        {id:'po_r3',titre:"Lettre à moi avant la prochaine",duree:"10 min",consigne:"Écris-toi quelques lignes pour la prochaine échéance : ce que tu as appris, ce que tu veux garder, ce que tu veux changer.",objectif:"Capitaliser sur l'expérience.",niveau:"À tester"}]
    };
    TM_EXO_DEF.sommeil={
      dur:[
        {id:'so_d1',titre:"Heure de lever fixe",duree:"7 jours",consigne:"Fixe une heure de lever identique tous les jours, y compris les jours de repos, pendant une semaine. Ajuste ensuite l'heure du coucher.",objectif:"Stabiliser le rythme.",niveau:"Plausible"},
        {id:'so_d2',titre:"Fenêtre de sommeil",duree:"5 min",consigne:"Calcule combien d'heures tu veux dormir et fixe l'heure de coucher en conséquence. Note pendant une semaine à quelle heure tu t'endors vraiment.",objectif:"Aligner temps de sommeil et besoin.",niveau:"À tester"}],
      qual:[
        {id:'so_q1',titre:"Vider sa tête",duree:"5 min",consigne:"Avant de te coucher, écris sur un papier ce qui te préoccupe et ce que tu feras demain. Ferme le carnet.",objectif:"Réduire les ruminations au coucher.",niveau:"Plausible"},
        {id:'so_q2',titre:"Respiration lente",duree:"3 min",consigne:"Allongé, inspire par le nez en comptant quatre, expire en comptant six, pendant trois minutes.",objectif:"Faciliter l'endormissement.",niveau:"Plausible"},
        {id:'so_q3',titre:"Nuit avant l'échéance",duree:"10 min",consigne:"Prépare à l'avance la nuit qui précède {{cadre}} : horaire, repas léger, matériel prêt, un rituel calme. Accepte qu'une nuit plus courte ne ruine pas la performance.",objectif:"Dédramatiser le sommeil avant l'enjeu.",niveau:"Plausible"}],
      rec:[
        {id:'so_r1',titre:"Pause de récupération",duree:"20 min",consigne:"Programme une sieste courte (20 minutes maximum, avant 16 h) les jours de forte fatigue, sans écran.",objectif:"Récupérer sans perturber la nuit.",niveau:"À tester"},
        {id:'so_r2',titre:"Journal de forme",duree:"1 min",consigne:"Chaque matin, note ton niveau d'énergie de 0 à 10 et ta nuit. Repère les liens avec ta charge.",objectif:"Relier sommeil, fatigue et charge.",niveau:"Plausible"}],
      hyg:[
        {id:'so_h1',titre:"Sas sans écran",duree:"60 min",consigne:"Éteins les écrans une heure avant le coucher et remplace-les par une activité calme (lecture, étirements doux, musique).",objectif:"Préparer le corps au sommeil.",niveau:"Plausible"},
        {id:'so_h2',titre:"Chambre de sommeil",duree:"10 min",consigne:"Rends ta chambre calme, sombre et fraîche, et réserve le lit au sommeil.",objectif:"Améliorer l'environnement de sommeil.",niveau:"Plausible"}],
      ryt:[
        {id:'so_y1',titre:"Lumière du matin",duree:"10 à 15 min",consigne:"Chaque matin, sors à la lumière du jour dans l'heure qui suit le lever. Garde la même heure de lever, y compris après un déplacement.",objectif:"Recaler son horloge interne.",niveau:"Plausible"},
        {id:'so_y2',titre:"Somnolence : en parler",duree:"5 min",consigne:"Si tu luttes souvent contre le sommeil en journée malgré des nuits suffisantes, note quand cela arrive pendant une semaine et parles-en à ton médecin.",objectif:"Ne pas laisser une somnolence durable sans avis médical.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.fatigue={
      real:[
        {id:'fa_re1',titre:"Preuves que ça avance",duree:"10 min",consigne:"Note trois résultats concrets de tes efforts du dernier mois (progrès, retours, réussites).",objectif:"Voir le résultat de l'effort.",niveau:"Plausible"},
        {id:'fa_re2',titre:"Dire du bien de ce que je fais",duree:"5 min",consigne:"Écris deux choses que tu fais bien dans ton activité, sans condition ni « mais ».",objectif:"Réduire la dévalorisation.",niveau:"À tester"}],
      phys:[
        {id:'fa_p1',titre:"Semaine allégée",duree:"7 jours",consigne:"Réduis volontairement la charge d'une semaine (durée ou intensité) et observe l'effet sur ton énergie. Parles-en à {{coach}}.",objectif:"Évaluer le besoin de récupération.",niveau:"Plausible"},
        {id:'fa_p2',titre:"Signaux du corps",duree:"3 min",consigne:"Chaque soir, note la fatigue physique de 0 à 10 et les douleurs éventuelles. Si une douleur dure, consulte un kinésithérapeute ou un médecin.",objectif:"Repérer tôt les signaux.",niveau:"Plausible"}],
      ment:[
        {id:'fa_m1',titre:"Pause sans obligation",duree:"30 min",consigne:"Prévois une activité sans objectif ni performance (marche, musique, ami) et protège-la dans ton agenda.",objectif:"Récupérer mentalement.",niveau:"Plausible"},
        {id:'fa_m2',titre:"Tri de ce qui pèse",duree:"10 min",consigne:"Écris tout ce qui te pèse, puis sépare ce que tu peux changer, ce que tu peux déléguer et ce que tu dois accepter.",objectif:"Alléger la charge mentale.",niveau:"Plausible"}],
      plai:[
        {id:'fa_pl1',titre:"Retrouver une source de plaisir",duree:"10 min",consigne:"Note trois moments où tu as eu du plaisir récemment dans ton activité et cherche ce qu'ils ont en commun. Programme-en un cette semaine.",objectif:"Reconnecter à ce qui motive.",niveau:"Plausible"},
        {id:'fa_pl2',titre:"Pourquoi je continue",duree:"10 min",consigne:"Écris les raisons pour lesquelles tu fais cette activité et lesquelles viennent de toi. Partage-les avec {{coach}} ou ta personne de confiance.",objectif:"Clarifier le sens de l'effort.",niveau:"À tester"}],
      recup:[
        {id:'fa_r1',titre:"Temps pour soi protégé",duree:"10 min",consigne:"Bloque dans ta semaine deux créneaux pour toi, hors obligations, et tiens-les comme des rendez-vous.",objectif:"Installer la récupération.",niveau:"Plausible"},
        {id:'fa_r2',titre:"Dire non, dire stop",duree:"5 min",consigne:"Écris une situation où tu as continué trop longtemps. Prépare une phrase simple pour dire « je lève le pied » et à qui la dire.",objectif:"S'autoriser à lever le pied.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.anxetat={
      cog:[
        {id:'ax_c1',titre:"Ce que je contrôle",duree:"5 min",consigne:"Écris tes inquiétudes sur deux colonnes : ce que je contrôle, ce que je ne contrôle pas. Garde seulement la première pour {{cadre}}.",objectif:"Recentrer sur l'actionnable.",niveau:"Plausible"},
        {id:'ax_c2',titre:"Pensée, alternative réaliste",duree:"5 min",consigne:"Écris une pensée inquiétante et une phrase réaliste à lui opposer (« je suis préparé sur l'essentiel »).",objectif:"Remplacer l'inquiétude par une phrase réaliste.",niveau:"Plausible"}],
      som:[
        {id:'ax_s1',titre:"Respiration 4-6",duree:"3 min",consigne:"Inspire en comptant quatre, expire en comptant six, pendant trois minutes, avant l'échéance.",objectif:"Faire baisser la tension.",niveau:"Plausible"},
        {id:'ax_s2',titre:"Relâchement progressif",duree:"8 min",consigne:"Contracte puis relâche chaque groupe de muscles (mains, bras, épaules, jambes) pendant cinq secondes.",objectif:"Repérer et relâcher les tensions.",niveau:"Plausible"}],
      conf:[
        {id:'ax_f1',titre:"Preuves de préparation",duree:"10 min",consigne:"Liste cinq choses que tu as faites pour te préparer et trois réussites récentes. Relis-les le jour J.",objectif:"Appuyer la confiance sur des faits.",niveau:"Plausible"}],
      cal:[
        {id:'ax_k1',titre:"Routine d'avant-échéance",duree:"10 min",consigne:"Définis la même suite d'actions avant chaque échéance : repas, échauffement, musique, respiration. Teste-la à l'entraînement.",objectif:"Installer un cadre rassurant.",niveau:"Plausible"},
        {id:'ax_k2',titre:"Relire l'anxiété comme énergie",duree:"3 min",consigne:"Avant {{cadre}}, dis-toi : « mon corps se prépare à agir ». Choisis une action pour utiliser cette énergie.",objectif:"Transformer la tension en énergie.",niveau:"À tester"}],
      lut:[
        {id:'ax_l1',titre:"Laisser passer la pensée",duree:"2 min",consigne:"Quand une pensée inquiète revient, dis-toi : « j'ai la pensée que… », sans la chasser. Puis ramène ton attention sur la prochaine chose à faire pour {{cadre}}.",objectif:"Arrêter de lutter contre ses pensées.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.equilibre={
      sport:[
        {id:'eq_s1',titre:"Place du sport dans ma semaine",duree:"10 min",consigne:"Dessine ta semaine type et note combien de temps va au sport ou aux loisirs. Cette place te convient-elle ?",objectif:"Rendre visible l'arbitrage.",niveau:"Plausible"}],
      etu:[
        {id:'eq_e1',titre:"Plan de la semaine",duree:"10 min",consigne:"Planifie en début de semaine les créneaux d'études ou de travail, les entraînements et la récupération, et marque les moments à éviter.",objectif:"Concilier les obligations.",niveau:"Plausible"}],
      fam:[
        {id:'eq_f1',titre:"Un moment partagé",duree:"1 h",consigne:"Programme chaque semaine un moment sans écran avec ta famille ou un proche. Dis à voix haute ce dont tu as besoin.",objectif:"Entretenir le soutien des proches.",niveau:"Plausible"}],
      soc:[
        {id:'eq_so1',titre:"Garder les amis",duree:"10 min",consigne:"Choisis un ami à contacter cette semaine et propose un moment simple. Une fois par semaine suffit.",objectif:"Préserver la vie sociale.",niveau:"Plausible"}],
      moi:[
        {id:'eq_m1',titre:"Un créneau pour soi",duree:"30 min",consigne:"Réserve un créneau hebdomadaire pour toi, sans objectif. Note après coup comment tu te sens.",objectif:"Protéger le temps pour soi.",niveau:"Plausible"},
        {id:'eq_m2',titre:"Savoir dire non",duree:"5 min",consigne:"Écris une demande à laquelle tu aurais voulu dire non et la phrase simple que tu aurais pu employer.",objectif:"S'autoriser à poser une limite.",niveau:"À tester"}]
    };
    TM_EXO_DEF.flow={
      abs:[
        {id:'fl_a1',titre:"Un seul point d'attention",duree:"3 min",consigne:"Avant de commencer, choisis un point d'attention unique (un geste, une sensation, un repère) et ramène-y ton esprit dès que tu t'en écartes.",objectif:"Entrer dans l'action.",niveau:"Plausible"},
        {id:'fl_a2',titre:"Éteindre les parasites",duree:"5 min",consigne:"Note les pensées qui t'ont sorti de l'action. Pour chacune, choisis un mot-clé qui te ramène au présent.",objectif:"Réduire les distractions internes.",niveau:"Plausible"}],
      cla:[
        {id:'fl_c1',titre:"Objectif du moment",duree:"5 min",consigne:"Avant {{cadre}} ou une séance, écris un objectif simple pour chaque partie (début, milieu, fin) et la façon de savoir qu'il est atteint.",objectif:"Clarifier but et feedback.",niveau:"Plausible"}],
      con:[
        {id:'fl_k1',titre:"Ajuster le défi",duree:"10 min",consigne:"Si la situation te dépasse, réduis le défi (moins de vitesse, plus d'espace). Si elle est trop facile, ajoute une contrainte. Cherche la zone où tu es un peu étiré.",objectif:"Trouver le bon niveau de difficulté.",niveau:"À tester"}],
      pla:[
        {id:'fl_p1',titre:"Moments de flow",duree:"10 min",consigne:"Note trois moments où tu t'es senti absorbé et heureux dans ton activité. Cherche ce qu'ils ont en commun et programme-en un cette semaine.",objectif:"Reconnaître et provoquer ces moments.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.resilience={
      reb:[
        {id:'re_r1',titre:"Leçon d'un revers",duree:"10 min",consigne:"Choisis un revers récent. Écris ce qui s'est passé, ce que tu en retiens et la première action pour repartir.",objectif:"Transformer un revers en information.",niveau:"Plausible"},
        {id:'re_r2',titre:"Phrase de rebond",duree:"3 min",consigne:"Choisis une phrase courte et vraie à te dire après un échec (« c'est une étape, pas la fin »). Utilise-la dès la prochaine fois.",objectif:"Réagir vite après un coup dur.",niveau:"Plausible"}],
      per:[
        {id:'re_p1',titre:"Ce qui compte",duree:"10 min",consigne:"Écris ce qui compte pour toi dans ton activité, au-delà du résultat. Relis-le quand l'envie baisse.",objectif:"Ancrer la persévérance dans le sens.",niveau:"Plausible"}],
      soc:[
        {id:'re_s1',titre:"Qui peut m'aider",duree:"10 min",consigne:"Liste trois personnes sur lesquelles tu peux compter et ce que chacune peut t'apporter. Choisis-en une à contacter cette semaine.",objectif:"Mobiliser l'appui des autres.",niveau:"Plausible"},
        {id:'re_s2',titre:"Demander de l'aide",duree:"5 min",consigne:"Écris une demande d'aide simple pour une difficulté actuelle et dis-la à voix haute à quelqu'un.",objectif:"S'autoriser à demander.",niveau:"À tester"}],
      ado:[
        {id:'re_a1',titre:"Plan B en trois lignes",duree:"10 min",consigne:"Pour une situation qui peut mal tourner, écris le plan A, le plan B et le premier geste du plan B.",objectif:"S'adapter plus vite aux imprévus.",niveau:"Plausible"},
        {id:'re_a2',titre:"Parler comme à un ami",duree:"5 min",consigne:"Après une erreur, écris ce que tu dirais à un ami dans la même situation, puis dis-le-toi.",objectif:"Se parler avec bienveillance.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.perfectionnisme={
      exi:[
        {id:'pe_e1',titre:"Bon plutôt que parfait",duree:"5 min",consigne:"Pour une tâche, définis ce qui serait « assez bien » avant de commencer, puis arrête-toi quand c'est atteint.",objectif:"Garder l'exigence sans la rendre rigide.",niveau:"Plausible"}],
      peu:[
        {id:'pe_p1',titre:"Erreur volontaire",duree:"10 min",consigne:"À l'entraînement, fais volontairement une petite erreur et observe ce qui se passe réellement. Note la différence entre ce que tu redoutais et ce qui est arrivé.",objectif:"Réduire la peur de l'erreur.",niveau:"À tester"},
        {id:'pe_p2',titre:"Une erreur, un enseignement",duree:"5 min",consigne:"Après une erreur, écris un fait, un enseignement et une action. Pas de jugement sur toi.",objectif:"Passer de la critique à l'apprentissage.",niveau:"Plausible"}],
      dou:[
        {id:'pe_d1',titre:"Une seule vérification",duree:"5 min",consigne:"Fixe-toi une seule vérification avant de valider une tâche, puis passe à la suite. Note ce qui se passe.",objectif:"Limiter les vérifications répétées.",niveau:"À tester"}],
      pre:[
        {id:'pe_r1',titre:"Ce que les autres attendent vraiment",duree:"10 min",consigne:"Écris ce que tu crois que les autres attendent de toi, puis demande-leur ce qu'ils attendent réellement. Compare.",objectif:"Tester la pression perçue.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.identite={
      iden:[
        {id:'id_i1',titre:"Qui suis-je en dehors du sport",duree:"10 min",consigne:"Écris dix phrases commençant par « Je suis… » sans parler de sport. Relis-les.",objectif:"Élargir l'image de soi.",niveau:"Plausible"}],
      recon:[
        {id:'id_r1',titre:"Ce que mes proches apprécient",duree:"10 min",consigne:"Demande à deux proches ce qu'ils apprécient en toi en dehors du sport. Note leurs réponses.",objectif:"Découvrir d'autres sources de reconnaissance.",niveau:"Plausible"}],
      plur:[
        {id:'id_p1',titre:"Un projet hors sport",duree:"15 min",consigne:"Choisis une activité ou un projet hors sport à explorer cette semaine (apprendre, créer, rencontrer) et planifie une première étape.",objectif:"Développer d'autres rôles.",niveau:"Plausible"}],
      res:[
        {id:'id_s1',titre:"Valeur et résultat",duree:"5 min",consigne:"Écris trois qualités qui ne dépendent pas de tes résultats. Relis-les après une mauvaise performance.",objectif:"Dissocier valeur personnelle et résultat.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.motivation={
      int:[
        {id:'mo_i1',titre:"Moments de plaisir",duree:"3 min",consigne:"Après chaque séance, note un moment où tu as pris du plaisir. Cherche comment en provoquer davantage.",objectif:"Nourrir la motivation par le plaisir.",niveau:"Plausible"}],
      ide:[
        {id:'mo_d1',titre:"Mes valeurs en jeu",duree:"10 min",consigne:"Écris deux valeurs qui sont en jeu dans ton activité et comment elles se voient dans ta pratique.",objectif:"Relier l'activité à ce qui compte.",niveau:"Plausible"}],
      intr:[
        {id:'mo_n1',titre:"Je choisis",duree:"5 min",consigne:"Pour une séance, remplace « je dois » par « je choisis de » et écris pourquoi. Observe l'effet.",objectif:"Passer du devoir au choix.",niveau:"À tester"}],
      ext:[
        {id:'mo_x1',titre:"Pour qui je le fais",duree:"10 min",consigne:"Écris ce que tu fais pour toi et ce que tu fais pour les autres. Quelle part te convient ?",objectif:"Repérer la part de pression extérieure.",niveau:"Plausible"}],
      amo:[
        {id:'mo_a1',titre:"Retrouver le sens",duree:"10 min",consigne:"Écris ce qui t'a fait commencer, ce qui te manque aujourd'hui, et une petite chose qui pourrait te redonner envie. Parles-en à {{coach}}.",objectif:"Explorer la démotivation sans la subir.",niveau:"À tester"}]
    };
    TM_EXO_DEF.pleineconscience={
      att:[
        {id:'pcn_a1',titre:"Une action en pleine attention",duree:"5 min",consigne:"Choisis une action quotidienne (boire un thé, marcher) et fais-la en portant toute ton attention sur les sensations. Ramène ton esprit chaque fois qu'il s'égare.",objectif:"S'entraîner à rester présent.",niveau:"Plausible"}],
      aco:[
        {id:'pcn_c1',titre:"Nommer l'émotion",duree:"3 min",consigne:"Quand une émotion arrive, nomme-la en une phrase (« voilà de la tristesse ») et observe-la sans chercher à la changer pendant une minute.",objectif:"Accueillir plutôt que fuir.",niveau:"Plausible"}],
      cor:[
        {id:'pcn_k1',titre:"Balayage corporel",duree:"8 min",consigne:"Allongé ou assis, porte ton attention successivement sur les pieds, les jambes, le ventre, les mains, les épaules, le visage. Note sans juger.",objectif:"Renforcer le lien au corps.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.humeur={
      hum:[
        {id:'hu_h1',titre:"Une activité plaisante par jour",duree:"15 min",consigne:"Programme chaque jour une activité simple qui te faisait plaisir et fais-la même sans envie. Note l'humeur avant et après.",objectif:"Relancer l'humeur par l'action.",niveau:"À tester"}],
      anx:[
        {id:'hu_a1',titre:"Temps réservé aux soucis",duree:"15 min",consigne:"Réserve 15 minutes par jour pour écrire tes inquiétudes. En dehors de ce créneau, note-les en un mot et reporte-les.",objectif:"Contenir les inquiétudes.",niveau:"À tester"}],
      bien:[
        {id:'hu_b1',titre:"Trois choses qui ont été bien",duree:"5 min",consigne:"Chaque soir, note trois choses qui ont été bien dans la journée, même petites.",objectif:"Orienter l'attention vers ce qui va.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.activite={
      mouv:[
        {id:'ac_m1',titre:"Un mouvement par jour",duree:"5 min / jour",consigne:"Choisis un mouvement simple et fais-le chaque jour à la même heure, même deux minutes. Note-le dans ton agenda.",objectif:"Installer une habitude minimale mais régulière.",niveau:"Plausible",src:"habit"},
        {id:'ac_m2',titre:"Marche attentive de dix minutes",duree:"10 min",consigne:"Marche à ton rythme en portant ton attention sur les appuis, la respiration et les sons autour de toi.",objectif:"Se mettre en mouvement sans performance à réaliser.",niveau:"Plausible"},
        {id:'ac_m4',titre:"Une activité physique régulière",duree:"2 à 3 fois / semaine",consigne:"Planifie des séances d'activité physique (marche rapide, vélo, natation, renforcement) à une intensité qui te fait respirer plus vite tout en pouvant parler. Note-les dans ton agenda. Ce n'est pas un traitement : si l'humeur ou l'anxiété pèsent beaucoup, on en parle en séance.",objectif:"Soutenir l'humeur et réduire l'anxiété et la détresse par une pratique régulière.",niveau:"Solide",src:"pa",only:['cabinet']},
        {id:'ac_m3',titre:"Ma semaine en mouvement",duree:"10 min",consigne:"Repère sur ton agenda trois moments où bouger est possible (trajet, pause, soirée). Choisis-en un et commence par celui-là.",objectif:"Rendre le mouvement concret dans la vraie vie.",niveau:"Plausible"}],
      plai:[
        {id:'ac_p1',titre:"Liste des mouvements agréables",duree:"10 min",consigne:"Écris cinq façons de bouger que tu as aimées, enfant ou plus tard (danse, jardin, vélo, jeux). Choisis-en une à essayer cette semaine.",objectif:"Repartir de ce qui fait plaisir.",niveau:"Plausible"},
        {id:'ac_p2',titre:"Bouger en musique",duree:"10 min",consigne:"Mets trois morceaux que tu aimes et bouge comme tu en as envie, sans règle ni regard.",objectif:"Associer mouvement et plaisir.",niveau:"Plausible"},
        {id:'ac_p3',titre:"Noter l'après",duree:"2 min",consigne:"Après chaque mouvement, écris une phrase sur ce que tu ressens dans ton corps et dans ta tête, comparé à avant.",objectif:"Repérer le bénéfice vécu pour nourrir la motivation.",niveau:"Plausible"}],
      frein:[
        {id:'ac_f1',titre:"La règle des deux minutes",duree:"2 min",consigne:"Quand tu n'as pas envie, engage-toi à bouger seulement deux minutes. Si tu veux t'arrêter après, tu le peux.",objectif:"Faire sauter le frein du démarrage.",niveau:"Plausible"},
        {id:'ac_f2',titre:"Choisir un cadre sans regard",duree:"10 min",consigne:"Si le regard des autres te freine, choisis un lieu ou un horaire où tu es tranquille (chez toi, tôt le matin, un chemin peu fréquenté) et commence là.",objectif:"Alléger la gêne pour faire le premier pas.",niveau:"Plausible"},
        {id:'ac_f3',titre:"Si… alors…",duree:"5 min",consigne:"Écris : « Si c'est [moment précis], alors je [mouvement précis]. » Une seule phrase, très concrète, relue chaque matin.",objectif:"Décider à l'avance pour ne pas renégocier chaque jour.",niveau:"Solide",src:"impl"}],
      corps:[
        {id:'ac_c1',titre:"Balayage corporel",duree:"5 min",consigne:"Allongé ou assis, passe ton attention sur chaque zone du corps, des pieds à la tête, sans rien changer. Note ce qui est agréable, neutre ou tendu.",objectif:"Se reconnecter à ses sensations sans les juger.",niveau:"Plausible"},
        {id:'ac_c2',titre:"Ce que mon corps me permet",duree:"5 min",consigne:"Écris trois choses que ton corps te permet de faire aujourd'hui (marcher, porter, serrer quelqu'un dans ses bras). Lis-les à voix haute.",objectif:"Remettre de la reconnaissance dans le rapport au corps.",niveau:"Plausible"},
        {id:'ac_c3',titre:"Écouter fatigue, faim, tension",duree:"2 min, 3 fois / jour",consigne:"À trois moments de la journée, demande-toi : « Qu'est-ce que mon corps me dit en ce moment ? » Note un mot.",objectif:"Mieux entendre les signaux du corps.",niveau:"Plausible"}],
      conf:[
        {id:'ac_k1',titre:"Un petit défi réussi",duree:"10 min",consigne:"Choisis un défi physique très accessible (monter les escaliers sans pause, marcher quinze minutes). Fais-le, puis écris ce qui s'est passé. Augmente un peu la fois suivante.",objectif:"Construire la confiance sur des preuves vécues.",niveau:"Plausible"},
        {id:'ac_k2',titre:"Carnet de mouvement",duree:"2 min / jour",consigne:"Chaque jour, note ce que tu as fait pour bouger, même minime, avec un chiffre (minutes, pas). Relis la semaine le dimanche.",objectif:"Rendre ses progrès visibles.",niveau:"Plausible"},
        {id:'ac_k3',titre:"Apprendre sans se juger",duree:"10 min",consigne:"Essaie un mouvement nouveau en te donnant le droit d'être débutant. Après, écris une chose que tu as apprise.",objectif:"Se faire confiance pour apprendre.",niveau:"Plausible"}],
      dign:[
        {id:'ac_d1',titre:"Un temps pour moi dans l'agenda",duree:"5 min",consigne:"Bloque un créneau pour une activité qui prend soin de toi, au même titre qu'un rendez-vous important. Ne le déplace pas pour les autres.",objectif:"Se donner de la place.",niveau:"Plausible"},
        {id:'ac_d2',titre:"Phrase de dignité",duree:"1 min",consigne:"Avant de bouger, dis-toi : « Je prends ce temps parce que j'y ai droit. » Après, note si la phrase a changé quelque chose.",objectif:"Se sentir légitime de prendre soin de soi.",niveau:"Plausible"},
        {id:'ac_d3',titre:"Ce dont je suis fier",duree:"3 min",consigne:"Chaque semaine, écris une chose que tu as faite pour ton corps ou ta santé et dont tu es fier, même petite.",objectif:"Renforcer le respect de soi par l'action.",niveau:"Plausible"}]
    };

    /* Ajouts de l'audit 2.38 : bibliothèques pour les tests qui n'en avaient pas (textes écrits par l'appli, niveaux Plausible / À tester, à relire par Darius) */
    TM_EXO_DEF.outilsmentaux={
      ima:[
        {id:"out_ima1",titre:"Une image avant l'événement",duree:"5 min",consigne:"La veille, ferme les yeux et vois-toi dans la situation importante : le lieu, ce que tu entends, ce que tu fais. Reste sur une image positive et réaliste. Note en une phrase ce qui t'a aidé.",objectif:"Se représenter une situation avant qu'elle arrive.",niveau:"Plausible"},
        {id:"out_ima2",titre:"Changer une image gênante",duree:"3 min",consigne:"Quand une image négative revient, nomme-la (« image d'échec »), souffle une fois, puis remplace-la par une image de ce que tu veux faire à ce moment-là.",objectif:"Reprendre la main sur ses images.",niveau:"À tester"}],
      rou:[
        {id:"out_rou1",titre:"Ma routine en trois gestes",duree:"5 min",consigne:"Écris trois gestes courts (respirer, un mot-clé, un regard) qui précèdent ton action importante. Teste-les à l'entraînement trois fois.",objectif:"Avoir une routine simple et reproductible.",niveau:"Plausible"},
        {id:"out_rou2",titre:"Ajuster après coup",duree:"3 min",consigne:"Après chaque utilisation, note ce qui a marché, ce qui t'a gêné, et un petit changement à tester.",objectif:"Faire vivre sa routine.",niveau:"À tester"}],
      res:[
        {id:"out_res1",titre:"Respiration lente",duree:"3 min",consigne:"Inspire 4 secondes, expire 6 secondes, pendant trois minutes. Pratique-la chaque jour, pas seulement avant l'événement.",objectif:"Installer un outil de régulation disponible partout.",niveau:"Plausible"},
        {id:"out_res2",titre:"Relâcher puis activer",duree:"5 min",consigne:"Serre les poings 5 secondes puis relâche, en respirant lentement. Ensuite monte l'énergie : balance les bras, change de rythme. Repère la différence.",objectif:"Apprendre à baisser et à monter son activation.",niveau:"À tester"}],
      cog:[
        {id:"out_cog1",titre:"Repérer la pensée qui gêne",duree:"3 min",consigne:"Note la pensée au moment où elle arrive, sans la juger. Écris ensuite une phrase plus utile et crédible pour toi, à dire à voix basse.",objectif:"Passer d'une pensée qui bloque à une phrase qui aide.",niveau:"Plausible"},
        {id:"out_cog2",titre:"Prendre du recul",duree:"2 min",consigne:"Imagine que ton meilleur ami te dise cette pensée. Que lui répondrais-tu ? Dis-toi la même chose.",objectif:"Se parler avec bienveillance sans forcer le positif.",niveau:"À tester"}],
      att:[
        {id:"out_att1",titre:"Recentrage en trois temps",duree:"1 min",consigne:"Quand ton attention part : une expiration, un mot-clé, un regard sur une cible précise. Répète-le à l'entraînement.",objectif:"Revenir vite à l'action.",niveau:"Plausible"},
        {id:"out_att2",titre:"Séance avec distractions",duree:"10 min",consigne:"Demande à un partenaire de créer des perturbations pendant que tu t'entraînes. Applique ton recentrage à chaque fois.",objectif:"S'habituer aux imprévus avant qu'ils arrivent.",niveau:"Plausible"}],
      obj:[
        {id:"out_obj1",titre:"Un objectif de processus",duree:"3 min",consigne:"Avant ta séance, écris un objectif qui dépend de toi (un geste, une attitude), pas du résultat. Note en fin de séance s'il est tenu.",objectif:"Fixer un objectif qu'on contrôle.",niveau:"Plausible"},
        {id:"out_obj2",titre:"Plan jusqu'à l'échéance",duree:"10 min",consigne:"Écris trois étapes entre aujourd'hui et ton échéance, avec une date pour chacune. Relis-les chaque semaine et ajuste.",objectif:"Construire un plan réaliste.",niveau:"À tester"}],
      cho:[
        {id:"out_cho1",titre:"Pourquoi cet outil",duree:"3 min",consigne:"Pour chaque outil que tu utilises, écris en une phrase à quoi il te sert et dans quelle situation. Retire celui dont tu ne sais pas répondre.",objectif:"Choisir ses outils plutôt que les subir.",niveau:"À tester"},
        {id:"out_cho2",titre:"Tester puis décider",duree:"2 semaines",consigne:"Teste un outil pendant deux semaines, note l'effet chaque jour sur 0-10, puis garde, modifie ou abandonne.",objectif:"Décider avec des faits.",niveau:"À tester"}]
    };
    TM_EXO_DEF.mesressources={
      eco:[
        {id:"mes_eco1",titre:"Dix secondes d'écoute",duree:"5 min",consigne:"Dans une conversation, laisse l'autre finir, compte jusqu'à trois, puis réponds. Note ce que tu as entendu en plus.",objectif:"Écouter vraiment avant de répondre.",niveau:"Plausible"},
        {id:"mes_eco2",titre:"Mon baromètre intérieur",duree:"2 min",consigne:"Trois fois par jour, nomme ce que tu ressens (un mot) avant de réagir.",objectif:"Repérer ses ressentis avant d'agir.",niveau:"Plausible"}],
      com:[
        {id:"mes_com1",titre:"Dire un besoin simple",duree:"5 min",consigne:"Écris une phrase « J'ai besoin de... » et dis-la à quelqu'un cette semaine.",objectif:"Dire clairement ce qu'on veut.",niveau:"Plausible"},
        {id:"mes_com2",titre:"Reformuler",duree:"5 min",consigne:"Dans une discussion, redis avec tes mots ce que l'autre vient de dire avant de donner ton avis.",objectif:"Éviter les malentendus.",niveau:"Plausible"}],
      emo:[
        {id:"mes_emo1",titre:"Laisser passer la vague",duree:"3 min",consigne:"Quand une émotion forte monte, respire lentement 1 minute et observe-la monter, culminer, redescendre, sans agir.",objectif:"Ne pas laisser l'émotion décider.",niveau:"Plausible"},
        {id:"mes_emo2",titre:"Poser la journée",duree:"3 min",consigne:"Avant de rentrer, écris en trois lignes ce qui te pèse puis ferme le carnet.",objectif:"Ne pas ramener la tension à la maison.",niveau:"À tester"}],
      org:[
        {id:"mes_org1",titre:"Un objectif de la semaine",duree:"5 min",consigne:"Choisis un seul objectif précis pour la semaine, note ce que tu fais lundi pour avancer, puis refais le point vendredi.",objectif:"Fixer et suivre un objectif.",niveau:"Plausible"},
        {id:"mes_org2",titre:"Créneau de repos protégé",duree:"1 min",consigne:"Bloque dans ton agenda un créneau de repos et traite-le comme un rendez-vous.",objectif:"Protéger sa récupération.",niveau:"Plausible"}],
      aid:[
        {id:"mes_aid1",titre:"Ma carte des appuis",duree:"10 min",consigne:"Écris qui t'aide pour quoi (un proche, ton entraîneur, un médecin, un autre spécialiste). Ajoute un nom là où il y a un vide.",objectif:"Savoir à qui s'adresser.",niveau:"Plausible"},
        {id:"mes_aid2",titre:"Demander une petite aide",duree:"5 min",consigne:"Demande cette semaine une aide simple à quelqu'un. Note comment tu t'es senti avant et après.",objectif:"S'entraîner à demander.",niveau:"À tester"}],
      exp:[
        {id:"mes_exp1",titre:"Le point du soir",duree:"3 min",consigne:"Chaque soir : ce qui a marché, ce qui a coincé, ce que j'essaie demain.",objectif:"Apprendre de ce qu'on vit.",niveau:"Plausible"},
        {id:"mes_exp2",titre:"Demander un retour",duree:"5 min",consigne:"Demande à une personne de confiance un point fort et un point à améliorer, puis choisis une chose à tester.",objectif:"Utiliser les retours.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.legitime={
      imp:[
        {id:"leg_imp1",titre:"Les preuves de ma place",duree:"10 min",consigne:"Écris cinq faits (résultats, retours, progrès) qui montrent que tu es à ta place. Relis-les avant une étape importante.",objectif:"Remplacer le ressenti par des faits.",niveau:"Plausible"},
        {id:"leg_imp2",titre:"Ce que j'attribue à la chance",duree:"5 min",consigne:"Pour une réussite récente, écris ta part (travail, choix, qualités). Compare avec ce que tu attribuais à la chance.",objectif:"Reconnaître sa part dans ses réussites.",niveau:"À tester"}],
      pos:[
        {id:"leg_pos1",titre:"Dire mon ambition à voix haute",duree:"5 min",consigne:"Choisis une personne de confiance et dis-lui ton ambition en une phrase. Note sa réaction et la tienne.",objectif:"S'autoriser à prendre sa place.",niveau:"À tester"},
        {id:"leg_pos2",titre:"Un petit non",duree:"5 min",consigne:"Entraîne-toi à dire non à une demande mineure, en une phrase simple et sans justification excessive.",objectif:"Poser des limites sans culpabiliser.",niveau:"Plausible"}],
      dou:[
        {id:"leg_dou1",titre:"Le doute comme information",duree:"5 min",consigne:"Quand tu doutes, écris : ce que je crains, ce qui est vrai, ce que je peux faire. Choisis une action de cinq minutes.",objectif:"Utiliser le doute au lieu de le subir.",niveau:"Plausible"},
        {id:"leg_dou2",titre:"Se parler comme à un ami",duree:"3 min",consigne:"Après une erreur, écris ce que tu dirais à un ami dans ta situation, puis relis-le à voix basse.",objectif:"S'adresser de la bienveillance.",niveau:"À tester"}],
      eff:[
        {id:"leg_eff1",titre:"Mon journal des progrès",duree:"3 min",consigne:"Chaque semaine, écris trois choses qui ont progressé, même petites.",objectif:"Voir son efficacité réelle.",niveau:"Plausible"},
        {id:"leg_eff2",titre:"Un défi à ma portée",duree:"10 min",consigne:"Choisis une situation un peu plus exigeante que d'habitude et prépare comment tu vas la traverser.",objectif:"Construire la confiance par l'action.",niveau:"Plausible"}],
      app:[
        {id:"leg_app1",titre:"Une conversation franche",duree:"10 min",consigne:"Choisis une personne de confiance et parle-lui d'un doute concret. Note ce que cela t'apporte.",objectif:"Ne pas rester seul avec ses doutes.",niveau:"Plausible"},
        {id:"leg_app2",titre:"Partager une réussite",duree:"5 min",consigne:"Partage une réussite récente avec une personne proche.",objectif:"Se sentir appartenir à son groupe.",niveau:"À tester"}]
    };
    TM_EXO_DEF.abq={
      epe:[
        {id:"abq_epe1",titre:"Une vraie coupure",duree:"1 jour",consigne:"Bloque dans ta semaine un jour sans entraînement et fais quelque chose qui te plaît, hors sport, sans y penser.",objectif:"Rétablir un rythme de récupération.",niveau:"Plausible"},
        {id:"abq_epe2",titre:"Mon énergie du jour",duree:"2 min",consigne:"Chaque soir, note ton niveau d'énergie de 0 à 10. Après dix jours, repère ce qui l'abaisse et ce qui le relève.",objectif:"Voir ce qui use et ce qui recharge.",niveau:"Plausible"}],
      rsa:[
        {id:"abq_rsa1",titre:"Mes réussites de la semaine",duree:"3 min",consigne:"Écris chaque vendredi trois choses réussies, même petites, dans ton sport.",objectif:"Voir ses accomplissements.",niveau:"Plausible"},
        {id:"abq_rsa2",titre:"Un objectif à ma mesure",duree:"5 min",consigne:"Choisis un objectif plus modeste que d'habitude et atteignable cette semaine.",objectif:"Retrouver le sentiment de réussir.",niveau:"À tester"}],
      dev:[
        {id:"abq_dev1",titre:"Pourquoi j'ai commencé",duree:"10 min",consigne:"Écris ce qui te donnait envie au début et ce qu'il en reste aujourd'hui. Choisis une chose à ramener dans ta pratique.",objectif:"Retrouver du sens et du plaisir.",niveau:"Plausible"},
        {id:"abq_dev2",titre:"Parler de mon envie",duree:"15 min",consigne:"Parle de ton envie ou de ta lassitude à une personne de confiance (entraîneur, proche, praticien).",objectif:"Ne pas décider seul dans la fatigue.",niveau:"Plausible"}]
    };

    /* Ajouts de l'audit 3.14 (25/10/2026) : bibliothèques pour les tests qui n'en avaient pas, pour que le coach accompagné ait un exercice à proposer après la mesure. Textes écrits par l'appli, niveaux Plausible / À tester, à relire par Darius. */
    TM_EXO_DEF.colere={
      dec:[
        {id:"col_dec1",titre:"Mes trois déclencheurs",duree:"10 min",consigne:"Écris les trois situations qui te mettent le plus en colère en jeu (une décision, une erreur, une provocation). Pour chacune, note ce que tu te dis à ce moment-là. Choisis-en une à préparer cette semaine.",objectif:"Repérer d'avance ce qui déclenche, au lieu de le subir.",niveau:"Plausible"},
        {id:"col_dec2",titre:"Le signal du corps",duree:"5 min",consigne:"Repère où la colère se montre en premier chez toi (mâchoire, poings, souffle, chaleur). Donne-lui un nom, par exemple « premier signal », et note-le dès qu'il apparaît pendant trois séances.",objectif:"Attraper la montée avant l'explosion.",niveau:"À tester"}],
      exp:[
        {id:"col_exp1",titre:"Ce que je voudrais qu'on voie",duree:"10 min",consigne:"Écris ce que ta colère montre aujourd'hui aux autres, puis ce que tu voudrais montrer à la place dans la même situation (calme, exigence, soutien). Choisis un seul comportement à remplacer.",objectif:"Passer de l'expression subie à l'expression choisie.",niveau:"Plausible"},
        {id:"col_exp2",titre:"Dire l'exigence, pas l'attaque",duree:"5 min",consigne:"Entraîne-toi à reformuler un reproche en demande : « Je veux qu'on revienne plus vite en défense » à la place de « Vous ne bougez pas ». Teste à l'entraînement.",objectif:"Garder l'énergie sans abîmer la relation.",niveau:"À tester"}],
      rep:[
        {id:"col_rep1",titre:"La pause de cinq secondes",duree:"3 min",consigne:"Choisis un geste simple (poser les mains, regarder une cible, expirer longuement) à faire dès le premier signal avant toute parole ou geste. Répète-le à froid, puis à l'entraînement.",objectif:"Créer un intervalle entre la montée et la réaction.",niveau:"Plausible"},
        {id:"col_rep2",titre:"Mon plan « si… alors… » colère",duree:"5 min",consigne:"Écris : « Si je sens la colère monter après telle situation, alors je fais telle action (un mot-clé, trois respirations, une cible). » Répète-le à voix haute trois fois, puis teste-le.",objectif:"Décider à l'avance de la réponse.",niveau:"Plausible"},
        {id:"col_rep3",titre:"Transformer l'énergie",duree:"10 min",consigne:"Pendant une séance, canalise la montée d'énergie dans une action utile précise : un appui plus fort, un effort de plus, un déplacement. Note si l'intensité sert ou gêne.",objectif:"Utiliser l'activation sans la retourner contre soi ou contre les autres.",niveau:"À tester"}],
      apr:[
        {id:"col_apr1",titre:"Réparer en une phrase",duree:"5 min",consigne:"Quand tu as dépassé les bornes, dis en une phrase sans justification : « J'ai été trop dur, je m'excuse. » Vois si tu peux le faire dans l'heure qui suit.",objectif:"Réparer vite et sans accuser.",niveau:"Plausible"},
        {id:"col_apr2",titre:"Première action simple",duree:"3 min",consigne:"Après une montée de colère, choisis une première action facile à réussir (une passe simple, un appui, un échange) pour retrouver ton jeu. Note ce que tu ressens après.",objectif:"Retrouver rapidement l'action utile.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.attention={
      le:[
        {id:"att_le1",titre:"Balayer le terrain",duree:"3 min",consigne:"Avant l'action, regarde volontairement l'ensemble de l'espace, puis nomme à voix basse trois informations utiles (placement, espace libre, adversaire).",objectif:"Élargir le champ avant de décider.",niveau:"Plausible"}],
      li:[
        {id:"att_li1",titre:"Mini plan de jeu",duree:"5 min",consigne:"Avant la séance, écris en trois lignes ce que tu observes, ce que tu en déduis et ce que tu vas tester. Relis-le avant de commencer.",objectif:"Utiliser l'attention interne pour planifier.",niveau:"Plausible"}],
      ei:[
        {id:"att_ei1",titre:"Se centrer en trois temps",duree:"2 min",consigne:"Une expiration lente, un mot-clé, puis une sensation précise (appuis ou souffle).",objectif:"Se recentrer sur soi avant d'agir.",niveau:"Plausible"}],
      ex:[
        {id:"att_ex1",titre:"Une cible, un geste",duree:"3 min",consigne:"Choisis une cible précise (un point, un partenaire, une zone) et ne regarde qu'elle pendant tout le geste. Refais-le dix fois en notant combien de fois tu restes sur la cible.",objectif:"Garder l'attention étroite sur l'action.",niveau:"Plausible"}],
      fx:[
        {id:"att_fx1",titre:"Changer de focale sur demande",duree:"5 min",consigne:"Avec un partenaire, alterne toutes les 20 secondes : regard large, puis étroit, puis interne. Le partenaire annonce le changement à voix haute.",objectif:"Passer plus vite d'un style d'attention à l'autre.",niveau:"À tester"},
        {id:"att_fx2",titre:"Le mot de bascule",duree:"2 min",consigne:"Choisis un mot qui te sert de signal pour changer de focale (« large », « cible »). Utilise-le à l'entraînement dès que tu te sens décroché.",objectif:"Donner un déclencheur simple au changement.",niveau:"À tester"}]
    };
    TM_EXO_DEF.soutien={
      fam:[
        {id:"sou_fam1",titre:"Ce que j'aimerais de mes proches",duree:"10 min",consigne:"Écris ce qui t'aide vraiment de la part de tes proches et ce qui te pèse. Choisis une phrase simple à leur dire cette semaine.",objectif:"Dire clairement le soutien utile.",niveau:"Plausible"}],
      pairs:[
        {id:"sou_pai1",titre:"Un point avec un coéquipier",duree:"10 min",consigne:"Propose à un coéquipier ou un pair de faire un point de cinq minutes après une séance : ce qui a marché, ce qui aiderait.",objectif:"Ouvrir un soutien entre pairs.",niveau:"À tester"}],
      staff:[
        {id:"sou_sta1",titre:"Une demande à l'encadrement",duree:"10 min",consigne:"Choisis une chose précise que tu aimerais de ton encadrement (un retour, un créneau, une clarification). Prépare-la en deux phrases et demande-la au bon moment.",objectif:"Obtenir un soutien concret.",niveau:"Plausible"}],
      dem:[
        {id:"sou_dem1",titre:"Ma carte des appuis",duree:"10 min",consigne:"Écris qui t'aide pour quoi (un proche, un coéquipier, un encadrant, un professionnel). Ajoute un nom là où il y a un vide et fais une demande cette semaine.",objectif:"Savoir à qui demander quoi.",niveau:"Plausible"},
        {id:"sou_dem2",titre:"Demander une petite aide",duree:"5 min",consigne:"Demande cette semaine une aide simple à quelqu'un. Note comment tu t'es senti avant et après.",objectif:"S'entraîner à demander.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.organisation={
      plan:[
        {id:"org_pla1",titre:"Les trois priorités de la semaine",duree:"10 min",consigne:"Chaque dimanche, écris trois priorités et pour chacune le créneau où tu la fais. Le reste passe après.",objectif:"Prioriser avant de remplir l'agenda.",niveau:"Plausible"}],
      chg:[
        {id:"org_chg1",titre:"Voir la charge réelle",duree:"10 min",consigne:"Note pendant une semaine le temps passé sur chaque activité (sport, études ou travail, transport, repos). Repère où ça déborde.",objectif:"Mesurer avant de changer.",niveau:"Plausible"}],
      lim:[
        {id:"org_lim1",titre:"Dire non à une chose",duree:"5 min",consigne:"Choisis une demande ou une habitude que tu peux refuser ou décaler cette semaine et entraîne-toi à le dire en une phrase.",objectif:"Poser une limite pour protéger l'essentiel.",niveau:"Plausible"}],
      ryt:[
        {id:"org_ryt1",titre:"Un créneau de repos protégé",duree:"1 min",consigne:"Bloque dans ton agenda un créneau de récupération et traite-le comme un rendez-vous important.",objectif:"Protéger la récupération.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.pressionclub={
      att:[
        {id:"pcl_att1",titre:"Clarifier ce qu'on attend de moi",duree:"10 min",consigne:"Écris ce que tu crois que ton coach ou ton club attend de toi, puis demande-lui s'il le confirme. Note les écarts.",objectif:"Remplacer le supposé par le dit.",niveau:"Plausible"}],
      enj:[
        {id:"pcl_enj1",titre:"Ce qui est en jeu, vraiment",duree:"10 min",consigne:"Écris ce qui est réellement en jeu à ton niveau (place, contrat, sélection) et ce qui ne l'est pas. Garde ce qui dépend de toi.",objectif:"Ramener l'enjeu à sa taille réelle.",niveau:"À tester"}],
      cli:[
        {id:"pcl_cli1",titre:"Le retour qui aide",duree:"10 min",consigne:"Repère un type de retour qui te fait progresser et un qui te bloque. Prépare une phrase pour demander le premier : « Ce qui m'aide, c'est qu'on me dise... »",objectif:"Orienter la façon de recevoir des retours.",niveau:"Plausible"}],
      lib:[
        {id:"pcl_lib1",titre:"Un sujet à aborder",duree:"10 min",consigne:"Choisis un sujet que tu n'oses pas aborder. Prépare deux phrases, choisis le bon moment, dis-les ou fais-les relayer par une personne de confiance.",objectif:"Oser dire ce qui compte dans un cadre sûr.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.monstyle={
      ouv:[
        {id:"mst_ouv1",titre:"Reformuler avant de répondre",duree:"5 min",consigne:"Dans une discussion, redis avec tes mots ce que l'autre vient de dire avant de donner ton avis.",objectif:"Mieux accueillir un avis différent.",niveau:"Plausible"}],
      aut:[
        {id:"mst_aut1",titre:"Laisser chercher",duree:"5 min",consigne:"Quand quelqu'un hésite, pose une question (« Qu'est-ce que tu ferais ? ») avant de donner la solution.",objectif:"Laisser de la place à l'autonomie des autres.",niveau:"Plausible"}],
      aff:[
        {id:"mst_aff1",titre:"Dire sa position en une phrase",duree:"5 min",consigne:"Choisis une situation où tu ne tranches pas assez. Formule ta position en une phrase claire et dis-la.",objectif:"S'affirmer avec simplicité.",niveau:"Plausible"}],
      fra:[
        {id:"mst_fra1",titre:"Un fait, un impact, une demande",duree:"5 min",consigne:"Prépare un message difficile en trois temps : ce que j'ai observé, l'effet que ça a eu, ce que je demande.",objectif:"Dire les choses sans attaque.",niveau:"Plausible"}],
      ech:[
        {id:"mst_ech1",titre:"Le fait, pas le verdict",duree:"3 min",consigne:"Quand un autre échoue, décris le fait et ce qu'on peut en apprendre, sans jugement sur la personne. Note comment tu te sens.",objectif:"Vivre l'échec des autres sans le prendre pour soi.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.mesreactions={
      ide:[
        {id:"mrc_ide1",titre:"Ce qui me touche",duree:"10 min",consigne:"Note une situation récente qui t'a touché plus que prévu et ce qu'elle te rappelle. Garde juste l'observation, sans conclure.",objectif:"Repérer les résonances personnelles.",niveau:"À tester"}],
      irr:[
        {id:"mrc_irr1",titre:"Le premier agacement",duree:"3 min",consigne:"Repère le premier signe d'agacement (corps, pensée) et nomme-le dans ta tête avant de répondre.",objectif:"Voir venir l'irritation.",niveau:"Plausible"}],
      evi:[
        {id:"mrc_evi1",titre:"Un sujet évité",duree:"10 min",consigne:"Écris un sujet que tu évites, ce que tu redoutes, et une première phrase pour l'aborder. Choisis le moment.",objectif:"Réduire l'évitement par petits pas.",niveau:"Plausible"}],
      imp:[
        {id:"mrc_imp1",titre:"Ma limite du jour",duree:"5 min",consigne:"Fixe avant la séance une limite à ne pas dépasser (durée, intensité, disponibilité) et vérifie-la à la fin.",objectif:"Tenir ses limites malgré l'engagement.",niveau:"Plausible"}],
      ret:[
        {id:"mrc_ret1",titre:"Poser la séance",duree:"3 min",consigne:"Après la séance, écris en trois lignes ce qui s'est passé et ce que tu laisses derrière toi.",objectif:"Décharger avant de rentrer.",niveau:"Plausible"}]
    };
    TM_EXO_DEF.arretblessure={
      emo:[
        {id:"arb_emo1",titre:"Nommer ce qui est dur",duree:"5 min",consigne:"Écris ce qui est le plus dur aujourd'hui dans l'arrêt et ce qui l'est un peu moins. Partage-le avec une personne de confiance.",objectif:"Ne pas porter seul l'émotion.",niveau:"Plausible"},
        {id:"arb_emo2",titre:"Routine du soir",duree:"5 min",consigne:"Garde une heure de coucher régulière et une petite routine de détente (respiration longue, lecture) pendant l'arrêt.",objectif:"Protéger le sommeil et l'humeur.",niveau:"Plausible"}],
      lien:[
        {id:"arb_lie1",titre:"Garder un rôle dans le groupe",duree:"10 min",consigne:"Choisis un rôle utile que tu peux garder (présence aux séances, aide à l'analyse, soutien des plus jeunes) et propose-le.",objectif:"Garder son appartenance pendant l'arrêt.",niveau:"Plausible"}],
      sens:[
        {id:"arb_sen1",titre:"L'objectif de la semaine",duree:"5 min",consigne:"Fixe un objectif simple qui dépend de toi (exercices, sommeil, contact) et note chaque soir s'il est tenu.",objectif:"Garder un fil pendant l'arrêt.",niveau:"Plausible"}],
      reed:[
        {id:"arb_ree1",titre:"Les exercices, jour après jour",duree:"5 min",consigne:"Note chaque jour si tu as fait tes exercices tels que prescrits, sans les augmenter. Parle de tes envies de reprendre plus tôt à ton kiné.",objectif:"Respecter le rythme de la rééducation.",niveau:"Plausible"}],
      acc:[
        {id:"arb_acc1",titre:"Un mal pour un bien ?",duree:"10 min",consigne:"Écris trois choses que cet arrêt t'enlève, puis trois choses qu'il te permet (du temps, du recul, une compétence à travailler, des proches). Ne force rien : si la deuxième liste est vide aujourd'hui, garde la feuille et reviens-y dans quinze jours.",objectif:"Passer du « pourquoi moi » à « qu'est-ce que j'en fais ».",niveau:"À tester"},
        {id:"arb_acc2",titre:"Arrêter de se comparer",duree:"5 min",consigne:"Quand tu te compares à ceux qui pratiquent, note-le, puis écris une chose que tu as faite cette semaine pour ton propre chemin.",objectif:"Revenir à son parcours.",niveau:"À tester"}],
      temps:[
        {id:"arb_tps1",titre:"Mon arrêt utile",duree:"15 min",consigne:"Fais la liste de ce que tu n'avais plus le temps de faire (études, famille, amis, une autre activité) et de ce que tu peux travailler pour ton sport sans ton corps (imagerie, revoir des vidéos, comprendre ton sport). Place deux ou trois de ces choses dans ta semaine, autour de la rééducation.",objectif:"Donner un rythme et un sens à l'arrêt.",niveau:"À tester"},
        {id:"arb_tps2",titre:"Revoir mes vidéos",duree:"20 min",consigne:"Choisis une vidéo de match, de course ou d'entraînement. Note trois choses que tu fais bien, une chose à travailler et une situation que tu veux répéter en imagerie.",objectif:"Garder le lien avec son sport et apprendre pendant l'arrêt.",niveau:"À tester"}]
    };
    /* 5.12.129 : exercices du test « Après ma blessure : ma place et mon rebond » (phase 4). Niveau À tester. */
    TM_EXO_DEF.apresblessure={
      place:[
        {id:"apb_pla1",titre:"Ce que j'ai à montrer",duree:"10 min",consigne:"Écris ce que ton entraîneur attend de toi aujourd'hui (demande-le-lui si tu ne sais pas), puis deux actions visibles à l'entraînement cette semaine.",objectif:"Regagner sa place par des actes, pas par l'attente.",niveau:"À tester",not:["cabinet"]},
        {id:"apb_pla2",titre:"Celui qui a joué à ma place",duree:"10 min",consigne:"Écris ce que tu ressens envers la personne qui a joué pendant ton absence, puis ce que tu peux apprendre d'elle. Ta place se reprend sur ton jeu, pas contre elle.",objectif:"Transformer la rivalité en exigence envers soi.",niveau:"À tester",not:["cabinet"]},
        {id:"apc_pla1",titre:"Ma phrase pour les questions",duree:"10 min",consigne:"Écris une phrase courte que tu choisis pour répondre aux questions sur ton absence (tu n'as pas à parler de ta santé), puis une réponse calme si quelqu'un insiste. Répète-les à voix haute.",objectif:"Ne pas subir les questions des collègues.",niveau:"À tester",only:["cabinet"]},
        {id:"apc_pla2",titre:"Ce qui a changé, ce qui reste à ma main",duree:"15 min",consigne:"Liste ce qui a changé pendant ton absence (dossiers, personnes, organisation). Pour chaque point, note si tu peux agir dessus, en parler à ton responsable, ou l'accepter.",objectif:"Retrouver sa place par ce qui dépend de soi.",niveau:"À tester",only:["cabinet"]}],
      conf:[
        {id:"apb_con1",titre:"Mes preuves de retour",duree:"5 min",consigne:"Après chaque séance, note un geste exigeant réussi et ce que tu as fait pour y arriver.",objectif:"Fonder la confiance sur des faits.",niveau:"Plausible",not:["cabinet"]},
        {id:"apc_con1",titre:"Mes preuves de la semaine",duree:"5 min",consigne:"Chaque vendredi, note une chose que tu as bien faite au travail et ce qui t'a aidé.",objectif:"Fonder la confiance sur des faits.",niveau:"Plausible",only:["cabinet"]}],
      peur:[
        {id:"apb_peu1",titre:"Le geste que je retiens encore",duree:"10 min",consigne:"Nomme le geste que tu retiens encore, note ta peur de 0 à 100, et prépare-le en imagerie avant de le refaire à l'entraînement, au rythme validé par ton kiné.",objectif:"Finir l'exposition aux derniers gestes évités.",niveau:"À tester",not:["cabinet"]},
        {id:"apc_peu1",titre:"Mes signaux d'alerte",duree:"15 min",consigne:"Écris les trois premiers signes qui annonçaient ton arrêt (sommeil, irritabilité, heures, pensées), puis ce que tu fais dès que l'un revient et à qui tu en parles.",objectif:"Repérer tôt pour ne pas retomber.",niveau:"Plausible",only:["cabinet"]}],
      mat:[
        {id:"apb_mat1",titre:"Ce que la blessure m'a appris",duree:"15 min",consigne:"Écris ce que tu sais aujourd'hui sur toi, ton corps et ton sport que tu ne savais pas avant ta blessure, puis ce que tu veux garder.",objectif:"Ancrer la maturité gagnée.",niveau:"À tester",not:["cabinet"]},
        {id:"apc_mat1",titre:"Ce que l'arrêt m'a appris",duree:"15 min",consigne:"Écris ce que tu sais aujourd'hui sur toi, tes limites et ton travail que tu ne savais pas avant ton arrêt, puis ce que tu veux garder.",objectif:"Ancrer ce qui a été appris.",niveau:"À tester",only:["cabinet"]}],
      amb:[
        {id:"apb_amb1",titre:"Revenir plus fort",duree:"15 min",consigne:"Écris un objectif qui va plus loin que ton niveau d'avant et les habitudes prises pendant l'arrêt qui t'aideront à l'atteindre.",objectif:"Viser au-delà du retour.",niveau:"À tester",not:["cabinet"]},
        {id:"apc_lim1",titre:"Mes limites de la semaine",duree:"10 min",consigne:"Fixe deux limites pour la semaine (heure de fin, pas de mails le soir, une tâche à refuser ou à déléguer). Le vendredi, note ce qui a tenu et ce qui a coincé.",objectif:"Ne pas tout rattraper pour prouver qu'on va bien.",niveau:"À tester",only:["cabinet"]}]
    };
    /* 5.12.134 (audit, demande de Darius) : exercices des dimensions qui n'en avaient pas. Formulation de l'appli. */
    TM_EXO_DEF.fatigue.vig=[
      {id:"fa_vg1",titre:"Mes moments d'énergie",duree:"5 min par jour",consigne:"Pendant une semaine, note trois fois par jour ton énergie de 0 à 10 et ce que tu venais de faire. Repère les moments et les activités qui te rechargent, puis place-en un chaque jour.",objectif:"Retrouver ce qui redonne de l'énergie.",niveau:"À tester"},
      {id:"fa_vg2",titre:"Une seule chose à la fois",duree:"Une journée",consigne:"Quand tes idées se dispersent, écris la tâche en cours sur un papier, fais-la jusqu'au bout, puis passe à la suivante. Le soir, note les erreurs d'inattention de la journée.",objectif:"Retrouver de la clarté quand la fatigue brouille les idées.",niveau:"À tester"}];
    TM_EXO_DEF.anxetat.int=[
      {id:"an_in1",titre:"Mon corps se prépare",duree:"5 min",consigne:"Avant l'échéance, nomme chaque sensation (cœur rapide, souffle court, mains moites) et dis-toi ce qu'elle prépare : « mon cœur envoie de l'énergie à mes muscles ». Termine par une phrase : « je suis prêt(e) ».",objectif:"Lire l'activation comme une ressource plutôt que comme une menace.",niveau:"Plausible"},
      {id:"an_in2",titre:"Ce que ma tension dit de moi",duree:"10 min",consigne:"Écris ce qui compte pour toi dans cette échéance, puis relie ta tension à cette importance : « je ressens de la tension parce que cela compte ». Relis cette phrase juste avant de commencer.",objectif:"Donner un sens à la tension.",niveau:"À tester"}];
    TM_EXO_DEF.perfectionnisme.sta=[
      {id:"pf_st1",titre:"Exigeant(e) sans être dur(e) avec moi",duree:"10 min",consigne:"Écris ton objectif exigeant, puis trois étapes que tu contrôles. Note ce que tu te dirais à un coéquipier qui viserait le même objectif et n'y arriverait pas du premier coup : c'est ce que tu te dis à toi.",objectif:"Garder des standards élevés en enlevant la dureté.",niveau:"À tester"},
      {id:"pf_st2",titre:"Le niveau suffisant",duree:"5 min",consigne:"Pour une tâche de la semaine, définis avant de commencer ce qui serait « excellent » et ce qui serait « suffisant ». Arrête-toi au suffisant quand la tâche n'est pas prioritaire.",objectif:"Réserver l'excellence à ce qui compte.",niveau:"À tester"}];
    TM_EXO_DEF.identite.val=[
      {id:"id_va1",titre:"Mes trois valeurs en action",duree:"15 min",consigne:"Choisis trois valeurs qui comptent pour toi. Pour chacune, écris un comportement concret qui la montre à l'entraînement ou en compétition, puis un moment récent où tu t'en es éloigné(e).",objectif:"Relier ses valeurs à ses actes.",niveau:"Plausible"}];
    TM_EXO_DEF.identite.inc=[
      {id:"id_in1",titre:"La phrase de ce que j'incarne",duree:"15 min",consigne:"Écris en une phrase le type d'athlète que tu veux être, au-delà des résultats (« un athlète qui… »). Choisis un geste de la semaine qui le montre, et vérifie le dimanche si tu l'as fait.",objectif:"Donner une direction qui ne dépend pas du score.",niveau:"À tester"}];
  })();
