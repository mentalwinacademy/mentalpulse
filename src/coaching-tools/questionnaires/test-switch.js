  /* =====================================================================
     TEST : CHANGER UNE PENSÉE (SWITCH), fiche de travail en 3 temps, sans note. Ancien système de pensée, refaçonnage à rebours
     (circonstances, résultat souhaité, actions, émotions, pensée), nouveau système relu dans l'ordre, avec les questions de remise en cause.
     Base : restructuration cognitive de la TCC, modèle ABC d'Ellis (sources Ellis 1962 et Hofmann 2012 ajoutées à la page Sources le 28/10/2026).
     Validé par Darius le 28/10/2026 : 12 sports + cabinet + coach, envoi par lien. Formulations écrites par l'appli, niveau « À tester », à relire.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    function P(b,c,k){return {base:b,cabinet:c,coach:k||c}}
    TM.register({
      id:'switch',
      title:P("Changer une pensée (SWITCH)","Changer une pensée (SWITCH)","Changer une pensée (SWITCH)"),
      subtitle:"On ne croit pas ce qu'on voit, on voit ce qu'on croit",
      description:P("Une fiche en 3 temps pour repérer une pensée qui te freine dans une situation précise, puis construire à rebours celle qui t'aide : ce que tu veux obtenir, ce que tu fais, ce que tu ressens, ce que tu te dis. Pas de note.",
        "Une fiche en 3 temps pour repérer une pensée qui te freine dans une situation précise, puis construire à rebours celle qui t'aide : ce que tu veux obtenir, ce que tu fais, ce que tu ressens, ce que tu te dis. Pas de note.",
        "Une fiche en 3 temps pour repérer une pensée qui te freine dans une situation de coaching précise, puis construire à rebours celle qui t'aide : ce que tu veux obtenir, ce que tu fais, ce que tu ressens, ce que tu te dis. Pas de note."),
      duration:'15 à 25 min',
      textOnly:true,
      instructions:"Choisis une situation précise où une pensée te gêne. Remplis les trois temps dans l'ordre, avec des mots courts. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche de changement de pensée en trois temps, sans note (modèle circonstances, pensées, émotions, actions, résultats, avec refaçonnage à rebours). Repérer si la pensée limitante est formulée comme un fait, si la remise en cause (certitude, probabilité, exemples d'autres personnes, utilité) est travaillée, si la nouvelle pensée est crédible et utile, si le résultat souhaité, les actions et les émotions sont cohérents entre eux. Hypothèses seulement ; pas de diagnostic.",
      sections:[
        {id:'ancien',title:"1. Mon ancien système",intro:"Ce qui se passe aujourd'hui dans cette situation, dans l'ordre.",items:[
          it('k1','K1',"La situation",P("Dans quelle situation précise cette pensée apparaît-elle ?","Dans quelle situation précise cette pensée apparaît-elle ?","Dans quelle situation de coaching précise cette pensée apparaît-elle ?"),"Un lieu, un moment, un déclencheur. Par exemple : « il y a du vent », « on est menés au score »."),
          it('k2','K2',"La pensée qui me freine",P("Quelle pensée me vient alors ?","Quelle pensée me vient alors ?","Quelle pensée me vient alors, sur moi, mon coaching ou la personne que j'accompagne ?"),"Écris-la telle qu'elle vient. Par exemple : « je perds toujours quand il y a du vent »."),
          it('k3','K3',"Ce que je ressens",P("Quelles émotions et quelles sensations dans le corps ?","Quelles émotions et quelles sensations dans le corps ?"),"Peur, jambes molles, tension."),
          it('k4','K4',"Ce que je fais",P("Qu'est-ce que je fais alors ?","Qu'est-ce que je fais alors ?","Qu'est-ce que je fais alors, ou ne fais pas, dans mon rôle de coach ?"),"Crispation, évitement, précipitation."),
          it('k5','K5',"Ce que j'obtiens",P("Quel résultat j'obtiens aujourd'hui dans cette situation ?","Quel résultat j'obtiens aujourd'hui dans cette situation ?"),"")]},
        {id:'remise',title:"2. Remettre la pensée en question",intro:"Prends la pensée du premier temps et réponds honnêtement.",items:[
          it('k6','K6',"Certitude",P("Est-ce sûr à 100 % ? Y a-t-il 0,1 % de chances que ce soit faux ?","Est-ce sûr à 100 % ? Y a-t-il 0,1 % de chances que ce soit faux ?"),"Cherche au moins une fois où ça ne s'est pas passé comme ça."),
          it('k7','K7',"Les autres",P("D'autres personnes ont-elles réussi dans la même situation ? Que font-elles ?","D'autres personnes ont-elles réussi dans la même situation ? Que font-elles ?","D'autres coachs ont-ils réussi dans la même situation ? Que font-ils ?"),""),
          it('k8','K8',"Utilité",P("Cette pensée m'aide-t-elle à donner mon meilleur maintenant ?","Cette pensée m'aide-t-elle à donner mon meilleur maintenant ?","Cette pensée m'aide-t-elle à accompagner au mieux maintenant ?"),"Une pensée peut être vraie en partie et ne servir à rien.")]},
        {id:'rebours',title:"3. Construire à rebours, puis relire",intro:"On part de ce qu'on veut, et on remonte jusqu'à la pensée.",items:[
          it('k9','K9',"Le résultat souhaité",P("Dans cette situation, quel résultat je veux obtenir ?","Dans cette situation, quel résultat je veux obtenir ?"),"Par exemple : jouer libéré."),
          it('k10','K10',"Les actions",P("Que je ferais pour l'obtenir, concrètement ?","Que je ferais pour l'obtenir, concrètement ?","Que je ferais pour l'obtenir, concrètement, comme coach ?"),"Par exemple : je me lâche, je vois le jeu."),
          it('k11','K11',"L'état émotionnel",P("Dans quel état je dois être pour agir ainsi ?","Dans quel état je dois être pour agir ainsi ?"),"Par exemple : tranquille et déterminé."),
          it('k12','K12',"La nouvelle pensée",P("Quelle pensée m'amène à cet état ? (courte, crédible, à moi)","Quelle pensée m'amène à cet état ? (courte, crédible, à moi)"),"Par exemple : « J'adore les défis ! Respire et fonce ! »."),
          it('k13','K13',"Le nouveau système relu",P("Je relis dans l'ordre : situation, nouvelle pensée, émotions, actions, résultat attendu. Qu'est-ce que je remarque ?","Je relis dans l'ordre : situation, nouvelle pensée, émotions, actions, résultat attendu. Qu'est-ce que je remarque ?"),"Relis à voix haute si possible."),
          it('k14','K14',"Mon repère",P("Quelle pensée « vampire d'énergie » vais-je repérer à l'avance, et à quel moment je la remplace ?","Quelle pensée « vampire d'énergie » vais-je repérer à l'avance, et à quel moment je la remplace ?","Quelle pensée « vampire d'énergie » vais-je repérer à l'avance dans mes séances, et à quel moment je la remplace ?"),"Une pensée, un signal d'alerte, un moment. On change une habitude marche par marche.")]}
      ]
    });
  })();
