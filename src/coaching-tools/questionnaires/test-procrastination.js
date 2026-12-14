  /* =====================================================================
     TEST : PROCRASTINATION (20 affirmations, 5 dimensions, 1 à 5). Demandé par Darius le 06/12/2026 (dossier « boîte à outils de l'étudiant »).
     Questionnaire de formulation propre à l'appli (pas un questionnaire validé), niveau « À tester », à relire. Texte unique pour tous (études, travail, sport).
     Complète « Organisation du temps et de la charge » (une seule affirmation sur le report) : ici on regarde pourquoi et comment la personne repousse.
     ===================================================================== */
  (function(){
    var Q=[
      ["k1","rep","Je remets à plus tard ce que j'ai à faire, même quand j'en ai le temps.",1],
      ["k2","rep","Je commence mes révisions, mon travail ou mes préparations au dernier moment.",1],
      ["k3","rep","Je termine ce que j'ai prévu dans le temps que je m'étais fixé.",0],
      ["k4","rep","Je me mets au travail dès que j'ai décidé de le faire.",0],
      ["k5","emo","J'évite les tâches qui me semblent floues ou trop grosses.",1],
      ["k6","emo","Quand une tâche m'inquiète, je fais autre chose à la place.",1],
      ["k7","emo","J'attends d'avoir envie ou d'être « dans le bon état » pour commencer.",1],
      ["k8","emo","J'arrive à commencer une tâche même quand elle ne me plaît pas.",0],
      ["k9","dis","Mon téléphone ou les réseaux sociaux m'interrompent quand je travaille.",1],
      ["k10","dis","Je passe d'une tâche à l'autre sans en finir aucune.",1],
      ["k11","dis","Je trouve des choses « urgentes » à faire au lieu de ce qui compte.",1],
      ["k12","dis","Je reste concentré sur une seule tâche pendant un temps que je me suis fixé.",0],
      ["k13","dec","Je découpe les gros travaux (mémoire, dossier, révisions, projet) en petites étapes.",0],
      ["k14","dec","Je sais quelle est la première étape concrète de ce que j'ai à faire.",0],
      ["k15","dec","Je sous-estime le temps que va prendre un travail.",1],
      ["k16","dec","Je place les tâches les plus difficiles aux moments où j'ai le plus d'énergie.",0],
      ["k17","csq","Je me sens coupable quand je repousse ce que j'ai à faire.",1],
      ["k18","csq","Je travaille dans l'urgence et le stress à l'approche des échéances.",1],
      ["k19","csq","Repousser me fait perdre des points, des occasions ou de la qualité.",1],
      ["k20","csq","Je profite de mon temps libre sans penser à ce que je n'ai pas fait.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["rep","Passer à l'action","Action"],["emo","Tâches pénibles ou inquiétantes","Évitement"],["dis","Distractions","Distractions"],["dec","Découper et planifier","Découpage"],["csq","Vécu du report","Vécu"]];
    TM.register({
      id:"procrastination",
      title:"Procrastination",
      subtitle:"Passer à l'action, éviter, se disperser, découper, vivre le report",
      description:"20 affirmations sur la façon de repousser ce qu'on a à faire : passer à l'action, tâches pénibles ou inquiétantes, distractions, découpage et planification, vécu du report.",
      duration:"5 min",
      instructions:"Pense à tes dernières semaines (études, travail ou préparation). Indique à quelle fréquence chaque affirmation est vraie pour toi : 1 = presque jamais, 5 = presque toujours.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur la procrastination notées de 1 (presque jamais) à 5 (presque toujours), en 5 dimensions : passer à l'action, tâches pénibles ou inquiétantes (évitement émotionnel), distractions, découper et planifier, vécu du report. 10 = bien (affirmations négatives inversées). La procrastination se lit comme une réponse à une tâche perçue floue, trop grosse ou inquiétante, pas comme un défaut de caractère : distinguer l'évitement émotionnel (piste anxiété, perfectionnisme, peur de l'échec) d'un manque de méthode (découpage, premier geste, environnement). Hypothèses, pas de diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};(sections||[]).forEach(function(s){g[s.id]=s.mean});var out=[];
        if(g.emo!=null&&g.emo<5)out.push({tone:'warn',text:"Évitement des tâches pénibles ou inquiétantes marqué : le report protège d'une émotion (peur de mal faire, de l'échec, du jugement). Travailler l'inquiétude et le rapport à l'erreur avant la méthode ; tests Perfectionnisme et Anxiété avant l'échéance à proposer."});
        if(g.dec!=null&&g.dec<5)out.push({tone:'info',text:"Découpage faible : les tâches restent trop grosses ou floues. Découper en étapes de 15 à 30 minutes commençant par un verbe d'action, et trouver un premier geste de moins de deux minutes (carnet « Démarrer une tâche »)."});
        if(g.dis!=null&&g.dis<5)out.push({tone:'info',text:"Distractions fortes : fixer un lieu, une durée (bloc de 25 à 90 minutes), une règle pour le téléphone et un objectif unique écrit avant de commencer ; carnet « Blocs de travail »."});
        if(g.rep!=null&&g.rep<5&&(g.emo==null||g.emo>=6)&&(g.dec==null||g.dec>=6))out.push({tone:'info',text:"Report fréquent sans évitement émotionnel ni manque de découpage : explorer le sens de la tâche et la motivation (test Moteurs de motivation), l'énergie et le sommeil."});
        if(g.csq!=null&&g.csq<5)out.push({tone:'info',text:"Report vécu dans la culpabilité ou l'urgence : la culpabilité entretient souvent l'évitement. Protéger de vrais temps libres sans culpabilité et un rituel de fin de journée."});
        if(g.rep!=null&&g.rep>=7&&g.emo!=null&&g.emo>=7)out.push({tone:'info',text:"Passage à l'action et rapport aux tâches pénibles plutôt solides : pas de signe de procrastination marquée."});
        return out;
      },
      sections:[{id:'p1',title:'Affirmations',intro:"Pense à tes dernières semaines (études, travail ou préparation). Indique à quelle fréquence chaque affirmation est vraie pour toi : 1 = presque jamais, 5 = presque toujours.",items:items}]
    });
  })();
