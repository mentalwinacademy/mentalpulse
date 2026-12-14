  /* =====================================================================
     TEST : FATIGUE ET SURCHARGE (cabinet : « Fatigue et surmenage ») (29 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius. Alerte praticien (signes marqués ou doute sur l'envie de continuer) : jamais dans le compte rendu ni l'envoi à l'IA ; douleurs physiques orientées vers un kinésithérapeute ou un médecin ; pas de diagnostic.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["f1","phys","Mon corps est lourd et fatigué même après du repos.",1],
      ["f2","phys","J'ai des courbatures ou des douleurs qui ne passent pas.",1],
      ["f3","phys","Je suis plus souvent malade ou enrhumé que d'habitude.",1],
      ["f4","phys",{"base": "Mes performances stagnent ou baissent malgré mes efforts.", "cabinet": "Mon efficacité stagne ou baisse malgré mes efforts.", "coach": "Mon efficacité stagne ou baisse malgré mes efforts."},1],
      ["f5","phys","Je me sens à plat dès le réveil.",1],
      ["f6","ment","Je me sens vidé mentalement.",1],
      ["f7","ment","J'ai du mal à me concentrer.",1],
      ["f8","ment","Je suis irritable ou à fleur de peau.",1],
      ["f9","ment","Je me sens dépassé par ce qu'on attend de moi.",1],
      ["f10","ment","J'ai besoin de m'isoler ou de couper avec tout.",1],
      ["f11","plai",{"base": "J'ai encore du plaisir à m'entraîner.", "cabinet": "J'ai encore du plaisir dans ce que je fais.", "coach": "J'ai encore du plaisir dans ce que je fais."},0],
      ["f12","plai",{"base": "Je suis motivé pour aller aux entraînements.", "cabinet": "Je suis motivé pour mes activités.", "coach": "Je suis motivé pour mes activités."},0],
      ["f13","plai",{"base": "Je me demande si cela vaut encore la peine de continuer mon sport.", "cabinet": "Je me demande si cela vaut encore la peine de continuer ce que je fais.", "coach": "Je me demande si cela vaut encore la peine de continuer ce que je fais."},1],
      ["f14","plai","Je me sens reconnu pour ce que je fais.",0],
      ["f15","plai","Je suis fier de ce que j'accomplis.",0],
      ["f16","recup",{"base": "Mes entraînements et mes compétitions s'enchaînent sans assez de repos.", "cabinet": "Mes journées s'enchaînent sans assez de pauses.", "coach": "Mes journées s'enchaînent sans assez de pauses."},1],
      ["f17","recup","J'ai du temps pour moi en dehors de mes obligations.",0],
      ["f18","recup","Je dors suffisamment pour récupérer.",0],
      ["f19","recup","Je m'autorise à lever le pied quand je suis fatigué.",0],
      ["f20","recup","Je poursuis mes efforts même quand mon corps ou ma tête me disent d'arrêter.",1],
      ["f21","real","Je sens que mes efforts portent leurs fruits.",0],
      ["f22","real",{"base":"Je suis fier de mon niveau dans mon sport.","cabinet":"Je suis fier de ce que j'accomplis dans mon activité.", "coach": "Je suis fier de ce que j'accomplis dans mon activité."},0],
      ["f23","real","Je me demande à quoi servent tous ces efforts.",1],
      ["f24","real","Je dévalorise ce que je fais, même quand je le fais bien.",1],
      ["f25","vig","Je me sens plein d'énergie.",0],
      ["f26","vig","Je me sens vif et alerte.",0],
      ["f27","vig","Je me sens plein d'entrain.",0],
      ["f28","vig","J'ai du mal à rassembler mes idées.",1],
      ["f29","vig","Je me sens confus, je fais plus d'erreurs d'inattention que d'habitude.",1]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["phys", "Fatigue physique", "Fatigue physique"], ["ment", "Épuisement mental", "Mental"], ["plai", "Plaisir et engagement", "Plaisir"], ["recup", "Récupération et charge", "Récupération"], ["vig", "Vigueur et clarté", "Vigueur"], ["real", "Réalisation et valeur de l'activité", "Réalisation"]];
    TM.register({
      id:"fatigue",
      title:{"base": "Fatigue et surcharge", "cabinet": "Fatigue et surmenage", "coach": "Fatigue et surmenage"},
      subtitle:"Fatigue physique, épuisement mental, plaisir, récupération",
      description:{"base": "29 affirmations pour repérer les signes de fatigue et de surcharge : fatigue physique, épuisement mental, plaisir et engagement, récupération, réalisation et valeur de l'activité.", "cabinet": "29 affirmations pour repérer les signes de fatigue et de surmenage : fatigue physique, épuisement mental, plaisir et engagement, récupération, réalisation et valeur de l'activité.", "coach": "29 affirmations pour repérer les signes de fatigue et de surmenage : fatigue physique, épuisement mental, plaisir et engagement, récupération, réalisation et valeur de l'activité."},
      duration:"5 min",
      instructions:"Pense aux dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées. Douleurs persistantes ou maladies répétées : orienter vers un médecin ou un kinésithérapeute.",
      aiContext:"Affirmations sur la fatigue et la surcharge, notées de 1 (presque jamais) à 5 (presque toujours), en 5 dimensions : fatigue physique, épuisement mental, plaisir et engagement, récupération et charge, réalisation et valeur de l'activité. 10 = bien (affirmations de fatigue inversées). Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic ; les douleurs physiques relèvent d'un kinésithérapeute ou d'un médecin.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its){
        var out=[],k=its.filter(function(i){return (i.dim==='phys'||i.dim==='ment')&&i.norm!==null});
        if(k.length>=7){var m=k.reduce(function(a,i){return a+i.norm},0)/k.length;if(m<3.5)out.push("Signes marqués de fatigue physique et mentale (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10). À explorer en séance ; douleurs ou fatigue persistantes : orienter vers un kinésithérapeute ou un médecin.")}
        var d=its.filter(function(i){return i.id==='f13'&&i.raw!==null&&i.raw>=4});
        if(d.length)out.push("Réponse « souvent » ou « presque toujours » à : « "+d[0].prompt+" ». À explorer avec la personne.");
        return out.map(function(t){return {text:t+" Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."}});
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense aux dernières semaines. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",items:items}]
    });
  })();
