  /* =====================================================================
     TEST : APRÈS LE SPORT (20 affirmations, 4 dimensions, 1 à 5, + 2 questions écrites facultatives). Questionnaire de formulation propre à l'appli
     (pas un questionnaire validé), écrit à la demande de Darius (02/11/2026) pour la problématique « transition » (changement de club, de catégorie,
     fin de carrière) : aucun test ne couvrait le projet après le sport, le double projet et le soutien social. Doublon partiel avec `identite`
     (« Place du sport dans mon identité ») sur la dimension identité hors du sport : gardé distinct, car ici l'identité n'est qu'une des quatre
     dimensions d'une transition vécue. Appuis de la recherche (revue Sports 2025, niveau « Plausible ») : une identité exclusivement sportive est un
     facteur de risque, la diversification de l'identité, le double projet, le soutien social et la préparation avant la fin sont protecteurs.
     Formulations génériques valables pour une fin de carrière, un changement de club ou de catégorie : À RELIRE ET ADAPTER PAR SPORT par Darius.
     Convention : 10 = bien. Pas de score global, aucun diagnostic ; difficulté persistante = orienter vers un professionnel de santé.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["ap1","ide","Je sais qui je suis en dehors de mon sport.",0],
      ["ap2","ide","Je me définis surtout par mon sport.",1],
      ["ap3","ide","J'ai des centres d'intérêt qui ne dépendent pas de mon sport.",0],
      ["ap4","ide","Si mon parcours sportif changeait, j'aurais du mal à me reconnaître.",1],
      ["ap5","ide","Je me sens de la valeur même quand le sport ne va pas bien.",0],
      ["ap6","pro","J'ai une idée de ce que je veux faire après ce changement.",0],
      ["ap7","pro","Je prépare déjà la suite (études, formation, travail, nouveau club).",0],
      ["ap8","pro","Je ne sais pas du tout vers quoi aller.",1],
      ["ap9","pro","Je connais les qualités et les compétences que le sport m'a données et que je peux réutiliser ailleurs.",0],
      ["ap10","pro","Je peux me fixer des objectifs concrets pour les prochains mois.",0],
      ["ap11","sou","Quelqu'un m'écoute quand je parle de ce changement.",0],
      ["ap12","sou","Mon entourage me soutient dans ce changement.",0],
      ["ap13","sou","Je garde le contact avec des personnes qui ne font pas partie du milieu sportif.",0],
      ["ap14","sou","Je n'ose pas dire ce que je ressens à ce sujet.",1],
      ["ap15","sou","Je sais à qui demander de l'aide pour mes études, mon travail ou mon projet.",0],
      ["ap16","viv","Je vis ce changement comme une étape plutôt que comme une perte.",0],
      ["ap17","viv","Je pense souvent à ce que je perds avec ce changement.",1],
      ["ap18","viv","Je me sens assez prêt à traverser ce changement.",0],
      ["ap19","viv","Ce changement me fait peur.",1],
      ["ap20","viv","Je garde du plaisir dans ce que je fais, même pendant cette période.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    function T(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint,textPlaceholder:'Ta réponse…'}}
    var D=[["ide","Identité en dehors du sport","Identité"],["pro","Projet et préparation de la suite","Projet"],["sou","Soutien et appui des autres","Soutien"],["viv","Vécu du changement","Vécu"]];
    TM.register({
      id:"apresport",
      title:"Après le sport",
      subtitle:"Identité, projet, soutien et vécu d'un changement dans ton parcours sportif",
      description:"20 affirmations sur un tournant de ton parcours (changement de club, de catégorie ou fin de carrière) : qui tu es en dehors du sport, ta préparation de la suite, le soutien autour de toi et la façon dont tu vis ce changement. Deux questions écrites facultatives.",
      duration:"6 min",
      instructions:"Pense à un changement qui arrive ou que tu viens de vivre dans ton parcours sportif : changement de club ou de catégorie, arrêt de la compétition, fin de carrière. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      not:['cabinet'],
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées. Repères de l'application, pas d'un outil validé.",
      aiContext:"Affirmations sur un tournant du parcours sportif (changement de club ou de catégorie, fin de carrière), notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 4 dimensions : identité en dehors du sport, projet et préparation de la suite, soutien et appui des autres, vécu du changement. 10 = bien (affirmations négatives inversées). Deux questions écrites facultatives : ce que la personne veut garder de son sport, ce qu'elle aimerait découvrir ensuite. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic ; une difficulté persistante relève d'un professionnel de santé.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.ide!=null&&g.ide<5&&g.pro!=null&&g.pro<5)out.push({tone:'warn',text:"Identité très tournée vers le sport et peu de projet pour la suite : commencer par ce que le sport lui a apporté (qualités, valeurs) et par un premier pas concret hors du sport, avant de parler de plan complet."});
        if(g.sou!=null&&g.sou<4)out.push({tone:'warn',text:"Peu d'appui perçu autour du changement : repérer qui est déjà là et à qui la personne peut parler, avant de travailler le projet."});
        if(g.pro!=null&&g.pro>=7&&g.viv!=null&&g.viv<5)out.push({tone:'info',text:"Projet clair mais vécu du changement difficile : la préparation ne suffit pas, laisser de la place à ce que la personne perd et ressent."});
        return out;
      },
      alerts:function(its){
        var k=its.filter(function(i){return ['ap16','ap17','ap18','ap19','ap20'].indexOf(i.id)>=0&&i.norm!==null});
        if(k.length<4)return [];
        var m=k.reduce(function(a,i){return a+i.norm},0)/k.length;
        return m<3?[{text:"Vécu du changement très difficile (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10). Écouter, ne pas minimiser ; si la tristesse, la perte de goût ou l'isolement durent, orienter vers un médecin ou un professionnel de santé ; en cas d'idées de se faire du mal, 3114 ; mineur en danger, 119. Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."}]:[];
      },
      sections:[
        {id:'p1',title:'Questions',intro:"Pense à ce changement dans ton parcours. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items},
        {id:'p2',title:"Ce que je garde, ce que je découvre",noNum:true,noCR:true,intro:"Facultatif. Écris avec tes mots, une phrase suffit.",items:[
          T('ap21','21',"Ce que je veux garder de mon sport","Qu'est-ce que le sport t'a donné et que tu veux garder, quoi que tu fasses ensuite (une qualité, une valeur, un souvenir) ?","Ce n'est pas la performance : c'est ce qui reste de toi."),
          T('ap22','22',"Ce que j'aimerais découvrir ensuite","Qu'aimerais-tu essayer, apprendre ou découvrir, même en petit ?","Une envie suffit, pas besoin d'un plan.")
        ]}
      ]
    });
  })();
