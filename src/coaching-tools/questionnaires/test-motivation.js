  /* =====================================================================
     TEST : MOTIVATION, POURQUOI JE M'INVESTIS (20 affirmations, 5 dimensions de 4, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius ; complète la dimension « Motivation et plaisir » du Profil des habiletés (version complète). Convention : 10 = motivation autonome (pression interne, pression des autres et démotivation inversées). Lecture croisée : plaisir faible avec pression forte.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["mo1","int",{"base": "Je pratique mon sport parce que j'y prends du plaisir.", "cabinet": "Je m'investis dans mon activité parce que j'y prends du plaisir.", "coach": "Je m'investis dans mon activité parce que j'y prends du plaisir."},0],
      ["mo2","int",{"base": "Je pratique mon sport parce que j'aime relever des défis.", "cabinet": "Je m'investis dans mon activité parce que j'aime relever des défis.", "coach": "Je m'investis dans mon activité parce que j'aime relever des défis."},0],
      ["mo3","int",{"base": "Je pratique mon sport parce que c'est une vraie source de satisfaction.", "cabinet": "Je m'investis dans mon activité parce que c'est une vraie source de satisfaction.", "coach": "Je m'investis dans mon activité parce que c'est une vraie source de satisfaction."},0],
      ["mo4","int",{"base": "Je pratique mon sport parce que j'aime y découvrir de nouvelles sensations.", "cabinet": "Je m'investis dans mon activité parce que j'aime y découvrir de nouvelles sensations.", "coach": "Je m'investis dans mon activité parce que j'aime y découvrir de nouvelles sensations."},0],
      ["mo5","ide",{"base": "Je pratique mon sport parce que c'est important pour mon développement.", "cabinet": "Je m'investis dans mon activité parce que c'est important pour mon développement.", "coach": "Je m'investis dans mon activité parce que c'est important pour mon développement."},0],
      ["mo6","ide",{"base": "Je pratique mon sport parce que cela correspond à mes valeurs.", "cabinet": "Je m'investis dans mon activité parce que cela correspond à mes valeurs.", "coach": "Je m'investis dans mon activité parce que cela correspond à mes valeurs."},0],
      ["mo7","ide",{"base": "Je pratique mon sport parce que cela me permet de progresser dans ce qui compte pour moi.", "cabinet": "Je m'investis dans mon activité parce que cela me permet de progresser dans ce qui compte pour moi.", "coach": "Je m'investis dans mon activité parce que cela me permet de progresser dans ce qui compte pour moi."},0],
      ["mo8","ide",{"base": "Je pratique mon sport parce que je choisis de le faire, même quand c'est difficile.", "cabinet": "Je m'investis dans mon activité parce que je choisis de le faire, même quand c'est difficile.", "coach": "Je m'investis dans mon activité parce que je choisis de le faire, même quand c'est difficile."},0],
      ["mo9","intr",{"base": "Je pratique mon sport parce que je me sentirais coupable de ne pas le faire.", "cabinet": "Je m'investis dans mon activité parce que je me sentirais coupable de ne pas le faire.", "coach": "Je m'investis dans mon activité parce que je me sentirais coupable de ne pas le faire."},1],
      ["mo10","intr",{"base": "Je pratique mon sport parce que j'aurais honte de moi si j'arrêtais.", "cabinet": "Je m'investis dans mon activité parce que j'aurais honte de moi si j'arrêtais.", "coach": "Je m'investis dans mon activité parce que j'aurais honte de moi si j'arrêtais."},1],
      ["mo11","intr",{"base": "Je pratique mon sport parce que je dois prouver ma valeur.", "cabinet": "Je m'investis dans mon activité parce que je dois prouver ma valeur.", "coach": "Je m'investis dans mon activité parce que je dois prouver ma valeur."},1],
      ["mo12","intr",{"base": "Je pratique mon sport parce que je me mets la pression pour ne pas échouer.", "cabinet": "Je m'investis dans mon activité parce que je me mets la pression pour ne pas échouer.", "coach": "Je m'investis dans mon activité parce que je me mets la pression pour ne pas échouer."},1],
      ["mo13","ext",{"base": "Je pratique mon sport parce que d'autres m'y poussent.", "cabinet": "Je m'investis dans mon activité parce que d'autres m'y poussent.", "coach": "Je m'investis dans mon activité parce que d'autres m'y poussent."},1],
      ["mo14","ext",{"base": "Je pratique mon sport pour obtenir des récompenses ou de la reconnaissance.", "cabinet": "Je m'investis dans mon activité pour obtenir des récompenses ou de la reconnaissance.", "coach": "Je m'investis dans mon activité pour obtenir des récompenses ou de la reconnaissance."},1],
      ["mo15","ext",{"base": "Je pratique mon sport parce que mon entourage l'attend de moi.", "cabinet": "Je m'investis dans mon activité parce que mon entourage l'attend de moi.", "coach": "Je m'investis dans mon activité parce que mon entourage l'attend de moi."},1],
      ["mo16","ext",{"base": "Je pratique mon sport pour éviter les reproches.", "cabinet": "Je m'investis dans mon activité pour éviter les reproches.", "coach": "Je m'investis dans mon activité pour éviter les reproches."},1],
      ["mo17","amo",{"base": "Je continue de pratiquer, mais je ne sais plus vraiment pourquoi.", "cabinet": "Je continue, mais je ne sais plus vraiment pourquoi.", "coach": "Je continue, mais je ne sais plus vraiment pourquoi."},1],
      ["mo18","amo",{"base": "Je continue de pratiquer, mais j'ai l'impression de perdre mon temps.", "cabinet": "Je continue, mais j'ai l'impression de perdre mon temps.", "coach": "Je continue, mais j'ai l'impression de perdre mon temps."},1],
      ["mo19","amo",{"base": "Je me demande si je dois continuer mon sport.", "cabinet": "Je me demande si je dois continuer ce que je fais.", "coach": "Je me demande si je dois continuer ce que je fais."},1],
      ["mo20","amo","Je n'en vois plus l'intérêt.",1]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quel point c'est vrai pour toi",low:"pas du tout",high:"tout à fait",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["int", "Plaisir (motivation intrinsèque)", "Plaisir"], ["ide", "Sens et valeurs", "Sens"], ["intr", "Pression interne (10 = faible)", "Pression interne"], ["ext", "Pression des autres (10 = faible)", "Pression externe"], ["amo", "Démotivation (10 = absente)", "Démotivation"]];
    TM.register({
      id:"motivation",
      title:"Motivation : pourquoi je m'investis",
      subtitle:"Plaisir, sens, pression interne, pression des autres, démotivation",
      description:"20 affirmations sur ce qui te pousse : plaisir, sens, pression interne, pression des autres, démotivation.",
      duration:"6 min",
      instructions:"Pense à ce qui te pousse à t'investir. Indique à quel point chaque affirmation est vraie pour toi : de 1 (pas du tout) à 5 (tout à fait).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur les raisons de l'engagement, notées de 1 (pas du tout) à 5 (tout à fait), en 5 dimensions : plaisir, sens et valeurs, absence de pression interne, absence de pression des autres, absence de démotivation. 10 = motivation autonome (les dimensions de pression et de démotivation sont inversées : 10 = peu de pression). Inspiré de la théorie de l'autodétermination, formulation propre à l'application, sans les items ni les seuils d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(items){
        var r=items.filter(function(i){return (i.id==='mo19'||i.id==='mo20')&&i.raw!=null&&i.raw>=4});
        return r.length?[{tone:'warn',text:"Risque d'abandon : la personne se demande si elle doit continuer ou n'en voit plus l'intérêt (affirmations 19 et 20). À aborder en séance, sans présumer de la cause."}]:[];
      },
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.int!=null&&g.int<5&&g.intr!=null&&g.intr<4)out.push({tone:'warn',text:"Plaisir faible avec une pression interne forte : l'engagement tient surtout par devoir ou par peur de mal faire. À explorer."});
        if(g.int!=null&&g.ide!=null&&g.intr!=null&&g.ext!=null){
          var rai=Math.round(((g.int+g.ide)/2-(10-(g.intr+g.ext)/2))*10)/10; /* indice d'autonomie : motivation autonome moins motivation contrôlée (les pressions sont déjà inversées, on les remet dans le sens « pression ») */
          out.push({tone:rai>=2?'good':(rai<=-2?'warn':'info'),text:"Indice d'autonomie (repère de l'appli, sur 10) : "+(rai>0?'+':'')+rai+'. '+(rai>=2?"L'engagement vient surtout du plaisir et du sens.":rai<=-2?"L'engagement vient surtout de pressions (soi-même ou les autres) : à explorer.":"L'engagement mêle plaisir, sens et pressions.")});
        }
        if(g.amo!=null&&g.amo<4)out.push({tone:'warn',text:"Signes de démotivation : à explorer en séance (sens, charge, fatigue, évènements récents)."});
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense à ce qui te pousse à t'investir. Indique à quel point chaque affirmation est vraie pour toi : de 1 (pas du tout) à 5 (tout à fait).",items:items}]
    });
  })();
