  /* =====================================================================
     TEST : LÉGITIMITÉ ET PLACE (demandé par Darius le 06/10/2026, d'après « Légitimité et confiance de coach »). 25 affirmations de fréquence 1 à 5 en 5 dimensions
     (sentiment de ne pas être à sa place, s'autoriser, rapport au doute et à l'erreur, confiance dans sa capacité à réussir, appuis) + 4 questions écrites.
     Tous les sports ; variante cabinet (hors sport) ; `not:['coach']` (le coach a « Légitimité et confiance de coach »). 10 = situation favorable.
     Pas un doublon de l'Inventaire de la confiance (confiance dans ses aptitudes) : ici « ai-je ma place ? », imposteur, doute, appuis. Utile en changement de niveau,
     sélection, retour de blessure. Questionnaire propre à l'appli, pas un outil validé ; sentiment d'imposteur = hypothèse, jamais un diagnostic.
     ===================================================================== */
  (function(){
    var Q=[
      ["l1","imp",{base:"J'ai l'impression de ne pas être à ma place au niveau où j'évolue.",cabinet:"J'ai l'impression de ne pas être à ma place dans ma situation actuelle."},1],
      ["l2","imp",{base:"Je crains qu'on découvre que je ne suis pas aussi bon qu'on le pense.",cabinet:"Je crains qu'on découvre que je ne suis pas aussi compétent qu'on le pense."},1],
      ["l3","imp","J'attribue mes réussites à la chance ou au contexte plutôt qu'à mon travail.",1],
      ["l4","imp",{base:"Je me sens en dessous des autres athlètes de mon groupe ou de mon niveau.",cabinet:"Je me sens en dessous des personnes qui m'entourent."},1],
      ["l5","imp",{base:"Je me sens légitime dans mon groupe, même quand d'autres sont meilleurs que moi.",cabinet:"Je me sens légitime, même quand d'autres sont meilleurs que moi sur certains points."},0],
      ["l6","pos",{base:"J'ose dire que j'ai de l'ambition (sélection, titre, niveau visé).",cabinet:"J'ose dire mes ambitions."},0],
      ["l7","pos",{base:"J'ose dire à mon entraîneur ce dont j'ai besoin.",cabinet:"J'ose dire à mes proches ou à mon supérieur ce dont j'ai besoin."},0],
      ["l8","pos","Je sais dire non quand on me demande plus que je ne peux donner.",0],
      ["l9","pos","Je me tais ou je me fais discret par peur d'être jugé.",1],
      ["l10","pos",{base:"Je prends ma place dans le groupe sans attendre qu'on me la donne.",cabinet:"Je prends ma place sans attendre qu'on me la donne."},0],
      ["l11","dou",{base:"Après une mauvaise performance, je prends du recul sans me juger.",cabinet:"Après un échec, je prends du recul sans me juger."},0],
      ["l12","dou",{base:"Une erreur me fait douter de tout mon niveau.",cabinet:"Une erreur me fait douter de toutes mes capacités."},1],
      ["l13","dou",{base:"Je peux dire « je ne sais pas » ou « je n'ai pas compris » à mon entraîneur.",cabinet:"Je peux dire « je ne sais pas » ou « je n'ai pas compris » à mes collègues ou à mon supérieur."},0],
      ["l14","dou","J'ai du mal à accepter une critique ou un retour négatif.",1],
      ["l15","dou","Je me mets une pression énorme par peur de ne pas être à la hauteur.",1],
      ["l16","eff","Je crois que mon travail finira par payer.",0],
      ["l17","eff",{base:"Je me sens capable de réussir dans les moments à fort enjeu.",cabinet:"Je me sens capable de réussir dans les moments à fort enjeu."},0],
      ["l18","eff",{base:"Je me sens capable de rivaliser avec des athlètes qui ont plus d'expérience que moi.",cabinet:"Je me sens capable de rivaliser avec des personnes plus expérimentées que moi."},0],
      ["l19","eff","Quand je n'avance pas, je me dis que c'est moi le problème.",1],
      ["l20","eff","Je tire des enseignements de mes difficultés plutôt que d'en douter.",0],
      ["l21","app","J'ai quelqu'un à qui parler franchement de mes doutes.",0],
      ["l22","app","Je n'ai personne à qui parler de mes difficultés.",1],
      ["l23","app","Je demande de l'aide quand j'en ai besoin.",0],
      ["l24","app","Je partage mes réussites avec mon entourage.",0],
      ["l25","app",{base:"Je me sens appartenir à mon groupe.",cabinet:"Je me sens appartenir à un groupe."},0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var wn=25;function W(id,label,prompt){wn++;return {id:id,code:'Q'+wn,label:label,short:label,prompt:prompt,unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}}
    var D=[["imp","Sentiment de ne pas être à ma place","Place"],["pos","M'autoriser à prendre ma place","S'autoriser"],["dou","Rapport au doute et à l'erreur","Doute"],["eff","Confiance dans ma capacité à réussir","Réussite"],["app","Appuis et appartenance","Appuis"]];
    TM.register({
      id:'legitime',
      title:{base:"Légitimité et place d'athlète",cabinet:"Légitimité et confiance en soi"},
      subtitle:"Avoir ma place, m'autoriser, douter, réussir, être soutenu",
      description:{base:"25 affirmations et 4 questions écrites sur ta place d'athlète : te sentir à ta place, oser t'affirmer, ton rapport au doute et à l'erreur, ta confiance dans ta capacité à réussir, tes appuis. Utile lors d'un changement de niveau, d'une sélection ou d'un retour.",cabinet:"25 affirmations et 4 questions écrites sur ta légitimité : te sentir à ta place, oser t'affirmer, ton rapport au doute et à l'erreur, ta confiance dans ta capacité à réussir, tes appuis."},
      duration:"10 à 15 min",
      instructions:"Pense à ces derniers mois. Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours). Il n'y a pas de bonne réponse.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      not:['coach'],
      scoreNote:"10 = situation favorable ; les affirmations formulées négativement sont déjà inversées. Notes d'appui pour la discussion, pas un jugement.",
      aiContext:"Légitimité et place : sentiment de ne pas être à sa place (imposteur), s'autoriser à prendre sa place (ambition, besoins, limites), rapport au doute et à l'erreur, confiance dans sa capacité à réussir, appuis et appartenance. Affirmations notées de 1 (presque jamais) à 5 (presque toujours), 10 = situation favorable ; plus des questions écrites. Questionnaire propre à l'appli, pas un outil validé. Le sentiment d'imposteur est une hypothèse de travail, jamais un diagnostic.",
      aiSystem:[
        "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit un questionnaire sur la légitimité et la place d'un athlète (ou d'un client du cabinet).",
        "Tu reçois les notes par dimension, les affirmations et les textes écrits. Règles impératives : français, concis, sans émoji ; aucun diagnostic ni étiquette (le sentiment d'imposteur est une hypothèse, jamais un diagnostic) ; tout est une hypothèse à confirmer en séance, le praticien décide ; appuie-toi uniquement sur les données fournies, cite les textes entre guillemets, n'invente rien ; distingue légitimité ressentie et niveau réel ; ne rassure pas à vide ; si une réponse évoque une détresse, un isolement marqué, de la violence ou du harcèlement, signale-le en premier avec orientation vers le praticien.",
        "Structure avec des titres « ## » : ## Signaux à vérifier en premier ; ## Lecture d'ensemble ; ## Cohérence entre notes et textes ; ## Points d'appui ; ## Axes de travail (hypothèses, 3 maximum, avec une piste concrète : preuves de réussite, retours extérieurs, rapport à l'erreur, appuis) ; ## Questions à poser (5 maximum)."
      ].join('\n'),
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});var o=[];
        if(g.imp!=null&&g.imp<4)o.push({tone:'warn',text:"Sentiment de ne pas être à sa place marqué (hypothèse de travail, pas un diagnostic) : distinguer légitimité ressentie et niveau réel, chercher des preuves concrètes et des retours extérieurs."});
        if(g.app!=null&&g.app<4)o.push({tone:'warn',text:"Peu d'appuis : isolement possible. Piste : une personne de confiance dans le groupe ou l'entourage, un rythme de séances régulier."});
        if(g.pos!=null&&g.pos<4&&g.eff!=null&&g.eff>=6)o.push({tone:'info',text:"Confiance dans sa capacité à réussir correcte mais peu d'audace à s'affirmer (ambitions, besoins, limites) : écart entre ce que la personne vaut et ce qu'elle ose montrer."});
        return o},
      sections:[
        {id:'p1',title:'Questions',intro:"Indique à quelle fréquence chaque affirmation est vraie pour toi : de 1 (presque jamais) à 5 (presque toujours).",items:items},
        {id:'w1',noNum:true,noCR:true,title:"Mes mots",intro:"Réponds avec tes mots, quelques phrases suffisent. Tu peux laisser une case vide.",items:[
          W('lw1',"Le doute qui revient","Le doute qui revient le plus souvent chez moi."),
          W('lw2',"Un moment à ma place","La dernière fois où je me suis senti pleinement à ma place : que s'est-il passé ?"),
          W('lw3',"Ce que je me dis","Ce que je me dis intérieurement quand je doute."),
          W('lw4',"Ce qui m'aiderait","Ce dont j'aurais besoin pour me sentir plus à ma place.")]}
      ]
    });
  })();
