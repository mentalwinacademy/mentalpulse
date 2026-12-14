  /* =====================================================================
     TEST : TENSION PSYCHOLOGIQUE DE L'ATHLÈTE (APSQ, 5.12.124, demandé par Darius après la veille de décembre 2026).
     10 affirmations sur les 4 dernières semaines, de 1 (jamais) à 5 (tout le temps). Trois regroupements : autorégulation (1 à 4),
     performance (5 à 8), moyens de faire face (9 et 10). Total de 10 à 50 (somme des réponses brutes).
     Repère de tri : 17 et plus (seuil retenu dans le SMHAT-1) ; un seuil de 23 a été proposé pour des athlètes non élites.
     Traduction de travail de l'appli, À VALIDER par Darius. Repérage, jamais un diagnostic. Items 9 et 10 : noAI, alerte praticien dès qu'ils
     ne sont pas « jamais ». Item 1 adapté aux sports individuels (« mon groupe d'entraînement »). Athlètes et cabinet ; pas le coach.
     ===================================================================== */
  (function(){
    var ST="1 = jamais, 2 = un peu du temps, 3 = une partie du temps, 4 = la plupart du temps, 5 = tout le temps";
    var Q=[
      ['p1','reg',{base:"Il m'a été difficile d'être avec mon groupe d'entraînement.",collectif:"Il m'a été difficile d'être avec mes coéquipiers.",cabinet:"Il m'a été difficile d'être avec mon groupe d'entraînement ou mon équipe."}],
      ['p2','reg',"J'ai eu du mal à faire ce que j'avais à faire."],
      ['p3','reg',"J'étais moins motivé(e)."],
      ['p4','reg',"J'étais irritable, en colère ou agressif(ve)."],
      ['p5','perf',"Je n'arrivais pas à arrêter de m'inquiéter pour une blessure ou pour ma performance."],
      ['p6','perf',"Les entraînements m'ont paru plus stressants."],
      ['p7','perf',"J'ai eu du mal à faire face à la pression de la sélection."],
      ['p8','perf',"Je me suis inquiété(e) pour ma vie après le sport."],
      ['p9','fac',"J'ai eu besoin d'alcool ou d'autres substances pour me détendre.",{noAI:true}],
      ['p10','fac',"J'ai pris des risques inhabituels en dehors du sport.",{noAI:true}]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:ST,low:'jamais',high:'tout le temps',dim:r[1],inverted:true,labelled:true,rawLabel:'cotation'};if(r[3])Object.assign(it,r[3]);return it});
    var D=[['reg','Autorégulation','Autorégulation'],['perf','Performance','Performance'],['fac','Moyens de faire face','Faire face']];
    var F=function(n){return String(Math.round(n*10)/10).replace('.',',')};
    function sum(its,dim){return its.filter(function(i){return !dim||i.dim===dim}).reduce(function(m,i){return m+(i.raw||0)},0)}
    function full(its){return its.every(function(i){return typeof i.raw==='number'})}
    var BANDS=[[16,'good','sous le seuil de repérage',"Pas de signal au seuil retenu. Garder un œil sur les réponses isolées à 4 ou 5."],[22,'warn','au-dessus du seuil de repérage (17)',"Signal à explorer en entretien. Le seuil de 23 proposé pour les athlètes non élites n'est pas atteint : en tenir compte selon le niveau de l'athlète."],[50,'warn','au-dessus des deux seuils (17 et 23)',"Signal net à explorer en entretien rapidement, avec une orientation à envisager."]];
    TM.register({
      id:'apsq',
      not:['coach'],
      title:"Tension psychologique de l'athlète",
      subtitle:"10 affirmations sur les 4 dernières semaines",
      description:"10 affirmations pour repérer une tension psychologique ces 4 dernières semaines : autorégulation, performance, moyens de faire face.",
      duration:"3 min",
      instructions:"Ces 4 dernières semaines, à quelle fréquence… Pour chaque affirmation : 1 = jamais, 2 = un peu du temps, 3 = une partie du temps, 4 = la plupart du temps, 5 = tout le temps.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = peu de tension (les réponses sont inversées pour les notes sur 10). Le total de 10 à 50 se calcule sur les réponses brutes : 17 et plus = repère de tri ; 23 proposé pour les athlètes non élites.",
      aiContext:"Questionnaire de repérage de la tension psychologique de l'athlète sur les 4 dernières semaines, 10 affirmations de 1 (jamais) à 5 (tout le temps), en 3 regroupements : autorégulation (difficulté à être avec le groupe, à faire ce qu'il faut, motivation en baisse, irritabilité), performance (inquiétude pour une blessure ou la performance, entraînements stressants, pression de la sélection, inquiétude pour l'après-sport), moyens de faire face (deux questions sensibles, non transmises). Notes sur 10 : 10 = peu de tension. Total de 10 à 50, repère de tri à 17 (23 proposé pour les non-élites). Repérage, pas un diagnostic : formuler des hypothèses à explorer en séance.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      kit:{cotation:function(){return ['Notes de 1 (jamais) à 5 (tout le temps).','','**Total** : somme des 10 réponses, de 10 à 50.','','**Regroupements** : autorégulation = questions 1 à 4 ; performance = questions 5 à 8 ; moyens de faire face = questions 9 et 10.','','**Repères** : 17 et plus = signal à explorer (seuil de tri) ; un seuil de 23 a été proposé pour des athlètes non élites. Questions 9 et 10 : toute réponse autre que « jamais » est à reprendre en entretien. Repérage, pas un diagnostic.']}},
      readings:function(its){
        if(!full(its))return [];
        var tot=sum(its),k=tot<=16?0:tot<=22?1:2,b=BANDS[k],out=[];
        out.push({tone:b[1],card:TM.cardOf(BANDS,k,tot,50,10),text:"Total : "+tot+"/50, "+b[2]+". "+b[3]});
        out.push({tone:'info',text:"Autorégulation "+sum(its,'reg')+"/20 ; performance "+sum(its,'perf')+"/20 ; moyens de faire face "+sum(its,'fac')+"/10."});
        if(tot>=17)out.push({tone:'info',text:"Suite possible : « Sommeil et récupération », « Fatigue et surcharge » ; au cabinet, PHQ-9 et GAD-7. Ce repère ne remplace pas l'entretien."});
        return out;
      },
      alerts:function(its){
        var out=[],tot=full(its)?sum(its):null;
        its.forEach(function(i){if((i.id==='p9'||i.id==='p10')&&typeof i.raw==='number'&&i.raw>=2)out.push({text:(i.id==='p9'?"Besoin d'alcool ou d'autres substances pour se détendre":"Prise de risques inhabituels en dehors du sport")+" (question "+i.code+", réponse "+i.raw+"/5) : à reprendre en entretien. Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."})});
        if(tot!=null&&tot>=17)out.push({text:"Total "+tot+"/50 : au-dessus du seuil de repérage de 17"+(tot>=23?" (et du seuil de 23 proposé pour les non-élites)":", sous le seuil de 23 proposé pour les non-élites")+". Explorer en entretien ; envisager une orientation si la tension se confirme. Idées suicidaires : 3114 (24 h/24)."});
        return out;
      },
      sections:[{id:'p1',title:'Ces 4 dernières semaines',intro:"Ces 4 dernières semaines, à quelle fréquence… 1 = jamais, 2 = un peu du temps, 3 = une partie du temps, 4 = la plupart du temps, 5 = tout le temps.",items:items}]
    });
  })();
