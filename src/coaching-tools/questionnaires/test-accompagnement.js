  /* =====================================================================
     TESTS DE L'ACCOMPAGNÉ (lot 1, 1.60) : versions « personne accompagnée » (athlète ou client du cabinet) des tests de l'accompagnement de coachs,
     demandées par Darius le 13/10/2026 (sa pratique mêle coaching et psychologie) : « Alliance avec mon accompagnant » (d'après « Alliance d'accompagnement »),
     « Préparer ma séance » (d'après « Préparation de séance d'accompagnement »), « Après la séance » (d'après « Débrief de séance »).
     Formulation neutre (« la personne qui m'accompagne »), tous les sports + cabinet, `not:['coach']` (le coach garde ses versions). Questionnaires de formulation
     propre à l'appli, niveau « À tester », à relire par Darius. Aucun diagnostic. Complète « Relation avec l'entraîneur », qui porte sur l'entraîneur, pas sur l'accompagnement.
     ===================================================================== */
  (function(){
    var SYS_BASE=[
      "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit les réponses d'une personne qu'il accompagne (athlète, ou client du cabinet).",
      "Règles impératives : français, concis, sans émoji ; aucun diagnostic ni étiquette psychologique ; tout est une hypothèse à confirmer en séance, le praticien décide ; appuie-toi uniquement sur les données fournies, cite les textes entre guillemets, n'invente rien ; désigne la personne par « l'athlète » ou « le client » selon le contexte ; aucune correction technique du geste ; toute douleur physique est orientée vers un kinésithérapeute ou un médecin ; si une réponse évoque une détresse, des idées noires, de la violence, du harcèlement ou un danger, signale-le en premier."
    ];
    var ACC={scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord"};
    var FRE={scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours"};
    function W(id,label,prompt,hint){return {id:id,code:id.toUpperCase(),label:label,short:label,prompt:prompt,hint:hint||'',unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
    function mk(c){
      var K=c.kind==='fre'?FRE:ACC;
      var items=(c.Q||[]).map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:K.scaleTitle,low:K.low,high:K.high,dim:r[1]};if(r[3])it.inverted=true;if(r[4])Object.assign(it,r[4]);return it});
      var sections=items.length?[{id:'p1',title:'Questions',intro:c.instructions,items:items}]:[];
      if(c.words&&c.words.length)sections.push({id:'w1',noNum:true,noCR:true,title:c.wordsTitle||'Mes mots',intro:c.wordsIntro||"Réponds avec tes mots, quelques phrases suffisent. Tu peux laisser une case vide.",items:c.words.map(function(w){return W(w[0],w[1],w[2],w[3])})});
      TM.register({
        id:c.id,not:['coach'],title:c.title,subtitle:c.subtitle,description:c.description,duration:c.duration,instructions:c.instructions,
        scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,textOnly:c.textOnly,
        scoreNote:c.note||"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Notes d'appui pour la discussion, pas un jugement sur la personne.",
        aiContext:c.ctx,aiSystem:SYS_BASE.concat([c.sys,c.struct]).join('\n'),
        dimensions:c.dims?c.dims.map(function(d){return {id:d[0],title:d[1],short:d[2]}}):undefined,
        readings:c.readings,alerts:c.alerts,sections:sections
      });
    }
    function G(sections){var g={};sections.forEach(function(s){g[s.id]=s.mean});return g}
    function raw(its,id){var i=its.filter(function(x){return x.id===id})[0];return i&&typeof i.raw==='number'?i.raw:null}

    /* ---------- 1. Alliance avec mon accompagnant ---------- */
    mk({id:'alliance',title:"Alliance avec mon accompagnant",subtitle:"Objectifs partagés, méthode, lien, sécurité, utilité",
      description:"20 affirmations et 4 questions écrites sur l'accompagnement que tu reçois : objectifs partagés, façon de travailler, lien et confiance, sécurité pour tout dire, utilité. Sois franc : tes réponses servent à ajuster le travail.",
      duration:"5 à 10 min",
      instructions:"Pense à tes séances avec la personne qui t'accompagne. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois franc : tes réponses servent à ajuster le travail.",
      note:"10 = alliance solide. C'est ton retour sur l'accompagnement, utile pour ajuster le travail ; ce n'est pas un jugement sur toi. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Alliance de travail vue par la personne accompagnée : objectifs partagés, façon de travailler, lien et confiance, sécurité pour tout dire, utilité et progrès. Affirmations notées de 1 à 5 (10 = alliance solide) et questions écrites. Questionnaire propre à l'appli, seuils non validés.",
      sys:"Le texte analysé est un retour sur l'accompagnement du praticien lui-même : lis-le comme une information pour ajuster son travail, sans te défendre ni lui plaire. Repère les écarts entre la confiance affichée et ce que la personne n'ose pas dire.",
      struct:"Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Points d'appui ; ## Ce qui est à ajuster (hypothèses) ; ## Ce que la personne n'ose peut-être pas dire ; ## Ajustements concrets proposés (3 maximum).",
      dims:[["obj","Objectifs partagés","Objectifs"],["tac","Façon de travailler","Méthode"],["lie","Lien et confiance","Lien"],["sec","Sécurité pour tout dire","Sécurité"],["uti","Utilité et progrès","Utilité"]],
      Q:[
        ["a1","obj","Je sais ce que je viens chercher dans cet accompagnement.",0],
        ["a2","obj","La personne qui m'accompagne et moi sommes d'accord sur les objectifs.",0],
        ["a3","obj","Les sujets abordés correspondent à ce dont j'ai besoin.",0],
        ["a4","obj","Nous revenons régulièrement sur mes objectifs.",0],
        ["a5","tac","La façon de travailler (échanges, exercices, mises en situation) me convient.",0],
        ["a6","tac","Je sais ce que je dois préparer ou faire entre deux séances.",0],
        ["a7","tac","Le temps de séance est bien utilisé.",0],
        ["a8","tac","Je repars avec des pistes concrètes.",0],
        ["a9","lie","Je me sens respecté par la personne qui m'accompagne.",0],
        ["a10","lie","Je me sens compris.",0],
        ["a11","lie","Je peux être honnête sur mes difficultés.",0],
        ["a12","lie","Elle me parle franchement, même quand c'est inconfortable.",0],
        ["a13","sec","Je peux parler d'un échec ou d'un moment où je me suis senti nul sans crainte d'être jugé.",0],
        ["a14","sec","Je n'ai pas peur que ce que je dis soit utilisé contre moi.",0],
        ["a15","sec","Je cache des choses à la personne qui m'accompagne par peur de son regard.",1],
        ["a16","sec","Je me sens libre de dire quand je ne suis pas d'accord.",0],
        ["a17","uti","Cet accompagnement m'aide à progresser.",0],
        ["a18","uti","Il m'aide à mieux me connaître.",0],
        ["a19","uti","Il me donne plus de confiance.",0],
        ["a20","uti","Je mets en pratique ce que nous avons travaillé.",0]
      ],
      words:[
        ["aw1","Ce qui m'aide le plus","Ce qui m'aide le plus dans l'accompagnement."],
        ["aw2","Ce que j'aimerais changer","Ce que j'aimerais changer dans notre façon de travailler."],
        ["aw3","Ce que je n'ose pas dire","Ce que je n'ose pas dire ou apporter en séance, et pourquoi."],
        ["aw4","Mes attentes","Ce que j'attends des prochaines séances."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.sec!=null&&g.sec<5&&g.lie!=null&&g.lie>=7)o.push({tone:'info',text:"Lien jugé bon mais peu de sécurité pour parler de ses échecs : la personne apprécie la relation tout en se protégeant. À explorer avec elle."});
        if(g.uti!=null&&g.uti<5)o.push({tone:'warn',text:"Utilité perçue faible : revoir les objectifs et la méthode avec la personne."});
        if(g.obj!=null&&g.obj<5)o.push({tone:'warn',text:"Objectifs peu partagés : prendre un temps pour les redéfinir ensemble."});
        return o}
    });

    /* ---------- 2. Préparer ma séance (sans note) ---------- */
    mk({id:'prepaseance',title:"Préparer ma séance",subtitle:"Situation, question, essais, ressenti, attentes",
      description:"7 questions écrites à remplir avant une séance : la situation que tu apportes, ta question, ce que tu as déjà essayé, ce que tu as ressenti, ce que tu veux en repartir avec. Pas de note.",
      duration:"10 min",textOnly:true,
      instructions:"Prépare ta prochaine séance. Ne mets aucun nom : décris les personnes par un repère (rôle, lien). Tu peux laisser une case vide.",
      wordsTitle:"Ma séance",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      ctx:"Préparation d'une séance par la personne accompagnée : situation apportée (sans nom), question posée, ce qui a été essayé, ressenti, difficulté principale, attente, urgence. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Reformule la question réelle de la personne (souvent différente de la question posée), distingue ce qui relève de la situation, des émotions, de la relation ou du projet, et propose un plan de séance de 45 minutes.",
      struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## La question réelle (hypothèse) ; ## Ce qui est en jeu ; ## Plan de séance proposé (45 minutes) ; ## Questions à poser au début de la séance (5 maximum).",
      words:[
        ["ps1","La situation","La situation que j'apporte, en quelques lignes (sans nom).","Ce qui s'est passé, depuis quand, avec qui (un repère, pas un nom)."],
        ["ps2","Ma question","Ma question pour cette séance : ce que je veux comprendre, décider ou changer."],
        ["ps3","Ce que j'ai déjà essayé","Ce que j'ai déjà essayé, et ce que cela a donné."],
        ["ps4","Ce que j'ai ressenti","Ce que j'ai ressenti (émotions, corps, pensées)."],
        ["ps5","Ma difficulté principale","Ce qui me met le plus en difficulté : la situation, mes émotions, quelqu'un, une décision, autre chose ?"],
        ["ps6","Ce que je veux emporter","Ce que j'aimerais repartir avec à la fin de la séance."],
        ["ps7","Urgence","Degré d'urgence (faible, moyen, fort) et pourquoi."]
      ]
    });

    /* ---------- 3. Après la séance (sans note) ---------- */
    /* 5.12.124 (veille) : trois questions notées de 0 à 10 sur l'alliance de la séance (dimension « Notre séance »), avant les questions écrites ; suivies d'une séance à l'autre. */
    var SEA={scale:{min:0,max:10},scaleTitle:"De 0 (pas du tout) à 10 (tout à fait)",low:"pas du tout",high:"tout à fait"};
    mk({id:'apresseance',title:"Après la séance",subtitle:"Ce qui a marché, ce qui a coincé, ce que j'en retiens",
      description:"3 questions notées et 8 questions écrites pour faire le point après une séance : comment nous avons travaillé, ce qui t'a aidé, ce qui a coincé, ce que tu retiens, ce que tu feras avant la prochaine.",
      duration:"10 min",
      dims:[["sea","Notre séance","Séance"]],
      Q:[["as1","sea","Nous avons travaillé sur ce qui était important pour moi.",0,SEA],["as2","sea","La façon de travailler aujourd'hui m'a convenu.",0,SEA],["as3","sea","Je me suis senti(e) écouté(e) et respecté(e).",0,SEA]],
      readings:function(its){var l=its.filter(function(i){return /^as[123]$/.test(i.id)&&typeof i.raw==='number'});if(l.length<3)return [];var lo=l.filter(function(i){return i.raw<=6});return lo.length?[{tone:'warn',text:"Alliance de la séance à reprendre : "+lo.map(function(i){return 'question '+i.code+' ('+i.raw+'/10)'}).join(', ')+". En parler au début de la prochaine séance, sans se défendre."}]:[{tone:'good',text:"Alliance de la séance solide (les trois notes sont à 7 ou plus)."}]},
      instructions:"Fais le point sur la séance que tu viens de vivre : d'abord trois notes de 0 à 10, puis quelques lignes. Ne mets aucun nom : décris les personnes par un repère. Tu peux laisser une case vide dans les questions écrites.",
      wordsTitle:"Mon point après la séance",
      note:"10 = alliance solide sur la séance (notes de 0 à 10, sans inversion). À suivre d'une séance à l'autre ; la lecture des questions écrites se fait par l'analyse IA et en séance.",
      ctx:"Retour de la personne accompagnée après une séance : trois notes de 0 à 10 sur l'alliance de la séance (travail sur ce qui compte pour elle, façon de travailler, écoute et respect), puis ce qui a été abordé, ce qui l'a aidée, ce qui a coincé ou gêné, ce qu'elle retient, ressenti, ce qu'elle veut tester, action avant la prochaine séance. Notes de 0 à 10 et réponses écrites.",
      sys:"Tu reçois uniquement des textes. Repère ce que la personne retient comme utile, ce qui a coincé (séance, méthode, relation, ou elle-même) et l'écart entre ce qu'elle dit retenir et ce qu'elle compte faire ; ce retour peut aussi servir au praticien pour ajuster sa façon de conduire la séance.",
      struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## Ce qui a servi ; ## Ce qui a coincé (hypothèses) ; ## Ce que la personne retient et prévoit ; ## Ajustements possibles pour la prochaine séance (3 maximum).",
      words:[
        ["ap1","La séance en quelques lignes","La séance en quelques lignes : ce dont nous avons parlé, ce que nous avons fait."],
        ["ap2","Ce qui m'a aidé","Ce qui m'a aidé pendant la séance."],
        ["ap3","Ce qui a coincé","Ce qui a coincé ou m'a gêné."],
        ["ap4","Ce que je retiens","Ce que je retiens de la séance (une idée, une phrase, un exercice)."],
        ["ap5","Ce que j'aurais voulu aborder","Ce que j'aurais voulu aborder et que nous n'avons pas abordé."],
        ["ap6","Ce que j'ai ressenti","Ce que j'ai ressenti pendant et après la séance."],
        ["ap7","Ce que je veux tester","Ce que je veux tester d'ici la prochaine séance."],
        ["ap8","Avant la prochaine séance","Ce que je fais concrètement avant la prochaine séance."]
      ]
    });

    /* ---------- 4. Mes outils mentaux (lot 2, 1.61) ---------- */
    mk({id:'outilsmentaux',title:"Mes outils mentaux",subtitle:"Images, routines, respiration, pensées, attention, objectifs, choix des outils",
      description:"28 affirmations sur ce que tu sais déjà utiliser pour te préparer, te calmer, te concentrer et te fixer des objectifs, et 4 questions écrites. Pas un examen : cela montre quels outils tu as et lesquels te manquent.",
      duration:"10 min",
      instructions:"Pense à ce que tu utilises vraiment quand tu en as besoin. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois honnête : il ne s'agit pas d'un examen.",
      note:"10 = outil bien installé. Auto-évaluation de ce que la personne dit savoir faire, pas une mesure externe ; l'appli ne vérifie pas l'efficacité des outils. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Auto-évaluation par la personne accompagnée de ses outils mentaux : images mentales, routines, respiration et relâchement, pensées et dialogue interne, attention, objectifs et plan, choix et adaptation des outils. Affirmations notées de 1 à 5 (10 = outil bien installé) et questions écrites. Questionnaire propre à l'appli, seuils non validés.",
      sys:"Une auto-évaluation peut sous-estimer ou surestimer : propose de la vérifier par la pratique en séance. Repère un répertoire étroit (un outil pour tout), des outils connus mais peu utilisés, et ceux qui n'ont pas marché. Si la personne décrit une anxiété importante ou des symptômes physiques, oriente vers un professionnel de santé.",
      struct:"Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Outils installés ; ## Outils à installer ou à consolider (hypothèses) ; ## Ce qui n'a pas marché et pourquoi ; ## Plan d'essai sur quatre semaines (3 outils maximum, concrets).",
      dims:[["ima","Images mentales","Images"],["rou","Routines et préparation","Routines"],["res","Respiration et relâchement","Régulation"],["cog","Pensées et dialogue interne","Pensées"],["att","Attention et concentration","Attention"],["obj","Objectifs et plan","Objectifs"],["cho","Choisir et adapter ses outils","Choix"]],
      Q:[
        ["o1","ima","Je sais me représenter mentalement une situation importante avant qu'elle arrive.",0],
        ["o2","ima","Je sais adapter mes images (vues de l'intérieur ou de l'extérieur, avec les sensations) à ce que je vis.",0],
        ["o3","ima","Quand mes images sont négatives ou envahissantes, je sais en changer.",0],
        ["o4","ima","J'intègre mes images mentales à ma préparation.",0],
        ["o5","rou","J'ai une routine de préparation qui me convient.",0],
        ["o6","rou","Je sais distinguer une routine utile d'un rituel rigide ou d'une superstition.",0],
        ["o7","rou","Je sais adapter ma routine quand le contexte change ou que le temps manque.",0],
        ["o8","rou","Je teste et j'ajuste ma routine après coup.",0],
        ["o9","res","Je connais une technique de respiration ou de relâchement qui marche pour moi.",0],
        ["o10","res","Je sais baisser mon activation quand elle est trop haute et la monter quand elle est trop basse.",0],
        ["o11","res","Je pratique ces techniques régulièrement, pas seulement dans l'urgence.",0],
        ["o12","res","Quand ma tension devient trop forte, je sais demander de l'aide.",0],
        ["o13","cog","Je repère les pensées qui me gênent au moment où elles arrivent.",0],
        ["o14","cog","Je me parle d'une façon utile et crédible pour moi.",0],
        ["o15","cog","Je sais prendre du recul sans me forcer à penser positif.",0],
        ["o16","cog","Je rumine longtemps après une erreur ou une difficulté.",1],
        ["o17","att","Je sais recentrer mon attention quand elle part.",0],
        ["o18","att","Je sais gérer les distractions et les imprévus.",0],
        ["o19","att","Je sais me poser et être présent dans l'instant quand j'en ai besoin.",0],
        ["o20","att","Je sais repérer quand mon problème n'est pas la concentration mais autre chose.",0],
        ["o21","obj","Je sais me fixer des objectifs de résultat, de performance et de processus.",0],
        ["o22","obj","Je sais construire un plan sur une saison ou jusqu'à une échéance.",0],
        ["o23","obj","Je sais mesurer si ce que je fais fonctionne.",0],
        ["o24","obj","Je sais abandonner ou changer un plan qui ne marche pas.",0],
        ["o25","cho","Je choisis un outil selon ma situation, pas par habitude.",0],
        ["o26","cho","Je sais pourquoi j'utilise chacun de mes outils.",0],
        ["o27","cho","J'accepte de renoncer à un outil que j'aime s'il ne m'aide pas.",0],
        ["o28","cho","Je sais expliquer simplement mes outils à quelqu'un d'autre.",0]
      ],
      words:[
        ["ow1","L'outil qui marche le mieux pour moi","L'outil qui marche le mieux pour moi, avec un exemple d'utilisation."],
        ["ow2","L'outil que je voudrais apprendre","L'outil ou la méthode que je voudrais apprendre ou approfondir."],
        ["ow3","Un outil qui n'a pas marché","Un outil qui n'a pas marché pour moi : que s'est-il passé ?"],
        ["ow4","Comment je choisis","Comment je choisis un outil dans une situation donnée."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.cho!=null&&g.cho<5)o.push({tone:'warn',text:"Choix des outils peu fondé sur la situation ou sur leurs limites : risque d'appliquer l'outil favori à tout. À explorer en séance."});
        if(g.res!=null&&g.res<5)o.push({tone:'info',text:"Régulation de l'activation moins installée, ou difficulté à demander de l'aide quand la tension est forte : vérifier la conduite à tenir face à une anxiété importante (orienter si nécessaire)."});
        if(g.obj!=null&&g.obj<5)o.push({tone:'info',text:"Peu de mesure des effets du travail : proposer des indicateurs simples (retours de la personne, repères avant / après)."});
        return o}
    });

    /* ---------- 5. Mon cadre et mes limites (lot 2, 1.61) ---------- */
    mk({id:'moncadre',title:"Mon cadre et mes limites",subtitle:"Confidentialité, limites de l'accompagnement, frontières, autonomie, entourage",
      description:"20 affirmations et 4 questions écrites sur le cadre de l'accompagnement : ce qui reste confidentiel, ce que tu attends et ce que tu ne peux pas en attendre, la bonne distance, ton autonomie, le rôle de ton entourage (parents, club, employeur).",
      duration:"10 min",
      instructions:"Pense à l'accompagnement que tu reçois. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"10 = cadre clair. Ce questionnaire n'est pas un contrôle ni un avis juridique : il sert à repérer ce qui mérite d'être clarifié ensemble. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Cadre de l'accompagnement vu par la personne accompagnée : confidentialité et partage d'informations, limites de ce qu'on peut attendre de l'accompagnement et orientation, frontières de la relation, autonomie et dépendance, rôle de l'entourage (parents, club, employeur). Affirmations notées de 1 à 5 (10 = cadre clair) et questions écrites. Questionnaire propre à l'appli, ni contrôle déontologique ni avis juridique.",
      sys:"Signale en premier tout point qui touche à la sécurité de la personne (mineur, danger, orientation médicale) ou à la confidentialité. Ne donne aucun avis juridique : indique ce qui est à clarifier avec la personne et, au besoin, avec ton propre cadre professionnel.",
      struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## Ce qui est clair pour la personne ; ## Ce qui est flou (hypothèses) ; ## À clarifier avec elle en séance (4 maximum).",
      dims:[["con","Confidentialité et partage","Confidentialité"],["lim","Limites de l'accompagnement","Limites"],["fro","Frontières de la relation","Frontières"],["aut","Autonomie","Autonomie"],["ent","Entourage","Entourage"]],
      Q:[
        ["k1","con","Je sais ce qui reste confidentiel entre nous et dans quels cas ce ne le serait pas.",0],
        ["k2","con","Je sais ce que la personne qui m'accompagne fait de ses notes sur moi.",0],
        ["k3","con","Elle me demande mon accord avant de partager une information avec quelqu'un d'autre.",0],
        ["k4","con","Je suis à l'aise avec la façon dont mes données (messages, documents, enregistrements) sont protégées.",0],
        ["k5","lim","Je sais ce que cet accompagnement peut m'apporter et ce qu'il ne peut pas m'apporter.",0],
        ["k6","lim","Elle me dit clairement quand une question relève d'un autre professionnel (médecin, kinésithérapeute, autre spécialiste).",0],
        ["k7","lim","J'attends de cet accompagnement qu'il règle des choses qui relèvent d'un soin médical.",1],
        ["k8","lim","Je sais vers qui me tourner pour ce qui dépasse le cadre de nos séances.",0],
        ["k9","fro","Nous gardons une relation professionnelle claire.",0],
        ["k10","fro","Je sais ce qui est possible entre les séances (messages, appels) et ce qui ne l'est pas.",0],
        ["k11","fro","Je me sens libre de refuser une proposition ou une question qui me met mal à l'aise.",0],
        ["k12","fro","Je dis à la personne qui m'accompagne quand quelque chose dans la relation me gêne.",0],
        ["k13","aut","Je me sens capable de mettre en pratique ce que nous travaillons sans que la personne soit là.",0],
        ["k14","aut","Je sais comment cet accompagnement se terminera.",0],
        ["k15","aut","J'ai besoin des séances pour me sentir capable d'agir.",1],
        ["k16","aut","Je garde mes décisions : l'accompagnement m'éclaire sans décider à ma place.",0],
        ["k17","ent","Je sais qui est la personne accompagnée dans ce travail (moi) et ce que les autres peuvent en savoir.",0],
        ["k18","ent","Mes parents, mon club ou mon employeur savent à quoi sert cet accompagnement.",0],
        ["k19","ent","Je me sens sous la pression de quelqu'un de mon entourage au sujet de cet accompagnement.",1],
        ["k20","ent","Je sais à qui parler si quelque chose me met en danger ou si quelqu'un me fait du mal.",0,{noAI:true}]
      ],
      words:[
        ["kw1","Ce qui m'a mis mal à l'aise","Une situation où le cadre ne m'a pas paru clair ou m'a mis mal à l'aise (sans nom)."],
        ["kw2","Ce que j'aimerais savoir","Ce que j'aimerais savoir sur la façon dont mes informations sont utilisées."],
        ["kw3","Ce que j'attends de mon entourage","Ce que j'attends de mon entourage (parents, club, employeur) par rapport à cet accompagnement."],
        ["kw4","Le point à clarifier","Le point du cadre que je voudrais clarifier en priorité."]
      ],
      alerts:function(its){var o=[],a=raw(its,'k20'),b=raw(its,'k7');
        if(a!=null&&a<=2)o.push({text:"La personne dit ne pas savoir à qui parler si elle était en danger ou si quelqu'un lui faisait du mal : clarifier avec elle, dès la prochaine séance, ses points d'appui (en France, 119 pour un mineur en danger). Cette alerte n'est pas dans le compte rendu de l'athlète."});
        if(b!=null&&b>=4)o.push({text:"La personne attend de l'accompagnement qu'il règle des difficultés qui relèvent d'un soin médical : clarifier ce que l'accompagnement peut et ne peut pas faire et envisager une orientation. Cette alerte n'est pas dans le compte rendu de l'athlète."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.con!=null&&g.con<5)o.push({tone:'warn',text:"Confidentialité et partage d'informations peu clairs pour la personne : reprendre le cadre avec elle (ce qui reste entre nous, ce qui peut être partagé et avec son accord)."});
        if(g.ent!=null&&g.ent<5)o.push({tone:'warn',text:"Rôle de l'entourage (parents, club, employeur) flou ou pesant : risque de confusion sur qui est la personne accompagnée et sur ce qui peut être transmis."});
        if(g.aut!=null&&g.aut<5)o.push({tone:'info',text:"Autonomie fragile (besoin des séances pour agir, fin de l'accompagnement non anticipée) : à explorer avec elle, sans jugement."});
        return o}
    });

    /* ---------- 6. Bilan d'accompagnement (sans note, lot 2, 1.61) ---------- */
    mk({id:'bilanaccomp',title:"Bilan d'accompagnement",subtitle:"Objectifs de départ, changements, ce qui a servi, la suite",
      description:"12 questions écrites pour faire le point à la fin d'un cycle d'accompagnement : tes objectifs de départ, ce qui a changé, ce qui t'a servi, ce qui reste à travailler, ce que tu gardes, ton ressenti sur les séances et tes prochaines étapes. Pas de note.",
      duration:"15 min",textOnly:true,
      instructions:"Fais le point sur ce cycle d'accompagnement. Il n'y a pas de bonne ou de mauvaise réponse : sois franc, cela sert à ajuster la suite. Ne mets aucun nom de personne.",
      wordsTitle:"Mon bilan",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. À rapprocher du « Début d'accompagnement » et de l'« Alliance avec mon accompagnant ».",
      ctx:"Bilan de fin de cycle d'accompagnement par la personne accompagnée : objectifs de départ, changements dans sa vie et dans l'image qu'elle a d'elle-même, ce qui a le plus et le moins servi, ce qu'elle applique déjà, ce qui reste à travailler, ce qu'elle garde seule, prochaines étapes. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Compare les objectifs de départ et les changements décrits (accomplis, partiels, non traités), repère ce qui a servi et ce qui a manqué, et propose les suites possibles (poursuivre, espacer, clôturer, orienter).",
      struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## Objectifs de départ et ce qui a changé ; ## Ce qui a servi et ce qui a manqué ; ## Ce qui reste à travailler ; ## Suites possibles (hypothèses).",
      words:[
        ["bf1","Mes objectifs du début","Mes objectifs au début de cet accompagnement."],
        ["bf2","Ce qui a changé dans ma vie","Ce qui a changé pour moi (sport, travail, relations, quotidien)."],
        ["bf3","Ce qui a changé dans mon image de moi","Ce qui a changé dans ma façon de me voir."],
        ["bf4","Ce qui m'a le plus servi","Ce qui m'a le plus servi dans l'accompagnement."],
        ["bf5","Ce qui m'a le moins servi","Ce qui m'a le moins servi ou ce qui a manqué."],
        ["bf6","Ce que j'applique déjà","Ce que j'applique déjà au quotidien (exemples)."],
        ["bf7","Ce qui reste à travailler","Ce qui reste à travailler."],
        ["bf8","Ce que je garde seul","Ce que je garde sans les séances et avec quoi je me soutiens."],
        ["bf9","Mes prochaines étapes","Mes prochaines étapes."],
        ["bf10","Ce que je voudrais dire","Ce que je voudrais dire à la personne qui m'a accompagné."],
        ["bf11","Mon ressenti sur les séances","Comment j'ai vécu les séances (rythme, durée, cadre, ambiance)."],
        ["bf12","Ce que je changerais","Ce que je changerais dans la façon dont on a travaillé."]
      ]
    });

    /* ---------- 7. Ma façon d'être avec les autres (lot 3, 1.62) ---------- */
    mk({id:'monstyle',title:"Ma façon d'être avec les autres",subtitle:"Ouverture, autonomie, s'affirmer, franchise, vivre l'échec des autres",
      description:"20 affirmations et 4 questions écrites sur ta façon d'être dans un groupe, une équipe ou une relation de travail : accueillir un avis différent, laisser les autres chercher, t'affirmer, dire les choses, vivre l'échec d'un autre.",
      duration:"10 min",
      instructions:"Pense à ta façon d'être avec les personnes de ton groupe ou de ton travail. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"10 = posture ajustée. Il n'y a pas de bon style unique : une note basse signale un point à explorer, pas un défaut. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Style relationnel de la personne accompagnée dans un groupe, une équipe ou une relation de travail : ouverture aux avis différents, autonomie laissée aux autres, capacité à s'affirmer et à cadrer, franchise, rapport à l'échec des autres. Affirmations notées de 1 à 5 (10 = posture ajustée) et questions écrites. Questionnaire propre à l'appli, seuils non validés.",
      sys:"Il n'y a pas de bon style unique : présente des tendances, jamais des défauts. Repère les écarts entre ce que la personne dit vouloir et ce qu'elle décrit faire, et ce qui relève du besoin d'être utile ou de bien faire.",
      struct:"Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Points d'appui ; ## Tendances à explorer (hypothèses) ; ## Questions à poser (5 maximum) ; ## Pistes concrètes (3 maximum).",
      dims:[["ouv","Ouverture aux autres avis","Ouverture"],["aut","Autonomie laissée aux autres","Autonomie"],["aff","S'affirmer et cadrer","S'affirmer"],["fra","Franchise","Franchise"],["ech","Vivre l'échec des autres","Échec des autres"]],
      Q:[
        ["y1","ouv","Je garde mon opinion de côté quand quelqu'un fait un choix différent du mien.",0],
        ["y2","ouv","Je juge intérieurement les personnes qui ne suivent pas mes conseils.",1],
        ["y3","ouv","Je peux travailler avec quelqu'un dont les valeurs sont très éloignées des miennes.",0],
        ["y4","ouv","Je reste curieux plutôt que persuadé d'avoir compris.",0],
        ["y5","aut","Je laisse les autres trouver leurs solutions, même si cela prend du temps.",0],
        ["y6","aut","Je donne vite la réponse quand je la vois.",1],
        ["y7","aut","J'ai besoin que les autres progressent pour me sentir utile.",1],
        ["y8","aut","Je me sens responsable des résultats des autres.",1],
        ["y9","aff","Je sais prendre la direction quand la situation l'exige (urgence, blocage).",0],
        ["y10","aff","Je donne mon avis en le présentant comme un avis.",0],
        ["y11","aff","J'ai du mal à poser un cadre par peur de déplaire.",1],
        ["y12","aff","J'ose recadrer une discussion qui part dans tous les sens.",0],
        ["y13","fra","Je dis ce que je vois, même si c'est difficile à entendre.",0],
        ["y14","fra","J'évite de confronter quelqu'un pour préserver la relation.",1],
        ["y15","fra","Je dis quand je ne suis pas d'accord.",0],
        ["y16","fra","Je nomme avec tact un écart entre ce que quelqu'un dit et ce qu'il fait.",0],
        ["y17","ech","Je supporte que quelqu'un n'avance pas sans le vivre comme mon échec.",0],
        ["y18","ech","L'échec d'un proche ou de {{pair}} me touche personnellement.",1],
        ["y19","ech","Je me sens coupable quand quelqu'un renonce ou arrête.",1],
        ["y20","ech","Je valorise les petites avancées plutôt que d'attendre les grands résultats.",0]
      ],
      words:[
        ["yw1","Mon style en trois mots","Ma façon d'être avec les autres en trois mots, avec un exemple pour chacun."],
        ["yw2","Une fois où j'ai trop guidé","Une situation où j'ai trop guidé ou donné la réponse : que s'est-il passé ?"],
        ["yw3","Une fois où je n'ai pas osé dire","Une situation où je n'ai pas osé cadrer ou dire les choses : que s'est-il passé ?"],
        ["yw4","La personne la plus difficile pour moi","Le type de personne avec qui je suis le moins à l'aise, et pourquoi."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.aut!=null&&g.aut<5)o.push({tone:'info',text:"Besoin d'être utile ou de porter les autres : la personne tend à guider ou à se sentir responsable de leurs résultats. Hypothèse à explorer (origine, coût pour elle)."});
        if(g.fra!=null&&g.fra<5&&g.ouv!=null&&g.ouv>=6)o.push({tone:'info',text:"Ouverture solide mais franchise faible : risque de ne pas dire ce qui bloque pour préserver la relation. À travailler en séance."});
        if(g.ech!=null&&g.ech<5)o.push({tone:'info',text:"L'échec ou le renoncement des autres touche la personne personnellement : voir aussi « Mes réactions dans l'effort et la relation »."});
        return o}
    });

    /* ---------- 8. Mes réactions dans l'effort et la relation (lot 3, 1.62) ---------- */
    mk({id:'mesreactions',title:"Mes réactions dans l'effort et la relation",subtitle:"Résonances, agacement, évitement, engagement excessif, ressources après coup",
      description:"20 affirmations et 4 questions écrites sur ce que tu ressens à l'entraînement, au travail et dans la relation : ce qui te touche, t'agace, ce que tu évites, ce que tu donnes en trop et comment tu récupères ensuite.",
      duration:"10 min",kind:'fre',
      instructions:"Pense aux derniers mois. Indique à quelle fréquence chaque affirmation est vraie : de 1 (presque jamais) à 5 (presque toujours).",
      note:"10 = réactions bien gérées. C'est un outil de travail, pas un jugement : ressentir est normal, ce qui compte est de le repérer et d'en parler. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Réactions de la personne accompagnée dans l'effort et la relation : résonances avec son histoire, agacement, évitement de sujets difficiles, engagement excessif, ressources pour récupérer. Affirmations de fréquence 1 à 5 (10 = réactions bien gérées) et questions écrites. Questionnaire propre à l'appli, seuils non validés ; aucun diagnostic.",
      sys:"Ressentir est normal : ne pathologise rien. Repère ce qui revient (personnes, situations, sujets évités), le coût pour la personne, et les ressources qu'elle a déjà. Signale en premier un épuisement marqué.",
      struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## Ce qui revient ; ## Ressources déjà là ; ## Pistes à explorer en séance (hypothèses, 3 maximum).",
      dims:[["ide","Résonances avec mon histoire","Résonances"],["irr","Agacement","Agacement"],["evi","Évitement des sujets difficiles","Évitement"],["imp","Engagement excessif","Engagement"],["ret","Ressources après coup","Ressources"]],
      Q:[
        ["r1","ide","Une situation vécue par quelqu'un d'autre me renvoie tellement à la mienne que j'en oublie la sienne.",1],
        ["r2","ide","Je repère quand ce que je vis réveille un souvenir ou une émotion ancienne.",0],
        ["r3","ide","Certaines personnes me rappellent quelqu'un de ma vie, et cela change ma façon d'être avec elles.",1],
        ["r4","ide","Je prends de la distance quand une situation me touche trop.",0],
        ["r5","irr","Je suis agacé par les personnes qui ne font pas ce qui était convenu.",1],
        ["r6","irr","Je repère mon agacement et je l'utilise comme une information.",0],
        ["r7","irr","Je m'en veux de ressentir de l'agacement ou de l'ennui.",1],
        ["r8","irr","Je garde une attitude correcte avec une personne qui m'irrite.",0],
        ["r9","evi","Il y a des sujets que j'évite parce qu'ils me mettent mal à l'aise.",1],
        ["r10","evi","Je repousse l'annonce d'une mauvaise nouvelle ou d'une limite.",1],
        ["r11","evi","Je change de sujet quand l'émotion monte.",1],
        ["r12","evi","J'ose dire ce que je ressens dans une relation quand c'est utile.",0],
        ["r13","imp","Je pense à certaines situations en dehors du moment présent, au point d'en être envahi.",1],
        ["r14","imp","Je donne plus de temps ou d'énergie que prévu, par peur de décevoir.",1],
        ["r15","imp","Je dépasse mes limites (sommeil, repos, blessure, temps libre) par engagement.",1],
        ["r16","imp","J'arrive à laisser une journée difficile derrière moi une fois terminée.",0],
        ["r17","ret","J'ai un rituel pour me décharger après un moment difficile.",0],
        ["r18","ret","Je peux parler de ce que je vis à quelqu'un de confiance.",0],
        ["r19","ret","Après un moment éprouvant, je suis vidé pendant plusieurs heures.",1],
        ["r20","ret","Je me sens soutenu dans ce que j'éprouve.",0]
      ],
      words:[
        ["rw1","Un moment qui m'a marqué","Un moment récent qui m'a marqué (sans nom : un repère suffit) : qu'est-ce qui m'a touché ?"],
        ["rw2","Ce qui me déstabilise","La personne ou le type de situation qui me déstabilise le plus."],
        ["rw3","Ce que je ressens dans mon corps","Ce que je ressens dans mon corps quand c'est difficile."],
        ["rw4","Ce que j'aimerais comprendre","Ce que j'aimerais comprendre de mes réactions."]
      ],
      alerts:function(its){var o=[],a=raw(its,'r15');
        if(a!=null&&a>=4)o.push({text:"La personne dit dépasser souvent ses limites (sommeil, repos, blessure) par engagement : à aborder avec tact en séance, avec le risque de surcharge ; une douleur ou une blessure est orientée vers un kinésithérapeute ou un médecin. Cette alerte n'est pas dans le compte rendu de l'athlète."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.ide!=null&&g.ide<5)o.push({tone:'info',text:"Résonances fortes : ce que vivent les autres rejoint l'histoire de la personne. Hypothèse à explorer en séance (ce que cela réveille, ce que cela change dans ses réactions)."});
        if(g.evi!=null&&g.evi<5)o.push({tone:'info',text:"Évitement de certains sujets : repérer lesquels et ce qu'ils éveillent."});
        if(g.ret!=null&&g.ret<4)o.push({tone:'warn',text:"Peu de ressources pour récupérer après les moments difficiles : voir aussi « Fatigue et surcharge »."});
        return o}
    });

    /* ---------- 9. Mises en situation (sans note, lot 3, 1.62) ---------- */
    (function(){
      var HINT="Ce que je fais concrètement, ce que je dis, ce que je ne fais pas, et pourquoi.";
      var C=[
        ["Le rôle qui change",{base:"Ton entraîneur te place sur le banc ou change ton rôle sans t'expliquer pourquoi, à quelques jours d'une échéance importante.",cabinet:"Ton responsable change tes missions ou ton rôle sans t'expliquer pourquoi, à quelques jours d'une échéance importante."}],
        ["L'erreur décisive",{base:"Tu commets une erreur à un moment décisif et tu sens que les autres te regardent.",cabinet:"Tu commets une erreur à un moment décisif devant les autres et tu sens leurs regards."}],
        ["La confidence",{base:"{{Pair}} ou un ami te confie qu'il va très mal et te demande de n'en parler à personne.",cabinet:"Un collègue ou un ami te confie qu'il va très mal et te demande de n'en parler à personne."}],
        ["Les attentes des proches",{base:"Tes parents ou tes proches veulent que tu fasses un choix de sport ou de club qui n'est pas le tien.",cabinet:"Tes proches veulent que tu fasses un choix de vie ou de travail qui n'est pas le tien."}],
        ["Continuer ou s'arrêter",{base:"Tu as mal depuis plusieurs jours, mais une échéance importante approche et tout le monde compte sur toi.",cabinet:"Tu es épuisé depuis plusieurs semaines, mais une échéance importante approche et tout le monde compte sur toi."}],
        ["Deux avis contraires",{base:"Ton entraîneur te dit une chose et la personne qui t'accompagne t'en dit une autre.",cabinet:"Deux personnes en qui tu as confiance te donnent des conseils opposés sur la même décision."}],
        ["La veille",{base:"La veille d'une compétition, tu doutes de tout et tu n'arrives pas à dormir.",cabinet:"La veille d'un moment important, tu doutes de tout et tu n'arrives pas à dormir."}],
        ["La critique injuste",{base:"Quelqu'un te critique devant le groupe, à ton avis injustement.",cabinet:"Quelqu'un te critique devant d'autres, à ton avis injustement."}],
        ["Pas de progrès",{base:"Depuis plusieurs semaines, tu travailles beaucoup et tu n'as pas l'impression de progresser.",cabinet:"Depuis plusieurs semaines, tu fais ce qu'il faut et tu n'as pas l'impression que cela change quoi que ce soit."}],
        ["L'envie de tout arrêter",{base:"Un soir, tu te dis que tu as envie de tout arrêter : ton sport, ton projet, tout.",cabinet:"Un soir, tu te dis que tu as envie de tout arrêter : ton projet, ton travail, tout."}]
      ];
      mk({id:'situations',title:"Mises en situation",subtitle:"Dix situations : rôle, erreur, confidence, proches, douleur, avis contraires, doute",
        description:"10 situations à traiter par écrit : un rôle qui change, une erreur, une confidence, les attentes des proches, continuer ou s'arrêter, deux avis contraires, la veille d'un moment important, une critique injuste, l'absence de progrès, l'envie de tout arrêter. Pas de note.",
        duration:"30 à 40 min",textOnly:true,
        instructions:"Pour chaque situation, écris ce que tu ferais réellement, avec tes mots, et pourquoi. Il n'y a pas de réponse unique : ce qui compte est de montrer ta façon de décider. Si une situation te rappelle quelque chose de réel qui te pèse, tu peux le dire en séance. Tu peux laisser une case vide.",
        wordsTitle:"Les situations",
        note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Ce n'est pas une évaluation de la personne.",
        ctx:"Dix mises en situation proposées à la personne accompagnée (changement de rôle, erreur décisive, confidence d'un proche, attentes de l'entourage, douleur ou épuisement avant une échéance, avis contraires, veille d'échéance, critique injuste, absence de progrès, envie de tout arrêter). Réponses écrites sur ce qu'elle ferait réellement et pourquoi, sans note.",
        sys:"Pour chaque situation, relève ce qui est solide dans la réponse et ce qui reste à clarifier : ce que la personne fait, ce qu'elle se dit, à qui elle s'adresse, ce qu'elle évite. Signale en premier toute réponse qui évoque une détresse, des idées noires, un danger, de la violence ou un harcèlement (3114 pour la détresse suicidaire, 119 pour un mineur en danger) ; une douleur physique est orientée vers un kinésithérapeute ou un médecin. Ne juge pas la valeur de la personne.",
        struct:"Structure avec des titres « ## » : ## Signaux à vérifier en premier (sinon « Aucun signal repéré ») ; ## Ce qui est solide ; ## Ce qui est à clarifier (une ligne par situation concernée) ; ## Fil rouge (ce qui revient d'une situation à l'autre, hypothèse) ; ## Pistes de travail (3 maximum).",
        words:C.map(function(c,i){return ["cs"+(i+1),c[0],c[1],HINT]})
      });
    })();

    /* ---------- 10. Mes ressources personnelles (lot 3, 1.62) ---------- */
    mk({id:'mesressources',title:"Mes ressources personnelles",subtitle:"Écoute, communication, émotions, organisation, demander de l'aide, apprendre de l'expérience",
      description:"24 affirmations et 4 questions écrites pour repérer tes ressources du quotidien : t'écouter et écouter les autres, t'exprimer, vivre tes émotions, t'organiser, demander de l'aide, apprendre de ce que tu vis.",
      duration:"10 min",
      instructions:"Pense à ta vie en ce moment. Indique à quel point chaque affirmation te correspond : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois honnête : il ne s'agit pas d'un examen.",
      note:"10 = ressource solide. Auto-évaluation de ce que la personne dit savoir faire, pas une mesure externe. Complète le Profil des habiletés mentales, centré sur la performance : ici ce sont les ressources personnelles de tous les jours.",
      ctx:"Ressources personnelles de la personne accompagnée : écoute de soi et des autres, communication, gestion des émotions, organisation et cadre de vie, capacité à demander de l'aide, apprentissage de l'expérience. Affirmations notées de 1 à 5 (10 = ressource solide) et questions écrites. Questionnaire propre à l'appli, seuils non validés.",
      sys:"Une auto-évaluation peut sous-estimer ou surestimer : propose de la vérifier par des situations concrètes. Valorise d'abord les ressources déjà là, puis repère celles à consolider. Signale en premier tout propos qui évoque une détresse.",
      struct:"Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Ressources solides ; ## Ressources à consolider (hypothèses) ; ## Situations concrètes pour les tester ; ## Pistes de travail (3 maximum).",
      dims:[["eco","Écoute de soi et des autres","Écoute"],["com","Communication","Communication"],["emo","Émotions","Émotions"],["org","Organisation et cadre de vie","Organisation"],["aid","Demander de l'aide","Aide"],["exp","Apprendre de l'expérience","Expérience"]],
      Q:[
        ["c1","eco","Je reste présent quand quelqu'un me parle.",0],
        ["c2","eco","Je repère ce qui n'est pas dit (silences, ton, corps) chez les autres.",0],
        ["c3","eco","Je repère ce que je ressens avant de réagir.",0],
        ["c4","eco","Je supporte le silence sans me sentir obligé de le remplir.",0],
        ["c5","com","Je dis clairement ce que je veux et ce dont j'ai besoin.",0],
        ["c6","com","Je reformule pour vérifier que j'ai bien compris.",0],
        ["c7","com","Je peux dire non sans me sentir coupable.",0],
        ["c8","com","Je sais réparer un malentendu.",0],
        ["c9","emo","Je reste stable quand quelqu'un exprime une émotion forte.",0],
        ["c10","emo","Je fais la différence entre mes émotions et celles des autres.",0],
        ["c11","emo","Je laisse passer une émotion forte sans qu'elle décide de mes actes.",0],
        ["c12","emo","Je ne rapporte pas à la maison les tensions de la journée.",0],
        ["c13","org","Je sais fixer un objectif précis et le suivre.",0],
        ["c14","org","Je fais régulièrement le point sur ce qui avance et ce qui ne va pas.",0],
        ["c15","org","Je protège mon temps de repos et de récupération.",0],
        ["c16","org","Je sais terminer ce que j'ai commencé, ou l'arrêter proprement.",0],
        ["c17","aid","Je demande de l'aide quand j'en ai besoin.",0],
        ["c18","aid","J'ai des personnes sur qui compter.",0],
        ["c19","aid","Je sais à qui m'adresser selon le problème (proche, entraîneur, médecin, autre spécialiste).",0],
        ["c20","aid","Je garde mes difficultés pour moi plutôt que d'en parler.",1],
        ["c21","exp","Je fais le point sur ce que je vis pour en apprendre quelque chose.",0],
        ["c22","exp","Je demande des retours et je m'en sers.",0],
        ["c23","exp","Je reconnais mes erreurs devant les autres.",0],
        ["c24","exp","J'apprends régulièrement de nouvelles choses.",0]
      ],
      words:[
        ["cw1","Ma ressource la plus solide","Ma ressource la plus solide, avec un exemple récent."],
        ["cw2","Ma priorité de développement","La ressource que je veux travailler en priorité, et pourquoi."],
        ["cw3","Une situation où j'ai été à l'aise","Une situation récente où j'ai été à l'aise : qu'est-ce que j'ai fait ?"],
        ["cw4","Une situation difficile","Une situation récente où j'ai été en difficulté : qu'est-ce qui s'est passé ?"]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.aid!=null&&g.aid<5)o.push({tone:'warn',text:"Peu de recours à l'aide ou peu de personnes sur qui compter : à explorer en priorité (qui sont les appuis, ce qui freine la demande d'aide)."});
        if(g.emo!=null&&g.emo<5&&g.eco!=null&&g.eco>=7)o.push({tone:'info',text:"Bonne écoute mais gestion des émotions plus fragile : risque d'absorber ce que vivent les autres. Voir aussi « Mes réactions dans l'effort et la relation »."});
        if(g.exp!=null&&g.exp<5)o.push({tone:'info',text:"Peu de recul sur ce qui est vécu : proposer un rituel de bilan court après les moments importants."});
        return o}
    });
  })();
