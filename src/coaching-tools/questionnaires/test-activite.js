  /* =====================================================================
     TEST : RAPPORT À L'ACTIVITÉ PHYSIQUE (cabinet, hors sport) : place du mouvement, plaisir, passage à l'action, rapport au corps,
     confiance, estime et dignité. 18 questions de formulation propre à l'appli (pas un questionnaire validé), échelle d'accord 1 à 7,
     sans texte libre, sans score global. Réservé au choix « Cabinet (hors sport) ». Ordre mélangé : les dimensions ne sont montrées
     que dans les résultats. 10 = point d'appui (y compris « peu de freins » pour le passage à l'action).
     ===================================================================== */
  (function(){
    var AGR=["pas du tout d'accord","pas d'accord","pas vraiment d'accord","ni oui ni non","plutôt d'accord","d'accord","tout à fait d'accord"];
    var Q=[
      ['a1','mouv',"Je bouge un peu presque chaque jour."],
      ['a2','plai',"Je prends du plaisir quand je bouge."],
      ['a3','frein',"Je trouve souvent une bonne raison de ne pas bouger.",1],
      ['a4','corps',"Je me sens à l'aise dans mon corps."],
      ['a5','conf',"Je me sens capable de progresser physiquement si je m'y mets."],
      ['a6','dign',"Quand je bouge, je suis fier de moi."],
      ['a7','mouv',"Mon niveau d'activité physique actuel me convient."],
      ['a8','frein',"Le regard des autres me freine quand je pense à faire du sport.",1],
      ['a9','plai',"Après un effort physique, je me sens mieux dans ma tête."],
      ['a10','corps',"J'écoute bien les signaux de mon corps (fatigue, faim, tension)."],
      ['a11','conf',"Je crois que je peux tenir un engagement sportif régulier."],
      ['a12','dign',"Je me sens digne de prendre du temps pour moi."],
      ['a13','frein',"La fatigue ou le manque de temps m'empêchent souvent de bouger.",1],
      ['a14','mouv',"Je sais quoi faire concrètement pour bouger davantage."],
      ['a15','plai',"Il y a au moins une activité physique que j'aime ou que j'aimerais essayer."],
      ['a16','corps',"Je suis capable de reconnaître ce que mon corps me permet de faire."],
      ['a17','conf',"Quand je commence une activité nouvelle, je me fais confiance pour apprendre."],
      ['a18','dign',"Je me respecte dans la manière dont je prends soin de moi."]
    ];
    var D=[['mouv','Place du mouvement','Mouvement'],['plai','Plaisir de bouger','Plaisir'],['frein','Passage à l\'action (peu de freins)','Passage à l\'action'],['corps','Rapport à mon corps','Corps'],['conf','Confiance en mes capacités physiques','Confiance'],['dign','Estime et dignité','Dignité']];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[6],dim:r[1]};if(r[3])it.inverted=true;return it});
    TM.register({
      id:'activite',
      only:['cabinet'],
      title:"Rapport à l'activité physique",
      subtitle:'Mouvement, plaisir, freins, corps, confiance, dignité',
      description:"18 questions sur la place du mouvement dans la vie : plaisir, freins, rapport au corps, confiance et estime de soi.",
      duration:'5 min',
      instructions:"Réponds spontanément, en pensant à ta vie en ce moment. Il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; pour le passage à l'action, 10 = peu de freins",
      aiContext:"Questionnaire de 18 questions fermées, sans texte libre, sur le rapport à l'activité physique (place du mouvement, plaisir de bouger, passage à l'action avec peu de freins, rapport au corps, confiance en ses capacités physiques, estime et dignité), pour une personne vue au cabinet hors contexte sportif. Chaque dimension est notée sur 10, 10 = point d'appui (les items formulés à l'envers sont déjà inversés). Pas de score global. Questionnaire propre à l'appli, non validé psychométriquement. Le praticien est psychologue : formuler des hypothèses de travail, les décisions cliniques restent les siennes.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items}]
    });
  })();
