  /* =====================================================================
     TEST : ANXIÉTÉ AVANT L'ÉCHÉANCE (20 affirmations, 4 dimensions, 1 à 4 ; état du moment, à refaire avant chaque échéance, version « état » de l'anxiété-trait du test STAI sans en reprendre les items). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius. {{coach}} dans a3. Lecture croisée : tension du corps forte avec bonne confiance = activation à canaliser.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["a1","cog","Je m'inquiète de ce qui pourrait mal se passer.",1],
      ["a2","cog","Je me répète des pensées négatives sur ma performance.",1],
      ["a3","cog","J'ai peur de décevoir (mon entourage, {{coach}}, moi-même).",1],
      ["a4","cog","Je pense tout le temps à ce qui m'attend.",1],
      ["a5","som","Mon cœur bat plus vite que d'habitude.",1],
      ["a6","som","Mes muscles sont tendus.",1],
      ["a7","som","J'ai l'estomac noué ou des nausées.",1],
      ["a8","som","J'ai du mal à rester en place.",1],
      ["a9","som","J'ai les mains moites ou je transpire plus que d'habitude.",1],
      ["a10","conf","Je me sens prêt.",0],
      ["a11","conf","J'ai confiance dans mes moyens pour réussir.",0],
      ["a12","conf","Je me sens capable de faire face aux difficultés qui peuvent arriver.",0],
      ["a13","som","Je me sens en forme physiquement.",0],
      ["a14","cal","Je me sens calme.",0],
      ["a15","cal","Je me sens à l'aise.",0],
      ["a16","cal","Je suis capable de contrôler mon stress.",0],
      ["a17","cal","J'ai hâte d'y être.",0],
      ["a18","cal","Je me sens concentré sur ce que j'ai à faire.",0],
      ["a19","som","J'arrive à dormir et à manger normalement.",0],
      ["a20","int","Je trouve mes sensations plutôt utiles que gênantes.",0],
      ["a21","int","Mon cœur qui bat plus vite me dit que je suis prêt(e), pas que je vais craquer.",0],
      ["a22","int","Je vois la tension que je ressens comme le signe que cela compte pour moi.",0],
      ["a23","lut","J'essaie de chasser mes pensées inquiètes et elles reviennent encore plus.",1],
      ["a24","lut","Je m'en veux de ressentir cette nervosité.",1],
      ["a25","lut","Je pense que je dois être parfaitement calme pour bien faire.",1]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Comment tu te sens en ce moment",low:"pas du tout",high:"beaucoup",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["cog", "Pensées et inquiétudes", "Pensées"], ["som", "Tension du corps", "Corps"], ["conf", "Confiance", "Confiance"], ["cal", "Calme et contrôle", "Calme"], ["int", "Interprétation des sensations", "Interprétation"], ["lut", "Lutte contre ses pensées", "Lutte"]];
    TM.register({
      id:"anxetat",
      title:{"base": "Anxiété avant l'échéance", "cabinet": "Anxiété avant une échéance", "coach": "Anxiété avant une échéance"},
      subtitle:"Pensées, tension du corps, confiance, calme",
      description:"25 affirmations à remplir avant une échéance : pensées, tension du corps, confiance, calme, façon de lire ses sensations, lutte contre ses pensées. À refaire avant chaque échéance.",
      duration:"5 min",
      instructions:"Pense à ce qui t'attend. Indique comment tu te sens en ce moment : 1 = pas du tout, 2 = un peu, 3 = modérément, 4 = beaucoup.",
      scale:{min:1,max:4},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations à remplir avant une échéance, notées de 1 (pas du tout) à 4 (beaucoup), en 6 dimensions : pensées et inquiétudes, tension du corps, confiance, calme et contrôle, interprétation des sensations, lutte contre ses pensées (10 = peu de lutte : essayer de chasser ses pensées, s'en vouloir d'être nerveux, croire qu'il faut être parfaitement calme). 10 = bien (affirmations d'anxiété inversées). Mesure l'état du moment, pas le trait. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic. Une tension du corps forte avec une bonne confiance peut être une activation à canaliser plutôt qu'à réduire.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.som!=null&&g.conf!=null&&g.som<4&&g.conf>=7)out.push({tone:'info',text:"Tension du corps forte malgré une bonne confiance : activation à canaliser (respiration, routine) plutôt qu'à réduire."});
        if(g.cog!=null&&g.cog<4&&g.cal!=null&&g.cal<5)out.push({tone:'warn',text:"Inquiétudes fortes et calme faible : à explorer avant l'échéance (ce qui est redouté, ce qui est sous contrôle)."});
        if(g.lut!=null&&g.lut<5&&g.cog!=null&&g.cog<5)out.push({tone:'info',text:"Inquiétudes fortes et lutte contre ces pensées : piste d'accueil des pensées plutôt que de contrôle (dimension « Accepter et agir » du Profil des habiletés, fiche « Accueillir ma nervosité »)."});
        else if(g.lut!=null&&g.lut<5)out.push({tone:'info',text:"Forte lutte contre ses pensées ou ses sensations : explorer l'idée qu'il faudrait être parfaitement calme pour bien faire."});
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense à ce qui t'attend. Indique comment tu te sens en ce moment : 1 = pas du tout, 2 = un peu, 3 = modérément, 4 = beaucoup.",items:items}]
    });
  })();
