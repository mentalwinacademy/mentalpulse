  /* =====================================================================
     TEST : DANS QUEL MODE SUIS-JE ? (fiche courte, sans note). Grille de performance en 4 modes (formation PNP 1.6) : deux axes, accélérateur ou frein
     et énergie haute ou basse. Performance (« je réponds »), récupération (« je gère »), survie (« je réagis »), inhibition (« je subis »).
     Validé par Darius le 28/10/2026 : 12 sports + cabinet, pas de coach ni de parent. Repères tirés de son PDF, formulations écrites par l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    function P(b,c){return {base:b,cabinet:c}}
    TM.register({
      id:'modes',
      title:P("Dans quel mode suis-je ?","Dans quel mode suis-je ?"),
      subtitle:"Performance, récupération, survie, inhibition",
      description:P("Une fiche courte à remplir sur le moment : repérer dans quel mode tu te trouves, dans quel mode tu veux être, et ce qui peut t'y amener. Pas de note.","Une fiche courte à remplir sur le moment : repérer dans quel mode tu te trouves, dans quel mode tu veux être, et ce qui peut t'y amener. Pas de note."),
      duration:'5 à 10 min',
      textOnly:true,
      instructions:"Quatre modes sont possibles : performance (« je réponds » : vigilance, motivation, défi, présence), récupération (« je gère » : recul, acceptation, sérénité, curiosité), survie (« je réagis » : anxiété, nervosité, frustration, fuite ou combat) et inhibition (« je subis » : inattention, apathie, résignation). Réponds avec des mots courts. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche courte sur quatre modes (performance, récupération, survie, inhibition) selon deux axes, accélérateur ou frein et énergie haute ou basse. Repérer le mode décrit par la personne, l'écart avec le mode voulu, la cohérence des signes décrits et la précision du levier choisi. Hypothèses seulement ; pas de diagnostic.",
      sections:[{id:'m',title:"Mon mode du moment",items:[
        it('md1','M1',"La situation",P("Dans quelle situation suis-je ?","Dans quelle situation suis-je ?"),"Un moment précis : avant, pendant ou après un effort, une échéance."),
        it('md2','M2',"Mon mode maintenant",P("Dans quel mode suis-je maintenant : performance, récupération, survie ou inhibition ?","Dans quel mode suis-je maintenant : performance, récupération, survie ou inhibition ?"),"Choisis le mode qui se rapproche le plus, même s'il n'est pas parfait."),
        it('md3','M3',"Les signes",P("À quoi je le reconnais, dans mon corps, mes pensées et mes actes ?","À quoi je le reconnais, dans mon corps, mes pensées et mes actes ?"),"Par exemple : respiration, tension, pensées, ce que je fais."),
        it('md4','M4',"Le mode voulu",P("Dans quel mode je veux être pour cette situation ?","Dans quel mode je veux être pour cette situation ?"),"Le bon mode dépend de la situation : parfois récupérer est plus utile que performer."),
        it('md5','M5',"Mon levier",P("Qu'est-ce qui m'aide à passer de l'un à l'autre : respiration, mouvement, mot, image, appui sur quelqu'un ?","Qu'est-ce qui m'aide à passer de l'un à l'autre : respiration, mouvement, mot, image, appui sur quelqu'un ?"),"Un geste ou un outil que j'ai déjà essayé et qui marche, ou un à tester."),
        it('md6','M6',"Ma prochaine fois",P("La prochaine fois que je me repère dans ce mode, que je fais en premier ?","La prochaine fois que je me repère dans ce mode, que je fais en premier ?"),"Une première action simple, faisable en quelques secondes.")]}]
    });
  })();
