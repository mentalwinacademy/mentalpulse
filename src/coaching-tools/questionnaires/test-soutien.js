  /* =====================================================================
     TEST : MON SOUTIEN AUTOUR DE MOI (20 affirmations, 4 dimensions, 1 à 5). Demandé par Darius (trame d'accompagnement : problématique « soutien »). Soutien perçu : proches,
     coéquipiers et amis, encadrement, capacité à demander et recevoir de l'aide. Formulation propre à l'appli (pas un questionnaire validé), niveau « À tester », à relire.
     Complète « Mes ressources personnelles » (qui porte sur les ressources intérieures) et « Mon cadre et mes limites ». Ne pose aucun diagnostic.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["s1","fam","Je peux parler de ce que je vis à au moins une personne de ma famille ou de mes proches.",0],
      ["s2","fam","Mes proches comprennent ce que ma pratique représente pour moi.",0],
      ["s3","fam","Mes proches m'encouragent sans me mettre la pression.",0],
      ["s4","fam","Je me sens seul avec mes difficultés à la maison.",1],
      ["s5","fam","Quand je vais mal, il y a quelqu'un vers qui me tourner.",0],
      ["s6","pairs","J'ai {{pair}} ou des amis sur qui compter.",0],
      ["s7","pairs","Je me sens accepté tel que je suis dans mon groupe.",0],
      ["s8","pairs","Je peux parler d'une erreur ou d'un doute avec {{pairs}}.",0],
      ["s9","pairs","Je me sens à part ou isolé dans mon groupe.",1],
      ["s10","pairs","Mes amis me font du bien.",0],
      ["s11","staff","Je peux parler à {{coach}} de ce qui me préoccupe.",0],
      ["s12","staff","Je sens que {{coach}} s'intéresse à moi, pas seulement à mes résultats.",0],
      ["s13","staff","Je sais à qui m'adresser dans mon encadrement quand j'ai un problème.",0],
      ["s14","staff","Je cache mes difficultés à mon encadrement.",1],
      ["s15","staff","Je reçois des retours utiles sur ce que je fais.",0],
      ["s16","dem","Je sais demander de l'aide quand j'en ai besoin.",0],
      ["s17","dem","J'ose dire quand je vais mal.",0],
      ["s18","dem","J'accepte l'aide qu'on me propose.",0],
      ["s19","dem","Je préfère tout gérer seul, même quand c'est trop.",1],
      ["s20","dem","Je rends service et je soutiens aussi les autres.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait",dim:r[1]};if(r[3])it.inverted=true; return it});
    var D=[["fam", "Famille et proches", "Proches"], ["pairs", "{{Pairs}} et amis", "Pairs"], ["staff", "Encadrement", "Encadrement"], ["dem", "Demander et recevoir de l'aide", "Demander"]];
    TM.register({
      id:"soutien",
      title:"Mon soutien autour de moi",
      subtitle:"Proches, amis, encadrement, demander de l'aide",
      description:"20 affirmations sur le soutien dont je dispose : proches, partenaires et amis, encadrement, et ma façon de demander et de recevoir de l'aide.",
      duration:"5 min",
      instructions:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur le soutien perçu, notées de 1 à 5, en 4 dimensions : famille et proches, coéquipiers et amis, encadrement, demander et recevoir de l'aide. 10 = bien (affirmations négatives inversées). Distinguer un manque de soutien réel d'une difficulté à le demander ou à le recevoir. Hypothèses, pas de diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Affirmations',intro:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",items:items}]
    });
  })();
