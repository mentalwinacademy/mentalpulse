  /* =====================================================================
     TEST : ÉQUILIBRE DE VIE (20 affirmations, 5 domaines de 4 affirmations, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius, pour les athlètes qui mènent un double projet. Cabinet : items du domaine sport reformulés en loisirs. Lecture croisée : sport fort au détriment d'un autre domaine.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["e1","sport",{"base": "Je consacre à mon sport le temps que je souhaite.", "cabinet": "Je consacre à mes loisirs le temps que je souhaite.", "coach": "Je consacre à mon métier de coach le temps que je souhaite."},0],
      ["e2","sport",{"base": "Mon sport me procure de la satisfaction.", "cabinet": "Mes loisirs me procurent de la satisfaction.", "coach": "Mon métier de coach me procure de la satisfaction."},0],
      ["e3","sport",{"base": "Mon sport m'empêche de faire d'autres choses importantes pour moi.", "cabinet": "Mes loisirs m'empêchent de faire d'autres choses importantes pour moi.", "coach": "Mon métier de coach m'empêche de faire d'autres choses importantes pour moi."},1],
      ["e4","sport",{"base": "Je trouve l'énergie pour mon sport malgré mes autres obligations.", "cabinet": "Je trouve l'énergie pour mes loisirs malgré mes autres obligations.", "coach": "Je trouve l'énergie pour mon métier de coach malgré mes autres obligations."},0],
      ["e5","etu","Je consacre à mes études ou à mon travail le temps qu'il faut.",0],
      ["e6","etu","Mes études ou mon travail me satisfont.",0],
      ["e7","etu","Mes études ou mon travail me coûtent trop d'énergie.",1],
      ["e8","etu","J'arrive à concilier mes études ou mon travail avec le reste.",0],
      ["e9","fam","J'ai du temps de qualité avec ma famille.",0],
      ["e10","fam","Je me sens soutenu par ma famille.",0],
      ["e11","fam","Des tensions à la maison me pèsent.",1],
      ["e12","fam","Ma famille comprend mes contraintes et mes projets.",0],
      ["e13","soc","Je vois mes amis aussi souvent que je le souhaite.",0],
      ["e14","soc","J'ai des amis avec qui je peux parler de tout.",0],
      ["e15","soc","Je renonce à des moments avec mes amis à cause de mes obligations.",1],
      ["e16","soc","Je me sens bien dans mon groupe d'amis.",0],
      ["e17","moi","J'ai du temps rien que pour moi.",0],
      ["e18","moi","Je prends soin de ma santé (sommeil, alimentation, repos).",0],
      ["e19","moi","Je me sens souvent débordé par mon emploi du temps.",1],
      ["e20","moi","Je sais dire non quand c'est trop.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["sport", {"base":"Sport ou loisirs","coach":"Métier de coach"}, {"base":"Sport / loisirs","coach":"Métier de coach"}], ["etu", "Études ou travail", "Études / travail"], ["fam", "Famille", "Famille"], ["soc", "Amis et vie sociale", "Amis"], ["moi", "Temps pour soi et santé", "Pour soi"]];
    TM.register({
      id:"equilibre",
      title:"Équilibre de vie",
      subtitle:{"base":"Sport, études ou travail, famille, amis, temps pour soi","coach":"Métier de coach, études ou travail, famille, amis, temps pour soi"},
      description:{"base": "20 affirmations sur les grands domaines de ta vie : sport, études ou travail, famille, amis, temps pour soi.", "cabinet": "20 affirmations sur les grands domaines de ta vie : loisirs, études ou travail, famille, amis, temps pour soi.", "coach": "20 affirmations sur les grands domaines de ta vie : ton métier de coach, études ou travail, famille, amis, temps pour soi."},
      duration:"5 min",
      instructions:"Pense à ta vie en ce moment. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur l'équilibre de vie, notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 5 domaines : sport (ou loisirs), études ou travail, famille, amis et vie sociale, temps pour soi et santé. 10 = satisfait (affirmations négatives inversées). Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic. Le secteur famille peut concerner des mineurs : rester prudent.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={},low=[];sections.forEach(function(s){g[s.id]=s;if(s.id!=='sport'&&s.mean!=null&&s.mean<4)low.push(s.title)});
        if(g.sport&&g.sport.mean!=null&&g.sport.mean>=7&&low.length)return [{tone:'info',text:"Le domaine « "+g.sport.title+" » est bien investi, mais "+low.join(', ')+" semble(nt) en pâtir. À explorer : place de chaque domaine et arbitrages."}];
        return [];
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense à ta vie en ce moment. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
