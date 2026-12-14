  /* =====================================================================
     TEST : APRÈS MA BLESSURE, MA PLACE ET MON REBOND (5.12.129, phase 4 de l'accompagnement de la blessure, demande de Darius).
     20 affirmations, 5 dimensions, 1 à 5 : retrouver sa place, confiance en jeu, peur qui reste, ce que la blessure a appris, rebondir plus haut.
     À passer à partir du retour à l'entraînement complet, puis à 1, 3 et 6 mois. Questionnaire de formulation propre à l'appli (pas un outil validé), À RELIRE par Darius.
     Doublon partiel : « Retour de blessure » (blessure) mesure la préparation AVANT la reprise ; ici, la vie APRÈS le retour. Variantes : base (individuel) et collectif.
     Pas de score global, aucun diagnostic. Coach exclu ; variante cabinet (retour au travail) depuis 5.12.131.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["a1","place",{base:"J'ai retrouvé ma place dans mon groupe d'entraînement et en compétition.",collectif:"J'ai retrouvé ma place dans l'équipe."},0],
      ["a2","place",{base:"Je me sens en retard sur les autres depuis mon retour.",collectif:"Je vis mal que quelqu'un ait pris ma place pendant mon absence."},1],
      ["a3","place",{base:"Je sais ce que j'ai à faire pour retrouver mon niveau et mon classement.",collectif:"Je sais ce que j'ai à montrer pour regagner du temps de jeu."},0],
      ["a4","place","Les choses sont claires entre {{coach}} et moi depuis mon retour.",0],
      ["a5","conf","Je fais confiance à mon corps dans les gestes les plus exigeants.",0],
      ["a6","conf","J'ose m'engager pleinement, à l'entraînement comme en compétition.",0],
      ["a7","conf","Une petite douleur ou un aléa ne me fait pas douter de tout.",0],
      ["a8","conf","Je me sens capable de retrouver mon meilleur niveau.",0],
      ["a9","peur","Je retiens certains gestes de peur de me blesser à nouveau.",1],
      ["a10","peur","Des images de ma blessure me reviennent pendant que je pratique.",1],
      ["a11","peur","Je protège la zone blessée sans m'en rendre compte.",1],
      ["a12","peur","Je pense à ma blessure de moins en moins souvent.",0],
      ["a13","mat","Je me connais mieux qu'avant ma blessure.",0],
      ["a14","mat","J'ai appris à mieux écouter mon corps.",0],
      ["a15","mat","J'ai découvert en moi des ressources que je ne soupçonnais pas.",0],
      ["a16","mat","Je sais ce que je ferais si une difficulté de ce genre revenait.",0],
      ["a17","amb","J'ai des objectifs qui vont plus loin que mon niveau d'avant.",0],
      ["a18","amb","J'ai envie de revenir plus fort(e), pas seulement comme avant.",0],
      ["a19","amb","Je garde des habitudes prises pendant l'arrêt qui me font progresser.",0],
      ["a20","amb","La peur de perdre à nouveau ce que j'ai retrouvé me freine.",1]
    ];
    /* 5.12.131 (demande de Darius) : variante cabinet « Après mon arrêt : ma place et mon retour » (retour au travail après un arrêt), formulation de l'appli À RELIRE. La dimension amb devient « Tenir mes limites ». */
    var CAB={a1:"J'ai retrouvé ma place dans mon équipe de travail.",a2:"Je vis mal ce qui a changé pendant mon absence (dossiers repris, remplaçant, réorganisation).",a3:"Je sais ce qu'on attend de moi maintenant.",a4:"Les choses sont claires entre mon responsable et moi depuis mon retour.",
      a5:"Je fais confiance à mes capacités pour tenir mon poste.",a6:"J'ose prendre ma place en réunion et dans les échanges.",a7:"Une journée difficile ne me fait pas douter de tout.",a8:"Je me sens capable de retrouver mon efficacité.",
      a9:"Je me retiens de faire certaines choses de peur de retomber.",a10:"Des souvenirs de ce qui a provoqué mon arrêt me reviennent au travail.",a11:"Je redoute les questions ou le regard de mes collègues.",a12:"Je pense à mon arrêt de moins en moins souvent.",
      a13:"Je me connais mieux qu'avant mon arrêt.",a14:"J'ai appris à reconnaître mes signaux de fatigue ou de tension.",a16:"Je sais ce que je ferais si les difficultés revenaient.",
      a17:"Je dis non quand ma charge devient trop lourde.",a18:"Je résiste à l'envie de tout rattraper pour prouver que je vais bien.",a19:"Je garde des habitudes prises pendant l'arrêt qui me font du bien.",a20:"Je fais plus d'heures qu'avant mon arrêt."};
    function isCab(){try{return typeof sport==='function'&&tmIsCab(sport())}catch(e){return false}}
    var items=Q.map(function(r,i){var pr=r[2];if(CAB[r[0]])pr=(typeof pr==='object')?Object.assign({},pr,{cabinet:CAB[r[0]]}):{base:pr,cabinet:CAB[r[0]]};var it={id:r[0],code:'A'+(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:pr,hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["place",{base:"Retrouver ma place",cabinet:"Retrouver ma place au travail"},"Place"],["conf",{base:"Confiance en jeu",cabinet:"Confiance dans mes capacités"},"Confiance"],["peur",{base:"Peur qui reste",cabinet:"Peur de retomber"},"Peur"],["mat",{base:"Ce que la blessure m'a appris",cabinet:"Ce que l'arrêt m'a appris"},"Maturité"],["amb",{base:"Rebondir plus haut",cabinet:"Tenir mes limites"},{base:"Rebond",cabinet:"Limites"}]];
    function raw(its,id){for(var i=0;i<its.length;i++)if(its[i].id===id)return its[i].raw;return null}
    TM.register({
      id:"apresblessure",
      not:['coach'],
      title:{base:"Après ma blessure : ma place et mon rebond",cabinet:"Après mon arrêt : ma place et mon retour"},
      subtitle:{base:"Place, confiance, peur qui reste, ce que j'ai appris, rebondir",cabinet:"Place au travail, confiance, peur de retomber, ce que j'ai appris, limites"},
      description:{base:"20 affirmations pour faire le point après ton retour : retrouver ta place, ta confiance en jeu, la peur qui reste, ce que la blessure t'a appris et ton envie de rebondir plus haut. À refaire à 1, 3 et 6 mois.",cabinet:"20 affirmations pour faire le point après ton retour au travail : ta place dans l'équipe et auprès de ton responsable, ta confiance, la peur de retomber, ce que l'arrêt t'a appris et les limites que tu tiens. À refaire à 1, 3 et 6 mois."},
      duration:"5 min",
      instructions:{base:"Pense à tes dernières semaines depuis ton retour. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Il n'y a pas de bonne réponse. Toute douleur nouvelle se voit avec ton kiné ou ton médecin.",cabinet:"Pense à tes dernières semaines depuis ton retour au travail. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Il n'y a pas de bonne réponse. Ces questions ne remplacent pas l'avis de ton médecin ou du médecin du travail."},
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; les affirmations formulées négativement sont déjà inversées. Repères de l'appli, pas d'un outil validé.",
      aiContext:"Affirmations sur la période qui suit le retour d'une blessure (au cabinet : le retour au travail après un arrêt, et la cinquième dimension mesure les limites tenues : dire non, ne pas tout rattraper, heures), notées de 1 à 5, en 5 dimensions : retrouver sa place (groupe, temps de jeu ou classement, relation avec l'entraîneur), confiance en jeu, peur qui reste (gestes retenus, images, protection), ce que la blessure a appris (connaissance de soi, écoute du corps, ressources), rebondir plus haut (objectifs au-delà du niveau d'avant, habitudes gardées). 10 = point d'appui (affirmations négatives inversées). Seuils de l'application, pas d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var m={};(sections||[]).forEach(function(s){m[s.id]=s.mean});var out=[];
        if(isCab()){
          if(m.place!=null&&m.conf!=null&&m.place<5&&m.conf>=6.5)out.push({tone:'info',text:"Confiance dans ses capacités présente mais place pas encore retrouvée : le frein semble venir de la situation (ce qui a changé, échanges avec le responsable, regard des collègues). À explorer en séance."});
          if(m.peur!=null&&m.peur<5)out.push({tone:'warn',text:"La peur de retomber reste présente : repérer les signaux d'alerte, préparer les réponses aux questions des collègues, relire le plan en cas de rechute."});
          if(m.amb!=null&&m.amb<5)out.push({tone:'warn',text:"Limites peu tenues depuis le retour (heures, envie de tout rattraper) : premier signe de rechute après un épuisement ; à reprendre en séance et, si besoin, avec le médecin du travail."});
          return out;
        }
        if(m.place!=null&&m.conf!=null&&m.place<5&&m.conf>=6.5)out.push({tone:'info',text:"Confiance en jeu présente mais place pas encore retrouvée : le frein semble plus du côté de la situation (concurrence, statut, échanges avec l'entraîneur) que du corps. À explorer en séance."});
        if(m.peur!=null&&m.peur<5)out.push({tone:'warn',text:"La peur reste présente après le retour : reprendre les derniers paliers d'exposition, au rythme validé par le kiné."});
        if(m.mat!=null&&m.amb!=null&&m.mat>=6.5&&m.amb<5)out.push({tone:'info',text:"L'athlète a appris de sa blessure mais vise surtout à retrouver ce qu'il avait : piste pour construire des objectifs qui vont plus loin."});
        return out;
      },
      alerts:function(its){
        var out=[],r=raw(its,'a10');
        if(typeof r==='number'&&r>=4)out.push({text:(isCab()?"Souvenirs fréquents de ce qui a provoqué l'arrêt (question A10, réponse "+r+"/5) : souvenir à explorer au cabinet, stabilisation d'abord.":"Images de la blessure fréquentes pendant la pratique (question A10, réponse "+r+"/5) : souvenir de l'accident à explorer au cabinet, stabilisation d'abord.")});
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense à tes dernières semaines depuis ton retour. De 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
