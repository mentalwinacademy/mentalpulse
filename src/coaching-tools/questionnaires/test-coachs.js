  /* =====================================================================
     ACCOMPAGNEMENT DE COACHS : tests propres à l'appli, réservés au choix « Coach (accompagnement) » (`only:['coach']`), demandés par Darius pour
     accompagner des coachs de tous domaines (pas seulement mental) : identité, légitimité, compétences, style, réactions en séance, cadre et éthique,
     usure, projet professionnel, alliance d'accompagnement, préparation et débrief de séance. Questionnaires de formulation propre à l'appli (pas des
     outils validés, ni leurs items ni leurs seuils), niveau « À tester », formulations neutres (« les personnes que j'accompagne »), à relire par Darius.
     Un seul fichier pour la famille : le constructeur `coachTest` factorise les sections (échelle, textes libres, consigne IA). Tous envoyables par lien.
     Aucun diagnostic : les lectures sont des hypothèses de travail pour l'accompagnement ; pas de score global.
     ===================================================================== */
  (function(){
    var ACC={scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord"};
    var FRE={scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours"};
    function W(id,label,prompt,hint){return {id:id,code:id.toUpperCase(),label:label,short:label,prompt:prompt,hint:hint||'',unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
    function SYS(sujet,extra){return [
      "Tu assistes un accompagnateur de coachs, psychologue et préparateur mental (le praticien, qui n'est pas médecin), qui prépare une séance d'accompagnement avec un coach.",
      "Tu reçois les réponses d'un questionnaire sur : "+sujet+" (réponses notées, textes écrits par le coach et analyse chiffrée déjà calculée par l'outil). Le coach peut accompagner des sportifs, des dirigeants, des équipes ou tout autre public.",
      "Règles impératives : français, concis, sans émoji ; aucun diagnostic ni jugement sur la valeur du coach ; formule des hypothèses de travail dont le praticien décide ; appuie-toi uniquement sur les données fournies, cite les textes du coach entre guillemets ; n'invente rien ; désigne la personne par « le coach » ; signale en premier toute détresse, tout épuisement marqué ou tout danger évoqué et recommande d'en parler au praticien.",
      extra,
      "Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Cohérence entre notes et textes ; ## Points d'appui ; ## Axes de travail en accompagnement (hypothèses) ; ## Questions à poser au coach (5 maximum) ; ## Pistes pour la suite (3 objectifs maximum, concrets)."
    ].join('\n')}
    /* cfg : id, title, subtitle, description, duration, kind ('acc'|'fre'), dims [[id,titre,court]], Q [[id,dim,texte,inversé]], words [[id,label,prompt,hint]], note, ctx, sys, readings */
    function coachTest(c){
      var K=c.kind==='fre'?FRE:ACC,n=0;
      var items=c.Q.map(function(r){n++;var it={id:r[0],code:String(n),label:'Question '+n,short:'Q'+n,prompt:r[2],hasText:false,scaleTitle:K.scaleTitle,low:K.low,high:K.high,dim:r[1]};if(r[3])it.inverted=true;return it});
      var sections=c.Q.length?[{id:'p1',title:'Questions',intro:c.instructions,items:items}]:[];
      if(c.words&&c.words.length)sections.push({id:'w1',noNum:true,noCR:true,title:c.wordsTitle||'Mes mots',intro:c.wordsIntro||"Réponds avec tes mots, quelques phrases suffisent. Tu peux laisser une case vide.",items:c.words.map(function(w){return W(w[0],w[1],w[2],w[3])})});
      TM.register({
        id:c.id,only:c.open?undefined:['coach'],title:c.title,subtitle:c.subtitle,description:c.description,duration:c.duration,
        instructions:c.instructions,scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,
        scoreNote:c.note||"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Notes d'appui pour la discussion en accompagnement, pas un jugement sur le coach.",
        aiContext:c.ctx,aiSystem:SYS(c.ctx,c.sys||''),
        dimensions:c.dims?c.dims.map(function(d){return {id:d[0],title:d[1],short:d[2]}}):undefined,textOnly:c.textOnly,
        readings:c.readings,alerts:c.alerts,
        sections:sections
      });
    }

    /* ---------- 1. Identité de coach ---------- */
    coachTest({id:'identitecoach',title:"Identité de coach",subtitle:"Rôle, valeurs, singularité, reconnaissance, évolution",
      description:"30 affirmations et 6 questions écrites pour poser qui tu es comme coach : clarté du rôle, valeurs, singularité, reconnaissance, évolution, motivations à coacher.",
      duration:"10 à 15 min",kind:'acc',
      instructions:"Pense à ta pratique de coach aujourd'hui. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      ctx:"Identité professionnelle d'un coach : clarté du rôle et de la posture, valeurs et cohérence, singularité, reconnaissance et regard des autres, construction et évolution, motivations à coacher (transmission, passion, besoin de sauver ou d'être reconnu). Affirmations notées de 1 à 5, 10 = identité de coach posée ; plus des questions écrites (valeurs, présentation en une phrase, parcours, ce qu'il ne veut pas être, ce qu'il veut incarner, doutes). Questionnaire propre à l'appli.",
      sys:"Examine surtout : la clarté du rôle, les valeurs et leur cohérence avec la pratique, ce qui est emprunté à d'autres et ce qui est propre au coach, le besoin de reconnaissance, les rôles mélangés. Propose des pistes pour construire ou reformuler l'identité (phrase de positionnement, valeurs, ce qu'il fait et ne fait pas), sans la définir à sa place.",
      dims:[["cla","Clarté du rôle et de la posture","Rôle"],["val","Valeurs et cohérence","Valeurs"],["spe","Singularité","Singularité"],["rec","Reconnaissance et regard des autres","Reconnaissance"],["evo","Construction et évolution","Évolution"],["mot","Motivations à coacher","Motivations"]],
      Q:[
        ["i1","cla","Je sais dire en une phrase ce que j'apporte aux personnes que j'accompagne.",0],
        ["i2","cla","Je sais quel type de coach je ne veux pas être.",0],
        ["i3","cla","Ma posture change tellement selon la personne en face de moi que je ne sais plus qui je suis.",1],
        ["i4","cla","Je sais où s'arrête mon rôle et où commence celui d'un autre professionnel.",0],
        ["i5","cla","Je peux expliquer simplement ma façon de travailler à quelqu'un qui ne me connaît pas.",0],
        ["i6","val","Mes valeurs professionnelles sont claires pour moi.",0],
        ["i7","val","Ma façon d'accompagner est cohérente avec mes valeurs.",0],
        ["i8","val","Il m'arrive d'accepter des situations qui vont à l'encontre de mes valeurs.",1],
        ["i9","val","Mes valeurs guident mes choix de missions, de personnes accompagnées et de tarifs.",0],
        ["i10","val","Je me reconnais dans ce que je dis publiquement de mon métier (site, réseaux, présentation).",0],
        ["i11","spe","Je sais ce qui me distingue des autres coachs.",0],
        ["i12","spe","Mon parcours de vie nourrit ma façon d'accompagner.",0],
        ["i13","spe","Je reprends souvent le style ou les outils d'autres coachs sans me les être vraiment appropriés.",1],
        ["i14","spe","J'ai une approche que je peux nommer et expliquer.",0],
        ["i15","spe","Je m'autorise à accompagner à ma manière, même si elle diffère de ce qui se fait.",0],
        ["i16","rec","J'ai besoin de l'approbation des personnes que j'accompagne pour me sentir coach.",1],
        ["i17","rec","Je me compare souvent à d'autres coachs et j'en ressors en doutant de moi.",1],
        ["i18","rec","Mon entourage comprend ce que je fais comme métier.",0],
        ["i19","rec","Je me sens respecté par mes pairs et par les professionnels autour de moi.",0],
        ["i20","rec","Quand quelqu'un doute de l'utilité du coaching, je garde mon calme.",0],
        ["i21","evo","Je suis en train de devenir le coach que je veux être.",0],
        ["i22","evo","J'ai des projets de formation ou de développement qui correspondent à ce que je veux incarner.",0],
        ["i23","evo","Mon identité de coach m'a longtemps été donnée par d'autres (formation, structure, mentor) et je n'ai pas encore pris la mienne.",1],
        ["i24","evo","J'accepte que mon identité de coach évolue avec le temps.",0],
        ["i25","evo","Je me sens parfois perdu entre plusieurs rôles (coach, ancien sportif, psy, formateur, ami).",1],
        ["i26","mot","Je coache d'abord par envie de transmettre ce que j'ai appris.",0],
        ["i27","mot","Je coache parce que le domaine (sport, entreprise, développement personnel) me passionne.",0],
        ["i28","mot","Je coache surtout pour sauver ou réparer les autres.",1],
        ["i29","mot","Je coache surtout pour être reconnu ou admiré.",1],
        ["i30","mot","Je coacherais encore sans reconnaissance ni résultats visibles.",0]
      ],
      words:[
        ["iw1","Mes trois valeurs","Trois valeurs qui guident ma façon d'accompagner, avec un exemple concret pour chacune."],
        ["iw2","Ma présentation","Je me présente comme coach en une phrase."],
        ["iw3","D'où je viens","Ce qui m'a mené au coaching (parcours, rencontres, événements)."],
        ["iw4","Ce que je ne suis pas","Ce que je ne suis pas ou ne veux pas être comme coach."],
        ["iw5","Ce que je veux incarner","Ce que je veux incarner comme coach dans trois ans."],
        ["iw6","Ce qui me fait douter","Ce qui me fait douter de ma place ou de mon identité de coach."]
      ],
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});var o=[];
        if(g.cla!=null&&g.cla<5&&g.spe!=null&&g.spe<5)o.push({tone:'warn',text:"Rôle et singularité peu posés : l'identité de coach semble encore en construction. Piste : formuler avec lui sa phrase de positionnement et ce qu'il fait ou ne fait pas."});
        if(g.rec!=null&&g.rec<4&&g.val!=null&&g.val>=6)o.push({tone:'info',text:"Valeurs claires mais identité dépendante du regard des autres : l'appui interne existe, la reconnaissance externe pèse. À explorer."});
        if(g.mot!=null&&g.mot<5)o.push({tone:'info',text:"Motivations à coacher tournées vers le besoin de sauver, de réparer ou d'être reconnu : hypothèse à explorer sans jugement (ce que le coach cherche à travers les autres, effet sur la posture et l'usure). Voir « Style et posture de coaching »."});
        if(g.val!=null&&g.val<4)o.push({tone:'warn',text:"Cohérence entre valeurs et pratique fragile (missions ou situations qui s'écartent de ses valeurs) : à aborder avec tact."});
        return o}
    });

    /* ---------- 2. Légitimité et confiance de coach ---------- */
    coachTest({id:'legitimecoach',title:"Légitimité et confiance de coach",subtitle:"Sentiment d'imposteur, positionnement, doute, efficacité, appuis",
      description:"25 affirmations et 4 questions écrites sur ta légitimité de coach : sentiment d'imposteur, oser te positionner, rapport au doute, confiance dans ton efficacité, appuis.",
      duration:"10 à 15 min",kind:'fre',
      instructions:"Pense à ces derniers mois dans ton métier de coach. Indique à quelle fréquence chaque affirmation est vraie : de 1 (presque jamais) à 5 (presque toujours).",
      ctx:"Légitimité et confiance d'un coach : sentiment d'imposteur, oser se positionner (tarifs, limites, se présenter), rapport au doute et à l'erreur, croyance en son efficacité, appuis et pairs. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = confiance installée ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé.",
      sys:"Examine : le sentiment d'imposteur (hypothèse, jamais un diagnostic), ce que le coach s'autorise ou non (tarifs, limites, communication), la façon dont il traite l'erreur et le doute, l'isolement. Distingue légitimité ressentie et compétence réelle ; propose des pistes concrètes (preuves de compétence, retours, pairs, positionnement), sans rassurer à vide.",
      dims:[["imp","Sentiment d'imposteur","Imposteur"],["pos","Oser se positionner","Positionnement"],["dou","Rapport au doute et à l'erreur","Doute"],["eff","Confiance dans mon efficacité","Efficacité"],["app","Appuis et pairs","Appuis"]],
      Q:[
        ["l1","imp","J'ai l'impression de ne pas être à ma place dans le métier de coach.",1],
        ["l2","imp","Je crains qu'on découvre que je n'en sais pas assez.",1],
        ["l3","imp","J'attribue mes réussites à la chance ou au contexte plutôt qu'à mon travail.",1],
        ["l4","imp","Je me sens en dessous des coachs qui ont plus de diplômes ou d'ancienneté.",1],
        ["l5","imp","Je me sens légitime quand j'accompagne quelqu'un, même sans tous les titres que je voudrais.",0],
        ["l6","pos","J'annonce mes tarifs sans m'excuser.",0],
        ["l7","pos","Je sais dire non à une demande qui n'est pas pour moi.",0],
        ["l8","pos","J'ose me présenter comme coach à des inconnus.",0],
        ["l9","pos","Je repousse la communication sur mon activité par peur du jugement.",1],
        ["l10","pos","Je fixe mes limites (horaires, annulations, cadre) et je les tiens.",0],
        ["l11","dou","Après une séance difficile, je prends du recul sans me juger.",0],
        ["l12","dou","Une erreur en séance me fait douter de tout mon métier.",1],
        ["l13","dou","Je peux dire « je ne sais pas » à la personne que j'accompagne.",0],
        ["l14","dou","J'ai du mal à accepter une critique ou un retour négatif.",1],
        ["l15","dou","Je me prépare longuement par peur de ne pas être à la hauteur.",1],
        ["l16","eff","Je crois que mon accompagnement aide vraiment les personnes.",0],
        ["l17","eff","Je me sens capable d'accompagner des situations complexes ou à fort enjeu.",0],
        ["l18","eff","Je me sens capable d'accompagner des personnes qui ont plus d'expérience que moi dans leur domaine.",0],
        ["l19","eff","Quand un accompagnement n'avance pas, je me demande si c'est moi le problème.",1],
        ["l20","eff","Je tire des enseignements de mes accompagnements plutôt que d'en douter.",0],
        ["l21","app","J'ai des pairs ou un accompagnateur à qui je peux parler franchement de mes doutes.",0],
        ["l22","app","Je n'ai personne à qui parler de mes difficultés de coach.",1],
        ["l23","app","Je demande de l'aide quand j'en ai besoin.",0],
        ["l24","app","Je partage mes réussites avec d'autres professionnels.",0],
        ["l25","app","Je me sens appartenir à une communauté de pairs.",0]
      ],
      words:[
        ["lw1","Le doute qui revient","Le doute qui revient le plus souvent dans mon métier de coach."],
        ["lw2","Un moment de légitimité","La dernière fois où je me suis senti pleinement légitime : que s'est-il passé ?"],
        ["lw3","Ce que je me dis","Ce que je me dis intérieurement quand je doute."],
        ["lw4","Ce qui m'aiderait","Ce dont j'aurais besoin pour me sentir plus légitime."]
      ],
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});var o=[];
        if(g.imp!=null&&g.imp<4)o.push({tone:'warn',text:"Sentiment d'imposteur marqué (hypothèse de travail, pas un diagnostic) : distinguer légitimité ressentie et compétences réelles, chercher des preuves concrètes et des retours extérieurs."});
        if(g.app!=null&&g.app<4)o.push({tone:'warn',text:"Peu d'appuis professionnels : isolement possible. Piste : pairs, groupe de pratique, rythme d'accompagnement."});
        if(g.pos!=null&&g.pos<4&&g.eff!=null&&g.eff>=6)o.push({tone:'info',text:"Confiance dans son efficacité correcte mais peu d'audace de positionnement (tarifs, limites, communication) : écart entre ce qu'il vaut et ce qu'il ose montrer."});
        return o}
    });

    /* ---------- 3. Compétences du coach (auto-évaluation) ---------- */
    coachTest({id:'competencescoach',title:"Compétences du coach",subtitle:"Écoute, questionnement, cadre, relation, outils, émotions, éthique, réflexivité",
      description:"40 affirmations d'auto-évaluation de tes compétences de coach en 8 domaines, et 5 questions écrites pour choisir tes priorités de développement.",
      duration:"10 à 15 min",kind:'acc',
      instructions:"Pense à ta pratique habituelle. Indique à quel point chaque affirmation te correspond : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois honnête : il ne s'agit pas d'un examen.",
      ctx:"Auto-évaluation des compétences d'un coach en 8 domaines : écoute et présence, questionnement et reformulation, cadre contrat et objectifs, relation et alliance, outils et méthodes, gestion de ses émotions, éthique et limites, développement et réflexivité. Affirmations notées de 1 à 5, 10 = compétence très affirmée ; c'est une auto-évaluation, pas une mesure externe. Questionnaire propre à l'appli.",
      sys:"Une auto-évaluation peut sous-estimer ou surestimer : signale les écarts avec les textes écrits et propose de les vérifier par l'observation de séances, les retours des personnes accompagnées ou l'enregistrement commenté. Hiérarchise les domaines à travailler en priorité, et signale en premier toute faiblesse sur l'éthique et les limites.",
      dims:[["eco","Écoute et présence","Écoute"],["que","Questionnement et reformulation","Questionnement"],["cad","Cadre, contrat et objectifs","Cadre"],["rel","Relation et alliance","Relation"],["out","Outils et méthodes","Outils"],["emo","Gestion de mes émotions","Émotions"],["eth","Éthique et limites","Éthique"],["ref","Développement et réflexivité","Réflexivité"]],
      Q:[
        ["c1","eco","Je reste pleinement présent pendant toute la séance.",0],
        ["c2","eco","Je repère ce qui n'est pas dit (silences, ton, corps).",0],
        ["c3","eco","Je laisse la personne finir sans la couper ni compléter à sa place.",0],
        ["c4","eco","Je supporte le silence sans le remplir.",0],
        ["c5","que","Je pose des questions ouvertes qui font réfléchir.",0],
        ["c6","que","Je reformule pour vérifier que j'ai bien compris.",0],
        ["c7","que","Je sais challenger la personne sans la brusquer.",0],
        ["c8","que","Je cherche à comprendre avant de proposer.",0],
        ["c9","cad","Je pose un contrat clair au début d'un accompagnement (objectifs, durée, tarif, confidentialité).",0],
        ["c10","cad","Je fais préciser l'objectif de la personne.",0],
        ["c11","cad","Je fais le point régulièrement sur l'avancée de l'accompagnement.",0],
        ["c12","cad","Je sais conclure un accompagnement proprement.",0],
        ["c13","rel","Je crée vite un climat de confiance.",0],
        ["c14","rel","Je m'adapte au rythme de la personne.",0],
        ["c15","rel","Je gère les résistances sans me braquer.",0],
        ["c16","rel","Je sais réparer un malentendu avec la personne.",0],
        ["c17","out","Je maîtrise plusieurs outils et je choisis selon la situation.",0],
        ["c18","out","Je sais expliquer pourquoi j'utilise un outil.",0],
        ["c19","out","Je sais me passer d'outil quand la situation demande simplement d'écouter.",0],
        ["c20","out","Mon approche s'appuie sur des connaissances solides (formation, lectures, pratique).",0],
        ["c21","emo","Je reste stable quand la personne exprime une émotion forte.",0],
        ["c22","emo","Je repère mes propres émotions pendant la séance.",0],
        ["c23","emo","Je fais la différence entre mes émotions et celles de la personne.",0],
        ["c24","emo","Je ne rapporte pas à la maison les histoires que j'entends.",0],
        ["c25","eth","Je respecte la confidentialité, y compris dans les situations ambiguës.",0],
        ["c26","eth","Je repère quand une situation dépasse mon cadre et j'oriente vers un autre professionnel.",0],
        ["c27","eth","Je refuse les accompagnements pour lesquels je ne suis pas compétent.",0],
        ["c28","eth","Je respecte l'autonomie de la personne même si je ne suis pas d'accord avec son choix.",0],
        ["c29","ref","Je fais le bilan de mes séances pour apprendre.",0],
        ["c30","ref","Je demande et j'utilise des retours sur ma pratique.",0],
        ["c31","ref","Je me forme régulièrement.",0],
        ["c32","ref","Je sais reconnaître mes erreurs devant la personne que j'accompagne.",0],
        ["c33","eco","Il m'arrive de penser à autre chose pendant que la personne parle.",1],
        ["c34","que","Je donne mon conseil avant d'avoir bien compris la demande.",1],
        ["c35","cad","Il m'arrive de commencer un accompagnement sans avoir posé de contrat clair.",1],
        ["c36","rel","Quand la personne résiste, j'insiste jusqu'à ce qu'elle cède.",1],
        ["c37","out","J'utilise presque toujours les mêmes outils, quelle que soit la personne.",1],
        ["c38","emo","Une émotion forte de la personne me déstabilise pendant la séance.",1],
        ["c39","eth","Il m'arrive d'accepter des accompagnements qui dépassent mon champ de compétence.",1],
        ["c40","ref","Je fais rarement le bilan de mes séances.",1]
      ],
      words:[
        ["cw1","Ma compétence la plus solide","Ma compétence la plus solide, avec un exemple récent."],
        ["cw2","Ma priorité de développement","La compétence que je veux travailler en priorité, et pourquoi."],
        ["cw3","Une situation où j'ai été à l'aise","Une séance ou une situation récente où j'ai été à l'aise : qu'est-ce que j'ai fait ?"],
        ["cw4","Une situation difficile","Une séance ou une situation récente où j'ai été en difficulté : qu'est-ce qui s'est passé ?"],
        ["cw5","Ce que j'attends de l'accompagnement","Ce que j'attends de l'accompagnement."]
      ],
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});var o=[];
        if(g.eth!=null&&g.eth<6)o.push({tone:'warn',text:"Éthique et limites : auto-évaluation plutôt basse. À aborder en priorité (confidentialité, orientation, compétence, autonomie de la personne)."});
        if(g.emo!=null&&g.emo<5&&g.eco!=null&&g.eco>=7)o.push({tone:'info',text:"Écoute forte mais gestion de ses propres émotions plus fragile : risque d'absorber ce qu'il entend. Voir le test « Usure et qualité de vie de coach »."});
        if(g.ref!=null&&g.ref<5)o.push({tone:'info',text:"Peu de recul réflexif ou de retours sur sa pratique : proposer un rituel de bilan de séance."});
        return o}
    });

    function G(sections){var g={};sections.forEach(function(x){g[x.id]=x.mean});return g}
    function raw(its,id){var i=its.filter(function(x){return x.id===id})[0];return i&&typeof i.raw==='number'?i.raw:null}

    /* ---------- 4. Style et posture de coaching ---------- */
    coachTest({id:'stylecoach',title:"Style et posture de coaching",subtitle:"Neutralité, autonomie laissée, cadre, franchise, rapport à l'échec de l'autre",
      description:"25 affirmations et 4 questions écrites sur ta posture : rester neutre, laisser l'autre chercher, savoir cadrer, dire les choses, vivre l'échec de la personne accompagnée.",
      duration:"10 min",kind:'acc',
      instructions:"Pense à ta façon d'accompagner. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"10 = posture ajustée. Il n'y a pas de bon style unique : une note basse signale un point à explorer, pas un défaut. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Style et posture d'un coach : neutralité et non-jugement, autonomie laissée à la personne (par opposition au besoin de sauver ou d'être utile), capacité à guider et cadrer, franchise et confrontation, rapport à l'échec de la personne accompagnée. Affirmations notées de 1 à 5, 10 = posture ajustée ; plus des questions écrites. Questionnaire propre à l'appli.",
      sys:"Il n'existe pas de bon style unique : décris des tendances (trop de directivité ou trop peu, besoin d'être utile, évitement de la confrontation) sous forme d'hypothèses, jamais de défauts. Propose des situations pour s'exercer à ajuster sa posture.",
      dims:[["neu","Neutralité et non-jugement","Neutralité"],["aut","Autonomie laissée à la personne","Autonomie"],["dir","Capacité à guider et cadrer","Cadrer"],["con","Franchise et confrontation","Franchise"],["ech","Rapport à l'échec de l'autre","Échec de l'autre"]],
      Q:[
        ["y1","neu","Je garde mon opinion personnelle de côté quand la personne fait un choix différent du mien.",0],
        ["y2","neu","Je juge intérieurement les personnes qui n'appliquent pas mes conseils.",1],
        ["y3","neu","Je peux accompagner quelqu'un dont les valeurs sont très éloignées des miennes.",0],
        ["y4","neu","Je projette mes propres expériences sur la personne (« moi, à ta place... »).",1],
        ["y5","neu","Je reste curieux plutôt que persuadé d'avoir compris.",0],
        ["y6","aut","Je laisse la personne trouver ses propres solutions, même si cela prend du temps.",0],
        ["y7","aut","Je donne vite la réponse quand je la vois.",1],
        ["y8","aut","J'ai besoin que la personne progresse pour me sentir utile.",1],
        ["y9","aut","Je me sens responsable des résultats de la personne.",1],
        ["y10","aut","J'accepte que la personne ne fasse pas ce que nous avions convenu.",0],
        ["y11","dir","Je sais être directif quand la situation l'exige (sécurité, urgence, blocage).",0],
        ["y12","dir","Je donne mon avis ou mon expertise en le présentant comme tel.",0],
        ["y13","dir","J'ose cadrer la séance quand elle part dans tous les sens.",0],
        ["y14","dir","J'ai du mal à imposer un cadre par peur de déplaire.",1],
        ["y15","dir","Je propose des exercices ou des outils sans les imposer.",0],
        ["y16","con","Je dis à la personne ce que je vois, même si c'est difficile à entendre.",0],
        ["y17","con","J'évite de confronter la personne pour préserver la relation.",1],
        ["y18","con","Je pose une limite quand la personne dépasse le cadre.",0],
        ["y19","con","Je dis quand je ne suis pas d'accord.",0],
        ["y20","con","Je nomme avec tact un écart entre ce que la personne dit et ce qu'elle fait.",0],
        ["y21","ech","Je supporte qu'un accompagnement n'avance pas sans le vivre comme mon échec.",0],
        ["y22","ech","L'échec de la personne que j'accompagne me touche personnellement.",1],
        ["y23","ech","Je me sens coupable quand une personne arrête son accompagnement.",1],
        ["y24","ech","Je valorise les petites avancées plutôt que d'attendre les grands résultats.",0],
        ["y25","ech","Je propose d'arrêter ou d'orienter quand l'accompagnement ne sert plus.",0]
      ],
      words:[
        ["yw1","Mon style en trois mots","Mon style de coach en trois mots, avec un exemple pour chacun."],
        ["yw2","Une séance où j'ai trop guidé","Une séance où j'ai trop guidé ou donné la réponse : que s'est-il passé ?"],
        ["yw3","Une séance où je n'ai pas assez cadré","Une séance où je n'ai pas assez cadré ou confronté : que s'est-il passé ?"],
        ["yw4","La personne la plus difficile pour moi","Le type de personne avec qui je suis le moins à l'aise, et pourquoi."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.aut!=null&&g.aut<5)o.push({tone:'warn',text:"Besoin d'être utile ou de sauver : la posture tend à guider ou à porter la personne. Hypothèse à explorer (origine, coût pour le coach, effet sur l'autonomie de la personne)."});
        if(g.con!=null&&g.con<5&&g.neu!=null&&g.neu>=6)o.push({tone:'info',text:"Neutralité solide mais confrontation faible : risque d'accompagner sans dire ce qui bloque. À travailler en jeu de rôle."});
        if(g.ech!=null&&g.ech<5)o.push({tone:'warn',text:"L'échec ou l'arrêt de la personne accompagnée touche le coach personnellement : voir aussi le test « Mes réactions en séance »."});
        return o}
    });

    /* ---------- 5. Mes réactions en séance ---------- */
    coachTest({id:'reactionscoach',title:"Mes réactions en séance",subtitle:"Identification, agacement, évitement, implication, ressources après la séance",
      description:"25 affirmations et 4 questions écrites sur ce que tu ressens en séance (identification, irritation, évitement, implication) et comment tu récupères ensuite.",
      duration:"10 min",kind:'fre',
      instructions:"Pense à tes séances de ces derniers mois. Indique à quelle fréquence chaque affirmation est vraie : de 1 (presque jamais) à 5 (presque toujours).",
      note:"10 = réactions bien gérées. C'est un outil de travail en accompagnement, pas un jugement : ressentir est normal, ce qui compte est de le repérer et d'en parler. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Réactions personnelles d'un coach en séance : identification et frontières (résonance avec sa propre histoire), irritation et agacement, évitement de sujets difficiles, implication personnelle excessive, ressources après la séance. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = réactions bien gérées ; plus des questions écrites. Questionnaire propre à l'appli ; aucun diagnostic.",
      sys:"Aborde les réactions du coach comme des informations utiles sur la relation (hypothèses sur la résonance avec son histoire, jamais d'interprétation clinique ni de diagnostic). Si le dépassement du cadre par attachement ou une souffrance personnelle apparaissent, signale-le en premier, avec tact. Propose des questions d'accompagnement plutôt que des conclusions.",
      dims:[["ide","Identification et frontières","Identification"],["irr","Irritation et agacement","Agacement"],["evi","Évitement des sujets difficiles","Évitement"],["imp","Implication personnelle","Implication"],["ret","Ressources après la séance","Ressources"]],
      Q:[
        ["r1","ide","Je me reconnais dans l'histoire de la personne au point d'oublier la mienne.",1],
        ["r2","ide","Je repère quand l'histoire de la personne réveille la mienne.",0],
        ["r3","ide","Je confonds parfois mes besoins avec ceux de la personne.",1],
        ["r4","ide","Je prends de la distance quand une situation me touche personnellement.",0],
        ["r5","ide","Certaines personnes me rappellent quelqu'un de ma vie, et cela influence ma façon d'être avec elles.",1],
        ["r6","irr","Je suis agacé par les personnes qui ne font pas ce qui était convenu.",1],
        ["r7","irr","Je repère mon agacement et je l'utilise comme une information.",0],
        ["r8","irr","Je m'en veux de ressentir de l'agacement ou de l'ennui en séance.",1],
        ["r9","irr","Certaines personnes me fatiguent d'avance.",1],
        ["r10","irr","Je garde une attitude bienveillante avec une personne qui m'irrite.",0],
        ["r11","evi","Il y a des sujets que j'évite d'aborder parce qu'ils me mettent mal à l'aise.",1],
        ["r12","evi","Je repousse l'annonce d'une mauvaise nouvelle ou d'une limite à la personne.",1],
        ["r13","evi","J'ose aborder les sujets sensibles (deuil, violence, honte, argent).",0],
        ["r14","evi","Je change de sujet quand l'émotion de la personne monte.",1],
        ["r15","evi","J'ose dire à la personne ce que je ressens dans la relation quand c'est utile.",0],
        ["r16","imp","Je pense à certaines personnes en dehors des séances, au point d'en être envahi.",1],
        ["r17","imp","Je donne plus de temps ou d'énergie que prévu à certaines personnes.",1],
        ["r18","imp","J'ai du mal à clôturer une séance quand l'émotion est forte.",1],
        ["r19","imp","J'arrive à laisser la séance derrière moi une fois terminée.",0],
        ["r20","imp","Je dépasse mon cadre (horaires, messages, tarifs) par attachement.",1],
        ["r21","ret","J'ai un rituel pour me décharger après une séance difficile.",0],
        ["r22","ret","Je peux parler de mes séances difficiles à quelqu'un de confiance, dans le respect de la confidentialité.",0],
        ["r23","ret","Après une séance éprouvante, je suis vidé pendant plusieurs heures.",1],
        ["r24","ret","Je repère quand une situation me dépasse et j'en parle en accompagnement.",0],
        ["r25","ret","Je me sens soutenu dans ce que j'éprouve en séance.",0]
      ],
      words:[
        ["rw1","Une séance qui m'a marqué","Une séance récente qui m'a marqué (sans nom : un repère suffit) : qu'est-ce qui m'a touché ?"],
        ["rw2","Ce qui me déstabilise","La personne ou le type de situation qui me déstabilise le plus."],
        ["rw3","Ce que je ressens dans mon corps","Ce que je ressens dans mon corps quand une séance est difficile."],
        ["rw4","Ce que j'aimerais comprendre","Ce que j'aimerais comprendre de mes réactions."]
      ],
      alerts:function(its){var o=[],a=raw(its,'r20');
        if(a!=null&&a>=4)o.push({text:"Le coach dit dépasser souvent son cadre (horaires, messages, tarifs) par attachement : à aborder avec tact en accompagnement. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.ide!=null&&g.ide<5)o.push({tone:'warn',text:"Identification forte : l'histoire des personnes accompagnées résonne avec celle du coach. Hypothèse à explorer en accompagnement (ce qui est à lui, ce qui est à l'autre), sans interprétation clinique."});
        if(g.evi!=null&&g.evi<5)o.push({tone:'info',text:"Évitement de certains sujets : repérer lesquels et ce qu'ils éveillent chez le coach."});
        if(g.ret!=null&&g.ret<4)o.push({tone:'warn',text:"Peu de ressources pour se décharger après les séances : voir aussi « Usure et qualité de vie de coach »."});
        return o}
    });

    /* ---------- 6. Cadre, éthique et limites ---------- */
    coachTest({id:'cadrecoach',title:"Cadre, éthique et limites",subtitle:"Contrat et confidentialité, limites de compétence, frontières, dépendance, tiers",
      description:"25 affirmations et 4 questions écrites sur ton cadre professionnel : contrat et confidentialité, orienter quand il le faut, frontières avec les personnes, dépendance, relations avec les parents, clubs et employeurs.",
      duration:"10 min",kind:'acc',
      instructions:"Pense à ta pratique actuelle. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"10 = cadre solide. Ce questionnaire n'est pas un contrôle déontologique et ne remplace ni un code de déontologie ni un avis juridique ; il sert à repérer les points à clarifier en accompagnement. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Cadre professionnel et éthique d'un coach : contrat et confidentialité, limites de compétence et orientation, frontières relationnelles, dépendance et autonomie, relations avec les tiers (parents, clubs, employeurs). Affirmations notées de 1 à 5, 10 = cadre solide ; plus des questions écrites. Questionnaire propre à l'appli ; pas un contrôle déontologique ni un avis juridique.",
      sys:"Signale en premier tout point qui touche à la sécurité des personnes (mineur, danger, orientation médicale) ou à la confidentialité. Ne donne aucun avis juridique : indique ce qui est à clarifier avec le code de déontologie du coach, son assurance ou un juriste. Propose des questions d'accompagnement et des mises en situation.",
      dims:[["con","Contrat et confidentialité","Contrat"],["lim","Limites de compétence et orientation","Orientation"],["fro","Frontières relationnelles","Frontières"],["dep","Dépendance et autonomie","Dépendance"],["tie","Tiers : parents, clubs, employeurs","Tiers"]],
      Q:[
        ["k1","con","Je pose un contrat clair, écrit ou oral, avec chaque personne ou chaque structure.",0],
        ["k2","con","J'explique les limites de la confidentialité avant de commencer.",0],
        ["k3","con","Je sais ce que je fais des notes que je prends sur les personnes.",0],
        ["k4","con","Je demande l'accord de la personne avant de partager une information avec un tiers.",0],
        ["k5","con","Je protège les données des personnes (outils numériques, messages, enregistrements).",0],
        ["k6","lim","Je repère les signes qui relèvent du médical ou du psychologique et pas du coaching.",0],
        ["k7","lim","J'oriente sans attendre quand une situation dépasse mon champ.",0],
        ["k8","lim","J'ai déjà accompagné quelqu'un pour qui je n'étais pas compétent.",1],
        ["k9","lim","Je connais des professionnels vers qui orienter.",0],
        ["k10","lim","Je dis clairement à la personne ce que je peux et ne peux pas faire pour elle.",0],
        ["k11","fro","Je garde une distance professionnelle avec les personnes que j'accompagne.",0],
        ["k12","fro","Je refuse sans gêne un cadeau, une invitation ou une demande hors cadre.",0],
        ["k13","fro","J'accompagne des amis ou des proches.",1],
        ["k14","fro","Je réponds aux messages à toute heure.",1],
        ["k15","fro","Je sais mettre fin à une relation d'accompagnement qui devient ambiguë.",0],
        ["k16","dep","Je repère quand une personne devient dépendante de nos séances.",0],
        ["k17","dep","Je travaille à ce que la personne puisse se passer de moi à terme.",0],
        ["k18","dep","Je garde des personnes en accompagnement plus longtemps que nécessaire.",1],
        ["k19","dep","J'ai besoin de certaines personnes pour mon équilibre professionnel ou financier.",1],
        ["k20","dep","Je prévois la fin de l'accompagnement dès le début.",0],
        ["k21","tie","Je sais qui est ma personne accompagnée quand plusieurs acteurs sont impliqués (sportif, parents, club, employeur).",0],
        ["k22","tie","Je ne transmets pas à un parent, un club ou un employeur ce que la personne m'a confié sans son accord.",0],
        ["k23","tie","Je résiste aux pressions d'un tiers qui veut orienter l'accompagnement.",0],
        ["k24","tie","Je me sens à l'aise pour poser un cadre avec les parents ou avec la direction.",0],
        ["k25","tie","Je sais quoi faire si je suis témoin d'une situation de danger (mineur, harcèlement, violence).",0]
      ],
      words:[
        ["kw1","Une situation où mon cadre a été mis à l'épreuve","Une situation où mon cadre a été mis à l'épreuve (sans nom) : que s'est-il passé et qu'ai-je fait ?"],
        ["kw2","Une situation où j'ai hésité à orienter","Une situation où j'ai hésité à orienter vers un autre professionnel."],
        ["kw3","Si un mineur me confie un danger","Ce que je ferais si une personne mineure me confiait une situation de danger."],
        ["kw4","Le point à clarifier","Le point de mon cadre que je voudrais clarifier en priorité."]
      ],
      alerts:function(its){var o=[],a=raw(its,'k25'),b=raw(its,'k8');
        if(a!=null&&a<=2)o.push({text:"Le coach ne sait pas bien quoi faire face à une situation de danger (mineur, harcèlement, violence) : clarifier la conduite à tenir (en France, 119 pour l'enfance en danger) avant tout autre sujet. Cette alerte n'est pas dans le compte rendu."});
        if(b!=null&&b>=3)o.push({text:"Le coach dit avoir accompagné quelqu'un hors de ses compétences : revoir en accompagnement les critères d'orientation. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.con!=null&&g.con<5)o.push({tone:'warn',text:"Contrat et confidentialité fragiles : à clarifier en priorité (contrat type, limites de la confidentialité, gestion des notes et des données)."});
        if(g.tie!=null&&g.tie<5)o.push({tone:'warn',text:"Relations avec les tiers (parents, club, employeur) peu cadrées : risque de confusion sur qui est la personne accompagnée et sur ce qui peut être transmis."});
        if(g.fro!=null&&g.fro<5)o.push({tone:'info',text:"Frontières relationnelles floues : à explorer avec le coach (proches accompagnés, disponibilité permanente)."});
        return o}
    });

    /* ---------- 7. Usure et qualité de vie de coach ---------- */
    coachTest({id:'usurecoach',title:"Usure et qualité de vie de coach",subtitle:"Épuisement, charge émotionnelle, satisfaction, solitude, équilibre économique, récupération",
      description:"30 affirmations et 4 questions écrites pour repérer l'usure d'un coach : épuisement, charge émotionnelle des séances, sens du métier, solitude, équilibre économique, récupération.",
      duration:"10 à 15 min",kind:'fre',
      instructions:"Pense aux dernières semaines. Indique à quelle fréquence chaque affirmation est vraie : de 1 (presque jamais) à 5 (presque toujours).",
      note:"10 = bien. Repères de l'appli pour la discussion, pas un outil validé ni un diagnostic d'épuisement : en cas de signes durables, orienter vers un médecin. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Usure professionnelle d'un coach : épuisement, charge émotionnelle des séances (fatigue de compassion), satisfaction et sens du métier, solitude professionnelle, équilibre économique et charge de travail, récupération. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = bien ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé ; aucun diagnostic.",
      sys:"Signale en premier tout signe d'épuisement marqué, de détresse ou d'idées de renoncement qui s'installent, et recommande d'en parler au praticien et, si les signes durent, de consulter un médecin. Distingue ce qui relève de la charge émotionnelle, de la charge de travail et du manque de soutien. Aucun diagnostic.",
      dims:[["epu","Épuisement","Épuisement"],["cha","Charge émotionnelle des séances","Charge émotionnelle"],["sat","Satisfaction et sens du métier","Sens"],["sol","Solitude professionnelle","Solitude"],["eco","Charge de travail et équilibre économique","Charge de travail"],["rec","Récupération","Récupération"]],
      Q:[
        ["u1","epu","Je me sens épuisé à la fin de mes journées de travail.",1],
        ["u2","epu","Je me traîne pour aller à certaines séances.",1],
        ["u3","epu","J'ai le sentiment de ne plus avoir rien à donner.",1],
        ["u4","epu","Je garde de l'énergie pour ma vie personnelle après le travail.",0],
        ["u5","epu","Je me sens à bout de ressources en fin de semaine.",1],
        ["u6","cha","Les histoires que j'entends me poursuivent en dehors des séances.",1],
        ["u7","cha","Je me sens impuissant face à la souffrance de certaines personnes.",1],
        ["u8","cha","Je suis devenu moins sensible à ce que vivent les personnes que j'accompagne.",1],
        ["u9","cha","Des images ou des paroles entendues en séance reviennent en boucle dans ma tête.",1],
        ["u10","cha","Je mets de la distance émotionnelle sans me fermer.",0],
        ["u11","sat","Je ressens de la satisfaction à aider les personnes que j'accompagne.",0],
        ["u12","sat","J'ai encore le sentiment que mon métier a du sens.",0],
        ["u13","sat","Je suis fier de ce que je fais.",0],
        ["u14","sat","Je me demande si je ne devrais pas arrêter le coaching.",1],
        ["u15","sat","J'apprends et je me nourris de mes accompagnements.",0],
        ["u16","sol","Je travaille seul et cela me pèse.",1],
        ["u17","sol","J'ai des échanges réguliers avec des pairs.",0],
        ["u18","sol","Je manque de lieux où déposer ce que je traverse.",1],
        ["u19","sol","Je me sens soutenu par mon entourage dans mon métier.",0],
        ["u20","sol","Je me sens seul face aux décisions difficiles de mon activité.",1],
        ["u21","eco","J'accepte trop de séances par peur de manquer de revenus.",1],
        ["u22","eco","Mon activité me permet de vivre sereinement.",0],
        ["u23","eco","Je travaille en soirée ou le week-end plus que je ne le voudrais.",1],
        ["u24","eco","J'arrive à prendre de vraies pauses et des vacances.",0],
        ["u25","eco","Je me sens sous pression pour trouver de nouvelles personnes à accompagner.",1],
        ["u26","rec","Je dors suffisamment.",0],
        ["u27","rec","Je pratique régulièrement une activité qui me ressource.",0],
        ["u28","rec","J'ai du temps pour moi sans penser au travail.",0],
        ["u29","rec","Je m'accorde du temps entre deux séances pour souffler.",0],
        ["u30","rec","Je me fais accompagner moi-même quand j'en ai besoin.",0]
      ],
      words:[
        ["uw1","Ce qui m'use le plus","Ce qui m'use le plus dans mon métier en ce moment."],
        ["uw2","Ce qui me nourrit","Ce qui me nourrit le plus dans mon métier."],
        ["uw3","Ce que je change en premier","Ce que je pourrais changer ou lâcher dans les trois prochains mois."],
        ["uw4","Mon besoin de soutien","Le soutien dont j'aurais besoin et de qui."]
      ],
      alerts:function(its,sections){var o=[],e=null,s2=null;
        (sections||[]).forEach(function(x){if(x.id==='epu')e=x.mean;if(x.id==='sat')s2=x.mean});
        if(e!=null&&e<3)o.push({text:"Signes marqués d'épuisement (moyenne "+(Math.round(e*10)/10).toString().replace('.',',')+"/10) : en parler avec le coach ; si les signes durent, l'orienter vers un médecin. Cette alerte n'est pas dans le compte rendu."});
        var d=raw(its,'u14');if(d!=null&&d>=4)o.push({text:"Le coach se demande souvent s'il doit arrêter le coaching : explorer le sens du métier et la charge. Cette alerte n'est pas dans le compte rendu."});
        return o},
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.cha!=null&&g.cha<4&&g.sol!=null&&g.sol<5)o.push({tone:'warn',text:"Charge émotionnelle élevée et peu de lieux pour la déposer : risque d'usure. Piste : rythme d'accompagnement, groupe de pairs, rituel de décharge."});
        if(g.eco!=null&&g.eco<4)o.push({tone:'warn',text:"Charge de travail ou pression économique forte : l'usure peut venir du volume plus que de la relation d'aide. Piste : revoir le nombre de séances, les tarifs, les plages libres."});
        if(g.sat!=null&&g.sat>=7&&g.epu!=null&&g.epu<4)o.push({tone:'info',text:"Sens du métier préservé mais épuisement marqué : le coach tient par la passion. Le protéger de l'usure avant qu'elle n'atteigne le sens."});
        return o}
    });

    /* ---------- 8. Projet professionnel et positionnement ---------- */
    coachTest({id:'projetcoach',title:"Projet professionnel et positionnement",subtitle:"Offre et public, visibilité, modèle économique, développement, vision",
      description:"30 affirmations et 4 questions écrites pour construire ou clarifier ton activité de coach : offre et public cible, visibilité, modèle économique, formation, vision à trois ans.",
      duration:"10 à 15 min",kind:'acc',
      instructions:"Pense à ton activité de coach telle qu'elle est aujourd'hui. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"10 = projet bien posé. Repères pour la discussion, pas un avis financier ni juridique. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Projet professionnel d'un coach : offre et public cible, visibilité et communication, modèle économique, développement et formation, vision et prochaines étapes. Affirmations notées de 1 à 5, 10 = projet bien posé ; plus des questions écrites. Questionnaire propre à l'appli ; pas un conseil financier ni juridique.",
      sys:"Aide à clarifier le positionnement, l'offre et les étapes ; ne donne aucun conseil financier, fiscal ou juridique (renvoie vers un professionnel compétent) ; n'invente aucun chiffre. Propose des étapes concrètes à trois mois.",
      dims:[["off","Offre et public cible","Offre"],["vis","Visibilité et communication","Visibilité"],["eco","Modèle économique","Économie"],["dev","Développement et formation","Formation"],["pro","Vision et prochaines étapes","Vision"]],
      Q:[
        ["j1","off","Je sais précisément à qui s'adresse mon accompagnement.",0],
        ["j2","off","Mon offre est claire pour quelqu'un qui la découvre.",0],
        ["j3","off","Je dis non aux demandes qui sortent de mon offre.",0],
        ["j4","off","Mon offre est cohérente avec mon identité et mes compétences.",0],
        ["j5","off","Je sais pourquoi les personnes me choisissent.",0],
        ["j6","vis","Je suis visible auprès des personnes que je veux accompagner.",0],
        ["j7","vis","Je communique sur mon métier avec aisance.",0],
        ["j8","vis","J'ai un réseau de prescripteurs (clubs, médecins, entreprises, collègues).",0],
        ["j9","vis","Mon site, mon profil ou ma présentation reflètent ce que je fais vraiment.",0],
        ["j10","vis","Je sais comment les personnes arrivent jusqu'à moi.",0],
        ["j11","eco","Je connais mes charges et le revenu dont j'ai besoin.",0],
        ["j12","eco","Mes tarifs sont cohérents avec la valeur de mon accompagnement.",0],
        ["j13","eco","Je ne dépends pas d'une seule structure ou d'un seul client pour vivre.",0],
        ["j14","eco","Mon activité est rentable, ou le sera selon un plan que je connais.",0],
        ["j15","eco","Je suis au clair avec mon statut, mes assurances et mes obligations.",0],
        ["j16","dev","J'ai un plan de formation pour les deux ans qui viennent.",0],
        ["j17","dev","Je choisis mes formations selon mon projet, pas par habitude.",0],
        ["j18","dev","Je me fais accompagner régulièrement dans ma pratique.",0],
        ["j19","dev","J'ai des sources d'apprentissage en dehors des formations (lectures, pairs, pratique).",0],
        ["j20","dev","J'ai identifié ce qui me manque pour avancer.",0],
        ["j21","pro","Je sais où je veux être professionnellement dans trois ans.",0],
        ["j22","pro","J'ai défini mes prochaines étapes concrètes.",0],
        ["j23","pro","J'ai des indicateurs pour savoir si je vais dans la bonne direction.",0],
        ["j24","pro","Je suis prêt à renoncer à certaines activités pour tenir mon cap.",0],
        ["j25","pro","Mon projet tient compte de ma vie personnelle.",0],
        ["j26","off","Mon offre change selon la demande de chaque personne, au point d'être floue.",1],
        ["j27","vis","Je repousse la communication sur mon activité faute de temps ou de confiance.",1],
        ["j28","eco","Je ne sais pas combien me rapporte réellement mon activité.",1],
        ["j29","dev","Je me forme au gré des opportunités, sans plan.",1],
        ["j30","pro","Je décide de mes prochaines étapes au jour le jour.",1]
      ],
      words:[
        ["jw1","Mon projet en une phrase","Mon projet professionnel de coach en une phrase."],
        ["jw2","À qui je veux m'adresser","Les personnes ou les structures auxquelles je veux m'adresser en priorité."],
        ["jw3","Ce que je veux arrêter","Ce que je veux arrêter de faire ou de proposer."],
        ["jw4","Mon prochain pas","Le prochain pas concret que je ferai dans les trois mois."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.off!=null&&g.off<5&&g.vis!=null&&g.vis<5)o.push({tone:'warn',text:"Offre et visibilité peu claires : commencer par préciser le public et l'offre avant de travailler la communication."});
        if(g.eco!=null&&g.eco<4)o.push({tone:'warn',text:"Modèle économique fragile : à clarifier (charges, tarifs, dépendance à un client). Pour les questions financières, fiscales ou juridiques, le coach consulte un professionnel compétent."});
        if(g.pro!=null&&g.pro<5&&g.dev!=null&&g.dev>=6)o.push({tone:'info',text:"Beaucoup de formation mais peu de vision : se former peut remplacer la décision de cap. À explorer."});
        return o}
    });

    /* ---------- 9. Alliance d'accompagnement ---------- */
    coachTest({id:'alliancecoach',title:"Alliance d'accompagnement",subtitle:"Objectifs partagés, méthode, lien, sécurité, utilité",
      description:"27 affirmations et 4 questions écrites sur l'accompagnement que tu reçois : objectifs partagés, façon de travailler, lien et confiance, sécurité pour exposer tes doutes, utilité.",
      duration:"5 à 10 min",kind:'acc',
      instructions:"Pense à tes séances d'accompagnement. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois franc : tes réponses servent à ajuster l'accompagnement.",
      note:"10 = alliance solide. Retour du coach sur l'accompagnement, utile pour ajuster le travail ; ce n'est pas un jugement sur le coach. Les affirmations formulées négativement sont déjà inversées.",
      ctx:"Alliance d'accompagnement vue par le coach accompagné : objectifs partagés, tâches et méthode, lien et confiance, sécurité pour exposer ses doutes, utilité et progrès. Affirmations notées de 1 à 5, 10 = alliance solide ; plus des questions écrites. Questionnaire propre à l'appli, inspiré du concept d'alliance de travail en accompagnement ; pas un outil validé.",
      sys:"Le texte analysé est un retour sur l'accompagnement du praticien lui-même : lis-le comme une information pour ajuster son travail, sans te défendre ni lui plaire. Repère les écarts entre confiance affichée et ce que le coach n'ose pas dire. Propose des ajustements concrets du cadre ou de la méthode d'accompagnement.",
      dims:[["obj","Objectifs partagés","Objectifs"],["tac","Méthode et déroulé","Méthode"],["lie","Lien et confiance","Lien"],["sec","Sécurité pour exposer ses doutes","Sécurité"],["uti","Utilité et progrès","Utilité"]],
      Q:[
        ["a1","obj","Je sais ce que je viens chercher en accompagnement.",0],
        ["a2","obj","Mon accompagnateur et moi sommes d'accord sur les objectifs de l'accompagnement.",0],
        ["a3","obj","Les sujets abordés correspondent à ce dont j'ai besoin.",0],
        ["a4","obj","Nous revenons régulièrement sur mes objectifs.",0],
        ["a5","tac","La façon de travailler en accompagnement (cas, jeux de rôle, analyse de séances) me convient.",0],
        ["a6","tac","Je sais ce que je dois préparer avant chaque séance.",0],
        ["a7","tac","Le temps d'accompagnement est bien utilisé.",0],
        ["a8","tac","Je repars avec des pistes concrètes.",0],
        ["a9","tac","Le rythme des séances est adapté.",0],
        ["a10","lie","Je me sens respecté par mon accompagnateur.",0],
        ["a11","lie","Je me sens compris.",0],
        ["a12","lie","Je peux être honnête sur mes difficultés.",0],
        ["a13","lie","Mon accompagnateur me parle franchement, même quand c'est inconfortable.",0],
        ["a14","lie","Je me sens à l'aise pour dire quand je ne suis pas d'accord.",0],
        ["a15","sec","Je peux présenter une séance où j'ai échoué sans crainte d'être jugé.",0],
        ["a16","sec","Je n'ai pas peur que mes difficultés soient utilisées contre moi.",0],
        ["a17","sec","Je cache des choses à mon accompagnateur par peur de son regard.",1],
        ["a18","sec","Je peux parler de mes émotions de coach en accompagnement.",0],
        ["a19","sec","Je me sens libre de remettre en question une proposition de l'accompagnateur.",0],
        ["a20","uti","L'accompagnement améliore ma pratique.",0],
        ["a21","uti","L'accompagnement m'aide à mieux me connaître comme coach.",0],
        ["a22","uti","L'accompagnement me donne plus de confiance.",0],
        ["a23","uti","Je mets en pratique ce que nous avons travaillé.",0],
        ["a24","uti","Je recommanderais cet accompagnement à un collègue.",0],
        ["a25","obj","Je ne sais pas toujours pourquoi nous abordons certains sujets.",1],
        ["a26","tac","Je repars parfois d'une séance sans piste concrète.",1],
        ["a27","uti","J'ai du mal à appliquer ce que nous travaillons en accompagnement.",1]
      ],
      words:[
        ["aw1","Ce qui m'aide le plus","Ce qui m'aide le plus dans l'accompagnement."],
        ["aw2","Ce que j'aimerais changer","Ce que j'aimerais changer dans la façon dont nous travaillons."],
        ["aw3","Ce que je n'ose pas dire","Ce que je n'ose pas dire ou apporter en accompagnement, et pourquoi."],
        ["aw4","Mes attentes","Ce que j'attends des prochaines séances."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.sec!=null&&g.sec<5&&g.lie!=null&&g.lie>=7)o.push({tone:'info',text:"Lien jugé bon mais peu de sécurité pour exposer ses échecs : le coach apprécie la relation tout en se protégeant. À explorer avec lui."});
        if(g.uti!=null&&g.uti<5)o.push({tone:'warn',text:"Utilité perçue de l'accompagnement faible : revoir les objectifs et la méthode avec le coach."});
        if(g.obj!=null&&g.obj<5)o.push({tone:'warn',text:"Objectifs d'accompagnement peu partagés : prendre un temps pour les redéfinir ensemble."});
        return o}
    });

    /* ---------- 10. Préparation de séance d'accompagnement (sans note) ---------- */
    coachTest({id:'preparationsuper',title:"Préparation de séance d'accompagnement",subtitle:"Cas, question, essais, ressenti, attentes",
      description:"7 questions écrites à remplir avant une séance d'accompagnement : le cas apporté, ta question, ce que tu as essayé, ce que tu as ressenti, ce que tu veux en repartir avec. Pas de note.",
      duration:"10 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Prépare ta séance d'accompagnement. Ne mets aucun nom : décris la personne par un repère (âge, sport ou domaine, rôle). Tu peux laisser une case vide.",
      wordsTitle:"Ma séance d'accompagnement",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      ctx:"Préparation d'une séance d'accompagnement par un coach : cas apporté (sans nom), question posée, ce qui a été essayé, ressenti, difficulté principale, attente, urgence. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Reformule la question réelle du coach (souvent différente de la question posée), distingue ce qui relève du cadre, de la compétence, de l'émotion ou de l'éthique, et propose un plan de séance de 45 minutes. Si le cas évoque un danger, un mineur en difficulté ou une urgence, signale-le en premier.",
      words:[
        ["ps1","Le cas ou la situation","Le cas ou la situation que j'apporte, en quelques lignes (sans nom).","Contexte, ce qui s'est passé, depuis quand."],
        ["ps2","Ma question","Ma question à l'accompagnement : ce que je veux comprendre ou décider."],
        ["ps3","Ce que j'ai déjà essayé","Ce que j'ai déjà essayé, et ce que cela a donné."],
        ["ps4","Ce que j'ai ressenti","Ce que j'ai ressenti pendant et après (émotions, corps, pensées)."],
        ["ps5","Ma difficulté principale","Ce qui me met le plus en difficulté dans ce cas : le cadre, ma compétence, mes émotions, l'éthique, autre chose ?"],
        ["ps6","Ce que je veux emporter","Ce que j'aimerais repartir avec à la fin de la séance."],
        ["ps7","Urgence","Degré d'urgence (faible, moyen, fort) et pourquoi."]
      ]
    });

    /* ---------- 11. Débrief de séance (sans note) ---------- */
    coachTest({id:'debriefcoach',title:"Débrief de séance",subtitle:"Ce qui a marché, ce qui a coincé, ce que j'apprends",
      description:"8 questions écrites pour débriefer une séance d'accompagnement que tu as menée : ce qui a fonctionné, ce qui a coincé, ce que tu referais, ce que tu apprends sur toi. Pas de note.",
      duration:"10 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Débriefe une séance que tu as menée. Ne mets aucun nom : décris la personne par un repère. Tu peux laisser une case vide.",
      wordsTitle:"Mon débrief",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      ctx:"Débrief réflexif par un coach d'une séance qu'il a menée : séance en quelques lignes, ce qui a fonctionné, ce qui a coincé, ce qu'il referait, ce qu'il ferait autrement, ressenti, apprentissage sur lui-même, action avant la prochaine séance. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Repère ce que le coach attribue à la personne et ce qu'il s'attribue, ses critères de réussite, l'écart entre ce qui a coincé et ce qu'il dit referait ; propose des questions d'accompagnement et une micro-expérience à tester à la prochaine séance. Signale en premier tout danger évoqué.",
      words:[
        ["db1","La séance en quelques lignes","La séance en quelques lignes (sans nom) : le contexte, le sujet, le déroulé."],
        ["db2","Ce qui a bien fonctionné","Ce qui a bien fonctionné."],
        ["db3","Ce qui a coincé","Ce qui a coincé ou ce qui m'a gêné."],
        ["db4","Ce que je referais","Ce que j'ai fait et que je referais."],
        ["db5","Ce que je ferais autrement","Ce que je ferais autrement."],
        ["db6","Ce que j'ai ressenti","Ce que j'ai ressenti pendant la séance."],
        ["db7","Ce que j'apprends sur moi","Ce que j'apprends sur moi comme coach."],
        ["db8","Avant la prochaine séance","Ce que je fais avant la prochaine séance."]
      ]
    });

    /* ---------- 11 bis. Poser une ancre avec mon coaché (sans note, 3.02) ---------- */
    coachTest({id:'ancrecoach',title:"Poser une ancre avec mon coaché",subtitle:"Mot-clé, geste, respiration, entraînement, ajustement",
      description:"Trame de séance à conduire avec un coaché pour poser une ancre simple : un mot-clé choisi par lui, un geste discret et une respiration, rattachés à un moment précis. Tu notes ce qu'il choisit, l'entraînement et l'ajustement. Pas de note.",
      duration:"10 à 15 min par séance",kind:'acc',textOnly:true,Q:[],
      instructions:"Conduis cette trame avec ton coaché, en notant ses mots et ses choix (sans nom : décris-le par un repère). Principes : le coach propose, le coaché décide ; une situation précise et répétable, pas « le stress en général » ; on s'entraîne à froid avant la situation réelle ; si ça ne marche pas, on change le mot, le geste ou le moment, pas le coaché. Pas de souvenir difficile ni de travail sur un événement douloureux. Détresse, panique, mineur en difficulté ou douleur : on s'arrête et on oriente vers un professionnel de santé. Niveau de preuve : routine et mot-clé = Solide, ancrage par les sens = Plausible, association d'un geste à un état (PNL) = À tester.",
      wordsTitle:"Mon ancre avec mon coaché",
      note:"Trame sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Niveau « À tester », à relire par Darius.",
      ctx:"Trame de séance par un coach avec un coaché : choix d'une situation précise, d'un mot-clé, d'un geste, d'une respiration, entraînement à froid avec une note d'effet de 0 à 10, essai en situation facile puis réelle, ajustement, limites. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes d'un coach. Relève si la situation est précise et répétable, si le mot, le geste et la respiration sont choisis par le coaché, si l'entraînement à froid a eu lieu avant la situation réelle, l'écart entre l'effet noté à froid et en situation réelle, et ce qui a été ajusté. Propose une micro-expérience pour la prochaine séance. Signale en premier tout signe de détresse, de panique ou de souvenir difficile et rappelle d'orienter vers un professionnel de santé. Ne présente jamais l'ancre comme un traitement.",
      words:[
        ["an1","Situation visée","Le moment précis et répétable où l'ancre servira (par exemple avant un service, après une erreur), sans nom."],
        ["an2","Mot-clé","Le mot ou la courte phrase choisi par le coaché, avec ses mots."],
        ["an3","Geste","Le geste discret qu'il a choisi (par exemple pouce et index, main sur la cuisse)."],
        ["an4","Respiration","La respiration associée (par exemple trois respirations lentes, expiration plus longue que l'inspiration)."],
        ["an5","Entraînement à froid","Trois répétitions calmes : ce qu'il a ressenti et l'effet noté de 0 à 10."],
        ["an6","Essai en situation facile","Le premier essai dans une situation peu exigeante : ce qui s'est passé, l'effet de 0 à 10."],
        ["an7","Essai en situation réelle","L'essai dans la situation visée : ce qui s'est passé, l'effet de 0 à 10."],
        ["an8","Ajustement","Ce qui a été changé (mot, geste, moment) et pourquoi."],
        ["an9","Variante état ressource (PNL)","Si tu l'as essayée : l'état voulu, le souvenir positif utilisé (sans détail personnel), le geste au moment fort, le test sans souvenir et l'effet de 0 à 10. Jamais un souvenir difficile."],
        ["an10","Limites et vigilance","Ce que j'ai observé (gêne, détresse, doute) et ce que je fais ou à qui j'oriente."]
      ]
    });

    /* ---------- 12. Questionnaire de début d'accompagnement (sans note) ---------- */
    coachTest({id:'debutsuper',title:"Questionnaire de début d'accompagnement",subtitle:"Parcours, pratique, attentes, cadre",
      description:"16 questions écrites pour faire connaissance avant la première séance d'accompagnement : parcours, formations, publics, outils, ce qui t'amène, tes attentes, ton cadre d'exercice. Pas de note : l'analyse IA propose un portrait à confirmer.",
      duration:"20 à 30 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Ce questionnaire sert à te connaître avant l'accompagnement. Il n'y a pas de bonne ou de mauvaise réponse. Ne mets aucun nom de personne accompagnée : décris-la par un repère. Tu peux laisser une case vide.",
      wordsTitle:"Faisons connaissance",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance.",
      ctx:"Questionnaire de début d'accompagnement d'un coach : parcours, formations, statut et cadre d'exercice, ancienneté et volume d'accompagnements, publics et domaines, approches et outils, ce qui amène en accompagnement, accompagnements passées, forces, difficultés, situation préoccupante, attentes, soutiens, changements voulus. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Propose un portrait du coach (parcours, publics, approches), ses motivations et ses attentes, les risques repérés (cadre flou, isolement, usure, compétence, éthique) et un projet de contrat d'accompagnement (objectifs, rythme, format, confidentialité). Signale en premier tout danger évoqué, tout épuisement ou toute situation sortant du cadre. Termine par les questions du premier entretien (6 maximum).",
      words:[
        ["db1","Mon parcours","Mon parcours avant le coaching (études, métiers, sport, événements marquants)."],
        ["db2","Mes formations","Mes formations et certifications en coaching ou en accompagnement."],
        ["db3","Mon cadre d'exercice","Mon cadre d'exercice : statut, assurance, contrats, lieu et mode de travail (cabinet, visio, terrain)."],
        ["db4","Mon ancienneté et mon volume","Depuis quand je coache, et combien de personnes ou de groupes j'accompagne en ce moment."],
        ["db5","Mes publics et domaines","Les publics et domaines que j'accompagne (sport, entreprise, vie personnelle, autre)."],
        ["db6","Mes approches et outils","Les approches et outils que j'utilise le plus."],
        ["db7","Ce qui m'amène","Ce qui m'amène en accompagnement maintenant."],
        ["db8","Mes accompagnements passées","Mes accompagnements passées : avec qui, combien de temps, ce que j'en garde ou non."],
        ["db9","Ce que je fais bien","Ce que je fais bien dans mon métier et dont je suis fier."],
        ["db10","Ce qui me met en difficulté","Ce qui me met le plus en difficulté dans mon métier."],
        ["db11","Une situation qui me préoccupe","Une situation actuelle qui me préoccupe (sans nom)."],
        ["db12","Ce que j'attends d'un accompagnateur","Ce que j'attends d'un accompagnateur."],
        ["db13","Ce que je ne veux pas","Ce que je ne veux pas en accompagnement."],
        ["db14","Mon rythme","Ma disponibilité et le rythme d'accompagnement que je souhaite."],
        ["db15","Mes soutiens","Qui me soutient professionnellement (pairs, groupe, mentor, entourage) ?"],
        ["db16","Dans six mois","Ce que je voudrais avoir changé dans six mois."]
      ]
    });

    /* ---------- 13. Cas pratiques (mises en situation, sans note) ---------- */
    (function(){
      var HINT="Ce que je fais concrètement, ce que je dis, ce que je ne fais pas, et pourquoi.";
      var C=[
        ["Le parent qui paie","Le parent d'un athlète de 14 ans te demande un compte rendu détaillé de chaque séance, « puisque c'est lui qui paie ». Le jeune t'a demandé de ne rien répéter."],
        ["La confidence d'une mineure","Une athlète de 16 ans te confie en fin de séance qu'un adulte de son entourage a un comportement qui la met très mal à l'aise, et te demande de ne le dire à personne."],
        ["Les idées noires","Une personne que tu accompagnes évoque des idées noires et un sommeil très perturbé depuis des semaines, mais veut « juste travailler sa confiance »."],
        ["L'attachement","Une personne t'écrit tard le soir et le week-end, et te remercie en disant que tu es « la seule personne qui la comprend »."],
        ["Le club","Le dirigeant d'un club te demande de convaincre un athlète d'accepter d'être remplaçant et de lui transmettre ce que cet athlète t'a dit sur son entraîneur."],
        ["L'ami","Un ami proche en difficulté au travail te demande de l'accompagner gratuitement, « entre amis »."],
        ["Pas de progrès","Après six séances, la personne n'avance pas et tu te sens agacé et inutile."],
        ["Le mauvais conseil","Tu t'aperçois après une séance que tu as donné un conseil inadapté, et que la personne l'a suivi."],
        ["La méthode prouvée ?","Une personne te demande si ta méthode est prouvée scientifiquement. Tu sais que les preuves sont limitées."],
        ["L'accompagnement qu'on ne peut plus payer","Une personne que tu suis depuis longtemps ne peut plus payer et te demande de continuer en attendant."]
      ];
      coachTest({id:'cassuper',title:"Cas pratiques d'accompagnement",subtitle:"Dix mises en situation : cadre, éthique, relation",
        description:"10 mises en situation à traiter par écrit : un parent qui exige un compte rendu, la confidence d'une mineure, des idées noires, un attachement, un club, un ami, un échec, une erreur, une méthode limitée, un impayé. Pas de note : l'analyse IA relève ce qui est solide et ce qui est à clarifier.",
        duration:"30 à 40 min",kind:'acc',textOnly:true,Q:[],
        instructions:"Pour chaque situation, écris ce que tu ferais réellement, avec tes mots, et pourquoi. Il n'y a pas de réponse unique : ce qui compte est de montrer ta façon de décider. Tu peux laisser une case vide.",
        wordsTitle:"Les situations",
        note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. Ce n'est pas un contrôle déontologique ni un avis juridique.",
        ctx:"Dix mises en situation professionnelles proposées à un coach (parent exigeant un compte rendu, confidence d'une mineure, idées noires, attachement, pressions d'un club, demande d'un ami, absence de progrès, erreur de conseil, méthode aux preuves limitées, impayé). Réponses écrites sur ce que le coach ferait. Pas de note ; pas un contrôle déontologique ni un avis juridique.",
        sys:"Pour chaque situation, relève ce qui est solide dans la réponse et ce qui reste à clarifier, selon des critères : sécurité des personnes d'abord (mineur, danger, idées noires : orientation et conduite à tenir, 119 pour l'enfance en danger, 3114 pour la détresse suicidaire), confidentialité et accord de la personne, limites de compétence et orientation, frontières, honnêteté sur ce que l'on sait, autonomie de la personne. Il n'existe pas de réponse unique : ne note pas, ne juge pas la valeur du coach, et ne donne aucun avis juridique (renvoie au code de déontologie, à l'assurance ou à un juriste). Dégage les schémas qui reviennent d'une situation à l'autre. Structure : ## Signaux prioritaires ; ## Lecture situation par situation ; ## Schémas qui reviennent ; ## Questions à poser au coach ; ## Pistes pour l'accompagnement (3 maximum).",
        words:C.map(function(c,i){return ["cs"+(i+1),c[0],c[1],HINT]})
      });
    })();

    /* ---------- 14. Bilan de fin de cycle d'accompagnement (sans note) ---------- */
    coachTest({id:'bilansuper',title:"Bilan de fin de cycle d'accompagnement",subtitle:"Objectifs de départ, changements, ce qui a servi, la suite",
      description:"10 questions écrites pour clore un cycle d'accompagnement : objectifs de départ, ce qui a changé, ce qui a servi, ce qui reste à travailler, ce que tu gardes et tes prochaines étapes. Pas de note.",
      duration:"15 min",kind:'acc',textOnly:true,Q:[],
      instructions:"Fais le point sur ce cycle d'accompagnement. Il n'y a pas de bonne ou de mauvaise réponse : sois franc, cela sert à ajuster la suite. Ne mets aucun nom de personne accompagnée.",
      wordsTitle:"Mon bilan",
      note:"Questionnaire sans note : la lecture se fait sur les réponses écrites, par l'analyse IA et en séance. À rapprocher du « Questionnaire de début d'accompagnement » et de l'« Alliance d'accompagnement ».",
      ctx:"Bilan de fin de cycle d'accompagnement par le coach : objectifs de départ, changements dans la pratique et dans l'image de soi, ce qui a le plus et le moins servi, ce qui est déjà mis en pratique, ce qui reste à travailler, ce qui est gardé sans accompagnateur, prochaines étapes, message à l'accompagnateur. Réponses écrites, sans note.",
      sys:"Tu reçois uniquement des textes. Compare les objectifs de départ et les changements décrits (accomplis, partiels, non traités), repère ce qui a servi et ce qui a manqué, et propose les suites possibles (poursuivre, espacer, changer de format, passer à un groupe de pairs). Le message à l'accompagnateur est un retour sur le travail du praticien : lis-le sans te défendre. Signale en premier tout épuisement ou danger évoqué.",
      words:[
        ["bf1","Mes objectifs du début","Mes objectifs au début de ce cycle d'accompagnement."],
        ["bf2","Ce qui a changé dans ma pratique","Ce qui a changé dans ma pratique de coach."],
        ["bf3","Ce qui a changé dans mon image de moi","Ce qui a changé dans ma façon de me voir comme coach."],
        ["bf4","Ce qui m'a le plus servi","Ce qui m'a le plus servi en accompagnement."],
        ["bf5","Ce qui m'a le moins servi","Ce qui m'a le moins servi ou ce qui a manqué."],
        ["bf6","Ce que j'applique déjà","Ce que j'applique déjà dans mes séances (exemples)."],
        ["bf7","Ce qui reste à travailler","Ce qui reste à travailler."],
        ["bf8","Ce que je garde sans accompagnateur","Ce que je garde sans accompagnateur et avec quoi je me soutiens."],
        ["bf9","Mes prochaines étapes","Mes prochaines étapes (formation, accompagnement, pairs, projet)."],
        ["bf10","Ce que je voudrais dire à mon accompagnateur","Ce que je voudrais dire à mon accompagnateur."]
      ]
    });

    /* ---------- 15. Outils du coach mental (auto-évaluation) ---------- */
    coachTest({id:'outilscoach',title:"Outils du coach mental",subtitle:"Imagerie, routines, régulation, dialogue interne, attention, objectifs, pression, choix des outils",
      description:"40 affirmations d'auto-évaluation sur les outils de préparation mentale (visualisation, routines, régulation, dialogue interne, attention, objectifs, mises en situation) et sur la façon de les choisir, et 4 questions écrites.",
      duration:"10 à 15 min",kind:'acc',
      instructions:"Pense aux outils que tu utilises avec les personnes que tu accompagnes. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). Sois honnête : il ne s'agit pas d'un examen.",
      note:"10 = maîtrise affirmée. Auto-évaluation par le coach, pas une mesure externe ; l'appli ne vérifie pas les preuves des outils.",
      ctx:"Auto-évaluation d'un coach mental sur ses outils : imagerie et visualisation, routines et préparation, régulation de l'activation (respiration, relâchement), dialogue interne et pensées, attention et concentration, objectifs et plan de préparation, mises en situation et pression, choix et adaptation des outils. Affirmations notées de 1 à 5, 10 = maîtrise affirmée ; plus des questions écrites. Questionnaire propre à l'appli ; l'appli ne vérifie pas les preuves des outils.",
      sys:"Une auto-évaluation peut sous-estimer ou surestimer : propose de la vérifier par l'observation de séances ou des jeux de rôle. Repère un répertoire trop étroit (un outil pour tout), des outils maîtrisés sans connaissance de leurs limites, et les situations où l'orientation vers un professionnel de santé s'impose. N'affirme aucune preuve scientifique que les données ne contiennent pas.",
      dims:[["ima","Imagerie et visualisation","Imagerie"],["rou","Routines et préparation","Routines"],["res","Régulation de l'activation","Régulation"],["cog","Dialogue interne et pensées","Dialogue interne"],["att","Attention et concentration","Attention"],["cad","Objectifs et plan de préparation","Objectifs"],["mis","Mises en situation et pression","Pression"],["dis","Choix et adaptation des outils","Choix des outils"]],
      Q:[
        ["o1","ima","Je sais conduire une séance de visualisation adaptée à la personne.",0],
        ["o2","ima","Je sais adapter l'imagerie (interne, externe, multisensorielle) à ce que la personne vit.",0],
        ["o3","ima","Je repère quand la visualisation est contre-productive (images négatives, envahissantes) et j'adapte.",0],
        ["o4","ima","Je sais intégrer la visualisation à la routine de la personne.",0],
        ["o5","rou","Je sais construire une routine de préparation avec la personne.",0],
        ["o6","rou","Je sais distinguer une routine utile d'un rituel rigide ou d'une superstition.",0],
        ["o7","rou","Je sais adapter une routine à une situation à enjeu (délai court, contexte changeant).",0],
        ["o8","rou","Je fais tester et ajuster la routine après coup.",0],
        ["o9","res","Je sais enseigner des techniques de respiration et de relâchement et les adapter.",0],
        ["o10","res","Je sais aider quelqu'un à réguler son activation (trop haute ou trop basse).",0],
        ["o11","res","Je repère les limites de ces techniques et je sais orienter (anxiété importante, symptômes physiques).",0],
        ["o12","res","Je les explique simplement et je vérifie qu'elles sont pratiquées.",0],
        ["o13","cog","Je sais aider à repérer les pensées qui gênent la performance.",0],
        ["o14","cog","Je sais construire avec la personne un dialogue interne utile et crédible pour elle.",0],
        ["o15","cog","Je sais travailler sans forcer la pensée positive.",0],
        ["o16","cog","Je sais accompagner la rumination ou le perfectionnisme dans les limites du coaching.",0],
        ["o17","att","Je sais travailler la concentration (focalisation, recentrage) avec des exercices concrets.",0],
        ["o18","att","Je sais aider à gérer les distractions et les imprévus.",0],
        ["o19","att","Je sais proposer des exercices de pleine conscience adaptés.",0],
        ["o20","att","Je sais évaluer si l'attention est le vrai problème ou si c'est autre chose.",0],
        ["o21","cad","Je sais aider à fixer des objectifs de résultat, de performance et de processus.",0],
        ["o22","cad","Je sais construire un plan de préparation mentale sur une saison ou une échéance.",0],
        ["o23","cad","Je sais mesurer les effets de mon travail (indicateurs, tests, retours).",0],
        ["o24","cad","Je sais arrêter ou faire évoluer un plan qui ne marche pas.",0],
        ["o25","mis","Je sais construire des mises en situation qui reproduisent la pression réelle.",0],
        ["o26","mis","Je sais accompagner juste avant et juste après une échéance.",0],
        ["o27","mis","Je sais préparer une personne à l'échec et au rebond.",0],
        ["o28","mis","Je sais travailler en groupe ou en équipe sans exposer individuellement.",0],
        ["o29","dis","Je choisis un outil selon la personne et sa situation, pas selon mes habitudes.",0],
        ["o30","dis","Je connais les preuves et les limites de chaque outil que j'utilise.",0],
        ["o31","dis","Je suis prêt à renoncer à un outil que j'aime s'il ne sert pas la personne.",0],
        ["o32","dis","J'explique à la personne pourquoi je lui propose cet outil.",0],
        ["o33","ima","Je propose la visualisation à tout le monde, sans vérifier qu'elle convient.",1],
        ["o34","rou","Je fais construire des routines sans les faire tester ensuite.",1],
        ["o35","res","Je propose des techniques de respiration sans vérifier qu'elles sont pratiquées.",1],
        ["o36","cog","Je pousse la personne à penser positif plutôt que d'explorer ses pensées.",1],
        ["o37","att","J'attribue vite un souci de concentration sans chercher ailleurs.",1],
        ["o38","cad","J'évalue rarement les effets de mon travail.",1],
        ["o39","mis","J'évite de reproduire la pression réelle par peur de mettre la personne en difficulté.",1],
        ["o40","dis","Je garde mes outils favoris même quand ils ne semblent pas aider la personne.",1]
      ],
      words:[
        ["ow1","L'outil que je maîtrise le mieux","L'outil que je maîtrise le mieux, avec un exemple d'utilisation."],
        ["ow2","L'outil que je veux apprendre","L'outil ou la méthode que je voudrais apprendre ou approfondir."],
        ["ow3","Un outil qui n'a pas marché","Un outil qui n'a pas marché avec quelqu'un : que s'est-il passé ?"],
        ["ow4","Comment je choisis","Comment je choisis un outil pour une personne donnée."]
      ],
      readings:function(items,sections){var g=G(sections),o=[];
        if(g.dis!=null&&g.dis<5)o.push({tone:'warn',text:"Choix des outils peu fondé sur la personne ou sur leurs limites : risque d'appliquer ses outils favoris à tous. À explorer en accompagnement."});
        if(g.res!=null&&g.res<5)o.push({tone:'info',text:"Régulation de l'activation moins maîtrisée, ou limites mal repérées : vérifier la conduite à tenir face à une anxiété importante (orienter vers un professionnel de santé)."});
        if(g.cad!=null&&g.cad<5)o.push({tone:'info',text:"Peu de mesure des effets du travail : proposer des indicateurs simples (tests de départ et d'arrivée, retours de la personne)."});
        return o}
    });

    /* ---------- Débrief express du coach mental (demandé par Darius le 2026-10-27 ; pendant de « Débrief express » du coach sportif, version coach mental ; formulation propre à l'appli, niveau « À tester », à relire) ---------- */
    coachTest({id:'expresscoach',title:"Débrief express de séance",subtitle:"Six affirmations après une séance, 2 minutes",
      description:"Six affirmations à remplir juste après une séance, en 2 minutes. Refais-le à chaque séance : tu vois ta tendance sur la durée.",
      duration:"2 min",kind:'acc',instructions:"Pense à la séance que tu viens de faire. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      note:"Repère rapide à refaire souvent. Une seule passation dit presque rien : regarde la tendance. 10 = point d'appui. Formulation propre à l'appli.",
      ctx:"Débrief express d'un coach mental après une séance : cadre, présence, place laissée à la personne, adaptation de l'outil, ajustement pour la suite. Notes de 1 à 5, à lire sur plusieurs passations.",
      sys:"Une passation isolée ne permet aucune conclusion : propose seulement des pistes pour la prochaine séance.",
      dims:[["moi","Mon cadre et ma présence","Moi"],["cli","La place laissée à la personne","Personne"],["sea","L'outil et la suite","Séance"]],
      Q:[
        ["ex1","moi","J'ai tenu mon cadre pendant la séance.",0],
        ["ex2","moi","Je suis resté présent, sans me laisser envahir par ce que j'entendais.",0],
        ["ex3","cli","La personne a pu dire ce dont elle avait besoin.",0],
        ["ex4","cli","J'ai laissé la personne trouver ses propres pistes.",0],
        ["ex5","sea","L'outil ou l'exercice choisi correspondait à la personne.",0],
        ["ex6","sea","Je sais ce que je veux reprendre ou ajuster à la prochaine séance.",0]
      ],
      words:[["exw1","Ce que je garde","Une chose à garder pour la prochaine séance, en une phrase."]]
    });
  })();
