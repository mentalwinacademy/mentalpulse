  /* =====================================================================
     TEST : FOCALISATION ATTENTIONNELLE (20 affirmations, 5 dimensions, 1 à 5). Modèle des quatre styles d'attention de Nideffer (direction interne / externe
     × largeur large / étroite) plus la flexibilité pour passer de l'un à l'autre. Questionnaire de formulation propre à l'appli (n'est pas le TAIS),
     niveau « À tester », cabinet / coach à relire. Une dimension faible n'est un défaut que si l'activité exige ce style : la lecture le rappelle.
     Ne remplace pas « Habiletés mentales » (concentration) : ici on lit le type d'attention, pas le niveau global.
     ===================================================================== */
  (function(){
    var Q=[
      ["t1","le","Je repère vite ce qui se passe autour de moi : placement, mouvements, signaux."],
      ["t2","le","Je vois les espaces et les options disponibles avant d'agir."],
      ["t3","le","J'arrive à surveiller plusieurs éléments à la fois sans me perdre."],
      ["t4","le","Je remarque les changements de situation : rythme, ambiance, conditions."],
      ["t5","li","Je sais faire le point rapidement sur ce que je dois changer."],
      ["t6","li","Je peux analyser une situation et construire un plan en gardant la tête claire."],
      ["t7","li","Je repère les liens entre plusieurs éléments avant de décider."],
      ["t8","li","Je sais anticiper ce qui va se passer et m'y préparer."],
      ["t9","ei","Je sais me recentrer sur mes sensations et ma respiration."],
      ["t10","ei","Je peux répéter mentalement un geste ou une action avec précision."],
      ["t11","ei","Je ressens bien mon niveau d'énergie et de tension."],
      ["t12","ei","Je peux me concentrer sur une seule pensée utile."],
      ["t13","ex","Quand j'agis, je suis centré sur une seule cible ou un seul point."],
      ["t14","ex","Je ne me laisse pas distraire par les bruits ou les mouvements autour de moi."],
      ["t15","ex","Je reste centré sur la tâche en cours, même sous pression."],
      ["t16","ex","Je retrouve vite ma cible après une perturbation."],
      ["t17","fx","Je passe facilement d'une vue d'ensemble à un détail précis, et inversement."],
      ["t18","fx","Je sais quand élargir et quand resserrer mon attention."],
      ["t19","fx","Après une erreur, je reviens à ce qui compte maintenant."],
      ["t20","fx","Je repère quand mon attention n'est plus au bon endroit et je la corrige."]
    ];
    var items=Q.map(function(r,i){return {id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait",dim:r[1]}});
    var D=[["le","Regarder autour : large et externe","Large externe"],["li","Analyser et planifier : large et interne","Large interne"],["ei","Se centrer et se préparer : étroit et interne","Étroit interne"],["ex","Agir sur une cible : étroit et externe","Étroit externe"],["fx","Changer de focale","Flexibilité"]];
    TM.register({
      id:"attention",
      title:{base:"Focalisation attentionnelle",cabinet:"Ma façon de porter mon attention",coach:"Ma façon de porter mon attention"},
      subtitle:"Large ou étroite, vers l'extérieur ou vers l'intérieur",
      description:"20 affirmations sur les quatre styles d'attention (regarder autour, analyser, se centrer, agir sur une cible) et sur la capacité à passer de l'un à l'autre.",
      duration:"5 min",
      instructions:"Indique dans quelle mesure chaque affirmation est vraie pour toi, dans ton activité : 1 = pas du tout, 5 = tout à fait.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = style très disponible. Un style faible n'est un manque que si ton activité l'exige.",
      aiContext:"Affirmations notées de 1 à 5 sur les quatre styles d'attention de Nideffer (large externe : lire l'environnement ; large interne : analyser et planifier ; étroit interne : se centrer et se préparer ; étroit externe : agir sur une cible) et la flexibilité attentionnelle. Un style faible n'est un manque que si l'activité l'exige : rapprocher des exigences de l'activité de la personne. Hypothèses, pas de diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.fx!=null&&g.fx<5&&['le','li','ei','ex'].some(function(k){return g[k]!=null&&g[k]>=7}))out.push({tone:'info',text:"Styles disponibles mais flexibilité faible : le travail porte sur le passage d'un style à l'autre (routine de recentrage, consigne de focale), pas sur chaque style."});
        var st=['le','li','ei','ex'].filter(function(k){return g[k]!=null});
        if(st.length===4){var lo=st.slice().sort(function(a,b){return g[a]-g[b]})[0];if(g[lo]<5)out.push({tone:'info',text:"Style le moins disponible : "+D.filter(function(d){return d[0]===lo})[0][1].toLowerCase()+". À rapprocher de ce que l'activité exige à chaque moment (avant, pendant, après)."})}
        return out;
      },
      sections:[{id:'p1',title:'Affirmations',intro:"Pense à ton activité. Indique dans quelle mesure c'est vrai pour toi : 1 = pas du tout, 5 = tout à fait.",items:items}]
    });
  })();
