  /* =====================================================================
     TEST : DÉCIDER SOUS PRESSION (fiche de travail en 6 étapes, sans note). Faits, options, risques, décision, exécution, contrôle : démarche de
     décision en environnement incertain inspirée de la gestion des équipages en aviation (Hörmann, 1995, de mémoire), appliquée à une décision de
     match, de saison, de projet ou de groupe. Une version rapide (quelques secondes, temps mort) et une version longue (préparation). Validé par Darius le
     28/10/2026 : fiche sans note, 12 sports + cabinet, pas de coach ni de parent. Formulations écrites par l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    TM.register({
      id:'decider',
      title:{base:"Décider sous pression",cabinet:"Décider sous pression"},
      subtitle:"Six étapes pour choisir quand tout va vite",
      description:{base:"Une fiche en 6 étapes pour décider quand la situation est incertaine : faits, options, risques, décision, exécution, contrôle. Version rapide pour un temps mort, version longue pour préparer {{cadre}} ou une saison. Pas de note.",
        cabinet:"Une fiche en 6 étapes pour décider quand la situation est incertaine : faits, options, risques, décision, exécution, contrôle. Version rapide pour un moment tendu, version longue pour préparer une échéance. Pas de note."},
      duration:'10 à 20 min',
      textOnly:true,
      instructions:"Pense à une décision précise que tu dois prendre. Remplis les étapes dans l'ordre, avec des mots courts. En situation réelle, tu peux ne garder qu'un mot par étape : c'est la version rapide. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche de décision en six étapes (faits, options, risques, décision, exécution, contrôle), sans note. Repérer si les faits sont séparés des jugements, si plusieurs options réalistes ont été listées, si les risques sont regardés pour chacune, si la décision a été prise après avoir écouté les autres, si l'exécution est précise (qui, quand) et si un contrôle est prévu. Hypothèses seulement, pas de consigne technique sur le geste.",
      sections:[
        {id:'situation',title:"La décision",items:[
          it('d1','D1',"La décision",{base:"Quelle décision dois-je prendre, et dans combien de temps ?",cabinet:"Quelle décision dois-je prendre, et dans combien de temps ?"},"Une décision précise, par exemple : « changer de stratégie en cours de {{cadre}} » ou « choisir entre deux projets ».")]},
        {id:'analyse',title:"Comprendre avant de choisir",items:[
          it('d2','D2',"Les faits",{base:"Qu'est-ce que je sais vraiment ? Qui, quoi, où, quand, combien, pourquoi ?",cabinet:"Qu'est-ce que je sais vraiment ? Qui, quoi, où, quand, combien, pourquoi ?"},"Des faits seulement, sans jugement, jusqu'à six, de plusieurs sources si possible. Ce que je suppose est écrit à part."),
          it('d3','D3',"Les options",{base:"Quelles sont toutes les options réalistes ?",cabinet:"Quelles sont toutes les options réalistes ?"},"Liste-les toutes avant d'en juger une, en demandant aux personnes concernées ce qu'elles voient."),
          it('d4','D4',"Les risques",{base:"Pour chaque option, quels avantages et quels inconvénients ?",cabinet:"Pour chaque option, quels avantages et quels inconvénients ?"},"Ce que je gagne, ce que je risque, ce qui est réversible.")]},
        {id:'action',title:"Choisir et agir",items:[
          it('d5','D5',"La décision",{base:"Quelle option je choisis, et qui ai-je écouté avant ?",cabinet:"Quelle option je choisis, et qui ai-je écouté avant ?"},"Écoute d'abord les autres, laisse la personne la plus discrète parler en premier, surveille ton ego, puis assume ton choix."),
          it('d6','D6',"L'exécution",{base:"Qui fait quoi, pour quand, et comment je vérifie que c'est fait ?",cabinet:"Qui fait quoi, pour quand, et comment je vérifie que c'est fait ?"},"Réparties selon les compétences : une personne, une échéance, un oui ou un non."),
          it('d7','D7',"Le contrôle",{base:"Cette option reste-t-elle la meilleure ? Qu'est-ce qui me ferait revenir aux faits ?",cabinet:"Cette option reste-t-elle la meilleure ? Qu'est-ce qui me ferait revenir aux faits ?"},"Si la situation n'est plus sous contrôle, on reprend à l'étape 1.")]}
      ]
    });
  })();
