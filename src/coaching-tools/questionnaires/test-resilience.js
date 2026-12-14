  /* =====================================================================
     TEST : RÉSILIENCE (18 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius, applicable à tous les sports et au cabinet ({{coach}} : mon accompagnant au cabinet). Pas de score global.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["r1","reb","Je me remets assez vite après un coup dur.",0],
      ["r2","reb","Après un échec, je retrouve de l'énergie sans trop tarder.",0],
      ["r3","reb","Un échec me met à terre pendant longtemps.",1],
      ["r4","reb","Je tire des leçons de mes difficultés.",0],
      ["r5","per","Je continue à avancer même quand c'est dur.",0],
      ["r6","per","Je garde en tête ce qui compte vraiment pour moi dans les moments difficiles.",0],
      ["r7","per","Je me décourage facilement face à un obstacle.",1],
      ["r8","per","Je me vois comme quelqu'un qui s'en sort.",0],
      ["r9","soc","Je sais demander de l'aide quand j'en ai besoin.",0],
      ["r10","soc","J'ai des personnes sur qui compter dans les moments difficiles.",0],
      ["r11","soc","Je parle de mes difficultés avec {{coach}} ou mes proches.",0],
      ["r12","soc","Je garde mes problèmes pour moi, même quand ils me pèsent.",1],
      ["r13","ado","Quand un plan ne fonctionne pas, j'en trouve un autre.",0],
      ["r14","ado","Je m'adapte vite aux changements imprévus.",0],
      ["r15","ado","Les imprévus me déstabilisent longtemps.",1],
      ["r16","ado","Je reste capable de voir les choses sous un autre angle.",0],
      ["r17","ado",{"base": "Après une défaite ou un arrêt, je sais me relancer.", "cabinet": "Après un revers, je sais me relancer.", "coach": "Après un revers, je sais me relancer."},0],
      ["r18","ado","Je me parle avec bienveillance après une erreur.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["reb", "Rebond après un coup dur", "Rebond"], ["per", "Persévérance et sens", "Persévérance"], ["soc", "Appui des autres", "Appui"], ["ado", "Adaptation", "Adaptation"]];
    TM.register({
      id:"resilience",
      title:"Résilience",
      subtitle:"Rebond, persévérance, appui des autres, adaptation",
      description:"18 affirmations sur ta façon de traverser les difficultés : rebond, persévérance, appui des autres, adaptation.",
      duration:"5 min",
      instructions:"Pense à la façon dont tu réagis habituellement face aux difficultés. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur la résilience, notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 4 dimensions : rebond après un coup dur, persévérance et sens, appui des autres, adaptation. 10 = bien (affirmations négatives inversées). Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Pense à la façon dont tu réagis habituellement face aux difficultés. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
