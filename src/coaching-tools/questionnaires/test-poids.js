  /* =====================================================================
     TEST : POIDS, ALIMENTATION ET HUMEUR (sports de combat seulement, 20 affirmations, 5 dimensions, 1 à 5). Repérage du rapport au poids de catégorie,
     des méthodes de réduction, de l'humeur pendant la réduction et du rapport à l'alimentation. Questionnaire de formulation propre à l'appli (pas un
     questionnaire validé), écrit à la demande de Darius (psychologue du sport) après une revue de la littérature sur les sports à catégories de poids
     (humeur dégradée pendant la réduction de poids, troubles du comportement alimentaire plus fréquents) : niveau « À tester ». Hypothèses de travail
     dont le praticien décide ; aucun conseil de poids, de régime ni de déshydratation ; orientation vers un médecin ou un diététicien du sport.
     Alertes réservées au praticien (jamais le compte rendu ni l'IA) ; items sensibles `noAI`. `only:['combat']`.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée), 2 = sensible (jamais envoyé à l'IA) */
    var Q=[
      ["w1","pds","Je pense à mon poids même en dehors des périodes de pesée.",1],
      ["w2","pds","Mon poids de catégorie me paraît réaliste pour mon corps.",0],
      ["w3","pds","Je reprends beaucoup de poids entre deux préparations.",1],
      ["w4","pds","Je fixe mon poids de combat avec l'avis d'un professionnel de santé (médecin, diététicien du sport).",0],
      ["w5","met","Dans les jours avant la pesée, je réduis fortement ce que je mange.",1],
      ["w6","met","Dans les jours avant la pesée, je réduis fortement ce que je bois.",1],
      ["w7","met","Pour perdre du poids vite, j'utilise des tenues chaudes, le sauna ou des bains chauds.",1],
      ["w8","met","Pour perdre du poids vite, j'utilise d'autres moyens (par exemple des médicaments, des laxatifs ou des vomissements provoqués).",3],
      ["w9","hum","Pendant la réduction de poids, je suis irritable ou tendu.",1],
      ["w10","hum","Pendant la réduction de poids, je me sens triste ou découragé.",1],
      ["w11","hum","Pendant la réduction de poids, j'ai du mal à me concentrer.",1],
      ["w12","hum","Pendant la réduction de poids, mon énergie et mon sommeil baissent.",1],
      ["w13","ali","Après la pesée, je mange sans pouvoir m'arrêter.",1],
      ["w14","ali","Je me sens coupable après avoir mangé en dehors de mon plan.",1],
      ["w15","ali","En dehors des périodes de pesée, je mange régulièrement et sans culpabilité.",0],
      ["w16","ali","Je mange en cachette ou j'évite de manger devant les autres.",3],
      ["w17","rec","Je sais comment me réhydrater et me réalimenter progressivement après la pesée.",0],
      ["w18","rec","Je me sens en forme le jour du combat.",0],
      ["w19","rec","Mon entourage (entraîneur, famille, partenaires) me met la pression sur mon poids.",1],
      ["w20","rec","Je me sens soutenu dans la gestion de mon poids.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3]&1)it.inverted=true;if(r[3]&2)it.noAI=true;return it});
    var D=[["pds","Rapport au poids de catégorie","Poids"],["met","Méthodes de réduction","Méthodes"],["hum","Humeur pendant la réduction","Humeur"],["ali","Rapport à l'alimentation","Alimentation"],["rec","Récupération et soutien","Soutien"]];
    function raw(its,id){var i=its.filter(function(x){return x.id===id})[0];return i&&typeof i.raw==='number'?i.raw:null}
    TM.register({
      id:"poids",
      only:["combat"],
      title:"Poids, alimentation et humeur",
      subtitle:"Rapport au poids de catégorie, méthodes, humeur, alimentation",
      description:"20 affirmations sur ton rapport au poids de catégorie : la préparation à la pesée, ton humeur pendant la réduction de poids, ton alimentation et ton soutien.",
      duration:"5 min",
      instructions:"Pense à ta dernière préparation avec une pesée. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours). Ce questionnaire n'est pas un diagnostic et ne remplace pas l'avis d'un médecin ou d'un diététicien du sport.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Repère de travail, pas un diagnostic.",
      aiContext:"Affirmations d'un athlète de sport de combat sur son rapport au poids de catégorie, notées de 1 (presque jamais) à 5 (presque toujours), en 5 dimensions : rapport au poids de catégorie, méthodes de réduction, humeur pendant la réduction, rapport à l'alimentation, récupération et soutien. 10 = situation favorable (affirmations négatives inversées). Ne donne aucun conseil de poids, de régime ni de déshydratation ; oriente vers un médecin ou un diététicien du sport.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its,secs,se){
        var out=[],m8=raw(its,'w8'),m16=raw(its,'w16'),m13=raw(its,'w13');
        if(m8!==null&&m8>=3)out.push({text:"Alerte : « Autres moyens de perdre du poids vite » coté "+m8+"/5 (« "+Q[7][2]+" »). À aborder avec l'athlète et à orienter vers un médecin. Cette alerte n'est ni dans le compte rendu de l'athlète ni dans l'envoi à l'IA."});
        var k=its.filter(function(i){return ['w5','w6','w7'].indexOf(i.id)>=0&&typeof i.raw==='number'});
        if(k.length>=3){var m=k.reduce(function(a,i){return a+i.raw},0)/k.length;if(m>=4)out.push({text:"Restrictions fréquentes de nourriture, de boisson ou de chaleur avant la pesée (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/5). Risque pour la santé : orienter vers un médecin ou un diététicien du sport. Cette alerte n'est ni dans le compte rendu ni dans l'envoi à l'IA."})}
        if((m16!==null&&m16>=3)||(m13!==null&&m13>=4))out.push({text:"Éléments pouvant évoquer des troubles du comportement alimentaire (manger en cachette ou perte de contrôle après la pesée). Hypothèse de travail à explorer en entretien selon ton évaluation clinique ; envisager un avis médical. Cette alerte n'est ni dans le compte rendu ni dans l'envoi à l'IA."});
        if(se&&se.majeur===false){var mm=its.filter(function(i){return ['w5','w6','w7','w8'].indexOf(i.id)>=0&&typeof i.raw==='number'&&i.raw>=3});
          if(mm.length)out.push({text:"Athlète mineur : méthodes de réduction rapide du poids signalées ("+mm.map(function(i){return i.code||i.id}).join(', ')+"). Risque pour la croissance et la santé : en parler sans attendre avec l'athlète, avec son représentant légal et avec un médecin. Cette alerte n'est ni dans le compte rendu ni dans l'envoi à l'IA."})}
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Pense à ta dernière préparation avec une pesée. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",items:items}]
    });
  })();
