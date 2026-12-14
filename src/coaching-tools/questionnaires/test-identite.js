  /* =====================================================================
     TEST : PLACE DU SPORT DANS MON IDENTITÉ (24 affirmations, 6 dimensions, 1 à 5 ; valeurs et « ce que je veux incarner » ajoutées le 06/10/2026). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius, utile après une blessure, un arrêt ou pour un double projet. Convention : 10 = identité équilibrée. Ouvert au cabinet depuis la 1.63 (« Mon identité et mes rôles »). Lecture croisée : image de soi très sportive avec peu de projets en dehors du sport.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["i1","iden",{"base":"Je me définis d'abord comme athlète.","coach":"Je me définis d'abord comme coach.","cabinet":"Je me définis d'abord par mon métier ou mon rôle principal."},1],
      ["i2","iden",{"base":"Si je ne pouvais plus pratiquer mon sport, je ne saurais pas qui je suis.","coach":"Si je ne pouvais plus exercer comme coach, je ne saurais pas qui je suis.","cabinet":"Si je ne pouvais plus exercer mon activité principale, je ne saurais pas qui je suis."},1],
      ["i3","iden",{"base":"Je me sens exister en dehors de mon sport.","coach":"Je me sens exister en dehors de mon métier de coach.","cabinet":"Je me sens exister en dehors de mon activité principale."},0],
      ["i4","iden",{"base":"Ma valeur personnelle ne dépend pas de mon sport.","coach":"Ma valeur personnelle ne dépend pas de mon métier de coach.","cabinet":"Ma valeur personnelle ne dépend pas de ce que je fais comme travail ou comme rôle."},0],
      ["i5","recon",{"base":"On me connaît surtout par mon sport.","coach":"On me connaît surtout par mon métier de coach.","cabinet":"On me connaît surtout par mon travail ou mon rôle principal."},1],
      ["i6","recon",{"base":"J'ai peur que les autres s'intéressent moins à moi si je ne performe plus.","coach":"J'ai peur que les autres s'intéressent moins à moi si mon activité de coach ne marche plus.","cabinet":"J'ai peur que les autres s'intéressent moins à moi si je ne réussis plus dans mon activité."},1],
      ["i7","recon",{"base":"Je suis apprécié pour d'autres qualités que sportives.","coach":"Je suis apprécié pour d'autres qualités que professionnelles.","cabinet":"Je suis apprécié pour d'autres qualités que professionnelles."},0],
      ["i8","recon",{"base":"Mes proches me voient comme plus qu'un athlète.","coach":"Mes proches me voient comme plus qu'un coach.","cabinet":"Mes proches me voient comme plus que mon métier ou mon rôle."},0],
      ["i9","plur",{"base":"J'ai des projets qui n'ont rien à voir avec le sport.","coach":"J'ai des projets qui n'ont rien à voir avec le coaching.","cabinet":"J'ai des projets qui n'ont rien à voir avec mon activité principale."},0],
      ["i10","plur",{"base":"J'ai des centres d'intérêt en dehors du sport.","coach":"J'ai des centres d'intérêt en dehors du coaching.","cabinet":"J'ai des centres d'intérêt en dehors de mon travail."},0],
      ["i11","plur",{"base":"J'ai réfléchi à ce que je ferai quand j'arrêterai mon sport.","coach":"J'ai réfléchi à ce que je ferais si j'arrêtais le coaching.","cabinet":"J'ai réfléchi à ce que je ferais si je devais changer d'activité ou arrêter."},0],
      ["i12","plur",{"base":"Je me sens capable de réussir dans autre chose que le sport.","coach":"Je me sens capable de réussir dans autre chose que le coaching.","cabinet":"Je me sens capable de réussir dans autre chose que mon activité actuelle."},0],
      ["i13","res",{"base":"Mon humeur dépend presque entièrement de mes résultats.","coach":"Mon humeur dépend presque entièrement des résultats de mes accompagnements.","cabinet":"Mon humeur dépend presque entièrement de mes résultats ou de mon avancement."},1],
      ["i14","res",{"base":"Une mauvaise performance me fait douter de moi en dehors du sport.","coach":"Un accompagnement qui se passe mal me fait douter de moi en dehors du travail.","cabinet":"Un échec ou une période difficile dans mon activité me fait douter de moi en dehors du travail."},1],
      ["i15","res",{"base":"Je supporte de passer une période sans compétition ou en retrait.","coach":"Je supporte de passer une période avec peu d'activité ou peu de personnes à accompagner.","cabinet":"Je supporte de passer une période avec peu d'activité ou en retrait."},0],
      ["i16","res",{"base":"Je peux être content de moi même quand les résultats ne suivent pas.","coach":"Je peux être content de moi même quand les résultats des personnes que j'accompagne ne suivent pas.","cabinet":"Je peux être content de moi même quand les résultats ne suivent pas."},0],
      ["i17","res",{"base":"Une blessure ou un arrêt remettrait tout en question pour moi.","coach":"Un arrêt forcé de mon activité remettrait tout en question pour moi.","cabinet":"Un arrêt forcé (maladie, perte d'emploi, rupture) remettrait tout en question pour moi."},1],
      ["i18","res",{"base":"Je trouve du sens dans mon sport au-delà de la performance.","coach":"Je trouve du sens dans mon métier au-delà des résultats et du chiffre d'affaires.","cabinet":"Je trouve du sens dans mon activité au-delà de la réussite et du revenu."},0],
      ["i19","val",{"base":"Je connais les valeurs qui comptent le plus pour moi.","coach":"Je connais les valeurs qui comptent le plus pour moi dans mon métier de coach.","cabinet":"Je connais les valeurs qui comptent le plus pour moi."},0],
      ["i20","val",{"base":"Ma façon de pratiquer mon sport est cohérente avec mes valeurs.","coach":"Ma façon de coacher est cohérente avec mes valeurs.","cabinet":"Ma façon de travailler ou d'exercer mon rôle est cohérente avec mes valeurs."},0],
      ["i21","val",{"base":"Il m'arrive de faire dans mon sport des choses qui vont à l'encontre de mes valeurs.","coach":"Il m'arrive, dans mon métier, de faire des choses qui vont à l'encontre de mes valeurs.","cabinet":"Il m'arrive, dans mon activité, de faire des choses qui vont à l'encontre de mes valeurs."},1],
      ["i22","inc",{"base":"Je sais quel type d'athlète je veux être, au-delà des résultats.","coach":"Je sais quel type de coach je veux être, au-delà des résultats.","cabinet":"Je sais quel type de personne je veux être, au-delà des résultats."},0],
      ["i23","inc",{"base":"Je pourrais dire en une phrase ce que je veux incarner.","coach":"Je pourrais dire en une phrase ce que je veux incarner comme coach.","cabinet":"Je pourrais dire en une phrase ce que je veux incarner."},0],
      ["i24","inc",{"base":"Ce que je montre aux autres correspond à ce que je suis vraiment.","coach":"Ce que je montre aux autres correspond à ce que je suis vraiment.","cabinet":"Ce que je montre aux autres correspond à ce que je suis vraiment."},0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["iden", "Image de soi", "Image de soi"], ["recon", "Reconnaissance des autres", "Reconnaissance"], ["plur", "Autres rôles et projets", "Autres rôles"], ["res", "Lien aux résultats", "Résultats"], ["val", "Valeurs et cohérence", "Valeurs"], ["inc", "Ce que je veux incarner", "Incarner"]];
    TM.register({
      id:"identite",
      title:{"base":"Place du sport dans mon identité","coach":"Place du coaching dans mon identité","cabinet":"Mon identité et mes rôles"},
      subtitle:"Image de soi, reconnaissance, autres rôles, résultats, valeurs, ce que je veux incarner",
      description:{"base":"24 affirmations sur la place du sport dans ton image de toi : image de soi, reconnaissance, autres rôles et projets, lien aux résultats, valeurs, ce que tu veux incarner.","coach":"24 affirmations sur la place du coaching dans ton image de toi : image de soi, reconnaissance, autres rôles et projets, lien aux résultats.","cabinet":"24 affirmations sur la place de ton activité principale (métier, rôle) dans ton image de toi : image de soi, reconnaissance, autres rôles et projets, lien aux résultats, valeurs, ce que tu veux incarner."},
      duration:"7 min",
      instructions:"Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur la place du sport (ou, au cabinet, de l'activité principale : métier, rôle) dans l'identité, notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 6 dimensions : image de soi, reconnaissance des autres, autres rôles et projets, lien aux résultats, valeurs et cohérence, ce que la personne veut incarner. 10 = identité équilibrée, plusieurs rôles et une valeur personnelle qui ne dépend pas des résultats (affirmations d'identité exclusive inversées). Un fort investissement sportif n'est pas un problème en soi. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic. Particulièrement utile en cas de blessure, d'arrêt ou de double projet.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.iden!=null&&g.iden<4&&g.plur!=null&&g.plur<5)out.push({tone:'warn',text:"Image de soi très liée à une seule activité (sport, métier ou rôle) avec peu de projets en dehors : fragilité possible en cas de blessure, d'arrêt, de perte d'emploi ou de mauvaise période. À explorer."});
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
