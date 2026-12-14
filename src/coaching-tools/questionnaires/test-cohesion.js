  /* =====================================================================
     TEST : COHÉSION D'ÉQUIPE (sports collectifs : foot, basket, hand, volley) : rôles, communication, objectifs communs, confiance
     mutuelle, climat. 35 questions de formulation propre à l'appli (pas un questionnaire validé), échelle d'accord 1 à 7, sans texte
     libre, sans score global. Résultat individuel (perception de l'athlète) ; pas de moyenne d'équipe dans l'appli. 10 = point d'appui.
     ===================================================================== */
  (function(){
    var AGR=["pas du tout d'accord","pas d'accord","pas vraiment d'accord","ni oui ni non","plutôt d'accord","d'accord","tout à fait d'accord"];
    var Q=[
      ['c1','role',"Je sais précisément ce que l'équipe attend de moi."],
      ['c2','role',"Je comprends le rôle de chacun de mes coéquipiers."],
      ['c3','role',"Je suis à l'aise avec le rôle qu'on me donne dans l'équipe."],
      ['c4','role',"Il m'arrive de ne pas savoir quoi faire à ma place pendant {{cadre}}.",1],
      ['c5','role',"Mon rôle compte pour l'équipe, même quand je ne suis pas au premier plan."],
      ['c6','role',"Les rôles sont acceptés par tout le monde dans l'équipe."],
      ['c7','comm',"Pendant {{cadre}}, mes coéquipiers et moi nous parlons de façon claire et utile."],
      ['c8','comm',"Je peux dire à un coéquipier ce que je pense sans créer de tension."],
      ['c9','comm',"Je reçois les remarques de mes coéquipiers sans me braquer."],
      ['c10','comm',"Il y a des choses importantes qu'on ne se dit pas dans l'équipe.",1],
      ['c11','comm',"L'équipe sait se parler dans les moments difficiles."],
      ['c12','comm',"Je sais ce qui se passe dans l'équipe : les informations circulent."],
      ['c13','obj',"L'équipe a des objectifs clairs pour la saison."],
      ['c14','obj',"Je partage ces objectifs et je les trouve importants."],
      ['c15','obj',"Mes coéquipiers semblent aussi engagés que moi vers ces objectifs."],
      ['c16','obj',"Chacun tire de son côté plus que pour l'équipe.",1],
      ['c17','obj',"On fait le point ensemble sur ce que l'équipe a réalisé."],
      ['c18','obj',"Je suis prêt à mettre mes objectifs personnels de côté pour ceux de l'équipe."],
      ['c19','conf',"Je peux compter sur mes coéquipiers quand ça se complique."],
      ['c20','conf',"Mes coéquipiers peuvent compter sur moi."],
      ['c21','conf',"Après {{err}}, je sens que l'équipe me soutient."],
      ['c22','conf',"Je me méfie de certains coéquipiers pendant {{cadre}}.",1],
      ['c23','conf',"Pendant {{cadre}}, je fais confiance aux décisions de mes coéquipiers."],
      ['c24','conf',"Dans l'équipe, on ose prendre des risques sans craindre le jugement."],
      ['c25','clim',"Je me sens bien dans cette équipe."],
      ['c26','clim',"L'ambiance est bonne, y compris quand les résultats sont moins bons."],
      ['c27','clim',"Je suis content de retrouver mes coéquipiers."],
      ['c28','clim',"Il y a des clans ou des tensions qui pèsent sur l'équipe.",1],
      ['c29','clim',"Tout le monde est traité avec respect, quel que soit son niveau."],
      ['c30','clim',"Je me sens à ma place dans le groupe."],
      /* Liens en dehors du jeu (5.12.124) : cohésion sociale, à côté de la cohésion autour de la tâche. */
      ['c31','soc',"On passe du temps ensemble en dehors des entraînements et des matchs."],
      ['c32','soc',"Je me sens proche de mes coéquipiers en tant que personnes."],
      ['c33','soc',"Chacun est intégré dans l'équipe, pas seulement ceux qui jouent le plus."],
      ['c34','soc',"L'équipe se divise en petits groupes qui se parlent peu.",1],
      ['c35','soc',"J'aimerais garder le contact avec les membres de l'équipe même en dehors du sport."]
    ];
    var D=[['role','Clarté des rôles','Rôles'],['comm','Communication','Communication'],['obj','Objectifs communs','Objectifs'],['conf','Confiance mutuelle','Confiance'],['clim','Climat du groupe','Climat'],['soc','Liens en dehors du jeu','Liens']];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[6],dim:r[1]};if(r[3])it.inverted=true;return it});
    TM.register({
      id:'cohesion',
      only:['foot','basket','hand','volley'],
      title:"Cohésion d'équipe",
      subtitle:'Rôles, communication, objectifs, confiance, climat, liens',
      description:"35 questions sur la vie de l'équipe : clarté des rôles, communication, objectifs communs, confiance mutuelle, climat du groupe et liens en dehors du jeu.",
      duration:'9 min',
      instructions:"Réponds spontanément, en pensant à ton équipe en ce moment. Il n'y a pas de bonne ou de mauvaise réponse, et tes réponses ne sont pas montrées à tes coéquipiers.",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; les questions formulées à l'envers sont déjà inversées",
      aiContext:"Questionnaire de 35 questions fermées, sans texte libre, sur la cohésion d'équipe perçue par un athlète de sport collectif (clarté des rôles, communication, objectifs communs, confiance mutuelle, climat du groupe, liens en dehors du jeu). Chaque dimension est notée sur 10 avec 10 = point d'appui (les items formulés à l'envers sont déjà inversés). Pas de score global. C'est la perception d'un seul athlète, pas un diagnostic de l'équipe. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Formuler des hypothèses à explorer en séance.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items}]
    });
  })();
