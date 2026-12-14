  /* =====================================================================
     TEST : MA ROUTINE (constructeur, sans note). Fiche de travail pour écrire sa routine avant, pendant et après l'effort ou l'échéance :
     déclencheur, respiration, geste, mot, image ; recentrage après une erreur ou une pause ; clôture après coup. Trame écrite par l'appli à partir
     des routines de performance de la littérature (pré-performance, entre deux actions, post-performance), niveau « À tester », à relire.
     Ne remplace pas « Mes outils mentaux » (qui évalue ce que la personne utilise déjà) : ici elle construit et écrit sa routine.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'routine',
      title:{base:"Ma routine",cabinet:"Ma routine de préparation",coach:"Ma routine de préparation"},
      subtitle:"Avant, pendant, après : écrire sa routine",
      description:{base:"Une fiche pour construire sa routine : avant l'effort (respiration, geste, mot, image), pendant (recentrage après une erreur ou une pause) et après (clôture et enseignements). Pas de note.",
        cabinet:"Une fiche pour construire sa routine : avant l'échéance (respiration, geste, mot, image), pendant (recentrage) et après (clôture). Pas de note.",
        coach:"Une fiche pour construire sa routine : avant l'échéance (respiration, geste, mot, image), pendant (recentrage) et après (clôture). Pas de note."},
      duration:'15 min',
      textOnly:true,
      instructions:"Réponds avec tes mots, de façon courte et concrète. Une routine doit pouvoir se faire en quelques secondes à quelques minutes, au même ordre chaque fois. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche de construction d'une routine en trois temps (avant, pendant, après), sans note. Reformuler la routine en une séquence courte et ordonnée, repérer ce qui manque (déclencheur, respiration, geste, mot, image), signaler ce qui est trop long ou trop dépendant d'un résultat. Hypothèses, pas de prescription.",
      sections:[
        {id:'avant',title:{base:"Avant l'effort",cabinet:"Avant l'échéance",coach:"Avant l'échéance"},intro:"Ce que tu fais juste avant de commencer, toujours dans le même ordre.",items:[
          it('r1','R1',"Déclencheur",{base:"À quel moment précis ma routine commence-t-elle ?",cabinet:"À quel moment précis ma routine commence-t-elle ?",coach:"À quel moment précis ma routine commence-t-elle ?"},"Un moment repérable : {{exrout}}."),
          it('r2','R2',"Respiration",{base:"Quelle respiration je fais pour réguler mon activation ?",cabinet:"Quelle respiration je fais pour me réguler ?",coach:"Quelle respiration je fais pour me réguler ?"},"Lente pour calmer, plus dynamique pour monter en énergie. Combien de respirations ?"),
          it('r3','R3',"Geste",{base:"Quel geste simple je fais pour m'ancrer dans mon corps ?",cabinet:"Quel geste simple je fais pour m'ancrer ?",coach:"Quel geste simple je fais pour m'ancrer ?"},"Un geste discret : {{exgest}}."),
          it('r4','R4',"Mot ou phrase",{base:"Quel mot ou quelle phrase je me dis pour me centrer sur l'action ?",cabinet:"Quel mot ou quelle phrase je me dis pour me centrer ?",coach:"Quel mot ou quelle phrase je me dis pour me centrer ?"},"Court, au présent, tourné vers l'action et non vers le résultat."),
          it('r5','R5',"Image",{base:"Quelle image je vois juste avant d'agir ?",cabinet:"Quelle image je vois juste avant d'agir ?",coach:"Quelle image je vois juste avant d'agir ?"},"Le geste réussi, le premier moment, ma posture."),
          it('r6','R6',"Ma routine en une séquence",{base:"Ma routine complète, dans l'ordre, en une phrase.",cabinet:"Ma routine complète, dans l'ordre, en une phrase.",coach:"Ma routine complète, dans l'ordre, en une phrase."},"Exemple : je pose mes pieds, je respire trois fois, je dis « un point à la fois », je vois {{dep}}.")]},
        {id:'pendant',title:{base:"Pendant : entre deux actions",cabinet:"Pendant : recentrage",coach:"Pendant : recentrage"},intro:"Pour évacuer une frustration ou une erreur et revenir à l'action suivante.",items:[
          it('r7','R7',"Ce qui me fait décrocher",{base:"Qu'est-ce qui me fait perdre mon fil pendant l'effort ?",cabinet:"Qu'est-ce qui me fait perdre mon fil en cours de route ?",coach:"Qu'est-ce qui me fait perdre mon fil en cours de route ?"},"Une erreur, une décision, {{opp}}, un public, une pensée."),
          it('r8','R8',"Mon signal d'arrêt",{base:"Quel signal me dit « stop, je recentre » ?",cabinet:"Quel signal me dit « stop, je recentre » ?",coach:"Quel signal me dit « stop, je recentre » ?"},"Un geste, un mot, un regard sur un repère."),
          it('r9','R9',"Mon recentrage en trois temps",{base:"Comment je laisse partir l'erreur et je reviens à l'action suivante ?",cabinet:"Comment je laisse partir ce qui vient de se passer et je reviens à l'action suivante ?",coach:"Comment je laisse partir ce qui vient de se passer et je reviens à l'action suivante ?"},"Par exemple : je respire une fois, je lâche (geste), je me dis la consigne suivante.")]},
        {id:'apres',title:{base:"Après : clôture",cabinet:"Après : clôture",coach:"Après : clôture"},intro:"Pour fermer le moment et en tirer ce qui est utile sans te juger à chaud.",items:[
          it('r10','R10',"Mon rituel de clôture",{base:"Que fais-je juste après pour fermer l'effort ?",cabinet:"Que fais-je juste après pour fermer ce moment ?",coach:"Que fais-je juste après pour fermer ce moment ?"},"Se poser, boire, respirer, parler à quelqu'un, noter à chaud sans se juger."),
          it('r11','R11',"Ce que je retiens",{base:"Trois faits objectifs et un point à ajuster.",cabinet:"Trois faits objectifs et un point à ajuster.",coach:"Trois faits objectifs et un point à ajuster."},"Des faits, pas des jugements : ce qui a marché, ce que je change pour la prochaine fois."),
          it('r12','R12',"Ce que je laisse",{base:"Qu'est-ce que je laisse derrière moi avant de passer à autre chose ?",cabinet:"Qu'est-ce que je laisse derrière moi avant de passer à autre chose ?",coach:"Qu'est-ce que je laisse derrière moi avant de passer à autre chose ?"},"Une émotion, une erreur, un commentaire.")]}
      ]
    });
  })();
