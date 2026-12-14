  /* =====================================================================
     TEST : MON ANCRE (3.05). Trame courte, à refaire à chaque essai, pour poser une ancre simple avec l'athlète ou le client : un moment précis,
     un mot-clé choisi par lui, un geste discret, une respiration, puis l'effet noté de 0 à 10 à froid, en situation facile et en situation réelle.
     Demandé par Darius (outil d'ancrage pour ses coachés). Doublon partiel avec `routine` (séquence avant compétition, plus longue) : ici l'ancre est un
     retour rapide à un état utile, utilisable à tout moment ; l'ancrage PNL et l'ancrage par les cinq sens restent dans Imagerie / EMDR (guides à lire).
     Niveaux : mot-clé et routine = Solide (méta-analyses du dialogue interne et des routines de pré-performance) ; association geste / état = À tester.
     Pas de souvenir difficile ; détresse, panique ou douleur = orienter vers un professionnel de santé. Formulations propres à l'appli, À RELIRE.
     Pas de score global ; l'historique des essais = les passations du dossier.
     ===================================================================== */
  (function(){
    function T(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint,textPlaceholder:'Ta réponse…'}}
    function R(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,hasText:true,textOptional:true,textPlaceholder:'Ce que tu as remarqué (facultatif)',prompt:prompt,hint:hint,scaleTitle:'Effet de mon ancre',low:'aucun effet',high:'je reviens tout de suite'}}
    TM.register({
      id:'ancre',
      title:{base:"Mon ancre",cabinet:"Mon ancre"},
      subtitle:"Mot-clé, geste, respiration : retrouver vite un état utile",
      description:{base:"Pose une ancre simple : un moment précis, un mot-clé choisi par toi, un geste discret et une respiration. Tu notes ensuite son effet de 0 à 10, à froid, en situation facile puis en situation réelle. À refaire à chaque essai pour suivre l'évolution.",cabinet:"Pose une ancre simple : un moment précis de ta journée, un mot-clé choisi par toi, un geste discret et une respiration. Tu notes ensuite son effet de 0 à 10, à froid, dans une situation facile puis dans une situation réelle. À refaire à chaque essai pour suivre l'évolution."},
      duration:'10 min',
      instructions:"Choisis toi-même chaque élément : c'est toi qui décides. Écris avec tes mots, une phrase suffit. Si une situation fait monter une détresse, une panique ou une douleur, arrête et parles-en à ton accompagnant ou à un professionnel de santé.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"Pas de score global : le repère est l'évolution de l'effet noté de 0 à 10 d'un essai à l'autre.",
      aiContext:"Trame de pose d'une ancre : moment visé, mot-clé, geste, respiration choisis par la personne, puis effet noté de 0 à 10 à froid, en situation facile et en situation réelle, et ajustement. Mot-clé et routine : preuves solides ; association d'un geste à un état : à tester. Hypothèses seulement, aucun diagnostic.",
      sections:[
        {id:'choix',title:"Mon ancre",noNum:true,noCR:true,items:[
          T('a1','A1',"Le moment visé",{base:"Quel moment précis veux-tu pouvoir retrouver vite ton calme ou ta concentration (par exemple après une erreur, avant un moment décisif, au retour d'une pause) ?",cabinet:"Quel moment précis de ta journée veux-tu pouvoir aborder plus calmement ou plus concentré(e) (par exemple avant une conversation difficile, au réveil, après une contrariété) ?"},"Un moment précis et qui revient, pas « le stress en général »."),
          T('a2','A2',"Mon mot-clé","Quel mot ou quelle courte phrase te remet dans le bon état ?","Avec tes mots : court, positif, à dire dans ta tête."),
          T('a3','A3',"Mon geste","Quel geste discret associes-tu à ce mot (par exemple pouce et index, main sur la cuisse) ?","Un geste que tu peux faire sans que personne ne le remarque."),
          T('a4','A4',"Ma respiration","Comment respires-tu avec ce geste (par exemple trois respirations lentes, expiration plus longue que l'inspiration) ?","Reste confortable : ne force pas.")
          ,T('si','A5',"Mon « si… »","Complète : « Si… » (le moment précis où l'ancre se déclenche, par exemple « si je rate un service », « si mon téléphone sonne pendant une réunion »).","Un déclencheur précis, que tu reconnais vite."),
          T('alors','A6',"Mon « alors… »","Complète : « Alors je… » (ton mot-clé, ton geste, tes trois respirations).","Une réponse simple et concrète, sans te demander pourquoi : on décide avant, on exécute pendant.")
        ]},
        {id:'effet',title:"Son effet",noNum:true,items:[
          R('a5','A7',"À froid","Trois essais calmes, sans enjeu : quel effet sur 10 ?","0 = aucun effet, 10 = je reviens tout de suite."),
          R('a6','A8',"Situation facile","Premier essai dans une situation peu exigeante : quel effet sur 10 ?","Note seulement si tu l'as essayé."),
          R('a7','A9',"Situation réelle",{base:"Essai dans le moment visé : quel effet sur 10 ?",cabinet:"Essai dans le moment visé de ta journée : quel effet sur 10 ?"},"Note seulement si tu l'as essayé.")
        ]},
        {id:'pnl',title:"Option : ancrer un état ressource (à tester)",noNum:true,noCR:true,intro:"Facultatif. Association d'un geste à un état agréable que tu as déjà vécu. Utilise seulement un souvenir positif, jamais un souvenir difficile. Preuve encore faible : traite-le comme un essai.",items:[
          T('p1','A10',"L'état voulu","Quel état veux-tu pouvoir retrouver (calme, confiance, énergie, concentration) ?","Un seul état à la fois."),
          T('p2','A11',"Un souvenir positif","Quel souvenir agréable où tu as ressenti cet état ? Décris ce que tu voyais, entendais et ressentais dans ton corps.","Un souvenir simple et positif. Si un souvenir difficile apparaît, arrête-toi et passe."),
          T('p3','A12',"Le geste au moment fort","Quel geste fais-tu au moment où l'état est le plus fort (tu le fais chaque fois que le souvenir est vif) ?","Le même geste que dans la partie précédente, ou un autre."),
          R('p4','A13',"Test de l'ancre","Tu déclenches le geste sans penser au souvenir : à quel point l'état revient-il, sur 10 ?","0 = rien ne revient, 10 = l'état revient nettement. Répète 3 à 4 fois le souvenir avec le geste avant de tester."),
          T('p5','A14',"Un second état (facultatif)","Veux-tu associer un second état au même geste (par exemple calme, puis confiance) ? Lequel ?","Seulement si le premier état revient déjà bien.")
        ]},
        {id:'ajust',title:"Ajuster",noNum:true,noCR:true,items:[
          T('a8','A15',"Ce que j'ajuste","Qu'est-ce que tu changes pour le prochain essai (le mot, le geste, le moment) ? Un seul changement à la fois.","Si ça ne marche pas, on change le mot, le geste ou le moment : pas toi.")
        ]}
      ]
    });
  })();
