  /* =====================================================================
     TEST : MON ANALYSE S.W.O.T (fiche de travail en 3 temps, sans note). Forces et faiblesses (interne), opportunités et menaces (externe), puis
     les quatre stratégies qui en découlent et une première action. Cadre de planification stratégique classique, appliqué au sport (athlète, équipe,
     projet). Validé par Darius le 28/10/2026 : fiche sans note, 12 sports + cabinet, pas de coach ni de parent. Externe par famille (adversaires,
     équipe adverse, conditions, concurrents). Formulations écrites par l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    var EXT={base:"mes adversaires, le lieu et les conditions",collectif:"l'équipe adverse, le lieu et les conditions",precision:"le lieu, les conditions et mes concurrents",endurance:"l'épreuve, le parcours et mes concurrents",cabinet:"mon contexte, les personnes en face et les contraintes"};
    function ext(t,hint){return {base:t.replace('@',EXT.base),collectif:t.replace('@',EXT.collectif),precision:t.replace('@',EXT.precision),endurance:t.replace('@',EXT.endurance),cabinet:t.replace('@',EXT.cabinet)}}
    TM.register({
      id:'swot',
      title:{base:"Mon analyse S.W.O.T",cabinet:"Mon analyse S.W.O.T"},
      subtitle:"Forces, faiblesses, opportunités, menaces, et la stratégie qui en découle",
      description:{base:"Une fiche en 3 temps pour préparer un plan : mes forces et mes faiblesses, les opportunités et les menaces autour de moi, puis les quatre stratégies possibles et une première action. Pas de note.",
        cabinet:"Une fiche en 3 temps pour préparer un plan : mes forces et mes faiblesses, les opportunités et les menaces autour de moi, puis les quatre stratégies possibles et une première action. Pas de note."},
      duration:'20 à 30 min',
      textOnly:true,
      instructions:"Pense à une période précise (la fin de saison, une échéance, un projet). Liste jusqu'à six éléments par case, en restant réaliste et objectif. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche d'analyse S.W.O.T en trois temps, sans note : forces et faiblesses (interne), opportunités et menaces (externe), puis quatre stratégies croisées (forces et opportunités, faiblesses et opportunités, forces et menaces, faiblesses et menaces) et une première action. Repérer si les éléments sont réalistes et objectifs, si les croisements sont cohérents avec les listes, si la première action est précise. Hypothèses seulement.",
      sections:[
        {id:'int',title:"Ce qui dépend de moi",intro:"Jusqu'à six éléments par case, honnêtes et précis.",items:[
          it('w1','W1',"Mes forces",{base:"Quelles sont mes forces pour cette période ?",cabinet:"Quelles sont mes forces pour cette période ?"},"Ce que je fais bien, ce sur quoi je peux compter."),
          it('w2','W2',"Mes faiblesses",{base:"Quelles sont mes faiblesses pour cette période ?",cabinet:"Quelles sont mes faiblesses pour cette période ?"},"Ce que je dois améliorer, ce qui me met en difficulté.")]},
        {id:'ext',title:"Ce qui m'entoure",intro:"Ce qui ne dépend pas de moi mais qui compte.",items:[
          it('w3','W3',"Les opportunités",ext("Quelles opportunités y a-t-il dans @ ?"),"Ce que je peux saisir : une faille, un contexte favorable, un appui."),
          it('w4','W4',"Les menaces",ext("Quelles menaces y a-t-il dans @ ?"),"Ce qui peut me gêner : un point fort adverse, une contrainte, un risque.")]},
        {id:'strat',title:"Les quatre stratégies",intro:"Croise tes listes. Écris au moins une idée par case.",items:[
          it('w5','W5',"Forces et opportunités",{base:"Comment m'appuyer sur mes forces pour saisir les opportunités ?",cabinet:"Comment m'appuyer sur mes forces pour saisir les opportunités ?"},"Stratégie offensive."),
          it('w6','W6',"Faiblesses et opportunités",{base:"Comment améliorer une faiblesse pour saisir une opportunité ?",cabinet:"Comment améliorer une faiblesse pour saisir une opportunité ?"},"Stratégie d'amélioration."),
          it('w7','W7',"Forces et menaces",{base:"Comment utiliser mes forces pour me protéger des menaces ?",cabinet:"Comment utiliser mes forces pour me protéger des menaces ?"},"Stratégie défensive."),
          it('w8','W8',"Faiblesses et menaces",{base:"Comment réduire mes faiblesses les plus exposées aux menaces ?",cabinet:"Comment réduire mes faiblesses les plus exposées aux menaces ?"},"Stratégie de repositionnement."),
          it('w9','W9',"Ma première action",{base:"Quelle est ma première action, précise, pour cette semaine ?",cabinet:"Quelle est ma première action, précise, pour cette semaine ?"},"Une action, une date, une façon de vérifier qu'elle est faite.")]}
      ]
    });
  })();
