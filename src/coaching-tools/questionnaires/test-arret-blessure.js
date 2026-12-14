  /* =====================================================================
     TEST : VIVRE MON ARRÊT (3.11). 16 affirmations, 4 dimensions ; 5.12.129 : 24 affirmations, 6 dimensions (acceptation, temps utile), 1 à 5, à refaire pendant la blessure (toutes les 2 à 4 semaines). Questionnaire de formulation propre
     à l'appli (pas un questionnaire validé), demandé par Darius pour accompagner l'athlète PENDANT l'arrêt (le test « Retour de blessure » prépare la reprise).
     Doublon partiel avec `identite` (place du sport dans l'identité) et `resilience` : ici seul le vécu de l'arrêt est mesuré (émotions, lien au groupe, sens, rééducation).
     Pas de score global, aucun diagnostic. Coach exclu ; variante cabinet « Vivre mon arrêt » depuis 5.12.130. À RELIRE par Darius.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["v1","emo","Je me sens souvent triste ou découragé(e) à cause de ma blessure.",1],
      ["v2","emo","Je suis irrité(e) ou en colère contre ce qui m'arrive.",1],
      ["v3","emo","J'arrive à parler de ce que je ressens avec quelqu'un.",0],
      ["v4","emo","Je dors à peu près comme avant ma blessure.",0],
      ["v5","lien","Je garde un vrai lien avec mon groupe ou mon équipe.",0],
      ["v6","lien","Je me sens mis(e) de côté depuis ma blessure.",1],
      ["v7","lien","Je garde un rôle utile dans mon groupe ou autour de mon sport.",0],
      ["v8","lien","Mon entourage comprend ce que je vis.",0],
      ["v9","sens","Je me sens perdu(e) quand je ne peux pas pratiquer mon sport.",1],
      ["v10","sens","Je trouve des choses qui comptent pour moi en dehors du sport pendant l'arrêt.",0],
      ["v11","sens","Je garde un objectif que je peux atteindre pendant mon arrêt.",0],
      ["v12","sens","Je vois cette période comme une étape, pas comme une fin.",0],
      ["v13","reed","Je fais mes exercices de rééducation comme prévu.",0],
      ["v14","reed","J'ai envie d'abandonner ma rééducation.",1],
      ["v15","reed","Je comprends ce qu'on attend de moi à chaque étape de ma rééducation.",0],
      ["v16","reed","Je suis tenté(e) de reprendre plus tôt que ce qui m'a été conseillé.",1],
      /* 5.12.129 (phase 2 de l'accompagnement de la blessure, demande de Darius) : acceptation et temps utile, ajoutés en fin sans renuméroter */
      ["v17","acc","J'accepte que ma blessure fasse partie de mon parcours.",0],
      ["v18","acc","Je repense sans cesse à ce que j'aurais pu faire pour l'éviter.",1],
      ["v19","acc","Je peux voir dans cet arrêt une occasion, pas seulement une perte.",0],
      ["v20","acc","Je compare souvent ma situation à celle des autres qui pratiquent.",1],
      ["v21","temps","J'utilise ce temps pour travailler ce que je n'avais pas le temps de travailler (mon mental, revoir des vidéos, mieux comprendre mon sport).",0],
      ["v22","temps","Je fais des choses que je ne faisais plus faute de temps (études, famille, amis, une autre activité).",0],
      ["v23","temps","Mes journées ont un rythme qui me convient pendant l'arrêt.",0],
      ["v24","temps","J'ai l'impression de perdre mon temps pendant cet arrêt.",1]
    ];
    /* 5.12.130 (demande de Darius) : variante cabinet « Vivre mon arrêt » (maladie, opération, arrêt de travail, blessure hors sport), formulation de l'appli À RELIRE ; sans texte ici = même texte. */
    var CAB={v1:"Je me sens souvent triste ou découragé(e) à cause de mon arrêt.",v4:"Je dors à peu près comme avant mon arrêt.",v5:"Je garde un vrai lien avec mes proches, mes collègues ou mon groupe.",v6:"Je me sens mis(e) de côté depuis mon arrêt.",v7:"Je garde un rôle utile auprès des autres (famille, travail, association).",
      v9:"Je me sens perdu(e) sans mes activités habituelles.",v10:"Je trouve des choses qui comptent pour moi pendant l'arrêt.",v13:"Je suis les soins ou les exercices prévus.",v14:"J'ai envie d'abandonner mes soins ou mes exercices.",v15:"Je comprends ce qu'on attend de moi à chaque étape de mes soins.",
      v17:"J'accepte que cet arrêt fasse partie de mon parcours.",v19:"Je peux voir dans cet arrêt une occasion, pas seulement une perte.",v20:"Je compare souvent ma situation à celle des autres, qui continuent leurs activités.",
      v21:"J'utilise ce temps pour avancer sur ce que je n'avais pas le temps de faire (réflexion, projets, apprentissages).",v22:"Je fais des choses que je ne faisais plus faute de temps (famille, amis, loisirs)."};
    var items=Q.map(function(r,i){var it={id:r[0],code:'V'+(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:CAB[r[0]]?{base:r[2],cabinet:CAB[r[0]]}:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["emo","Émotions et sommeil","Émotions"],["lien",{base:"Lien au groupe et rôle",cabinet:"Lien aux autres et rôle"},"Lien"],["sens","Sens et objectif pendant l'arrêt","Sens"],["reed",{base:"Rééducation et patience",cabinet:"Soins et patience"},{base:"Rééducation",cabinet:"Soins"}],["acc","Acceptation et regard sur l'arrêt","Acceptation"],["temps","Faire de l'arrêt un temps utile","Temps utile"]];
    TM.register({
      id:"arretblessure",
      not:['coach'],
      title:{base:"Vivre mon arrêt de blessure",cabinet:"Vivre mon arrêt"},
      subtitle:{base:"Émotions, lien, sens, rééducation, acceptation, temps utile",cabinet:"Émotions, lien, sens, soins, acceptation, temps utile"},
      description:{base:"24 affirmations sur la façon dont tu vis ton arrêt : émotions, lien avec ton groupe, sens, rééducation, acceptation et ce que tu fais de ce temps. À refaire toutes les deux à quatre semaines.",cabinet:"24 affirmations sur la façon dont tu vis ton arrêt (maladie, opération, arrêt de travail, blessure) : émotions, lien avec les autres, sens, soins, acceptation et ce que tu fais de ce temps. À refaire toutes les deux à quatre semaines."},
      duration:"7 min",
      instructions:{base:"Pense à ces deux dernières semaines. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Il n'y a pas de bonne réponse. Ces questions ne remplacent pas l'avis de ton kiné ou de ton médecin.",cabinet:"Pense à ces deux dernières semaines. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Il n'y a pas de bonne réponse. Ces questions ne remplacent pas l'avis de ton médecin."},
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées. Repères de l'appli, pas d'un outil validé.",
      aiContext:"Affirmations sur le vécu d'un arrêt de blessure, notées de 1 à 5, en 6 dimensions : émotions et sommeil, lien au groupe et rôle, sens et objectif, rééducation et patience, acceptation et regard sur l'arrêt, faire de l'arrêt un temps utile (travail mental, vidéo, compréhension du sport, choses délaissées faute de temps, rythme des journées). 10 = bien (affirmations négatives inversées). Seuils de l'application, pas d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic ; la décision de reprise revient au kiné ou au médecin.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Pense à ces deux dernières semaines. De 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
