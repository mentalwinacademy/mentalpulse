  /* =====================================================================
     TEST : OBSERVER, HYPOTHÈSE, VÉRIFIER, ADAPTER (fiche de travail du coach, sans note). Mission 3 de la formation PNP : séparer ce qu'on observe de
     ce qu'on en déduit, formuler des hypothèses, les vérifier, puis adapter sa posture. Réservé à l'espace Accompagnement (`only:['coach']`).
     Validé par Darius le 28/10/2026. Formulations écrites par l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'observer',
      only:['coach'],
      title:"Observer, hypothèse, vérifier, adapter",
      subtitle:"Séparer ce que je vois de ce que j'en déduis",
      description:"Une fiche pour t'entraîner à observer une personne que tu accompagnes : des faits d'abord, puis des hypothèses, ce que tu vérifies et ce que tu adaptes. Pas de note.",
      duration:'20 à 30 min',
      textOnly:true,
      instructions:"Choisis une personne que tu accompagnes (sans la nommer) et un moment précis. Écris des faits, pas des interprétations : ce que tu as vu ou entendu. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en accompagnement ou par l'analyse IA.",
      aiContext:"Fiche de travail d'un coach : observations (faits), hypothèses, distinction fait et interprétation, adaptations de sa posture, points à vérifier. Repérer si les observations sont de vrais faits ou déjà des interprétations, si les hypothèses sont formulées comme des hypothèses, si les adaptations découlent des observations et si les vérifications sont précises. Hypothèses seulement ; pas de diagnostic sur la personne accompagnée.",
      sections:[
        {id:'obs',title:"1. J'observe",intro:"Des faits, pas des interprétations. Trois observations, avec le contexte.",items:[
          it('ob1','O1',"Observation 1","Ce que j'ai observé (communication, comportement, réaction à l'erreur, émotion, rapport à la pression, ressources).","Ce que tu as vu ou entendu : une phrase, un geste, un silence."),
          it('ob2','O2',"Observation 2","Une deuxième observation, dans un autre moment ou un autre contexte.",""),
          it('ob3','O3',"Observation 3","Une troisième observation, qui nuance ou confirme les autres.","")]},
        {id:'hyp',title:"2. Fait ou interprétation, puis hypothèses",intro:"Pour chaque observation, ce que j'en déduis, formulé comme une hypothèse.",items:[
          it('ob4','O4',"Ce que j'en déduis","Pour chaque observation, ce que j'en déduis (« à partir de mes observations, je pense que… »).","Si tu écris « il est… », c'est probablement déjà une interprétation."),
          it('ob5','O5',"Une hypothèse concurrente","Une autre explication possible de ce que j'ai observé.","Une hypothèse n'est pas une vérité : cherche au moins une autre lecture.")]},
        {id:'adp',title:"3. Vérifier et adapter",items:[
          it('ob6','O6',"Ce que je dois vérifier","Quelles questions je vais poser pour vérifier mes hypothèses ?","Des questions ouvertes, posées à la personne, pas à toi."),
          it('ob7','O7',"Ce que j'adapte","Qu'est-ce que j'adapte dans ma communication, mon aide quand elle est en difficulté, mon soutien à sa confiance, mes points de vigilance ?",""),
          it('ob8','O8',"Ce que je retiens","Qu'est-ce que cet exercice m'apprend sur ma façon d'observer ?","")]}
      ]
    });
  })();
