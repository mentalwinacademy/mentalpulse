  /* =====================================================================
     STIMULATION BILATÉRALE + EXERCICES GUIDÉS (espace Cabinet) : écran piloté par le praticien (bouton `#bEmdr`, lien `[data-emdr]`).
     Stimulation : cible horizontale / verticale / diagonales / cercle / huit / sauts / loin-près / point fixe, tapotement (écran en deux moitiés),
     yeux fermés (son et vibration seuls), guide de respiration ; son doux alterné gauche / droite au casque (Web Audio), vibration
     (navigator.vibrate : Android seulement) ; ralentissement progressif de fin de série. Réglages libres dans localStorage `adnwin_emdr`.
     Exercices guidés (`EX`) : trame de départ écrite par l'appli, à adapter à la formation du praticien ; niveau « Plausible » ou « À tester »
     (jamais « Solide » : pas de source dans la page Sources) ; mesures avant / après chaque série (SUD, VOC, vivacité, émotion, envie, calme,
     confiance, tension) ; résumé copiable ; enregistrement facultatif dans le dossier du client (`store.__emdr`, fusionné par id, jamais envoyé à l'IA).
     Aucun suivi des yeux ; ne rien promettre sur l'effet des mouvements oculaires (leur rôle propre reste débattu).
     ===================================================================== */
  (function(){
    var KEY='adnwin_emdr';
    var D={pat:'h',cyc:1.6,amp:90,size:56,col:'#ffd23f',bg:'#101820',vis:true,aud:true,vib:false,vol:25,snd:'doux',dur:30,lin:false,slow:false,fx:0,fy:0};
    var S=Object.assign({},D);
    try{var raw=JSON.parse(localStorage.getItem(KEY)||'null');if(raw)S=Object.assign(S,raw)}catch(e){}
    var mode='home',cur=null,snap=null;
    function save(){if(mode==='free'||mode==='home'){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}}
    var PATS=[['h','Horizontal'],['v','Vertical'],['d1','Diagonale ↗'],['d2','Diagonale ↘'],['c','Cercle'],['i','Huit'],['jump','Sauts gauche / droite'],['zoom','Loin / près'],['fix','Point fixe'],['pulse','Tapotement (deux côtés)'],['none','Yeux fermés (son, vibration)'],['pacer','Respiration guidée']];
    var COLS=['#ffd23f','#ff6b6b','#4cc9f0','#80ed99','#ffffff','#b5179e'];
    var BGS=[['#101820','Nuit'],['#000000','Noir'],['#e9eef2','Clair'],['#1d3b34','Vert sombre']];
    var MS={sud:['Gêne (SUD)',0,10,'0 = aucune, 10 = maximale'],voc:['Validité de la pensée positive (VOC)',1,7,'1 = pas vrai, 7 = tout à fait vrai'],viv:["Vivacité de l'image",0,100,'0 = aucune, 100 = très nette'],emo:['Émotion ressentie',0,100,'0 = aucune, 100 = très forte'],env:["Envie de fumer",0,100,'0 = aucune, 100 = très forte'],calm:['Calme',0,10,'0 = pas du tout, 10 = très calme'],conf:['Confiance',0,10,'0 = aucune, 10 = totale'],tens:['Tension dans le corps',0,10,'0 = aucune, 10 = maximale']};
    var BASE={pat:'h',cyc:1.2,amp:90,lin:false,dur:30,vol:25,snd:'doux',vis:true,aud:true,vib:false,slow:false,fx:0,fy:0};
    var SOFT={pat:'h',cyc:2.8,amp:70,dur:20,vol:18,snd:'doux',slow:true};
    var CAT={stab:'Stabilisation et ressources',calme:'Calme et retour au calme',cible:'Souvenirs et cibles',tabac:'Tabac',addic:'Autres addictions et habitudes',sport:'Sport et performance',proto:'Protocoles complets (DSA)'};
    /* Rappels de sécurité (formation PNP 5.6, d'après Levine, Somatic Experiencing ; niveau de preuve « modéré » selon le PDF, source non vérifiée, non ajoutée à la page Sources). Validés par Darius le 28/10/2026. */
    var RULES=["Ressourcer d'abord : installer un état corporel de sécurité (lieu sûr, ancrage) où la personne peut revenir.","Titration : aborder la difficulté « goutte à goutte », en petites doses, jamais d'un bloc.","Pendulation : alterner entre l'activation et la ressource ; si l'activation monte trop, ramener la personne à sa ressource.","Décharge : tremblements, soupirs, bâillements, chaleur peuvent accompagner la fin d'une réponse de stress ; laisser faire sans commenter.","Trauma réel (accident, violence, blessure grave) : orienter vers une prise en charge validée (EMDR, TCC centrée trauma) ; cet écran n'est pas un traitement."];
    var SAFE="Si la détresse monte trop ou si la personne se dissocie : arrête la série, ramène-la dans l'ici et maintenant (exercice « Ancrage 5-4-3-2-1 ») avant de continuer.";
    /* Trames de départ : à adapter à ta formation et à ton protocole. */
    var EX=[
      {id:'lieusur',cat:'stab',t:'Lieu sûr',lvl:'Plausible',m:['calm'],stim:Object.assign({},SOFT),intro:"Installer un lieu réel ou imaginaire associé au calme. Sert de ressource de stabilisation.",steps:["Inviter la personne à choisir un lieu où elle se sent en sécurité (réel, imaginaire ou souvenir).","Faire détailler : ce qu'elle voit, entend, sent, ce que son corps ressent.","Repérer l'émotion et la sensation corporelle agréables ; choisir un mot ou une image-clé.","Lancer une série courte et lente. Demander : « Qu'est-ce qui vient ? ». Poursuivre si c'est positif.","Répéter 4 à 6 séries courtes, tant que le ressenti reste agréable.","Tester avec le mot-clé, puis avec un très léger inconfort : la ressource tient-elle ?"]},
      {id:'contenant',cat:'stab',t:'Contenant',lvl:'Plausible',m:['tens'],stim:Object.assign({},SOFT,{dur:15}),intro:"Imaginer un contenant solide où déposer ce qui dérange entre les séances.",steps:["Demander d'imaginer un contenant très solide (coffre, boîte, bocal…) : forme, matière, fermeture.","Faire placer dedans ce qui dérange (pensées, images, sensations) et le fermer.","Faire choisir où le ranger, et comment le retrouver au besoin.","Série lente et courte pour installer l'image, puis tester : « Qu'est-ce que vous remarquez ? ».","Convenir d'un signal pour l'utiliser entre les séances."]},
      {id:'papillon',cat:'stab',t:'Papillon (autotapotement)',lvl:'Plausible',m:['calm'],stim:{pat:'pulse',cyc:1.4,dur:45,aud:true,vol:15,vib:false,slow:true,vis:true},intro:"La personne croise les bras sur la poitrine et tapote en alternance, au rythme des deux côtés de l'écran. Peut se faire seule ensuite.",steps:["Montrer la position : bras croisés, mains sur les épaules ou le haut du torse.","Régler le rythme : un côté de l'écran s'éclaire, la personne tapote de ce côté.","Pensée ou ressenti agréable en tête (lieu sûr, ressource) pendant le tapotement.","Série courte, lente, puis demander le ressenti.","Expliquer qu'elle pourra le refaire seule, sans écran."]},
      {id:'protectrice',cat:'stab',t:'Figures ressources (protectrice, nourricière, sage)',lvl:'À tester',m:['conf','calm'],stim:Object.assign({},SOFT,{dur:20}),intro:"Installer des figures ressources (réelles, imaginaires, animales ou symboliques) : protectrice, nourricière, sage.",steps:["Choisir la figure à installer (protectrice, nourricière ou sage).","Faire décrire : apparence, voix, ce qu'elle ferait ou dirait, la sensation dans le corps.","Série lente et courte sur le ressenti positif.","Répéter 3 à 5 séries tant que c'est agréable.","Tester la figure avec un très léger inconfort ; ajuster si besoin."]},
      {id:'ressource',cat:'stab',t:'État ressource (calme, confiance, courage)',lvl:'Plausible',m:['conf','calm'],stim:Object.assign({},SOFT,{dur:20}),intro:"Renforcer une qualité utile (calme, confiance, courage) à partir d'un moment où elle était présente.",steps:["Nommer la qualité à renforcer.","Chercher un souvenir ou une image où elle était présente, même un court instant.","Détailler : image, sensation dans le corps, pensée positive associée.","Séries lentes et courtes sur ce ressenti.","Faire imaginer la qualité dans une situation future difficile, et la renforcer."]},
      {id:'ancrage',cat:'calme',t:'Ancrage 5-4-3-2-1',lvl:'Plausible',m:['calm'],noStim:true,stim:{},intro:"Ramener dans l'ici et maintenant par les sens. À utiliser en cas de montée de détresse ou de dissociation.",steps:["Nommer 5 choses que la personne voit autour d'elle.","Nommer 4 choses qu'elle peut toucher (et les toucher).","Nommer 3 sons qu'elle entend.","Nommer 2 odeurs (ou 2 choses qu'elle aime sentir).","Nommer 1 goût, puis sentir ses pieds au sol et le dossier de la chaise.","Orienter dans le temps et l'espace : « Où êtes-vous ? Quelle date ? Qui est avec vous ? »"]},
      {id:'respi',cat:'calme',t:'Respiration guidée (5 s / 5 s)',lvl:'Plausible',m:['calm','tens'],stim:{pat:'pacer',cyc:10,dur:120,aud:true,vol:12,vib:false,vis:true,slow:false,snd:'doux'},intro:"Cercle qui grandit à l'inspiration et rétrécit à l'expiration, avec un signal doux. Respiration lente, autour de 6 cycles par minute.",steps:["Installer la personne confortablement, pieds au sol.","Lui demander d'inspirer par le nez quand le cercle grandit, d'expirer doucement quand il rétrécit.","Lancer 2 minutes. Elle peut fermer les yeux et suivre le signal sonore.","Demander le ressenti (calme, tension) avant et après.","Expliquer qu'elle peut le refaire seule, 5 minutes par jour."]},
      {id:'retour',cat:'calme',t:'Retour au calme de fin de séance',lvl:'Plausible',m:['calm','tens'],stim:{pat:'h',cyc:3.5,amp:60,dur:60,vol:12,snd:'doux',slow:true,aud:true,vis:true,vib:false},intro:"Mouvement lent et doux pour terminer la séance et se recentrer, surtout après un travail sur un souvenir.",steps:["Revenir sur le lieu sûr ou la ressource installée.","Série lente, avec ralentissement progressif.","Vérifier l'orientation (ici, maintenant) et le niveau de calme avant de quitter.","Rappeler le contenant et les consignes entre les séances."]},
      {id:'envieprod',cat:'addic',t:"Envie d'un produit ou d'une habitude (alcool, cannabis, écrans, jeux)",lvl:'À tester',m:['viv','env'],stim:Object.assign({},BASE,{dur:25}),intro:"Même trame que l'envie de fumer, pour un autre produit ou une autre habitude. Les protocoles centrés sur l'envie (DeTUR, CravEx) ont peu d'essais, surtout sur l'alcool ; à utiliser avec ton suivi, pas à la place.",steps:["Faire évoquer une situation précise où l'envie est forte (lieu, moment, émotion, geste).","Noter la vivacité de l'image et l'intensité de l'envie (0 à 100).","Faire garder l'image en tête pendant la série (20 à 30 s).","Noter à nouveau vivacité et envie ; faire 3 séries.","Faire repérer ce qui a changé, puis le lier à la réponse prévue dans le plan de prévention de la rechute."]},
      {id:'rechuteemdr',cat:'addic',t:"Écart ou rechute : honte et culpabilité",lvl:'À tester',m:['sud','viv'],stim:Object.assign({},BASE),intro:"Revisiter le moment d'un écart ou d'une rechute qui revient avec honte ou culpabilité, pour que l'épisode devienne une information et non une preuve d'échec.",steps:["Identifier l'image ou le moment de l'écart qui gêne le plus (ce qu'on voit, ce qu'on se dit).","Noter la gêne (SUD) et la vivacité de l'image.","Séries de stimulation en gardant l'épisode en tête, « Qu'est-ce qui vient ? ».","Noter à chaque série ; repérer la phrase sur soi qui apparaît (« je suis nul »).","Terminer par ce que l'épisode apprend (déclencheur, moment, ressource manquante) et par une image de soi qui reprend le plan."]},
      {id:'deuilemdr',cat:'cible',t:'Deuil : scène du décès ou de la rupture qui revient',lvl:'À tester',m:['sud','viv'],stim:Object.assign({},BASE),intro:"Pour une scène précise (annonce, dernier moment, découverte, rupture) qui revient en images ou en émotions fortes. Distinguer le deuil douloureux d'un traumatisme : si les images intrusives dominent, évaluer avec le PCL-5. Ne pas commencer sans préparation ni stabilisation.",steps:["Identifier la scène la plus pénible (l'image, le bruit, la phrase) et ce qu'elle dit sur soi.","Noter la gêne (SUD) et la vivacité de l'image.","Séries de stimulation en gardant la scène en tête, « Qu'est-ce qui vient ? ».","Noter à chaque série ; surveiller que la personne reste ancrée dans le présent.","Terminer par l'image positive du lien (un souvenir chaleureux) et ce que la personne garde de l'autre."]},
      {id:'paniqueemdr',cat:'cible',t:'Première crise de panique ou sensation redoutée',lvl:'À tester',m:['sud','viv'],stim:Object.assign({},BASE),intro:"Pour le souvenir de la première crise ou d'une sensation corporelle qui a fait très peur. Limites : l'exposition aux sensations a davantage de preuves pour la panique, l'EMDR se place en complément.",steps:["Identifier le moment de la première crise (où, avec qui, ce que la personne s'est dit).","Noter la gêne (SUD) et la vivacité de l'image.","Séries de stimulation en gardant le moment en tête.","Noter à chaque série ; repérer la phrase catastrophique (« je vais mourir », « je deviens fou »).","Terminer par une image où la personne reste en sécurité et regarde la sensation passer."]},
      {id:'phobie',cat:'proto',t:'Phobie spécifique : passé, présent, futur (trois volets)',lvl:'À tester',m:['sud','calm'],post:['sud','calm'],stim:Object.assign({},BASE),intro:"Trame en trois volets pour une peur précise liée à un événement : le passé (souvenir fondateur), le présent (déclencheurs actuels), le futur (se voir agir). Ne remplace pas l'exposition progressive : elle la prépare ou la complète. Trame de départ à adapter à ta formation ; preuves limitées pour les phobies (quelques essais, dentaire et avion).",steps:["Repérer la peur, noter la gêne (SUD) quand la personne pense au déclencheur, vérifier le soutien disponible et les contre-indications.","Installer une ressource de stabilisation (lieu sûr, état ressource) avant de commencer.","Volet passé : cibler l'événement fondateur ou le souvenir le plus ancien lié à la peur ; séries de stimulation jusqu'à ce que la gêne baisse, noter à chaque série.","Volet présent : cibler les déclencheurs actuels un par un (image, son, situation, sensation) ; séries de stimulation, noter la gêne.","Volet futur : imaginer la situation redoutée en se voyant agir avec la ressource choisie ; séries lentes pour installer cette image.","Terminer par un retour au calme, et fixer un premier palier d'exposition réelle dans l'outil « Exposition »."]},
      {id:'souvenir',cat:'cible',t:'Souvenir cible (protocole standard)',lvl:'Plausible',m:['sud','voc'],post:['sud','voc'],stim:Object.assign({},BASE),intro:"Écran d'appui pour la désensibilisation d'un souvenir. L'appli ne guide pas le protocole : elle règle la stimulation et note la gêne (SUD) et la validité de la pensée positive (VOC).",steps:["Cible : image la plus gênante, croyance négative actuelle, croyance positive souhaitée.","Mesurer la validité de la croyance positive (VOC, 1 à 7), l'émotion, la gêne (SUD, 0 à 10), la localisation dans le corps.","Désensibilisation : série de stimulation, puis « Qu'est-ce qui vient ? », poursuivre sur ce qui vient (séries de 20 à 40 s).","Revenir à la cible de temps en temps, noter le SUD.","Quand le SUD est bas : installer la croyance positive (VOC), puis balayer le corps.","Clôture : retour au calme, contenant, consignes entre les séances."]},
      {id:'dsa',cat:'proto',t:'DSA : désensibilisation par stimulations alternées (8 phases)',lvl:'À tester',m:['sud','voc','calm'],post:['sud','voc','calm'],stim:Object.assign({},BASE),intro:"Trame des huit phases du protocole, avec les mesures avant et après. L'appli règle la stimulation et note les mesures ; le déroulé reste conduit par le praticien, dans la fenêtre de tolérance de la personne. Trame de départ à adapter à ta formation.",steps:["Phase 1, anamnèse : histoire de la difficulté, repérage des cibles, vérification des contre-indications et du soutien disponible.","Phase 2, préparation : expliquer le principe, installer les outils de stabilisation (lieu sûr, contenant, ancrage 5-4-3-2-1) avant toute désensibilisation.","Phase 3, évaluation : image la plus gênante, croyance négative, croyance positive souhaitée, VOC (1 à 7), émotion, SUD (0 à 10), localisation dans le corps.","Phase 4, désensibilisation : séries de stimulation alternée de 20 à 40 s, puis « Qu'est-ce qui vient ? » ; poursuivre sur ce qui vient, noter le SUD. Si la détresse monte ou si la personne se dissocie : arrêter, revenir à l'ici et maintenant.","Phase 5, installation : quand le SUD est bas, associer la cible à la croyance positive et mesurer le VOC.","Phase 6, scanner corporel : repérer toute tension résiduelle en pensant à la cible et à la croyance positive.","Phase 7, clôture : retour au calme, contenant, consignes entre les séances.","Phase 8, réévaluation à la séance suivante : SUD de la cible, effets, suite à donner."]},
      {id:'flash',cat:'cible',t:'Flash technique',lvl:'À tester',m:['sud'],stim:{pat:'h',cyc:0.8,amp:80,dur:8,vol:15,snd:'clic',aud:true,vis:true,slow:false},intro:"Variante douce : on pense à un souvenir positif tout en gardant le souvenir difficile à distance, avec de très courtes séries. Données encore limitées.",steps:["Évaluer la gêne du souvenir cible (SUD), sans le décrire en détail.","Choisir un souvenir positif engageant et le faire évoquer.","Demander de penser au souvenir positif, en gardant le souvenir difficile « sur le côté, à distance ».","Très courte série de mouvements, avec clignements des yeux, puis revenir au positif.","Répéter quelques fois, puis réévaluer la gêne du souvenir cible."]},
      {id:'future',cat:'cible',t:'Modèle du futur',lvl:'Plausible',m:['conf','sud'],stim:Object.assign({},SOFT,{cyc:1.6,dur:25}),intro:"Après le traitement d'un souvenir : imaginer une situation future en se voyant agir avec une ressource, et la renforcer.",steps:["Choisir la situation future qui pose encore question.","Faire imaginer la scène en se voyant réagir comme on le souhaite, avec la ressource utile.","Repérer ce qui gêne encore (images, sensations) et le traiter par séries.","Installer l'image positive (confiance) par séries lentes.","Tester dans le corps : « Comment vous sentez-vous face à cette situation maintenant ? »"]},
      {id:'fixe',cat:'cible',t:'Point fixe (inspiré du Brainspotting)',lvl:'À tester',m:['sud'],stim:{pat:'fix',dur:60,aud:true,vol:12,snd:'grave',vis:true,slow:true,fx:-1,fy:0},intro:"La cible reste fixe à un endroit choisi par la personne, avec un son lent. Preuves limitées : à explorer avec prudence.",steps:["Faire évoquer le ressenti à travailler et repérer où il se situe dans le corps.","Faire déplacer le regard dans le champ visuel pour trouver la position où le ressenti change.","Placer la cible à cet endroit (choisir la position dans les réglages).","Fixer la cible, ressenti en tête, avec le son lent. Accueillir ce qui vient.","Réévaluer la gêne, puis retour au calme."]},
      {id:'saccades',cat:'cible',t:'Sauts gauche-droite (saccades)',lvl:'À tester',m:['viv','emo'],stim:Object.assign({},BASE,{pat:'jump',cyc:1.6}),intro:"La cible saute d'un côté à l'autre au lieu de glisser. À essayer si le suivi fluide est mal toléré ou peu efficace pour la personne.",steps:["Évoquer le souvenir ou l'image cible ; noter vivacité et émotion.","Lancer la série de sauts, 20 à 30 s.","Demander ce qui a changé ; noter vivacité et émotion.","Comparer avec le mouvement fluide à la séance suivante."]},
      {id:'loinpres',cat:'calme',t:'Mouvement loin / près',lvl:'À tester',m:['calm','tens'],stim:{pat:'zoom',cyc:3,amp:100,size:70,dur:45,vol:12,aud:true,vis:true,slow:true,snd:'doux'},intro:"La cible grossit et rapetisse, au lieu de se déplacer sur les côtés. Piste de régulation, sans base solide.",steps:["Installer la personne face à l'écran, à distance de bras.","Demander de suivre la cible qui s'éloigne puis se rapproche.","Relever le calme et la tension avant et après."]},
      {id:'yeuxfermes',cat:'cible',t:'Yeux fermés (son et vibration)',lvl:'Plausible',m:['sud'],stim:{pat:'none',cyc:1.2,dur:30,aud:true,vib:true,vol:20,snd:'doux',slow:false},intro:"Stimulation alternée par le son au casque, avec ou sans vibration, les yeux fermés. Utile si la personne préfère ne pas regarder l'écran.",steps:["Mettre le casque et régler le volume (bouton « Tester gauche puis droite »).","Demander de fermer les yeux et de garder le souvenir ou la ressource en tête.","Lancer la série, puis demander ce qui vient.","Réévaluer la gêne."]},
      {id:'envie',cat:'tabac',t:"Envie de fumer (image d'envie)",lvl:'À tester',m:['viv','env'],stim:Object.assign({},BASE,{dur:25}),intro:"Évoquer l'image d'une situation d'envie, puis stimuler et mesurer. Des études de laboratoire montrent un effet transitoire sur la vivacité et l'envie ; ne remplace pas ton protocole d'arrêt.",steps:["Faire évoquer une situation précise où l'envie est forte (lieu, moment, geste).","Noter la vivacité de l'image et l'intensité de l'envie (0 à 100).","Faire garder l'image en tête pendant la série (20 à 30 s).","Noter à nouveau vivacité et envie ; faire 3 séries.","Faire repérer ce qui a changé, et le lier à la stratégie de la personne pour la prochaine situation."]},
      {id:'envieplus',cat:'tabac',t:'Dernière cigarette : image positive de soi non fumeur',lvl:'À tester',m:['conf','env'],stim:Object.assign({},SOFT,{cyc:1.6,dur:25}),intro:"Après le travail sur l'envie : se voir non fumeur dans une situation habituelle et renforcer l'image.",steps:["Choisir une situation où la personne fumait (pause, café, soirée…).","La faire se voir sans fumer, avec la ressource choisie (calme, fierté).","Séries lentes sur l'image et la sensation corporelle positive.","Noter la confiance et l'envie avant et après."]},
      {id:'contreperf',cat:'sport',t:'Souvenir de contre-performance',lvl:'À tester',m:['viv','emo'],stim:Object.assign({},BASE),intro:"Revisiter un moment difficile ({{err}}, défaite, humiliation) qui revient et gêne.",steps:["Identifier le moment le plus gênant et ce qui revient (image, phrase, sensation).","Noter vivacité de l'image et émotion (0 à 100).","Séries de stimulation en gardant le moment en tête, « Qu'est-ce qui vient ? ».","Noter à nouveau à chaque série.","Terminer par une image de soi qui agit avec la ressource choisie, {{surterr}}."]},
      {id:'blessure',cat:'sport',t:'Souvenir de blessure ou d\'accident',lvl:'À tester',m:['viv','emo'],stim:Object.assign({},BASE),intro:"Pour un souvenir d'accident sportif qui revient en images. Une douleur physique reste du ressort d'un médecin ou d'un kinésithérapeute.",steps:["Identifier l'image ou le moment du souvenir qui gêne (la chute, le bruit, la douleur).","Noter vivacité de l'image et émotion (0 à 100).","Séries de stimulation en gardant le souvenir en tête.","Noter à chaque série ; surveiller l'orientation dans le temps (« c'est passé »).","Terminer par la ressource et l'image de la reprise."]},
      {id:'anticipation',cat:'sport',t:'Anticipation anxieuse (avant l\'échéance)',lvl:'À tester',m:['viv','emo'],stim:Object.assign({},BASE,{dur:25}),intro:"Image d'anticipation qui tourne en boucle ({{err}}, décevoir, se blesser). Des études de laboratoire montrent une baisse de la vivacité de ces images.",steps:["Faire décrire l'image d'anticipation la plus gênante.","Noter vivacité et émotion (0 à 100).","Série de stimulation en gardant l'image en tête, 20 à 30 s.","Noter à nouveau ; répéter 2 à 3 séries.","Finir par une image de soi qui gère la situation."]},
      {id:'peak',cat:'sport',t:'Installer un état de performance (réussite, flow)',lvl:'À tester',m:['conf','calm'],stim:Object.assign({},SOFT,{cyc:1.6,dur:25}),intro:"Renforcer l'état ressenti lors d'une très bonne performance pour le retrouver au besoin.",steps:["Choisir un moment de réussite ou de flow.","Détailler : image, sensations dans le corps, pensée, état d'esprit.","Séries lentes pour installer ce ressenti ; choisir un mot-clé ou un geste.","Imaginer {{cadre}} à venir avec ce ressenti.","Tester avec le mot-clé en fin d'exercice."]},
      {id:'avantcompet',cat:'sport',t:"Avant l'échéance : calme (respiration)",lvl:'Plausible',m:['calm','tens'],stim:{pat:'pacer',cyc:8,dur:120,aud:true,vol:12,vib:false,vis:true,slow:false,snd:'doux'},intro:"Respiration lente guidée pour redescendre avant un entraînement ou {{cadre}}.",steps:["Installer la personne, si possible les pieds au sol.","Lancer la respiration guidée (2 minutes).","Associer un mot-clé ou un geste au calme ressenti.","Noter calme et tension avant et après."]}
    ];
    function TK(x){try{return typeof tmTok==='function'&&typeof sport==='function'?tmTok(x,sport()):x}catch(e){return x}}
    function EXR(){return EX.map(function(e){return Object.assign({},e,{t:TK(e.t),intro:TK(e.intro),steps:e.steps.map(TK)})})}
    var ov=null,ctx=null,raf=0,running=false,phi=0,last=0,lastK=null,elapsed=0,sets=0,wake=null,el={},fade=1;
    function esc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $e(id){return ov&&ov.querySelector('#'+id)}
    function css(){
      if(document.getElementById('emdr-css'))return;
      var st=document.createElement('style');st.id='emdr-css';
      st.textContent='#emdr{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;font-family:inherit;color:#e9eef2}'+
      '#emdr .em-stage{flex:1;position:relative;overflow:hidden;touch-action:manipulation}'+
      '#emdr .em-dot{position:absolute;left:50%;top:50%;border-radius:50%;box-shadow:0 0 24px rgba(255,255,255,.25);will-change:transform}'+
      '#emdr .em-hint{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:14px;opacity:.7;pointer-events:none}'+
      '#emdr .em-cue{position:absolute;left:0;right:0;top:16px;text-align:center;font-size:22px;font-weight:700;pointer-events:none}'+
      '#emdr .em-panel{background:#17212b;color:#e9eef2;padding:14px 16px 18px;max-height:64vh;overflow:auto;border-top:2px solid #2b4760}'+
      '#emdr h2{margin:0 0 6px;font-size:17px;letter-spacing:-.01em}#emdr h3{margin:14px 0 6px;font-size:15px}'+
      '#emdr .em-row{margin:10px 0}#emdr .em-row>b{display:block;font-size:13px;opacity:.8;margin-bottom:4px;font-weight:600}'+
      '#emdr .em-chips{display:flex;flex-wrap:wrap;gap:6px}'+
      '#emdr button,#emdr select,#emdr textarea{min-height:44px;border-radius:12px;border:1px solid #3a4b5b;background:#223040;color:#e9eef2;padding:0 14px;font:inherit;cursor:pointer}'+
      '#emdr textarea{width:100%;min-height:64px;padding:8px 12px;cursor:text;box-sizing:border-box}'+
      '#emdr button.on{background:#256a9c;border-color:#256a9c;color:#fff}'+
      '#emdr button.go{background:#2e7d4f;border-color:#2e7d4f;color:#fff;font-weight:700;min-width:140px}'+
      '#emdr button.sw{width:44px;padding:0;border-radius:50%}#emdr button.sw.on{outline:3px solid #fff}'+
      '#emdr input[type=range]{width:100%;min-height:32px}'+
      '#emdr .em-val{font-size:13px;opacity:.75;font-weight:400}'+
      '#emdr .em-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}'+
      '#emdr .em-note{font-size:12.5px;opacity:.7;margin:6px 0 0}'+
      '#emdr .em-lvl{display:inline-block;font-size:11px;padding:1px 8px;border-radius:9px;background:#3a4b5b;margin-left:6px;vertical-align:middle}'+
      '#emdr .em-ex{display:block;width:100%;text-align:left;margin:4px 0;padding:8px 14px;min-height:48px}'+
      '#emdr ol{margin:6px 0 0;padding-left:20px}#emdr li{margin:4px 0;font-size:14px;line-height:1.35}'+
      '#emdr .em-cols{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}@media(max-width:560px){#emdr .em-cols{grid-template-columns:1fr}}'+
      '#emdr table{border-collapse:collapse;width:100%;font-size:13px}#emdr td,#emdr th{border-bottom:1px solid #2b3a48;padding:4px 6px;text-align:left}';
      document.head.appendChild(st);
    }
    /* ---------- stimulation ---------- */
    function wave(p,lin){return lin?(2/Math.PI)*Math.asin(Math.sin(p)):Math.sin(p)}
    function place(){
      if(!el.stage)return;
      var W=el.stage.clientWidth,H=el.stage.clientHeight,A=S.amp/100,sz=S.size,mx=(W/2-sz/2-4)*A,my=(H/2-sz/2-4)*A,x=0,y=0,sc=1,w=wave(phi,S.lin),P=S.pat;
      el.dot.style.display=(P==='none'||!S.vis)?'none':'block';el.dot2.style.display='none';el.cue.textContent='';
      if(P==='h')x=mx*w;
      else if(P==='v')y=my*w;
      else if(P==='d1'){x=mx*w;y=-my*w}
      else if(P==='d2'){x=mx*w;y=my*w}
      else if(P==='c'){x=mx*Math.sin(phi);y=-my*Math.cos(phi)}
      else if(P==='i'){x=mx*Math.sin(phi);y=my*0.5*Math.sin(2*phi)}
      else if(P==='jump'){x=mx*(Math.sin(phi)>=0?1:-1)}
      else if(P==='zoom'){sc=0.4+1.1*(0.5+0.5*Math.sin(phi))}
      else if(P==='fix'){x=mx*S.fx;y=my*S.fy}
      else if(P==='pacer'){sc=0.5+1.2*(0.5-0.5*Math.cos(phi));el.cue.textContent=running?(Math.floor(phi/Math.PI)%2===0?'Inspire':'Expire'):''}
      else if(P==='pulse'){
        if(S.vis){var R=Math.sin(phi)>=0;el.dot.style.display='block';el.dot2.style.display='block';x=-mx;el.dot.style.opacity=R?0.12:1;el.dot2.style.opacity=R?1:0.12;el.dot2.style.transform='translate(-50%,-50%) translate('+mx.toFixed(1)+'px,0)';el.dot2.style.width=el.dot2.style.height=sz+'px';el.dot2.style.background=S.col}
      }
      if(P!=='pulse')el.dot.style.opacity=1;
      el.dot.style.transform='translate(-50%,-50%) translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+sc.toFixed(3)+')';
    }
    function ensureAudio(){try{if(!ctx){var AC=window.AudioContext||window.webkitAudioContext;if(AC)ctx=new AC()}if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){}}
    function ping(side){
      if(!ctx)return;
      try{
        var t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain(),pk=Math.max(0.02,S.vol/100*0.6*fade),fr=392,at=0.02,dc=0.22,ty='sine';
        if(S.snd==='grave'){fr=196;dc=0.2}else if(S.snd==='clic'){fr=900;ty='triangle';at=0.004;dc=0.06}
        o.type=ty;o.frequency.value=fr;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(pk,t+at);g.gain.exponentialRampToValueAtTime(0.0001,t+at+dc);
        o.connect(g);
        if(ctx.createStereoPanner){var p=ctx.createStereoPanner();p.pan.value=side;g.connect(p);p.connect(ctx.destination)}else g.connect(ctx.destination);
        o.start(t);o.stop(t+at+dc+0.05);
      }catch(e){}
    }
    function beat(side){if(S.aud)ping(side);if(S.vib&&navigator.vibrate)try{navigator.vibrate(40)}catch(e){}}
    var infoText='',saveStatus='';
    function info(msg){infoText=msg;render()}
    function fmt(s){return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2)}
    function frame(now){
      if(!running)return;
      var dt=Math.min(0.1,(now-last)/1000);last=now;elapsed+=dt;
      var rem=S.dur>0?S.dur-elapsed:99,f=(S.slow&&rem<8)?Math.max(0,rem)/8:1;fade=Math.max(0.25,f);
      var per=S.cyc*((S.slow&&S.dur>0&&rem<8)?1+1.5*(8-Math.max(0,rem))/8:1);
      phi+=dt*2*Math.PI/per;
      var pc=S.pat==='pacer',k=pc?Math.floor(phi/Math.PI):Math.floor((phi+Math.PI/2)/Math.PI);
      if(k!==lastK){lastK=k;beat(pc?0:(k%2===0?-1:1))}
      place();
      if(S.dur>0&&elapsed>=S.dur){endSet();return}
      raf=requestAnimationFrame(frame);
    }
    function phi0(){return S.pat==='pacer'?0:3*Math.PI/2}
    function start(){
      ensureAudio();running=true;elapsed=0;phi=phi0();lastK=null;fade=1;last=performance.now();
      ov.querySelector('#em-panel').hidden=true;el.hint.style.display='block';
      try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){wake=w}).catch(function(){})}catch(e){}
      cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
    }
    function stopRun(){running=false;cancelAnimationFrame(raf);try{if(wake){wake.release();wake=null}}catch(e){}}
    function endSet(){stopRun();sets++;el.hint.style.display='none';place();ov.querySelector('#em-panel').hidden=false;if(cur&&mode==='ex'){setMode('after')}else{render();info('Série '+sets+' terminée ('+fmt(elapsed)+').')}}
    function pause(){if(!running)return;stopRun();el.hint.style.display='none';ov.querySelector('#em-panel').hidden=false;paused=true;render()}
    var paused=false;
    function resume(){ensureAudio();paused=false;running=true;last=performance.now();ov.querySelector('#em-panel').hidden=true;el.hint.style.display='block';cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
    /* ---------- vues ---------- */
    function setMode(m){mode=m;infoText='';saveStatus='';render()}







    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
        function render(){
      var host=$e('em-panel');if(!host)return;
      window.ADNReact.stimulationPanel(host,{state:{mode:mode,settings:S,exercises:EXR(),categories:CAT,patterns:PATS,colors:COLS,backgrounds:BGS,metrics:MS,current:cur,history:(store.__emdr||[]).filter(function(x){return !x.deleted}).slice().reverse(),dossier:dossier(),safe:SAFE,rules:RULES,paused:paused,elapsed:fmt(elapsed),resume:paused&&!running&&elapsed>0&&(mode==='free'||mode==='ex'),info:infoText,saveStatus:saveStatus,vibration:!!navigator.vibrate,onChange:function(key,value,group){if(group){var target=group==='pre'?cur.pre:(cur.after=cur.after||{});target[key]=value}else if(key==='note')cur.note=value;else S[key]=key==='cyc'?value/10:value;refreshStage();render()}}});
    }


    function summaryText(){
      var e=cur.ex,L=[e.t+' ('+e.lvl+') · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')];
      e.m.forEach(function(k){L.push(MS[k][0]+' : avant '+(cur.pre[k]!==undefined?cur.pre[k]:'–')+cur.sets.map(function(s,i){return ' ; S'+(i+1)+' '+(s.vals[k]!==undefined?s.vals[k]:'–')}).join(''))});
      cur.sets.forEach(function(s,i){if(s.note)L.push('S'+(i+1)+' : '+s.note)});
      return L.join('\n');
    }
    window.emdrMd=function(x){
      var pre=x.pre||{},S=x.sets||[],L=['**'+String(x.title||'Exercice').replace(/\*/g,'')+'** : '+S.length+' série(s)'];
      Object.keys(pre).forEach(function(k){if(MS[k])L.push('- '+MS[k][0]+' : avant '+pre[k]+S.map(function(s,i){return ' ; S'+(i+1)+' '+(s.vals&&s.vals[k]!==undefined?s.vals[k]:'–')}).join(''))});
      S.forEach(function(s,i){if(s.note)L.push('- S'+(i+1)+' : '+s.note)});
      return L.join('\n');
    };
    function readVals(id){var o={};ov.querySelectorAll('[data-m^="'+id+':"]').forEach(function(r){o[r.dataset.m.split(':')[1]]=+r.value});return o}
    function startEx(id){
      var e=EXR().filter(function(x){return x.id===id})[0];if(!e)return;
      if(!snap)snap=Object.assign({},S);
      S=Object.assign({},snap,BASE,e.stim||{});
      if(S.pat==='pacer'&&S.cyc<4)S.cyc=10;
      cur={ex:e,pre:{},sets:[],note:'',after:null};e.m.forEach(function(k){cur.pre[k]=MS[k][1]});
      sets=0;elapsed=0;paused=false;lastK=null;phi=phi0();refreshStage();setMode('ex');
    }
    function leaveEx(){if(snap){S=snap;snap=null}cur=null;paused=false;refreshStage()}
    function refreshStage(){
      if(!el.stage)return;
      el.stage.style.background=S.bg;el.dot.style.background=S.col;el.dot.style.width=el.dot.style.height=S.size+'px';
      el.hint.style.color=(S.bg==='#e9eef2')?'#222':'#e9eef2';el.cue.style.color=el.hint.style.color;place();save();
    }
    function open(){
      if(ov)return;css();mode='home';cur=null;snap=null;paused=false;
      ov=document.createElement('div');ov.id='emdr';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Stimulation bilatérale');
      var stage=document.createElement('div');stage.style.display='contents';ov.appendChild(stage);var panel=document.createElement('div');panel.id='em-panel';panel.className='em-panel';ov.appendChild(panel);document.body.appendChild(ov);window.ADNReact.stimulationStage(stage);
      el={stage:$e('em-stage'),dot:$e('em-dot'),dot2:$e('em-dot2'),cue:$e('em-cue'),hint:$e('em-hint')};
      el.hint.style.display='none';sets=0;elapsed=0;phi=phi0();
      ov.addEventListener('click',onClick);
      document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onVis);window.addEventListener('resize',place);
      refreshStage();render();
    }
    function onClick(e){
      if(e.target.closest('#em-stage')){pause();return}
      var t=e.target.closest('button');if(!t)return;
      if(t.id==='em-quit'){close();return}
      if(t.id==='em-gt'){if(paused&&elapsed>0)resume();else start();return}
      if(t.id==='em-test'){ensureAudio();ping(-1);setTimeout(function(){ping(1)},600);return}
      if(t.dataset.mode){if(t.dataset.mode==='home'||t.dataset.mode==='hist'||t.dataset.mode==='free'){if(cur)leaveEx()}setMode(t.dataset.mode);return}
      if(t.dataset.emx){startEx(t.dataset.emx);return}
      if(t.dataset.hdel){if(confirm('Supprimer cette séance enregistrée ?')){var i=(store.__emdr||[]).findIndex(function(x){return x.id===t.dataset.hdel});if(i>=0){store.__emdr[i]={id:t.dataset.hdel,deleted:true,at:new Date().toISOString()};saveStore();render()}}return}
      if(t.dataset.act){act(t.dataset.act);return}
      if(t.dataset.pat){S.pat=t.dataset.pat;if(S.pat==='pacer'){if(S.cyc<4)S.cyc=10}else if(S.cyc>4.5)S.cyc=1.6;paused=false;elapsed=0;phi=phi0()}
      else if(t.dataset.fp){var f=t.dataset.fp.split(',');S.fx=+f[0];S.fy=+f[1]}
      else if(t.dataset.col)S.col=t.dataset.col;
      else if(t.dataset.bg)S.bg=t.dataset.bg;
      else if(t.dataset.lin!==undefined)S.lin=t.dataset.lin==='1';
      else if(t.dataset.st)S[t.dataset.st]=!S[t.dataset.st];
      else return;
      refreshStage();render();
    }

    function act(a){
      if(a==='saveset'||a==='savefin'){
        var vals=readVals('post');var pm=cur.ex.post||cur.ex.m;pm.forEach(function(k){if(vals[k]===undefined){var lv=cur.sets.length?cur.sets[cur.sets.length-1].vals:cur.pre;vals[k]=lv[k]!==undefined?lv[k]:MS[k][1]}});
        cur.sets.push({n:cur.sets.length+1,vals:vals,note:cur.note||''});cur.note='';cur.after=null;paused=false;elapsed=0;
        if(a==='saveset'){setMode('ex')}else setMode('recap');return}
      if(a==='endpause'){paused=false;sets++;setMode('after');return}
      if(a==='recap'){setMode('recap');return}
      if(a==='copy'){var tx=summaryText();var sv=$e('em-sv');try{navigator.clipboard.writeText(tx).then(function(){saveStatus='Résumé copié.';render()},function(){saveStatus='Copie impossible sur cet appareil.';render()})}catch(e){saveStatus='Copie impossible sur cet appareil.';render()}return}
      if(a==='saveD'){
        var s3=$e('em-sv');
        if(!dossier()){saveStatus='Aucun client ouvert : ouvre ou crée le client avant d\'enregistrer.';render();return}
        (store.__emdr=store.__emdr||[]).push({id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:new Date().toISOString(),date:new Date().toISOString().slice(0,10),ex:cur.ex.id,title:cur.ex.t,pre:JSON.parse(JSON.stringify(cur.pre)),sets:JSON.parse(JSON.stringify(cur.sets)),note:cur.sets.map(function(s,i){return s.note?'S'+(i+1)+' : '+s.note:''}).filter(Boolean).join(' / ')});
        saveStore();saveStatus='Enregistré dans le dossier de '+dossier()+'.';render();
      }
    }
    function onKey(e){if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape')close();else if(e.key===' '&&ov){e.preventDefault();running?pause():((paused&&elapsed>0)?resume():(mode==='free'||(mode==='ex'&&cur&&!cur.ex.noStim))&&start())}}
    function onVis(){if(document.hidden)pause()}
    function close(){
      stopRun();if(cur)leaveEx();else if(snap){S=snap;snap=null}
      if(ov){window.ADNReact.release(ov);ov.remove();ov=null}el={};
      document.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVis);window.removeEventListener('resize',place);
      try{if(ctx){ctx.close();ctx=null}}catch(e){}
    }
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#bEmdr,[data-emdr]');if(b){e.preventDefault();open()}});
    window.emdrOpen=open;
  })();
