  /* =====================================================================
     ATHLÈTE SUIVI : suivi personnel entre les séances (demandé par Darius le 2026-10-27). Deux repères courts, remplis par l'athlète lui-même :
     « Mon pouls de la semaine » (6 affirmations depuis 5.12.124, miroir individuel du pouls du groupe) et « Débrief express » (6 affirmations après un match ou une séance).
     Formulation propre à l'appli, niveau « À tester », à relire par Darius. Réservés à l'offre « athlete » (ATH_IDS).
     ===================================================================== */
  (function(){
    var ACC={scaleTitle:"Degré d'accord",low:"Pas du tout d'accord",high:"Tout à fait d'accord"};
    function mk(c){
      var n=0,items=c.Q.map(function(r){n++;var it={id:r[0],code:String(n),label:'Question '+n,short:'Q'+n,prompt:r[2],hasText:false,scaleTitle:ACC.scaleTitle,low:ACC.low,high:ACC.high,dim:r[1]};if(r[3])it.inverted=true;return it});
      var sections=[{id:'p1',title:'Questions',intro:c.instructions,items:items}];
      if(c.word)sections.push({id:'w1',noNum:true,noCR:true,title:'Mes mots',intro:"Réponds avec tes mots, une phrase suffit. Tu peux laisser vide.",items:[{id:c.word[0],code:'M1',label:c.word[1],short:c.word[1],prompt:c.word[2],unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}]});
      TM.register({id:c.id,title:c.title,subtitle:c.subtitle,description:c.description,duration:c.duration,instructions:c.instructions,scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,
        scoreNote:c.note,aiContext:c.ctx,aiSystem:"Un repère du moment, jamais un diagnostic. Propose seulement des pistes simples. Aucun avis médical.",
        dimensions:c.dims.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),alerts:c.alerts,sections:sections});
    }
    /* Douleur ou gêne physique (5.12.124) : réponse 4 ou 5 = alerte praticien, orientation vers un kiné ou un médecin. */
    function pain(id){return function(its){var i=its.filter(function(x){return x.id===id})[0];return i&&typeof i.raw==='number'&&i.raw>=4?[{text:"Douleur ou gêne physique signalée cette semaine (question "+i.code+", réponse "+i.raw+"/5) : à voir avec un kiné ou un médecin. Pas de conseil sur le geste ni sur la douleur."}]:[]}}
    mk({id:'poulsathlete',title:"Mon pouls de la semaine",subtitle:"Six affirmations, une minute",alerts:pain('pa6'),
      description:"Six affirmations pour dire comment tu te sens en ce moment. Une minute, à refaire chaque semaine : tu vois ta tendance.",duration:"1 min",
      instructions:"Pense à cette semaine. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"Repère du moment, à refaire chaque semaine. 10 = favorable ; les affirmations sur la pression et la douleur sont déjà inversées. Une seule passation dit peu : regarde l'évolution.",
      ctx:"Pouls hebdomadaire d'un athlète : énergie, pression ressentie, confiance, sommeil, envie, corps (douleur ou gêne physique, inversée). Notes de 1 à 5. Une douleur se signale à un kiné ou un médecin : aucun conseil sur la douleur.",
      dims:[["energie","Énergie","Énergie"],["pression","Pression ressentie","Pression"],["confiance","Confiance","Confiance"],["sommeil","Sommeil","Sommeil"],["envie","Envie","Envie"],["corps","Corps","Corps"]],
      Q:[["pa1","energie","J'ai de l'énergie en ce moment.",0],["pa2","pression","Je me sens sous pression en ce moment.",1],["pa3","confiance",{base:"Je me sens confiant pour mes prochaines séances ou compétitions.",cabinet:"Je me sens confiant pour les jours qui viennent."},0],["pa4","sommeil","J'ai bien dormi ces derniers jours.",0],["pa5","envie",{base:"J'ai envie de m'entraîner et de jouer.",cabinet:"J'ai envie de faire les choses qui comptent pour moi."},0],["pa6","corps","J'ai une douleur ou une gêne physique cette semaine.",1]]});
    mk({id:'expressathlete',title:"Débrief express",subtitle:"Six affirmations après un match ou une séance, 2 minutes",
      description:"Six affirmations à remplir juste après un match ou une séance, en 2 minutes. Refais-le à chaque fois : tu vois ta tendance sur la durée.",duration:"2 min",
      instructions:"Pense à ce match ou à cette séance, à chaud. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"Repère rapide à refaire souvent. Une seule passation dit peu : regarde la tendance. 10 = point d'appui.",
      ctx:"Débrief express d'un athlète après un match ou une séance : gestion de soi, concentration, engagement, plaisir. Notes de 1 à 5.",
      dims:[["moi","Moi pendant l'action","Moi"],["foc","Concentration et engagement","Focus"],["pla","Plaisir et suite","Plaisir"]],
      word:["ea_w","Ce que je garde","Une chose à garder pour la prochaine fois, en une phrase."],
      Q:[["ea1","moi","J'ai gardé mon calme dans les moments tendus.",0],["ea2","moi","Je suis revenu vite après une erreur.",0],["ea3","foc","J'ai été concentré sur ce que je devais faire.",0],["ea4","foc","Je me suis engagé à fond, même quand c'était difficile.",0],["ea5","pla","J'ai pris du plaisir.",0],["ea6","pla","Je sais ce que je veux travailler ensuite.",0]]});
  /* ---------- Ma trame : mes difficultés et mes objectifs (demandé par Darius le 2026-10-27 ; équivalent pour l'athlète de la trame des coachs accompagnés : sert à Darius pour l'accompagner ; réponses écrites seulement, facultatives ; formulation propre à l'appli, à relire) ---------- */
    (function(){
      function T(id,label,prompt,ph){return {id:id,code:id,label:label,short:label,prompt:prompt,unscored:true,noScale:true,textOptional:true,textPlaceholder:ph||'Ta réponse…'}}
      var P=[
        ['conf','Confiance en moi'],['stress','Stress et pression avant l\'échéance'],['emo','Émotions pendant l\'action (colère, frustration)'],['foc','Concentration et pensées parasites'],
        ['err','Erreurs et reprise'],['mot','Motivation et régularité'],['rel','Relations (entraîneur, équipe, famille)'],['rec','Sommeil, fatigue et récupération'],
        ['perf','Perfectionnisme et peur de décevoir'],['equ','Équilibre entre sport, études ou travail et vie personnelle']
      ];
      var sections=[
        {id:'ctx',title:'Mon contexte',intro:"Quelques lignes pour que ton accompagnant te connaisse. Tout est facultatif.",items:[
          T('t_ctx1','Mon sport et mon niveau','Mon sport, mon niveau et depuis quand je le pratique.'),
          T('t_ctx2','Ma saison','Ce qui m\'attend dans les prochains mois (compétitions, échéances).'),
          T('t_ctx3','Ce qui va bien','Ce qui marche bien pour moi en ce moment.')]}
      ];
      P.forEach(function(p){sections.push({id:'pb_'+p[0],title:p[1],intro:"Réponds seulement si ce thème te concerne. Laisse vide sinon.",items:[
        T('t_'+p[0]+'1','Comment ça se passe pour moi','Dans quelles situations ça arrive, ce que je ressens, ce que je fais.'),
        T('t_'+p[0]+'2','Ce que j\'ai déjà essayé','Ce que j\'ai déjà essayé et ce que ça a donné.')]})});
      sections.push({id:'att',title:'Mes attentes',intro:"Pour finir.",items:[
        T('t_att1','Ce que je veux changer en priorité','Le point que je voudrais changer en premier.'),
        T('t_att2','Comment je saurai que ça avance','Ce qui me montrera que ça avance.'),
        T('t_att3','Ce que je veux dire à mon accompagnant','Autre chose que je veux qu\'il sache.')]});
      TM.register({id:'trameathlete',title:"Ma trame : mes difficultés et mes objectifs",subtitle:"Mon contexte, mes difficultés par thème, mes attentes",
        description:"Tu décris ton contexte, les thèmes qui te posent problème et ce que tu attends. Réponds seulement à ce qui te concerne. Ton accompagnant s'en sert pour t'aider.",duration:"15 à 25 min",
        instructions:"Prends ton temps. Réponds avec tes mots, seulement aux thèmes qui te concernent. Il n'y a pas de bonne ou de mauvaise réponse.",
        scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,
        scoreNote:"Questionnaire écrit sans note : sert à préparer l'accompagnement.",
        aiContext:"Trame d'un athlète : contexte, difficultés par thème, attentes. Réponses écrites.",
        aiSystem:"Tu aides le praticien à préparer l'accompagnement d'un athlète à partir de sa trame écrite. Appuie-toi uniquement sur les textes, cite-les, formule des hypothèses à vérifier, aucun diagnostic. Structure : thèmes qui ressortent, points d'appui, questions à poser, pistes d'exercices. Si une réponse évoque une détresse, signale-le en premier.",
        sections:sections});
    })();
  /* ---------- Préparer ma visio (demandé par Darius le 2026-10-27 : athlètes à distance ; rempli avant chaque séance, arrive chiffré dans le dossier ; formulation propre à l'appli, à relire) ---------- */
    (function(){
      function T(id,label,prompt){return {id:id,code:id,label:label,short:label,prompt:prompt,unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
      var etat={id:'vi1',code:'1',label:'Mon état',short:'État',prompt:"Je me sens bien en ce moment.",hasText:false,scaleTitle:"Degré d'accord",low:"Pas du tout d'accord",high:"Tout à fait d'accord",dim:'etat'};
      TM.register({id:'visioathlete',title:"Préparer ma visio",subtitle:"Cinq minutes avant notre séance",
        description:"À remplir avant chaque séance à distance : ce qui s'est passé, ce que tu veux travailler. Ton accompagnant l'a sous les yeux au début de la visio.",duration:"5 min",
        instructions:"Pense à la période depuis notre dernière séance. Réponds avec tes mots, une phrase suffit.",
        scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,
        scoreNote:"Une seule note (mon état, 1 à 5) pour suivre l'évolution d'une séance à l'autre ; le reste est écrit.",
        aiContext:"Préparation d'une séance à distance par un athlète : état, faits marquants, objectif, question.",
        aiSystem:"Tu aides le praticien à préparer une séance à distance avec un athlète, à partir de sa préparation écrite. Appuie-toi sur les textes, formule des hypothèses à vérifier, propose trois axes pour la séance et deux questions d'ouverture. Aucun diagnostic. Si une réponse évoque une détresse, signale-le en premier.",
        dimensions:[{id:'etat',title:'Mon état',short:'État'}],
        sections:[
          {id:'v1',title:'Où j\'en suis',intro:"Quelques réponses rapides.",items:[etat,
            T('vi2','Depuis la dernière séance','Ce qui s\'est passé depuis la dernière séance (entraînements, compétitions, moments marquants).'),
            T('vi3','Ce que j\'ai mis en pratique','Ce que j\'ai essayé de ce qu\'on avait vu, et ce que ça a donné.'),
            T('vi4','Ce qui a été difficile','Ce qui a été difficile ou ce qui me préoccupe.')]},
          {id:'v2',title:'Pour la séance',intro:"Pour finir.",items:[
            T('vi5','Ce que je veux travailler','Ce que je voudrais travailler en priorité aujourd\'hui.'),
            T('vi6','Ma question','Une question que je veux poser à mon accompagnant.')]}
        ]});
    })();
  })();
