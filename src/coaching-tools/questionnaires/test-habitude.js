  /* =====================================================================
     TEST : RAPPORT À UNE HABITUDE (produit, écrans, jeux, 17 affirmations, 4 dimensions, 1 à 5 + 2 questions écrites). Demandé par Darius (24/10/2026, addictions).
     Fiche de repérage non spécifique à un produit : alcool, tabac, cannabis, écrans, jeux d'argent, achats, nourriture. Situe l'envie, le contrôle, les conséquences et les
     ressources pour décider de la suite (outil « Arrêt et addictions » : balance, carnet d'envies, plan de prévention de la rechute ; orientation vers un addictologue).
     Formulation propre à l'appli (pas un questionnaire validé), niveau « À tester », à relire ; les tests de référence restent AUDIT, Fagerström et CAST.
     Cabinet seul. Ne pose aucun diagnostic. Alerte réservée au praticien. Doublon : « Importance et confiance » (importconf) ne porte que sur le désir de changer.
     ===================================================================== */
  (function(){
    var Q=[
      ["h1","envie","J'ai de fortes envies, difficiles à ignorer.",1],
      ["h2","envie","Je pense souvent à cette habitude dans la journée.",1],
      ["h3","envie","Certaines situations ou certaines émotions déclenchent presque toujours l'envie.",1],
      ["h4","envie","Quand l'envie arrive, je suis mal tant que je n'ai pas cédé.",1],
      ["h5","cont","Je fais plus, ou plus longtemps, que ce que j'avais prévu.",1],
      ["h6","cont","J'ai déjà essayé de réduire ou d'arrêter sans y arriver.",1],
      ["h7","cont","Je peux m'arrêter en cours de route quand je le décide.",0],
      ["h8","cont","Je cache ou je minimise ce que je fais.",1],
      ["h9","cons","Cette habitude me coûte du temps, de l'argent ou de l'énergie.",1],
      ["h10","cons","Elle a des effets sur ma santé ou mon sommeil.",1],
      ["h11","cons","Elle crée des tensions avec mes proches ou au travail.",1],
      ["h12","cons","Je continue même quand je vois qu'elle me fait du tort.",1],
      ["h13","cons","Je me sens coupable ou honteux après.",1],
      ["h14","res","Des personnes de mon entourage me soutiendraient si je voulais changer.",0],
      ["h15","res","J'ai déjà traversé des périodes sans cette habitude.",0],
      ["h16","res","Je sais ce qui m'aide à tenir quand l'envie monte.",0],
      ["h17","res","Je me sens prêt à agir maintenant.",0]
    ];
    var items=Q.map(function(r,i){
      var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait",dim:r[1]};
      if(r[3])it.inverted=true;
      return it;
    });
    var D=[["envie","Envie","Envie"],["cont","Contrôle","Contrôle"],["cons","Conséquences","Conséquences"],["res","Ressources et projet","Ressources"]];
    function mean(a){return a.length?a.reduce(function(s,i){return s+i.norm},0)/a.length:null}
    function dm(its,d){return mean(its.filter(function(i){return i.dim===d&&i.norm!=null}))}
    TM.register({
      id:'habitude',
      title:"Rapport à une habitude (produit, écrans, jeux)",
      subtitle:"Situer l'envie, le contrôle, les conséquences et les ressources",
      description:"Une habitude difficile à tenir (alcool, tabac, cannabis, écrans, jeux d'argent, achats, nourriture) : 17 affirmations pour situer l'envie, le contrôle, les conséquences et les ressources, puis deux questions écrites.",
      duration:"7 min",
      instructions:"Pense à une habitude qui te pose question. Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      only:['cabinet'],
      scoreNote:"10 = peu de gêne ou beaucoup de ressources ; les affirmations formulées négativement sont déjà inversées. Repère pour l'entretien, jamais un diagnostic.",
      aiContext:"Fiche de repérage d'une habitude (produit, écrans, jeux) : objet (texte), 17 affirmations de 1 à 5 en 4 dimensions (envie, contrôle, conséquences, ressources et projet), 10 = peu de gêne ou ressources fortes (affirmations négatives inversées). Hypothèses seulement, pas de diagnostic d'addiction : croiser envie, contrôle et ressources pour proposer entretien motivationnel, carnet d'envies, plan de prévention de la rechute ou orientation.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its){
        var out=[],a=its.filter(function(i){return (i.dim==='cont'||i.dim==='cons')&&i.norm!=null});
        if(a.length>=8){var m=mean(a);if(m<3.5)out.push({text:"Perte de contrôle et conséquences marquées (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10). Envisager une évaluation spécialisée (addictologue, CSAPA) et un repérage par l'outil de référence du produit (AUDIT, Fagerström, CAST). Cet outil ne pose pas de diagnostic. Cette alerte n'est pas dans le compte rendu ni dans l'envoi à l'IA."})}
        return out;
      },
      readings:function(its){
        var out=[],e=dm(its,'envie'),c=dm(its,'cont'),r=dm(its,'res');
        if(e!=null&&c!=null){
          if(e<=4&&c>=6)out.push({tone:'info',text:"Envies fortes mais contrôle conservé : l'envie est le point de travail (déclencheurs, carnet d'envies, surf de l'envie)."});
          else if(e<=4&&c<=4)out.push({tone:'info',text:"Envies fortes et contrôle faible : cycle envie-passage à l'acte installé. Pistes : repérer les déclencheurs, plan de prévention, soutien médical ou addictologique selon le produit."});
          else if(e>=6&&c<=4)out.push({tone:'info',text:"Peu d'envie rapportée mais contrôle faible : l'habitude fonctionne en automatisme. Piste : repérer les moments et lieux où elle se déclenche sans y penser."});
        }
        if(r!=null&&r<=4)out.push({tone:'info',text:"Peu de ressources ou de projet : commencer par la balance décisionnelle et l'entourage avant de fixer un objectif d'arrêt."});
        else if(r!=null&&r>=7)out.push({tone:'info',text:"Ressources et projet solides : appuyer sur ce qui a déjà fonctionné et préparer le plan de prévention de la rechute."});
        return out;
      },
      sections:[
        {id:'obj',title:"L'habitude",noNum:true,intro:"Décris-la simplement, sans nom propre. Tu peux laisser une case vide.",items:[
          {id:'h0',code:'0',label:"Objet de l'habitude",short:"Objet",unscored:true,noScale:true,textOptional:true,prompt:"De quelle habitude s'agit-il ? (un produit, les écrans, les jeux d'argent…)",hint:"Une habitude à la fois : la plus gênante en ce moment."},
          {id:'h00',code:'00',label:"Depuis quand",short:"Depuis quand",unscored:true,noScale:true,textOptional:true,prompt:"Depuis quand, et quelle quantité ou quelle fréquence aujourd'hui ?",hint:"Une durée, un rythme (par jour ou par semaine)."}]},
        {id:'p1',title:'Affirmations',intro:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",items:items}
      ]
    });
  })();
