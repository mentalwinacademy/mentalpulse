  /* =====================================================================
     TEST : MES 5 LEVIERS POUR LE PROCHAIN MATCH (fiche écrite la veille, sans note, 10 minutes). Cinq réponses écrites : un objectif simple
     et sous contrôle, un engagement sur les points clés des moments tendus, ce que la personne laisse agir, ce à quoi elle s'accroche, un mantra.
     Complète « Préparation à la compétition » (25 à 40 min, avec notes) : ici une fiche courte à glisser dans le sac. Validé par Darius le 28/10/2026
     (nouveau test court, 12 sports + cabinet, pas de coach ni de parent). Formulations et exemples écrits par l'appli (rien repris de la formation
     PNP), niveau « À tester », exemples par famille à relire par Darius. Aucune note, lecture sur les réponses écrites.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'leviers',
      title:{base:"Mes 5 leviers pour {{cadre}}",cabinet:"Mes 5 leviers pour mon échéance"},
      subtitle:"Une fiche courte à remplir la veille",
      description:{base:"Cinq questions pour préparer la veille : mon objectif, mes points clés, ce que je laisse agir, ce à quoi je m'accroche et mon mantra. Pas de note, une page à garder avec toi.",
        cabinet:"Cinq questions pour préparer la veille d'une échéance : mon objectif, mes points clés, ce que je laisse agir, ce à quoi je m'accroche et mon mantra. Pas de note, une page à garder avec toi."},
      duration:'10 min',
      textOnly:true,
      instructions:{base:"Réponds à chaque question avec des mots simples, en une ou deux phrases. Il n'y a pas de bonne réponse : ce qui compte, c'est que tu puisses les relire juste avant {{cadre}}.",
        cabinet:"Réponds à chaque question avec des mots simples, en une ou deux phrases. Il n'y a pas de bonne réponse : ce qui compte, c'est que tu puisses les relire juste avant ton échéance."},
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche courte de préparation de la veille, sans note, en cinq réponses écrites : objectif personnel (simple, positif, mesurable, sous contrôle), engagement sur les points clés des moments tendus, ce que la personne laisse agir, ce à quoi elle s'accroche quand c'est dur, mantra. Repérer si l'objectif dépend de la personne ou du résultat, si les engagements sont précis et réalisables, si le mantra relie les quatre autres réponses. Formuler des hypothèses, aucun jugement ni conseil technique sur le geste.",
      sections:[
        {id:'veille',title:{base:"Ma préparation",cabinet:"Ma préparation"},items:[
          it('l1','L1',"Mon objectif",
            {base:"Quel est mon objectif pour {{cadre}} ?",cabinet:"Quel est mon objectif pour cette échéance ?"},
            {base:"Simple, positif, mesurable et qui dépend de toi, pas seulement du résultat final. Par exemple : « je reste concentré sur ma tâche à chaque action ».",
             collectif:"Simple, positif, mesurable et qui dépend de toi, pas seulement du score. Par exemple : « je communique à voix haute à chaque phase de jeu ».",
             raquette:"Simple, positif, mesurable et qui dépend de toi, pas seulement du résultat. Par exemple : « je prends mon temps entre deux points ».",
             combat:"Simple, positif, mesurable et qui dépend de toi, pas seulement de l'issue. Par exemple : « je garde mon rythme sur chaque reprise ».",
             precision:"Simple, positif, mesurable et qui dépend de toi, pas seulement du score. Par exemple : « je déroule ma routine avant chaque coup ».",
             endurance:"Simple, positif, mesurable et qui dépend de toi, pas seulement du classement. Par exemple : « je tiens mon allure sur les premiers kilomètres ».",
             cabinet:"Simple, positif, mesurable et qui dépend de toi, pas seulement du résultat. Par exemple : « je dis mon message principal dès le début »."}),
          it('l2','L2',"Mes points clés",
            {base:"Dans les moments tendus ou décisifs, à quoi est-ce que je m'engage ?",cabinet:"Dans les moments tendus ou décisifs, à quoi est-ce que je m'engage ?"},
            {base:"Choisis à l'avance un point fort sur lequel t'appuyer quand la pression monte. Écris : « Dans les moments clés, je m'engage à… »."}),
          it('l3','L3',"Ce que je laisse agir",
            {base:"Quelle pensée, quelle attitude ou quel comportement est-ce que je laisse partir sans m'y accrocher ?",cabinet:"Quelle pensée, quelle attitude ou quel comportement est-ce que je laisse partir sans m'y accrocher ?"},
            {base:"Ce qui te parasite d'habitude : juger tes actions, regarder le score, te comparer. Écris : « Si cette pensée arrive, je la laisse passer et je reviens à… »."}),
          it('l4','L4',"Ce à quoi je m'accroche",
            {base:"Sur quel aspect est-ce que je flanche d'habitude quand c'est dur, et à quoi je m'accroche cette fois ?",cabinet:"Sur quel aspect est-ce que je flanche d'habitude quand c'est dur, et à quoi je m'accroche cette fois ?"},
            {base:"Un seul aspect, concret : l'engagement, la régularité, un geste de récupération. Écris : « Cette fois, je m'accroche à… »."}),
          it('l5','L5',"Mon mantra",
            {base:"Quelle phrase courte et positive me rappelle mes quatre réponses ?",cabinet:"Quelle phrase courte et positive me rappelle mes quatre réponses ?"},
            {base:"Quelques mots, au présent, que tu peux te dire sans effort. Relis-les avant {{cadre}}.",cabinet:"Quelques mots, au présent, que tu peux te dire sans effort. Relis-les avant ton échéance."})]}
      ]
    });
  })();
