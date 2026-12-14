  /* =====================================================================
     TEST : SOMMEIL ET RÉCUPÉRATION (18 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius (« je veux tout »). 12 sports + cabinet : texte sportif ({{cadre}}, entraînements) adapté pour le cabinet. Pas de score global. L'alerte praticien (sommeil très perturbé) n'est ni dans le compte rendu de l'athlète ni dans l'envoi à l'IA ; elle oriente vers un médecin, sans hypothèse diagnostique.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["s1","dur","Je dors suffisamment pour me sentir reposé.",0],
      ["s2","dur","Je me couche et je me lève à des heures à peu près régulières.",0],
      ["s3","dur","Je manque de sommeil en semaine.",1],
      ["s4","dur","Je décale beaucoup mes horaires de sommeil les jours de repos.",1],
      ["s5","qual","Je m'endors facilement.",0],
      ["s6","qual","Je me réveille la nuit et j'ai du mal à me rendormir.",1],
      ["s7","qual","Mon sommeil est profond et réparateur.",0],
      ["s8","qual","Je me réveille trop tôt sans pouvoir me rendormir.",1],
      ["s9","qual",{"base": "Avant {{cadre}} ou un événement important, mon sommeil se dégrade.", "cabinet": "Avant une situation importante, mon sommeil se dégrade.", "coach": "Avant une situation importante, mon sommeil se dégrade."},1],
      ["s10","qual","Je pense à mes soucis ou à mon programme du lendemain au moment de dormir.",1],
      ["s11","rec","Je me réveille en forme le matin.",0],
      ["s12","rec","J'ai des coups de fatigue en journée.",1],
      ["s13","rec",{"base": "Je ressens de la fatigue pendant mes entraînements à cause de mon sommeil.", "cabinet": "Je ressens de la fatigue pendant ma journée à cause de mon sommeil.", "coach": "Je ressens de la fatigue pendant ma journée à cause de mon sommeil."},1],
      ["s14","rec",{"base": "Après un effort important, je récupère bien la nuit suivante.", "cabinet": "Après une journée chargée, je récupère bien la nuit suivante.", "coach": "Après une journée chargée, je récupère bien la nuit suivante."},0],
      ["s15","hyg","J'évite les écrans dans l'heure qui précède le coucher.",0],
      ["s16","hyg","Je limite la caféine et les repas lourds le soir.",0],
      ["s17","hyg","J'ai une routine apaisante avant de dormir.",0],
      ["s18","hyg","Ma chambre est calme, sombre et à bonne température.",0],
      ["s19","ryt",{"base": "Les déplacements et le décalage horaire perturbent mon sommeil pendant plusieurs jours.", "cabinet": "Les déplacements, les horaires décalés ou le décalage horaire perturbent mon sommeil pendant plusieurs jours.", "coach": "Les déplacements, les horaires décalés ou le décalage horaire perturbent mon sommeil pendant plusieurs jours."},1],
      ["s20","ryt","J'ai du mal à m'endormir avant une heure tardive, même quand je suis fatigué.",1],
      ["s21","ryt","Je lutte contre la somnolence pendant la journée.",1]
    ];
    /* Deux questions de repérage, non notées : une réponse « assez souvent » ou plus déclenche une alerte praticien (avis médical). */
    var MED=[
      {id:'s22',code:'22',label:'Ronflement ou arrêts respiratoires signalés',short:'Q22',unscored:true,hasText:false,prompt:"On m'a déjà dit que je ronfle fort ou que je m'arrête de respirer en dormant.",scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours"},
      {id:'s23',code:'23',label:"Réveils en sursaut avec sensation d'étouffer",short:'Q23',unscored:true,hasText:false,prompt:"Je me réveille en sursaut avec une sensation d'étouffer.",scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours"}];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["dur", "Durée et régularité", "Durée"], ["qual", "Qualité du sommeil", "Qualité"], ["rec", "Récupération et énergie", "Récupération"], ["hyg", "Habitudes du soir", "Habitudes"], ["ryt", "Rythme et déplacements", "Rythme"]];
    TM.register({
      id:"sommeil",
      title:"Sommeil et récupération",
      subtitle:"Durée, qualité, récupération, habitudes du soir, rythme",
      description:"23 affirmations sur ton sommeil et ta récupération : durée et régularité, qualité, énergie, habitudes du soir, rythme et déplacements.",
      duration:"5 min",
      instructions:"Pense aux dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur le sommeil et la récupération, notées de 1 (presque jamais) à 5 (presque toujours), en 5 dimensions : durée et régularité, qualité du sommeil, récupération et énergie, habitudes du soir, rythme et déplacements (décalage horaire, endormissement tardif, somnolence en journée). Deux questions non notées repèrent des signes à voir avec un médecin (ronflement, arrêts respiratoires, réveils avec sensation d'étouffer). 10 = bien (affirmations négatives inversées). Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic ; des difficultés de sommeil persistantes relèvent d'un avis médical.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its){
        var med=[];its.forEach(function(i){if((i.id==='s22'||i.id==='s23')&&i.raw!=null&&i.raw>=3)med.push({text:(i.id==='s22'?"Ronflement fort ou arrêts respiratoires pendant le sommeil signalés":"Réveils en sursaut avec une sensation d'étouffer")+" (question "+i.code+", réponse "+i.raw+"/5) : à voir avec un médecin. Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."})});
        var k=its.filter(function(i){return ['s5','s6','s7','s8'].indexOf(i.id)>=0&&i.norm!==null});
        if(k.length<3)return med;
        var m=k.reduce(function(a,i){return a+i.norm},0)/k.length;
        var out=m<4?[{text:"Difficultés d'endormissement ou de sommeil marquées (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10 sur l'endormissement, les réveils et la profondeur). Si elles durent, orienter vers un médecin. Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."}]:[];
        return med.concat(out);
      },
      sections:[{id:'ctx',noNum:true,title:"Mon rythme de sommeil",intro:"Quelques repères concrets, pour suivre ton sommeil dans le temps. Tu peux laisser une case vide.",items:[
        {id:'sx1',code:'0a',label:'Heure de coucher',short:'Coucher',unscored:true,noScale:true,textOptional:true,prompt:"À quelle heure te couches-tu en général en semaine, et le week-end ?",textPlaceholder:'Ex. : 23 h 15 en semaine, 0 h 30 le week-end'},
        {id:'sx2',code:'0b',label:'Heure de lever',short:'Lever',unscored:true,noScale:true,textOptional:true,prompt:"À quelle heure te lèves-tu en général en semaine, et le week-end ?",textPlaceholder:'Ex. : 6 h 45 en semaine, 9 h le week-end'},
        {id:'sx3',code:'0c',label:'Durée de sommeil estimée',short:'Durée',unscored:true,noScale:true,textOptional:true,prompt:"Combien d'heures dors-tu réellement par nuit, en moyenne ?",textPlaceholder:'Ex. : 7 h'}]},
        {id:'p1',title:'Questions',intro:"Pense aux dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",items:items},
        {id:'med',title:'Pour ta santé',intro:"Deux dernières questions, qui ne comptent pas dans les notes. Pense aux dernières semaines.",items:MED}]
    });
  })();
