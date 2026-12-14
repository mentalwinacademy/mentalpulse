  /* =====================================================================
     TEST : HABILETÉS MENTALES DE BASE (grille de Darius, jeunes athlètes, écrite à l'origine pour le basket)
     22 affirmations en 4 blocs, notées de 1 à 10, sans texte libre. Adapté aux 12 sports par jetons {{...}} (vocab.js, validé par Darius).
     ===================================================================== */
  (function(){
    var n=0;
    function blk(id,title,rows,intro){
      return {id:id,title:title,intro:intro,items:rows.map(function(x){n++;var t=Array.isArray(x)?x[0]:x,c=Array.isArray(x)?x[1]:null;function sh(u){return u.length>34?u.slice(0,32)+'…':u}
        return {id:'h'+n,code:String(n),label:c?{base:t,cabinet:c, coach: c}:t,short:c?{base:sh(t),cabinet:sh(c), coach: sh(c)}:sh(t),hasText:false,prompt:c?{base:t,cabinet:c, coach: c}:t,scaleTitle:'Ta note',low:'pas du tout',high:'totalement'}})};
    }
    TM.register({
      id:'habiletesbase',
      title:'Habiletés mentales de base',
      subtitle:'Objectifs, relâchement, imagerie, concentration',
      description:'22 affirmations en 4 blocs, notées de 1 à 10 : objectifs, relâchement et activation, imagerie, concentration.',
      duration:'10 min',
      instructions:'Donne-toi une note de 1 (pas du tout) à 10 (totalement) ; 5 = moyen. Réponds spontanément.',
      scale:{min:1,max:10,raw:true},
      thresholds:{strong:7,weak:4},
      scoreNote:'',
      aiContext:"Grille d'habiletés mentales de base pour jeunes athlètes (écrite à l'origine pour le basket) : 22 affirmations notées de 1 à 10, sans texte libre, en 4 blocs : gestion des objectifs, relâchement et activation, imagerie mentale des trajectoires, concentration. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      sections:[
        blk('obj','Savoir gérer ses objectifs',[
          ["Je me donne un objectif atteignable à chaque entraînement que je cherche à atteindre d'ici la fin du cours","Je me donne un objectif atteignable à chaque séance de travail ou de pratique, à atteindre avant la fin"],
          "Je sais faire la différence entre un objectif de progrès et de résultat",
          ["Je connais mes objectifs de progrès pour cette saison","Je connais mes objectifs de progrès pour cette période"],
          ["Je mesure l'atteinte ou non de mes objectifs en fin de saison (avec mon coach ou mes parents)","Je mesure l'atteinte ou non de mes objectifs en fin de période (avec mon accompagnant ou mes proches)"],
          ["Je connais mon niveau et ma moyenne de score","Je connais mon niveau actuel et mes derniers résultats"],
          ["Les objectifs me permettent de me connaître : je sais me situer par rapport aux meilleurs de ma catégorie","Les objectifs me permettent de me connaître : je sais me situer par rapport à ce que je veux atteindre"],
          ["Je fais des tests réguliers à l'entraînement pour me préparer à la compétition","Je fais des points réguliers pour me préparer à mes échéances"]]),
        blk('rel','Savoir se relâcher ou s\'activer',[
          "Je sais respirer pour me relâcher ou m'activer",
          "Je sais varier la vitesse de ma marche pour me relâcher ou m'activer",
          ["Je fais des exercices de respiration régulièrement, même en dehors des entraînements de basket","Je fais des exercices de respiration régulièrement, même en dehors de ma pratique"],
          "J'ai le contrôle de mes routines même en étant stressé",
          "Je sais faire une séance de relaxation simple, ou j'utilise une application pour m'entraîner à me relaxer"]),
        blk('img','{{b_bloc}}',[
          "{{b_z}}",
          "{{b_av}}",
          "{{b_tr}}",
          "{{b_tr4}}"]),
        blk('conc','Savoir se concentrer, être plus fort que les distractions',[
          "{{b_rt}}",
          "Je sais rester attentif pendant toute ma routine malgré les distractions",
          "{{b_tm}}",
          "Je sais maintenir mon attention sur ma respiration pendant une minute sans penser à autre chose",
          "{{b_io}}",
          "Je sais revenir dans le présent"],
          "Distractions possibles : le regard des autres, mes pensées (négatives ou positives), les attentes et le résultat, les erreurs, les bruits extérieurs, les émotions et le stress.")
      ]
    });
  })();
