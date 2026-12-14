  /* =====================================================================
     TEST : RELATION AVEC L'ENTRAÎNEUR (jeton {{coach}} : mon entraîneur / mon prof au golf et au tennis / mon accompagnant au cabinet) :
     confiance et respect, communication, clarté des attentes, retours reçus, soutien, engagement dans la relation (v26 à v29, 5.12.124). 29 questions de formulation propre à l'appli
     (pas un questionnaire validé), échelle d'accord 1 à 7, sans texte libre, sans score global. Perception de l'athlète uniquement.
     10 = point d'appui ; items inversés déjà retournés. Ordre entrelacé : les dimensions ne sont montrées que dans les résultats.
     ===================================================================== */
  (function(){
    var AGR=["pas du tout d'accord","pas d'accord","pas vraiment d'accord","ni oui ni non","plutôt d'accord","d'accord","tout à fait d'accord"];
    /* [id, dimension, texte, texte cabinet (ou null), inversé] */
    var Q=[
      ['v1','conf',"Je fais confiance à {{coach}} pour m'aider à progresser.",null],
      ['v2','conf',"Je me sens respecté par {{coach}}.",null],
      ['v3','conf',"Je pense que {{coach}} connaît bien mes points forts.",null],
      ['v4','conf',"Je me méfie des décisions de {{coach}} me concernant.",null,1],
      ['v5','conf',"Je peux compter sur {{coach}} dans les moments difficiles.",null],
      ['v6','comm',"Je peux dire à {{coach}} ce que je pense, même quand ce n'est pas facile.",null],
      ['v7','comm',"Je me sens écouté quand je m'exprime auprès de {{coach}}.",null],
      ['v8','comm',"Je garde pour moi des choses importantes que je n'ose pas dire à {{coach}}.",null,1],
      ['v9','comm',"Nos échanges sont clairs et sans malentendu.",null],
      ['v10','comm',"Je pose des questions quand je ne comprends pas ce qu'on me demande.",null],
      ['v11','attentes',"Je sais ce que {{coach}} attend de moi.",null],
      ['v12','attentes',"Je comprends pourquoi {{coach}} fait certains choix me concernant (plan, rôle, programme).","Je comprends pourquoi {{coach}} fait certains choix me concernant (plan, exercices, rythme)."],
      ['v13','attentes',"Je suis souvent surpris par les décisions de {{coach}} me concernant.",null,1],
      ['v14','attentes',"Les objectifs fixés ensemble sont clairs.",null],
      ['v15','attentes',"Les exigences de {{coach}} sont adaptées à mon niveau et à ma situation.","Les exigences de {{coach}} sont adaptées à ma situation."],
      ['v16','retours',"Les retours de {{coach}} m'aident à progresser.",null],
      ['v17','retours',"Je reçois des retours précis, pas seulement des remarques générales.",null],
      ['v18','retours',"Les critiques de {{coach}} me découragent plus qu'elles ne m'aident.",null,1],
      ['v19','retours',"Je reçois aussi des encouragements quand je fais bien.",null],
      ['v20','retours',"Je peux entendre une critique sans me braquer.",null],
      ['v21','soutien',"Je sens que {{coach}} s'intéresse à moi en tant que personne, pas seulement à mes résultats.",null],
      ['v22','soutien',"Je me sens soutenu par {{coach}} après {{err}}.",null],
      ['v23','soutien',"J'ai l'impression d'être moins important que d'autres aux yeux de {{coach}}.",null,1],
      ['v24','soutien',"Je sens que {{coach}} croit en moi.",null],
      ['v25','soutien',"Je suis à l'aise pour parler à {{coach}} de ma vie en dehors de ma pratique (fatigue, école, travail, famille).",null]
    ];
    /* Engagement dans la relation (5.12.124) : ajoutés après les 25 premières, sans changer leur numéro. */
    var ENG=[
      ['v26','eng',"J'ai envie de continuer à travailler avec {{coach}}.",null],
      ['v27','eng',"Je m'investis pour que notre collaboration fonctionne.",null],
      ['v28','eng',"Je sens que {{coach}} et moi travaillons dans le même sens.",null],
      ['v29','eng',"J'ai déjà pensé à arrêter de travailler avec {{coach}} à cause de notre relation.",null,1]
    ];
    var ids=['conf','comm','attentes','retours','soutien'],by={};Q.forEach(function(r){(by[r[1]]=by[r[1]]||[]).push(r)});
    var mixed=[];for(var i=0;i<5;i++)ids.forEach(function(d){mixed.push(by[d][i])});mixed=mixed.concat(ENG);
    var D=[['conf','Confiance et respect','Confiance'],['comm','Communication','Communication'],['attentes','Clarté des attentes','Attentes'],['retours','Retours reçus','Retours'],['soutien','Soutien et considération','Soutien'],['eng','Engagement dans la relation','Engagement']];
    var items=mixed.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[3]?{base:r[2],cabinet:r[3], coach: r[3]}:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[6],dim:r[1]};if(r[4])it.inverted=true;return it});
    TM.register({
      id:'relationcoach',
      title:"Relation avec {{coach}}",
      subtitle:'Confiance, communication, attentes, retours, soutien, engagement',
      description:"29 questions sur ta relation avec {{coach}} : confiance et respect, communication, clarté des attentes, retours reçus, soutien et engagement dans la relation.",
      duration:'7 min',
      instructions:"Réponds spontanément, en pensant à ta relation actuelle. Il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; les questions formulées à l'envers sont déjà inversées",
      aiContext:"Questionnaire de 29 questions fermées, sans texte libre, sur la relation perçue par l'athlète avec son entraîneur (ou son prof, ou son accompagnant au cabinet) : confiance et respect, communication, clarté des attentes, retours reçus, soutien et considération, engagement dans la relation (envie de continuer, investissement, même sens, pensée d'arrêter ; la dernière est inversée). Chaque dimension est notée sur 10 avec 10 = point d'appui (les items formulés à l'envers sont déjà inversés). Pas de score global. C'est la perception d'un seul athlète : ne porter aucun jugement sur l'entraîneur ni sur la qualité de son travail. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items},
        {id:'w1',noNum:true,noCR:true,title:"Pour finir",intro:"Si tu veux, dis-le avec tes mots. Tu peux laisser la case vide.",items:[
          {id:'rw1',code:'W1',label:'Un changement qui m\'aiderait',short:'Changement',unscored:true,noScale:true,textOptional:true,prompt:"Une chose que {{coach}} pourrait changer pour m'aider davantage.",textPlaceholder:'Ta réponse…'}]}]
    });
  })();
