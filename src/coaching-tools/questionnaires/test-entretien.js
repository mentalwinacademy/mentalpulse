  /* =====================================================================
     TEST : ENTRETIEN INDIVIDUEL (5.13 : demandé par Darius le 17/11/2026, inspiré d'un compte rendu d'entretien individuel écrit à la première
     personne par un athlète). Trame de formulation propre à l'appli, À RELIRE. Deux parties :
       1. un baromètre du jour : 7 questions notées de 0 à 10 (groupe, place, confiance des pairs, écoute de {{coach}}, club, plaisir, énergie) + « ce qui pèse le plus » ;
       2. un récit en « je » en 3 blocs, textes libres facultatifs : vécu intérieur, vécu dans le groupe (ou l'entourage en sport individuel), suite
          (ambitions, objectifs de progression, conclusion).
     Pas de score global, aucun jugement. Version « groupe » pour les sports collectifs, « entourage » pour les autres ; sans cabinet ni coach.
     Le baromètre se repasse à chaque entretien (évolution question par question) ; « Mes engagements » prolonge l'entretien (carnet, à part).
     ===================================================================== */
  (function(){
    var G=function(col,ind){return {base:ind,collectif:col}};
    function T(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint,textPlaceholder:'Ta réponse…'}}
    function P(id,n){return {id:id,code:'P'+n,label:'Engagement '+n,short:'Engagement '+n,prompt:"Engagement "+n+" (écris-le), note de 0 à 10, et ce qu'on en fait (garder, ajuster, remplacer).",textOptional:true,textPlaceholder:"L'engagement, et la décision : garder, ajuster ou remplacer",scaleTitle:'Tenu ensemble',low:'pas tenu',high:'tenu'}}
    function E(id,n,prompt){return {id:id,code:'E'+n,label:'Engagement '+n,short:'Engagement '+n,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:n===1?"Familles : vie du groupe (ou mon entourage), autonomie, rigueur et organisation, attitude à l'entraînement, communication. Pas un objectif de résultat.":'',textPlaceholder:"L'engagement, puis : on verra…"}}
    function B(id,n,label,prompt){return {id:id,code:'B'+n,label:label,short:label,prompt:prompt,hasText:false,scaleTitle:'Aujourd\'hui',low:'pas du tout',high:'tout à fait'}}
    TM.register({
      id:'entretien',
      title:"Entretien individuel",
      subtitle:"Mon baromètre du jour et mon vécu, avec mes mots",
      description:"Un baromètre de 7 questions (de 0 à 10) sur ce que tu ressens aujourd'hui dans ton groupe et ton club, puis un récit libre en trois parties : ce que je vis à l'intérieur, ce que je vis autour de moi, la suite. Pour finir, on pose ensemble quelques engagements, qu'on reprendra à l'entretien suivant. Tout est facultatif sauf ce que tu choisis de dire.",
      duration:'20 à 30 min',
      instructions:"Réponds avec tes mots, comme si tu parlais à ton entraîneur. Il n'y a pas de bonne ou de mauvaise réponse, et tu peux laisser une case vide. Tu choisis ce que tu partages : tu n'as pas à parler de ta vie privée.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"",
      not:['cabinet','coach'],
      modes:[
        {id:'bar',label:'Baromètre seul (2 min)',desc:'7 questions de 0 à 10 et « ce qui pèse le plus » : pour prendre le pouls du groupe, avec des moyennes dès 3 réponses.',items:['b1','b2','b3','b4','b5','b6','b7','b8']},
        {id:'full',label:'Entretien complet',desc:'Le baromètre, puis le récit en trois parties : vécu intérieur, vécu dans le groupe, suite. 20 à 30 minutes.',items:['b1','b2','b3','b4','b5','b6','b7','b8','p1','p2','p3','p4','p5','i1','i2','i3','i4','g1','g2','g3','g4','s1','s2','s3','e1','e2','e3','e4','e5']}
      ],
      defaultMode:'full',
      /* récit en « je » : les mots de l'athlète rangés par bloc, sans reformulation ni IA (t = test résolu pour le sport) */
      recit:function(t,se){
        var an=se.answers||{},L=['# Mon entretien du '+(se.date||''),''];
        t.sections.forEach(function(sec){
          var rows=[];
          sec.items.forEach(function(it){
            var a=an[it.id]||{},tx=String(a.text||'').trim(),sc=a.score,has=sc!=null&&sc!=='';
            if(sec.id==='bar'&&has&&!it.unscored)rows.push('- '+String(it.prompt).replace(/[.\s]+$/,'')+' : '+sc+' sur 10');
            else if(sec.id==='pt'){if(tx||has)rows.push('- '+(tx||'Engagement '+it.code.slice(1))+(has?' : '+sc+' sur 10':''))}
            else if(sec.id==='eng'){if(tx)rows.push('- '+tx)}
            else if(tx)rows.push('**'+it.label+'** : '+tx)
          });
          if(rows.length){L.push('## '+(sec.id==='pt'?'Où j\'en suis de mes engagements':sec.title),'');rows.forEach(function(r){L.push(r);if(r.charAt(0)==='*')L.push('')});L.push('')}
        });
        L.push('_Écrit avec mes mots. À relire et corriger ensemble._');return L.join('\n');
      },
      /* point d'engagement : les engagements écrits à l'entretien précédent (e1 à e5) arrivent dans p1 à p5 */
      prefill:function(prev){var o={};[1,2,3,4,5].forEach(function(n){var t=String(((prev.answers||{})['e'+n]||{}).text||'').trim();if(t)o['p'+n]=t});return o},
      aiContext:"Entretien individuel d'un sportif : un baromètre du jour de 7 questions notées de 0 à 10 (se sentir bien dans le groupe ou l'entourage, avoir sa place, confiance des pairs, écoute et respect de l'entraîneur, bien-être au club, plaisir à s'entraîner, énergie et motivation), puis un récit écrit en première personne en trois parties : vécu intérieur (valeurs, parcours, besoin du moment estimé en pourcentage, réactions aux erreurs et à la critique), vécu dans le groupe ou l'entourage (intégration, rôle, confiance perçue, ambiance), et suite (ambitions, objectifs de progression, conclusion). Ne propose que des hypothèses à confirmer avec le sportif ; ne juge pas l'entraîneur ni le groupe ; relève les écarts entre le baromètre et le récit.",
      radarSection:'bar', /* le radar porte sur les 7 questions du baromètre, pas sur les engagements */
      sections:[
        {id:'bar',title:"Mon baromètre du jour",intro:"De 0 (pas du tout) à 10 (tout à fait) : comment je me sens aujourd'hui.",items:[
          B('b1',1,'Bien dans le groupe',G("Aujourd'hui, je me sens bien dans le groupe.","Aujourd'hui, je me sens bien dans mon entourage d'entraînement (partenaires, staff).")),
          B('b2',2,'Ma place',G("J'ai le sentiment d'avoir ma place dans le groupe.","J'ai le sentiment d'avoir ma place dans mon cadre d'entraînement.")),
          B('b3',3,'Confiance des pairs',G("Je me sens en confiance avec mes coéquipiers.","Je me sens en confiance avec les personnes qui m'entourent dans mon sport.")),
          B('b4',4,'Écouté et respecté',"Je me sens écouté et respecté par {{coach}}."),
          B('b5',5,'Bien au club',G("Je me sens bien au club (cadre, organisation, ambiance autour).","Je me sens bien dans mon club ou ma structure (cadre, organisation, ambiance autour).")),
          B('b6',6,'Plaisir',"J'ai du plaisir à venir m'entraîner en ce moment."),
          B('b7',7,'Énergie et motivation',"Mon énergie et ma motivation en ce moment."),
          T('b8','B8','Ce qui pèse le plus',"Ce qui pèse le plus en ce moment.")]},
        {id:'pt',noNum:true,noCR:true,title:"Point d'engagement",intro:"À partir du 2e entretien : on reprend ensemble les engagements pris la dernière fois. Écris chaque engagement, puis donnez-lui ensemble une note de 0 (pas tenu) à 10 (tenu) et dis ce qu'on en fait : garder, ajuster ou remplacer. Ce n'est pas un bilan : pas de total, pas de verdict. Laisse vide au premier entretien.",items:[
          P('p1',1),P('p2',2),P('p3',3),P('p4',4),P('p5',5)]},
        {id:'int',noNum:true,noCR:true,title:"Mon vécu intérieur",intro:"Ce qui se passe en moi. Tu peux laisser une case vide.",items:[
          T('i1','I1','Ce qui compte pour moi',"Ce qui compte le plus pour moi dans le sport et dans la vie, et ce qui me fait tenir quand c'est difficile."),
          T('i2','I2','Mon parcours',"Les expériences qui m'ont marqué dans mon parcours sportif.","Ce que tu veux bien raconter. Tu choisis ce que tu partages."),
          T('i3','I3','Mon besoin du moment',"Ce dont j'ai besoin en ce moment pour bien m'exprimer dans mon sport (confiance, liberté, reconnaissance, autre chose). J'estime ce besoin de 0 à 100 %.","Écris le besoin avec tes mots, puis un pourcentage."),
          T('i4','I4','Erreurs et critique',"Comment je réagis à mes erreurs et à la critique, et ce que j'essaie de faire autrement.")]},
        {id:'grp',noNum:true,noCR:true,title:G("Mon vécu dans le groupe","Mon vécu dans mon entourage sportif"),intro:"Ce qui se passe autour de moi.",items:[
          T('g1','G1',G('Mon intégration','Mon entourage'),G("Comment je me sens intégré, avec qui je suis à l'aise.","Avec qui je me sens à l'aise (partenaires, staff, club) et ce qui m'aide ou me manque.")),
          T('g2','G2','Mon rôle',"Mon rôle aujourd'hui et ce que je pense qu'on attend de moi."),
          T('g3','G3','La confiance que je ressens',G("Ce que je ressens de la confiance de mes coéquipiers et de {{coach}}.","Ce que je ressens de la confiance de {{coach}} et des personnes qui m'entourent.")),
          T('g4','G4',"L'ambiance",G("L'ambiance et la façon dont on se parle, dans les bons et les mauvais moments.","L'ambiance et la façon dont on se parle autour de moi, dans les bons et les mauvais moments."))]},
        {id:'suite',noNum:true,noCR:true,title:"Ma suite",items:[
          T('s1','S1','Mes ambitions',"Mes ambitions et ma façon de voir la performance."),
          T('s2','S2','Mes objectifs de progression',"Mes objectifs de progression (une liste, avec mes mots).","Des objectifs qui dépendent de toi : ce que tu fais, pas seulement le résultat."),
          T('s3','S3','En conclusion',"En conclusion : comment je me vois aujourd'hui et ce que je veux en faire.")]},
        {id:'eng',noNum:true,noCR:true,title:"Mes engagements",intro:"Trois à cinq engagements choisis ensemble, sur ce qui aide la performance sans être un chiffre. Chacun avec ce qu'on verra concrètement quand il est tenu.",items:[
          E('e1',1,G("Un engagement, et ce qu'on verra quand il est tenu. Exemples : être à l'heure, ranger le matériel, aider un nouveau, prendre la parole dans le groupe, arriver prêt à l'échauffement.","Un engagement, et ce qu'on verra quand il est tenu. Exemples : être à l'heure, ranger son matériel, préparer sa séance, tenir sa routine, parler à son entraîneur quand ça ne va pas.")),
          E('e2',2,"Un deuxième engagement, et ce qu'on verra."),
          E('e3',3,"Un troisième engagement, et ce qu'on verra."),
          E('e4',4,"Un quatrième engagement (facultatif), et ce qu'on verra."),
          E('e5',5,"Un cinquième engagement (facultatif), et ce qu'on verra.")]}
      ]
    });
  })();
