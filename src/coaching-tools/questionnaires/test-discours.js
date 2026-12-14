  /* =====================================================================
     TEST : MON DISCOURS INTERNE (fiche de travail, sans note). Trame de restructuration cognitive inspirée des TCC : situation, émotion, pensée automatique,
     preuves pour et contre, pensée alternative, phrase directive. Texte écrit par l'appli, niveau « À tester », à relire. Outil d'accompagnement : il ne
     pose aucun diagnostic et n'invite pas à nier ce qui est ressenti. Complète la dimension « discours interne » des habiletés mentales (qui évalue),
     ici la personne travaille une situation précise.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint,opt){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:!!opt,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'discours',
      title:{base:"Mon discours interne",cabinet:"Mes pensées automatiques",coach:"Mon discours interne"},
      subtitle:"Situation, pensée, preuves, pensée plus utile",
      description:{base:"Une fiche pour travailler une situation précise : ce que je me dis, ce qui le confirme ou le contredit, ce que je pourrais me dire de plus utile, et ma phrase pour l'action. Pas de note.",
        cabinet:"Une fiche de restructuration des pensées automatiques sur une situation précise : situation, émotion, pensée, preuves pour et contre, pensée alternative. Pas de note.",
        coach:"Une fiche pour travailler une situation précise : ce que je me dis, ce qui le confirme ou le contredit, ce que je pourrais me dire de plus utile. Pas de note."},
      duration:'15 min',
      textOnly:true,
      instructions:"Choisis une situation précise qui t'a fait du mal ou te met sous pression. Réponds avec tes mots, sans te juger. Le but n'est pas de penser positif à tout prix, mais de trouver une pensée plus juste et plus utile.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche de restructuration des pensées automatiques (inspirée des TCC) sur une situation précise, sans note : situation, émotion et intensité, pensée automatique, preuves pour et contre, pensée alternative, phrase directive. Repérer le type de distorsion éventuelle (tout ou rien, catastrophisme, lecture de pensée, généralisation, exigence), vérifier que la pensée alternative est crédible pour la personne et non un slogan, proposer une formulation plus utile. Hypothèses à confirmer ; ni diagnostic, ni injonction.",
      sections:[
        {id:'sit',title:"La situation",items:[
          it('d1','D1',"Situation",{base:"Quelle situation précise (où, quand, avec qui) ?",cabinet:"Quelle situation précise (où, quand, avec qui) ?",coach:"Quelle situation précise (où, quand, avec qui) ?"},"Un moment réel, pas une généralité. Sans nom propre : un repère suffit."),
          it('d2','D2',"Émotion et intensité",{base:"Qu'est-ce que j'ai ressenti, et à quelle intensité (0 à 100) ?",cabinet:"Qu'est-ce que j'ai ressenti, et à quelle intensité (0 à 100) ?",coach:"Qu'est-ce que j'ai ressenti, et à quelle intensité (0 à 100) ?"},"Peur, colère, honte, tristesse, tension… et dans le corps.")]},
        {id:'pens',title:"La pensée",items:[
          it('d3','D3',"Pensée automatique",{base:"Qu'est-ce que je me suis dit à ce moment-là ?",cabinet:"Qu'est-ce que je me suis dit à ce moment-là ?",coach:"Qu'est-ce que je me suis dit à ce moment-là ?"},"Les mots exacts, tels qu'ils sont venus."),
          it('d4','D4',"Ce qui la confirme",{base:"Qu'est-ce qui, dans les faits, va dans le sens de cette pensée ?",cabinet:"Qu'est-ce qui, dans les faits, va dans le sens de cette pensée ?",coach:"Qu'est-ce qui, dans les faits, va dans le sens de cette pensée ?"},"Des faits observables, pas des impressions."),
          it('d5','D5',"Ce qui la contredit",{base:"Qu'est-ce qui, dans les faits, ne va pas dans ce sens ?",cabinet:"Qu'est-ce qui, dans les faits, ne va pas dans ce sens ?",coach:"Qu'est-ce qui, dans les faits, ne va pas dans ce sens ?"},"Des fois où cela s'est passé autrement, ce que je sais faire, ce que d'autres ont dit.")]},
        {id:'alt',title:"Une pensée plus utile",items:[
          it('d6','D6',"Pensée alternative",{base:"Que dirais-je à {{pair}} ou à un ami dans la même situation ?",cabinet:"Que dirais-je à un proche dans la même situation ?",coach:"Que dirais-je à {{pair}} ou à un ami dans la même situation ?"},"Une pensée plus juste et plus utile, que je peux croire (pas un slogan)."),
          it('d7','D7',"Émotion après",{base:"Si je crois un peu cette pensée, comment change mon émotion (0 à 100) ?",cabinet:"Si je crois un peu cette pensée, comment change mon émotion (0 à 100) ?",coach:"Si je crois un peu cette pensée, comment change mon émotion (0 à 100) ?"},"Même une petite baisse compte.",true),
          it('d8','D8',"Ma phrase pour l'action",{base:"Quelle phrase courte me servira la prochaine fois, en action ?",cabinet:"Quelle phrase courte me servira la prochaine fois ?",coach:"Quelle phrase courte me servira la prochaine fois ?"},"Courte, au présent, tournée vers ce que je fais (« un point à la fois », « je respire et je joue »).")]}
      ]
    });
  })();
