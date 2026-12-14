  /* =====================================================================
     PARCOURS : suites d'étapes (un ou plusieurs tests par étape) rangées dans l'ordre de la saison, proposées dans la liste des tests d'un dossier.
     Demandés par Darius (2026-10-15), plan validé : cadre en quatre phases de saison (préparation générale, spécifique, compétition, transition)
     décrit dans la littérature mais peu éprouvé (niveau « Plausible » / « À tester ») ; accompagnement en trois temps (cadrage, développement, autonomie,
     d'après les modèles développementaux d'accompagnement). Aucun test nouveau : ce sont des regroupements des tests existants. Étapes adaptées par
     famille de sport (`only` / `not` : sport ou famille). Les adaptations par sport sont des hypothèses de l'appli, à valider par Darius.
     Utilisation cabinet (Darius suit l'athlète) : pas de lien d'envoi par étape.
     ===================================================================== */
  var TM_PARCOURS=[
    {id:'pc-etudiant',pub:'etu',titre:'Étudiant : méthode et équilibre',phase:'Hors calendrier',
     but:'Faire le point sur la façon de travailler d\'un étudiant (report, organisation, sommeil, rapport à l\'erreur), sur l\'équilibre entre études et sport pour un sportif, puis préparer les examens.',
     etapes:[
      {titre:'Ma façon de repousser',tests:['procrastination']},
      {titre:'Mon organisation',tests:['organisation']},
      {titre:'Mon sommeil',tests:['sommeil']},
      {titre:'Mon rapport à l\'erreur',tests:['perfectionnisme']},
      {titre:'Études et sport : mon double projet',tests:['equilibre','identite'],not:['cabinet']},
      {titre:'À l\'approche des examens',tests:['anxetat']}
     ]},
    {id:'pc-debut',pub:'ath',titre:'Début de saison',phase:'Préparation générale',
     but:'Poser le profil de départ de l\'athlète, ses forces mentales et son premier objectif de saison.',
     etapes:[
      {titre:'Premier regard',tests:['questionnaire']},
      {titre:'Mon profil',tests:['personnalite']},
      {titre:'Où j\'en suis',tests:['checkup','forcementale']},
      {titre:'Mes habiletés de base',tests:['habiletesbase','attention']},
      {titre:'Le collectif',tests:['cohesion','charte','relationcoach'],only:['collectif']},
      {titre:'Mon entraîneur',tests:['relationcoach'],only:['raquette','precision','combat']},
      {titre:'Mon objectif de saison',tests:['smart']}
     ]},
    {id:'pc-avant',pub:'ath',titre:'Avant la compétition',phase:'Préparation spécifique',
     but:'Préparer une échéance : plan de compétition, anxiété du moment, confiance.',
     etapes:[
      {titre:'Mon plan de compétition',tests:['precompet']},
      {titre:'Ma préparation de la veille',tests:['leviers']},
      {titre:'Ma zone optimale',tests:['izof']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']},
      {titre:'Ma confiance',tests:['confiance']},
      {titre:'Ma routine',tests:['routine']},
      {titre:'Mon poids de catégorie',tests:['poids'],only:['combat']},
      {titre:'Mon exigence envers moi',tests:['perfectionnisme'],only:['precision','raquette']},
      {titre:'Mon projet',tests:['projet'],only:['precision','raquette']}
     ]},
    {id:'pc-apres',pub:'ath',titre:'Après la compétition',phase:'Compétition',
     but:'Faire le point à froid sur la compétition et sur l\'état de performance vécu.',
     etapes:[
      {titre:'Mon état de performance',tests:['flow'],only:['precision','raquette']},
      {titre:'Revoir un moment filmé',tests:['autoconf']},
      {titre:'Mon bilan',tests:['postcompet']},
      {titre:'Mon bilan de mes 5 leviers',tests:['bilanleviers']},
      {titre:'Mon état de performance',tests:['flow'],not:['precision','raquette']}
     ]},
    {id:'pc-pensees',pub:'ath',titre:'Mes pensées sous pression',phase:'Hors calendrier',
     but:'Repérer ce que je me dis quand la pression monte, vérifier si cela m\'aide, trouver une phrase plus utile et mesurer mon état avant une échéance.',
     etapes:[
      {titre:'Ma pensée du moment',tests:['discours']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']}
     ]},
    {id:'pc-confiance',pub:'ath',titre:'Manque de confiance',phase:'Hors calendrier',
     but:'Repérer d\'où vient le manque de confiance (confiance en mes moyens, estime de moi, habiletés) et choisir par où commencer.',
     etapes:[
      {titre:'Ma confiance',tests:['confiance']},
      {titre:'Mon estime de moi',tests:['estime']},
      {titre:'Mes habiletés de base',tests:['habiletesbase']},
      {titre:'Ma force mentale',tests:['forcementale']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-stress',pub:'ath',titre:'Stress',phase:'Hors calendrier',
     but:'Mesurer le stress, repérer ses formes (corps, pensées, sommeil) et le lien avec les échéances.',
     etapes:[
      {titre:'Où j\'en suis',tests:['stress']},
      {titre:'Mon anxiété habituelle',tests:['stai']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']},
      {titre:'Mon sommeil',tests:['sommeil']},
      {titre:'Mes pensées sous pression',tests:['discours']}
     ]},
    {id:'pc-organisation',pub:'ath',titre:'Organisation',phase:'Hors calendrier',
     but:'Regarder la charge, l\'équilibre entre sport et reste de la vie et les outils déjà utilisés.',
     etapes:[
      {titre:'Mon organisation',tests:['organisation']},
      {titre:'Mon équilibre de vie',tests:['equilibre']},
      {titre:'Mes ressources du quotidien',tests:['mesressources']},
      {titre:'Mes outils mentaux',tests:['outilsmentaux']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-motivation',pub:'ath',titre:'Motivation',phase:'Hors calendrier',
     but:'Comprendre pourquoi je m\'investis, la place du sport dans mon identité et mon projet.',
     etapes:[
      {titre:'Pourquoi je m\'investis',tests:['motivation','moteurs']},
      {titre:'La place du sport dans mon identité',tests:['identite']},
      {titre:'Mon projet',tests:['projet']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-communication',pub:'ath',titre:'Communication',phase:'Hors calendrier',
     but:'Regarder ma façon d\'être avec les autres, avec mon entraîneur et dans l\'effort.',
     etapes:[
      {titre:'Ma façon d\'être avec les autres',tests:['monstyle']},
      {titre:'Ma relation avec mon entraîneur',tests:['relationcoach']},
      {titre:'Mes réactions dans l\'effort et la relation',tests:['mesreactions']}
     ]},
    {id:'pc-soutien',pub:'ath',titre:'Soutien',phase:'Hors calendrier',
     but:'Repérer les ressources et les appuis dont je dispose, et le cadre de l\'accompagnement.',
     etapes:[
      {titre:'Mon soutien autour de moi',tests:['soutien']},
      {titre:'Mes ressources personnelles',tests:['mesressources']},
      {titre:'Mon cadre et mes limites',tests:['moncadre']},
      {titre:'Mon équilibre de vie',tests:['equilibre']}
     ]},
    {id:'pc-parents',pub:'ath',titre:'Pression des parents',phase:'Hors calendrier',
     but:'Regarder ce que je vis du comportement de mes parents autour de mon sport. Les tests rédigés par les parents restent à part.',
     etapes:[
      {titre:'Mes parents et mon sport',tests:['parentmiroir']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']},
      {titre:'Mon estime de moi',tests:['estime']}
     ]},
    {id:'pc-club',pub:'ath',titre:'Pression du coach ou du club',phase:'Hors calendrier',
     but:'Regarder ma relation avec l\'entraîneur et le cadre, et ce que la pression change dans mon état.',
     etapes:[
      {titre:'Ma relation avec mon entraîneur',tests:['relationcoach']},
      {titre:'La pression autour de moi',tests:['pressionclub']},
      {titre:'Mon cadre et mes limites',tests:['moncadre']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']}
     ]},
    {id:'pc-concentration',pub:'ath',titre:'Concentration',phase:'Hors calendrier',
     but:'Regarder mes habiletés d\'attention, mon type d\'attention et mes états de concentration.',
     etapes:[
      {titre:'Mon attention',tests:['attention']},
      {titre:'Mes habiletés de base',tests:['habiletesbase']},
      {titre:'Mon état de performance',tests:['flow']}
     ]},
    {id:'pc-colere',pub:'ath',titre:'Colère et frustration en jeu',phase:'Hors calendrier',
     but:'Repérer ce qui déclenche ma colère, ce qui se voit, comment je reprends la main et comment je retrouve mon jeu.',
     etapes:[
      {titre:'Ma colère en jeu',tests:['colere']},
      {titre:'Mes réactions',tests:['mesreactions']},
      {titre:'Mon rebond',tests:['resilience']}
     ]},
    {id:'pc-groupe',pub:'ath',titre:'Place dans le groupe',phase:'Hors calendrier',
     but:'Regarder ma place, mon soutien et ma relation avec l\'encadrement quand mon rôle ou mon temps de jeu changent.',
     etapes:[
      {titre:'Mon soutien',tests:['soutien']},
      {titre:'Ma relation avec l\'entraîneur',tests:['relationcoach']},
      {titre:'Mon identité d\'athlète',tests:['identite']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-perfectionnisme',pub:'ath',titre:'Perfectionnisme et pression du résultat',phase:'Hors calendrier',
     but:'Repérer mon exigence envers moi, mon estime et la qualité de mes objectifs.',
     etapes:[
      {titre:'Mon exigence envers moi',tests:['perfectionnisme']},
      {titre:'Mon investissement',tests:['workaholisme','abq']},
      {titre:'Mon estime de moi',tests:['estime']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-usure',pub:'ath',titre:'Usure et burn-out sportif',phase:'Hors calendrier',
     but:'Repérer l\'usure, la fatigue, l\'équilibre de vie et ce qui reste de la motivation.',
     etapes:[
      {titre:'Mon usure',tests:['abq']},
      {titre:'Ma fatigue',tests:['fatigue']},
      {titre:'Mon investissement',tests:['workaholisme']},
      {titre:'Mon équilibre de vie',tests:['equilibre']},
      {titre:'Pourquoi je m\'investis',tests:['motivation','moteurs']}
     ]},
    {id:'pc-echec',pub:'ath',titre:'Doute après un échec',phase:'Hors calendrier',
     but:'Revenir sur une défaite ou une contre-performance et retrouver de la confiance.',
     etapes:[
      {titre:'Mon bilan',tests:['postcompet']},
      {titre:'Ma capacité à rebondir',tests:['resilience']},
      {titre:'Ma confiance',tests:['confiance']}
     ]},
    {id:'pc-role',pub:'ath',titre:'Changement de rôle ou fin de carrière',phase:'Hors calendrier',
     but:'Faire le point sur la place du sport dans mon identité, mon projet et mon équilibre.',
     etapes:[
      {titre:'La place du sport dans mon identité',tests:['identite']},
      {titre:'Mon projet',tests:['projet']},
      {titre:'Mon équilibre de vie',tests:['equilibre']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-arret',pub:'ath',titre:'Blessure : pendant l\'arrêt',phase:'Hors calendrier',
     but:'Accompagner la période d\'arrêt sur le plan mental : identité, rebond, estime, sommeil. Ne remplace pas l\'avis du kiné ou du médecin.',
     etapes:[
      {titre:'Ma place dans le sport pendant l\'arrêt',tests:['identite']},
      {titre:'Ma capacité à rebondir',tests:['resilience']},
      {titre:'Mon estime de moi',tests:['estime']},
      {titre:'Mon sommeil',tests:['sommeil']}
     ]},
    {id:'pc-peur',pub:'ath',titre:'Peur ou phobie',phase:'Hors calendrier',
     but:'Situer une peur précise, puis avancer par exposition graduée. L\'outil « Exposition » (Plus) sert à construire la hiérarchie et à suivre les séances ; l\'EMDR et la DSA complètent quand la peur vient d\'un événement. Ne remplace pas un avis clinique.',
     etapes:[
      {titre:'Repérer la peur',tests:['phobie']},
      {titre:'Mes pensées face à la peur',tests:['discours']},
      {titre:'Importance et confiance pour m\'exposer',tests:['importconf']},
      {titre:'Mon état avant l\'échéance',tests:['anxetat']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-addiction',pub:'cab',titre:'Arrêt et addictions',phase:'Hors calendrier',
     but:'Situer une habitude (tabac, alcool, cannabis, écrans, jeux), travailler la motivation puis préparer le plan. L\'outil « Arrêt et addictions » (Plus) sert au suivi, à la balance décisionnelle, au carnet d\'envies et au plan de prévention de la rechute. Ne remplace ni un avis médical ni un suivi addictologique.',
     etapes:[
      {titre:'Repérer l\'habitude',tests:['habitude']},
      {titre:'Mesure selon le produit',tests:['fagerstrom','audit','cast']},
      {titre:'Importance et confiance pour changer',tests:['importconf']},
      {titre:'Humeur et anxiété associées',tests:['phq9','anxetat']},
      {titre:'Mon objectif',tests:['smart']}
     ]},
    {id:'pc-anxiete',pub:'cab',titre:'Anxiété, panique et inquiétude',phase:'Hors calendrier',
     but:'Situer ce qui domine (sensations, soucis, regard des autres, évitement), mesurer, puis travailler : exposition aux sensations ou aux situations (outil « Exposition »), carnet d\'inquiétude (outil « Carnets »). Ne remplace pas une évaluation clinique.',
     etapes:[{titre:'Situer l\'anxiété',tests:['anxcab']},{titre:'Mesure de référence',tests:['gad7','stai']},{titre:'Importance et confiance pour changer',tests:['importconf']},{titre:'Sommeil',tests:['isi']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-toc',pub:'cab',titre:'Obsessions et rituels',phase:'Hors calendrier',
     but:'Situer pensées et rituels, mesurer le temps pris, puis exposition avec prévention de la réponse (outil « Exposition ») et carnet de rituels (outil « Carnets »). Évaluation clinique si le temps dépasse une heure par jour.',
     etapes:[{titre:'Situer les obsessions et rituels',tests:['obsessions']},{titre:'Anxiété et humeur associées',tests:['gad7','phq9']},{titre:'Importance et confiance pour changer',tests:['importconf']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-deuil',pub:'cab',titre:'Deuil et séparation',phase:'Hors calendrier',
     but:'Situer comment la personne traverse la perte, puis l\'accompagner : carnet de deuil (outil « Carnets »), image du lien (Imagerie), EMDR si une scène revient. Ne force aucun rythme.',
     etapes:[{titre:'Situer le deuil',tests:['deuil']},{titre:'Humeur',tests:['phq9','who5']},{titre:'Sommeil et énergie',tests:['isi','sommeil']},{titre:'Équilibre de vie',tests:['equilibre']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-couple',pub:'cab',titre:'Relation de couple ou de famille',phase:'Hors calendrier',
     but:'Faire le point, du point de vue d\'une personne, sur la communication, le soutien, les conflits et le projet. Carnet d\'échanges (outil « Carnets »). Question de sécurité posée seul(e) ; pas de médiation si danger.',
     etapes:[{titre:'Faire le point sur la relation',tests:['couple']},{titre:'Humeur',tests:['phq9']},{titre:'Équilibre de vie',tests:['equilibre']},{titre:'Estime de soi',tests:['estime']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-transition',pub:'cab',titre:'Changement de vie',phase:'Hors calendrier',
     but:'Accompagner un changement (emploi, retraite, naissance, déménagement, maladie, séparation) : repères, sens, ressources, projet. Carnet de repères (outil « Carnets »).',
     etapes:[{titre:'Situer le changement',tests:['transition']},{titre:'Équilibre de vie',tests:['equilibre']},{titre:'Estime de soi',tests:['estime']},{titre:'Humeur',tests:['phq9']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-douleur',pub:'cab',titre:'Douleur durable',phase:'Hors calendrier',
     but:'Accompagner la dimension psychologique d\'une douleur qui dure : retentissement, pensées, évitement, ressources. Carnet de douleur (outil « Carnets »). Toute douleur nouvelle ou inexpliquée relève d\'un avis médical.',
     etapes:[{titre:'Situer la douleur',tests:['douleur']},{titre:'Sommeil',tests:['isi','sommeil']},{titre:'Humeur',tests:['phq9','who5']},{titre:'Pleine conscience',tests:['pleineconscience']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-sommeil',pub:'cab',titre:'Sommeil',phase:'Hors calendrier',
     but:'Mesurer le sommeil puis suivre un carnet de sommeil sur deux semaines (outil « Carnets », efficacité du sommeil). L\'onglet « TCC-I » (même outil) propose la fenêtre de sommeil, l\'ajustement hebdomadaire et les fiches ; les décisions restent celles du praticien.',
     etapes:[{titre:'Mesure de l\'insomnie',tests:['isi']},{titre:'Mon sommeil',tests:['sommeil']},{titre:'Fatigue',tests:['fatigue']},{titre:'Humeur et anxiété',tests:['phq9','gad7']},{titre:'Mon objectif',tests:['smart']}]},
    {id:'pc-blessure',pub:'ath',titre:'Blessure : de l\'arrêt au rebond',phase:'Hors calendrier',
     but:'Accompagner la blessure sur le plan mental en quatre temps : le choc, l\'arrêt vécu comme un temps utile, la préparation de la reprise, puis la place retrouvée et le rebond. Ne remplace pas l\'avis du kiné ou du médecin.',
     etapes:[
      {titre:'Vivre mon arrêt',tests:['arretblessure']},
      {titre:'Ma capacité à rebondir',tests:['resilience']},
      {titre:'Ma reprise',tests:['blessure']},
      {titre:'Ma confiance',tests:['confiance']},
      {titre:'Mon état avant la reprise',tests:['anxetat']},
      {titre:'Ma place et mon rebond',tests:['apresblessure']}
     ]},
    {id:'pc-recup',pub:'ath',titre:'Fatigue et récupération',phase:'Préparation générale / transition',
     but:'Repérer la fatigue, la qualité de la récupération et l\'équilibre de vie.',
     etapes:[
      {titre:'Ma fatigue',tests:['fatigue'],only:['endurance','autre']},
      {titre:'Mon sommeil',tests:['sommeil']},
      {titre:'Ma fatigue',tests:['fatigue'],not:['endurance','autre']},
      {titre:'Mon équilibre de vie',tests:['equilibre']}
     ]},
    {id:'pc-bilan',pub:'ath',titre:'Bilan de saison et transition',phase:'Transition',
     but:'Faire le point en fin de saison et préparer la suivante.',
     etapes:[
      {titre:'Récupérer',tests:['sommeil','fatigue']},
      {titre:'Faire le point',tests:['equilibre','motivation','identite']},
      {titre:'Préparer la suite',tests:['projet','smart']}
     ]},
    {id:'pc-super',pub:'coach',titre:'Accompagnement d\'un coach mental',phase:'Trois temps',
     but:'Accompagner un coach mental en trois temps : cadrage et identité, développement des compétences, autonomie. Le débrief de séance peut être refait après chaque séance observée (journal de pratique).',
     etapes:[
      {titre:'Cadrage',tests:['debutsuper']},
      {titre:'Identité et légitimité',tests:['identitecoach','legitimecoach']},
      {titre:'Compétences et style',tests:['competencescoach','stylecoach']},
      {titre:'Alliance et réactions',tests:['alliancecoach','reactionscoach']},
      {titre:'Cadre et mises en situation',tests:['cadrecoach','cassuper']},
      {titre:'Outils et préparation',tests:['outilscoach','preparationsuper']},
      {titre:'Retour sur la pratique',tests:['debriefcoach']},
      {titre:'Usure et projet',tests:['usurecoach','projetcoach']},
      {titre:'Bilan',tests:['bilansuper']}
     ]},
    {id:'pc-sport',pub:'coach',titre:'Accompagnement d\'un coach sportif',phase:'Parcours en 16 étapes',
     but:'Travailler le savoir-être, les émotions, la charge et le cadre d\'un entraîneur d\'équipe ou de sport individuel.',
     etapes:[
      {titre:'Mon point de départ',tests:['departsport']},
      {titre:'Faisons connaissance',tests:['debutsport']},
      {titre:'Mes émotions',tests:['emotionssport']},
      {titre:'Mon savoir-être',tests:['savoiretresport']},
      {titre:'Autonomie et structure',tests:['autonomiesport']},
      {titre:'Ma présence',tests:['presencesport']},
      {titre:'Mon efficacité',tests:['efficacitesport']},
      {titre:'Mon groupe',tests:['groupesport']},
      {titre:'Charge et récupération',tests:['chargesport']},
      {titre:'Cadre et limites',tests:['cadresport']},
      {titre:'Mes relations avec les parents',tests:['parentssport']},
      {titre:'Sous pression',tests:['pressionsport']},
      {titre:'Après un match ou une séance',tests:['debriefsport']},
      {titre:'Mes engagements',tests:['engagementsport']},
      {titre:'Ma relation avec mes athlètes',tests:['relationsport']},
      {titre:'Mon bilan',tests:['bilansport']}
     ]}
  ];
  /* 4.26 : revue de tous les parcours avec les outils ajoutés depuis. Étapes ajoutées en fin de parcours (À TESTER, À RELIRE par Darius) ; chaque test garde ses règles d'espace et de sport. */
  (function(){
    var X={
      'pc-debut':[['Mon début d\'accompagnement',['debutaccomp']],['Mes valeurs et mes atouts',['valeurs']],['Mon analyse S.W.O.T',['swot']],['Mon inventaire de performance mentale',['ppi']]],
      'pc-avant':[['Décider sous pression',['decider']],['Dans quel mode suis-je ?',['modes']]],
      'pc-apres':[['Mon débrief express',['expressathlete']]],
      'pc-pensees':[['Changer une pensée',['switch']],['Dans quel mode suis-je ?',['modes']]],
      'pc-confiance':[['Ma stratégie du succès',['succes']],['Changer une pensée',['switch']],['Mon inventaire de performance mentale',['ppi']]],
      'pc-stress':[['Dans quel mode suis-je ?',['modes']],['Changer une pensée',['switch']],['Mon pouls de la semaine',['poulsathlete']]],
      'pc-organisation':[['Mon analyse S.W.O.T',['swot']],['Mon vélo',['velo']]],
      'pc-motivation':[['Mes valeurs et mes atouts',['valeurs']],['Ma stratégie du succès',['succes']],['Mon analyse S.W.O.T',['swot']]],
      'pc-communication':[['Dans quel mode suis-je ?',['modes']],['Changer une pensée',['switch']]],
      'pc-soutien':[['Mon analyse S.W.O.T',['swot']]],
      'pc-parents':[['Le vécu du parent',['parentvecu']]],
      'pc-club':[['Mon analyse S.W.O.T',['swot']],['Dans quel mode suis-je ?',['modes']]],
      'pc-concentration':[['Décider sous pression',['decider']],['Dans quel mode suis-je ?',['modes']],['Mon profil des habiletés mentales',['habiletes']]],
      'pc-colere':[['Dans quel mode suis-je ?',['modes']],['Changer une pensée',['switch']]],
      'pc-groupe':[['Mon analyse S.W.O.T',['swot']],['Le pouls du groupe',['poulsgroupe']]],
      'pc-perfectionnisme':[['Changer une pensée',['switch']],['Ma stratégie du succès',['succes']]],
      'pc-usure':[['Mon pouls de la semaine',['poulsathlete']],['Dans quel mode suis-je ?',['modes']]],
      'pc-echec':[['Changer une pensée',['switch']],['Mon débrief express',['expressathlete']]],
      'pc-role':[['Mes valeurs et mes atouts',['valeurs']],['Mon analyse S.W.O.T',['swot']],['Mon vélo',['velo']]],
      'pc-arret':[['Changer une pensée',['switch']],['Mon pouls de la semaine',['poulsathlete']]],
      'pc-peur':[['Changer une pensée',['switch']]],
      'pc-blessure':[['Changer une pensée',['switch']],['Mon pouls de la semaine',['poulsathlete']]],
      'pc-recup':[['Mon pouls de la semaine',['poulsathlete']]],
      'pc-bilan':[['Le bilan de l\'accompagnement',['bilanaccomp']],['Mon bilan de mes 5 leviers',['bilanleviers']]],
      'pc-addiction':[['Mes valeurs',['valeurs']]],
      'pc-anxiete':[['Mon bien-être',['who5']],['Changer une pensée',['switch']]],
      'pc-deuil':[['Mon bien-être',['who5','swls']]],
      'pc-transition':[['Mes valeurs et mes atouts',['valeurs']],['Mon analyse S.W.O.T',['swot']]],
      'pc-douleur':[['Mon bien-être',['who5','swls']],['Changer une pensée',['switch']]],
      'pc-sommeil':[['Mon bien-être',['who5']]],
      'pc-super':[['Observer, hypothèse, vérifier, adapter',['observer']],['Poser une ancre avec mon coaché',['ancrecoach']],['Mon débrief express de séance',['expresscoach']],['Ma trame',['trameathlete']]]
    },FIN={pub:{'ath':1,'cab':1}};
    TM_PARCOURS.forEach(function(p){
      (X[p.id]||[]).forEach(function(e){p.etapes.push({titre:e[0],tests:e[1]})});
      /* bilan d'accompagnement en dernière étape de tous les parcours athlète et cabinet (sauf ceux qui l'ont déjà) */
      var has=p.etapes.some(function(e){return e.tests.indexOf('bilanaccomp')>=0});
      if(!has&&(p.pub==='ath'||p.pub==='cab'))p.etapes.push({titre:'Le bilan de l\'accompagnement',tests:['bilanaccomp']});
    });
  })();
  function pcStepOn(st,s){
    var k=s&&SPORTS[s]?[s,SPORTS[s].fam]:[];
    if(st.only&&!st.only.some(function(x){return k.indexOf(x)>-1}))return false;
    if(st.not&&st.not.some(function(x){return k.indexOf(x)>-1}))return false;
    return true;
  }
  function pcTests(st,s){return st.tests.filter(function(id){var t=TM.tests[id];if(!t)return false;if(typeof TM_ALLOW==='function'&&!TM_ALLOW(id))return false;var o=t.only,n=t.not;return (!o||(s&&o.indexOf(s)>-1))&&!(n&&s&&n.indexOf(s)>-1)&&t.respondent!=='parent'})}
  function pcDone(tid){return tmSorted(tid).some(function(se){return tmEntryState(TM.resolve(TM.tests[tid],se),tmScoreOf(tid,se)).complete})}
  /* Parcours visibles pour un dossier : athlète (sport choisi) ou coach ; parcours du cabinet (`pub:'cab'`) seulement pour un client du cabinet ; rien pour un parent. */
  function pcList(s){
    if(!s)return [];
    /* 5.12.127 : parcours étudiant (`pub:'etu'`) pour tout dossier coché « Étudiant », athlète ou client, en tête de liste. */
    var etu=typeof store!=='undefined'&&store&&!!store['f-etudiant'];
    return TM_PARCOURS.filter(function(p){return p.pub==='etu'?(etu&&s!=='coach'):p.pub==='cab'?s==='cabinet':p.pub==='coach'?s==='coach':(s!=='coach'&&s!=='cabinet')}).map(function(p){
      var steps=p.etapes.filter(function(st){return pcStepOn(st,s)}).map(function(st){return {titre:st.titre,ids:pcTests(st,s)}}).filter(function(st){return st.ids.length});
      steps.forEach(function(st){st.done=st.ids.every(pcDone);st.some=st.ids.some(function(id){return tmSessions(id).length>0})});
      var nx=-1;steps.some(function(st,i){if(!st.done){nx=i;return true}});
      return {p:p,steps:steps,next:nx,nDone:steps.filter(function(st){return st.done}).length};
    }).filter(function(x){return x.steps.length});
  }
  function tmParcoursHtml(s,role){
    var L=pcList(s);
    if(role==='parent'||!L.length)return '';
    var h='<section class="tm-course-entry"><h2>Par où commencer ?</h2><p class="tm-mut">Un parcours regroupe les tests existants dans un ordre proposé. Tu gardes le choix des étapes.</p><details class="tm-parcours"><summary><b>Choisir un parcours</b><span class="tm-mut">'+L.length+' parcours conseillés</span></summary><div class="tm-parcours-in">';
    L.forEach(function(x){
      h+='<details class="tm-course"><summary><b>'+tmEsc(x.p.titre)+'</b><span class="tm-mut">'+x.nDone+' / '+x.steps.length+' étapes terminées</span></summary><div><p class="lead">'+tmEsc(x.p.but)+'</p><p class="tm-mut">'+tmEsc(x.p.phase)+'</p><ol style="margin:0;padding-left:20px">';
      x.steps.forEach(function(st,i){
        h+='<li style="margin:6px 0"><b>'+tmEsc(st.titre)+'</b>'+(st.done?' <span class="tm-ok" aria-label="terminée">&#10003;</span>':(i===x.next?' <span class="tm-mut">étape suivante</span>':''));
        st.ids.forEach(function(id){
          var t=TM.resolve(TM.tests[id],null),n=tmSessions(id).length;
          var pending=tmSorted(id).slice().reverse().filter(function(se){return !tmEntryState(TM.resolve(TM.tests[id],se),tmScoreOf(id,se)).complete})[0];
          var cls=(i===x.next&&!pcDone(id)?'act':'sec')+' tm-mini';
          h+='<div class="actions" style="margin:4px 0 0"><span style="flex:1;min-width:140px">'+tmEsc(t.title)+'</span>'+(pending?'<a class="'+cls+'" href="#/t/'+id+'/'+tmSid(pending.id)+'/reprendre">Reprendre</a>':'<button type="button" class="'+cls+'" data-new="'+id+'">'+(n?'Nouvelle passation':'Commencer')+'</button>')+(n?'<a class="sec tm-mini" href="#/tests/dossier">Voir</a>':'')+'</div>';
        });
        h+='</li>';
      });
      h+='</ol></div></details>';
    });
    return h+'</div></details></section>';
  }
  function tmCourses(s,role){if(role==='parent')return [];return pcList(s).map(function(x){return {id:x.p.id,title:x.p.titre,goal:x.p.but,phase:x.p.phase,done:x.nDone,next:x.next,steps:x.steps.map(function(step){return {title:step.titre,done:step.done,tests:step.ids.map(function(id){var pending=tmSorted(id).slice().reverse().find(function(se){return !tmEntryState(TM.resolve(TM.tests[id],se),tmScoreOf(id,se)).complete});return {id:id,title:TM.resolve(TM.tests[id],null).title,sessions:tmSessions(id).length,pending:pending&&pending.id,done:pcDone(id)}})}})}})}
