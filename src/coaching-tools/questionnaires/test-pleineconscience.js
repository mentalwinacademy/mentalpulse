  /* =====================================================================
     TEST : PLEINE CONSCIENCE (cabinet uniquement, 15 affirmations, 3 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius, `only:['cabinet']`. Recoupe en partie « Recentrage » du Profil des habiletés ; plus utile en cabinet. Pas de score global.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["pc1","cor","Je remarque mes sensations corporelles (respiration, tensions) au cours de la journée.",0],
      ["pc2","att","Je prête attention à ce que je fais, au moment où je le fais.",0],
      ["pc3","att","Je me surprends à faire les choses sans y penser.",1],
      ["pc4","att","Mon esprit part facilement ailleurs quand j'écoute quelqu'un.",1],
      ["pc5","aco","Je repère mes émotions au moment où elles arrivent.",0],
      ["pc6","att","J'oublie ce que je suis en train de faire parce que je pense à autre chose.",1],
      ["pc7","aco","Je laisse passer une émotion désagréable sans chercher à la fuir.",0],
      ["pc8","aco","Je m'en veux d'avoir certaines pensées.",1],
      ["pc9","aco","Je peux observer mes pensées sans les croire automatiquement.",0],
      ["pc10","aco","Je juge sévèrement mes émotions.",1],
      ["pc11","cor","Je peux rester présent même quand la situation est inconfortable.",0],
      ["pc12","cor","Je me sens souvent déconnecté de mon corps.",1],
      ["pc13","cor","Je savoure les petits moments agréables de ma journée.",0],
      ["pc14","cor","Je reviens vite au moment présent quand je m'aperçois que mon esprit s'est égaré.",0],
      ["pc15","att","Je mange, je marche ou je parle en étant vraiment présent.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["att", "Attention au présent", "Attention"], ["aco", "Acceptation des émotions et pensées", "Acceptation"], ["cor", "Présence et lien au corps", "Corps"]];
    TM.register({
      id:"pleineconscience",
      title:"Pleine conscience",
      subtitle:"Attention au présent, acceptation, lien au corps",
      description:"15 affirmations sur ta présence au moment présent : attention, acceptation de tes émotions et pensées, lien au corps.",
      duration:"5 min",
      instructions:"Pense à ta vie quotidienne. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur la présence au moment présent, notées de 1 (presque jamais) à 5 (presque toujours), en 3 dimensions : attention au présent, acceptation des émotions et pensées, présence et lien au corps. 10 = présence bien installée (affirmations de distraction ou de jugement inversées). Formulation propre à l'application, sans les items ni les seuils d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      only:['cabinet','coach'],
      sections:[{id:'p1',title:'Questions',intro:"Pense à ta vie quotidienne. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",items:items}]
    });
  })();
