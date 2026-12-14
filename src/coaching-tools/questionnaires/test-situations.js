  /* =====================================================================
     SITUATIONS DE CABINET (exception à « un fichier par test », constructeur `lk` partagé, comme test-cliniques.js) : six fiches de repérage demandées par Darius (24/10/2026) :
     `anxcab` (panique, inquiétude, regard des autres), `deuil` (deuil ou séparation), `couple` (relation de couple ou de famille), `transition` (changement de vie),
     `douleur` (douleur durable), `obsessions` (obsessions, vérifications, rituels). Cabinet seul (`only:['cabinet']`), 1 à 5, `noGlobal`, 10 = peu de gêne ou ressources fortes
     (affirmations négatives `inverted`). Formulation propre à l'appli (pas des questionnaires validés), niveau « À tester », à relire par Darius ; les outils de référence restent
     PHQ-9, GAD-7, ISI, PCL-5, etc. Aucun diagnostic. Items sensibles (idées de mort, sécurité, contrôle) `unscored`, `noAI`, `adultOnly`, alertes réservées au praticien (jamais compte rendu ni IA).
     Doublons : `anxcab` recoupe GAD-7 / STAI (inquiétude) mais ajoute panique, social et évitement ; `transition` recoupe `equilibre` / `estime` sans les remplacer.
     ===================================================================== */
  (function(){
    var F=function(n){return String(Math.round(n*10)/10).replace('.',',')};
    function mean(a){return a.length?a.reduce(function(s,i){return s+i.norm},0)/a.length:null}
    function dm(its,d){return mean(its.filter(function(i){return i.dim===d&&i.norm!=null}))}
    function rawOf(its,id){var x=its.filter(function(i){return i.id===id})[0];return x?x.raw:null}
    var NOTE=" Cette alerte n'est pas dans le compte rendu ni dans l'envoi à l'IA.";
    function lk(d){
      var items=d.Q.map(function(r,i){
        var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait"};
        if(r[1])it.dim=r[1];else{it.unscored=true;it.noAI=true;it.adultOnly=true}
        if(r[3])it.inverted=true;
        return it});
      var dims=d.D.map(function(x){return {id:x[0],title:x[1],short:x[2]}});
      TM.register({id:d.id,title:d.title,subtitle:d.subtitle,description:d.description,duration:d.duration,
        instructions:d.instr+" Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",
        scale:{min:1,max:5},thresholds:{strong:7,weak:4},noGlobal:true,only:['cabinet'],
        scoreNote:"10 = peu de gêne ou beaucoup de ressources ; les affirmations formulées négativement sont déjà inversées. Repère pour l'entretien, jamais un diagnostic.",
        aiContext:d.ai+" Hypothèses seulement, pas de diagnostic ; 10 = peu de gêne ou ressources fortes (affirmations négatives inversées). Les items de sécurité ou d'idées de mort ne sont pas cotés ni transmis.",
        dimensions:dims,
        alerts:function(its){
          var out=[];
          (d.flags||[]).forEach(function(f){var r=rawOf(its,f.id);if(r!=null&&r>=f.ge)out.push({text:f.text+NOTE})});
          var a=its.filter(function(i){return i.dim&&i.norm!=null});
          if(a.length>=10){var m=mean(a);if(m<3.5)out.push({text:"Gêne globale très marquée (moyenne "+F(m)+"/10). Situer avec un entretien clinique et, selon le cas, PHQ-9, GAD-7 ou PCL-5. Cet outil ne pose pas de diagnostic."+NOTE})}
          return out;
        },
        readings:function(its){
          var out=[],L=d.D.map(function(x){return [x[0],x[1],dm(its,x[0])]}).filter(function(x){return x[2]!=null}).sort(function(a,b){return a[2]-b[2]});
          L.filter(function(x){return x[2]<=5}).slice(0,2).forEach(function(x){out.push({tone:'info',text:x[1]+" (moyenne "+F(x[2])+"/10) : "+d.sugg[x[0]]})});
          if(!out.length&&L.length)out.push({tone:'info',text:"Aucune dimension nettement atteinte : "+d.calm});
          return out;
        },
        sections:[
          {id:'obj',title:d.objTitle,noNum:true,intro:"Décris-le simplement, sans nom propre. Tu peux laisser une case vide.",items:[
            {id:d.id+'0',code:'0',label:d.o1[0],short:d.o1[1],unscored:true,noScale:true,textOptional:true,prompt:d.o1[2],hint:d.o1[3]},
            {id:d.id+'00',code:'00',label:"Depuis quand",short:"Depuis quand",unscored:true,noScale:true,textOptional:true,prompt:"Depuis quand, et qu'est-ce qui a changé récemment ?",hint:"Une date, un événement, ou « depuis longtemps »."}]},
          {id:'p1',title:'Affirmations',intro:d.instr,items:items}]});
    }
    lk({id:'anxcab',title:"Anxiété : panique, inquiétude, regard des autres",subtitle:"Situer les sensations, les soucis, la peur du jugement et l'évitement",
      description:"18 affirmations pour situer ce qui domine : sensations et crises de panique, inquiétude qui tourne en boucle, peur du regard des autres, évitement. Puis deux questions écrites.",duration:"8 min",
      instr:"Pense aux dernières semaines.",
      ai:"Fiche d'anxiété du cabinet : 18 affirmations de 1 à 5 en 4 dimensions (sensations et panique, inquiétude, regard des autres, évitement et sécurité). Distinguer ce qui domine pour orienter vers exposition aux sensations, travail sur l'inquiétude, exposition sociale ou hiérarchie d'évitement.",
      objTitle:"Ce qui me gêne",o1:["Ce qui m'angoisse","Ce qui angoisse","Qu'est-ce qui t'angoisse le plus ? (sensations, soucis, situations sociales, lieux…)","Une situation précise vaut mieux qu'un mot général."],
      D:[["pan","Sensations et panique","Panique"],["inq","Inquiétude","Inquiétude"],["soc","Regard des autres","Social"],["evit","Évitement et sécurité","Évitement"]],
      Q:[["a1","pan","Mon cœur s'emballe ou mon souffle se bloque, sans raison apparente.",1],["a2","pan","J'ai peur que ces sensations signifient quelque chose de grave.",1],["a3","pan","J'ai déjà eu une montée brutale de peur avec l'impression de perdre le contrôle.",1],["a4","pan","Je crains qu'une crise recommence.",1],
        ["a5","inq","Je me fais du souci pour beaucoup de choses à la fois.",1],["a6","inq","Mes soucis tournent en boucle et sont difficiles à arrêter.",1],["a7","inq","Je m'attends toujours au pire.",1],["a8","inq","Mes soucis gênent mon sommeil ou ma concentration.",1],
        ["a9","soc","J'ai peur d'être jugé ou de paraître ridicule devant les autres.",1],["a10","soc","Je redoute de parler en public ou de prendre la parole en réunion.",1],["a11","soc","Je rougis, tremble ou transpire devant les autres, et j'en ai honte.",1],["a12","soc","Après un échange, je rejoue ce que j'ai dit en cherchant mes erreurs.",1],
        ["a13","evit","J'évite des lieux (foule, transports, files d'attente) à cause de l'anxiété.",1],["a14","evit","J'évite des situations sociales ou je cherche à partir vite.",1],["a15","evit","J'ai besoin d'être accompagné ou d'avoir un objet rassurant pour sortir.",1],["a16","evit","Je vérifie, je cherche à me rassurer ou je demande confirmation pour me calmer.",1],["a17","evit","L'anxiété limite mes projets (travail, loisirs, relations).",1],["a18","evit","Je peux rester dans une situation qui m'angoisse en attendant que ça passe.",0]],
      sugg:{pan:"piste : expliquer le cercle sensations-peur, puis exposition aux sensations (provoquer volontairement palpitations ou essoufflement) en séance, avec l'outil Exposition.",inq:"piste : repérer les soucis qui relèvent d'un problème à résoudre et ceux qui relèvent de l'incertitude, carnet d'inquiétude (outil Carnets), temps d'inquiétude limité.",soc:"piste : hiérarchie de situations sociales et exposition avec prédictions (outil Exposition), travail sur l'attention tournée vers soi.",evit:"piste : hiérarchie d'évitement et comportements de sécurité à repérer (outil Exposition)."},
      calm:"les dimensions sont toutes au-dessus du repère ; suivi simple et re-passation à distance.",flags:[]});
    lk({id:'deuil',title:"Traverser un deuil ou une séparation",subtitle:"Situer le manque, l'évitement, la culpabilité et ce qui soutient",
      description:"18 affirmations pour situer comment la personne traverse un deuil ou une séparation : manque et émotions, évitement, culpabilité et colère, reprise de vie et soutien. Puis deux questions écrites.",duration:"8 min",
      instr:"Pense à ce que tu traverses en ce moment.",
      ai:"Fiche de deuil ou de séparation : 18 affirmations de 1 à 5 en 4 dimensions (manque et émotions, évitement et déni, culpabilité et colère, reprise de vie et soutien). Proposer des pistes de travail (rituels, lien, culpabilité, activités) ; ne pas parler de deuil pathologique.",
      objTitle:"Ce qui est perdu",o1:["Ce qui est perdu","Perte","Qui ou qu'est-ce qui est perdu ? (décès, séparation, rupture, perte de statut…)","Reste simple, sans nom propre."],
      D:[["man","Manque et émotions","Manque"],["evit","Évitement et déni","Évitement"],["cul","Culpabilité et colère","Culpabilité"],["vie","Reprise de vie et soutien","Reprise"]],
      Q:[["d1","man","Le manque est très présent, presque tous les jours.",1],["d2","man","Des vagues d'émotion me submergent sans prévenir.",1],["d3","man","Je pense en boucle à la personne ou à ce qui s'est passé.",1],["d4","man","Certaines dates, lieux ou objets sont très difficiles.",1],
        ["d5","evit","J'évite d'en parler ou d'y penser.",1],["d6","evit","J'évite les lieux ou les objets qui me rappellent la personne.",1],["d7","evit","J'ai du mal à croire que c'est réel.",1],["d8","evit","Je m'occupe sans cesse pour ne pas ressentir.",1],
        ["d9","cul","Je me reproche de ne pas avoir fait ou dit quelque chose.",1],["d10","cul","Je ressens de la colère (contre la personne, les autres, la situation).",1],["d11","cul","Je me sens coupable de continuer à vivre ou de ressentir de la joie.",1],["d12","cul","Je pense que j'aurais pu l'éviter.",1],
        ["d13","vie","Je peux parler de la personne avec quelqu'un de confiance.",0],["d14","vie","J'arrive à avoir des moments de calme ou de plaisir.",0],["d15","vie","Mon sommeil, mon appétit et mon énergie sont à peu près conservés.",0],["d16","vie","J'ai gardé des activités et des liens importants.",0],["d17","vie","Je vois un sens possible à l'avenir.",0],
        ["d18",null,"Il m'arrive de penser que je préférerais ne plus vivre.",0]],
      sugg:{man:"piste : accueillir les vagues, rituels de souvenir, carnet de deuil (outil Carnets), image du lien (Imagerie, « Retrouver le lien »).",evit:"piste : approche douce des rappels (parler, lieux, objets) à rythme choisi, sans forcer.",cul:"piste : démêler responsabilité et regrets, lettre non envoyée, travail sur les « j'aurais dû ».",vie:"piste : réintroduire progressivement activités et liens, repérer qui peut soutenir."},
      calm:"pas de dimension nettement atteinte ; suivi simple.",
      flags:[{id:'d18',ge:2,text:"Idées de mort possibles. Poser la question directement et calmement, évaluer le risque et le projet, vérifier le soutien disponible ; 3114 (numéro national de prévention du suicide) et 15 en cas d'urgence."}]});
    lk({id:'couple',title:"Relation de couple ou de famille",subtitle:"Situer la communication, le soutien, les conflits et le projet",
      description:"18 affirmations, du point de vue d'une seule personne, sur une relation de couple ou de famille : communication, soutien et intimité, conflits et tensions, projet et équilibre. Puis deux questions écrites.",duration:"8 min",
      instr:"Pense à la relation qui te préoccupe (couple, parent, enfant). Tu réponds de ton point de vue ; rien n'est jugé.",
      ai:"Fiche de relation de couple ou de famille, du point de vue d'une personne : 18 affirmations de 1 à 5 en 4 dimensions (communication, soutien et intimité, conflits et tensions, projet et équilibre). Aucun jugement sur l'autre personne ; ne pas conclure sur l'autre ; hypothèses de travail.",
      objTitle:"La relation",o1:["La relation","Relation","De quelle relation s'agit-il ? (conjoint, ex, parent, enfant, famille…)","Sans nom propre."],
      D:[["com","Communication","Communication"],["lien","Soutien et intimité","Soutien"],["conf","Conflits et tensions","Conflits"],["proj","Projet et équilibre","Projet"]],
      Q:[["c1","com","Je peux dire ce que je ressens à mon proche sans craindre sa réaction.",0],["c2","com","On se comprend quand on parle de sujets importants.",0],["c3","com","Nos discussions tournent vite à la dispute.",1],["c4","com","Je me tais pour éviter le conflit.",1],
        ["c5","lien","Je me sens soutenu(e) dans les moments difficiles.",0],["c6","lien","On partage des moments agréables.",0],["c7","lien","Je me sens seul(e) dans cette relation.",1],["c8","lien","Il reste de la tendresse ou de l'intimité entre nous.",0],
        ["c9","conf","Les mêmes conflits reviennent sans se régler.",1],["c10","conf","Il y a des reproches ou du mépris entre nous.",1],["c11","conf","Je me sens critiqué(e) ou rabaissé(e).",1],["c12","conf","Après un conflit, on arrive à se réconcilier.",0],
        ["c13","proj","On est d'accord sur l'essentiel (enfants, argent, lieu de vie).",0],["c14","proj","La répartition des tâches et des charges me semble juste.",0],["c15","proj","J'ai de la place pour moi (temps, amis, activités).",0],["c16","proj","Je me projette dans cette relation dans les années qui viennent.",0],
        ["c17",null,"Je crains pour ma sécurité ou celle de mes enfants à cause d'un proche.",0],["c18",null,"Un proche contrôle mes déplacements, mon argent ou mes contacts.",0]],
      sugg:{com:"piste : exprimer ressenti et besoin sans reproche, écoute reformulée, repérer le moment où la discussion bascule.",lien:"piste : réintroduire des moments partagés, repérer ce qui nourrit le lien, exprimer ce dont la personne a besoin.",conf:"piste : repérer le cycle du conflit (qui commence, qui se retire), pauses convenues, réparation après la dispute.",proj:"piste : clarifier les attentes, la répartition des charges et la place de chacun ; décision à envisager à distance d'un conflit."},
      calm:"la relation est perçue comme plutôt soutenante ; suivi simple.",
      flags:[{id:'c17',ge:2,text:"Crainte pour la sécurité (de la personne ou des enfants). Voir la personne seule, évaluer le danger immédiat ; 17 en urgence, 3919 (violences femmes info, anonyme et gratuit), 119 si un enfant est en danger. Ne pas proposer de médiation de couple tant que la sécurité n'est pas établie."},{id:'c18',ge:3,text:"Contrôle des déplacements, de l'argent ou des contacts : possible emprise ou contrôle coercitif. Explorer en entretien individuel, avec prudence ; 3919 si besoin. Ne pas proposer de médiation de couple."}]});
    lk({id:'transition',title:"Traverser un changement de vie",subtitle:"Situer les repères, le sens, les ressources et le projet",
      description:"16 affirmations pour situer comment la personne traverse un changement (perte d'emploi, retraite, naissance, déménagement, maladie, séparation) : repères, sens et identité, ressources, projet. Puis deux questions écrites.",duration:"7 min",
      instr:"Pense au changement que tu traverses.",
      ai:"Fiche de transition de vie : 16 affirmations de 1 à 5 en 4 dimensions (repères et perte, sens et identité, ressources et soutien, projet et action). Hypothèses de travail uniquement.",
      objTitle:"Le changement",o1:["Le changement","Changement","Quel changement traverses-tu ? (emploi, retraite, naissance, déménagement, maladie, séparation…)","Une phrase suffit."],
      D:[["rep","Repères et perte","Repères"],["sens","Sens et identité","Sens"],["res","Ressources et soutien","Ressources"],["pro","Projet et action","Projet"]],
      Q:[["t1","rep","Ce qui était stable pour moi a disparu ou changé.",1],["t2","rep","Je me sens perdu(e), sans repères.",1],["t3","rep","Je regrette fortement l'avant.",1],["t4","rep","Mes journées n'ont plus de rythme.",1],
        ["t5","sens","Je ne sais plus très bien qui je suis dans cette nouvelle situation.",1],["t6","sens","Je doute de ma valeur depuis ce changement.",1],["t7","sens","Je me sens inutile.",1],["t8","sens","Je vois ce que ce changement pourrait m'apporter.",0],
        ["t9","res","J'ai des personnes sur qui compter.",0],["t10","res","J'ai déjà traversé un changement difficile et j'ai fini par m'en sortir.",0],["t11","res","Je prends soin de mon sommeil et de mon énergie.",0],["t12","res","Je me sens libre d'exprimer ce que je ressens.",0],
        ["t13","pro","J'ai une idée de ce que je veux construire ensuite.",0],["t14","pro","Je fais de petits pas concrets chaque semaine.",0],["t15","pro","J'évite de prendre des décisions importantes.",1],["t16","pro","Je me sens prêt(e) à explorer des pistes.",0]],
      sugg:{rep:"piste : recréer un rythme et quelques repères simples (horaires, lieux, rituels) avant de décider.",sens:"piste : travail sur l'identité (ce qui reste vrai de moi), valeurs, rôles anciens et nouveaux.",res:"piste : repérer les appuis, les réussites passées, le sommeil et l'énergie.",pro:"piste : petits pas hebdomadaires, objectif SMART, explorer plusieurs pistes avant de choisir."},
      calm:"le changement est traversé avec des repères et des ressources ; suivi simple.",flags:[]});
    lk({id:'douleur',title:"Vivre avec une douleur durable",subtitle:"Situer le retentissement, les pensées, l'évitement et les ressources",
      description:"16 affirmations pour situer comment la personne vit une douleur qui dure : retentissement, pensées sur la douleur, peur du mouvement et évitement, ressources et acceptation. Puis deux questions écrites. Ne remplace pas un avis médical.",duration:"7 min",
      instr:"Pense à la douleur qui dure depuis plusieurs mois.",
      ai:"Fiche de douleur durable (psychologie de la douleur, pas évaluation médicale) : 16 affirmations de 1 à 5 en 4 dimensions (retentissement, pensées sur la douleur, peur du mouvement et évitement, ressources et acceptation). Ne pas interpréter la cause de la douleur ; orienter vers le médecin pour toute douleur nouvelle ou inexpliquée.",
      objTitle:"La douleur",o1:["La douleur","Douleur","Où a-t-elle lieu et depuis combien de temps ? (sans détail médical)","Si un avis médical n'a jamais été pris, le dire."],
      D:[["ret","Retentissement","Retentissement"],["cat","Pensées sur la douleur","Pensées"],["peur","Peur du mouvement et évitement","Évitement"],["res","Ressources et acceptation","Ressources"]],
      Q:[["o1","ret","La douleur gêne mes activités de la journée.",1],["o2","ret","Elle perturbe mon sommeil.",1],["o3","ret","Elle pèse sur mon humeur.",1],["o4","ret","Elle limite mon travail ou mes relations.",1],
        ["o5","cat","Je n'arrive pas à la sortir de ma tête.",1],["o6","cat","J'ai le sentiment que ça ne s'arrêtera jamais.",1],["o7","cat","Je crains qu'elle cache quelque chose de grave.",1],["o8","cat","Quand elle est forte, je me sens impuissant(e).",1],
        ["o9","peur","J'évite certains mouvements de peur d'aggraver la douleur.",1],["o10","peur","Je m'arrête dès que la douleur apparaît.",1],["o11","peur","J'alterne entre jours de surmenage et jours de repos forcé.",1],
        ["o12","res","Je continue des activités importantes malgré la douleur.",0],["o13","res","Je sais ce qui m'aide à la supporter (respiration, chaleur, distraction…).",0],["o14","res","J'arrive à me détendre malgré la douleur.",0],["o15","res","Je vois des choses qui comptent pour moi au-delà de la douleur.",0],
        ["o16",null,"La douleur me donne parfois envie d'en finir.",0]],
      sugg:{ret:"piste : repérer ce qui est le plus touché (sommeil, humeur, travail) et fixer un petit objectif d'activité.",cat:"piste : repérer les pensées catastrophistes, les nuancer, recentrer l'attention (respiration, pleine conscience).",peur:"piste : activité à rythme régulier (ni surmenage ni arrêt), exposition graduée aux mouvements évités avec l'accord du médecin ou du kiné (outil Exposition).",res:"piste : appuyer sur ce qui aide déjà, valeurs et activités importantes, relaxation."},
      calm:"la douleur est vécue avec des ressources ; suivi simple.",
      flags:[{id:'o16',ge:2,text:"Idées d'en finir liées à la douleur. Poser la question directement, évaluer le risque, vérifier le suivi médical ; 3114 (numéro national de prévention du suicide), 15 en urgence."}]});
    lk({id:'obsessions',title:"Obsessions, vérifications et rituels",subtitle:"Situer les pensées envahissantes, les rituels, l'évitement et le retentissement",
      description:"18 affirmations pour situer des pensées envahissantes et des rituels (vérifier, laver, ranger, se rassurer) : pensées, rituels, évitement, retentissement. Puis deux questions écrites.",duration:"8 min",
      instr:"Pense aux dernières semaines.",
      ai:"Fiche d'obsessions et de rituels : 18 affirmations de 1 à 5 en 4 dimensions (pensées envahissantes, rituels et vérifications, évitement, retentissement et lucidité). Hypothèses de travail uniquement ; ne pas poser de diagnostic de trouble obsessionnel compulsif.",
      objTitle:"Ce qui revient",o1:["Ce qui revient","Obsession","Quelles pensées ou quels gestes reviennent ? (vérifier, laver, ranger, compter, se rassurer…)","Décris-les simplement, sans détail intime."],
      D:[["obs","Pensées envahissantes","Pensées"],["rit","Rituels et vérifications","Rituels"],["evit","Évitement","Évitement"],["ret","Retentissement et lucidité","Retentissement"]],
      Q:[["b1","obs","Des pensées, des images ou des doutes désagréables s'imposent à moi malgré moi.",1],["b2","obs","Je les trouve absurdes ou contraires à mes valeurs, mais elles reviennent.",1],["b3","obs","J'ai du mal à supporter le doute ou l'incertitude.",1],["b4","obs","Je crains qu'un malheur arrive si je ne fais pas attention.",1],
        ["b5","rit","Je vérifie plusieurs fois (porte, gaz, appareils, messages).",1],["b6","rit","Je lave ou je nettoie beaucoup plus que nécessaire.",1],["b7","rit","Je répète, je compte ou je range selon des règles précises.",1],["b8","rit","Je cherche à me rassurer auprès de mon entourage ou sur internet.",1],["b9","rit","Si je ne fais pas mon rituel, l'angoisse monte.",1],
        ["b10","evit","J'évite des lieux, des objets ou des personnes qui déclenchent mes pensées.",1],["b11","evit","J'évite de toucher ou d'utiliser certaines choses.",1],["b12","evit","Je demande à mes proches de participer à mes rituels.",1],
        ["b13","ret","Mes rituels et mes pensées prennent plus d'une heure par jour.",1],["b14","ret","Ils me font arriver en retard ou renoncer à des projets.",1],["b15","ret","Je suis épuisé(e) par ces pensées.",1],["b16","ret","Je sais que mes inquiétudes sont exagérées, mais je ne peux pas m'arrêter.",1],["b17","ret","J'ai honte de ces pensées et je les cache.",1],["b18","ret","Je me sens prêt(e) à résister à un rituel avec un accompagnement.",0]],
      sugg:{obs:"piste : expliquer que la pensée intrusive est banale, c'est le sens qu'on lui donne et le rituel qui l'entretiennent ; accepter l'incertitude.",rit:"piste : hiérarchie des situations et exposition avec prévention de la réponse, c'est-à-dire ne pas faire le rituel (outil Exposition), carnet de rituels (outil Carnets).",evit:"piste : repérer l'évitement et la participation de l'entourage, convenir avec lui d'arrêter les réassurances.",ret:"piste : mesurer le temps passé, fixer un premier objectif réaliste ; évaluation clinique si plus d'une heure par jour ou forte gêne."},
      calm:"pas de dimension nettement atteinte ; suivi simple.",flags:[]});
  })();
