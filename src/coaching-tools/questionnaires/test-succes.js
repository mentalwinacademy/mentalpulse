  /* =====================================================================
     TEST : MA STRATÉGIE DU SUCCÈS (fiche écrite, sans note). « Don Ultime », issue de la PNL (formation PNP 2.5) : décrire trois succès passés en
     cinq temps (déclencheur, préparation, déroulement, bouclage, bénéfices), repérer ce qui revient, écrire le modèle commun, puis l'appliquer à un objectif à venir.
     Validé par Darius le 28/10/2026 : 12 sports + cabinet + coach. Formulations de l'appli, niveau « À tester ». Le temps d'application guidée (yeux fermés,
     lu lentement par le praticien) n'est pas repris ici : il se fait en séance ou dans l'outil Imagerie.
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    function P(b,c,k){return {base:b,cabinet:c,coach:k||c}}
    function succ(n){
      var x=['1','2','3'][n],o=['Premier','Deuxième','Troisième'][n];
      return {id:'s'+x,title:o+" succès",intro:n===0?"Choisis un vrai succès passé : un résultat important pour toi, hors du commun ou qui t'a coûté des efforts. Raconte comment tu y es arrivé.":"Un autre succès, dans un autre moment, avec la même façon de faire en cinq temps.",items:[
        it('c'+x+'0','C'+x+'0',"Quoi et pourquoi",P("Quel est ce succès, pourquoi il compte pour moi et en quoi est-il exceptionnel ?","Quel est ce succès, pourquoi il compte pour moi et en quoi est-il exceptionnel ?"),""),
        it('c'+x+'1','C'+x+'1',"Déclencheur",P("Qu'est-ce qui m'a fait décider de me lancer ?","Qu'est-ce qui m'a fait décider de me lancer ?"),"Le moment de la décision : ce que tu as vu, entendu, ressenti."),
        it('c'+x+'2','C'+x+'2',"Préparation",P("Comment j'ai organisé mon lancement ?","Comment j'ai organisé mon lancement ?"),"Ce que tu as préparé, avec qui, dans quel ordre."),
        it('c'+x+'3','C'+x+'3',"Déroulement",P("Comment j'ai vécu l'action pendant qu'elle se déroulait ?","Comment j'ai vécu l'action pendant qu'elle se déroulait ?"),"Pensées, sensations, manière d'avancer."),
        it('c'+x+'4','C'+x+'4',"Bouclage",P("À quoi j'ai su que c'était fini et réussi ?","À quoi j'ai su que c'était fini et réussi ?"),"Tes critères de fin et de réussite."),
        it('c'+x+'5','C'+x+'5',"Bénéfices",P("Qu'est-ce que ce succès m'a apporté (matériel, relationnel, intellectuel, personnel) ?","Qu'est-ce que ce succès m'a apporté (matériel, relationnel, intellectuel, personnel) ?"),"")]}
    }
    TM.register({
      id:'succes',
      title:P("Ma stratégie du succès","Ma stratégie du succès","Ma stratégie du succès"),
      subtitle:"Comment je m'y prends quand je réussis",
      description:P("Une fiche pour décrire trois de tes succès passés en cinq temps, repérer ce qu'ils ont en commun, écrire ta façon de réussir, puis l'appliquer à un objectif à venir. Pas de note.","Une fiche pour décrire trois de tes succès passés en cinq temps, repérer ce qu'ils ont en commun, écrire ta façon de réussir, puis l'appliquer à un objectif à venir. Pas de note.","Une fiche pour décrire trois de tes succès passés en cinq temps, repérer ce qu'ils ont en commun, écrire ta façon de réussir, puis l'appliquer à un objectif à venir. Pas de note."),
      duration:'40 à 60 min',
      textOnly:true,
      instructions:"Prends trois succès passés, de préférence dans des domaines différents. Décris chacun dans le même ordre : déclencheur, préparation, déroulement, bouclage, bénéfices. Puis compare. Tu peux faire la fiche en deux fois. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche en cinq temps sur trois succès passés (déclencheur, préparation, déroulement, bouclage, bénéfices), puis points communs, modèle commun et application à un objectif futur. Repérer ce qui revient d'un succès à l'autre, la précision des étapes, la cohérence du modèle commun avec les récits et son réalisme pour l'objectif visé. Hypothèses seulement ; ne rien promettre sur le résultat.",
      sections:[succ(0),succ(1),succ(2),
        {id:'modele',title:"Mon modèle de réussite",intro:"Compare tes trois succès étape par étape.",items:[
          it('cm1','CM1',"Ce qui revient",P("Qu'est-ce qui revient dans les trois succès, étape par étape ?","Qu'est-ce qui revient dans les trois succès, étape par étape ?"),"Des phrases courtes, concrètes, générales."),
          it('cm2','CM2',"Mon modèle en quelques phrases",P("Mon processus pour réussir : j'écris mon modèle commun.","Mon processus pour réussir : j'écris mon modèle commun."),"Déclencheur, préparation, déroulement, bouclage."),
          it('cm3','CM3',"Ce que je corrige",P("Ce modèle me ressemble-t-il ? Qu'est-ce que j'ajuste ?","Ce modèle me ressemble-t-il ? Qu'est-ce que j'ajuste ?"),"")]},
        {id:'appli',title:"Mon prochain objectif",items:[
          it('cm4','CM4',"L'objectif",P("Quel objectif à venir j'applique ce modèle ?","Quel objectif à venir j'applique ce modèle ?"),""),
          it('cm5','CM5',"Mon plan",P("Comment j'applique chaque étape à cet objectif ?","Comment j'applique chaque étape à cet objectif ?"),"Une phrase par étape : déclencheur, préparation, déroulement, bouclage."),
          it('cm6','CM6',"Mon Don Ultime",P("Ma façon de réussir, en une phrase courte.","Ma façon de réussir, en une phrase courte."),"Tu peux aussi la dessiner.")]}
      ]
    });
  })();
