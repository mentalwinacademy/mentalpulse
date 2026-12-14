  /* =====================================================================
     TEST : MON PLAN COLÈRE (trame courte, à refaire à chaque essai). Demandé par Darius (02/11/2026) pour la problématique « émotions de jeu » : il a
     demandé de le créer même si l'outil n'est pas validé. Complète `colere` (« Colère et frustration en jeu », mesure) et la fiche de méthode
     « Accompagner la colère d'un athlète en jeu » (côté coach) : ici, l'athlète construit lui-même son plan, comme `ancre` pour l'état utile.
     Appuis : plans « si… alors… » (effet documenté sur la régulation des émotions, Gollwitzer et Sheeran 2006, niveau « Plausible ») ; pause et
     respiration longue (À tester) ; aucune intervention propre aux athlètes adultes n'est validée par la recherche consultée (les données
     concernent surtout des enfants et des adolescents) : niveau global « À tester ». La colère est une émotion normale, le plan ne la supprime pas.
     Gestes violents envers autrui, détresse ou idées de se faire du mal : arrêter, en parler à un professionnel de santé (3114 ; 119 pour un mineur en danger).
     Formulations propres à l'appli, À RELIRE. Pas de score global ; l'historique des essais = les passations du dossier.
     ===================================================================== */
  (function(){
    function T(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint,textPlaceholder:'Ta réponse…'}}
    function R(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,hasText:true,textOptional:true,textPlaceholder:'Ce que tu as remarqué (facultatif)',prompt:prompt,hint:hint,scaleTitle:"Efficacité de mon plan",low:"aucun effet",high:"je reprends la main tout de suite"}}
    TM.register({
      id:'plancolere',
      title:"Mon plan colère",
      subtitle:"Déclencheur, premier signal, pause, « si… alors… », réparation",
      description:"Construis ton plan pour garder la main quand la colère ou la frustration monte : ce qui la déclenche, ton premier signal dans le corps, ton geste de pause, un « si… alors… » et une phrase de réparation. Tu notes ensuite son efficacité de 0 à 10, à froid, à l'entraînement et en situation réelle. À refaire à chaque essai pour suivre l'évolution.",
      duration:'12 min',
      instructions:"La colère est une émotion normale : le but n'est pas de la supprimer, mais de décider ce que tu en fais. Choisis toi-même chaque élément. Écris avec tes mots, une phrase suffit. Si tu as un geste brusque envers une personne, ou si tu ressens une détresse, arrête et parles-en à ton accompagnant ou à un professionnel de santé.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      not:['cabinet'],
      scoreNote:"Pas de score global : le repère est l'évolution de l'efficacité notée de 0 à 10 d'un essai à l'autre.",
      aiContext:"Trame de construction d'un plan de régulation de la colère ou de la frustration en action : déclencheur, premier signal dans le corps, ce que la colère protège, geste de pause, mot-clé, plan « si… alors… », phrase de réparation, puis efficacité notée de 0 à 10 à froid, à l'entraînement et en situation réelle, et ajustement. Plans « si… alors… » : preuve plausible ; le reste : à tester. Hypothèses seulement, aucun diagnostic ; des gestes violents envers autrui ou une détresse relèvent d'un professionnel de santé.",
      sections:[
        {id:'reperer',title:"Repérer",noNum:true,noCR:true,items:[
          T('pc1','C1',"Mon déclencheur","Quelle situation te met le plus souvent en colère ou en frustration quand tu joues (décision jugée injuste, erreur facile, provocation, résultat) ?","Une situation précise et qui revient, pas « tout »."),
          T('pc2','C2',"Mon premier signal","Qu'est-ce que tu sens en premier dans ton corps ou dans ta tête (chaleur, mâchoire, poings, souffle, pensée) ?","Le tout premier signal, avant que ça éclate."),
          T('pc3','C3',"Ce que ma colère protège","Qu'est-ce que ta colère cherche à protéger (ton exigence, ton sens de la justice, la peur de perdre) ?","Sans te juger : la colère dit souvent quelque chose d'important."),
          T('pc4','C4',"Ce que je fais d'habitude","Qu'est-ce que tu fais d'habitude quand elle monte, et qu'est-ce que ça change pour toi et pour les autres ?","Décris-le sans te reprocher quoi que ce soit.")
        ]},
        {id:'plan',title:"Mon plan",noNum:true,noCR:true,items:[
          T('pc5','C5',"Mon geste de pause","Quel geste simple fais-tu avant de réagir (poser les mains, regarder un point fixe, une expiration longue) ?","Un geste que tu peux faire sans que personne ne le remarque."),
          T('pc6','C6',"Mon mot-clé","Quel mot ou quelle courte phrase te remet dans le jeu ?","Avec tes mots : court, à dire dans ta tête."),
          T('pc7','C7',"Mon « si… »","Complète : « Si… » (le moment précis où ton plan se déclenche, par exemple « si je trouve une décision injuste »).","Un déclencheur précis, que tu reconnais vite."),
          T('pc8','C8',"Mon « alors… »","Complète : « Alors je… » (ton geste, ton mot-clé, ta première action utile).","Une réponse simple et concrète : on décide avant, on exécute pendant."),
          T('pc9','C9',"Ma réparation","Si tu as dépassé les bornes, quelle phrase dis-tu pour réparer, puis quelle est ta première action pour retrouver ton jeu ?","Une phrase courte, sans te justifier ni accuser.")
        ]},
        {id:'effet',title:"Son efficacité",noNum:true,items:[
          R('pc10','C10',"À froid","Quand tu répètes ton plan dans le calme, sans enjeu : quelle efficacité sur 10 ?","0 = aucun effet, 10 = je reprends la main tout de suite."),
          R('pc11','C11',"À l'entraînement","Premier essai dans une situation d'entraînement qui te met en frustration : quelle efficacité sur 10 ?","Note seulement si tu l'as essayé."),
          R('pc12','C12',"En situation réelle","Essai en match ou en compétition : quelle efficacité sur 10 ?","Note seulement si tu l'as essayé.")
        ]},
        {id:'ajust',title:"Ajuster",noNum:true,noCR:true,items:[
          T('pc13','C13',"Ce que j'ajuste","Qu'est-ce que tu changes pour le prochain essai (le geste, le mot, le « si… alors… ») ? Un seul changement à la fois.","Si ça ne marche pas, on change le plan : pas toi.")
        ]}
      ]
    });
  })();
