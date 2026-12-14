  /* =====================================================================
     TEST : RETOUR DE BLESSURE (12 sports + variante cabinet « reprise après un arrêt ») : confiance dans le corps, peur de la rechute,
     patience et motivation, soutien de l'entourage, identité. 29 à 30 questions de formulation propre à l'appli (pas un questionnaire validé),
     échelle d'accord 1 à 7, sans texte libre, sans score global. Ne remplace pas l'avis du kinésithérapeute ou du médecin.
     10 = point d'appui (les items formulés à l'envers sont inversés). Ordre entrelacé : les dimensions ne sont montrées que dans les résultats.
     ===================================================================== */
  (function(){
    var AGR=["pas du tout d'accord","pas d'accord","pas vraiment d'accord","ni oui ni non","plutôt d'accord","d'accord","tout à fait d'accord"];
    /* [id, dimension, texte, texte cabinet (ou null), inversé] */
    var Q=[
      ['r1','corps',"Je fais confiance à mon corps pour supporter la reprise.",null],
      ['r2','corps',"Je me sens capable de retrouver mon niveau d'avant.","Je me sens capable de retrouver mon rythme d'avant."],
      ['r3','corps',"Je me sens fragile quand je sollicite la zone concernée.",null,1],
      ['r4','corps',"Je sais distinguer une sensation normale d'une vraie alerte de mon corps.",null],
      ['r5','corps',"Je me sens prêt à reprendre de façon progressive.",null],
      ['r6','peur',"J'ai peur de me blesser à nouveau en reprenant.",null,1],
      ['r7','peur',"Je retiens mes gestes ou mes efforts par crainte de la rechute.",null,1],
      ['r8','peur',"Quand je pense à la reprise, je ressens plutôt de la confiance que de la peur.",null],
      ['r9','peur',"Je pense souvent à ma blessure pendant {{cadre}} ou à l'entraînement.","Je pense souvent à ma blessure ou à mon arrêt quand je reprends mes activités.",1],
      ['r10','peur',"J'arrive à mettre de côté la peur de la rechute quand je m'engage dans une action.",null],
      ['r11','motiv',"Je suis motivé pour suivre ma rééducation ou mon programme de reprise.",null],
      ['r12','motiv',"J'accepte de reprendre par étapes, même si c'est plus lent que je le voudrais.",null],
      ['r13','motiv',"Je suis impatient et j'ai envie de brûler les étapes.",null,1],
      ['r14','motiv',"Je me fixe de petits objectifs pour chaque étape de la reprise.",null],
      ['r15','motiv',"Je garde le moral quand les progrès sont lents.",null],
      ['r16','soutien',"Mon entourage (famille, amis) me soutient dans cette période.",null],
      ['r17','soutien',"{{Pairs}} et mon encadrement comprennent ce que je traverse.","Mes proches comprennent ce que je traverse."],
      ['r18','soutien',"Je peux parler ouvertement de mes inquiétudes à quelqu'un.",null],
      ['r19','soutien',"Je me sens mis à l'écart ou oublié pendant mon arrêt.",null,1],
      ['r20','soutien',"Je sais vers qui me tourner (médecin, kinésithérapeute, accompagnant) si j'ai un doute.",null],
      ['r21','ident',"Sans pouvoir pratiquer mon sport, j'ai l'impression de perdre une part de moi.","Sans pouvoir faire ce qui comptait pour moi, j'ai l'impression de perdre une part de moi.",1],
      ['r22','ident',"Je trouve d'autres sources de fierté pendant mon arrêt.",null],
      ['r23','ident',"Je reste en lien avec mon sport pendant mon arrêt (séances, observation, contact avec {{pairs}}).","Je reste en lien avec ce qui compte pour moi pendant mon arrêt."],
      ['r24','ident',"Mon arrêt me fait douter de ma valeur.",null,1],
      ['r25','ident',"Je me vois reprendre et progresser dans les mois à venir.",null],
      /* 1.53 : trois items « émotions / risque perçu / confiance » inspirés des domaines de l'ACL-RSI (formulations propres à l'appli, pas l'outil) et deux items de confiance dans les gestes exigeants */
      ['r26','peur',"Penser à ma reprise me rend nerveux.",null,1],
      ['r27','peur',"Je pense qu'il est probable que je me blesse de nouveau.",null,1],
      ['r28','peur',"J'ai peur que mon corps me lâche au moment où j'en aurai le plus besoin.",null,1],
      ['r29','corps',{base:"Je me sens prêt à reprendre les gestes les plus exigeants de mon sport.",collectif:"Je me sens prêt à reprendre les gestes les plus exigeants : sauts, réceptions, changements de direction.",combat:"Je me sens prêt à reprendre les gestes les plus exigeants : coups reçus, projections, déplacements rapides.",raquette:"Je me sens prêt à reprendre les gestes les plus exigeants : appuis, fentes, services.",precision:"Je me sens prêt à reprendre les gestes les plus exigeants : rotations complètes et positions tenues longtemps.",endurance:"Je me sens prêt à reprendre les gestes les plus exigeants : allure soutenue, volume, impacts répétés."},"Je me sens prêt à reprendre les activités les plus exigeantes.",null],
      ['r30','corps',"Je me sens prêt à affronter un contact ou un duel sans retenir mon geste.",null,null,['collectif','combat']]
    ];
    var ids=['corps','peur','motiv','soutien','ident'],by={};Q.forEach(function(r){(by[r[1]]=by[r[1]]||[]).push(r)});
    var mixed=[];for(var i=0;i<8;i++)ids.forEach(function(d){if(by[d][i]&&!by[d][i][5])mixed.push(by[d][i])});
    Q.filter(function(r){return r[5]}).forEach(function(r){mixed.push(r)});
    var D=[['corps','Confiance dans mon corps','Corps'],['peur','Peur de la rechute','Peur'],['motiv','Patience et motivation','Patience'],['soutien','Soutien de l\'entourage','Soutien'],['ident','Identité et estime de soi','Identité']];
    var items=mixed.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:(typeof r[2]==='object')?Object.assign({},r[2],{cabinet:r[3],coach:r[3]}):(r[3]?{base:r[2],cabinet:r[3], coach: r[3]}:r[2]),hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[6],dim:r[1]};if(r[4])it.inverted=true;if(r[5])it.onlyFor=r[5];return it});
    TM.register({
      id:'blessure',
      title:{base:"Retour de blessure",cabinet:"Reprise après un arrêt", coach: "Reprise après un arrêt"},
      subtitle:{base:'Confiance, peur de la rechute, patience, soutien, identité',cabinet:'Confiance, peur, patience, soutien, estime de soi', coach: 'Confiance, peur, patience, soutien, estime de soi'},
      description:{base:"Environ 30 questions pour faire le point sur le retour après une blessure : confiance dans le corps, peur de la rechute, patience, soutien de l'entourage et image de soi.",cabinet:"Environ 30 questions pour faire le point sur la reprise après un arrêt (blessure, maladie, période difficile) : confiance dans le corps, peur, patience, soutien et estime de soi.", coach: "Environ 30 questions pour faire le point sur la reprise après un arrêt (blessure, maladie, période difficile) : confiance dans le corps, peur, patience, soutien et estime de soi."},
      duration:'7 min',
      instructions:"Réponds spontanément, en pensant à ta situation en ce moment. Il n'y a pas de bonne ou de mauvaise réponse. Ce questionnaire ne remplace pas l'avis de ton médecin ou de ton kinésithérapeute.",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; les questions formulées à l'envers sont déjà inversées",
      aiContext:"Questionnaire de 29 à 30 questions fermées, sans texte libre, sur le retour après une blessure ou un arrêt (confiance dans le corps, peur de la rechute, patience et motivation, soutien de l'entourage, identité et estime de soi). Chaque dimension est notée sur 10 avec 10 = point d'appui (les items formulés à l'envers sont déjà inversés). Pas de score global. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Ne pas évaluer l'état physique ni la guérison : orienter vers le kinésithérapeute ou le médecin pour tout ce qui est physique. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'ctx',noNum:true,title:"Ma blessure",intro:"Pour situer ta reprise et comparer tes passations. Tu peux laisser une case vide.",items:[
        {id:'bx1',code:'0a',label:'Blessure',short:'Blessure',unscored:true,noScale:true,textOptional:true,prompt:"Quelle est ta blessure (zone, type) et à quelle date s'est-elle produite ?",textPlaceholder:'Ta réponse…'},
        {id:'bx2',code:'0b',label:'Phase de reprise',short:'Phase',unscored:true,noScale:true,textOptional:true,prompt:"Où en es-tu : repos, rééducation, reprise individuelle, reprise collective, retour en compétition ?",textPlaceholder:'Ta réponse…'},
        {id:'bx3',code:'0c',label:'Avis médical',short:'Avis médical',unscored:true,noScale:true,textOptional:true,prompt:"Ce que ton médecin ou ton kinésithérapeute t'a dit sur la reprise (la décision de reprendre leur revient).",textPlaceholder:'Ta réponse…'}]},
        {id:'p1',title:'Questions',intro:"Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items}]
    });
  })();
