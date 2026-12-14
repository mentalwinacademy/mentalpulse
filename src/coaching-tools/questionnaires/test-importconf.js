  /* =====================================================================
     TEST : IMPORTANCE ET CONFIANCE (règle d'entretien motivationnel). Un changement visé, deux règles de 0 à 10 (importance, confiance) avec
     les deux questions qui font parler du changement (« pourquoi pas plus bas ? », « qu'est-ce qui la ferait monter d'un point ? »),
     et la disponibilité à agir. Fiche d'entretien courte, à refaire dans le temps. Trame écrite par l'appli à partir de la méthode de Miller et Rollnick,
     niveau « À tester ». Les lectures sont des hypothèses pour l'entretien.
     ===================================================================== */
  (function(){
    TM.register({
      id:'importconf',
      title:{base:"Importance et confiance",cabinet:"Importance et confiance",coach:"Importance et confiance"},
      subtitle:"Un changement visé : à quel point c'est important, à quel point je m'en sens capable",
      description:"Un changement que tu envisages, deux règles de 0 à 10 (importance et confiance) et les questions qui aident à avancer. Court, à refaire dans le temps.",
      duration:'10 min',
      instructions:"Choisis un changement précis que tu envisages (un comportement, une habitude, une décision). Réponds avec tes mots et note-toi de 0 à 10.",
      scale:{min:0,max:10,raw:true},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"Deux règles : importance et confiance. Ce sont des repères pour l'entretien, pas une évaluation.",
      aiContext:"Fiche d'entretien motivationnel : changement visé, importance (0 à 10) et confiance (0 à 10) avec les raisons de ne pas être plus bas et de monter d'un point, disponibilité à agir. Distinguer un manque d'importance (explorer valeurs et divergence avec le comportement actuel), un manque de confiance (petits pas, ressources, réussites passées) et une ambivalence. Hypothèses à explorer en entretien, jamais d'injonction.",
      readings:function(items){
        var by={};items.forEach(function(i){by[i.id]=i.raw});
        var im=by.m2,co=by.m4,out=[];
        if(im==null||co==null)return out;
        if(im>=7&&co<=4)out.push({tone:'info',text:"Importance forte, confiance faible : la motivation est là, il manque la sensation d'y arriver. Piste : un premier pas très petit, les réussites passées, les ressources déjà disponibles."});
        else if(im<=4&&co>=7)out.push({tone:'info',text:"Confiance forte, importance faible : la personne se sent capable mais n'en voit pas l'intérêt. Piste : explorer ce qui compte pour elle et l'écart avec le comportement actuel."});
        else if(im<=4&&co<=4)out.push({tone:'info',text:"Importance et confiance faibles : ne pas pousser à l'action. Piste : explorer l'ambivalence, ce qui se passerait sans changement, ce qui pourrait compter plus tard."});
        else if(im>=7&&co>=7)out.push({tone:'info',text:"Importance et confiance fortes : passer à un plan précis (quand, où, comment, premier pas)."});
        return out;
      },
      sections:[
        {id:'chg',title:"Le changement",items:[
          {id:'m1',code:'M1',label:"Changement envisagé",short:'Changement',unscored:true,noScale:true,prompt:"Quel changement précis envisages-tu ?",hint:"Un comportement, une habitude, une décision. En une phrase, sans nom propre."}]},
        {id:'imp',title:"Importance",items:[
          {id:'m2',code:'M2',label:'Importance',short:'Importance',prompt:"À quel point ce changement est-il important pour toi ?",hint:"Pourquoi ce chiffre et pas plus bas ? Qu'est-ce qui te fait dire qu'il compte ?",scaleTitle:'Importance du changement',low:'pas important',high:'très important',
            levers:{weak:"explorer ce qui compte vraiment pour la personne et l'écart avec ce qu'elle fait aujourd'hui."},followUp:"Qu'est-ce qui te fait donner ce chiffre plutôt qu'un chiffre plus bas ?"}]},
        {id:'conf',title:"Confiance",items:[
          {id:'m4',code:'M3',label:'Confiance',short:'Confiance',prompt:"À quel point te sens-tu capable de réaliser ce changement ?",hint:"Qu'est-ce qui te ferait monter d'un point ? Qu'as-tu déjà réussi qui y ressemble ?",scaleTitle:'Confiance en ma capacité',low:'pas capable',high:'tout à fait capable',
            levers:{weak:"chercher un premier pas très petit et ce qui a déjà fonctionné ailleurs."},followUp:"Qu'est-ce qui te ferait monter d'un point ?"}]},
        {id:'dis',title:"Disponibilité",items:[
          {id:'m5',code:'M4',label:"Prêt à agir",short:"Prêt à agir",prompt:"À quel point es-tu prêt à faire un premier pas dans les prochains jours ?",hint:"Quel serait ce premier pas ? Quand ?",scaleTitle:'Disponibilité à agir',low:'pas prêt',high:'prêt maintenant',
            levers:{weak:"ne pas pousser : reformuler l'ambivalence et laisser le choix."},followUp:"Quel serait le plus petit pas possible, et quand ?"}]}
      ]
    });
  })();
