  /* =====================================================================
     TEST : MES VALEURS ET MES ATOUTS (fiche écrite en 7 questions, sans note). Reprend le questionnaire « Tes valeurs » de la formation PNP (2.3) :
     six questions pour repérer ses atouts naturels, puis trois valeurs avec des aides. Complète « Place du sport dans mon identité » (qui mesure la connaissance
     de ses valeurs mais ne les fait pas dégager). Validé par Darius le 28/10/2026 : 12 sports + cabinet + coach. Formulations de l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    function P(b,c,k){return {base:b,cabinet:c,coach:k||c}}
    TM.register({
      id:'valeurs',
      title:P("Mes valeurs et mes atouts","Mes valeurs et mes atouts","Mes valeurs et mes atouts"),
      subtitle:"Ce que je fais naturellement bien, et ce qui compte vraiment pour moi",
      description:P("Une fiche en 7 questions pour repérer tes atouts naturels, puis dégager tes trois valeurs les plus importantes. Pas de note.","Une fiche en 7 questions pour repérer tes atouts naturels, puis dégager tes trois valeurs les plus importantes. Pas de note.","Une fiche en 7 questions pour repérer tes atouts naturels de coach, puis dégager tes trois valeurs les plus importantes. Pas de note."),
      duration:'20 à 30 min',
      textOnly:true,
      instructions:"Réponds avec tes mots, sans chercher la bonne réponse. Des exemples précis valent mieux que des généralités. Tu peux laisser une case vide.",
      scoreNote:"Fiche sans note : la lecture se fait sur les réponses écrites, en séance ou par l'analyse IA.",
      aiContext:"Fiche en sept questions sans note : atouts naturels (efficacité sous pression, facilité, compliments reçus, contexte de top niveau, activités absorbantes, réussites trouvées normales) puis trois valeurs. Repérer les thèmes qui reviennent d'une réponse à l'autre, la cohérence entre les atouts décrits et les valeurs choisies, et les valeurs formulées de façon vague. Hypothèses seulement ; pas de diagnostic.",
      sections:[
        {id:'atouts',title:"Mes atouts naturels",items:[
          it('v1','V1',"Calme sous pression",P("Comment je reste efficace là où les autres paniquent ?","Comment je reste efficace là où les autres paniquent ?"),"Une situation précise où tu es resté efficace, et ce que tu as fait."),
          it('v2','V2',"Sans forcer",P("Qu'est-ce que je sais faire sans forcer, sans m'en rendre compte, et qui n'est pas à la portée de tous ?","Qu'est-ce que je sais faire sans forcer, sans m'en rendre compte, et qui n'est pas à la portée de tous ?"),""),
          it('v3','V3',"Compliments reçus",P("Quels compliments je reçois le plus souvent ?","Quels compliments je reçois le plus souvent ?","Quels compliments je reçois le plus souvent de mes athlètes ou de mes collègues ?"),""),
          it('v4','V4',"Au top",P("Dans quel contexte suis-je au top de mes performances ?","Dans quel contexte suis-je au meilleur de moi-même ?","Dans quel contexte suis-je au meilleur de moi-même comme coach ?"),"Où, avec qui, dans quelles conditions."),
          it('v5','V5',"Sans voir le temps passer",P("Quelles activités je fais sans voir le temps passer ?","Quelles activités je fais sans voir le temps passer ?"),""),
          it('v6','V6',"Réussi avec humilité",P("Qu'est-ce que j'ai déjà réussi en trouvant cela normal ?","Qu'est-ce que j'ai déjà réussi en trouvant cela normal ?"),"Une réussite que tu n'as jamais vraiment comptée comme une réussite.")]},
        {id:'valeurs',title:"Mes trois valeurs",items:[
          it('v7','V7',"Mes trois valeurs",P("Quelles sont mes trois valeurs les plus importantes ?","Quelles sont mes trois valeurs les plus importantes ?"),"Aides : ce qui te rend heureux ; un souvenir où tu étais à ta place (valeur respectée) ; un souvenir d'agacement ou de colère (valeur bafouée) ; des personnes que tu admires et les valeurs qu'elles incarnent.")]}
      ]
    });
  })();
