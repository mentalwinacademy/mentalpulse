  /* =====================================================================
     DONNÉES : PAGES ET PRESETS
     ===================================================================== */
  var PAGES=[
    {id:'plan',t:'Plan de séance et chrono',cat:'plan',phase:'Préparer'},
    {id:'accueil',t:'Accueil et dépistage',cat:'seance',min:10,phase:'Observer'},
    {id:'lat',t:'Latéralité',cat:'seance',min:15,phase:'Observer'},
    {id:'visu',t:'Tests visuels complémentaires',cat:'seance',min:10,opt:true,phase:'Observer'},
    {id:'posture',t:'Tendance posturale',cat:'seance',min:5,phase:'Observer'},
    {id:'motricite',t:'Préférence motrice et biomécanique',cat:'seance',min:15,opt:true,off:['cabinet'],phase:'Observer'},
    {id:'ecran',t:'Écran physique',cat:'seance',min:45,phase:'Mesurer'},
    {id:'ecran2',t:'Écran physique : compléments',cat:'seance',min:15,opt:true,phase:'Mesurer'},
    {id:'ecran3',t:'Tests physiques du sport',cat:'seance',min:15,on:['tennis','collectif','endurance'],phase:'Mesurer'},
    {id:'ressenti',t:'Ressenti de l\'athlète',cat:'seance',min:10,phase:'Mesurer'},
    {id:'focus',t:'Regard, routine et focus',cat:'seance',min:10,off:['endurance'],phase:'Mesurer'},
    {id:'endurance',t:'Focus attentionnel en endurance',cat:'seance',min:30,on:['endurance'],phase:'Mesurer'},
    {id:'tempo',t:'Tempo de swing',cat:'seance',min:5,on:['golf'],phase:'Mesurer'},
    {id:'video',t:'Analyse vidéo du swing',cat:'seance',min:15,on:['golf'],phase:'Mesurer'},
    {id:'r10',t:'Données Garmin R10',cat:'seance',min:10,opt:true,on:['golf'],phase:'Mesurer'},
    {id:'mental',t:'Profil mental',cat:'seance',min:10,opt:true,off:['cabinet'],phase:'Comprendre'},
    {id:'restit',t:'Synthèse et restitution',cat:'seance',min:15,phase:'Restituer'},
    {id:'rapport',t:'Rapport',cat:'outil',code:'R'},
    {id:'fiche',t:'Fiche athlète',cat:'outil',code:'F'},
    {id:'terrain',t:'Observation vidéo de terrain',cat:'outil',code:'V',off:['cabinet']},
    {id:'synthese',t:"Synthèse de l'athlète",cat:'outil',code:'Y'},
    {id:'bilans',t:'Évolution des bilans',cat:'outil',code:'B'},
    {id:'exos',t:"Banque d'exercices",cat:'outil',code:'E'},
    {id:'suivi',t:'Suivi 6 semaines',cat:'outil',code:'6s'},
    {id:'scope',t:'Champ de compétence',cat:'outil',code:'!'},
    {id:'preuve',t:'Repères et niveau de preuve',cat:'outil',code:'N'},
    {id:'sources',t:'Sources',cat:'outil',code:'S'}
  ];
  var PRESETS={
    golf:[{t:'Bilan complet',pages:'*'},{t:'Séance 1 : profil et regard',pages:['accueil','lat','visu','posture','focus']},{t:'Séance 2 : physique et swing',pages:['ecran','ressenti','tempo','video','r10','mental','restit']},{t:'Aucune page',pages:[]}],
    endurance:[{t:'Bilan complet',pages:'*'},{t:'Séance 1 : profil et focus',pages:['accueil','lat','posture','endurance']},{t:'Séance 2 : physique',pages:['ecran','ecran2','ecran3','ressenti','mental','restit']},{t:'Aucune page',pages:[]}],
    _defaut:[{t:'Bilan complet',pages:'*'},{t:'Séance 1 : profil et regard',pages:['accueil','lat','visu','posture','focus']},{t:'Séance 2 : physique',pages:['ecran','ecran3','ressenti','mental','restit']},{t:'Aucune page',pages:[]}]
  };
  function presetsFor(s){return PRESETS[s]||(s&&PRESETS[SPORTS[s].fam])||PRESETS._defaut}

  /* =====================================================================
     DONNÉES : ÉCRAN PHYSIQUE (lecture par sport / famille)
     ===================================================================== */
  var SCREEN=[
    {id:'toe',n:'Toe touch',o:'Aucun',how:'Pieds joints, genoux tendus, descendre toucher les orteils sans forcer.',
      ev:{base:"Manque de mobilité de la chaîne postérieure : difficulté à garder la posture pendant le geste.",golf:"Manque de mobilité de la chaîne postérieure : tendance à l'extension précoce et à la perte de posture pendant le swing.",velo:"Tendance à tirer la flexion sur le bas du dos plutôt que sur les hanches en position."},
      cor:"Mobilité chaîne postérieure et gainage",ex:'tpi_ee'},
    {id:'pelvis',n:'Bascule du bassin',o:'Aucun',how:'Debout, mains sur les hanches, basculer le bassin avant puis arrière sans bouger le haut du corps.',
      ev:{base:"Contrôle lombo-pelvien limité : posture difficile à tenir sous l'effort.",golf:"Mauvais contrôle lombo-pelvien : souvent la cause profonde d'une extension précoce ou d'une perte de posture.",velo:"Tendance à reporter la flexion sur le bas du dos en position."},
      cor:"Mobilité chaîne postérieure et gainage",ex:'tpi_ee'},
    {id:'torso',n:'Rotation du buste assis',o:'Bâton',how:'Assis, bâton derrière les épaules, tourner le buste à droite puis à gauche, bassin fixe.',
      ev:{base:"Manque de rotation thoracique : perte de puissance, compensée par le bas du dos ou les hanches.",golf:"Manque de rotation thoracique : swing trop « bras » ou changement d'angle de colonne en haut de swing.",tennis:"Tendance à reporter la rotation sur l'épaule à la frappe et au service.",hand:"Tendance à reporter l'effort du tir sur l'épaule.",volley:"Tendance à reporter l'effort de frappe sur l'épaule.",natation:"Tendance à gêner la respiration latérale et le roulis."},
      cor:"Mobilité thoracique et d'épaule",ex:'tpi_thorax'},
    {id:'squat',n:'Squat complet bras levés',o:'Bâton',how:'Bâton au-dessus de la tête, squat complet, talons au sol, bâton au-dessus de la tête.',
      ev:{base:"Mobilité chevilles / hanches / épaules limitée : compensations globales du geste.",golf:"Mobilité globale limitée : swing raccourci ou irrégulier en rythme.",foot:"Tendance à manquer de mobilité de cheville et de hanche.",running:"Tendance à manquer de mobilité de cheville et de hanche dans la foulée.",volley:"Tendance à amortir la réception de saut par le genou.",basket:"Tendance à amortir la réception de saut par le genou."},
      cor:"Mobilité de hanche, de cheville et thoracique",ex:'cheville'},
    {id:'hip',n:'Rotation de hanche (couché)',o:'Tapis',how:"Allongé, genou plié à 90°, pivoter la jambe vers l'intérieur puis l'extérieur sans bouger le bassin.",
      ev:{base:"Manque de rotation de hanche : glissement latéral de l'appui pendant les rotations.",golf:"Tendance au balancement latéral (sway) en montée ou au glissement d'appui en descente.",foot:"Tendance à la raideur de hanche ; une amplitude plus faible a été observée chez des footballeurs avec des symptômes à l'aine (Tak et al., 2016)."},
      cor:"Mobilité et stabilité de hanche",ex:'tpi_sway'},
    {id:'balance',n:'Équilibre unipodal',o:'Aucun',how:'Une jambe, bras croisés, 10 s yeux ouverts puis 10 s yeux fermés, chaque côté.',
      ev:{base:"Contrôle postural limité : à croiser avec le pied d'appui (Latéralité).",golf:"Irrégularité de contact, difficulté à finir le swing en équilibre.",tennis:"Tendance à mal contrôler les appuis au service.",collectif:"Tendance à mal contrôler les appuis et les réceptions.",running:"Tendance à mal stabiliser l'appui à chaque foulée."},
      cor:"Équilibre unipodal progressif",ex:'foot_stab'},
    {id:'shoulder',n:"Rotation d'épaule 90/90",o:'Aucun',how:"Bras à 90° sur le côté, coude à 90°, pivoter l'avant-bras vers le haut sans compenser avec l'épaule ou le dos.",
      ev:{base:"Mobilité d'épaule limitée : amplitude réduite.",golf:"Backswing raccourci, tendance qui s'accentue avec l'âge.",tennis:"Rotation réduite côté bras dominant : tendance à la raideur postérieure de l'épaule.",hand:"La rotation totale compte plus que la seule rotation interne : chaque perte de 5° est associée à plus de risque chez des handballeurs d'élite (Clarsen et al., 2014).",volley:"Rotation réduite côté bras d'attaque : tendance à la raideur postérieure ; la rotation totale compte davantage.",natation:"Rotation externe à surveiller dans les deux sens, trop faible comme trop grande (Walker et al., 2012) : mesure précise à confier au kiné."},
      cor:"Mobilité thoracique et d'épaule",ex:'tpi_thorax'}
  ];
  var SCREEN2=[
    {id:'lat',n:'Lat test (grand dorsal)',o:'Mur',how:"Dos au mur, bras tendus au-dessus de la tête, paumes vers l'avant, glisser les bras le long du mur en gardant bas du dos et coudes au contact.",
      ev:{base:"Raideur du grand dorsal ou de l'épaule : gestes bras au-dessus de la tête limités, compensés par une cambrure.",golf:"Limite l'amplitude du swing complet, souvent compensée par une cambrure.",hand:"Tendance à limiter l'élévation du bras avant le tir.",volley:"Tendance à limiter l'élévation du bras avant la frappe.",natation:"Tendance à mal tenir la position allongée (streamline)."},
      cor:"Étirement du grand dorsal et de l'épaule au mur",ex:'streamline'},
    {id:'cerv',n:'Rotation cervicale',o:'Aucun',how:'Tourner la tête à droite puis à gauche sans bouger les épaules, comparer.',
      ev:{base:"Amplitude cervicale limitée ou asymétrique : maintien du regard sur la cible gêné.",golf:"Maintien du regard sur la balle gêné, tête qui se relève tôt.",velo:"Tendance à la gêne en position basse ou aéro.",natation:"Tendance à gêner la respiration du côté limité."},
      cor:"Mobilité cervicale douce, avis si asymétrie marquée",ex:null},
    {id:'poignet',n:'Mobilité de poignet',o:'Aucun',how:'Bras tendu, plier le poignet vers le haut puis vers le bas, comparer.',
      ev:{base:"Relâchement et précision des frappes ou lancers gênés.",golf:"Relâchement du club et angle du poignet à l'impact gênés."},
      cor:"Mobilité de poignet douce",ex:null},
    {id:'bridge',n:'Pont avec extension de jambe',o:'Tapis',how:'Sur le dos, genoux pliés, lever le bassin puis tendre une jambe en gardant le bassin stable, comparer.',
      ev:{base:"Stabilité fessiers/gainage postérieur limitée : perte de puissance du bas du corps.",golf:"Lien avec l'extension précoce et la perte de puissance.",running:"Tendance à mal contrôler le bassin en appui.",velo:"Tendance à mal stabiliser le bassin sur la selle."},
      cor:"Gainage postérieur et stabilité fessiers",ex:'tpi_ee'},
    {id:'lqr',n:'Rotation du bas du corps (debout)',o:'Aucun',how:'Pieds joints, genoux fléchis, tourner bassin et jambes sans bouger le haut du corps.',
      ev:{base:"Glissement d'appui latéral pendant les rotations.",golf:"Balancement latéral (sway) ou glissement d'appui."},
      cor:"Mobilité et stabilité de hanche",ex:'tpi_sway'}
  ];
  var ALLSCREEN=SCREEN.map(function(s){return {s:s,key:'sc-'+s.id,comp:false}}).concat(SCREEN2.map(function(s){return {s:s,key:'sc2-'+s.id,comp:true}}));

  /* =====================================================================
     DONNÉES : TESTS PHYSIQUES DU SPORT
     type : lr-num (valeur G/D), lr-sel (choix G/D), num, sel, ybal
     ===================================================================== */
  var TESTS3=[
    {id:'ktw',n:'Knee-to-wall (fente en charge)',on:['running','foot','volley','basket'],lvl:'<span class="badge b-ok">Fiable</span>',type:'lr-num',unit:'cm',
      how:"Face au mur, reculer le pied jusqu'à la distance maximale où le genou touche encore le mur sans que le talon décolle. Mesurer gros orteil-mur. Option : angle du tibia avec l'inclinomètre du téléphone.",
      ev:"Mobilité de cheville : pas de seuil établi en cm (1 cm ≈ 3,6°). Repère de 36,5° proposé chez de jeunes basketteurs, à confirmer."},
    {id:'ktwa',n:'Knee-to-wall : angle au téléphone',on:['running','foot','volley','basket'],lvl:'<span class="badge b-warn">Seuil plausible</span>',type:'lr-num',unit:'°',
      how:"Téléphone posé sur le tibia pendant le knee-to-wall. Facultatif.",ev:"Sous 36,5°, davantage de tendinopathies rotuliennes chez de jeunes basketteurs (Backman et Danielson, 2011), seuil à confirmer."},
    {id:'sls',n:'Squat unipodal',on:['running','foot','volley','basket'],lvl:'<span class="badge b-vio">Observation</span>',type:'lr-sel',opts:[['bonne','Bonne'],['moyenne','Moyenne'],['mauvaise','Mauvaise']],
      how:"5 squats sur une jambe. Observer tenue générale, tronc, bassin, hanche, genou (critères de Crossley), puis noter bonne, moyenne ou mauvaise.",
      ev:"Contrôle du genou et de la hanche en appui. Observation qualitative, pas de seuil (validité discriminante limitée)."},
    {id:'ybal',n:'Y-balance au ruban adhésif',on:['foot','running'],lvl:'<span class="badge b-ok">Fiable</span>',type:'ybal',
      how:"Trois directions au sol (antérieure, postéro-médiale, postéro-latérale). Sur une jambe, pousser le plus loin possible avec l'autre pied. Longueur de jambe : épine iliaque antéro-supérieure à la malléole interne.",
      ev:"Écart antérieur de 4 cm ou plus entre les côtés relevé par Plisky et al. (2006). Valeur prédictive de blessure faible : un écart est une tendance, pas un risque établi."},
    {id:'ckc',n:'CKCUEST (stabilité épaules)',on:['tennis','hand','volley'],lvl:'<span class="badge b-warn">Plausible</span>',type:'num',unit:'touches',
      how:"Position de pompes, mains écartées de 91 cm. En 15 s, une main vient toucher l'autre le plus de fois possible, en alternant. À genoux possible.",
      ev:"21 touches ou moins : repère issu du football américain (petit échantillon). Fiabilité bonne."},
    {id:'ep',n:"Écart de rotation d'épaule",on:['tennis','hand','volley'],lvl:'<span class="badge b-warn">À orienter</span>',type:'sel',opts:[['non','Pas d\'écart visible'],['oui','Rotation interne visiblement réduite côté dominant']],
      how:"Comparer à l'œil la rotation interne des deux épaules en position 90/90. Une mesure fiable demande un goniomètre et la stabilisation de l'omoplate : kinésithérapeute.",
      ev:"Une perte de rotation interne côté dominant est décrite chez les joueurs d'élite (Kibler, 1996) ; le déficit de rotation totale compte davantage (Wilk, 2011)."},
    {id:'sar',n:'Sit-and-reach',on:['velo'],lvl:'<span class="badge b-warn">Plausible</span>',type:'num',unit:'cm',
      how:"Assis jambes tendues, pieds contre une boîte ou un mur, glisser les mains vers l'avant. Noter la distance au-delà (+) ou en deçà (-) des pieds.",
      ev:"Validité modérée pour la souplesse des ischio-jambiers, faible pour le bas du dos. Pas de seuil cycliste."},
    {id:'thomas',n:'Test de Thomas modifié',on:['velo','running'],lvl:'<span class="badge b-vio">Indicatif</span>',type:'lr-sel',opts:[['sous','Cuisse à l\'horizontale ou dessous'],['dessus','Cuisse au-dessus de l\'horizontale']],
      how:"Assis au bord d'une table, rouler sur le dos en ramenant un genou contre la poitrine ; observer la cuisse de la jambe pendante.",
      ev:"Validité faible sans contrôle du bassin : indicatif seulement. Diagnostiquer une rétraction relève du kiné."},
    {id:'streamline',n:'Position allongée (streamline)',on:['natation'],lvl:'<span class="badge b-vio">À tester</span>',type:'sel',opts:[['ok','Bras tendus contre les oreilles sans cambrer'],['cambre','Seulement en cambrant le bas du dos'],['impossible','Bras impossibles à aligner']],
      how:"Debout dos au mur, bras tendus au-dessus de la tête, mains superposées, chercher à coller bras et bas du dos au mur.",
      ev:"Aucun protocole ni seuil validé : observation à mettre en face du lat test."}
  ];

  /* =====================================================================
     DONNÉES : RESSENTI (questions par sport / famille)
     ===================================================================== */
  var FEEL=[
    {id:'feel-poids',q:'Où sens-tu ton poids sous les pieds en fin de geste ?',off:['natation','velo'],opts:[['avant','Sur le pied avant'],['reparti','Réparti'],['arriere','Resté sur le pied arrière'],['nsp','Je ne sais pas']]},
    {id:'feel-tension',q:'Sens-tu une tension pendant ou juste après le geste ?',opts:[['non','Non'],['dos','Bas du dos'],['epaule','Épaule ou cervicales'],['poignet','Poignet ou avant-bras'],['jambes','Genou, cheville ou pied'],['autre','Ailleurs']]},
    {id:'feel-regard',q:"Regardes-tu la balle au moment de l'impact ?",on:['golf'],opts:[['oui','Oui, nettement'],['non','Je la perds des yeux avant'],['nsp','Je ne sais pas']]},
    {id:'feel-hanches',q:"Que sens-tu de tes hanches à l'impact ?",on:['golf'],opts:[['ouvertes','Ouvertes vers la cible'],['fermees','Encore fermées'],['nsp','Je ne sais pas']]},
    {id:'feel-poignet',q:"Que sens-tu de ton poignet côté cible à l'impact ?",on:['golf'],opts:[['ferme','Ferme, aligné'],['casse','Plié, « cassé »'],['nsp','Je ne sais pas']]},
    {id:'feel-buste',q:'En haut de swing, ton buste te semble-t-il plus tourné que tes hanches ?',on:['golf'],opts:[['oui','Oui, nettement'],['non','Non, ça tourne ensemble'],['nsp','Je ne sais pas']]},
    {id:'feel-t-contact',q:'Au service, vois-tu la balle au moment du contact ?',on:['tennis'],opts:[['oui','Oui'],['non','Non, je la perds avant'],['nsp','Je ne sais pas']]},
    {id:'feel-t-poids',q:'Au service, sens-tu ton poids partir vers l\'avant ?',on:['tennis'],opts:[['oui','Oui'],['arriere','Il reste en arrière'],['nsp','Je ne sais pas']]},
    {id:'feel-c-cible',q:'Au tir ou à la frappe sous pression, où regardes-tu ?',on:['collectif'],opts:[['cible','Ma cible'],['gardien','Le gardien ou le défenseur'],['ballon','Le ballon'],['nsp','Je ne sais pas']]},
    {id:'feel-c-faible',q:'Es-tu à l\'aise avec ton côté faible (pied ou main) ?',on:['collectif'],opts:[['oui','Oui'],['moyen','Moyennement'],['non','Non']]},
    {id:'feel-r-appui',q:'Sur quelle partie du pied sens-tu ton attaque du sol ?',on:['running'],opts:[['avant','Avant du pied'],['milieu','Milieu'],['talon','Talon'],['nsp','Je ne sais pas']]},
    {id:'feel-v-gene',q:'Sens-tu une gêne sur le vélo ?',on:['velo'],opts:[['non','Non'],['nuque','Nuque ou épaules'],['dos','Bas du dos'],['genoux','Genoux'],['mains','Mains ou poignets']]},
    {id:'feel-n-resp',q:'De quel côté respires-tu le plus facilement ?',on:['natation'],opts:[['D','Droite'],['G','Gauche'],['deux','Les deux'],['nsp','Je ne sais pas']]},
    {id:'feel-combat',q:'Sous pression, que regardes-tu chez l\'adversaire ?',on:['combat'],opts:[['centre','Le buste ou la tête'],['poings','Les poings'],['jambes','Les jambes'],['nsp','Je ne sais pas']]}
  ];

  /* =====================================================================
     DONNÉES : EXERCICES
     ===================================================================== */
  var OK='<span class="badge b-ok">Solide</span>',PL='<span class="badge b-warn">Plausible</span>',AT='<span class="badge b-vio">À tester</span>';
  var EX=[
    {id:'qe',off:['endurance'],name:'Quiet eye : dix gestes',cat:'Regard et routine',goal:'Stabiliser le regard avant le geste',mat:'Cible du sport, partenaire ou téléphone',how:"Choisir une cible précise, poser le regard sur elle avant le geste et le garder stable jusqu'à la fin du mouvement. La durée se règle avec l'athlète : ne pas viser une durée. Un partenaire valide chaque essai.",dose:'10 essais, 3 fois par semaine',prog:'Statique, puis fatigue ou distraction, puis enjeu.',care:'',ev:PL},
    {id:'golfqe',on:['golf'],name:'Regard stable au putting',cat:'Regard et routine',goal:'Stabiliser le regard avant et pendant le putt',mat:'Green ou tapis',how:"Regard sur l'arrière de la balle, regard vers le trou au plus trois fois, puis un regard final stable sur la balle, gardé pendant tout le mouvement et un court instant après le contact. La durée de ce regard se règle avec chaque joueur : ne pas viser une durée.",dose:'20 putts, 2 à 3 fois par semaine',prog:'Ajouter un enjeu une fois la routine automatique.',care:'5.12.124 : la durée de la fixation finale ne distingue pas les putts réussis des putts ratés (étude de 2024 sur 28 golfeurs) ; le seul essai en compétition date de 2011 (22 golfeurs).',ev:PL},
    {id:'foot_penalty',on:['foot'],name:'Quiet eye penalty',cat:'Regard et routine',goal:'Tirer vers sa cible sous pression',mat:'But, ballon',how:"Choisir le coin visé et le fixer, puis ramener le regard sur le ballon au point de contact ; ne pas regarder le gardien. Répéter sous pression simulée (score, public).",dose:'10 tirs, 2 fois par semaine, 7 semaines',prog:'Ajouter un gardien, puis un enjeu.',care:'',ev:OK},
    {id:'gk_lecture',on:['foot','hand'],name:'Gardien : lecture des indices',cat:'Regard et routine',goal:'Lire le tireur plutôt que réagir tôt',mat:'Tireurs, vidéo possible',how:"Observer la jambe d'appui et la course d'élan (foot) ou le bras et le ballon (hand), retarder le déclenchement. Sur vidéo, arrêter l'image juste avant le tir et faire prédire le côté.",dose:'15 min, 1 à 2 fois par semaine',prog:'Varier les tireurs, inclure des gauchers.',care:'',ev:PL},
    {id:'tennis_antic',on:['tennis'],name:'Anticipation sur vidéo',cat:'Regard et routine',goal:"Anticiper la direction du coup adverse",mat:'Vidéos d\'adversaires',how:"Arrêter la vidéo juste avant l'impact, faire prédire la direction, puis donner un retour sur les indices corporels (épaules, raquette, lancer).",dose:'15 min, 2 fois par semaine',prog:'Réduire le temps d\'exposition, passer au terrain.',care:'',ev:OK},
    {id:'gauchers',on:['tennis','hand','volley'],name:'Exposition aux gauchers',cat:'Regard et routine',goal:'Mieux anticiper les adversaires gauchers',mat:'Partenaires gauchers',how:"Programmer régulièrement des séquences face à des gauchers (échanges, tirs, attaques) avec prédiction annoncée.",dose:'Une séquence par semaine',prog:'En match d\'entraînement.',care:'',ev:PL},
    {id:'volley_recep',on:['volley'],name:'Réception : suivre la balle tôt',cat:'Regard et routine',goal:'Suivi précoce et regard stable',mat:'Serveur, ballon',how:"Regard sur le serveur et la balle dès le lancer, suivre la balle tôt en début de vol, garder le regard stable devant la balle jusqu'au contact des avant-bras.",dose:'20 réceptions, 2 fois par semaine',prog:'Services plus rapides, puis enjeu.',care:'',ev:PL},
    {id:'combatregard',on:['combat'],name:'Regard centré',cat:'Regard et routine',goal:'Fixer une zone centrale plutôt que les membres',mat:'Partenaire',how:"Fixer le tronc ou la tête de l'adversaire, lire appuis et mains en périphérie.",dose:'Rounds de 2 min, 2 fois par semaine',prog:'Plus de vitesse et d\'incertitude.',care:'',ev:OK},
    {id:'endu_talk',on:['endurance'],name:'Discours interne motivationnel',cat:'Focus en endurance',goal:"Diminuer l'effort perçu dans le dur",mat:'Aucun',how:"Choisir 2 à 4 phrases courtes et positives (« je reste solide », « relâche »), les utiliser à l'entraînement aux moments durs, en début puis en fin de séance.",dose:'Chaque séance, 2 semaines',prog:'Adapter les phrases à chaque phase de l\'effort.',care:'',ev:OK},
    {id:'endu_plan',on:['endurance'],name:'Plan attentionnel par phase',cat:'Focus en endurance',goal:'Savoir changer de focus selon la phase',mat:'Aucun',how:"Au départ : surveiller sensations et allure. Dans le dur : phrase motivationnelle. Pour tenir : repère externe ou relâchement. Faire le point après chaque séance (planifier, surveiller, évaluer).",dose:'Sur les séances clés',prog:'Le tester en compétition secondaire.',care:'',ev:PL},
    {id:'endu_contrast',on:['endurance'],name:'Blocs de contraste attentionnel',cat:'Focus en endurance',goal:'Découvrir le focus le moins coûteux pour soi',mat:'Montre, cardio si possible',how:"Blocs de 6 min à allure fixe : sans consigne, focus technique, sensations globales, repère externe. Noter effort perçu et talk test à chaque bloc.",dose:'Une séance',prog:'Répéter à une allure plus soutenue.',care:'',ev:AT},
    {id:'doux',name:'Regard doux (relâchement visuel)',cat:'Regard et routine',off:['endurance'],goal:'Relâcher la tension visuelle',mat:'Aucun',how:'Paumes chaudes sur les yeux fermés 30 s, respiration lente, puis regard large sans fixer 30 s.',dose:'1 min avant et après un travail de fixation',prog:'Entre deux actions en match.',care:''},
    {id:'bino',off:['endurance'],name:'Visée binoculaire',cat:'Visée',goal:"Ignorer l'image du second œil sans le fermer",mat:'Tube, cible à 5 m',how:"Tube devant l'œil directeur, deux yeux ouverts, laisser de côté l'image fantôme.",dose:'2 min, 3 fois par semaine',prog:'Ajouter le geste.',care:'Arrêter en cas de double vision et orienter.'},
    {id:'pencil',name:'Pencil push-ups (convergence)',cat:'Oculomotricité',goal:'Confort de la convergence',mat:'Stylo',how:"Fixer une lettre, rapprocher vers le nez jusqu'au dédoublement, puis reculer.",dose:'10 répétitions par jour',prog:'Allonger la fixation.',care:'Pas si drapeau rouge coché.'},
    {id:'hart',off:['endurance'],name:'Tableau de Hart (saccades)',cat:'Oculomotricité',goal:'Fixations rapides près / loin',mat:'Tableau de lettres, fiche',how:'Lire une lettre de près puis une du mur, en alternance, tête immobile.',dose:'2 min, 3 fois par semaine',prog:'Plus vite, puis tête en mouvement.',care:''},
    {id:'marsden',off:['endurance'],name:'Balle suspendue (poursuite)',cat:'Oculomotricité',goal:'Poursuite visuelle',mat:'Balle, ficelle',how:'Balle en pendule, suivre des yeux tête immobile, lire la lettre visible.',dose:'2 x 1 min, 3 fois par semaine',prog:'Plus ample, plus vite.',care:''},
    {id:'peri',off:['endurance'],name:'Vision périphérique',cat:'Champ visuel',goal:'Lire autour sans quitter la cible',mat:'Partenaire',how:'Fixer un point central ; nommer les chiffres présentés sur les côtés sans bouger les yeux.',dose:'3 x 20 essais, 2 fois par semaine',prog:'Plus court, puis dans le geste.',care:''},
    {id:'regle',off:['endurance'],name:'Test de la règle (réaction)',cat:'Réaction',goal:'Temps de réaction visuel',mat:'Règle de 30 cm',how:'Règle lâchée sans prévenir, la saisir ; moyenne sur 5 essais.',dose:'5 essais par semaine',prog:'Alterner les mains.',care:''},
    {id:'tpi_ee',name:'Correctif extension précoce / gainage postérieur',cat:'Physique',goal:'Mobilité de hanche et gainage anti-extension',mat:'Mur, bâton',how:"Dos à quelques cm d'un mur, bâton en travers des hanches, geste de rotation sans toucher le mur ; puis pont fessier une jambe sans cambrer.",dose:'2 x 10, 3 fois par semaine',prog:'Légère charge sur le pont.',care:'Arrêter si douleur lombaire et orienter.',ev:PL},
    {id:'tpi_sway',name:'Mobilité et stabilité de hanche',cat:'Physique',goal:"Garder l'appui central pendant la rotation",mat:'Tapis, élastique',how:'Rotations de hanche 90/90 au sol sans les mains, puis marche latérale élastique aux chevilles.',dose:'2 x 8 rotations, 2 x 10 pas, 3 fois par semaine',prog:'Plus lent et plus ample.',care:'',ev:PL},
    {id:'foot_stab',name:'Équilibre unipodal progressif',cat:'Physique',goal:"Stabilité du pied d'appui",mat:'Aucun, puis coussin',how:'Une jambe, bras croisés, 20 s yeux ouverts puis fermés, puis léger déséquilibre annoncé.',dose:'3 séries par jambe, 3 fois par semaine',prog:'Surface instable, puis geste du sport.',care:''},
    {id:'tpi_thorax',name:"Mobilité thoracique et d'épaule",cat:'Physique',goal:'Rotation du haut du corps sans compensation',mat:'Tapis',how:"« Open book » allongé sur le côté, ouvrir le bras en tournant le buste, bassin immobile ; puis épaule en 90/90.",dose:'2 x 8 par côté, 3 fois par semaine',prog:'Tenir 2 s en fin d\'amplitude.',care:''},
    {id:'cheville',on:['running','foot','volley','basket'],name:'Mobilité de cheville en fente',cat:'Physique',goal:'Gagner en flexion de cheville',mat:'Mur',how:"Position du knee-to-wall, amener le genou vers le mur sans décoller le talon, en rythme, puis tenir 2 s.",dose:'2 x 15 par côté, chaque jour',prog:'Reculer le pied de 1 cm quand c\'est facile.',care:'Arrêter si douleur.',ev:PL},
    {id:'sls_prog',on:['running','foot','volley','basket'],name:'Squat unipodal contrôlé',cat:'Physique',goal:'Contrôle du genou et de la hanche en appui',mat:'Miroir',how:'Squat sur une jambe devant un miroir, genou dans l\'axe du pied, bassin horizontal, amplitude courte puis plus profonde.',dose:'3 x 8 par jambe, 3 fois par semaine',prog:'Plus profond, puis sur surface instable.',care:'',ev:PL},
    {id:'epaule_post',on:['tennis','hand','volley'],name:"Mobilité douce de l'arrière de l'épaule",cat:'Physique',goal:'Entretenir la rotation interne',mat:'Aucun',how:"Bras tendu devant, le ramener doucement vers la poitrine avec l'autre main (étirement croisé), sans douleur.",dose:'3 x 30 s, après la séance',prog:'Tenir plus longtemps.',care:'Écart marqué ou douleur : kinésithérapeute.',ev:PL},
    {id:'streamline',on:['natation'],name:'Position allongée au mur',cat:'Physique',goal:'Aligner bras et bas du dos',mat:'Mur',how:'Dos au mur, bras tendus au-dessus de la tête, mains superposées, chercher à coller bras et bas du dos, respirer calmement.',dose:'3 x 30 s par jour',prog:'Monter les bras sans cambrer.',care:'',ev:AT}
  ];
  var exById={};EX.forEach(function(e){exById[e.id]=e});

  var WK={
    base:{h:['Fixation /10','Réussite /10'],w:['Bilan, profil, premier quiet eye','Quiet eye niveau 1, regard doux','Quiet eye niveau 1, exercice choisi','Quiet eye niveau 2 (fatigue ou distraction)','Quiet eye niveau 2, exercice choisi','Quiet eye niveau 3 (enjeu)','Retest et bilan']},
    endurance:{h:['Effort perçu /10','Aisance /10'],w:['Bilan, blocs de contraste','Discours interne, semaine 1','Discours interne, semaine 2','Plan attentionnel sur une séance clé','Plan attentionnel, allure plus soutenue','Plan attentionnel en compétition secondaire','Retest et bilan']}
  };
  var TEND={
    terrien:{label:'Terrien',impl:{base:"appui plutôt arrière, dissociation haut/bas du corps, ancrage marqué",golf:"appui plutôt arrière/talon, stance large, dissociation haut/bas du corps, pivot plus haut, ancrage plus marqué au putting"}},
    aerien:{label:'Aérien',impl:{base:"appui plutôt avant, rotation plus associée haut/bas du corps, mobilité",golf:"appui plutôt avant/avant-pied, stance resserrée, rotation plus associée, pivot plus bas, jeu plus mobile au putting"}}
  };
