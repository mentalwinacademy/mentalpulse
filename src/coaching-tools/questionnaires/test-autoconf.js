  /* =====================================================================
     TEST : AUTO-CONFRONTATION VIDÉO (guide d'entretien d'explicitation, sans note). Après avoir regardé un extrait vidéo d'elle-même, la personne décrit un moment précis
     : ce qu'elle faisait, voyait, pensait et ressentait à cet instant, puis ce qu'elle voit maintenant et ce qu'elle retient. Réduit l'écart entre la performance
     perçue et la performance réelle. Fiche écrite par l'appli (aucune correction technique du geste), niveau « À tester ». Pour l'observation filmée, un accord est requis.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'autoconf',
      title:{base:"Auto-confrontation vidéo",cabinet:"Revoir un moment filmé",coach:"Revoir un moment filmé"},
      subtitle:"Comparer ce que j'ai vécu et ce que je vois sur le film",
      description:"Après avoir regardé un extrait vidéo de toi, décris un moment précis : ce que tu faisais, voyais, pensais et ressentais, puis ce que tu vois maintenant. Pas de note.",
      duration:'15 min',
      textOnly:true,
      instructions:"Choisis un moment court du film, repéré par son moment dans la vidéo. Décris d'abord ce que tu as vécu à cet instant, puis ce que tu vois maintenant. Pas de jugement, des observations.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche d'auto-confrontation (entretien d'explicitation) sans note : moment précis d'un extrait vidéo, vécu à cet instant (actions, perceptions, pensées, émotions), ce que la personne voit maintenant, écart entre les deux, enseignement retenu. Repérer l'écart entre performance perçue et observée. Aucune correction technique du geste ; hypothèses seulement.",
      sections:[
        {id:'moment',title:"Le moment",items:[
          it('a1','A1',"Moment choisi","Quel moment précis du film ai-je choisi ?","Repère dans la vidéo (minute, action) et ce qui s'y passe en une phrase."),
          it('a2','A2',"Ce que je faisais","À cet instant, qu'est-ce que je faisais, concrètement ?","Les actions, dans l'ordre."),
          it('a3','A3',"Ce que je voyais et entendais","Qu'est-ce que je voyais, que j'entendais, à ce moment-là ?","Ce qui attirait mon attention : {{opp}}, les repères de {{lieu}}, les bruits.")]},
        {id:'vecu',title:"Ce que j'ai vécu",items:[
          it('a4','A4',"Ce que je pensais","Qu'est-ce que je me disais à ce moment-là ?","Les mots, tels qu'ils venaient."),
          it('a5','A5',"Ce que je ressentais","Qu'est-ce que je ressentais, dans mon corps et dans mes émotions ?","Tension, souffle, émotion.")]},
        {id:'regard',title:"Ce que je vois maintenant",items:[
          it('a6','A6',"Ce que je vois sur le film","Qu'est-ce que je vois sur le film, simplement, sans jugement ?","Posture, rythme, réaction."),
          it('a7','A7',"L'écart","Qu'est-ce qui diffère entre ce que j'ai vécu et ce que je vois ?","Ce qui me surprend."),
          it('a8','A8',"Ce que j'en retiens","Qu'est-ce que j'en retiens, et qu'est-ce que je teste la prochaine fois ?","Une seule chose, concrète.")]}
      ]
    });
  })();
