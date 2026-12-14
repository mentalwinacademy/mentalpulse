  /* =====================================================================
     TEST : HUMEUR ET BIEN-ÊTRE (cabinet uniquement, 21 affirmations, 3 dimensions, 1 à 4). Repérage de l'humeur, de l'inquiétude et du bien-être sur deux semaines : formulation propre à l'appli, reprenant les grands symptômes des outils courts classiques sans leurs items ni leurs seuils ; pas un outil validé. Demandé par Darius (usage cabinet, hypothèses de travail dont il décide). `only:['cabinet']`. L'item h9 (idées de mort) est noAI et adultOnly ; alerte praticien avec 3114 si coté 2 ou plus ; alertes jamais dans le compte rendu ni l'envoi à l'IA.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["h1","hum","J'ai peu d'intérêt ou de plaisir pour ce que je fais.",1],
      ["h2","hum","Je me sens triste, abattu ou sans espoir.",1],
      ["h3","hum","J'ai du mal à dormir, ou je dors beaucoup trop.",1],
      ["h4","hum","Je me sens fatigué ou sans énergie.",1],
      ["h5","hum","Mon appétit a nettement changé (je mange très peu ou beaucoup trop).",1],
      ["h6","hum","Je me sens mal à propos de moi-même ou j'ai l'impression d'avoir déçu les autres.",1],
      ["h7","hum","J'ai du mal à me concentrer (lecture, écran, conversation).",1],
      ["h8","hum","Je suis ralenti ou, au contraire, très agité, au point que d'autres l'ont remarqué.",1],
      ["h9","hum","J'ai pensé que je serais mieux mort ou j'ai pensé à me faire du mal.",1],
      ["a1","anx","Je me sens nerveux, anxieux ou à cran.",1],
      ["a2","anx","Je n'arrive pas à arrêter ou à contrôler mes inquiétudes.",1],
      ["a3","anx","Je m'inquiète trop à propos de beaucoup de choses.",1],
      ["a4","anx","J'ai du mal à me détendre.",1],
      ["a5","anx","Je suis si agité que je ne tiens pas en place.",1],
      ["a6","anx","Je m'énerve ou je m'irrite facilement.",1],
      ["a7","anx","J'ai peur que quelque chose de terrible arrive.",1],
      ["b1","bien","Je me suis senti joyeux et de bonne humeur.",0],
      ["b2","bien","Je me suis senti calme et tranquille.",0],
      ["b3","bien","Je me suis senti plein d'énergie et actif.",0],
      ["b4","bien","Je me suis réveillé frais et reposé.",0],
      ["b5","bien","Ma vie quotidienne a été remplie de choses qui m'intéressent.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Sur les deux dernières semaines",low:"jamais",high:"presque tous les jours",dim:r[1]};if(r[3])it.inverted=true;if(r[0]==='h9'){it.noAI=true;it.adultOnly=true}return it});
    var D=[["hum", "Humeur", "Humeur"], ["anx", "Inquiétude et tension", "Inquiétude"], ["bien", "Bien-être", "Bien-être"]];
    TM.register({
      id:"humeur",
      title:"Humeur et bien-être",
      subtitle:"Humeur, inquiétude et tension, bien-être",
      description:"21 affirmations sur les deux dernières semaines : humeur, inquiétude et tension, bien-être. Version regroupée et courte pour le cabinet : pour une mesure suivie et sourcée, utiliser le PHQ-9, le GAD-7 et le WHO-5 (outils cliniques).",
      duration:"6 min",
      instructions:"Pense aux deux dernières semaines. Indique à quelle fréquence chaque affirmation a été vraie : 1 = jamais, 2 = quelques jours, 3 = plus de la moitié du temps, 4 = presque tous les jours.",
      scale:{min:1,max:4},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur les deux dernières semaines, notées de 1 (jamais) à 4 (presque tous les jours), en 3 dimensions : humeur, inquiétude et tension, bien-être. 10 = peu de symptômes et bon bien-être (symptômes inversés). Outil de repérage de l'application, pas un outil validé ni un diagnostic ; seuils de l'application. L'affirmation sur les idées de mort n'est jamais transmise à l'IA. Hypothèses de travail pour le psychologue, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      only:['retire'], /* 5.12.124 (décision de Darius) : retiré des listes, doublon du PHQ-9, du GAD-7 et du WHO-5 ; les anciennes passations restent lisibles */
      alerts:function(its){
        var out=[];
        its.forEach(function(i){if(i.id==='h9'&&i.raw!==null&&i.raw>=2)out.push({text:"Alerte : « "+i.prompt+" » coté "+i.raw+"/4. À aborder sans délai avec la personne et à orienter : 3114 (prévention du suicide, 24 h/24), 15 ou 112 en cas de danger immédiat. Cette alerte n'est ni dans le compte rendu de l'athlète ni dans l'envoi à l'IA."})});
        var k=its.filter(function(i){return (i.dim==='hum'||i.dim==='anx')&&i.id!=='h9'&&i.norm!==null});
        if(k.length>=12){var m=k.reduce(function(a,i){return a+i.norm},0)/k.length;if(m<3.5)out.push({text:"Symptômes d'humeur et d'anxiété fréquents (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10). Hypothèse de travail à explorer ; envisager un avis médical selon ton évaluation clinique. Cette alerte n'est ni dans le compte rendu ni dans l'envoi à l'IA."})}
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense aux deux dernières semaines. Indique à quelle fréquence chaque affirmation a été vraie : 1 = jamais, 2 = quelques jours, 3 = plus de la moitié du temps, 4 = presque tous les jours.",items:items}]
    });
  })();
