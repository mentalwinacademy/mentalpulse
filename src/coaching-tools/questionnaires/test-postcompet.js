  /* =====================================================================
     TEST : BILAN DE POST-COMPÉTITION (entretien écrit après une compétition, fourni par Darius : Bilan Post-compétition.xlsx).
     6 questions (réponse écrite + note de 0 à 10) en 3 blocs, thermomètre 0 à 10. Seuils : 7 et plus fort, 5-6 à surveiller, 4 et moins axe de
     progression (mêmes que « Préparation à la compétition »). Pas de score global. Deux échelles reformulées avec l'accord de Darius car ses
     libellés ne correspondaient pas à la question : Q5 « Recul sur ce que j'aurais changé » (au lieu de « capacité de rebond »), Q6 « Clarté du
     ressenti » (la note mesure la précision des mots, pas la qualité du vécu). Q2 et Q3 (adversaires) gardées toutes les deux. 12 sports :
     « compétition » -> {{cadre}}, adversaires / équipe adverse / conditions / concurrents par famille. Cabinet : variantes écrites par l'appli.
     ===================================================================== */
  (function(){
    TM.register({
      id:'postcompet',
      title:{base:"Bilan de post-compétition",cabinet:"Bilan après une échéance", coach: "Bilan après une échéance"},
      subtitle:"Entretien écrit après une compétition",
      description:{base:"9 questions en 4 blocs après une compétition : performance et ressenti, adversaires et moments clés, apprentissages. Réponse écrite et note de 0 à 10, puis un débrief faits, ajustements, prochaine fois.",
        cabinet:"9 questions en 4 blocs après une échéance importante : vécu, contexte et moments clés, apprentissages. Réponse écrite et note de 0 à 10, puis un débrief faits, ajustements, prochaine fois.", coach: "9 questions en 4 blocs après une échéance importante : vécu, contexte et moments clés, apprentissages. Réponse écrite et note de 0 à 10, puis un débrief faits, ajustements, prochaine fois."},
      duration:'15 à 25 min',
      instructions:"Lis chaque question, écris ta réponse dans la zone de texte, puis note-toi de 0 à 10.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"",
      thermometer:{label:"Comment te sens-tu en ce moment, globalement ?",min:0,max:10,low:'très mal',high:'excellent'},
      aiContext:"Entretien écrit de bilan après une compétition (ou échéance), en 6 questions notées de 0 à 10 : lucidité sur la performance, analyse de l'adversaire, forces et faiblesses adverses, lecture des moments clés, recul sur ce qui aurait pu être changé, clarté du ressenti (la note mesure la précision des mots choisis, pas la qualité du vécu). Seuils : 7 et plus fort, 5-6 à surveiller, 4 et moins axe de progression. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      sections:[
        {id:'perf',title:{base:"Performance et ressenti",cabinet:"Vécu et ressenti", coach: "Vécu et ressenti"},items:[
          {id:'q1',code:'Q1',label:'Lucidité sur la performance',short:'Performance',
            prompt:{base:"Quels ont été mes points forts et mes points faibles pendant {{cadre}} ?",cabinet:"Quels ont été mes points forts et mes points faibles dans cette situation ?", coach: "Quels ont été mes points forts et mes points faibles dans cette situation ?"},
            hint:"Note tes réussites et tes erreurs, ce qui a bien fonctionné et ce qui t'a bloqué.",
            scaleTitle:'Lucidité sur la performance',low:'pas de recul',high:'analyse précise',
            levers:{weak:"revoir à froid 3 réussites et 3 erreurs, avec ce qui les explique."},
            followUp:"Qu'est-ce qui a le mieux fonctionné, et qu'est-ce qui t'a bloqué ?"},
          {id:'q2',code:'Q2',label:{base:"Analyse de l'adversaire",collectif:"Analyse de l'équipe adverse",precision:"Analyse des conditions",endurance:"Analyse de l'épreuve",cabinet:"Analyse du contexte", coach: "Analyse du contexte"},short:{base:'Adversaire',collectif:'Équipe adverse',precision:'Conditions',endurance:'Épreuve',cabinet:'Contexte', coach: 'Contexte'},
            prompt:{base:"Quels sont les problèmes que mes adversaires m'ont posés ?",
              collectif:"Quels sont les problèmes que l'équipe adverse nous a posés ?",
              precision:"Quels sont les problèmes que les conditions et mes concurrents m'ont posés ?",
              endurance:"Quels sont les problèmes que l'épreuve et mes concurrents m'ont posés ?",
              cabinet:"Quels sont les problèmes que les interlocuteurs ou les contraintes m'ont posés ?", coach: "Quels sont les problèmes que les interlocuteurs ou les contraintes m'ont posés ?"},
            hint:"Quelles stratégies ou quelles difficultés t'ont mis en difficulté ? Comment y as-tu répondu ?",
            scaleTitle:'Analyse de ce qui m\'a posé problème',low:'aucune analyse',high:'analyse complète',
            levers:{weak:"lister 2 difficultés rencontrées et ta réponse pour chacune."},
            followUp:"Quelle difficulté t'a le plus surpris, et comment y as-tu répondu ?"}]},
        {id:'adv',title:{base:"Adversaires et moments clés",collectif:"Équipe adverse et moments clés",precision:"Conditions et moments clés",endurance:"Concurrents, épreuve et moments clés",cabinet:"Contexte et moments clés", coach: "Contexte et moments clés"},items:[
          {id:'q3',code:'Q3',label:{base:'Forces et faiblesses adverses',collectif:"Forces et faiblesses de l'équipe adverse",precision:'Atouts et pièges des conditions',endurance:"Forces et faiblesses des concurrents",cabinet:'Atouts et points faibles du contexte', coach: 'Atouts et points faibles du contexte'},short:{base:'Forces adverses',collectif:'Équipe adverse',precision:'Conditions',endurance:'Concurrents',cabinet:'Contexte', coach: 'Contexte'},
            prompt:{base:"Quelles sont les forces et les faiblesses de mes adversaires ?",
              collectif:"Quelles sont les forces et les faiblesses de l'équipe adverse ?",
              precision:"Quels sont les atouts et les pièges du lieu et des conditions, et quel était le niveau de mes concurrents ?",
              endurance:"Quelles sont les forces et les faiblesses de mes concurrents, et les particularités de l'épreuve ?",
              cabinet:"Quels sont les atouts et les points faibles du contexte et des personnes en face de moi ?", coach: "Quels sont les atouts et les points faibles du contexte et des personnes en face de moi ?"},
            hint:"Qu'as-tu pu exploiter ? Qu'est-ce qui t'a surpris ou déstabilisé ?",
            scaleTitle:'Forces et faiblesses repérées',low:'aucune analyse',high:'analyse complète',
            levers:{weak:"noter 3 éléments repérés (forces, failles, conditions) pour la prochaine fois."},
            followUp:"Qu'est-ce que tu as pu exploiter, et qu'est-ce qui t'a déstabilisé ?"},
          {id:'q4',code:'Q4',label:'Lecture des moments clés',short:'Moments clés',
            prompt:{base:"Quelles sont les périodes importantes de {{cadre}} qui ont eu une influence considérable sur l'issue ?",cabinet:"Quels sont les moments importants de cette situation qui ont eu une influence considérable sur l'issue ?", coach: "Quels sont les moments importants de cette situation qui ont eu une influence considérable sur l'issue ?"},
            hint:"Identifie les tournants : ce qui a fait basculer le résultat dans un sens ou dans l'autre.",
            scaleTitle:'Lecture des moments clés',low:'pas conscient',high:'très lucide',
            levers:{weak:"retracer 2 ou 3 tournants et ce que tu as fait à chacun."},
            followUp:"Quel a été le tournant principal, et que s'est-il passé en toi à ce moment ?"}]},
        {id:'appr',title:{base:"Réflexion et apprentissages",cabinet:"Réflexion et apprentissages", coach: "Réflexion et apprentissages"},items:[
          {id:'q5',code:'Q5',label:"Recul sur ce que j'aurais changé",short:'Recul',
            prompt:{base:"Si je pouvais revenir en arrière et disputer à nouveau {{cadre}}, serait-ce la même chose ? Pourquoi ?",cabinet:"Si je pouvais revenir en arrière et revivre cette situation, serait-ce la même chose ? Pourquoi ?", coach: "Si je pouvais revenir en arrière et revivre cette situation, serait-ce la même chose ? Pourquoi ?"},
            hint:"Qu'aurais-tu fait différemment ? Quels ajustements auraient changé le résultat ?",
            scaleTitle:"Recul sur ce que j'aurais changé",low:'aucun recul',high:'ajustements précis',
            levers:{weak:"écrire 2 ajustements concrets pour la prochaine fois."},
            followUp:"Quel ajustement ferais-tu en premier, et qu'est-ce que cela aurait changé ?"},
          {id:'q6',code:'Q6',label:'Clarté du ressenti',short:'Ressenti',
            prompt:{base:"Quels sont les deux ou trois mots qui caractérisent le mieux cette compétition pour moi ?",cabinet:"Quels sont les deux ou trois mots qui caractérisent le mieux cette situation pour moi ?", coach: "Quels sont les deux ou trois mots qui caractérisent le mieux cette situation pour moi ?"},
            hint:"Choisis des mots précis qui résument ton vécu : émotions, sensations, état d'esprit.",
            scaleTitle:'Clarté de ton ressenti',low:'vague',high:'très clair',
            levers:{weak:"mettre des mots précis sur les émotions et sensations vécues."},
            followUp:"Parmi tes mots, lequel pèse le plus, et à quel moment l'as-tu ressenti ?"}]},
        {id:'objr',title:{base:"Objectifs fixés avant",cabinet:"Objectifs fixés avant", coach: "Objectifs fixés avant"},intro:"Reprends les objectifs que tu avais notés dans « Préparation à la compétition » (résultat, performance, processus) et dis dans quelle mesure chacun a été atteint.",items:[
          {id:'q7',code:'Q7',label:"Objectif de résultat atteint",short:'Résultat',textOptional:true,
            prompt:"Mon objectif de résultat (ce que je visais comme issue) : jusqu'où l'ai-je atteint ?",hint:"Décris ce qui s'est passé par rapport à ce que tu visais.",
            scaleTitle:'Objectif de résultat atteint',low:'pas du tout',high:'complètement',
            levers:{weak:"comparer ce qui était visé et ce qui s'est passé, puis revoir si l'objectif dépendait de toi."},
            followUp:"Qu'est-ce qui, dans ce résultat, dépendait de toi, et qu'est-ce qui n'en dépendait pas ?"},
          {id:'q8',code:'Q8',label:"Objectif de performance atteint",short:'Performance',textOptional:true,
            prompt:"Mon objectif de performance (ma mesure personnelle) : jusqu'où l'ai-je atteint ?",hint:"Ta référence personnelle : chrono, pourcentage, qualité d'exécution…",
            scaleTitle:'Objectif de performance atteint',low:'pas du tout',high:'complètement',
            levers:{weak:"préciser la mesure personnelle et ce qui a empêché de l'atteindre."},
            followUp:"Quelle a été ta meilleure performance de la compétition, et qu'est-ce qui l'a rendue possible ?"},
          {id:'q9',code:'Q9',label:"Objectif de processus atteint",short:'Processus',textOptional:true,
            prompt:"Mon objectif de processus (ce que je contrôle) : jusqu'où l'ai-je tenu ?",hint:"Routine, attitude, consignes que tu t'étais données.",
            scaleTitle:'Objectif de processus tenu',low:'pas du tout',high:'complètement',
            levers:{weak:"repérer à quel moment le processus a lâché et ce qui l'a fait lâcher."},
            followUp:"À quel moment as-tu tenu ton processus, et à quel moment t'a-t-il échappé ?"}]},
        {id:'deb',title:{base:"Débrief : faits, ajustements, prochaine fois",cabinet:"Débrief : faits, ajustements, prochaine fois",coach:"Débrief : faits, ajustements, prochaine fois"},intro:"Pour finir, trois réponses courtes tournées vers l'avenir plutôt que vers la critique.",items:[
          {id:'q10',code:'Q10',label:'Faits',short:'Faits',unscored:true,noScale:true,textOptional:true,prompt:"Faits : qu'est-ce qui s'est passé objectivement, y compris ce qui a bien fonctionné ?",hint:"Des faits observables, sans jugement."},
          {id:'q11',code:'Q11',label:'Ajustements',short:'Ajustements',unscored:true,noScale:true,textOptional:true,prompt:"Ajustements : qu'est-ce que je dois changer, précisément ?",hint:"Un ou deux ajustements, pas dix."},
          {id:'q12',code:'Q12',label:'Prochaine fois',short:'Prochaine fois',unscored:true,noScale:true,textOptional:true,prompt:"Prochaine fois : quelle action concrète ou quelle consigne précise vais-je appliquer à la prochaine échéance ?",hint:"Une action, un moment, une façon de la faire."}]}
      ]
    });
  })();
