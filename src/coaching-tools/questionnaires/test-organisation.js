  /* =====================================================================
     TEST : ORGANISATION DU TEMPS ET DE LA CHARGE (20 affirmations, 4 dimensions, 1 à 5). Demandé par Darius (trame d'accompagnement : problématique « organisation »).
     Questionnaire de formulation propre à l'appli (pas un questionnaire validé), niveau « À tester », à relire. Complète « Équilibre de vie » (domaines de vie) et
     « Mes ressources personnelles » (section organisation) : ici on regarde l'emploi du temps et la charge réelle. Ne pose aucun diagnostic.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["o1","plan","Je sais, en début de semaine, ce que j'ai à faire et à quels moments.",0],
      ["o2","plan","J'utilise un agenda ou un planning, et je m'y tiens.",0],
      ["o3","plan","Je sais distinguer ce qui est urgent de ce qui est important.",0],
      ["o4","plan","Je prévois à l'avance les périodes chargées (échéances, examens, compétitions).",0],
      ["o5","plan","Je perds du temps à chercher mes affaires ou à décider quoi faire.",1],
      ["o6","chg","Mon emploi du temps déborde : je n'ai pas assez d'heures pour tout faire.",1],
      ["o7","chg","Je cumule plusieurs engagements (sport, études, travail, famille) qui se marchent dessus.",1],
      ["o8","chg","Je me sens souvent en retard sur ce que j'ai à faire.",1],
      ["o9","chg","Je tiens la charge de la semaine sans m'épuiser.",0],
      ["o10","chg","Je remets à plus tard des choses importantes.",1],
      ["o11","lim","Je sais dire non quand mon emploi du temps est plein.",0],
      ["o12","lim","Je protège les moments qui comptent pour moi (repos, proches, entraînement clé).",0],
      ["o13","lim","Je sacrifie mon sommeil pour finir ce que j'ai à faire.",1],
      ["o14","lim","Je me fixe des priorités claires quand tout arrive en même temps.",0],
      ["o15","lim","Je demande de l'aide ou je délègue quand c'est trop.",0],
      ["o16","ryt","Mes journées ont un rythme assez régulier (réveil, repas, entraînement, coucher).",0],
      ["o17","ryt","Je prévois des temps de récupération dans ma semaine.",0],
      ["o18","ryt","Je garde du temps pour moi, sans obligation.",0],
      ["o19","ryt","Mes déplacements et mes imprévus désorganisent ma semaine.",1],
      ["o20","ryt","Je retrouve vite mon rythme après une semaine chargée ou un imprévu.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true; return it});
    var D=[["plan", "Planifier et prioriser", "Planifier"], ["chg", "Tenir la charge", "Charge"], ["lim", "Limites et priorités", "Limites"], ["ryt", "Rythme et récupération", "Rythme"]];
    TM.register({
      id:"organisation",
      title:"Organisation du temps et de la charge",
      subtitle:"Planifier, tenir la charge, poser des limites, garder un rythme",
      description:"20 affirmations sur la façon d'organiser son temps et de tenir la charge de la semaine : planification, charge, limites et priorités, rythme et récupération.",
      duration:"5 min",
      instructions:"Pense à tes dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : 1 = presque jamais, 5 = presque toujours.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur l'organisation du temps et de la charge, notées de 1 (presque jamais) à 5 (presque toujours), en 4 dimensions : planifier et prioriser, tenir la charge, limites et priorités, rythme et récupération. 10 = bien (affirmations négatives inversées). Distinguer un manque d'outils d'organisation d'une charge réellement excessive (trop d'engagements). Hypothèses, pas de diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Affirmations',intro:"Pense à tes dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : 1 = presque jamais, 5 = presque toujours.",items:items}]
    });
  })();
