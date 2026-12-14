  /* =====================================================================
     TESTS : « POURQUOI L'ÉCOLE EST DIFFICILE » (5.12.147, demandé par Darius avec le protocole « Refus scolaire anxieux »).
     Trois versions : enfant ou adolescent (`ecolediff`), parent (`ecolediffparent`, respondent parent), étudiant majeur (`etudesdiff`).
     Formulation propre à l'appli, construite sur les quatre fonctions du refus scolaire du modèle de Kearney et Silverman
     (éviter ce qui angoisse, fuir le regard et l'évaluation, rester près des proches, ce que l'on gagne en dehors) ; aucun item repris
     de l'échelle SRAS-R. Niveau « À tester » : une hypothèse sur la raison qui pèse le plus, jamais un diagnostic.
     16 affirmations notées de 1 (jamais) à 5 (presque toujours), 4 dimensions, pas de score global ; deux questions de vigilance
     non notées (harcèlement, humeur) avec alertes réservées au praticien.
     ===================================================================== */
  (function(){
    var DIMS=[
      {id:'peur',title:"Ce qui angoisse à l'école",short:'Angoisse'},
      {id:'regard',title:"Le regard des autres et l'évaluation",short:'Regard'},
      {id:'proches',title:'Rester près de ses proches',short:'Proches'},
      {id:'dehors',title:"Ce que l'on gagne en dehors",short:'Dehors'}
    ];
    var PISTE={
      peur:"exposition graduée au trajet, à l'établissement et aux moments qui angoissent, avec des outils de régulation (respiration, ancrage).",
      regard:"travail sur le regard des autres et l'évaluation : expériences comportementales, préparation des prises de parole et des contrôles (briques « Anxiété sociale » et « Examen »).",
      proches:"séparation progressive et travail avec les parents : accompagnement à l'école par une autre personne, durée de séparation qui augmente, inquiétudes pour la famille à explorer.",
      dehors:"cadre à la maison pendant les heures de cours (journée qui ressemble à une journée d'école, sans écrans), lien entre la famille et l'établissement, et ce qui manque à l'école à rechercher."
    };
    var F=function(n){return String(Math.round(n*10)/10).replace('.',',')};
    function mk(id,Q,V){
      var items=Q.map(function(r,i){return {id:r[0],dim:r[1],code:String(i+1),label:'Affirmation '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:'À quelle fréquence',low:'jamais',high:'presque toujours',labelled:true}});
      var vig=V.map(function(r,i){return {id:r[0],code:'V'+(i+1),label:r[1],short:'V'+(i+1),unscored:true,noAI:false,prompt:r[2],hasText:false,scaleTitle:'À quelle fréquence',low:'jamais',high:'presque toujours',labelled:true}});
      return {items:items,vig:vig};
    }
    function means(its){var o={};DIMS.forEach(function(d){var L=its.filter(function(i){return i.dim===d.id&&typeof i.raw==='number'});o[d.id]=L.length?L.reduce(function(m,i){return m+i.raw},0)/L.length:null});return o}
    function readings(its,qui){
      var m=means(its),L=DIMS.filter(function(d){return m[d.id]!=null}).sort(function(a,b){return m[b.id]-m[a.id]});
      if(L.length<4)return [];
      var top=L[0],sec=L[1],out=[];
      out.push({tone:m[top.id]>=3?'warn':'info',text:"Raison qui pèse le plus "+qui+" : « "+top.title+" » ("+F(m[top.id])+"/5). Hypothèse de travail, à vérifier en entretien. Piste : "+PISTE[top.id]});
      if(m[sec.id]>=3&&m[top.id]-m[sec.id]<0.6)out.push({tone:'info',text:"Deuxième raison proche : « "+sec.title+" » ("+F(m[sec.id])+"/5). Le refus a souvent plusieurs raisons à la fois : les deux pistes se combinent. "+PISTE[sec.id]});
      if(m[top.id]<2.5)out.push({tone:'info',text:"Aucune raison ne ressort nettement (toutes sous 2,5/5) : explorer en entretien ce qui n'est pas dit ici (harcèlement, difficultés d'apprentissage, humeur, événement récent)."});
      out.push({tone:'info',text:"Moyennes de 1 à 5 : "+DIMS.map(function(d){return d.short+' '+(m[d.id]==null?'–':F(m[d.id]))}).join(' · ')+". Questionnaire propre à l'appli, niveau « À tester »."});
      return out;
    }
    function alerts(its,hv,hh){
      var out=[];its.forEach(function(i){if(typeof i.raw!=='number')return;
        if(i.id.slice(-2)==='v1'&&i.raw>=3)out.push({text:hv+" (réponse "+i.raw+"/5) : à explorer avant toute exposition. On ne remet pas une personne en danger dans l'établissement : lien avec l'établissement, 3018 (numéro national contre le harcèlement, gratuit, 7 jours sur 7 de 9 h à 23 h)."});
        if(i.id.slice(-2)==='v2'&&i.raw>=4)out.push({text:hh+" (réponse "+i.raw+"/5) : humeur à explorer (dépression possible), orientation médicale si elle se confirme ; en cas d'idées noires : 3114 (24 h sur 24)."});
      });return out;
    }
    var COMMON={not:['coach'],noGlobal:true,noBlocks:true,scale:{min:1,max:5},thresholds:{strong:7,weak:4},dimensions:DIMS,duration:'5 min'};
    var SN="Plus la moyenne d'une dimension est haute, plus cette raison pèse dans la difficulté. Pas de score global. Questionnaire propre à l'appli, niveau « À tester » : une hypothèse, jamais un diagnostic.";
    var AIC="Questionnaire propre à l'appli sur les raisons d'une difficulté à aller en cours (refus scolaire anxieux), construit sur les quatre fonctions du refus du modèle fonctionnel de Kearney et Silverman : éviter ce qui angoisse, fuir le regard et l'évaluation, rester près de ses proches, ce que l'on gagne en dehors. 16 affirmations de fréquence de 1 à 5, 4 dimensions, pas de score global ; deux questions de vigilance (harcèlement, humeur). Lire comme des hypothèses sur la raison qui pèse le plus, jamais un diagnostic.";

    /* --- Enfant ou adolescent --- */
    var E=mk('ecolediff',[
      ['e1','peur',"Le matin, avant d'aller à l'école, j'ai mal au ventre, à la tête ou je me sens mal."],
      ['e2','peur',"Je me sens angoissé(e) quand je pense à l'école, même le week-end."],
      ['e3','peur',"Certains moments de la journée me font peur (un cours, la cantine, la cour, le trajet)."],
      ['e4','peur',"Quand je reste à la maison, je me sens soulagé(e)."],
      ['e5','regard',"J'ai peur de parler devant la classe ou d'être interrogé(e)."],
      ['e6','regard',"J'ai peur de ce que les autres élèves pensent de moi."],
      ['e7','regard',"Les contrôles et les notes me stressent au point de vouloir éviter l'école."],
      ['e8','regard',"J'ai du mal à trouver ma place avec les autres élèves."],
      ['e9','proches',"J'ai envie de rester près de mes parents (ou de l'un d'eux)."],
      ['e10','proches',"Je m'inquiète de ce qui pourrait arriver à quelqu'un de ma famille pendant que je suis à l'école."],
      ['e11','proches',"Je me sens mieux quand un de mes parents est avec moi ou m'accompagne."],
      ['e12','proches',"Quand je ne vais pas à l'école, je passe plus de temps avec mes parents."],
      ['e13','dehors',"Quand je reste à la maison, je peux faire des choses que j'aime (écrans, jeux, dormir)."],
      ['e14','dehors',"Je préfère faire autre chose que d'aller à l'école."],
      ['e15','dehors',"Rester à la maison est plus agréable que d'aller à l'école."],
      ['e16','dehors',"Quand je ne vais pas à l'école, je vois des amis ou je sors."]
    ],[
      ['ev1',"Quelqu'un lui fait du mal à l'école","Quelqu'un me fait du mal à l'école (moqueries, menaces, coups, messages)."],
      ['ev2',"Tristesse ou perte d'envie la plupart du temps","Je me sens triste ou sans envie de rien la plupart du temps."]
    ]);
    TM.register(Object.assign({},COMMON,{
      id:'ecolediff',
      title:"Pourquoi l'école est difficile",
      subtitle:"Ce qui rend l'école difficile pour moi en ce moment",
      description:"16 affirmations sur ce qui rend l'école difficile : ce qui angoisse, le regard des autres et les notes, l'envie de rester près de ses proches, ce que l'on gagne en restant à la maison. Version enfant ou adolescent (mineur).",
      instructions:"Il n'y a pas de bonne ou de mauvaise réponse, et personne ne te juge : dis ce que tu vis vraiment. Pour chaque affirmation, indique à quelle fréquence elle te correspond en ce moment, de 1 (jamais) à 5 (presque toujours).",
      scoreNote:SN,aiContext:AIC+" Version remplie par l'enfant ou l'adolescent.",
      readings:function(its){return readings(its,'pour l’élève')},
      alerts:function(its){return alerts(its,"Harcèlement possible signalé par l'élève","Tristesse ou perte d'envie signalée par l'élève")},
      sections:[{id:'p1',title:'Affirmations',intro:"De 1 (jamais) à 5 (presque toujours).",items:E.items},{id:'p2',title:'Deux dernières questions',intro:"Elles comptent autant que les autres : réponds franchement.",items:E.vig}]
    }));

    /* --- Parent --- */
    var P=mk('ecolediffparent',[
      ['f1','peur',"Le matin, avant l'école, mon enfant a mal au ventre, à la tête ou se sent mal."],
      ['f2','peur',"Mon enfant semble angoissé quand on parle de l'école, même le week-end."],
      ['f3','peur',"Certains moments de la journée lui font peur (un cours, la cantine, la cour, le trajet)."],
      ['f4','peur',"Quand mon enfant reste à la maison, il ou elle semble soulagé(e)."],
      ['f5','regard',"Mon enfant a peur de parler devant la classe ou d'être interrogé(e)."],
      ['f6','regard',"Mon enfant s'inquiète de ce que les autres élèves pensent de lui ou d'elle."],
      ['f7','regard',"Les contrôles et les notes le ou la stressent au point de vouloir éviter l'école."],
      ['f8','regard',"Mon enfant a du mal à trouver sa place avec les autres élèves."],
      ['f9','proches',"Mon enfant veut rester près de moi (ou de l'autre parent)."],
      ['f10','proches',"Mon enfant s'inquiète de ce qui pourrait arriver à quelqu'un de la famille pendant qu'il ou elle est à l'école."],
      ['f11','proches',"Mon enfant va mieux quand je l'accompagne ou que je suis avec lui ou elle."],
      ['f12','proches',"Quand mon enfant ne va pas à l'école, nous passons plus de temps ensemble."],
      ['f13','dehors',"À la maison, mon enfant peut faire des choses qu'il ou elle aime (écrans, jeux, dormir)."],
      ['f14','dehors',"Mon enfant préfère faire autre chose que d'aller à l'école."],
      ['f15','dehors',"Rester à la maison semble plus agréable pour lui ou elle que l'école."],
      ['f16','dehors',"Quand mon enfant ne va pas à l'école, il ou elle voit des amis ou sort."]
    ],[
      ['fv1',"Le parent pense que quelqu'un fait du mal à l'enfant à l'école","Je pense que quelqu'un fait du mal à mon enfant à l'école (moqueries, menaces, coups, messages)."],
      ['fv2',"Le parent voit l'enfant triste ou sans envie la plupart du temps","Mon enfant me paraît triste ou sans envie de rien la plupart du temps."]
    ]);
    TM.register(Object.assign({},COMMON,{
      id:'ecolediffparent',
      respondent:'parent',
      vous:true,
      title:"Pourquoi l'école est difficile pour mon enfant",
      subtitle:"Le regard du parent",
      description:"Version parent de « Pourquoi l'école est difficile » : ce que le parent observe sur ce qui rend l'école difficile pour son enfant. À croiser avec la version de l'enfant.",
      instructions:"Il n'y a pas de bonne ou de mauvaise réponse. Pour chaque affirmation, indiquez à quelle fréquence elle correspond à ce que vous observez en ce moment, de 1 (jamais) à 5 (presque toujours).",
      scoreNote:SN,aiContext:AIC+" Version remplie par le parent : perception du parent, à croiser avec la version de l'enfant.",
      readings:function(its){return readings(its,'selon le parent')},
      alerts:function(its){return alerts(its,"Harcèlement possible selon le parent","Tristesse ou perte d'envie observée par le parent")},
      sections:[{id:'p1',title:'Affirmations',intro:"De 1 (jamais) à 5 (presque toujours).",items:P.items},{id:'p2',title:'Deux dernières questions',intro:"Elles comptent autant que les autres.",items:P.vig}]
    }));

    /* --- Étudiant majeur --- */
    var S=mk('etudesdiff',[
      ['g1','peur',"Avant d'aller en cours, j'ai mal au ventre, à la tête ou je me sens mal."],
      ['g2','peur',"Je me sens angoissé(e) quand je pense à mes cours, même les jours sans cours."],
      ['g3','peur',"Certains moments me font peur (un cours, un amphi, les travaux dirigés, le trajet)."],
      ['g4','peur',"Quand je ne vais pas en cours, je me sens soulagé(e)."],
      ['g5','regard',"J'ai peur de prendre la parole, d'être interrogé(e) ou de présenter un travail."],
      ['g6','regard',"J'ai peur de ce que les autres étudiants ou les enseignants pensent de moi."],
      ['g7','regard',"Les examens et les notes me stressent au point de vouloir éviter les cours."],
      ['g8','regard',"J'ai du mal à trouver ma place parmi les autres étudiants."],
      ['g9','proches',"J'ai envie de rester chez moi ou près de mes proches."],
      ['g10','proches',"Je m'inquiète de ce qui pourrait arriver à un proche quand je suis loin."],
      ['g11','proches',"Je me sens mieux quand un proche est avec moi ou m'accompagne."],
      ['g12','proches',"Quand je ne vais pas en cours, je passe plus de temps avec mes proches."],
      ['g13','dehors',"Quand je ne vais pas en cours, je peux faire des choses que j'aime (écrans, jeux, dormir)."],
      ['g14','dehors',"Je préfère faire autre chose que d'aller en cours."],
      ['g15','dehors',"Rester chez moi est plus agréable que d'aller en cours."],
      ['g16','dehors',"Quand je ne vais pas en cours, je vois des amis, je sors ou je travaille ailleurs."]
    ],[
      ['gv1',"Quelqu'un lui fait du mal dans son établissement","Quelqu'un me fait du mal dans mon établissement (moqueries, menaces, coups, messages)."],
      ['gv2',"Tristesse ou perte d'envie la plupart du temps","Je me sens triste ou sans envie de rien la plupart du temps."]
    ]);
    TM.register(Object.assign({},COMMON,{
      id:'etudesdiff',
      title:"Pourquoi mes études sont difficiles",
      subtitle:"Ce qui rend les cours difficiles pour moi en ce moment",
      description:"Version étudiant (majeur) : 16 affirmations sur ce qui rend les cours difficiles : ce qui angoisse, le regard des autres et les examens, l'envie de rester près de ses proches, ce que l'on gagne en restant chez soi.",
      instructions:"Il n'y a pas de bonne ou de mauvaise réponse : dis ce que tu vis vraiment. Pour chaque affirmation, indique à quelle fréquence elle te correspond en ce moment, de 1 (jamais) à 5 (presque toujours).",
      scoreNote:SN,aiContext:AIC+" Version remplie par un étudiant majeur.",
      readings:function(its){return readings(its,'pour l’étudiant')},
      alerts:function(its){return alerts(its,"Harcèlement possible signalé par l'étudiant","Tristesse ou perte d'envie signalée par l'étudiant")},
      sections:[{id:'p1',title:'Affirmations',intro:"De 1 (jamais) à 5 (presque toujours).",items:S.items},{id:'p2',title:'Deux dernières questions',intro:"Elles comptent autant que les autres : réponds franchement.",items:S.vig}]
    }));
  })();
