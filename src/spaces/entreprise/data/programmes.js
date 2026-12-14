/* Contenus validés extraits sans modification de la version 2.63. */
export function createContent(){
    /* ---------- cas de sortie ---------- */
    var EXIT=[
      ['Menaces, violence ou risque physique','Arrête l\'exercice, mets fin à l\'atelier si besoin, protège le groupe. Préviens le responsable de l\'entreprise. En cas de danger immédiat : 15 ou 112.'],
      ['Détresse d\'une personne, idées de mort','Pause, échange à part et au calme, sans minimiser. Oriente vers le médecin ou le 3114 (prévention du suicide, 24 h / 24). Ne repars pas sans avoir vérifié qu\'elle n\'est pas seule.'],
      ['Harcèlement ou discrimination évoqués','Ne mène pas d\'enquête. Écoute, reformule les faits, explique les voies (RH, référent harcèlement, représentants du personnel, médecin du travail, avocat). Note « point de vigilance » au journal, sans noms.'],
      ['Épuisement sévère ou souffrance au travail','Propose un échange individuel après l\'atelier et l\'orientation vers le médecin du travail ou le médecin traitant. L\'atelier n\'est pas un lieu de soin.'],
      ['Conflit déjà judiciarisé ou litige formel','Ne prends pas parti et ne donne pas d\'avis juridique. Rappelle le cadre, oriente vers un avocat ou le RH.'],
      ['Une personne fait pression sur le groupe ou le formateur','Rappelle les règles posées au début, propose une pause, reprends en entretien individuel ensuite. Si cela persiste, arrête l\'atelier et reprends le cadre avec le commanditaire.']
    ];
    /* ---------- questionnaire de style ---------- */
    var STY=[
      {id:'ev',t:'Éviter',d:'Prendre du recul, laisser passer, temporiser. Utile pour souffler ou quand l\'enjeu est faible ; le risque est que le problème s\'accumule.'},
      {id:'im',t:'Imposer',d:'Défendre sa position, trancher. Utile en urgence ou sur un point non négociable ; le risque est de braquer et de perdre l\'adhésion.'},
      {id:'ce',t:'Céder',d:'Accepter pour préserver la relation. Utile pour un enjeu secondaire ; le risque est l\'accumulation de frustrations non dites.'},
      {id:'co',t:'Chercher ensemble',d:'Comprendre les besoins de chacun et construire une solution commune. Efficace sur les enjeux importants ; demande du temps et de la confiance.'}
    ];
    var QS=[
      ['ev','Quand une tension monte, je change de sujet ou je m\'éloigne.'],
      ['im','Dans un désaccord, je défends ma position jusqu\'à obtenir gain de cause.'],
      ['ce','Pour garder de bonnes relations, j\'accepte souvent ce que l\'autre demande.'],
      ['co','Je cherche une solution qui convienne aux deux parties.'],
      ['ev','Je préfère laisser passer un désaccord plutôt que d\'en parler.'],
      ['im','Je dis franchement ce que je pense, même si cela froisse.'],
      ['ce','Je mets mon point de vue de côté pour apaiser l\'ambiance.'],
      ['co','Je pose des questions pour comprendre ce qui compte pour l\'autre.'],
      ['ev','J\'attends que le problème se règle de lui-même.'],
      ['im','Quand le débat dure trop, je décide seul.'],
      ['ce','Il m\'arrive de dire oui alors que je pense non.'],
      ['co','Je propose d\'en parler calmement à un moment prévu pour cela.']
    ];
    var THEMES=['Communication','Charge de travail','Rôles et responsabilités flous','Relation avec la hiérarchie','Relations entre collègues','Relation avec le public','Organisation et circuits de décision','Reconnaissance'];

    /* ---------- parcours ---------- */
    var PARC=[{
      id:'manager',t:'Manager qui désamorce',pub:'Cadres et managers',
      desc:'Savoir lire un conflit, tenir sa posture, s\'affirmer et conduire un entretien factuel avec un plan d\'actions. 3 ateliers d\'environ 2 h, 2 entretiens de coaching de 1 h.',
      units:[
      {id:'a1',kind:'atelier',t:'Atelier 1 : comprendre le conflit et se connaître',dur:120,
       obj:'Distinguer problème et conflit, séparer faits et interprétation, repérer son style face au conflit et ses déclencheurs.',
       mat:['Paperboard ou tableau','Questionnaire « Style face au conflit » imprimé (un par participant)','Fiche « Faits, interprétation, ressenti » (un exemplaire par participant)','Feuilles et stylos','Minuteur visible','Liste de présence sans notes individuelles'],
       prep:['Relire la fiche « Cas de sortie »','Vérifier avec le commanditaire le nombre de participants et la salle','Préparer le message de cadre (casquette formateur, pas de secret professionnel en atelier)','Imprimer le questionnaire de style','Avoir sous la main les 6 phrases à classer (problème ou conflit)'],
       steps:[
        {t:'Accueil et cadre',min:10,k:'Dire',
         dire:'Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel. Vous restez libres de ce que vous partagez. Trois règles : ce qui se dit ici reste ici, on parle de situations sans citer de noms, on ne juge pas.',
         faire:['Présenter l\'objectif des trois ateliers et le déroulé de la journée','Annoncer que l\'entreprise recevra un bilan collectif anonymisé, jamais de propos individuels','Faire valider les règles à main levée'],
         tips:['Si quelqu\'un hésite à participer, rappeler le droit de ne pas partager']},
        {t:'Tour de table',min:10,k:'Faire',
         dire:'En une phrase : une situation de tension récente, sans nom, et ce que vous voudriez mieux gérer.',
         faire:['Chacun parle 30 secondes maximum','Noter au paperboard les mots clés (communication, délais, hiérarchie, collègues…)','Repérer les thèmes qui reviennent : ils servent de fil rouge'],
         tips:['Couper avec bienveillance si le récit s\'allonge','Ne pas commenter les situations à ce stade']},
        {t:'Problème ou conflit ?',min:15,k:'Dire',pj:['1. Le rapport est rendu avec trois jours de retard.','2. Il me méprise depuis des mois.','3. Le logiciel plante deux fois par jour.','4. Elle fait toujours les choses pour me nuire.','5. L\'accueil ferme à 17 h alors que les clients arrivent à 17 h 30.','6. On ne se parle plus depuis la réunion de mars.'],
         dire:'Un problème est un écart mesurable entre ce qui est et ce qu\'on souhaite : on le traite avec des faits et des solutions. Un conflit naît souvent de problèmes non résolus qui s\'accumulent ; il est chargé d\'émotions et touche la relation. On ne traite pas les deux de la même façon.',
         faire:['Écrire au paperboard deux colonnes : Problème (rationnel) / Conflit (émotionnel)','Lire les 6 phrases ci-dessous et demander au groupe de les classer','1. « Le rapport est rendu avec trois jours de retard. » 2. « Il me méprise depuis des mois. » 3. « Le logiciel plante deux fois par jour. » 4. « Elle fait toujours les choses pour me nuire. » 5. « L\'accueil ferme à 17 h alors que les clients arrivent à 17 h 30. » 6. « On ne se parle plus depuis la réunion de mars. »','Conclure : 1, 3 et 5 sont des problèmes ; 2, 4 et 6 sont des conflits (jugements, accumulation, relation)'],
         tips:['Laisser le groupe débattre une phrase ambiguë : le débat est l\'apprentissage']},
        {t:'Faits, interprétation, ressenti',min:25,k:'Jouer',pj:['Faits : ce qu\'une caméra aurait filmé','Interprétation : ce que je me raconte','Ressenti : ce que je ressens, dans mon corps et mes émotions'],
         dire:'Face à un comportement, notre cerveau interprète très vite. Séparons ce que la personne a fait ou dit, ce que nous nous racontons, et ce que nous ressentons.',
         faire:['Exemple collectif au paperboard (trois colonnes) : un collaborateur répond sèchement en réunion. Faits : ce qu\'il a dit et fait. Interprétation : « il me manque de respect ». Ressenti : agacement, gêne.','Rappeler la règle : un fait peut être filmé ; une interprétation ne le peut pas','En binôme : chacun remplit la fiche avec sa propre situation (10 min), puis son binôme l\'aide à retirer les interprétations des faits (10 min)'],
         tips:['Repérer les mots « toujours », « jamais », « il veut » : ce sont des interprétations','Ne pas corriger l\'émotion, seulement l\'interprétation']},
        {t:'Pause',min:15,k:'Pause',dire:'',faire:['Pause de 15 minutes','Observer l\'ambiance du groupe et la noter si besoin au journal'],tips:[]},
        {t:'Mon style face au conflit',min:25,k:'Faire',pj:['Éviter','Imposer','Céder','Chercher ensemble','Quel style choisis-je par habitude ? Lequel pourrais-je choisir ici ?'],
         dire:'Nous avons tous des réactions habituelles face à un désaccord. Aucune n\'est bonne ou mauvaise en soi : elles sont plus ou moins adaptées selon la situation. Ce questionnaire vous donne un repère, pas une étiquette.',
         faire:['Distribuer le questionnaire et laisser 5 minutes','Chacun additionne ses points par style (grille au dos de la fiche)','Présenter les quatre styles : éviter, imposer, céder, chercher ensemble','Question au groupe : dans quelles situations mon style dominant m\'a-t-il servi ? dans lesquelles m\'a-t-il coûté ?','En binôme, 5 minutes chacun : une situation récente où mon style a joué'],
         tips:['Insister : un score élevé n\'est pas un jugement','Le style « chercher ensemble » n\'est pas le « bon » : il faut du temps, il ne convient pas à l\'urgence']},
        {t:'Mes déclencheurs',min:15,k:'Faire',
         dire:'Un déclencheur, c\'est ce qui me fait monter plus vite que d\'habitude : une phrase, un ton, une situation. Le connaître, c\'est gagner quelques secondes pour choisir ma réaction.',
         faire:['Individuellement, noter : 3 situations ou phrases qui me font monter ; le signal dans mon corps ; ce qui m\'aide à retrouver le calme','Demander à deux ou trois volontaires de partager un signal corporel et une ressource','Rappeler quelques ressources simples : souffler lentement, boire de l\'eau, poser les pieds au sol, demander une pause de cinq minutes'],
         tips:['Ne pas creuser l\'origine émotionnelle : on reste sur les repères pratiques']},
        {t:'Clôture',min:10,k:'Dire',
         dire:'Pour finir : un apprentissage de la séance, et une action simple d\'ici la prochaine fois.',
         faire:['Chacun note un apprentissage et une action (exemple : faire un fait/interprétation sur une situation réelle)','Thermomètre : « de 0 à 10, comment repartez-vous ? » à main levée ou sur papier','Rappeler la date de l\'atelier suivant'],
         tips:['Noter le thermomètre moyen pour le bilan']}
       ]},
      {id:'a2',kind:'atelier',t:'Atelier 2 : lire la relation et s\'affirmer',dur:120,
       obj:'Reconnaître les états du moi et les transactions, repérer les rôles du triangle sauveur / victime / persécuteur, s\'affirmer sans agresser.',
       mat:['Paperboard','Fiche « États du moi » (un exemplaire par participant)','Fiche « Triangle des rôles »','Fiche « Méthode DESC »','Scénarios de jeu de rôle imprimés','Minuteur'],
       prep:['Relire le bilan de l\'atelier 1 et le journal','Prévoir le retour d\'expérience : qui a essayé la fiche faits / interprétation ?','Préparer les exemples de phrases par état du moi','Relire la fiche « Cas de sortie »'],
       steps:[
        {t:'Accueil et retour d\'expérience',min:10,k:'Faire',
         dire:'Qui a essayé de séparer faits et interprétation depuis la dernière fois ? Qu\'est-ce que ça a changé ?',
         faire:['Recueillir 3 ou 4 retours rapides','Rappeler les règles du cadre en une phrase'],tips:[]},
        {t:'Les trois états du moi',min:20,k:'Dire',
         dire:'En communication, nous parlons à partir de trois positions : Parent, qui juge ou protège ; Adulte, qui observe et décide avec les faits ; Enfant, qui ressent, s\'adapte ou se rebelle. Le plus utile en situation de conflit est la posture d\'adulte.',
         faire:['Dessiner trois cercles au paperboard : Parent (normatif ou nourricier), Adulte, Enfant (libre, adapté ou rebelle)','Donner une phrase par état et demander au groupe de la classer : « C\'est inadmissible. » (Parent normatif) ; « Laisse, je m\'en occupe. » (Parent nourricier) ; « Voici les chiffres du mois. » (Adulte) ; « De toute façon, ça ne sert à rien. » (Enfant rebelle ou soumis) ; « Super, on y va ! » (Enfant libre)','Chacun note l\'état dans lequel il se met le plus souvent au travail, et avec qui'],
         tips:['Présenter ces états comme des positions, pas des personnes','Ne pas faire de diagnostic']},
        {t:'Transactions complémentaires et croisées',min:20,k:'Jouer',
         dire:'Quand deux personnes répondent depuis des états qui se répondent, l\'échange est fluide. Quand les réponses se croisent, le ton monte.',
         faire:['Exemple : « Pouvez-vous me remettre le dossier avant jeudi ? » Réponse croisée : « Vous demandez toujours tout au dernier moment ! » Réponse adulte : « Je comprends que le délai vous contraigne ; je peux le faire pour vendredi midi, cela vous convient-il ? »','Par trois : l\'un lit une phrase d\'attaque, l\'autre répond depuis l\'adulte, le troisième observe','Phrases à jouer : « Vous ne m\'écoutez jamais. » ; « C\'est encore vous qui avez oublié. » ; « Ce n\'est pas mon rôle. » ; « Je n\'y arriverai pas. »'],
         tips:['Observateur : noter ce qui a désamorcé, pas ce qui a manqué']},
        {t:'Pause',min:15,k:'Pause',dire:'',faire:['Pause de 15 minutes'],tips:[]},
        {t:'Le triangle des rôles',min:20,k:'Dire',
         dire:'Dans une relation tendue, on tourne souvent entre trois rôles : persécuteur, qui juge et critique ; sauveur, qui aide sans qu\'on lui demande ; victime, qui subit et se plaint. Aucun de ces rôles ne permet une relation saine, et on passe facilement de l\'un à l\'autre.',
         faire:['Dessiner le triangle au paperboard','Chacun note son rôle le plus fréquent au travail, une situation où il l\'a joué, et ce qu\'il peut faire pour en sortir (une phrase)','Donner trois pistes de sortie : en sauveur, attendre une demande et aider l\'autre à trouver sa solution ; en victime, faire une demande claire ; en persécuteur, dire ce que je souhaite sans juger'],
         tips:['Rester sur les rôles joués, jamais sur l\'identité des personnes','Ne pas nommer les collègues présents']},
        {t:'S\'affirmer avec la méthode DESC',min:30,k:'Jouer',
         dire:'Pour dire un désaccord sans agresser ni se soumettre : Décrire le fait, Exprimer ce que je ressens ou ce que cela provoque, Spécifier ce que je demande, Conséquences positives si cela se passe ainsi.',
         faire:['Exemple : « Cette semaine, trois réunions ont commencé avec dix minutes de retard (D). Je suis gêné de ne pas pouvoir tenir mon planning (E). Je vous demande de démarrer à l\'heure prévue (S). Nous gagnerons une heure par semaine (C). »','Par trois (acteur, partenaire, observateur), 8 minutes par tour, chacun joue les trois rôles : scénario 1, annoncer à son supérieur qu\'on n\'accepte pas la fiche de poste proposée ; scénario 2, dire à un collègue qu\'on n\'est pas d\'accord avec sa façon de travailler sur un projet commun','Debrief : qu\'est-ce qui était le plus difficile ? qu\'est-ce qui a fonctionné ?'],
         tips:['Rappeler : dire non avec respect n\'est pas agresser','Observateur : vérifier voix, posture et clarté de la demande']},
        {t:'Clôture',min:10,k:'Dire',dire:'Un apprentissage, une action d\'ici le dernier atelier.',
         faire:['Chacun note une action : utiliser une fois la méthode DESC','Thermomètre 0 à 10','Annoncer que le dernier atelier portera sur l\'entretien de conflit et le plan d\'actions'],tips:[]}
       ]},
      {id:'a3',kind:'atelier',t:'Atelier 3 : conduire l\'entretien de conflit et décider',dur:120,
       obj:'Préparer et conduire un entretien factuel, évaluer les options face à un collaborateur difficile, bâtir un plan d\'actions mesurable.',
       mat:['Paperboard','Fiche « Préparer l\'entretien »','Grille d\'observation de l\'entretien','Cas « collaborateur en retard et critique » imprimé','Fiche « Plan d\'actions »','Minuteur'],
       prep:['Relire les bilans des ateliers 1 et 2','Lire la fiche « Cas de sortie » et le bilan des entretiens','Prévoir le bilan du parcours (thermomètre, engagements)','Contacter le commanditaire pour le point à 3 mois'],
       steps:[
        {t:'Accueil et retour d\'expérience',min:10,k:'Faire',
         dire:'Qui a utilisé la méthode DESC ? Avec quel résultat ?',
         faire:['Retours courts','Rappeler le cadre et le plan de la séance'],tips:[]},
        {t:'Préparer l\'entretien',min:20,k:'Faire',
         dire:'Un entretien de conflit se joue en grande partie avant : je prépare mes faits, mon ressenti, mon objectif et ce que je demande.',
         faire:['Présenter la fiche : faits observables et datés ; effet sur le travail ; mon ressenti ; mon objectif ; ma demande ; ce que je propose en échange ; plan B','Chacun remplit la fiche sur une situation réelle (12 minutes)','Binôme : le partenaire vérifie qu\'il ne reste que des faits dans la partie « faits » (8 minutes)'],
         tips:['Rappeler que le but est un accord, pas d\'avoir raison']},
        {t:'Conduire l\'entretien factuel',min:30,k:'Jouer',
         dire:'Cinq temps : établir la relation (lieu calme, temps prévu, annonce que c\'est mon problème à résoudre avec l\'autre) ; cadrer l\'objectif ; exposer les faits ; écouter l\'autre et reformuler ; chercher ensemble les solutions et convenir d\'un plan.',
         faire:['Démonstration de 5 minutes avec un volontaire','Par trois : manager, collaborateur, observateur ; 8 minutes de jeu et 2 minutes de retour par tour, trois tours','Observateur : noter les temps respectés, les reformulations, les jugements entendus'],
         tips:['Si le jeu dérape émotionnellement, arrêter, respirer et reprendre','Souligner les reformulations réussies']},
        {t:'Pause',min:15,k:'Pause',dire:'',faire:['Pause de 15 minutes'],tips:[]},
        {t:'Cas : un collaborateur difficile',min:25,k:'Jouer',
         dire:'Voici un cas. Un collaborateur arrive en retard à la réunion d\'équipe, reste debout, dit qu\'il n\'en voit pas l\'intérêt, coupe la parole et distrait ses voisins. Que fait le manager ?',
         faire:['Lire le cas, puis par groupes de trois noter : les faits, les interprétations possibles, ce que le manager ressent','Chaque groupe étudie les trois options : exclure le collaborateur des réunions, le confronter à la réunion suivante devant l\'équipe, le recevoir en entretien individuel','Pour chaque option : avantages, risques, conséquences pour l\'équipe','Mise en commun : quelle option et pourquoi ? Quelle formulation d\'ouverture pour l\'entretien ?'],
         tips:['Conclure sans imposer : l\'entretien individuel est souvent le plus sûr, mais le groupe doit le justifier','Rappeler que l\'écart de comportement peut cacher un besoin de reconnaissance, une surcharge ou un désaccord de fond']},
        {t:'Plan d\'actions et suivi',min:15,k:'Faire',
         dire:'Un accord qui n\'est pas écrit se perd. Un bon plan est précis, mesurable, daté, et revu ensemble.',
         faire:['Chaque participant écrit un plan d\'actions sur une situation réelle : objectif, étapes, délais, indicateur, date de revue','Binôme : vérifier que chaque action est observable et datée'],
         tips:['Refuser les actions floues (« mieux communiquer »)']},
        {t:'Bilan du parcours et clôture',min:10,k:'Dire',
         dire:'Pour finir : ce que je retiens, ce que j\'applique dès la semaine prochaine, et ce qui me manque encore.',
         faire:['Tour de table : un engagement chacun','Thermomètre 0 à 10','Annoncer l\'entretien de coaching individuel et le bilan à 3 mois','Rappeler que la restitution à l\'entreprise sera collective et anonymisée'],tips:[]}
       ]},
      {id:'e1',kind:'entretien',per:1,t:'Entretien de coaching 1 : mes déclencheurs et mon style',dur:60,
       obj:'Relier le style dominant et les déclencheurs repérés à des situations de management précises, et choisir une action.',
       mat:['Fiche remplie en atelier (si la personne la rapporte)','Feuille blanche'],
       prep:['Annoncer au manager que c\'est un coaching, pas une séance de psychologue','Aucun compte rendu individuel à l\'entreprise : un compte rendu collectif seulement'],
       steps:[
        {t:'Accueil et cadre',min:5,k:'Dire',dire:'Cet entretien est un coaching. Ce que vous dites ne sera pas rapporté à l\'entreprise. Je ne note que ce que vous souhaitez travailler.',faire:['Vérifier l\'objectif de la personne'],tips:[]},
        {t:'Une situation vécue',min:15,k:'Faire',dire:'Racontez-moi une situation récente où vous avez réagi comme vous ne le souhaitiez pas.',faire:['Faits observables, puis ce que la personne s\'est dit, puis ce qu\'elle a ressenti','Reformuler sans interpréter'],tips:[]},
        {t:'Lecture avec les grilles',min:15,k:'Faire',dire:'Regardons ce qui s\'est passé avec votre style et vos déclencheurs.',faire:['Style dominant et ce qui l\'a activé','État du moi et rôle de la scène','Ce qui a aidé, même un peu'],tips:[]},
        {t:'Options et plan',min:15,k:'Faire',dire:'Qu\'est-ce que vous pourriez faire différemment la prochaine fois ?',faire:['Trois options, avantages et risques','Choisir une action précise et datée'],tips:[]},
        {t:'Clôture',min:10,k:'Dire',dire:'Qu\'emportez-vous ? Qu\'allez-vous mettre en place ?',faire:['Reformulation de l\'engagement par la personne','Fixer la date du prochain point'],tips:['Ne pas dépasser le cadre coaching : si la personne évoque une souffrance importante, orienter']}
       ]},
      {id:'e2',kind:'entretien',per:1,t:'Entretien de coaching 2 : mon entretien de conflit réel',dur:60,
       obj:'Préparer précisément un entretien de conflit que le manager doit mener, et s\'entraîner à l\'ouvrir.',
       mat:['Fiche « Préparer l\'entretien » remplie','Feuille blanche'],
       prep:['Rappeler le cadre coaching','Relire les repères de la fiche d\'entretien factuel'],
       steps:[
        {t:'Accueil et cadre',min:5,k:'Dire',dire:'Nous préparons un entretien réel. Ce qui est dit reste entre nous.',faire:['Identifier l\'entretien à préparer et son échéance'],tips:[]},
        {t:'Les faits et l\'objectif',min:15,k:'Faire',dire:'Qu\'est-ce qui s\'est passé, de façon observable ? Que voulez-vous obtenir ?',faire:['Séparer faits, interprétations, ressenti','Formuler un objectif en une phrase'],tips:[]},
        {t:'Ouverture et réponses difficiles',min:20,k:'Jouer',dire:'Essayons l\'ouverture de l\'entretien, puis les trois réponses les plus difficiles que vous redoutez.',faire:['Jouer l\'ouverture','Jouer trois réactions : déni, colère, silence','Chercher des reformulations adultes'],tips:[]},
        {t:'Plan et suivi',min:10,k:'Faire',dire:'Que décidez-vous de proposer, et quand ferez-vous le point ?',faire:['Plan d\'actions avec dates','Date de revue'],tips:[]},
        {t:'Clôture',min:10,k:'Dire',dire:'Quelle est votre première phrase demain ?',faire:['La personne la formule à voix haute','Préciser que le retour d\'expérience sera repris au point suivant'],tips:[]}
       ]}
      ]
    }];


    /* ---------- parcours 2 et 3 (textes À tester, à relire) ---------- */
    function S(t,min,k,dire,faire,tips){return {t:t,min:min,k:k,dire:dire,faire:faire,tips:tips||[]}}
    function PA(){return S('Pause',15,'Pause','',['Pause de 15 minutes'],[])}
    var CAD='Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel. Vous restez libres de ce que vous partagez. On parle de situations sans citer de noms, et l\'entreprise ne recevra qu\'un bilan collectif anonymisé.';
    PARC.push({
      id:'accueil',t:'Accueil du public : rester calme face à l\'agressivité',pub:'Employés en contact avec le public',
      desc:'Comprendre l\'escalade, garder son calme, désamorcer, poser une limite et se protéger après un incident. 3 ateliers d\'environ 2 h, 1 entretien de coaching d\'1 h.',
      units:[
       {id:'p1',kind:'atelier',t:'Atelier 1 : comprendre l\'agressivité et mes réactions',dur:120,
        obj:'Comprendre ce qui fait monter la tension chez la personne accueillie et chez soi, et repérer ses propres signaux.',
        mat:['Paperboard','Feuilles et stylos','Minuteur visible','Liste de présence sans notes individuelles'],
        prep:['Relire la fiche « Cas de sortie »','Préparer 3 situations réalistes du métier du groupe (sans nom)','Préparer le message de cadre'],
        steps:[
         S('Accueil et cadre',10,'Dire',CAD,['Présenter l\'objectif et le déroulé','Faire valider les règles à main levée'],['Rappeler le droit de ne pas partager']),
         S('Situations vécues',15,'Faire','Une situation récente où une personne s\'est montrée agressive ou très tendue : en une phrase, sans nom, et ce que vous avez ressenti.',['Chacun 30 secondes','Noter au paperboard les déclencheurs fréquents (attente, refus, incompréhension, injustice perçue)'],['Ne pas commenter les récits']),
         S('Pourquoi la tension monte',25,'Dire','Derrière une colère, il y a souvent un besoin non satisfait : être écouté, être traité avec respect, obtenir une réponse, ne pas perdre la face. L\'escalade vient souvent de l\'échange qui suit, pas seulement de la demande.',['Dessiner au paperboard l\'escalade : demande, frustration, ton, réponse défensive, montée','Faire retrouver à partir d\'une situation citée le besoin derrière la colère','Distinguer l\'agressivité (verbale, gestuelle) du danger (menace, violence) : renvoyer au panneau Cas de sortie'],['Comprendre ne veut pas dire excuser : la limite reste posée']),
         PA(),
         S('Mes signaux et mes déclencheurs',25,'Faire','Votre corps vous prévient avant votre tête : chaleur, mâchoire serrée, voix qui monte, envie de répondre sèchement.',['Chacun écrit ses 3 signaux d\'alerte physiques','Chacun écrit ses 2 phrases ou attitudes qui le font réagir le plus','Mise en commun volontaire, sans jugement'],['Ne pas pousser une personne qui ne souhaite pas partager']),
         S('Reprendre la main : respiration et ancrage',15,'Jouer','Trois outils de moins d\'une minute pour redescendre sans que l\'autre le voie.',['Expiration longue : inspirer 4 temps, expirer 6, trois fois','Ancrage : poser les pieds, sentir l\'appui, relâcher les épaules','Phrase à soi : « Ce n\'est pas contre moi, c\'est la situation »','Chacun choisit celui qui lui convient et le teste en binôme'],['Aucune promesse sur l\'effet : c\'est un outil à essayer']),
         S('Clôture',10,'Dire','Qu\'emportez-vous de cet atelier ? Quel signal d\'alerte allez-vous surveiller cette semaine ?',['Un engagement chacun','Thermomètre 0 à 10 de confiance face à une situation tendue'],[])]},
       {id:'p2',kind:'atelier',t:'Atelier 2 : désamorcer et poser une limite',dur:120,
        obj:'S\'entraîner à écouter, reformuler, dire non avec respect et poser une limite claire.',
        mat:['Paperboard','Cartes de mises en situation (3 à 6)','Minuteur visible'],
        prep:['Reprendre le thermomètre de l\'atelier 1','Préparer les cartes de situations propres au métier du groupe'],
        steps:[
         S('Accueil et retour',10,'Dire','Retour sur la semaine : qui a repéré un signal d\'alerte ? Qu\'avez-vous essayé ?',['Retours volontaires, 1 minute chacun','Rappeler le cadre'],[]),
         S('Écouter et reformuler',25,'Jouer','Une personne tendue se calme souvent quand elle se sent entendue. On reformule ce qu\'elle dit, sans donner raison ni tort.',['Démonstration : « Si je comprends bien, vous attendez depuis une heure et personne ne vous a informé. »','Trios : un usager, un agent, un observateur ; 3 minutes puis on tourne','L\'observateur note les reformulations et les phrases qui ont fait monter'],['Éviter « calmez-vous » et « ce n\'est pas ma faute »']),
         S('Dire non avec respect',25,'Faire','Dire non à la demande sans dire non à la personne : reconnaître, dire le cadre, proposer ce qui est possible.',['Structure : je comprends votre situation, voici ce que je ne peux pas faire et pourquoi, voici ce que je peux faire','Chacun écrit sa phrase pour un refus fréquent dans son métier','Entraînement en binôme'],['Rester sur des faits et des règles, pas sur la personne']),
         PA(),
         S('Poser une limite',25,'Jouer','Quand le ton devient inacceptable, on pose une limite claire avant de couper : décrire, dire l\'effet, indiquer ce qui va se passer.',['Trame : « Je vous entends. Vous élevez la voix et je ne peux pas vous aider ainsi. Je continue dès que nous parlons calmement, sinon je fais appel à mon responsable. »','Jeux de rôle en trios sur 3 situations','Rappeler quand ne plus discuter : menaces, insultes répétées, gestes agressifs'],['La limite se dit calmement, une fois, puis on agit']),
         S('Quand passer le relais',20,'Faire','Vous n\'avez pas à tout gérer seul : savoir quand appeler un collègue ou un responsable fait partie du métier.',['Écrire avec le groupe les critères pour passer le relais','Repérer qui appeler et comment, dans l\'entreprise','Rappeler la procédure d\'alerte existante (à vérifier avec l\'entreprise)'],['Ne pas inventer de procédure : s\'appuyer sur celle de l\'entreprise']),
         S('Clôture',10,'Dire','Quelle phrase allez-vous utiliser dès demain ?',['Un engagement chacun','Thermomètre 0 à 10'],[])]},
       {id:'p3',kind:'atelier',t:'Atelier 3 : situations difficiles et se protéger après',dur:120,
        obj:'S\'entraîner sur les cas les plus durs, savoir quoi faire après un incident et prendre soin de soi.',
        mat:['Cartes de situations difficiles','Paperboard','Fiche « Après un incident »'],
        prep:['Relire la fiche « Cas de sortie »','Vérifier avec l\'entreprise la procédure en cas d\'agression et le contact santé au travail'],
        steps:[
         S('Accueil et retour',10,'Dire','Retour sur les phrases essayées depuis l\'atelier 2.',['Retours volontaires','Rappeler le cadre'],[]),
         S('Cas difficiles',40,'Jouer','Nous allons travailler les situations qui vous inquiètent le plus.',['Trois cas choisis par le groupe (insultes, menace verbale, personne en détresse, refus de partir)','Jeu de rôle puis débrief : ce qui a aidé, ce qui a fait monter','Pour la menace et la violence : rappeler 15 / 112, protéger les personnes, ne pas jouer le héros'],['Arrêter un jeu de rôle si une personne est mal à l\'aise']),
         PA(),
         S('Après un incident',25,'Dire','Après un incident, le corps et la tête mettent du temps à redescendre. Il est normal de se sentir secoué.',['Faire lister ce qui aide : en parler, une pause, marcher, prévenir un responsable','Rappeler de signaler l\'incident selon la procédure de l\'entreprise','Indiquer les relais : médecin du travail, RH, numéro d\'écoute de l\'entreprise s\'il existe, médecin traitant','Si une souffrance persistante apparaît, orienter vers un professionnel'],['Ne pas faire de séance de psychologue en groupe']),
         S('Mon plan de protection',20,'Faire','Chacun construit son mini plan : mes signaux, mon outil de calme, ma phrase de limite, la personne que j\'appelle.',['Fiche à remplir individuellement','Partage volontaire'],[]),
         S('Bilan et clôture',15,'Dire','Où en êtes-vous par rapport au début ?',['Thermomètre 0 à 10 final','Un engagement chacun','Annoncer l\'entretien de coaching individuel et le bilan à 3 mois','Rappeler que la restitution sera collective et anonymisée'],[])]},
       {id:'pe',kind:'entretien',per:1,t:'Entretien de coaching : après un incident',dur:60,
        obj:'Aider un agent à relire une situation difficile, retrouver ses ressources et choisir une action.',
        mat:['Feuille blanche'],prep:['Annoncer que c\'est un coaching','Relire la fiche « Cas de sortie »'],
        steps:[
         S('Accueil et cadre',5,'Dire','Cet entretien est un coaching. Ce que vous dites ne sera pas rapporté à l\'entreprise.',['Vérifier l\'objectif de la personne'],[]),
         S('La situation',15,'Faire','Racontez-moi ce qui s\'est passé, de façon observable.',['Faits, puis ressenti, sans interpréter'],['Si menace, violence ou détresse : voir Cas de sortie']),
         S('Ressources',15,'Faire','Qu\'est-ce qui vous a aidé, même un peu ?',['Repérer ce qui a fonctionné','Relier au plan de protection'],[]),
         S('Options et plan',15,'Faire','Que souhaitez-vous mettre en place ?',['Une action précise et datée'],[]),
         S('Clôture',10,'Dire','Qu\'emportez-vous ?',['La personne reformule','Rappeler les relais en cas de gêne persistante'],['Orienter si souffrance importante'])]}
      ]});
    PARC.push({
      id:'interne',t:'Conflit interne dans une équipe',pub:'Équipe ou binôme en tension',
      desc:'Entretiens séparés, atelier d\'équipe, dialogue facilité entre les personnes et accords de suivi. 2 entretiens préalables, 2 ateliers, 1 séance de suivi.',
      units:[
       {id:'i0',kind:'entretien',per:1,t:'Entretien préalable avec chaque personne',dur:45,
        obj:'Écouter chaque personne séparément, vérifier son accord pour la suite, sans promettre la confidentialité vis-à-vis du groupe.',
        mat:['Feuille blanche'],
        prep:['Vérifier avec le commanditaire que la participation est volontaire','Annoncer à chaque personne qu\'elle sera reçue de la même façon','Relire la fiche « Cas de sortie »','À répéter pour chaque personne : le déroulé se refait pour chacune'],
        steps:[
         S('Cadre',5,'Dire','Je vous reçois comme coach, pas comme psychologue : ce que vous me dites n\'est pas couvert par le secret professionnel. Je ne rapporterai rien sans votre accord, et je ne serai ni juge ni arbitre.',['Préciser que la démarche est volontaire','Préciser qui est informé de quoi'],['Aucun compte rendu individuel au commanditaire']),
         S('Les faits',15,'Faire','Qu\'est-ce qui s\'est passé, de façon observable ? Depuis quand ?',['Séparer faits, interprétation, ressenti','Ne pas chercher de coupable'],['Noter peu : seulement ce que la personne accepte']),
         S('Les besoins',10,'Faire','Qu\'est-ce qui vous manque ou vous pèse dans cette situation ? Qu\'aimeriez-vous qui change ?',['Repérer les besoins derrière les reproches'],[]),
         S('Accord et limites',10,'Faire','Seriez-vous d\'accord pour en parler avec l\'autre personne dans un cadre posé ?',['Recueillir l\'accord ou le refus, sans insister','Si harcèlement, menace ou détresse : ne pas poursuivre en atelier, voir Cas de sortie'],['Un refus est respecté : proposer un entretien individuel seulement']),
         S('Clôture',5,'Dire','Que retenez-vous de cet entretien ?',['Prochaine étape et date'],[])]},
       {id:'i1',kind:'atelier',t:'Atelier d\'équipe : cadre, faits et besoins',dur:120,
        obj:'Poser un cadre sûr, séparer faits et interprétations et faire exprimer les besoins de chacun.',
        mat:['Paperboard','Fiche « Faits, interprétation, ressenti »','Minuteur visible'],
        prep:['Vérifier que tous les entretiens préalables sont faits et que chacun a donné son accord','Prévoir une salle neutre','Préparer la charte de communication'],
        steps:[
         S('Accueil et cadre',15,'Dire',CAD+' Chacun parle pour soi, sans interrompre, sans accuser.',['Faire valider la charte : parler en « je », pas d\'interruption, pas de jugement sur la personne','Rappeler le droit de suspendre à tout moment'],['Si le climat est explosif, suspendre']),
         S('Ce que chacun a vécu',30,'Faire','Chacun dispose de 5 minutes pour dire ce qu\'il a vécu, en faits puis en ressenti. Les autres écoutent et reformulent.',['Une personne parle, l\'autre reformule avant de répondre','Chronométrer','Écrire au paperboard les faits sur lesquels tout le monde est d\'accord'],['Arrêter les attaques personnelles : recadrer vers les faits']),
         PA(),
         S('Besoins et intérêts',30,'Faire','Derrière chaque position, il y a un besoin. Quels sont les vôtres dans cette situation ?',['Chacun écrit 2 ou 3 besoins (clarté, reconnaissance, respect, autonomie, équité)','Repérer au paperboard les besoins communs','Ne pas chercher de solution à ce stade'],[]),
         S('Premières pistes',25,'Faire','Qu\'est-ce qui pourrait être testé dès la semaine prochaine ?',['Chacun propose une action qui dépend de lui','Retenir 2 ou 3 pistes réalistes'],['Éviter les accords vagues : préciser qui, quoi, quand']),
         S('Clôture',10,'Dire','Comment vous sentez-vous après cette séance ?',['Thermomètre 0 à 10','Date de l\'atelier suivant'],[])]},
       {id:'i2',kind:'atelier',t:'Atelier d\'équipe : accords et règles de fonctionnement',dur:120,
        obj:'Transformer les pistes en accords précis, datés et vérifiables, et prévoir le suivi.',
        mat:['Paperboard','Fiche d\'accords (qui, quoi, quand, comment on vérifie)'],
        prep:['Relire les pistes de l\'atelier précédent','Vérifier avec le commanditaire ce qui est réalisable dans l\'organisation'],
        steps:[
         S('Accueil et retour',15,'Dire','Qu\'est-ce qui a changé depuis la dernière fois, même un peu ?',['Retour de chacun','Rappeler la charte'],[]),
         S('Revoir les pistes',25,'Faire','Parmi les pistes retenues, lesquelles ont été essayées ? Qu\'est-ce que cela a donné ?',['Faire le point sur chaque piste','Garder, ajuster ou abandonner'],[]),
         PA(),
         S('Rédiger les accords',40,'Faire','Chaque accord précise qui fait quoi, pour quand, et comment on saura que c\'est fait.',['Remplir la fiche d\'accords avec le groupe','Vérifier que chacun est d\'accord, par oral','Séparer ce qui relève de l\'équipe et ce qui relève de la hiérarchie'],['Si un point dépasse le groupe, le transmettre au commanditaire sans identifier personne sans accord']),
         S('Plan de suivi',20,'Faire','Comment saurons-nous dans un mois si cela fonctionne ?',['Choisir 2 indicateurs simples (réunions sans tension, délais tenus, retours de chacun)','Fixer la date du point de suivi'],[]),
         S('Clôture',15,'Dire','Qu\'emportez-vous ?',['Thermomètre 0 à 10','Rappeler que la restitution sera collective et anonymisée'],[])]},
       {id:'i3',kind:'entretien',t:'Point de suivi avec l\'équipe',dur:60,
        obj:'Vérifier les accords un mois après et ajuster.',
        mat:['Fiche d\'accords'],prep:['Relire la fiche d\'accords','Rappeler le cadre'],
        steps:[
         S('Accueil',10,'Dire','Retour sur le mois : ce qui a tenu, ce qui a changé.',['Retours de chacun'],[]),
         S('Accords tenus',20,'Faire','Reprenons les accords un par un : tenus, partiellement tenus, non tenus.',['Faire le point sur chaque accord','Repérer sans accuser'],[]),
         S('Ajustements',20,'Faire','Que garde-t-on, que change-t-on ?',['Nouveaux accords si besoin','Dire si une aide complémentaire est nécessaire'],['Si le conflit persiste ou s\'aggrave : proposer une orientation (RH, médiation externe)']),
         S('Clôture',10,'Dire','Thermomètre 0 à 10 et dernière phrase de chacun.',['Remercier','Rappeler la restitution collective anonymisée'],[])]}
      ]});
    (function(){
      var CADM='Ces deux journées vous apprennent à vous protéger, repérer, parler et organiser. Ce qui est dit reste ici. Citez des situations sans nom. Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel.';
      var PREPM=['Salle réservée, plénière, tables mobiles, 2 paperchart','Livrets, cartes de situation et fiches de suivi imprimés (1 par participant + 2)','Enceinte, minuteur et visio testés','Numéro direct du référent client en poche','Script de la journée relu','Questionnaires en ligne actifs','Relire le protocole d\'alerte (fiche « Cas de sortie »)','Un manager n\'assiste pas aux temps de sa propre équipe'];
      PARC.push({
        id:'sm-manager',t:'Managers : tenir son équipe sans s\'épuiser',pub:'Groupe de 8 à 12 cadres et managers',
        desc:'Parcours collectif de 9 semaines : 2 journées de 7 h 30 en présentiel, 2 suivis en visio de 1 h 30, restitution anonymisée à la direction. Se protéger, repérer les signaux, parler, organiser la charge de l\'équipe. En dessous de 6 personnes, pas de restitution de données.',
        units:[
         {id:'sm-m0',kind:'entretien',t:'Échange de cadrage avec la direction ou les RH',dur:30,
          obj:'Comprendre la demande, fixer l\'effectif et le calendrier, et vérifier les conditions avant de signer.',
          mat:['Les cinq questions au référent client','Calendrier des 9 semaines','Modèle de devis et de convention'],
          prep:['Un « non » aux questions 2 ou 3 impose d\'y réfléchir avant de signer','Devis et convention signés, volontariat des participants confirmé','Envoyer le mail de convocation et le lien des mesures de départ'],
          steps:[
           S('Demande et calendrier',10,'Faire','Quelle est la demande ? Quel effectif, quel calendrier, quel référent interne ?',['Journée 1 semaine 1, suivi 1 semaine 3, journée 2 semaine 5, suivi 2 semaine 9'],[]),
           S('Les cinq questions',15,'Faire','Qui est le référent à prévenir en cas de danger, et son numéro direct ? La participation est-elle volontaire et sans trace dans le dossier ? Une réorganisation, un plan social ou un conflit ouvert est-il en cours ? Qui reçoit les managers lorsqu\'ils orientent un collaborateur ? La salle est-elle fermée, plénière, avec tables mobiles ?',['Noter les contacts pour la carte d\'alerte'],['Le parcours ne répare pas une crise sociale']),
           S('Clôture',5,'Dire','Vous recevrez le devis, la convention et la convocation. Rien de nominatif ne sera transmis à l\'entreprise : seulement des moyennes de groupe, à partir de 6 personnes.',['Rappeler le cadre'],[])]},
         {id:'sm-j1',kind:'atelier',t:'Journée 1 : se tenir soi-même et repérer',dur:450,
          obj:'Le manager mesure sa propre charge, sait redescendre et reconnaît trois niveaux de signaux.',
          mat:['Livrets','Cartes thermomètre','12 cartes de situation','Paperchart du feu tricolore','Fiche carte d\'alerte','Post-its','Minuteur','Enceinte'],
          prep:PREPM,
          steps:[
           S('Accueil',20,'Dire',CADM,['Tour de table : prénom, fonction, un mot','Rappeler la confidentialité'],['Un seul exemple, sans nom']),
           S('M1 : thermomètre',30,'Faire','Remplissez votre carte sans nom : énergie, tension, sommeil, envie d\'aller au travail, de 0 à 10.',['Reporter les moyennes au paperchart','Ne rien lire de nominatif'],['Moyennes seulement']),
           S('Apport 1',30,'Dire','Le stress est une réponse normale à une exigence : le cœur accélère, l\'attention se resserre. Sur quelques heures, c\'est utile. Le problème commence quand la pression dure sans récupération. Un manager porte sa charge et celle de son équipe : ce parcours ne supprime pas la pression, il apprend à redescendre. Quand avez-vous senti ce passage ?',['Lire l\'apport (3 minutes)','Recueillir 3 réponses'],[]),
           PA(),
           S('M2 : cartographie de ma charge',55,'Faire','Listez 12 sujets : votre travail, votre équipe, vos décisions. Classez-les en 4 colonnes : je garde, je délègue, je négocie, j\'arrête. Choisissez une chose à sortir.',['Classer chaque post-it en moins de 10 secondes','Entourer ceux qui débordent sur le soir ou le week-end'],[]),
           S('M3 : respiration de transition et ancrage',30,'Faire','Asseyez-vous, pieds au sol. Inspirez par le nez 4 secondes, expirez 6 secondes. Puis nous ferons un ancrage 5-4-3-2-1.',['Guider la respiration 5 minutes, puis l\'ancrage de 10 minutes (scripts)','Duo de débrief'],['Vertige ou malaise : arrêt immédiat']),
           S('Retour de pause déjeuner',10,'Dire','Chiffre d\'énergie de 0 à 10, sans commentaire.',['Noter la moyenne'],[]),
           S('Apport 2 et M4 : feu tricolore',40,'Dire','Vous n\'êtes pas thérapeute. Vous repérez, vous écoutez, vous orientez, vous alertez. La prévention des risques pour la santé est une obligation de l\'employeur ; votre rôle est de la rendre possible en faisant remonter. Vert : changement discret. Orange : changement durable. Rouge : danger.',['Reproduire le schéma au paperchart','Chacun écrit un exemple par couleur, sans nom'],['Le manager ne diagnostique pas']),
           S('Cas pratiques en trinômes',60,'Faire','Quatre cartes de situation chacun : classez en vert, orange ou rouge, et décidez de la première phrase à dire.',['Utiliser les 6 cartes de situation','Débrief en plénière'],['Aucun nom de collaborateur']),
           PA(),
           S('M5 : carte d\'alerte',60,'Faire','Remplissez votre carte avec les contacts du client : qui appeler selon la couleur (RH, médecin du travail, ligne d\'écoute, 3114, 15).',['Utiliser les contacts recueillis au cadrage'],['La procédure interne de l\'entreprise prime si elle existe']),
           S('Plan 4 semaines',45,'Faire','Choisissez 3 gestes à tenir : respiration, thermomètre du dimanche, une conversation de 10 minutes. Écrivez-les sur la carte et lisez-les en trinôme.',['Former les trinômes de codéveloppement'],[]),
           S('Clôture',40,'Dire','Une phrase par personne : « Ce que je garde ». 3 respirations. Prendre soin de l\'équipe commence par prendre soin de soi.',['Une phrase par personne','3 respirations lentes'],['Ne jamais supprimer l\'engagement ni la clôture'])]},
         {id:'sm-s1',kind:'atelier',t:'Suivi 1 en visio (semaine 3)',dur:90,
          obj:'Tenir les gestes et traiter un cas réel en codéveloppement.',
          mat:['Visio avec salles séparées','Fiche M10 (codéveloppement en 5 temps)'],
          prep:['Visio testée','Fiches du temps manqué à envoyer aux absents, sans enregistrement','Poursuivre si au moins 6 présents'],
          steps:[
           S('Accueil',10,'Dire','Chiffre de tension, de 0 à 10, dans le tchat.',['Noter la moyenne'],[]),
           S('Retour de pratique',20,'Faire','En trinômes en salles séparées : quel geste ai-je tenu ? Lequel a lâché ?',['Salles séparées en visio'],[]),
           S('M10 : codéveloppement',40,'Faire','En sous-groupes de 4, un cas apporté par sous-groupe, en 5 temps : exposé 5 minutes, clarification 5, attente 2, idées 10, action et conclusion 3.',['Cas anonymes, sans nom de collaborateur'],['Les autres questionnent avant de conseiller']),
           S('Engagement',12,'Faire','Chacun fixe 1 action pour la journée 2.',['Noter l\'action'],[]),
           S('Clôture',8,'Dire','3 respirations. Un geste tenu vaut mieux que cinq bons principes.',['3 respirations lentes'],[])]},
         {id:'sm-j2',kind:'atelier',t:'Journée 2 : parler et organiser',dur:450,
          obj:'Mener une conversation difficile, orienter sans diagnostiquer, auditer la charge de l\'équipe.',
          mat:['Livrets','Cartes de situation','Paperchart des 4 temps','Fiches M6 à M11','Post-its'],
          prep:PREPM,
          steps:[
           S('Accueil',20,'Dire','Chiffre d\'énergie de 0 à 10. Rappel des règles : ce qui est dit reste ici, des situations sans nom.',['Noter la moyenne'],[]),
           S('Retour des 4 semaines',45,'Faire','Quels gestes avez-vous tenus ? Quels obstacles avez-vous rencontrés ?',['Trinômes puis groupe','Noter les obstacles au paperchart'],['Valoriser les essais']),
           PA(),
           S('M6 : conversation difficile en 4 temps',60,'Faire','Je vous montre une conversation en quatre temps : le fait, l\'effet, le besoin, la demande. Puis vous écrivez la vôtre.',['Démonstration par le coach (script)','Écriture individuelle : fait, effet, besoin, demande','Faire remarquer : aucune interprétation, aucun diagnostic, une date de point, une orientation'],['Fait observable, pas une interprétation']),
           S('M7 : écoute sans réparer',40,'Faire','Par deux, 5 minutes : l\'un parle, l\'autre reformule en une phrase, sans conseil. Puis vous échangez.',['Duos chronométrés','Débrief court'],['Pas de solution tant que l\'autre ne la demande pas']),
           S('Retour de pause déjeuner',10,'Dire','Chiffre de tension, sans commentaire.',['Noter la moyenne'],[]),
           S('M6 : jeux de rôle',50,'Jouer','En trinômes, 3 tours de 12 minutes avec les cartes de situation : manager, collaborateur, observateur.',['Chaque personne joue chaque rôle','L\'observateur note ce qui a aidé'],['Arrêter un jeu si l\'émotion est trop forte']),
           S('M8 : audit de charge d\'équipe',50,'Faire','Remplissez le tableau pour votre équipe : qui porte quoi, quelles heures, quelles interruptions. Choisissez 1 chose à changer.',['Initiales seulement','Choisir 1 point à changer et 1 point à remonter à la direction'],['Regarder la charge, pas les gens']),
           PA(),
           S('M9 : rituel d\'équipe de 10 minutes',45,'Faire','Construisez votre trame en 3 questions : ce qui a bien tourné, ce qui pèse, ce dont j\'ai besoin. Jouez-la en duo.',['Une phrase par personne, sans réponse des autres'],[]),
           S('Codéveloppement : démonstration',30,'Faire','Je démontre M10 sur un cas volontaire. Voici les règles du trinôme pour les semaines suivantes.',['Démontrer les 5 temps','Fixer les règles du trinôme'],[]),
           S('M11 : plan 90 jours',40,'Faire','Choisissez 3 engagements, un déclencheur et un trinôme. Écrivez-les sur la carte.',['Engagements possibles : respiration, thermomètre du dimanche, conversation de 10 minutes, rituel d\'équipe, audit de charge'],['Trois engagements valent mieux que dix']),
           S('Clôture',30,'Dire','« Ce que je fais lundi » : une phrase par personne. Une conversation de dix minutes vaut mieux que trois mois de silence.',['Une phrase par personne','3 respirations'],['Ne jamais supprimer l\'engagement ni la clôture'])]},
         {id:'sm-s2',kind:'atelier',t:'Suivi 2 en visio (semaine 9)',dur:90,
          obj:'Mesurer, faire le bilan, garder trois gestes.',
          mat:['Liens des questionnaires (WHO-5, thermomètre, pratiques managers)','Fiche M12'],
          prep:['Questionnaires en ligne actifs, anonymes, ne rendant que la moyenne','Poursuivre si au moins 6 présents'],
          steps:[
           S('Accueil',10,'Dire','Chiffre d\'énergie de 0 à 10.',['Noter la moyenne'],[]),
           S('Mesure de fin',20,'Faire','Voici les liens des questionnaires : 10 minutes en silence.',['WHO-5, thermomètre, pratiques managers','Le coach ne voit jamais de score individuel'],['Score WHO-5 de 50 ou moins : l\'inviter à en parler à un professionnel, sans diagnostic']),
           S('M12 : bilan',30,'Faire','Remplissez la fiche puis partagez en trinôme : ce qui a tenu, ce qui a lâché, pourquoi.',['Compter les semaines « fait » par engagement'],[]),
           S('Plan de maintien',20,'Faire','Gardez 3 gestes, 1 déclencheur, 1 rappel. Fixez le rendez-vous du trinôme à 3 mois.',['Option : mesure à 3 mois'],[]),
           S('Clôture',10,'Dire','Vous avez les gestes ; la suite vous appartient.',['Remercier'],[])]},
         {id:'sm-r',kind:'entretien',t:'Restitution à la direction',dur:60,
          obj:'Présenter un bilan collectif anonymisé et recueillir les décisions de la direction.',
          mat:['Moyennes début et fin','Trois thèmes remontés','Trois recommandations issues de l\'audit de charge'],
          prep:['Aucune restitution sous 6 répondants','Seules les moyennes de groupe et le taux de présence global sont communiqués','Ne jamais dire que le parcours a « fait baisser le stress » : écarts mesurés sur un groupe, sans groupe témoin'],
          steps:[
           S('Rappel du cadre',5,'Dire','Parcours, confidentialité, nombre de participants.',['Rappeler que l\'animation n\'est pas couverte par le secret professionnel'],[]),
           S('Résultats',15,'Faire','Moyennes début et fin (WHO-5, thermomètre, pratiques managers), satisfaction.',['Présenter des écarts de groupe'],['Aucune donnée individuelle']),
           S('Thèmes remontés',15,'Faire','Trois thèmes d\'organisation cités par le groupe.',['Sans nom ni service si moins de 6'],[]),
           S('Recommandations',15,'Faire','Trois pistes concrètes pour l\'entreprise, issues de l\'audit de charge.',['Distinguer ce qui relève de la direction'],['Aucune garantie de résultat']),
           S('Questions',10,'Faire','Quelles questions avez-vous ?',['Refuser toute demande de noms ou de propos'],['La direction ne reçoit que les chiffres de groupe et le taux de présence'])]}
        ]});
    })();

    (function(){
      var PREP=['Lieu réservé, fermé, téléphones éteints','Livret et fiche de suivi imprimés','Minuteur et enceinte testés','Script de la séance relu','Relire le protocole d\'alerte (fiche « Cas de sortie »)','À répéter pour chaque dirigeant : un parcours par dirigeant, aucun échange de contenu entre dirigeants d\'une même entreprise'];
      function sc(id,n,theme,obj,mat,steps,pj){
        var u={id:id,kind:'entretien',per:1,t:'Séance '+n+' : '+theme,dur:90,obj:obj,mat:mat,prep:PREP,steps:steps};
        return u;
      }
      var CLO=function(ph,m){return S('Clôture',m||8,'Dire','3 respirations lentes. « '+ph+' »',['3 respirations lentes avec le dirigeant'],['Ne jamais supprimer l\'engagement ni la clôture, même en retard'])};
      var RET=function(q){return S('Retour de pratique',15,'Faire',q,['Écouter sans commenter le fond'],[])};
      var ACC=function(q){return S('Accueil',10,'Dire',q,['Noter le chiffre, sans commentaire'],[])};
      PARC.push({
        id:'sm-dirigeant',t:'Dirigeants : tenir et décider',pub:'Un dirigeant de TPE, PME ou ETI, parcours individuel',
        desc:'Parcours individuel de 6 séances de 1 h 30 sur 12 semaines : voir sa charge, récupérer, décider sans s\'user, tenir son rôle sans s\'isoler. Mesures WHO-5 et thermomètre aux séances 1, 3 et 6, plan de 90 jours. Version allégée : séances 1, 3 et 6.',
        units:[
         {id:'sm-d0',kind:'entretien',per:1,t:'Échange de cadrage (avant la séance 1)',dur:30,
          obj:'Comprendre la demande, poser le calendrier des 12 semaines et vérifier les conditions avant de commencer.',
          mat:['Calendrier des 12 semaines','Modèle de devis','Mail de convocation'],
          prep:['Si un point manque, la séance 1 ne démarre pas','Devis et conditions signés par le dirigeant, à titre personnel ou par sa société','Envoyer le mail de convocation et le lien de la mesure de départ'],
          steps:[
           S('Motif et calendrier',10,'Faire','Qu\'est-ce qui vous amène ? Quelles sont vos disponibilités sur 12 semaines ?',['Noter le motif de la demande','Fixer une séance toutes les 2 semaines'],[]),
           S('Les cinq questions',15,'Faire','Qui prévenir en cas de danger pour vous, et son numéro direct ? Avez-vous un médecin traitant ? Suivez-vous déjà un accompagnement ou un traitement ? Un événement grave est-il en cours (deuil, procédure collective, litige majeur) ? Le lieu est-il fermé, sans passage ni téléphone ?',['Le parcours est complémentaire, jamais substitutif','Un événement grave peut imposer de reporter ou d\'orienter'],['Réponse de détresse aiguë à la question 4 : ne pas signer avant d\'avoir pris le temps d\'y réfléchir et d\'orienter']),
           S('Clôture',5,'Dire','Vous recevrez le devis, la convocation et le lien du questionnaire de départ.',['Rappeler la confidentialité'],[])]},
         sc('sm-d1',1,'voir sa charge','Le dirigeant voit ce qu\'il porte, mesure son état et choisit un but à 12 semaines.',['Livret','Paperchart','Fiche contact d\'urgence','12 post-its'],[
           S('Accueil',10,'Dire','Pendant 12 semaines, nous travaillons quatre choses : voir votre charge, récupérer, décider sans vous user, tenir votre rôle. Tout ce qui est dit reste ici.',['Faire signer la fiche contact d\'urgence','Rappeler le protocole d\'alerte'],['Fiche signée avant de continuer']),
           S('D2 : baromètre du dirigeant',15,'Faire','Remplissez le WHO-5 et le thermomètre. C\'est une photo du jour, pas un verdict.',['Calculer sans commenter','Score WHO-5 : total sur 25 multiplié par 4'],['Score de 50 ou moins : l\'inviter à en parler à un professionnel, sans diagnostic']),
           S('Apport 1',10,'Dire','Un dirigeant porte des sujets que personne d\'autre ne voit : la trésorerie, les personnes, les risques. Tant qu\'ils restent dans la tête, ils pèsent sans être triés. Écrits sur une page, ils deviennent des sujets à ranger. Qu\'est-ce qui vous pèse le plus en ce moment ? Une phrase.',['Lire l\'apport, puis poser la question'],[]),
           S('D1 : cartographie de la charge',35,'Faire','Écrivez 12 post-its : sujets, décisions, personnes dont vous vous occupez. Classez-les en 4 colonnes : je garde, je délègue, je négocie, j\'arrête.',['Le coach ne classe rien','Entourer ceux qui reviennent la nuit'],['Classer chaque post-it en moins de 10 secondes']),
           S('Engagement',12,'Faire','Choisissez un seul post-it à sortir de « je garde » avant la séance 2. D\'ici 12 semaines, je veux …',['Noter l\'engagement et le but à 12 semaines'],[]),
           CLO('Voir sa charge, c\'est déjà en porter moins.')]),
         sc('sm-d2',2,'récupérer','Couper réellement le soir, protéger le sommeil, installer un rituel de clôture.',['Fiches D3 à D5','Enceinte','Minuteur'],[
           ACC('Chiffre d\'énergie de 0 à 10, sans commentaire.'),
           RET('Qu\'avez-vous fait du post-it sorti ? Qu\'est-ce qui a résisté ?'),
           S('Apport 2 : sommeil et attention',10,'Dire','En laboratoire, quelques nuits trop courtes suffisent à baisser l\'attention et à rendre plus irritable. Ce sont des résultats d\'expérience, ils ne remplacent pas un avis médical si votre sommeil est durablement perturbé. Couper les écrans avant le coucher et garder des horaires réguliers sont des gestes simples. Combien d\'heures dormez-vous en semaine ?',['Lire l\'apport','Noter la réponse'],['Sommeil perturbé depuis plus de 3 semaines : consultation médicale']),
           S('D3 : journal sommeil et déconnexion',15,'Faire','Voici un tableau de 7 jours. Remplissons ensemble la ligne d\'hier.',['Expliquer le tableau','Remplir la ligne d\'hier avec lui'],[]),
           S('D5 : respiration de transition',12,'Faire','Asseyez-vous, pieds au sol. Inspirez par le nez 4 secondes, expirez 6 secondes par la bouche. De 0 à 10, où en est votre tension ?',['Guider 5 minutes (script en fin de parcours)','Noter la tension avant et après'],['Vertige ou malaise : arrêt immédiat']),
           S('D4 : rituel de clôture',14,'Faire','Écrivez votre rituel de fin de journée en 4 gestes de moins de 10 minutes.',['Exemples : noter 3 sujets du lendemain, fermer la messagerie, ranger le bureau, dire « c\'est fini pour aujourd\'hui »'],[]),
           S('Engagement',8,'Faire','7 jours de journal, rituel de clôture 5 soirs sur 7, une soirée sans mails.',['Noter l\'engagement'],[]),
           CLO('Dormir est un acte de direction.',6)]),
         sc('sm-d3',3,'décider sans s\'user','Sortir des décisions en boucle avec deux outils courts.',['Fiches D6 et D7','Journal des décisions vierge'],[
           ACC('Chiffre de tension, 0 à 10. Refaire aussi le WHO-5 et le thermomètre pour la mesure de milieu de parcours.'),
           RET('Lecture d\'une seule ligne du journal sommeil. Qu\'est-ce qui a changé le soir ?'),
           S('Apport 3',10,'Dire','Quand on dort peu et qu\'on est interrompu en continu, on tranche moins bien et on ressasse plus. Le journal ne dit pas si une décision était bonne : il montre dans quel état vous décidez.',['Lire l\'apport'],[]),
           S('D6 : journal des décisions',20,'Faire','Listez les 5 dernières décisions marquantes : date, ce qui a été décidé, état du moment (fatigué, pressé, calme), regret ou non.',['Ne jamais juger une décision d\'entreprise'],[]),
           S('D7 : problème en 3 minutes',17,'Faire','Minute 1 : décrivez le problème, faits seulement. Minute 2 : trois options. Minute 3 : la décision à prendre. Quelle est la première action de moins de 10 minutes ?',['Chronométrer chaque minute'],['Pas de conseil de stratégie']),
           S('Engagement',10,'Faire','Tenir le journal des décisions 14 jours et appliquer D7 à un sujet par semaine.',['Noter l\'engagement'],[]),
           CLO('Trancher vite un petit sujet libère de la place pour un grand.')]),
         sc('sm-d4',4,'ce qu\'on ne dit à personne','Sortir de l\'isolement du dirigeant et identifier deux personnes ressources.',['Fiches D8 et D9','Papier','Enveloppe'],[
           ACC('Chiffre de soutien perçu, 0 à 10.'),
           RET('Journal des décisions : une ligne lue, aucun commentaire sur le fond.'),
           S('Apport 4',10,'Dire','Beaucoup de dirigeants disent n\'avoir personne à qui parler de certains sujets : l\'équipe, les associés, la famille. Se taire a un coût. Il ne s\'agit pas de tout dire, mais d\'avoir au moins deux personnes.',['Lire l\'apport'],[]),
           S('D8 : lettre à ce que je ne dis à personne',20,'Faire','Vous écrivez 10 minutes, pour vous seul. Je ne lirai pas.',['Le coach sort de la pièce ou regarde ailleurs','Commencer par : « Ce que je ne dis à personne, c\'est … »'],['Si la lettre parle de désespoir : protocole d\'alerte, 3114']),
           S('D9 : personnes ressources',17,'Faire','Écrivez 2 noms : un pair, un proche. Pour chacun : ce que je peux lui dire, ce que je ne dis pas.',['Fixer une date d\'appel dans la semaine'],[]),
           S('Engagement',10,'Faire','Appeler la personne choisie cette semaine. Garder la lettre sous enveloppe ou la détruire.',['Noter l\'engagement'],[]),
           CLO('Parler à une personne suffit pour que le sujet change de poids.')]),
         sc('sm-d5',5,'déléguer et poser des limites','Répartir la charge et fixer des règles d\'usage du numérique et de l\'IA.',['Fiches D10 et D11','La carte de la séance 1'],[
           ACC('Chiffre de charge, 0 à 10.'),
           RET('Avez-vous parlé à votre personne ressource ? Qu\'est-ce qui a changé ?'),
           S('Apport 5',10,'Dire','Les outils numériques et l\'IA rendent la réponse immédiate possible, donc attendue. Sans règle, la disponibilité devient la norme. Fixer ses horaires est une décision de direction. Ne saisissez pas d\'informations confidentielles dans un outil d\'IA sans en connaître les conditions d\'usage.',['Lire l\'apport'],[]),
           S('D10 : déléguer en 4 niveaux',23,'Faire','Pour 3 post-its de la colonne « je délègue », choisissez le niveau de délégation, de « fais et dis-moi » à « fais seul », et écrivez la phrase à dire.',['Niveau 1 : fais et dis-moi avant. 2 : fais et dis-moi après. 3 : fais, je ne veux qu\'un bilan. 4 : fais seul','Phrase : « Je te confie …, au niveau …, pour le … »'],[]),
           S('D11 : charte numérique et IA',16,'Faire','Fixez 4 règles : horaires de réponse, notifications coupées, usage de l\'IA (ce qu\'on y met ou pas), moment sans écran.',['Communiquer les 2 premières règles à l\'équipe'],[]),
           S('Engagement',10,'Faire','Une délégation faite et la charte appliquée 7 jours.',['Noter l\'engagement'],[]),
           S('Clôture',6,'Dire','3 respirations lentes. « Déléguer n\'est pas se défaire, c\'est faire grandir. »',['3 respirations lentes'],['Ne jamais supprimer l\'engagement ni la clôture'])]),
         sc('sm-d6',6,'tenir','Bilan des 12 semaines, mesure de fin et plan de 90 jours.',['Fiche D12','Cartes thermomètre','Enveloppe','Livret final'],[
           ACC('Chiffre d\'énergie, 0 à 10.'),
           S('Mesure de fin',15,'Faire','Refaisons le WHO-5 et le thermomètre.',['Reporter côte à côte avec la séance 1','Ne pas commenter les chiffres'],['Ne jamais dire que le parcours a fait baisser le stress : écarts mesurés sur une personne, sans groupe témoin']),
           S('Bilan',15,'Faire','Qu\'est-ce qui a tenu ? Qu\'est-ce qui a lâché ? Pourquoi ?',['Noter, sans interpréter'],[]),
           S('D12 : plan 90 jours',25,'Faire','Choisissez 3 gestes à garder, 1 déclencheur, 1 rappel, 1 personne ressource, et la date d\'un point à 30 jours.',['Gestes possibles : respiration, rituel de clôture, journal des décisions, charte, appel à une personne ressource'],[]),
           S('Lettre à soi dans 3 mois',15,'Faire','Écrivez une lettre à vous-même, pour dans 3 mois. Elle sera mise sous enveloppe et envoyée par moi à la date.',['Noter la date d\'envoi'],[]),
           S('Clôture',10,'Dire','Vous avez les gestes, la suite vous appartient. Je vous remets votre livret.',['Remettre le livret et le bilan, au seul dirigeant','Option : mesure à 3 mois et séance de rappel'],['Seule une attestation de suivi (dates et durée) peut être remise à un tiers'])]),
         {id:'sm-dc',kind:'atelier',t:'Cercle de pairs (option, mois 2, 4 et 6)',dur:120,
          obj:'Offrir à des dirigeants d\'entreprises différentes un espace de pairs où exposer un problème et recevoir des pistes sans conseil.',
          mat:['Minuteur visible','Paperboard'],
          prep:['Groupe de 6 à 8 pairs d\'entreprises différentes','Rappeler la confidentialité entre participants','Option issue du manuel complet, hors parcours individuel'],
          steps:[
           S('Accueil et météo',15,'Dire',CAD+' Chacun donne sa météo du moment en une phrase.',['Rappeler la confidentialité entre pairs'],[]),
           S('Problème en 3 minutes (1 et 2)',40,'Faire','Un dirigeant expose un problème en 3 minutes. Les autres posent des questions sans donner de conseil pendant 5 minutes, puis chacun propose une piste en une phrase.',['Par problème : exposition 3, questions sans conseil 5, pistes 7, remerciement 5','Chronométrer'],['Couper les conseils pendant les questions']),
           PA(),
           S('Problème en 3 minutes (3 et 4)',40,'Faire','Même déroulé pour les deux problèmes suivants.',['Mêmes minutes par problème'],[]),
           S('Engagements',15,'Faire','Quel engagement prenez-vous avant le prochain atelier ?',['Un engagement écrit par personne'],[]),
           S('Clôture',10,'Dire','Une phrase de clôture et la date du prochain atelier.',['Remercier, rappeler la confidentialité'],[])]}
        ]});
    })();

    /* ---------- fiches imprimables ---------- */
    var FICHES=[
     {id:'feu',t:'Faits, interprétation, ressenti',u:['a1','i1'],s:[
      {p:'Décris une situation de tension, sans nom. Sépare ce qu\'une caméra aurait filmé, ce que tu t\'es raconté, et ce que tu as ressenti.'},
      {cols:['Faits (observables)','Interprétation (ce que je me raconte)','Ressenti (émotion, corps)'],rows:5},
      {lines:[['Une interprétation que je peux remettre en question',2],['Un fait que je pourrais dire à la personne',2]]}]},
     {id:'prep',t:'Préparer l\'entretien de conflit',u:['a3','e2'],s:[
      {lines:[['Avec qui, quand, où',1],['Mon objectif en une phrase',2],['Les faits observables (dates, situations, effets)',4],['Ce que je ressens, et ce que je ne dirai pas',2],['Ce que l\'autre pourrait répondre (déni, colère, silence)',3],['Ma phrase d\'ouverture',2],['Ce que je peux proposer',2],['Si l\'entretien dérape : ma limite et ma suite',2]]}]},
     {id:'desc',t:'DESC : dire ce qui ne va pas',u:['a2'],s:[
      {p:'Prépare un message en quatre temps, puis entraîne-toi à le dire à voix haute.'},
      {lines:[['D. Décrire les faits, sans jugement',2],['E. Exprimer ce que je ressens ou ce que cela provoque (« je »)',2],['S. Spécifier ce que je demande, de façon précise',2],['C. Conséquences positives si c\'est fait, et la suite si ça ne l\'est pas',2]]}]},
     {id:'plan',t:'Mon plan d\'actions',u:['a3'],s:[
      {cols:['Action précise','Pour quand','Comment je saurai que c\'est fait'],rows:5},
      {lines:[['Premier pas dès demain',1],['Qui peut m\'aider',1],['Date de mon point d\'étape',1]]}]},
     {id:'accords',t:'Fiche d\'accords de l\'équipe',u:['i2'],s:[
      {cols:['Accord','Qui','Pour quand','Comment on vérifie'],rows:6},
      {lines:[['Date du point de suivi',1],['Ce qui est transmis à la hiérarchie (avec l\'accord du groupe)',2]]}]},
     {id:'charte',t:'Charte de communication',u:['i1'],s:[
      {p:'Règles proposées, à valider ensemble et à compléter.'},
      {chk:['Je parle pour moi, en « je »','Je laisse finir avant de répondre','Je reformule avant de réagir','Je parle des faits, pas de la personne','On peut demander une pause','Ce qui se dit ici n\'est pas répété hors du groupe, sauf accord']},
      {lines:[['Une règle que nous ajoutons',2]]}]},
     {id:'protection',t:'Mon plan de protection',u:['p1','p3'],s:[
      {lines:[['Mes 3 signaux d\'alerte (corps, voix, pensées)',3],['Mon outil pour redescendre',1],['Ma phrase pour poser une limite',2],['La situation où je passe le relais',2],['La personne que j\'appelle, et comment',1]]}]},
 {id:'accord',t:'Accord d\'enregistrement audio',u:['a1','p1','i1'],s:[
      {p:'Dans le cadre de cet accompagnement, la séance peut être enregistrée en audio puis transcrite avec un outil en ligne. Cet enregistrement sert uniquement à préparer le bilan collectif anonymisé. Il n\'est jamais transmis à l\'entreprise.'},
      {chk:['Je suis libre d\'accepter ou de refuser, sans aucune conséquence pour moi','Je peux retirer mon accord à tout moment, y compris pendant la séance','L\'audio et la transcription seront supprimés après le bilan, au plus tard dans un délai de ____ jours','Aucune information individuelle ne sera communiquée à mon employeur','Les échanges personnels et les jeux de rôle ne seront pas enregistrés','Je peux demander l\'accès ou la suppression de mes données auprès de l\'animateur']},
      {lines:[['Responsable : Darius, Mental Win. Contact pour exercer mes droits',1]]},
      {p:'Je donne mon accord :  oui  /  non  (entourer)'},
      {lines:[['Date',1],['Signature (prénom et nom, ou initiales)',2]]}]},
     {id:'incident',t:'Après un incident',u:['p3','pe'],s:[
      {p:'Après une situation difficile, il est normal d\'être secoué. Quelques repères.'},
      {chk:['J\'ai signalé l\'incident selon la procédure de l\'entreprise','J\'ai pris quelques minutes pour souffler','J\'en ai parlé à un collègue ou un responsable','J\'ai noté les faits tant que je m\'en souviens','Si la gêne dure (sommeil, peur, irritabilité) : je préviens le médecin du travail ou mon médecin traitant']},
      {lines:[['Ce qui m\'a aidé',2],['Ce que je referai la prochaine fois',2]]}]}
    ];
    (function(){
      function mk(a){return {id:a[0],t:a[1],u:a[2],s:[{p:'En une phrase : '+a[3]},{p:'Mode d\'emploi : '+a[4].map(function(x,i){return (i+1)+'. '+x}).join(' ')},{p:'Quand l\'utiliser : '+a[5]+' Ce que ça ne remplace pas : '+a[6]+' Variante : '+a[7]},{p:'Défi 7 jours : '+a[8]+' · '+a[9]},{lines:[['Mes notes',4]]}]}}
      FICHES.push.apply(FICHES,[
       ['sm-m1','M1 · Thermomètre du manager',['sm-j1'],'Quatre chiffres, une photo du jour, pour savoir où l\'on en est avant d\'agir.',['Note de 0 à 10 : énergie, tension, qualité du sommeil, envie d\'aller au travail.','Souligne le chiffre le plus éloigné de 5.','Écris une cause possible en 5 mots maximum.','Plie la carte ; le coach ne lit rien de nominatif.'],'Chaque dimanche soir, 2 minutes, et au début de chaque temps du parcours.','Un avis médical : un chiffre bas durable mérite d\'en parler à un professionnel.','Le faire aussi le vendredi soir et comparer.','Remplir la carte chaque soir, sans rien changer d\'autre.','Un chiffre, une cause.'],
       ['sm-m2','M2 · Cartographie de ma charge de manager',['sm-j1'],'Poser sur une page ce que l\'on porte, pour soi et pour son équipe, afin de le trier.',['Écris 12 sujets sur 12 post-its : ton travail, l\'équipe, tes décisions, tes interruptions.','Trace 4 colonnes : je garde, je délègue, je négocie, j\'arrête.','Classe chaque post-it en moins de 10 secondes.','Entoure ceux qui débordent sur ton soir ou ton week-end.','Choisis un seul post-it à sortir avant le suivi 1.'],'Début de parcours, puis chaque trimestre.','Une révision de l\'organisation, qui relève de la direction.','La refaire avec un pair pour comparer les colonnes.','Chaque matin, 1 minute pour écrire ce qui tourne dans la tête.','Écrire pour ranger.'],
       ['sm-m3','M3 · Respiration de transition',['sm-j1'],'Cinq minutes de respiration lente pour passer d\'une tâche à l\'autre ou calmer la tension.',['Assis, pieds au sol, épaules relâchées.','Inspire par le nez 4 secondes, expire 6 secondes par la bouche.','Continue 5 minutes, ou 10 cycles si tu es pressé.','Note la tension avant et après, de 0 à 10.'],'Avant un entretien difficile, après un mail qui a irrité, en fin de journée.','Un suivi en cas d\'anxiété qui envahit le quotidien. À arrêter en cas de vertige.','Expirer 8 secondes quand la tension est très forte.','Une respiration de transition par jour, toujours au même moment.','Expirer plus longtemps qu\'inspirer.'],
       ['sm-m4','M4 · Feu tricolore des signaux',['sm-j1'],'Trois couleurs pour reconnaître ce qui change chez un collaborateur et savoir quoi faire.',['Vert : changement discret et récent (plus silencieux, plus pressé, retards isolés). Action : demander comment ça va, pour de vrai, en 5 minutes.','Orange : changement durable depuis 2 semaines ou plus (irritabilité, erreurs inhabituelles, fatigue visible, retrait). Action : entretien de 20 minutes avec la trame M6.','Rouge : propos de désespoir, mise en danger, malaise aigu. Action : ne pas laisser seul, protocole d\'alerte, 3114 ou 15 / 112.','Pour chaque couleur, écris un exemple vu dans ton équipe, sans nom.','Écris la première phrase que tu dirais.'],'Une fois par mois, en relisant son équipe de tête.','Un avis médical : le manager ne pose pas de diagnostic.','Le faire en binôme avec un autre manager, sans nom.','Noter chaque soir un changement vu chez quelqu\'un, en une ligne.','Voir tôt, demander simplement.'],
       ['sm-m5','M5 · Carte d\'alerte',['sm-j1'],'Une page qui dit qui appeler, pour quoi, avant d\'en avoir besoin.',['Remplis avec le client : RH, médecin du travail, représentants du personnel, ligne d\'écoute, numéros d\'urgence.','Pour chaque couleur de M4, écris la personne à contacter et le délai.','Ajoute : 3114 (prévention du suicide), 15 ou 112 en cas de danger immédiat.','Imprime et garde la carte à portée de main.'],'Dès qu\'un signal orange ou rouge apparaît.','La procédure interne de l\'entreprise, qui prime si elle existe.','La relire en équipe une fois par an.','Appeler un contact de la carte pour vérifier le numéro.','Savoir qui appeler avant d\'en avoir besoin.'],
       ['sm-m6','M6 · Conversation difficile en 4 temps',['sm-j2'],'Ouvrir une conversation sensible en quatre phrases, sans accuser ni diagnostiquer.',['Fait : « J\'ai remarqué que … », un fait observable, pas une interprétation.','Effet : « Cela me fait penser que … / Je m\'inquiète parce que … ».','Besoin : « J\'ai besoin de comprendre comment tu vas. » Puis tais-toi 10 secondes.','Demande : « Qu\'est-ce qui t\'aiderait ? Que puis-je faire ? »','Termine par une date de point, et oriente si besoin avec la carte M5.'],'Pour un signal orange, dans un lieu calme, sans urgence ni public.','Un entretien disciplinaire ou une évaluation : ne pas mélanger les deux.','Version de 3 minutes pour un signal vert.','Avoir une conversation de 10 minutes avec un collaborateur, sans sujet de tâche.','Un fait, un effet, un besoin, une demande.'],
       ['sm-m7','M7 · Écoute sans réparer',['sm-j2'],'Reformuler en une phrase ce que dit l\'autre avant de proposer quoi que ce soit.',['Laisse parler 3 minutes sans interrompre.','Reformule : « Si je comprends bien, … », une seule phrase.','Demande : « C\'est bien ça ? Qu\'est-ce que j\'ai manqué ? »','Ne propose une solution que si l\'autre la demande.','Termine par : « Qu\'est-ce qui t\'aiderait ? »'],'Dans toute conversation où l\'autre exprime une difficulté.','Une orientation vers un professionnel quand la souffrance est durable.','Version de 2 minutes dans un couloir.','Une reformulation par jour, sans conseil.','Comprendre avant de résoudre.'],
       ['sm-m8','M8 · Audit de charge d\'équipe',['sm-j2'],'Voir qui porte quoi dans l\'équipe pour agir sur un point précis.',['Liste les membres de l\'équipe (initiales seulement) en lignes.','En colonnes : sujets portés, heures habituelles, interruptions par jour, pic de la semaine.','Souligne les cases qui dépassent ce que tu jugerais tenable pour toi.','Choisis 1 point à changer cette semaine et 1 point à remonter à la direction.','Écris la phrase à dire à l\'équipe.'],'Une fois par trimestre, ou après un signal orange.','L\'évaluation des risques de l\'entreprise, qui reste à la direction.','La remplir avec l\'équipe en atelier.','Noter chaque soir ses interruptions de la journée.','Regarder la charge, pas les gens.'],
       ['sm-m9','M9 · Rituel d\'équipe de 10 minutes',['sm-j2'],'Dix minutes par semaine pour dire comment l\'équipe va, avant les tâches.',['Fixe un jour et une heure, 10 minutes, debout ou assis.','Pose 3 questions : ce qui a bien tourné, ce qui pèse, ce dont j\'ai besoin.','Chacun répond en une phrase, sans réponse des autres.','Note 1 action et 1 sujet à remonter.','Reprends l\'action au rituel suivant.'],'Chaque semaine, dès la fin de la journée 2.','Un point individuel quand un signal orange est repéré.','Version écrite si l\'équipe est à distance.','Tenir le premier rituel de la semaine.','Dix minutes pour savoir comment ça va.'],
       ['sm-m10','M10 · Codéveloppement en 5 temps',['sm-s1','sm-j2'],'Traiter un cas réel apporté par un pair, en 40 minutes, sans conseil prématuré.',['Exposé du cas par le porteur : 5 minutes.','Questions de clarification des autres : 5 minutes, sans conseil.','Le porteur dit ce qu\'il attend : 2 minutes.','Les autres proposent idées et retours : 10 minutes, le porteur écoute et note.','Le porteur choisit une action et conclut : 3 minutes.'],'Au suivi 1, puis chaque mois en trinôme.','Un conseil juridique ou médical sur un cas précis.','Version de 20 minutes en trinôme.','Fixer le rendez-vous de codéveloppement du mois.','Questionner avant de conseiller.'],
       ['sm-m11','M11 · Plan 90 jours',['sm-j2'],'Trois engagements, un déclencheur, un trinôme, une date de point.',['Choisis 3 engagements parmi : respiration (M3), thermomètre du dimanche (M1), une conversation de 10 minutes par semaine (M6), rituel d\'équipe (M9), audit de charge (M8).','Pour chacun : quoi, quand, combien de fois par semaine.','Fixe 1 déclencheur et 1 rappel.','Choisis ton trinôme de codéveloppement.','Fixe le point à 30 jours.'],'Journée 2, jusqu\'au suivi 2.','Un suivi individuel si les engagements deviennent une pression supplémentaire.','Engagements partagés avec son trinôme.','Tenir les 3 engagements la première semaine, même à minima.','Trois engagements tenus valent mieux que dix.'],
       ['sm-m12','M12 · Bilan à 9 semaines',['sm-s2'],'Regarder ce qui a tenu, ce qui a lâché et pourquoi, pour garder l\'essentiel.',['Relis ta carte 90 jours : combien de semaines « fait » par engagement ?','Écris ce qui a le plus aidé et ce qui a été le plus dur.','Compare ton thermomètre de début et de fin.','Choisis 3 gestes à garder, 1 déclencheur, 1 rappel.','Fixe un rendez-vous de trinôme à 3 mois.'],'Suivi 2, puis à chaque changement important de poste ou de rythme.','Un accompagnement individuel si la tension reste haute.','Refaire le bilan seul après 3 mois.','Tenir seul, sans rappel du groupe, les 3 gestes gardés.','Garder peu, tenir longtemps.']
      ].map(mk));
      FICHES.push(
       {id:'sm-cartes',t:'Cartes de situation (anonymes)',u:['sm-j1','sm-j2'],s:[
        {cols:['Carte','Situation'],rows:6},
        {p:'1. Un collaborateur fiable rend deux livrables en retard sans prévenir. 2. Une collaboratrice pleure discrètement après une réunion. 3. Un collaborateur dit : « Ça ne vaut plus la peine. » 4. Deux personnes de l\'équipe ne se parlent plus depuis un mois. 5. Un collaborateur envoie des mails à 23 h et le week-end. 6. Une collaboratrice refuse tout nouveau projet et dit « je n\'en peux plus ».'}]},
       {id:'sm-alertecarte',t:'Carte d\'alerte (M5)',u:['sm-j1'],s:[
        {cols:['Couleur','Qui contacter','Délai','Numéro'],rows:3},
        {p:'Vert : soi-même, pas de relais, dans la semaine. Orange : RH ou médecin du travail, 48 h. Rouge : référent client, 3114, 15 ou 112, immédiat.'},
        {lines:[['Contacts du client (RH, médecin du travail, représentants du personnel, ligne d\'écoute)',4]]}]},
       {id:'sm-audit8',t:'Audit de charge d\'équipe (M8)',u:['sm-j2'],s:[
        {cols:['Membre (initiales)','Sujets portés','Heures habituelles','Interruptions par jour','Pic de la semaine'],rows:8},
        {lines:[['Un point à changer cette semaine',2],['Un point à remonter à la direction',2],['La phrase à dire à l\'équipe',2]]}]},
       {id:'sm-rituel9',t:'Trame du rituel d\'équipe (M9)',u:['sm-j2'],s:[
        {p:'Durée : 10 minutes. Une phrase par personne, sans réponse des autres.'},
        {lines:[['Jour, heure',1],['1. Ce qui a bien tourné cette semaine',2],['2. Ce qui pèse',2],['3. Ce dont j\'ai besoin',2],['Action notée',1],['Sujet à remonter',1]]}]},
       {id:'sm-plan11',t:'Carte plan 90 jours (M11)',u:['sm-j2','sm-s2'],s:[
        {cols:['Engagement','Quoi, quand, combien','Sem. 1 à 3','Sem. 4 à 6','Sem. 7 à 9'],rows:3},
        {p:'Légende : fait, à moitié, pas fait.'},{lines:[['Déclencheur',1],['Rappel',1],['Mon trinôme, point à 30 jours',2]]}]},
       {id:'sm-pratiques',t:'Questionnaire de pratiques managers (10 items)',u:['sm-m0','sm-s2'],s:[
        {p:'Dernier mois, de 1 (jamais) à 5 (toujours). Score : moyenne des 10 réponses. Questionnaire maison, non validé : à utiliser en moyenne de groupe.'},
        {cols:['Item','1','2','3','4','5'],rows:10},
        {p:'1. J\'ai demandé à un collaborateur comment il allait, pour de vrai. 2. J\'ai remarqué un changement chez quelqu\'un et je lui en ai parlé. 3. J\'ai écouté sans proposer de solution immédiate. 4. J\'ai reformulé ce que l\'autre disait avant de répondre. 5. J\'ai vérifié la charge de travail de mon équipe. 6. J\'ai remonté un problème de charge à ma hiérarchie. 7. J\'ai tenu un point d\'équipe sur le climat, pas seulement sur les tâches. 8. J\'ai su vers qui orienter un collaborateur en difficulté. 9. J\'ai pris au moins une pause réelle dans ma journée. 10. J\'ai coupé les messages professionnels en dehors de mes horaires.'}]},
       {id:'sm-scripts',t:'Scripts du coach : respiration, ancrage, démonstration',u:['sm-j1','sm-j2'],s:[
        {p:'Respiration de transition (5 minutes, voix lente, pauses de 3 secondes) : « Asseyez-vous, pieds au sol, mains sur les cuisses. Fermez les yeux ou fixez un point. Inspirez par le nez, 4 secondes. Expirez doucement par la bouche, 6 secondes. [Répéter 10 fois en comptant avec eux.] Si une pensée arrive, laissez-la passer et revenez au souffle. Pour terminer : deux respirations normales, bougez les doigts, ouvrez les yeux. » Au retour : « De 0 à 10, où en est votre tension ? » Tout vertige ou malaise : arrêt immédiat.'},
        {p:'Ancrage 5-4-3-2-1 (10 minutes) : « Regardez autour de vous. Nommez dans votre tête 5 choses que vous voyez. [pause 15 s] Sentez 4 points de contact : pieds, dos, mains, vêtements. [15 s] Écoutez 3 sons, le plus proche puis le plus lointain. [15 s] Trouvez 2 odeurs, même faibles. [10 s] Un goût dans la bouche. [10 s] Trois respirations lentes. [30 s] Ouvrez les yeux quand vous êtes prêts. »'},
        {p:'Démonstration d\'une conversation difficile : « Merci de prendre ces dix minutes. J\'ai remarqué que depuis deux semaines tu arrives plus tard et que tu ne viens plus au déjeuner d\'équipe. » [Fait] « Ça me fait penser que quelque chose pourrait peser, et je m\'inquiète. » [Effet] « J\'ai besoin de comprendre comment tu vas. » [Besoin] [silence de 10 secondes] « Qu\'est-ce qui t\'aiderait ? Que puis-je faire ? » [Demande] « On refait un point jeudi. Et si tu veux parler à quelqu\'un d\'autre, voici [contact de la carte d\'alerte]. » À faire remarquer : aucune interprétation, aucun diagnostic, une date de point, une orientation.'}]},
       {id:'sm-bilanjour',t:'Fiche de bilan de journée (coach)',u:['sm-j1','sm-s1','sm-j2','sm-s2'],s:[
        {lines:[['Temps (journée ou suivi), date, présents',1],['Horaires tenus (oui, non, écart)',1],['Exercices faits, exercices sautés',2],['Chiffre moyen énergie, tension',1],['Obstacles cités (thèmes, sans nom)',2],['Niveau d\'alerte déclenché (0, 1, 2, 3)',1],['À améliorer pour le prochain groupe',2]]}]}
      );
      var PJ={'Accueil':['Ce qui est dit reste ici','Des situations, sans noms','Prénom, fonction, un mot'],
       'M1 : thermomètre':['Énergie · Tension · Sommeil · Envie d\'aller au travail','De 0 à 10, sans nom'],
       'M2 : cartographie de ma charge':['12 sujets : mon travail, mon équipe, mes décisions','Je garde · Je délègue · Je négocie · J\'arrête','Une chose à sortir'],
       'M3 : respiration de transition et ancrage':['Inspirer 4 secondes','Expirer 6 secondes','On peut arrêter à tout moment'],
       'Apport 2 et M4 : feu tricolore':['Vert : changement discret','Orange : changement durable, 2 semaines ou plus','Rouge : danger, ne pas laisser seul'],
       'Cas pratiques en trinômes':['Vert, orange ou rouge ?','Quelle est la première phrase à dire ?'],
       'M5 : carte d\'alerte':['Qui appeler selon la couleur ?','RH · Médecin du travail · Ligne d\'écoute · 3114 · 15'],
       'Plan 4 semaines':['3 gestes à tenir','Respiration · Thermomètre du dimanche · Une conversation de 10 minutes'],
       'M6 : conversation difficile en 4 temps':['1. Le fait observé','2. L\'effet, mon inquiétude','3. Mon besoin','4. La demande, la date de point'],
       'M7 : écoute sans réparer':['Parler 3 minutes · Reformuler en une phrase','Pas de conseil'],
       'M6 : jeux de rôle':['Manager · Collaborateur · Observateur','3 tours de 12 minutes'],
       'M8 : audit de charge d\'équipe':['Qui porte quoi ? Quelles heures ? Quelles interruptions ?','Un point à changer · Un point à remonter'],
       'M9 : rituel d\'équipe de 10 minutes':['Ce qui a bien tourné','Ce qui pèse','Ce dont j\'ai besoin'],
       'M10 : codéveloppement':['Exposé 5 · Clarification 5 · Attente 2','Idées 10 · Action 3'],
       'M11 : plan 90 jours':['3 engagements · 1 déclencheur · 1 trinôme'],
       'M12 : bilan':['Ce qui a tenu · Ce qui a lâché · Pourquoi'],
       'Mesure de fin':['10 minutes en silence','Questionnaires anonymes']};
      PARC.forEach(function(p){if(p.id==='sm-manager')p.units.forEach(function(u){u.steps.forEach(function(s){if(PJ[s.t]&&!s.pj)s.pj=PJ[s.t].slice()})})});
    })();
    FICHES.push.apply(FICHES,[
      ['sm-d1','D1 · Cartographie de la charge','sm-d1','Poser sur une page tout ce que l\'on porte pour le trier au lieu de le ruminer.',['Écris 12 sujets sur 12 post-its, un par post-it : décisions en attente, personnes, risques, échéances.','Trace 4 colonnes : je garde, je délègue, je négocie, j\'arrête.','Classe chaque post-it en moins de 10 secondes.','Entoure ceux qui reviennent la nuit.','Choisis un seul post-it à sortir de « je garde » avant la prochaine séance.'],'Au début du parcours, puis chaque trimestre.','Une revue stratégique ou financière de l\'entreprise.','Refaire la carte 4 semaines plus tard et comparer.','Chaque matin, 1 minute pour écrire ce qui tourne dans la tête.','Écrire pour ranger.'],
      ['sm-d2','D2 · Baromètre du dirigeant','sm-d1','Cinq questions et quatre curseurs pour voir où l\'on en est, sans se juger.',['Réponds aux 5 items du WHO-5, chacun de 0 à 5.','Additionne et multiplie par 4 : score de 0 à 100.','Note de 0 à 10 : énergie, tension, sommeil, envie d\'aller au travail.','Écris les chiffres dans le livret, avec la date.','Refais-le aux séances 3 et 6.'],'Séances 1, 3 et 6, puis tous les 3 mois.','Un avis médical : un score de 50 ou moins invite à en parler à un professionnel.','Ne faire que les 4 curseurs chaque dimanche.','Les 4 curseurs chaque soir, sans rien changer d\'autre.','Un chiffre, pas un verdict.'],
      ['sm-d3','D3 · Journal sommeil et déconnexion','sm-d2','Sept lignes pour voir ce que le travail fait à ses nuits.',['Chaque matin : heure du coucher, du lever, qualité de 0 à 10.','Chaque soir : heure du dernier mail professionnel envoyé, heure du dernier écran.','Au bout de 7 jours, souligne le lien le plus net entre l\'heure du dernier mail et la qualité de la nuit.','Choisis une seule modification.'],'Pendant les 7 jours qui suivent la séance 2, puis au besoin.','Une consultation si le sommeil est perturbé depuis plus de 3 semaines.','Y ajouter les nuits de week-end.','Aucun mail professionnel envoyé après une heure fixée.','Mesurer avant de corriger.'],
      ['sm-d4','D4 · Rituel de clôture','sm-d2','Quatre gestes pour dire à la tête que la journée est finie.',['Choisis 4 gestes de moins de 10 minutes au total : noter 3 sujets du lendemain, fermer la messagerie, ranger le bureau, dire « c\'est fini pour aujourd\'hui ».','Fais-les à la même heure chaque soir.','Si une pensée revient ensuite, écris-la sur la liste du lendemain, pas dans la tête.','Coche chaque soir tenu.'],'Tous les jours ouvrés.','Un travail sur la charge elle-même (D1, D10).','Version de 2 minutes les soirs de déplacement.','5 soirs sur 7 avec le rituel complet.','Finir la journée, pas seulement s\'arrêter.'],
      ['sm-d5','D5 · Respiration de transition','sm-d2','Cinq minutes de respiration lente pour passer d\'une tâche à l\'autre ou calmer la tension.',['Assis, pieds au sol, épaules relâchées.','Inspire par le nez 4 secondes, expire 6 secondes par la bouche.','Continue 5 minutes, ou 10 cycles si tu es pressé.','Note la tension avant et après, de 0 à 10.'],'Avant une réunion difficile, après un mail qui a irrité, en fin de journée.','Un suivi en cas d\'anxiété qui envahit le quotidien. À arrêter en cas de vertige.','Expirer 8 secondes quand la tension est très forte.','Une respiration de transition par jour, toujours au même moment.','Expirer plus longtemps qu\'inspirer.'],
      ['sm-d6','D6 · Journal des décisions','sm-d3','Noter dans quel état on décide pour repérer ce qui fait mal décider.',['Colonnes : date, décision, état du moment (fatigué, pressé, calme), regret de 0 à 10 une semaine après.','Remplis une ligne par décision marquante, en 1 minute.','Relis le journal au bout de 14 jours.','Repère un motif : heure, état, interlocuteur.','Écris une règle à toi, par exemple pas de décision lourde après 20 h.'],'Pendant 14 jours après la séance 3, puis à chaque période chargée.','Un conseil de stratégie ou un avis juridique.','Y ajouter qui a été consulté.','3 décisions notées avec leur état du moment.','Noter l\'état, pas seulement le choix.'],
      ['sm-d7','D7 · Le problème en 3 minutes','sm-d3','Trois minutes chronométrées pour passer d\'un souci flou à une première action.',['Minute 1 : décris le problème en 3 phrases, faits seulement.','Minute 2 : écris 3 options, même mauvaises.','Minute 3 : choisis la décision à prendre et écris la première action de moins de 10 minutes.','Fais-la dans l\'heure.'],'Quand un sujet tourne en boucle depuis plus de 2 jours.','Une analyse approfondie pour une décision structurante.','Le faire à voix haute avec une personne ressource.','Un problème traité en 3 minutes par jour ouvré.','Trois minutes, une action.'],
      ['sm-d8','D8 · Lettre à ce que je ne dis à personne','sm-d4','Écrire, pour soi seul, ce qui ne se dit ni à l\'équipe, ni aux associés, ni à la famille.',['Écris pendant 10 minutes sans t\'arrêter, sans te relire.','Commence par : « Ce que je ne dis à personne, c\'est … ».','Ne cherche ni style ni solution.','Plie la lettre. Tu décides de la garder, de la montrer à une personne de confiance ou de la détruire.'],'Quand on se sent seul avec un sujet, ou avant d\'en parler à quelqu\'un.','Une parole à une personne. Si la lettre parle de désespoir, appeler le 3114 ou un médecin.','Écrire à la personne à qui l\'on voudrait parler, sans l\'envoyer.','10 minutes d\'écriture, 3 soirs dans la semaine.','Ce qui est écrit pèse moins.'],
      ['sm-d9','D9 · Personnes ressources','sm-d4','Choisir deux personnes à qui parler vraiment, une du métier, une de la vie.',['Écris 2 noms : un pair (dirigeant, mentor, réseau) et un proche.','Pour chacun : ce que je peux lui dire, ce que je ne lui dis pas.','Fixe une date d\'appel dans la semaine.','Après l\'appel, note ce qui a changé, en une phrase.'],'Quand on se sent isolé, ou avant une période lourde.','Un professionnel de santé si la souffrance dure.','Rejoindre un groupe de pairs de dirigeants.','Un appel de 10 minutes à une personne ressource.','Deux personnes valent mieux qu\'une.'],
      ['sm-d10','D10 · Déléguer en 4 niveaux','sm-d5','Choisir le bon niveau de délégation pour ne pas tout garder ni tout lâcher.',['Prends 3 post-its de la colonne « je délègue » de D1.','Niveau 1 : fais et dis-moi avant. Niveau 2 : fais et dis-moi après. Niveau 3 : fais, je ne veux qu\'un bilan. Niveau 4 : fais seul.','Choisis un niveau par sujet.','Écris la phrase à dire : « Je te confie …, au niveau …, pour le … ».','Dis-la dans la semaine.'],'Dès que le dirigeant fait ce que quelqu\'un d\'autre pourrait faire.','Une réorganisation, ni la formation de la personne à qui l\'on délègue.','Monter d\'un niveau après 2 réussites.','Une tâche déléguée avec la phrase écrite.','Confier, pas abandonner.'],
      ['sm-d11','D11 · Charte numérique et IA','sm-d5','Quatre règles écrites pour que la disponibilité ne devienne pas la norme.',['Horaires : de quand à quand je réponds aux messages.','Notifications : lesquelles je coupe (soir, week-end, réunion).','IA : ce que je lui confie, ce que je ne lui confie jamais (données de salariés, de clients, secrets d\'affaires).','Moment sans écran : quand, combien de temps.','Communique les 2 premières règles à l\'équipe.'],'Quand les messages arrivent le soir et que l\'on répond à tout.','La politique de l\'entreprise sur les données et les outils d\'IA.','Proposer à l\'équipe une charte commune.','Appliquer les 4 règles 7 jours et noter ce qui a résisté.','Une règle écrite tient mieux qu\'une bonne intention.'],
      ['sm-d12','D12 · Plan 90 jours','sm-d6','Garder trois gestes, un déclencheur et un rappel pour la suite.',['Choisis 3 gestes parmi : respiration (D5), rituel de clôture (D4), journal des décisions (D6), charte (D11), appel à une personne ressource (D9).','Pour chacun : quoi, quand, combien de fois par semaine.','Fixe 1 déclencheur (fin de journée, trajet) et 1 rappel (alarme, post-it).','Fixe un point à 30 jours, avec la personne ressource.','Écris la lettre à soi dans 3 mois.'],'Séance 6, puis à chaque changement de rythme.','Un suivi individuel si la tension reste haute.','Refaire le plan seul après 90 jours avec la lettre.','Tenir les 3 gestes la première semaine, même à minima.','Garder peu, tenir longtemps.']
    ].map(function(a){
      return {id:a[0],t:a[1],u:[a[2]],s:[{p:'En une phrase : '+a[3]},{p:'Mode d\'emploi : '+a[4].map(function(x,i){return (i+1)+'. '+x}).join(' ')},{p:'Quand l\'utiliser : '+a[5]+' Ce que ça ne remplace pas : '+a[6]+' Variante : '+a[7]},{p:'Défi 7 jours : '+a[8]+' · '+a[9]},{lines:[['Mes notes',4]]}]};
    }));
    FICHES.push(
     {id:'sm-contact',t:'Fiche contact d\'urgence',u:['sm-d1'],s:[
      {p:'Je soussigné(e) ______ autorise le coach à prévenir la personne ci-dessous uniquement en cas de danger immédiat pour moi.'},
      {lines:[['Personne de confiance (nom, lien, téléphone)',2],['Médecin traitant (nom, téléphone)',2],['Date et signature',2]]}]},
     {id:'sm-barometre',t:'Baromètre du dirigeant : tableau',u:['sm-d1','sm-d3','sm-d6'],s:[
      {cols:['Curseur','Séance 1','Séance 3','Séance 6'],rows:5},
      {p:'Lignes : WHO-5 (0 à 100), énergie, tension, sommeil, envie d\'aller au travail (0 à 10). WHO-5 : 5 items de 0 à 5 sur les deux dernières semaines, total multiplié par 4 ; 50 ou moins invite à en parler à un professionnel, sans diagnostic.'}]},
     {id:'sm-sommeil',t:'Journal sommeil et déconnexion : tableau 7 jours',u:['sm-d2'],s:[
      {cols:['Jour','Coucher','Lever','Qualité (0 à 10)','Dernier mail pro','Dernier écran'],rows:7}]},
     {id:'sm-journal',t:'Journal des décisions : tableau',u:['sm-d3','sm-d4'],s:[
      {cols:['Date','Décision','État (fatigué, pressé, calme)','Regret à 7 jours (0 à 10)'],rows:10}]},
     {id:'sm-plan90',t:'Carte du plan 90 jours',u:['sm-d6'],s:[
      {cols:['Geste','Quoi, quand, combien','Sem. 1 à 4','Sem. 5 à 8','Sem. 9 à 12'],rows:3},
      {p:'Légende : fait, à moitié, pas fait.'},{lines:[['Déclencheur',1],['Rappel',1],['Personne ressource, point à 30 jours',2]]}]},
     {id:'sm-charte',t:'Modèle de charte numérique et IA',u:['sm-d5'],s:[
      {lines:[['1. Horaires : je réponds de ___ à ___',2],['2. Notifications coupées',2],['3. IA : je lui confie / je ne lui confie jamais',3],['4. Moment sans écran : quand, combien de temps',2],['Date, signature',1]]}]},
     {id:'sm-bilandir',t:'Fiche de bilan de séance (coach)',u:['sm-d1','sm-d2','sm-d3','sm-d4','sm-d5','sm-d6'],s:[
      {lines:[['Séance et date',1],['Horaire tenu (oui, non, écart)',1],['Exercices faits, exercices sautés',2],['Chiffres du dirigeant (énergie, tension)',1],['Engagement pris',1],['Niveau d\'alerte déclenché (0, 1, 2, 3)',1],['À améliorer pour le prochain parcours',2]]}]}
    );
    (function(){
      var PREPE=['Salle réservée, chaises en U, 2 paperchart','Livrets et fiches de suivi imprimés (1 par participant + 2)','Enceinte et minuteur testés','Numéro direct du référent client en poche','Script de l\'atelier relu','Questionnaires en ligne actifs','Relire le protocole d\'alerte (fiche « Cas de sortie »)'];
      var RG='Trois règles : ce qui est dit reste ici, personne n\'est obligé de parler, on ne donne pas de conseil à l\'autre sauf s\'il en demande. Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel.';
      function at(id,n,theme,obj,mat,steps){return {id:id,kind:'atelier',t:'Atelier '+n+' : '+theme,dur:120,obj:obj,mat:mat,prep:PREPE,steps:steps}}
      function pa(){return S('Pause',10,'Pause','',['Pause de 10 minutes'],['Eau, pas de téléphone dans la salle'])}
      function acc(q){return S('Accueil',10,'Dire',q,['Noter la moyenne, sans commentaire'],[])}
      function ret(m,q,f){return S('Retour de pratique',m,'Faire',q,f||['Écouter sans commenter'],[])}
      function clo(m,ph){return S('Clôture',m,'Dire','3 respirations lentes. « '+ph+' »',['3 respirations lentes ensemble'],['Ne jamais supprimer l\'engagement ni la clôture'])}
      function eng(m,t){return S('Engagement',m,'Faire',t,['Chacun l\'écrit'],[])}
      PARC.push({
        id:'sm-employes',t:'Employés : tenir au travail',pub:'Groupe de 8 à 12 salariés non managers, volontaires',
        desc:'Parcours collectif de 6 ateliers de 2 h sur 12 semaines : récupérer, réguler la pression, poser ses limites, tenir dans la durée (Sprint 40 jours de l\'atelier 3 à l\'atelier 6). En dessous de 6 personnes, pas de restitution de données.',
        units:[
         {id:'sm-e0',kind:'entretien',t:'Échange de cadrage avec l\'entreprise',dur:30,
          obj:'Comprendre la demande, fixer l\'effectif et le calendrier, vérifier les conditions avant de signer.',
          mat:['Les cinq questions au référent client','Calendrier des 12 semaines','Modèle de devis et de convention'],
          prep:['Un « non » aux questions 2 ou 3 impose d\'y réfléchir avant de signer','Devis et convention signés, volontariat confirmé','Envoyer le mail de convocation et le lien de la mesure de départ (WHO-5 et baromètre, anonymes)'],
          steps:[
           S('Demande et calendrier',10,'Faire','Quelle est la demande ? Quel nombre de salariés, quel calendrier, quel référent interne ?',['Un atelier tous les 15 jours'],[]),
           S('Les cinq questions',15,'Faire','Qui est le référent à prévenir en cas de danger, et son numéro direct ? La participation est-elle volontaire et sans trace dans le dossier du salarié ? Un conflit, un licenciement ou une réorganisation est-il en cours ? Les ateliers ont-ils lieu sur le temps de travail ? La salle est-elle fermée, sans passage, avec tables mobiles ?',['Noter les contacts'],['Le parcours ne répare pas une crise sociale']),
           S('Clôture',5,'Dire','Vous recevrez le devis, la convention et la convocation. Rien de nominatif ne sera transmis à l\'entreprise.',['Rappeler le cadre'],[])]},
         at('sm-e1',1,'se situer','Chacun sait où il en est, a un langage commun et choisit un but personnel.',['Livrets','12 cartes thermomètre','Paperchart « règles du groupe »','Stylos'],[
           S('Accueil',10,'Dire','Pendant 12 semaines, vous allez apprendre des gestes simples pour mieux tenir au travail. '+RG,['Tour de table : prénom et un mot, 20 secondes'],[]),
           S('Cadre',10,'Dire','Ce n\'est pas une thérapie. Si vous allez mal, le médecin du travail et votre médecin traitant sont les bons interlocuteurs ; le 3114 répond jour et nuit.',['Montrer le schéma du parcours'],[]),
           S('E1 : thermomètre',15,'Faire','Remplissez votre carte sans nom : quatre curseurs de 0 à 10. Ce n\'est pas un test, c\'est une photo du jour.',['Reporter les moyennes au paperchart'],['Plier la carte, ne rien lire de nominatif']),
           S('Apport 1 : le stress est une réponse utile',15,'Dire','Le stress est la réponse normale du corps à une exigence : le cœur accélère, l\'attention se resserre. Sur quelques heures, c\'est utile. Le problème commence quand la pression dure sans récupération. Ce parcours ne supprime pas la pression : il vous apprend à redescendre et à récupérer. Quand le stress vous a-t-il déjà aidé ?',['Lire l\'apport (3 minutes)','3 réponses, pas plus'],[]),
           pa(),
           S('E2 : ce qui compte',25,'Faire','Choisissez 3 mots dans la liste de 24, puis écrivez une phrase : « Au travail, je veux … ».',['Entourer 6 mots, en barrer 3, classer les 3 restants'],[]),
           S('Duos',20,'Faire','Trois minutes chacun : l\'autre écoute sans répondre. Retour en groupe : qu\'avez-vous entendu chez l\'autre ?',['Duos chronométrés'],[]),
           eng(10,'Écrivez votre but à 12 semaines et planifiez le thermomètre chaque dimanche (2 minutes).'),
           clo(5,'Un geste simple, fait chaque jour, vaut mieux que dix bonnes idées.')]),
         at('sm-e2',2,'récupérer','Protéger le sommeil, couper les écrans, installer trois micro-pauses.',['Fiches E3 à E5','Enceinte','Minuteur'],[
           acc('Donnez-vous un chiffre de 0 à 10 pour votre énergie.'),
           ret(15,'En duos de 3 minutes : qu\'avez-vous fait de votre thermomètre ? Qu\'est-ce qui a été difficile ?'),
           S('Apport 2 : sommeil et attention',15,'Dire','En laboratoire, quelques nuits trop courtes suffisent à baisser l\'attention et à rendre plus irritable. Chez les personnes qui dorment mal, on gagne à couper les écrans avant le coucher et à garder des horaires réguliers. Ce sont des gestes simples ; ils ne remplacent pas un avis médical si le sommeil est durablement perturbé. Combien d\'heures dormez-vous en semaine ?',['Lire l\'apport (3 minutes)','Main levée par tranche, sans détail'],[]),
           S('E3 : journal sommeil et écrans',20,'Faire','Voici le tableau de 7 jours. Remplissez la ligne d\'hier soir.',['Expliquer le tableau'],['Sommeil perturbé depuis plus de 3 semaines : consultation']),
           pa(),
           S('E4 : respiration de transition',15,'Faire','Asseyez-vous, pieds au sol. Inspirez par le nez 4 secondes, expirez 6 secondes. Qu\'avez-vous senti ?',['Guider (script)','3 réponses'],['Vertige ou malaise : arrêt immédiat']),
           S('E5 : micro-pauses',20,'Faire','Écrivez 3 micro-pauses de 60 secondes, avec le moment et le déclencheur.',['Carte micro-pauses'],[]),
           eng(10,'7 jours de journal, 1 coupure d\'écran 30 minutes avant le coucher, 3 micro-pauses.'),
           clo(5,'Dormir est un acte de travail.')]),
         at('sm-e3',3,'réguler la pression','Reconnaître ses signaux de tension, redescendre en 2 à 5 minutes, lancer le Sprint 40 jours.',['Fiches E6 et E7','Courbe de pression en grand format','Cartes d\'engagement'],[
           acc('Chiffre de la semaine sur la tension, de 0 à 10.'),
           ret(20,'Lisez à voix haute une seule ligne de votre journal sommeil, sans comparaison.',['Noter les obstacles au paperchart']),
           S('Apport 3 : la courbe de pression',15,'Dire','La pression n\'est pas l\'ennemie. Trop faible, on s\'ennuie ; en zone équilibrée, on est au meilleur ; trop forte et trop longue, on s\'épuise. Le but n\'est pas de supprimer la pression mais de revenir dans la bonne zone.',['Montrer la courbe (schéma qualitatif, sans valeurs chiffrées)'],[]),
           S('Mes signaux',15,'Faire','Remplissez votre tableau personnel : 3 signaux du corps, 3 pensées, 3 comportements quand la tension monte.',['Travail individuel'],[]),
           pa(),
           S('E6 : ancrage 5-4-3-2-1',20,'Faire','Regardez autour de vous. Nous allons faire un ancrage de 10 minutes, puis un duo de debrief.',['Guider l\'ancrage (script)','Duo de 2 minutes chacun : qu\'est-ce qui a changé dans mon corps ?'],[]),
           S('E7 : plan 40 jours',20,'Faire','Choisissez 3 engagements dans la liste, écrivez-les sur la carte et fixez la date de fin : l\'atelier 6.',['Respiration, micro-pauses, écran coupé, thermomètre du dimanche, une demande faite, un binôme'],['Deux semaines « pas fait » de suite : réduire de moitié, pas abandonner']),
           clo(10,'Redescendre, c\'est une compétence, pas un trait de caractère.')]),
         at('sm-e4',4,'agir sur ce qui dépend de moi','Distinguer ce qu\'on peut changer de ce qu\'on subit, et préparer une demande concrète.',['Fiches E8 et E9','Post-its de 3 couleurs','Paperchart des trois cercles'],[
           acc('Chiffre de la semaine sur la charge de travail, de 0 à 10.'),
           ret(15,'Cochez votre carte 40 jours devant le groupe : fait, à moitié, pas fait. Pas fait est une information.',['Aucun jugement']),
           S('Apport 4 : trois cercles',15,'Dire','La charge de travail est d\'abord un sujet collectif : l\'employeur a le devoir de prévenir les risques pour la santé de ses salariés. Ici, on ne résout pas l\'organisation. On apprend à distinguer ce qui dépend de vous, ce que vous pouvez demander et ce qui relève de l\'entreprise, pour porter la bonne demande à la bonne personne.',['Dessiner les 3 cercles au paperchart'],[]),
           S('E8 : cercles d\'influence',25,'Faire','Placez 8 sources de tension sur les 3 cercles : je décide, j\'influence, je subis.',['Une action de moins de 10 minutes pour un post-it du cercle central'],[]),
           pa(),
           S('E9 : carte de ma charge',25,'Faire','Listez 10 tâches, triez-les en 4 colonnes : garder, déléguer, négocier, arrêter. Choisissez une seule tâche à négocier.',['Estimer le temps par semaine'],[]),
           S('Préparer sa demande',12,'Faire','Une phrase en 3 temps : voilà ce que je constate, voilà ce que ça produit, voilà ce que je propose.',['Chacun l\'écrit'],['Si harcèlement ou pressions répétées : orienter vers le médecin du travail et les représentants du personnel']),
           clo(8,'Je ne change pas tout, je change une chose.')]),
         at('sm-e5',5,'poser ses limites et s\'appuyer','Dire non sans conflit, demander de l\'aide, installer un binôme de soutien.',['Fiches E10 et E11','Cartes de scènes','Chronomètre'],[
           acc('Chiffre de la semaine sur le soutien perçu, de 0 à 10.'),
           ret(15,'Qui a fait sa demande ? Un retour par personne volontaire, 30 secondes.'),
           S('Apport 5 : demander de l\'aide',15,'Dire','Beaucoup de gens attendent d\'aller très mal pour demander de l\'aide. Demander tôt, c\'est plus simple pour tout le monde. Un binôme, c\'est deux personnes qui se donnent 10 minutes par semaine pour parler de ce qui va et de ce qui ne va pas. Qu\'est-ce qui vous retient de demander ?',['Lire l\'apport','3 réponses'],[]),
           S('E10 : savoir dire non',30,'Jouer','En trinômes : émetteur, receveur, observateur. Trois tours de 8 minutes, les rôles tournent.',['Formule : « Je comprends que … », « Je ne peux pas … », « Je peux … »','Le receveur insiste une fois'],['Situations fictives seulement']),
           pa(),
           S('E11 : binôme de soutien',20,'Faire','Chaque binôme signe un contrat de 3 lignes : fréquence, durée, règle de confidentialité.',['Binômes volontaires des deux côtés'],[]),
           S('Ajustement',12,'Faire','Relisez vos 3 engagements et modifiez-en un si besoin.',['Travail individuel'],[]),
           clo(8,'Dire non à une chose, c\'est dire oui à une autre.')]),
         at('sm-e6',6,'tenir dans la durée','Faire le bilan des 40 jours, mesurer, garder trois gestes pour la suite.',['Fiche E12','Cartes thermomètre','Enveloppes','Livret final'],[
           acc('Chiffre de la semaine sur l\'énergie, de 0 à 10.'),
           S('E12 : bilan des 40 jours',20,'Faire','Remplissez la fiche : ce qui a tenu, ce qui a lâché, pourquoi. Puis partagez en duo.',['Compter les semaines « fait » par engagement'],[]),
           S('Mesure de fin',20,'Faire','Nouvelle carte thermomètre anonyme.',['Reporter les moyennes sous celles de l\'atelier 1 au paperchart','Questionnaire de fin en ligne : WHO-5, satisfaction'],['Ne jamais commenter un score individuel']),
           pa(),
           S('Plan de maintien',25,'Faire','Gardez 3 gestes, 1 déclencheur et 1 rappel (alarme, post-it, binôme).',['Travail individuel'],[]),
           S('Lettre à moi dans 3 mois',20,'Faire','Écrivez une lettre à vous-même, mettez-la sous enveloppe. Je l\'enverrai par courrier à la date.',['Noter l\'adresse, ne la garder que jusqu\'à l\'envoi'],['Détruire l\'adresse après envoi']),
           S('Ce que je garde',10,'Faire','Une phrase par personne.',['Tour de table'],[]),
           S('Clôture',5,'Dire','3 respirations. Vous avez les gestes ; la suite vous appartient. Remise du livret.',['Remettre le livret'],[])]),
         {id:'sm-er',kind:'entretien',t:'Restitution à la direction',dur:60,
          obj:'Présenter un bilan collectif anonymisé et recueillir les décisions de la direction.',
          mat:['Moyennes début et fin','Trois thèmes remontés','Trois recommandations issues des cercles d\'influence'],
          prep:['Aucune restitution sous 6 répondants','Seules les moyennes de groupe et le taux de présence global sont communiqués','Ne jamais dire que le parcours a « fait baisser le stress » : écarts mesurés sur un groupe, sans groupe témoin'],
          steps:[
           S('Rappel du cadre',5,'Dire','Parcours, confidentialité, nombre de participants.',['Rappeler que l\'animation n\'est pas couverte par le secret professionnel'],[]),
           S('Résultats',15,'Faire','Moyennes début et fin (WHO-5, thermomètre), taux de pratique, satisfaction.',['Présenter des écarts de groupe'],['Aucune donnée individuelle']),
           S('Thèmes remontés',15,'Faire','Trois thèmes d\'organisation cités par le groupe.',['Sans nom ni service si moins de 6'],[]),
           S('Recommandations',15,'Faire','Trois pistes concrètes pour l\'entreprise, issues des cercles d\'influence.',['Distinguer ce qui relève de la direction'],['Aucune garantie de résultat']),
           S('Questions',10,'Faire','Quelles questions avez-vous ?',['Refuser toute demande de noms ou de propos'],['La direction ne reçoit que les chiffres de groupe et le taux de présence'])]}
        ]});
      function mk(a){return {id:a[0],t:a[1],u:a[2],s:[{p:'En une phrase : '+a[3]},{p:'Mode d\'emploi : '+a[4].map(function(x,i){return (i+1)+'. '+x}).join(' ')},{p:'Quand l\'utiliser : '+a[5]+' Ce que ça ne remplace pas : '+a[6]+' Variante : '+a[7]},{p:'Défi 7 jours : '+a[8]+' · '+a[9]},{lines:[['Mes notes',4]]}]}}
      FICHES.push.apply(FICHES,[
       ['sm-ee1','E1 · Thermomètre',['sm-e1'],'Quatre chiffres, une photo du jour, pour savoir où l\'on en est avant d\'agir.',['Note de 0 à 10 : énergie, tension, qualité du sommeil, envie d\'aller au travail.','Souligne le chiffre le plus éloigné de 5.','Écris une cause possible en 5 mots maximum.','Plie la carte ; le coach ne lit rien de nominatif.'],'Chaque dimanche soir, 2 minutes, et au début de chaque atelier.','Un avis médical : un chiffre bas durable mérite d\'en parler à un professionnel.','Le faire le vendredi soir et comparer au dimanche.','Remplir la carte chaque soir, sans rien changer d\'autre.','Un chiffre, une cause.'],
       ['sm-ee2','E2 · Ce qui compte',['sm-e1'],'Trois mots choisis dans une liste pour retrouver ce qui donne envie de venir travailler.',['Lis la liste de 24 mots (voir la fiche « Liste des 24 mots »).','Entoure-en 6, puis barre-en 3.','Classe les 3 restants.','Écris : « Au travail, je veux … », une phrase.','Dis-la à voix haute à ton binôme.'],'Quand le travail semble sans sens, ou avant une discussion sur son poste.','Un entretien de carrière ou un accompagnement individuel.','Choisir les 3 mots que l\'on voudrait voir chez son équipe.','Chaque soir, noter un moment où l\'un des trois mots a été vrai.','Trois mots valent mieux que vingt idées.'],
       ['sm-ee3','E3 · Journal sommeil et écrans',['sm-e2'],'Sept lignes pour voir ce qui abîme vraiment ses nuits.',['Chaque matin : heure du coucher, heure du lever, qualité de 0 à 10.','Chaque soir : heure du dernier écran, café après 15 h (oui ou non).','Au bout de 7 jours, souligne le lien le plus net.','Choisis une seule modification.'],'Pendant les 7 jours qui suivent l\'atelier 2, puis au besoin.','Une consultation si l\'on dort mal depuis plus de 3 semaines.','Impliquer un proche qui note aussi ses heures d\'écran.','Écran coupé 30 minutes avant le coucher, chaque soir.','Mesurer avant de corriger.'],
       ['sm-ee4','E4 · Respiration de transition',['sm-e2'],'Cinq minutes de respiration lente pour passer d\'une tâche à l\'autre ou calmer la tension.',['Assis, pieds au sol, épaules relâchées.','Inspire par le nez 4 secondes, expire 6 secondes par la bouche.','Continue 5 minutes, ou 10 cycles si tu es pressé.','Note la tension avant et après, de 0 à 10.'],'Avant une réunion difficile, après un mail qui a irrité, en fin de journée avant de rentrer.','Un suivi en cas d\'anxiété qui envahit le quotidien. À arrêter en cas de vertige.','Expirer 8 secondes quand la tension est très forte.','Une respiration de transition par jour, toujours au même moment.','Expirer plus longtemps qu\'inspirer.'],
       ['sm-ee5','E5 · Micro-pauses',['sm-e2'],'Trois pauses de 60 secondes, planifiées, pour que la fatigue ne s\'accumule pas.',['Choisis 3 moments : matin, avant le déjeuner, milieu d\'après-midi.','Pour chacun, définis un déclencheur (finir un mail, se lever pour un café).','Pendant 60 secondes : écrans fermés, regard au loin, épaules relâchées.','Coche chaque pause tenue sur la carte.'],'Tous les jours, sans attendre d\'être fatigué.','Une vraie pause déjeuner ni des congés.','Pause marchée de 5 minutes une fois par jour.','3 pauses cochées par jour pendant 7 jours.','Une pause tenue vaut mieux que trois bien prévues.'],
       ['sm-ee6','E6 · Ancrage 5-4-3-2-1',['sm-e3'],'Ramener l\'attention au présent par les cinq sens quand la tension monte.',['Nomme 5 choses que tu vois.','Nomme 4 choses que tu touches ou sens sur ton corps.','Nomme 3 sons.','Nomme 2 odeurs.','Nomme 1 goût, puis fais 3 respirations lentes.'],'Avant une prise de parole, après une mauvaise nouvelle, quand les pensées tournent.','Un suivi en cas d\'attaques de panique répétées.','Version silencieuse de 1 minute, yeux ouverts, en réunion.','L\'utiliser une fois par jour au moment de plus forte tension.','Revenir ici, maintenant.'],
       ['sm-ee7','E7 · Plan 40 jours',['sm-e3'],'Trois engagements simples, une date de fin, un suivi hebdomadaire.',['Choisis 3 engagements dans la liste : respiration quotidienne (E4), 3 micro-pauses (E5), écran coupé avant le coucher (E3), thermomètre du dimanche (E1), une demande faite (E8), un binôme hebdomadaire (E11).','Écris pour chacun : quoi, quand, combien de fois par semaine.','Note la date de fin : l\'atelier 6.','Chaque semaine, coche : fait, à moitié, pas fait.','Si deux semaines de suite sont « pas fait », réduis l\'engagement de moitié, ne l\'abandonne pas.'],'De l\'atelier 3 à l\'atelier 6.','Un suivi individuel si les engagements deviennent une source de pression supplémentaire.','Engagements à deux avec son binôme.','Tenir les 3 engagements la première semaine, même à minima.','Trois engagements tenus valent mieux que dix.'],
       ['sm-ee8','E8 · Cercles d\'influence',['sm-e4'],'Trier ce qui préoccupe en trois cercles pour agir là où c\'est possible.',['Dessine 3 cercles : je décide, j\'influence, je subis.','Écris 8 sources de tension sur 8 post-its.','Place chaque post-it dans un cercle.','Pour un post-it du cercle central, écris la première action de moins de 10 minutes.','Pour un post-it du cercle « j\'influence », écris à qui tu peux en parler.'],'Quand tout semble pesé et flou, avant de rédiger une demande.','Une démarche auprès de la direction ou des représentants du personnel quand la source de tension est organisationnelle.','Refaire l\'exercice à l\'échelle de l\'équipe.','Agir sur un post-it du cercle central chaque jour.','D\'abord ce qui dépend de moi.'],
       ['sm-ee9','E9 · Carte de ma charge',['sm-e4'],'Voir sa charge sur une page pour la négocier avec des faits.',['Liste 10 tâches ou missions de ta semaine.','Classe-les : garder, déléguer, négocier, arrêter.','Estime pour chacune le temps par semaine, en heures.','Choisis une seule tâche à négocier.','Écris la demande en 3 temps : ce que je constate, ce que ça produit, ce que je propose.'],'Avant un entretien avec son responsable, ou quand la charge déborde depuis plus de 2 semaines.','Une révision de l\'organisation du travail, qui relève de l\'employeur.','La remplir pendant 3 semaines et comparer.','Noter chaque soir le temps passé sur la tâche la plus envahissante.','Une demande, trois phrases, des faits.'],
       ['sm-ee10','E10 · Savoir dire non',['sm-e5'],'Refuser clairement, sans s\'excuser et sans attaquer, en proposant une alternative.',['Formule en 3 temps : « Je comprends que … », « Je ne peux pas … », « Je peux … ».','Entraîne-toi à voix haute en trinôme : émetteur, receveur, observateur.','Le receveur insiste une fois ; l\'émetteur répète sa phrase sans l\'allonger.','L\'observateur note : ton, regard, longueur de la phrase.','Change de rôle à chaque tour de 8 minutes.'],'Avant une réunion où l\'on sait qu\'une demande va tomber.','Une aide face à du harcèlement ou des pressions répétées, qui relèvent du médecin du travail et des représentants du personnel.','Répondre « Je reviens vers vous à [heure] » pour gagner du temps.','Dire un non ou un « pas maintenant » par jour, sur un sujet mineur.','Un non clair vaut mieux qu\'un oui rancunier.'],
       ['sm-ee11','E11 · Binôme de soutien',['sm-e5'],'Dix minutes par semaine avec un collègue pour dire ce qui va et ce qui ne va pas.',['Choisis un binôme dans le groupe, volontaire des deux côtés.','Signez le contrat : jour et heure fixes, 10 minutes, ce qui est dit reste entre vous.','Chacun parle 4 minutes sans être interrompu : une chose qui va, une chose qui pèse.','L\'autre reformule en une phrase, sans conseil.','Les 2 minutes restantes : un geste du Plan 40 jours à tenir.'],'Chaque semaine, du premier jour de l\'atelier 5 jusqu\'à l\'atelier 6 et après.','Un professionnel ; si l\'un des deux va très mal, l\'autre l\'invite à consulter et peut appeler le 3114.','Un appel de 10 minutes si les horaires ne coïncident pas.','Tenir le premier rendez-vous de la semaine.','Écouter sans réparer.'],
       ['sm-ee12','E12 · Bilan des 40 jours',['sm-e6'],'Regarder ce qui a tenu, ce qui a lâché et pourquoi, pour garder l\'essentiel.',['Relis ta carte 40 jours : combien de semaines « fait » par engagement ?','Écris ce qui a le plus aidé et ce qui a été le plus dur.','Compare ton thermomètre de début et de fin.','Choisis 3 gestes à garder, 1 déclencheur, 1 rappel.','Écris la lettre à toi dans 3 mois : ce que je veux avoir gardé.'],'Atelier 6, puis à chaque changement important de poste ou de rythme.','Un accompagnement individuel si la tension reste haute.','Refaire le bilan seul après 3 mois avec la lettre.','Tenir seul, sans rappel du groupe, les 3 gestes gardés.','Garder peu, tenir longtemps.']
      ].map(mk));
      FICHES.push(
       {id:'sm-ethermo',t:'Carte thermomètre (E1)',u:['sm-e1','sm-e6'],s:[
        {cols:['Curseur','0 à 10'],rows:4},{p:'Lignes : énergie, tension, qualité du sommeil, envie d\'aller au travail. Carte sans nom.'}]},
       {id:'sm-esommeil',t:'Journal sommeil et écrans : tableau (E3)',u:['sm-e2'],s:[
        {cols:['Jour','Coucher','Lever','Qualité (0 à 10)','Dernier écran','Café après 15 h'],rows:7}]},
       {id:'sm-eplan40',t:'Carte plan 40 jours (E7)',u:['sm-e3','sm-e6'],s:[
        {cols:['Engagement','Quoi, quand, combien','S1','S2','S3','S4','S5','S6'],rows:3},{p:'Légende : fait, à moitié, pas fait.'}]},
       {id:'sm-emicro',t:'Carte micro-pauses (E5)',u:['sm-e2'],s:[
        {cols:['Moment','Déclencheur','Lu','Ma','Me','Je','Ve'],rows:3},{p:'Lignes : matin, avant déjeuner, après-midi.'}]},
       {id:'sm-emots',t:'Liste des 24 mots (E2)',u:['sm-e1'],s:[
        {p:'autonomie · reconnaissance · apprendre · équipe · calme · utilité · sécurité · créativité · justice · progression · humour · maîtrise · confiance · équilibre · défi · respect · liberté · entraide · clarté · rythme · qualité · responsabilité · plaisir · stabilité'},{lines:[['Au travail, je veux …',2]]}]},
       {id:'sm-ebinome',t:'Contrat de binôme (E11)',u:['sm-e5'],s:[
        {p:'Nous, ______ et ______, nous nous retrouvons chaque ______ à ______, 10 minutes. Nous parlons chacun 4 minutes, l\'autre reformule sans conseil. Ce qui est dit reste entre nous, sauf danger pour la personne. Si l\'un de nous va très mal, l\'autre l\'invite à consulter.'},{lines:[['Signatures',2]]}]},
       {id:'sm-escripts',t:'Scripts du coach : respiration et ancrage',u:['sm-e2','sm-e3'],s:[
        {p:'Respiration de transition (5 minutes, voix lente, pauses de 3 secondes) : « Asseyez-vous, pieds au sol, mains sur les cuisses. Fermez les yeux ou fixez un point. Inspirez par le nez, 4 secondes. Expirez doucement par la bouche, 6 secondes. [Répéter 10 fois en comptant avec eux.] Si une pensée arrive, laissez-la passer et revenez au souffle. Pour terminer : deux respirations normales, bougez les doigts, ouvrez les yeux. » Au retour : « De 0 à 10, où en est votre tension ? » Tout vertige ou malaise : arrêt immédiat.'},
        {p:'Ancrage 5-4-3-2-1 (10 minutes) : « Regardez autour de vous. Nommez dans votre tête 5 choses que vous voyez. [pause 15 s] Sentez 4 points de contact : pieds, dos, mains, vêtements. [15 s] Écoutez 3 sons, le plus proche puis le plus lointain. [15 s] Trouvez 2 odeurs, même faibles. [10 s] Un goût dans la bouche. [10 s] Trois respirations lentes. [30 s] Ouvrez les yeux quand vous êtes prêts. » Puis duo de 2 minutes chacun : « Qu\'est-ce qui a changé dans mon corps ? »'}]},
       {id:'sm-ebilan',t:'Fiche de bilan d\'atelier (coach)',u:['sm-e1','sm-e2','sm-e3','sm-e4','sm-e5','sm-e6'],s:[
        {lines:[['Atelier, date, présents',1],['Horaires tenus (oui, non, écart)',1],['Exercices faits, exercices sautés',2],['Chiffre moyen énergie, tension',1],['Difficultés évoquées (thèmes, sans nom)',2],['Niveau d\'alerte déclenché (0, 1, 2, 3)',1],['À améliorer pour le prochain groupe',2]]}]}
      );
    })();
    (function(){
      var CADC='Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel. Parole libre, confidentialité entre participants, et la direction ne recevra que le livrable que nous aurons écrit ensemble.';
      PARC.push({
        id:'sm-cadrage',t:'Journée de cadrage : valeurs et parties prenantes',pub:'Comité de direction, 4 à 10 membres',
        desc:'Une journée pour aligner la gouvernance sur les valeurs qui font avancer l\'entreprise et sur ce qu\'attendent les parties prenantes, puis traiter la pression de la décision. Livrable : la Boussole stratégique.',
        units:[{id:'sm-c',kind:'atelier',t:'Journée de cadrage (comité de direction)',dur:420,
          obj:'Aligner le comité sur 3 à 5 valeurs non négociables, les critères de ses parties prenantes et des règles d\'arbitrage.',
          mat:['Paperchart','Post-its','Feuilles A3','Minuteur','Modèle de Boussole stratégique imprimé','Cartes thermomètre'],
          prep:['4 à 10 membres du comité de direction','Salle fermée, sans passage','Devis signé et acompte reçu','Relire la fiche « Cas de sortie »','Faire relire la Boussole au comité avant de la remettre'],
          steps:[
           S('Accueil, règles et thermomètre du comité',30,'Dire',CADC,['Règles : confidentialité, parole libre','Thermomètre du comité, anonyme'],['Aucun compte rendu nominatif']),
           S('Identité : réflexion individuelle',15,'Faire','Quelles valeurs font avancer cette entreprise, selon vous ? Écrivez-les seul.',['Silence, travail individuel'],[]),
           S('Identité : sous-groupes de 3',30,'Faire','En sous-groupes de 3, mettez en commun et retenez vos valeurs.',['Chaque sous-groupe garde 5 valeurs'],[]),
           S('Identité : consensus sur 3 à 5 valeurs non négociables',90,'Faire','Mettons en commun et cherchons le consensus sur 3 à 5 valeurs non négociables.',['Écrire au paperchart','Chercher le consensus, pas le vote'],['Ne pas trancher à la place du comité']),
           S('Reformuler chaque valeur en comportement observable',15,'Faire','Pour chaque valeur : quel comportement observable la montre ?',['Un comportement par valeur'],[]),
           S('Parties prenantes : cartographie',60,'Faire','Cartographiez les acteurs clés : clients, actionnaires, équipes, partenaires externes.',['Un acteur par post-it'],[]),
           S('Parties prenantes : critères de satisfaction mutuelle',60,'Faire','Exercice de décentrage : pour chaque acteur, définissez 5 à 7 critères de satisfaction mutuelle.',['Se mettre à la place de l\'autre'],[]),
           PA(),
           S('Tenir la pression de la décision : respiration lente',5,'Faire','Asseyez-vous, dos droit, pieds au sol. Inspirez par le nez en comptant jusqu\'à cinq, expirez doucement par la bouche en comptant jusqu\'à cinq. Cinq minutes.',['Guider la respiration lente avant un arbitrage'],['Ne pas promettre d\'effet']),
           S('Pré-mortem d\'une décision à venir',45,'Faire','Imaginons que cette décision a échoué dans un an : qu\'est-ce qui s\'est passé ?',['Lister les causes, puis les parades'],['Une décision réelle, sans nom de salarié']),
           S('Règle de sommeil et de pauses du comité',25,'Faire','Quelle règle de sommeil et de pauses se donne le comité ?',['Une règle écrite, applicable'],[]),
           S('Boussole, engagements et clôture',30,'Faire','Rédigeons la Boussole : valeurs motrices et comportements, critères par partie prenante, cinq règles d\'arbitrage, date de révision à 6 mois.',['Remplir le modèle','Un engagement par membre','Thermomètre final'],['Livrable remis au comité seulement'])]}]});
      PARC.push({
        id:'sm-sprint',t:'Sprint 40 jours (équipe ou service)',pub:'Une équipe ou un service, jusqu\'à 15 personnes',
        desc:'Offre d\'entrée : une journée de 7 h, puis un point d\'1 h en visio à J+20 et un bilan d\'1 h à J+40. Auto-diagnostic des réussites, résolution des irritants, engagements à 40 jours sans budget lourd.',
        units:[
         {id:'sm-sp1',kind:'atelier',t:'Journée Sprint 40 jours',dur:420,
          obj:'Responsabiliser le terrain par l\'auto-diagnostic et des victoires rapides, avec des engagements concrets à 40 jours.',
          mat:['Paperchart','Post-its','Gommettes','Minuteur','Cartes thermomètre','Tableau d\'engagements imprimé'],
          prep:['Jusqu\'à 15 personnes','Volontariat confirmé, sans trace dans le dossier','Le manager sera présent à la restitution du sens, il ne note pas les propos','Relire la fiche « Cas de sortie »'],
          steps:[
           S('Alignement et sens',60,'Dire',CADC+' Le manager va restituer la vision et les priorités.',['Le manager restitue la vision et les priorités en 10 minutes','Thermomètre anonyme','Chacun écrit ce que cela change pour lui, puis mise en commun'],['Aucun propos nominatif remonté']),
           PA(),
           S('Énergie : respiration et ce qui fatigue',30,'Faire','Asseyez-vous, dos droit, pieds au sol. Inspirez en comptant jusqu\'à cinq, expirez en comptant jusqu\'à cinq. Puis : qu\'est-ce qui fatigue vraiment l\'équipe ?',['Respiration de transition','Vote par gommettes'],[]),
           S('Auto-diagnostic des réussites',75,'Faire','On part de ce qui marche. Notez 3 choses qui fonctionnent dans l\'équipe, et pourquoi.',['Regroupement','L\'équipe choisit 3 réussites à protéger'],['Fierté collective']),
           S('Résolution des irritants',105,'Faire','Chacun écrit un point de friction concret : fait, contexte, effet. Nous regroupons par thèmes, puis chaque thème devient une piste : qui, quoi, pour quand.',['Regrouper par thèmes','Une piste par thème'],['Rester sur les faits, pas sur les personnes']),
           PA(),
           S('Engagements à 40 jours',105,'Faire','Choisissons 3 à 5 actions sans budget lourd, avec un responsable, une date et un indicateur.',['Écrire le tableau d\'engagements','Pré-mortem de 20 minutes : qu\'est-ce qui pourrait les faire échouer ?'],['Actions réalisables sans budget lourd']),
           S('Clôture',15,'Dire','Thermomètre final et un geste par personne.',['Un geste par personne'],[])]},
         {id:'sm-sp2',kind:'entretien',t:'Point à J+20 en visio',dur:60,
          obj:'Faire le point sur l\'avancement du tableau et les obstacles.',
          mat:['Tableau d\'engagements','Visio'],prep:['Visio testée'],
          steps:[
           S('Avancement du tableau',30,'Faire','Où en est chaque engagement : fait, à moitié, pas fait ?',['Reprendre le tableau ligne par ligne'],['Pas fait est une information']),
           S('Obstacles',20,'Faire','Qu\'est-ce qui freine ? Que fait-on ?',['Ajuster responsable ou date'],[]),
           S('Clôture',10,'Dire','Une phrase chacun pour la suite.',['Date du bilan à J+40'],[])]},
         {id:'sm-sp3',kind:'entretien',t:'Bilan à J+40 en visio',dur:60,
          obj:'Mesurer, faire le bilan des engagements et décider de la suite.',
          mat:['Tableau d\'engagements','Cartes thermomètre','Visio'],prep:['Prévoir le point d\'équipe hebdomadaire de 15 minutes animé par le manager'],
          steps:[
           S('Thermomètre',15,'Faire','Refaisons le thermomètre, anonymement, pour comparer avec la journée.',['Moyennes seulement'],['Ne pas dire que le sprint a fait baisser le stress']),
           S('Engagements tenus',25,'Faire','Quels engagements sont tenus ? Lesquels ont lâché, pourquoi ?',['Bilan ligne par ligne'],[]),
           S('La suite',20,'Faire','Que garde-t-on ? Le manager anime désormais un point d\'équipe de 15 minutes par semaine sur le tableau, et peut refaire le processus seul avec sa trame : sens, acquis, irritants, priorités.',['Fixer le jour du point hebdomadaire'],[])]}
        ]});
      FICHES.push(
       {id:'sm-boussole',t:'Boussole stratégique (une page)',u:['sm-c'],s:[
        {lines:[['Notre raison d\'être (une phrase)',2],['Nos 3 à 5 valeurs motrices, chacune avec un comportement observable',6],['Nos parties prenantes et 5 à 7 critères de satisfaction chacune',6],['Nos cinq règles d\'arbitrage',5],['Ce qu\'on ne sacrifie jamais',2],['Date de révision (6 mois)',1]]}]},
       {id:'sm-ptiers',t:'Parties prenantes et critères de satisfaction',u:['sm-c'],s:[
        {cols:['Acteur (client, actionnaire, équipe, partenaire)','5 à 7 critères de satisfaction mutuelle'],rows:6}]},
       {id:'sm-premortem',t:'Pré-mortem d\'une décision',u:['sm-c','sm-sp1'],s:[
        {p:'La décision a échoué dans un an. Qu\'est-ce qui s\'est passé ?'},
        {lines:[['Décision à venir',2],['Causes possibles d\'échec',5],['Parades',4]]}]},
       {id:'sm-reussites',t:'Inventaire des réussites (S2)',u:['sm-sp1'],s:[
        {cols:['Ce qui fonctionne','Pourquoi ça marche'],rows:3},{lines:[['Les 3 réussites à protéger',3]]}]},
       {id:'sm-irritants',t:'Irritants vers pistes (S3)',u:['sm-sp1'],s:[
        {lines:[['Mon point de friction : fait, contexte, effet',4]]},
        {cols:['Thème','Piste','Qui','Quoi','Pour quand'],rows:5}]},
       {id:'sm-tableau40',t:'Tableau d\'engagements à 40 jours (S4)',u:['sm-sp1','sm-sp2','sm-sp3'],s:[
        {cols:['Action','Responsable','Date','Indicateur','Fait, à moitié, pas fait'],rows:5},
        {lines:[['Risques d\'échec repérés au pré-mortem',3]]}]},
       {id:'sm-carte4',t:'Carte d\'équipe (4 cadrans)',u:['sm-sp1'],s:[
        {cols:['Satisfait','Frustré'],rows:4},
        {p:'Proactif : moteurs (valoriser, confier) · énergiques mais irrités (écouter, lever l\'obstacle). Passif : tranquilles (engager, donner un rôle) · en retrait (traiter le signal faible, entretien individuel). Point de départ, non validé scientifiquement, jamais une étiquette.'}]}
      );
    })();
    (function(){
      var CADE='Je suis ici comme coach et formateur, pas comme psychologue en séance : cet échange n\'est pas couvert par le secret professionnel. Je ne rapporterai rien de nominatif à la direction : seulement des constats d\'ensemble, jamais sous 6 personnes. Vous restez libre de ne pas répondre.';
      PARC.push({
        id:'sm-diagnostic',t:'Diagnostic initial (0,5 jour)',pub:'Direction ou RH, avant de choisir un programme',
        desc:'Offre d\'entrée : entretien avec la direction, 3 à 5 entretiens courts avec des salariés volontaires, thermomètre anonyme, restitution à la direction. Aide à choisir le programme adapté. Ni soin, ni diagnostic médical, aucune donnée nominative transmise.',
        units:[
         {id:'sm-dg1',kind:'entretien',t:'Entretien avec la direction',dur:60,
          obj:'Comprendre la demande et le contexte, vérifier les conditions et préparer le thermomètre anonyme et les entretiens.',
          mat:['Les cinq questions au référent client','Thermomètre anonyme et baromètre d\'équipe (fiche)','Calendrier'],
          prep:['Un « non » au volontariat ou une crise sociale en cours impose d\'y réfléchir avant de poursuivre','Prévoir 3 à 5 salariés volontaires, choisis par eux et non désignés','Relire la fiche « Cas de sortie »'],
          steps:[
           S('Demande et contexte',20,'Faire','Qu\'est-ce qui vous amène ? Qu\'est-ce qui a changé récemment : arrêts, départs, tensions, réorganisation ?',['Noter les faits, pas les personnes','Ne pas chercher de coupable'],['Ne pas promettre de résultat']),
           S('Les cinq questions',15,'Faire','Qui est le référent à prévenir en cas de danger, et son numéro direct ? La participation est-elle volontaire et sans trace dans le dossier ? Une réorganisation, un plan social ou un conflit ouvert est-il en cours ? Qui reçoit les managers et les salariés lorsqu\'on les oriente ? Les entretiens peuvent-ils avoir lieu sur le temps de travail, dans une pièce fermée ?',['Noter les contacts'],['Le diagnostic ne répare pas une crise sociale']),
           S('Cadre et règles',15,'Dire','Je ne transmets rien de nominatif : seulement des constats d\'ensemble, et seulement si au moins 6 personnes ont répondu. Les salariés rencontrés sont volontaires et le savent. Je ne mène ni enquête, ni audit de personnes, ni évaluation de managers.',['Faire valider par écrit le périmètre'],['Refuser toute demande de noms']),
           S('Thermomètre anonyme et calendrier',10,'Faire','Voici le thermomètre anonyme : énergie, tension, sommeil, envie d\'aller au travail, et trois questions de baromètre. Quand l\'envoie-t-on, à qui ?',['Fixer la date d\'envoi et la date de restitution'],[])]},
         {id:'sm-dg2',kind:'entretien',per:1,t:'Entretien court avec un salarié volontaire',dur:20,
          obj:'Recueillir, sans note nominative, ce qui fonctionne et ce qui pèse dans le travail.',
          mat:['Guide d\'entretien (fiche)','Feuille blanche'],
          prep:['À répéter pour 3 à 5 salariés, chacun reçu de la même façon','Salle fermée','Relire la fiche « Cas de sortie »'],
          steps:[
           S('Cadre',3,'Dire',CADE,['Rappeler que la personne peut arrêter à tout moment'],[]),
           S('Ce qui fonctionne',5,'Faire','Qu\'est-ce qui marche bien dans votre travail et dans l\'équipe ?',['Noter des thèmes, sans nom'],[]),
           S('Ce qui pèse',7,'Faire','Qu\'est-ce qui pèse, concrètement : charge, interruptions, clarté, relations, reconnaissance ?',['Faits observables seulement','Si harcèlement ou détresse : ne pas poursuivre le recueil, orienter, voir Cas de sortie'],['Ne pas conclure, ne pas enquêter']),
           S('Ce qui aiderait',3,'Faire','Si vous pouviez changer une chose, laquelle ?',['Une phrase'],[]),
           S('Clôture',2,'Dire','Merci. Ce que vous avez dit ne sera repris que sous forme de thème d\'ensemble, sans nom.',['Rappeler les relais'],[])]},
         {id:'sm-dg3',kind:'entretien',t:'Restitution du diagnostic à la direction',dur:60,
          obj:'Présenter des constats d\'ensemble anonymisés et orienter vers le programme adapté.',
          mat:['Moyennes du thermomètre et du baromètre','Thèmes recueillis','Programmes proposés'],
          prep:['Aucune restitution sous 6 répondants','Seules des moyennes et des thèmes d\'ensemble sont communiqués','Ne jamais présenter ces constats comme un diagnostic médical ni comme une évaluation des personnes'],
          steps:[
           S('Rappel du cadre',5,'Dire','Ce que j\'ai fait, ce que je ne fais pas, nombre de répondants.',['Rappeler que l\'animation n\'est pas couverte par le secret professionnel'],[]),
           S('Résultats du thermomètre',15,'Faire','Voici les moyennes du groupe : énergie, tension, sommeil, envie, et le baromètre d\'équipe.',['Présenter des moyennes, pas des cas'],['Aucune donnée individuelle']),
           S('Thèmes recueillis',15,'Faire','Voici trois thèmes d\'ensemble ressortis des entretiens : ce qui fonctionne, ce qui pèse.',['Sans nom ni service si moins de 6'],[]),
           S('Programme proposé',15,'Faire','Selon ce que nous avons vu, je propose le programme qui répond le mieux : dirigeants, managers, employés, cadrage ou Sprint 40 jours.',['Chiffrer à partir de la grille','Aucune promesse de retour sur investissement'],['Les études montrent des effets réels mais modestes']),
           S('Décisions',10,'Faire','Quelles décisions la direction prend-elle ?',['Noter décision, date, responsable'],[])]}
        ]});
      FICHES.push(
       {id:'sm-dgtherm',t:'Thermomètre anonyme et baromètre d\'équipe',u:['sm-dg1'],s:[
        {p:'Carte sans nom. Thermomètre : énergie, tension, qualité du sommeil, envie d\'aller au travail, de 0 à 10. Baromètre d\'équipe (outil maison, 1 à 5) : je sais ce qu\'on attend de moi ; je peux dire quand quelque chose ne va pas ; j\'ai le temps et les moyens de bien faire mon travail.'},
        {cols:['Curseur','0 à 10 ou 1 à 5'],rows:7}]},
       {id:'sm-dgentretien',t:'Guide d\'entretien court avec un salarié',u:['sm-dg2'],s:[
        {p:'20 minutes. Thèmes seulement, sans nom. Si détresse ou harcèlement : s\'arrêter et orienter.'},
        {lines:[['Cadre dit (3 min)',1],['Ce qui fonctionne (5 min)',3],['Ce qui pèse (7 min)',4],['Ce qui aiderait (3 min)',2],['Thème d\'ensemble retenu, sans nom',2]]}]},
       {id:'sm-dgresto',t:'Trame de restitution du diagnostic',u:['sm-dg3'],s:[
        {lines:[['Nombre de répondants (6 au minimum)',1],['Moyennes : énergie, tension, sommeil, envie, baromètre',3],['Trois thèmes d\'ensemble',3],['Programme proposé et devis',3],['Décisions de la direction : qui, quoi, pour quand',3]]}]}
      );
    })();
    (function(){
      var CAP='Je suis ici comme formateur et coach, pas comme psychologue en séance : ce que vous dites en groupe n\'est pas couvert par le secret professionnel. Ce qui est dit reste ici, personne n\'est obligé de parler, et on ne donne pas de conseil à l\'autre sauf s\'il en demande.';
      var PREPP=['Salle fermée, tables mobiles, paperchart','Fiches imprimées (1 par participant + 2)','Minuteur et enceinte testés','Numéro direct du référent client en poche','Atelier ponctuel : il ne remplace pas un parcours, aucune mesure d\'impact','Relire le protocole d\'alerte (fiche « Cas de sortie »)'];
      function at(id,t,obj,mat,steps){return {id:id,kind:'atelier',t:t,dur:120,obj:obj,mat:mat,prep:PREPP,steps:steps}}
      function pa(){return S('Pause',10,'Pause','',['Pause de 10 minutes'],[])}
      function acc(m,q){return S('Accueil',m,'Dire',CAP+' '+q,['Rappeler le cadre','Noter la moyenne du chiffre, sans commentaire'],[])}
      function clo(ph){return S('Clôture',5,'Dire','3 respirations lentes. « '+ph+' »',['3 respirations lentes ensemble'],['Ne jamais supprimer l\'engagement ni la clôture'])}
      PARC.push({
        id:'sm-ponctuel',t:'Atelier ponctuel de 2 h (au choix)',pub:'Groupe de 8 à 12, un thème au choix',
        desc:'Sept ateliers de 2 h indépendants, sans parcours : sommeil et récupération, réguler la pression, conversation difficile (managers), charge et limites, disponibilité et IA, rituel d\'équipe (managers), retour après un arrêt (managers). Même cadre que les parcours, sans mesure d\'impact.',
        units:[
         at('sm-p1','Sommeil et récupération','Protéger le sommeil, couper les écrans, installer trois micro-pauses.',['Fiches journal sommeil, respiration, micro-pauses','Enceinte','Minuteur'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre énergie.'),
          S('Apport : sommeil et attention',15,'Dire','En laboratoire, quelques nuits trop courtes suffisent à baisser l\'attention et à rendre plus irritable. Chez les personnes qui dorment mal, on gagne à couper les écrans avant le coucher et à garder des horaires réguliers. Ce sont des gestes simples ; ils ne remplacent pas un avis médical si le sommeil est durablement perturbé. Combien d\'heures dormez-vous en semaine ?',['Lire l\'apport','Main levée par tranche, sans détail'],['Sommeil perturbé depuis plus de 3 semaines : consultation médicale']),
          S('Journal sommeil et écrans',25,'Faire','Voici le tableau de 7 jours. Remplissez la ligne d\'hier soir et choisissez une seule modification.',['Expliquer le tableau'],[]),
          pa(),
          S('Respiration de transition',20,'Faire','Asseyez-vous, pieds au sol. Inspirez par le nez 4 secondes, expirez 6 secondes. Qu\'avez-vous senti ?',['Guider 5 minutes (script)','3 réponses'],['Vertige ou malaise : arrêt immédiat']),
          S('Micro-pauses',20,'Faire','Écrivez 3 micro-pauses de 60 secondes, avec le moment et le déclencheur.',['Carte micro-pauses'],[]),
          S('Engagement',15,'Faire','7 jours de journal, 1 coupure d\'écran 30 minutes avant le coucher, 3 micro-pauses.',['Chacun l\'écrit'],[]),
          clo('Dormir est un acte de travail.')]),
         at('sm-p2','Réguler la pression','Reconnaître ses signaux de tension et redescendre en 2 à 5 minutes.',['Fiche thermomètre','Courbe de pression en grand format','Script d\'ancrage'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre tension.'),
          S('Thermomètre',15,'Faire','Remplissez votre carte sans nom : quatre curseurs de 0 à 10. Ce n\'est pas un test, c\'est une photo du jour.',['Reporter les moyennes au paperchart'],['Plier la carte, ne rien lire de nominatif']),
          S('La courbe de pression',15,'Dire','La pression n\'est pas l\'ennemie. Trop faible, on s\'ennuie ; en zone équilibrée, on est au meilleur ; trop forte et trop longue, on s\'épuise. Le but n\'est pas de supprimer la pression mais de revenir dans la bonne zone.',['Montrer la courbe (schéma qualitatif, sans valeurs chiffrées)'],[]),
          S('Mes signaux',20,'Faire','Remplissez votre tableau personnel : 3 signaux du corps, 3 pensées, 3 comportements quand la tension monte.',['Travail individuel'],[]),
          pa(),
          S('Ancrage 5-4-3-2-1',25,'Faire','Regardez autour de vous. Nous faisons un ancrage de 10 minutes, puis un duo de debrief.',['Guider l\'ancrage (script)','Duo de 2 minutes chacun : qu\'est-ce qui a changé dans mon corps ?'],['Ne pas promettre d\'effet']),
          S('Mes 3 gestes',15,'Faire','Choisissez 3 gestes pour redescendre cette semaine et écrivez-les.',['Respiration, ancrage, micro-pause'],[]),
          clo('Redescendre, c\'est une compétence, pas un trait de caractère.')]),
         at('sm-p3','Conversation difficile en 4 temps (managers)','Repérer un signal, ouvrir une conversation difficile et orienter sans diagnostiquer.',['Cartes de situation','Paperchart des 4 temps','Script de démonstration'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre tension. Citez des situations sans nom.'),
          S('Votre rôle',15,'Dire','Vous n\'êtes pas thérapeute. Vous repérez, vous écoutez, vous orientez, vous alertez. La prévention des risques pour la santé est une obligation de l\'employeur ; votre rôle est de la rendre possible en faisant remonter.',['Expliquer le feu tricolore : vert discret, orange durable, rouge danger'],['Le manager ne diagnostique pas']),
          S('Feu tricolore sur cartes de situation',15,'Faire','En trinômes, classez les cartes en vert, orange ou rouge, et dites la première phrase.',['Utiliser les 6 cartes de situation'],['Aucun nom']),
          S('Conversation en 4 temps',25,'Faire','Je vous montre une conversation en quatre temps : le fait, l\'effet, le besoin, la demande. Puis vous écrivez la vôtre.',['Démonstration (script)','Écriture individuelle','Faire remarquer : aucune interprétation, une date de point, une orientation'],['Fait observable, pas une interprétation']),
          pa(),
          S('Écoute sans réparer',15,'Faire','Par deux, 5 minutes : l\'un parle, l\'autre reformule en une phrase, sans conseil. Puis vous échangez.',['Duos chronométrés'],[]),
          S('Jeux de rôle',20,'Jouer','En trinômes : manager, collaborateur, observateur, avec les cartes de situation.',['Les rôles tournent'],['Arrêter un jeu si l\'émotion est trop forte']),
          S('Engagement',5,'Faire','Une conversation de 10 minutes à tenir cette semaine.',['Chacun l\'écrit'],[]),
          clo('Un fait, un effet, un besoin, une demande.')]),
         at('sm-p4','Charge et limites (employés)','Distinguer ce qui dépend de soi, préparer une demande et dire non sans conflit.',['Post-its de 3 couleurs','Paperchart des trois cercles','Fiches cercles, carte de charge, dire non'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre charge de travail.'),
          S('Les trois cercles',15,'Dire','La charge de travail est d\'abord un sujet collectif : l\'employeur a le devoir de prévenir les risques pour la santé de ses salariés. Ici, on ne résout pas l\'organisation. On apprend à distinguer ce qui dépend de vous, ce que vous pouvez demander et ce qui relève de l\'entreprise.',['Dessiner les 3 cercles au paperchart'],[]),
          S('Cercles d\'influence',20,'Faire','Placez 8 sources de tension sur les 3 cercles : je décide, j\'influence, je subis.',['Une action de moins de 10 minutes pour un post-it du cercle central'],[]),
          S('Carte de ma charge',20,'Faire','Listez 10 tâches, triez-les en 4 colonnes : garder, déléguer, négocier, arrêter. Choisissez une seule tâche à négocier.',['Estimer le temps par semaine'],[]),
          pa(),
          S('Préparer sa demande',15,'Faire','Une phrase en 3 temps : voilà ce que je constate, voilà ce que ça produit, voilà ce que je propose.',['Chacun l\'écrit'],['Harcèlement ou pressions répétées : orienter vers le médecin du travail et les représentants du personnel']),
          S('Savoir dire non',20,'Jouer','En trinômes : émetteur, receveur, observateur. « Je comprends que … », « Je ne peux pas … », « Je peux … ».',['Le receveur insiste une fois','Situations fictives'],[]),
          S('Engagement',5,'Faire','Une demande à faire cette semaine.',['Chacun l\'écrit'],[]),
          clo('Je ne change pas tout, je change une chose.')]),
         at('sm-p5','Disponibilité, déconnexion et IA','Fixer des règles de disponibilité et d\'usage de l\'IA, sans que la disponibilité devienne la norme.',['Fiche charte numérique et IA','Paperchart'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre capacité à couper le soir.'),
          S('Apport : disponibilité et IA',15,'Dire','Les outils numériques et l\'IA rendent la réponse immédiate possible, donc attendue. Sans règle, la disponibilité devient la norme. Fixer ses horaires est une décision de direction. Ne saisissez pas d\'informations confidentielles dans un outil d\'IA sans en connaître les conditions d\'usage.',['Lire l\'apport'],['Ne pas faire de conseil juridique']),
          S('Mes usages',20,'Faire','Quels horaires de réponse, quelles notifications, quels usages de l\'IA aujourd\'hui ?',['État des lieux individuel'],[]),
          S('Charte numérique et IA',25,'Faire','Fixez 4 règles : horaires de réponse, notifications coupées, usage de l\'IA (ce qu\'on y met ou pas), moment sans écran.',['Communiquer les 2 premières règles à l\'équipe'],[]),
          pa(),
          S('Gain réel et attentes ajoutées',15,'Faire','Quelles tâches l\'IA a-t-elle prises ? Quel gain réel ? Quelles attentes se sont ajoutées ?',['Tableau tâches, gain, attentes','Règle de réalisme : le gain de temps ne doit pas augmenter la charge sans en parler'],[]),
          S('Engagement',15,'Faire','Appliquer la charte 7 jours et noter ce qui a résisté.',['Chacun l\'écrit'],[]),
          S('Clôture',10,'Dire','3 respirations lentes. « Une règle écrite tient mieux qu\'une bonne intention. »',['3 respirations lentes ensemble'],[])]),
         at('sm-p6','Rituel d\'équipe (managers)','Animer un rituel d\'équipe de 30 minutes en 4 temps, qui produit du sens, de la motivation et des priorités claires.',['Trame du rituel','Paperchart','Minuteur'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour l\'énergie de votre équipe.'),
          S('Apport : le rituel d\'équipe',15,'Dire','Le rituel dure 30 minutes : sens 5 minutes, acquis 10, irritants 10, priorités 5. Vous animez, vous ne prescrivez pas. Un rituel ne doit pas devenir un tribunal.',['Présenter la trame'],[]),
          S('Démonstration',20,'Faire','Je joue le rôle du manager sur un cas fictif : sens, acquis, irritants, priorités.',['Faire noter ce qui a fluidifié'],[]),
          S('Simulation en sous-groupes',30,'Jouer','En sous-groupes de 4, l\'un anime un rituel de 15 minutes, les autres jouent l\'équipe. Deux tours.',['Chronométrer','Débrief : ce qui a fluidifié, ce qui a bloqué'],['Aucun cas réel nominatif']),
          pa(),
          S('Ma trame',20,'Faire','Construisez votre trame en 3 questions : ce qui a bien tourné, ce qui pèse, ce dont j\'ai besoin.',['Remplir la fiche rituel'],[]),
          S('Engagement',10,'Faire','Fixez le jour et l\'heure du premier rituel.',['Chacun l\'écrit'],[]),
          clo('Dix minutes pour savoir comment ça va.')]),
         at('sm-p7','Retour après un arrêt (managers)','Préparer l\'accueil d\'un collaborateur qui revient d\'un arrêt, aménager la charge sans enquêter sur la raison de l\'arrêt.',['Fiche « Retour après un arrêt »','Paperchart','Cas fictif imprimé'],[
          acc(10,'Donnez-vous un chiffre de 0 à 10 pour votre aisance face à un retour d\'arrêt. Citez des situations sans nom.'),
          S('Ce qu\'on sait et ce qu\'on ne demande pas',15,'Dire','Ne demandez pas la raison médicale : elle relève du secret médical. Votre rôle est de préparer un accueil, d\'aménager la charge et de prévoir un point à une semaine. Le médecin du travail et les RH décident des aménagements officiels, et selon la durée de l\'arrêt une visite de reprise peut être prévue : vérifiez auprès des RH, je ne donne pas de conseil juridique.',['Expliquer qui fait quoi : manager, RH, médecin du travail','Lister les contacts du client'],['Aucune question sur l\'état de santé']),
          S('Avant le retour',20,'Faire','Qu\'est-ce qui se prépare avant le jour du retour : le poste, l\'équipe, les messages, les dossiers ?',['Individuel puis duo','Décider ce qu\'on dit à l\'équipe, sans rien dire de la raison, sauf accord de la personne'],['Aucun nom, cas fictif ou général']),
          pa(),
          S('Aménager la charge',20,'Faire','Comment reprendre progressivement : priorités, interruptions, objectifs des premières semaines ? Qu\'est-ce que je demande aux RH ou au médecin du travail ?',['Écrire 3 aménagements possibles, à valider avec les RH','Distinguer ce que le manager décide de ce qui relève des RH ou du médecin du travail'],['Ne pas promettre d\'aménagements que l\'entreprise ne tient pas']),
          S('Conversation du premier jour',20,'Jouer','En trinômes : manager, collaborateur qui revient, observateur. Accueillir sans questionner sur la raison, dire ce qui est prévu, demander ce qui aiderait.',['Utiliser le fait, l\'effet, le besoin, la demande','Les rôles tournent'],['Arrêter un jeu si l\'émotion est trop forte']),
          S('Le point à une semaine',15,'Faire','Quelles questions posez-vous au point à une semaine ? Comment ajustez-vous la charge ?',['Écrire 3 questions ouvertes','Prévoir la date'],[]),
          S('Engagement',5,'Faire','Un retour à préparer ou un geste d\'accueil à mettre en place.',['Chacun l\'écrit'],[]),
          clo('Préparer l\'accueil, c\'est déjà dire : ta place est là.')])
        ]});
      var ATT={'sm-p1':['sm-ee3','sm-ee4','sm-ee5','sm-escripts','sm-emicro','sm-esommeil'],'sm-p2':['sm-ethermo','sm-ee6','sm-escripts'],'sm-p3':['sm-m4','sm-m6','sm-m7','sm-cartes','sm-scripts'],'sm-p4':['sm-ee8','sm-ee9','sm-ee10'],'sm-p5':['sm-charte','sm-d11'],'sm-p6':['sm-m9','sm-rituel9'],'sm-p7':['sm-retourarret']};
      FICHES.forEach(function(f){for(var k in ATT){if(ATT[k].indexOf(f.id)>=0&&f.u.indexOf(k)<0)f.u.push(k)}});
    })();
    (function(){
      PARC.push({
        id:'sm-suivi3',t:'Suivi à 3 mois',pub:'Après un parcours : groupe ou dirigeant',
        desc:'Option après un parcours : mesure à 3 mois (questionnaire anonyme, restitution écrite d\'une page) et atelier de rappel de 1 h 30 pour un groupe, ou séance de rappel individuelle d\'une heure pour un dirigeant.',
        units:[
         {id:'sm-t1',kind:'entretien',t:'Mesure à 3 mois et restitution écrite',dur:75,
          obj:'Comparer avec la mesure de fin et remettre une restitution écrite d\'une page, en moyennes de groupe.',
          mat:['Questionnaire à 3 mois (fiche)','Résultats de départ et de fin','Trame de restitution écrite'],
          prep:['Envoyer le lien anonyme deux semaines avant','Aucune restitution sous 6 répondants','Les questionnaires sont des repères, pas une preuve d\'efficacité'],
          steps:[
           S('Envoi et relances',15,'Faire','Envoyer le lien anonyme du questionnaire à 3 mois à tous les participants.',['Une relance générale, jamais nominative'],['Ne jamais relancer une personne par son nom']),
           S('Lecture des moyennes',25,'Faire','Comparer les moyennes à 3 mois avec la mesure de départ et de fin : WHO-5, thermomètre, pratiques.',['Compter les répondants','Si moins de 6 : ne pas restituer'],['Ne jamais dire que le parcours a « fait baisser le stress » : écarts mesurés sur un groupe, sans groupe témoin']),
           S('Rédaction d\'une page',25,'Faire','Rédiger la restitution : répondants, moyennes, gestes gardés, trois pistes pour l\'entreprise.',['Aucune citation, aucun nom'],[]),
           S('Remise à la direction',10,'Dire','Voici une page de constats d\'ensemble. Elle n\'est ni une évaluation de personnes, ni un diagnostic.',['Rappeler que l\'animation n\'est pas couverte par le secret professionnel'],['Aucune garantie de résultat'])]},
         {id:'sm-t2',kind:'atelier',t:'Atelier de rappel (groupe)',dur:90,
          obj:'Faire le point 3 mois après, garder ce qui a tenu et relancer ce qui a lâché.',
          mat:['Cartes de plan (plan 90 jours ou plan 40 jours)','Résultats de groupe','Paperchart'],
          prep:['Ce qui est dit reste dans la salle','Relire la fiche « Cas de sortie »'],
          steps:[
           S('Accueil',10,'Dire','Ce qui est dit reste ici, personne n\'est obligé de parler. Je suis ici comme formateur et coach, pas comme psychologue en séance. Donnez-vous un chiffre de 0 à 10 pour votre énergie.',['Noter la moyenne'],[]),
           S('Résultats à 3 mois',15,'Dire','Voici les moyennes du groupe à 3 mois, comparées à la fin du parcours.',['Présenter des moyennes, jamais un cas'],['Aucune donnée individuelle']),
           S('Ce qui a tenu',25,'Faire','Quels gestes avez-vous gardés ? Qu\'est-ce qui vous a aidé ?',['En duos, puis en groupe'],[]),
           S('Ce qui a lâché',20,'Faire','Qu\'est-ce qui a lâché, et pourquoi ? Qu\'est-ce qui, dans l\'organisation, a gêné ?',['Noter les obstacles au paperchart'],['Ce qui relève de l\'organisation est remonté en thèmes, sans nom']),
           S('Nouveau plan',15,'Faire','Gardez 3 gestes, 1 déclencheur et 1 rappel pour les 3 prochains mois.',['Remplir la carte de plan'],[]),
           S('Clôture',5,'Dire','Une phrase par personne. Vous avez les gestes ; la suite vous appartient.',['3 respirations lentes'],[])]},
         {id:'sm-t3',kind:'entretien',per:1,t:'Séance de rappel (dirigeant)',dur:60,
          obj:'Faire le point 3 mois après le parcours individuel et relancer le plan 90 jours.',
          mat:['Lettre à soi dans 3 mois (envoyée par courrier)','Baromètre du dirigeant','Carte plan 90 jours'],
          prep:['La lettre à soi a été envoyée à la date prévue','Les mesures ne sont remises qu\'au dirigeant','Relire la fiche « Cas de sortie »'],
          steps:[
           S('Accueil',5,'Dire','Tout ce qui est dit reste entre nous. Chiffre d\'énergie de 0 à 10.',['Noter le chiffre'],[]),
           S('Lettre à soi',10,'Faire','Vous avez reçu votre lettre. Qu\'est-ce qui vous frappe en la relisant ?',['Ne pas la lire sans son accord'],[]),
           S('Mesure à 3 mois',15,'Faire','Refaisons le WHO-5 et les 4 curseurs pour les comparer à la séance 6.',['Reporter côte à côte','Ne pas commenter les chiffres'],['Score WHO-5 de 50 ou moins : l\'inviter à en parler à un professionnel, sans diagnostic']),
           S('Plan 90 jours',20,'Faire','Quels gestes avez-vous gardés ? Lesquels ont lâché ? Que changez-vous ?',['Reprendre la carte plan 90 jours'],[]),
           S('Clôture',10,'Dire','Une phrase sur ce que vous gardez. Date éventuelle du prochain point.',['Remettre la comparaison au seul dirigeant'],['Seule une attestation de suivi peut être remise à un tiers'])]}
        ]});
      FICHES.push(
       {id:'sm-retourarret',t:'Retour après un arrêt (manager)',u:['sm-p7'],s:[
        {p:'Ne pas demander la raison médicale (secret médical). Se centrer sur l\'accueil et la charge. Les aménagements officiels relèvent des RH et du médecin du travail.'},
        {lines:[['Avant le retour : poste, équipe, messages, dossiers à préparer',3],['Ce que je dis à l\'équipe, sans la raison de l\'arrêt (sauf accord de la personne)',2],['Le jour du retour : mon message d\'accueil',2],['Charge aménagée : priorités, interruptions, objectifs des premières semaines (à valider avec les RH)',3],['Point à une semaine : date et 3 questions ouvertes',3]]}]}
      );
      FICHES.push(
       {id:'sm-t3q',t:'Questionnaire à 3 mois',u:['sm-t1','sm-t2'],s:[
        {p:'Anonyme. Thermomètre de 0 à 10 : énergie, tension, qualité du sommeil, envie d\'aller au travail. WHO-5 sur les deux dernières semaines, chaque item de 0 (jamais) à 5 (tout le temps) : je me suis senti(e) bien et de bonne humeur ; calme et tranquille ; plein(e) d\'énergie et vigoureux(se) ; réveillé(e) en me sentant frais(che) et dispos(e) ; ma vie quotidienne a été remplie de choses qui m\'intéressent. Total multiplié par 4 : score de 0 à 100 ; 50 ou moins invite à en parler à un professionnel, sans diagnostic.'},
        {cols:['Question','Réponse'],rows:6},
        {p:'Questions à compléter : quels gestes ai-je gardés ? Lequel m\'aide le plus ? Qu\'est-ce qui a lâché ? Qu\'est-ce qui, dans mon travail, m\'a gêné ? Questionnaire maison, non validé : à restituer en moyennes de groupe.'}]},
       {id:'sm-t3resto',t:'Trame de restitution écrite à 3 mois',u:['sm-t1'],s:[
        {lines:[['Nombre de répondants (6 au minimum)',1],['Moyennes : WHO-5, thermomètre, pratiques (départ, fin, 3 mois)',3],['Gestes gardés (thèmes, sans nom)',3],['Trois pistes pour l\'entreprise',3],['Rappel : constats d\'ensemble, ni évaluation de personnes ni diagnostic',1]]}]}
      );
    })();

return {EXIT,STY,QS,THEMES,PARC,FICHES};
}
