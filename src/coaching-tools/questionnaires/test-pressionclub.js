  /* =====================================================================
     TEST : LA PRESSION AUTOUR DE MOI, COACH ET CLUB (21 affirmations, 4 dimensions, 1 à 5). Demandé par Darius (trame d'accompagnement : problématique « pression du coach ou du club »).
     Perception de l'athlète (aucun jugement sur l'entraîneur ni le club) : clarté des attentes, enjeu de la place, climat et façon de parler, liberté de parole. Formulation propre à l'appli,
     niveau « À tester », à relire. `not:['cabinet','coach']`. Alerte praticien pour les réponses indiquant humiliation ou menace (item c21 `noAI`), avec rappel du 119 pour un mineur ;
     jamais dans le compte rendu de l'athlète. Complète « Relation avec mon entraîneur » (relation) : ici on regarde la pression ressentie.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["c1","att","Je sais clairement ce que {{coach}} et mon club attendent de moi.",0],
      ["c2","att","Les attentes sur moi changent sans que je sache pourquoi.",1],
      ["c3","att",{"base": "On m'explique les décisions qui me concernent (sélection, rôle, programme).", "collectif": "On m'explique les décisions qui me concernent (temps de jeu, sélection, rôle).", "combat": "On m'explique les décisions qui me concernent (sélection, combats proposés, rôle).", "precision": "On m'explique les décisions qui me concernent (sélection, programme de compétitions).", "raquette": "On m'explique les décisions qui me concernent (sélection, programme de tournois).", "endurance": "On m'explique les décisions qui me concernent (sélection, objectifs de course).", "cabinet": "On m'explique les décisions qui me concernent.", "coach": "On m'explique les décisions qui me concernent."},0],
      ["c4","att","Je sens que ce qu'on attend de moi est réaliste.",0],
      ["c5","att","J'ai l'impression de devoir toujours prouver ma valeur.",1],
      ["c6","enj",{"base": "Ma place (sélection, contrat, soutien du club) dépend du moindre mauvais résultat.", "collectif": "Ma place (titulaire, sélection, contrat) dépend du moindre mauvais résultat.", "cabinet": "Ma place dépend du moindre mauvais résultat.", "coach": "Ma place dépend du moindre mauvais résultat."},1],
      ["c7","enj","Je joue avec la peur d'être remplacé ou écarté.",1],
      ["c8","enj","Je vis l'enjeu des échéances comme un défi plus que comme une menace.",0],
      ["c9","enj","Je pense plus à ce que va dire le club qu'à ce que j'ai à faire.",1],
      ["c10","enj","Je sais que ma valeur ne se résume pas à mes résultats.",0],
      ["c11","cli","Le droit à l'erreur existe dans mon groupe ou mon club.",0],
      ["c12","cli","Les critiques que je reçois sont constructives.",0],
      ["c13","cli","L'ambiance de mon club me donne envie de m'investir.",0],
      ["c14","cli","Je redoute la façon dont on me parle après une erreur.",1],
      ["c15","cli","Je me sens respecté par mon encadrement.",0],
      ["c16","lib","Je peux dire quand quelque chose ne va pas sans craindre des conséquences.",0],
      ["c17","lib","Je participe aux décisions qui me concernent.",0],
      ["c18","lib","Je peux dire non, ou demander un temps de pause, quand c'est trop.",0],
      ["c19","lib","Je me sens obligé de tout accepter pour garder ma place.",1],
      ["c20","lib","Je garde mon plaisir de pratiquer malgré la pression.",0],
      ["c21","cli","J'ai déjà été humilié, menacé ou rabaissé devant les autres dans mon club.",1]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait",dim:r[1]};if(r[3])it.inverted=true;if(r[0]==='c21')it.noAI=true; return it});
    var D=[["att", "Clarté des attentes", "Attentes"], ["enj", "Enjeu et place", "Enjeu"], ["cli", "Climat et façon de parler", "Climat"], ["lib", "Liberté de parole et de choix", "Liberté"]];
    TM.register({
      id:"pressionclub",
      title:"La pression autour de moi : coach et club",
      subtitle:"Attentes, enjeu, climat, liberté de parole",
      description:"21 affirmations sur la pression ressentie de la part de l'encadrement et du club : clarté des attentes, enjeu de ma place, climat et façon de parler, liberté de parole et de choix.",
      duration:"5 min",
      not:["cabinet", "coach"],
      instructions:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur la pression ressentie de la part du coach et du club, notées de 1 à 5, en 4 dimensions : clarté des attentes, enjeu et place, climat et façon de parler, liberté de parole et de choix. 10 = bien (affirmations négatives inversées). Perception de l'athlète : aucun jugement sur l'entraîneur ou le club. Hypothèses, pas de diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its){
        var out=[],h=its.filter(function(i){return i.id==='c21'&&i.raw!==null&&i.raw>=3});
        if(h.length)out.push({text:"Réponse 3 ou plus sur 5 à : « "+h[0].prompt+" ». À explorer avec la personne ; pour un mineur, rappeler le 119 si la sécurité est en jeu. Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."});
        return out;
      },
      sections:[{id:'p1',title:'Affirmations',intro:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",items:items}]
    });
  })();
