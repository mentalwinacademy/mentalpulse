  /* =====================================================================
     TEST : CHARTE D'ÉQUIPE ET RÔLES (fiche de travail collective, sans note). Chaque membre écrit les comportements attendus sur et hors du terrain,
     son rôle, ce qu'il attend des autres et du staff, et comment on réagit quand cela dérape. Les réponses de chacun servent de base à une
     discussion de groupe animée par le praticien (clarification des rôles, charte de fonctionnement). Trame écrite par l'appli, niveau « À tester ».
     Aucun jugement sur une personne : on écrit des comportements, pas des noms.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'charte',
      title:"Charte d'équipe et rôles",
      subtitle:"Comportements attendus, rôle de chacun, règles quand ça dérape",
      description:"Une fiche pour préparer une charte de fonctionnement : comportements attendus sur et hors du terrain, rôle de chacun, attentes envers le staff, règles de communication. Pas de note.",
      duration:'15 min',
      only:['foot','basket','hand','volley'],
      textOnly:true,
      instructions:"Écris des comportements, pas des noms. Tes réponses serviront de base à une discussion d'équipe. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, par le croisement des réponses de plusieurs membres en séance de groupe.",
      aiContext:"Fiche de charte d'équipe remplie par un membre (sans note) : comportements attendus sur et hors du terrain, rôle, attentes envers les coéquipiers et le staff, communication, gestion des écarts. Repérer les divergences de perception probables entre membres et les points à clarifier collectivement. Ne nommer personne, hypothèses seulement.",
      sections:[
        {id:'comp',title:"Comportements attendus",items:[
          it('c1','C1',"Sur le terrain","Sur le terrain, quels comportements j'attends de chacun, y compris de moi ?","Attitude, communication, réaction à l'erreur, effort."),
          it('c2','C2',"Hors du terrain","Hors du terrain (vestiaire, déplacements, réseaux sociaux), quels comportements j'attends ?","Ponctualité, respect, ambiance, discrétion."),
          it('c3','C3',"Ce que je m'engage à faire","Qu'est-ce que je m'engage à faire pour le groupe cette saison ?","Une ou deux choses concrètes.")]},
        {id:'roles',title:"Rôles",items:[
          it('c4','C4',"Mon rôle","Quel est mon rôle dans l'équipe, tel que je le comprends ?","Ce qu'on attend de moi, ce que j'apporte."),
          it('c5','C5',"Ce que j'attends des autres","Qu'est-ce que j'attends de mes coéquipiers pour bien jouer mon rôle ?","Des comportements, pas des personnes."),
          it('c6','C6',"Ce que j'attends du staff","Qu'est-ce que j'attends du staff, et que pense que le staff attend de moi ?","Clarté, feedback, décisions, rôle.")]},
        {id:'vie',title:"Communication et écarts",items:[
          it('c7','C7',"Communication","Comment voudrais-je qu'on se parle quand ça va mal, pendant l'effort et après ?","Ton, moment, façon de dire une critique."),
          it('c8','C8',"Quand ça dérape","Quand quelqu'un sort du cadre, que voudrais-je qu'il se passe ?","Qui en parle, comment, quand, quelle conséquence juste."),
          it('c9','C9',"Ce qui manque","Qu'est-ce qui manque aujourd'hui dans le fonctionnement du groupe ?","Une chose à clarifier ou à décider ensemble.")]}
      ]
    });
  })();
