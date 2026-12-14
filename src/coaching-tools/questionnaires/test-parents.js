  /* =====================================================================
     TESTS : PARENTS DE SPORTIFS (deux versions miroir, questionnaires propres à l'appli, demandés par Darius ; pas des outils validés).
     « parent » : rempli par le parent (47 affirmations, fréquence 1 à 5, 9 dimensions + 5 questions écrites).
     « parentmiroir » : rempli par l'athlète (« Mes parents et mon sport », mêmes 9 dimensions, 41 affirmations + 4 questions écrites).
     Dimensions : soutien émotionnel, soutien à l'autonomie, soutien pratique et intérêt (positives) ; pression sur le résultat, comportement
     directif, émotions au bord du terrain (négatives) ; relation avec l'encadrement et relation avec le groupe (parents et coéquipiers, mixtes).
     Les affirmations négatives sont inversées (inverted) : 10 = comportement sain ; `rawLabel` = fréquence brute. Aucun mot étiqueté (« saboteur »)
     dans l'appli : quatre profils de fonctionnement neutres (soutien >= 3,5 et pression >= 2,5 sur 5 : seuils de l'appli, à tester), lectures
     d'alerte sur l'encadrement, le groupe et le bord du terrain, écart parent / athlète dans le test miroir (dernière passation « parent » du
     dossier). Praticien seulement : jamais de compte rendu pour le parent ; version athlète jamais montrée aux parents, et à passer au cabinet (`noSend` : pas d'envoi par lien, pour éviter l'influence des parents). Alertes athlète
     (peur de la réaction, humiliation) : praticien seulement, items `noAI`, rappel du 119 si danger.
     ===================================================================== */
  (function(){
    /* Formulations par sport (1.49, validées par Darius) : collectifs = textes d'origine ; raquette, précision, combat, endurance = lieu et mot de la compétition adaptés ;
       sélection à la place du temps de jeu ; pas de coéquipiers hors collectif ; pas d'arbitrage en endurance (item masqué) ; autre sport = textes d'origine.
       V(texte, nc) renvoie un texte ou un objet { base, tennis, golf… } lu par TM.resolve ; nc = texte de remplacement hors collectif (ou objet par famille / sport / all). */
    var SK=['tennis','golf','tir','combat','running','velo','natation'];
    var SF={tennis:'raquette',golf:'precision',tir:'precision',combat:'combat',running:'endurance',velo:'endurance',natation:'endurance'};
    var SN={tennis:['m','match','matchs'],golf:['f','compétition','compétitions'],tir:['f','compétition','compétitions'],combat:['m','combat','combats'],running:['f','course','courses'],velo:['f','course','courses'],natation:['f','compétition','compétitions']};
    var SP={tennis:'autour du court',golf:'sur le parcours',tir:'autour du pas de tir',combat:"au bord de l'aire de combat",running:'autour de la course',velo:'autour de la course',natation:'au bord du bassin'};
    function capF(x){return x.charAt(0).toUpperCase()+x.slice(1)}
    function subS(t,k){var n=SN[k],m=n[0]==='m';
      return t.replace(/Au bord du terrain/g,capF(SP[k])).replace(/au bord du terrain/g,SP[k])
        .replace(/une rencontre/g,(m?'un ':'une ')+n[1]).replace(/la rencontre/g,(m?'le ':'la ')+n[1])
        .replace(/les rencontres/g,'les '+n[2]).replace(/des rencontres/g,'des '+n[2]);}
    function V(t,nc){
      var o={base:t};
      SK.forEach(function(k){var x=t;
        if(nc!==undefined){var c=(typeof nc==='object')?(nc[k]!==undefined?nc[k]:(nc[SF[k]]!==undefined?nc[SF[k]]:nc.all)):nc;if(c!==undefined)x=c}
        x=subS(x,k);if(x!==t)o[k]=x});
      return Object.keys(o).length>1?o:t;
    }
    function dT(d){return adj(d.title,sport())}
    function dS(d){return adj(d.short,sport())}
    var RP={raquette:1,precision:1};
    /* Ajustements propres à un item : id -> [texte hors collectif, libellé hors collectif]. */
    var DIMS=[
      {id:'emo',title:'Soutien émotionnel',short:'Émotionnel'},
      {id:'aut',title:"Soutien à l'autonomie",short:'Autonomie'},
      {id:'pra',title:'Soutien pratique et intérêt',short:'Pratique'},
      {id:'inf',title:'Soutien informationnel',short:'Informationnel'},
      {id:'pre',title:'Pression sur le résultat',short:'Pression'},
      {id:'dir',title:'Comportement directif',short:'Directif'},
      {id:'ter',title:V('Émotions au bord du terrain'),short:V('Bord du terrain',{tennis:'Autour du court',golf:'Parcours',tir:'Pas de tir',combat:'Aire de combat',running:'Course',velo:'Course',natation:'Bassin'})},
      {id:'enc',title:"Relation avec l'encadrement",short:'Encadrement'},
      {id:'grp',title:V('Relation avec le groupe',{raquette:'Relation avec les autres parents et joueurs',precision:'Relation avec les autres parents et joueurs'}),short:V('Groupe',{raquette:'Autres parents',precision:'Autres parents'})}];
    var POS=['emo','aut','pra','inf'],NEGP=['pre','dir','ter'];
    /* [id, dimension, négatif(1), libellé court, texte] */
    var P=[
      ['a1','emo',0,'Fierté',"Je dis à mon enfant que je suis fier(ère) de lui, quel que soit le résultat."],
      ['a2','emo',0,'Consoler d\'abord',"Après une rencontre difficile, je le réconforte avant de parler du jeu."],
      ['a3','emo',0,'Encourager',"Je l'encourage même quand il fait des erreurs."],
      ['a4','emo',0,'Valoriser l\'effort',"Je remarque et je valorise ses efforts, pas seulement ses résultats."],
      ['a5','emo',0,'Affection inconditionnelle',"Mon enfant sait que mon affection ne dépend pas de ses performances."],
      ['b1','aut',0,'Décider de continuer',"Je laisse mon enfant décider s'il veut continuer son sport."],
      ['b2','aut',0,'Demander son avis',"Je lui demande son avis avant de décider quelque chose qui concerne son sport."],
      ['b3','aut',0,'Écouter son ressenti',"Je le laisse dire ce qu'il ressent, sans lui dire ce qu'il devrait ressentir."],
      ['b4','aut',0,'Ses relations',"Je le laisse gérer lui-même ses relations avec son entraîneur et ses coéquipiers."],
      ['b5','aut',0,'Droit à l\'erreur',"Je le laisse faire ses propres erreurs et apprendre."],
      ['c1','pra',0,'Organisation',"Je m'organise pour qu'il puisse aller à ses entraînements et à ses compétitions."],
      ['c2','pra',0,'Questions ouvertes',"Je m'intéresse à son sport avec des questions ouvertes (« comment ça s'est passé ? »)."],
      ['c3','pra',0,'Repos et équilibre',"Je veille à son repos, à son alimentation et à son équilibre avec l'école ou le travail."],
      ['c4','pra',0,'Connaître le club',"Je m'informe sur le fonctionnement du club et sur ce qu'on attend de mon enfant."],
      ['c5','pra',0,'Présence',"Je suis présent(e) aux moments importants."],
      ['i1','inf',0,'Conseils proposés',"Je lui donne des conseils sur son sport comme des idées qu'il peut prendre ou laisser."],
      ['i2','inf',0,'Expliquer',"Je lui explique ce qu'il ne comprend pas dans son sport, dans les consignes ou dans les règles."],
      ['i3','inf',0,'Relativiser',"Je l'aide à prendre du recul après une défaite ou une consigne difficile."],
      ['i4','inf',0,'Laisser le technique aux coachs',"Je laisse le technique et le tactique à l'entraîneur et je me concentre sur l'écoute et le soutien."],
      ['i5','inf',0,'Comprendre l\'entraîneur',"Je l'aide à comprendre et à accueillir les retours de son entraîneur."],
      ['d1','pre',1,'Parler résultats',"Je lui parle surtout de classement, de victoires ou de temps de jeu."],
      ['d2','pre',1,'Comparer',"Je le compare à d'autres athlètes ou à ses coéquipiers."],
      ['d3','pre',1,'Déception',"Je suis déçu(e), ou je le lui fais sentir, quand il perd ou joue mal."],
      ['d4','pre',1,'Rappeler le coût',"Je lui rappelle tout ce que son sport coûte (temps, argent, sacrifices)."],
      ['d5','pre',1,'Penser à son avenir',"Je pense à son avenir sportif (sélection, haut niveau, bourse) plus que lui."],
      ['e1','dir',1,'Conseils pendant',"Je lui donne des conseils techniques ou tactiques pendant l'entraînement ou la rencontre."],
      ['e2','dir',1,'Revenir sur le jeu',"Je reviens sur son jeu dans la voiture ou à la maison, juste après la rencontre."],
      ['e3','dir',1,'Ce qu\'il aurait dû faire',"Je lui dis ce qu'il aurait dû faire."],
      ['e4','dir',1,'Décider à sa place',"Je décide à sa place de ses choix sportifs (club, niveau, poste, matériel)."],
      ['e5','dir',1,'Surveiller',"Je surveille de près ses résultats, ses statistiques ou ses entraînements."],
      ['f1','ter',1,'S\'énerver',"Au bord du terrain, je m'énerve, je crie ou je m'agite."],
      ['f2','ter',1,'Stress intense',"Je stresse tellement pendant la rencontre que j'ai du mal à regarder."],
      ['f3','ter',1,'Réactions visibles',"Mes réactions pendant la rencontre se voient ou s'entendent de loin."],
      ['f4','ter',1,'Gêne de l\'enfant',"Mon enfant m'a déjà dit, ou fait comprendre, que mes réactions au bord du terrain le gênaient."],
      ['f5','ter',1,'Anxiété qui déborde',"Mon anxiété avant ou pendant ses compétitions déborde sur lui."],
      ['g1','enc',0,'Confiance',"Je fais confiance à l'entraîneur ou à l'enseignant pour les choix sportifs."],
      ['g2','enc',0,'Moment calme',"Quand j'ai une question ou un désaccord, je demande un moment calme à l'entraîneur."],
      ['g3','enc',1,'Critiquer les choix',"Je critique les choix de l'entraîneur (compositions, temps de jeu, consignes) devant mon enfant ou d'autres personnes."],
      ['g4','enc',1,'Interpeller à chaud',"J'ai déjà interpellé l'entraîneur ou le club à chaud, avant, pendant ou juste après une rencontre."],
      ['g5','enc',1,'Pression pour une place',"J'ai déjà fait pression sur l'encadrement pour obtenir plus de temps de jeu, un poste ou une place."],
      ['g6','enc',1,'Contester l\'arbitrage',"Je conteste les décisions de l'arbitre ou des officiels pendant la rencontre."],
      ['h1','grp',0,'Bonne entente',"Je m'entends bien avec les autres parents et je soutiens aussi les autres enfants du groupe."],
      ['h2','grp',1,'Commenter les autres',"Je commente à voix haute les performances des autres enfants du groupe."],
      ['h3','grp',1,'Concurrence entre parents',"Je me compare, ou je me mets en concurrence, avec d'autres parents."],
      ['h4','grp',1,'Tensions avec des parents',"J'ai déjà eu des mots ou des tensions avec d'autres parents à cause du sport."],
      ['h5','grp',1,'Critiquer des coéquipiers',"Je critique des coéquipiers de mon enfant devant lui ou devant d'autres personnes."],
      ['h6','grp',1,'Gêne pour les autres',"Quelqu'un m'a déjà fait comprendre que mon comportement dérangeait."]
    ];
    var A=[
      ['a1','emo',0,'Fierté',"Mes parents me disent qu'ils sont fiers de moi, même quand je perds."],
      ['a2','emo',0,'Consoler d\'abord',"Après une rencontre difficile, ils me réconfortent avant de parler du jeu."],
      ['a3','emo',0,'Encourager',"Ils m'encouragent même quand je fais des erreurs."],
      ['a4','emo',0,'Affection inconditionnelle',"Je sais qu'ils m'aiment autant quand je gagne que quand je perds."],
      ['b1','aut',0,'Décider de continuer',"Mes parents me laissent décider si je veux continuer mon sport."],
      ['b2','aut',0,'Demander mon avis',"Ils me demandent mon avis avant de décider quelque chose pour mon sport."],
      ['b3','aut',0,'Dire ce que je ressens',"Je peux dire ce que je ressens à mes parents sans être jugé(e)."],
      ['b4','aut',0,'Mes relations',"Ils me laissent gérer moi-même mes relations avec l'entraîneur et mes coéquipiers."],
      ['c1','pra',0,'Organisation',"Mes parents s'organisent pour que je puisse m'entraîner et jouer."],
      ['c2','pra',0,'Intérêt',"Ils s'intéressent à mon sport et me demandent ce que je vis."],
      ['c3','pra',0,'Repos et équilibre',"Ils font attention à mon repos et à mon équilibre avec l'école ou le travail."],
      ['c4','pra',0,'Présence',"Ils sont présents aux moments importants."],
      ['i1','inf',0,'Conseils proposés',"Ils me donnent des conseils sur mon sport comme des idées que je peux prendre ou laisser."],
      ['i2','inf',0,'Expliquer',"Ils m'expliquent ce que je ne comprends pas dans mon sport, dans les consignes ou dans les règles."],
      ['i3','inf',0,'Relativiser',"Ils m'aident à prendre du recul après une défaite ou une consigne difficile."],
      ['i4','inf',0,'Laisser le technique aux coachs',"Ils laissent le technique et le tactique à mon entraîneur et se concentrent sur l'écoute et le soutien."],
      ['i5','inf',0,'Comprendre l\'entraîneur',"Ils m'aident à comprendre les retours de mon entraîneur."],
      ['d1','pre',1,'Parler résultats',"Mes parents me parlent surtout de classement, de victoires ou de temps de jeu."],
      ['d2','pre',1,'Comparer',"Ils me comparent à d'autres."],
      ['d3','pre',1,'Déception',"Je sens qu'ils sont déçus quand je perds ou que je joue mal."],
      ['d4','pre',1,'Rappeler le coût',"Ils me rappellent ce que mon sport leur coûte (temps, argent, sacrifices)."],
      ['d5','pre',1,'Réussir pour eux',"J'ai l'impression de devoir réussir pour eux."],
      ['e1','dir',1,'Conseils pendant',"Mes parents me donnent des conseils techniques ou tactiques pendant l'entraînement ou la rencontre."],
      ['e2','dir',1,'Revenir sur le jeu',"Ils reviennent sur mon jeu dans la voiture ou à la maison, juste après la rencontre."],
      ['e3','dir',1,'Ce que j\'aurais dû faire',"Ils me disent ce que j'aurais dû faire."],
      ['e4','dir',1,'Décider à ma place',"Ils décident à ma place de mes choix sportifs."],
      ['f1','ter',1,'Crier',"Au bord du terrain, mes parents crient ou s'énervent."],
      ['f2','ter',1,'Mal à l\'aise',"Leurs réactions pendant la rencontre me déconcentrent ou me mettent mal à l'aise."],
      ['f3','ter',1,'Penser à eux',"Je pense à leurs réactions pendant que je joue."],
      ['f4','ter',1,'Stress qui déborde',"Leur stress avant ou pendant les compétitions déborde sur moi."],
      ['s1','ter',1,'Peur de leur réaction',"J'ai peur de la réaction de mes parents quand je perds ou que je joue mal.",1],
      ['s2','ter',1,'Humiliation',"Après une rencontre, mes parents m'humilient, m'insultent ou me crient dessus.",1],
      ['g1','enc',0,'Confiance',"Mes parents font confiance à mon entraîneur."],
      ['g2','enc',1,'Critiquer l\'entraîneur',"Ils critiquent mon entraîneur devant moi."],
      ['g3','enc',1,'Intervenir pour moi',"Ils sont déjà allés parler à mon entraîneur à chaud, ou lui ont mis la pression pour moi."],
      ['g4','enc',1,'Contester l\'arbitrage',"Ils contestent l'arbitre ou les officiels pendant les rencontres."],
      ['h1','grp',0,'Bonne entente',"Mes parents s'entendent bien avec les autres parents."],
      ['h2','grp',1,'Critiquer des coéquipiers',"Ils critiquent des coéquipiers devant moi ou devant d'autres personnes."],
      ['h3','grp',1,'Remarques des autres',"J'ai déjà eu des remarques d'autres personnes (coéquipiers, parents, entraîneur) sur le comportement de mes parents."],
      ['h4','grp',1,'Honte',"Il m'est déjà arrivé d'avoir honte du comportement de mes parents pendant une rencontre."],
      ['h5','grp',1,'Tensions',"Leur comportement a déjà créé des tensions avec d'autres parents ou d'autres coéquipiers."]
    ];
    /* Dernière passation « Parent de sportif » : dossiers parents liés à l'athlète courant (champ « Athlète concerné » = son nom), sinon passations du dossier lui-même (anciens envois). */
  function plz(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
  /* Dernière passation du test tid dans ce dossier ou dans le dossier lié (parent <-> athlète, même nom d'athlète). */
  function parentPersonId(id){return DB.resolveId?DB.resolveId(id):id}
  function linkedSession(tid){
    var isPar=store.__role==='parent',me=plz(v('f-nom')),kid=plz(v('f-enfant')),out=tmSorted(tid).slice();
    try{var all=DB.peek?DB.peek():DB.all();Object.keys(all.players||{}).forEach(function(id){
      var q=all.players[id],d=q&&!q.deleted&&q.data;if(!d)return;
      var link=isPar?(d.__role!=='parent'&&d['f-sport']!=='coach'&&d['f-sport']!=='cabinet'&&(store.__athleteId?parentPersonId(store.__athleteId)===id:(kid&&plz(d['f-nom'])===kid))):(d.__role==='parent'&&(d.__athleteId?parentPersonId(d.__athleteId)===DB.current():(me&&plz(d['f-enfant'])===me)));
      if(!link)return;
      ((d.__tests&&d.__tests[tid])||[]).forEach(function(x){if(!x.deleted)out.push(x)});
    })}catch(e){}
    return out.filter(function(x){return Object.keys(x.answers||{}).length}).sort(function(a,b){return tmKey(a)<tmKey(b)?-1:1}).pop()||null;
  }
  function rawOf(ses,rows,dims){
    if(!ses)return null;var n=0,t=0;
    rows.forEach(function(r){var a=ses.answers&&ses.answers[r[0]];if(dims.indexOf(r[1])>-1&&a&&a.score!=null){n++;t+=Number(a.score)}});
    return n?t/n:null;
  }
  function parentLinked(){
    function pl(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
    var me=pl(v('f-nom')),out=tmSorted('parent').slice();
    try{var all=DB.peek?DB.peek():DB.all();Object.keys(all.players||{}).forEach(function(id){
      var q=all.players[id];if(!q||q.deleted||!q.data||q.data.__role!=='parent'||(q.data.__athleteId?parentPersonId(q.data.__athleteId)!==DB.current():(!me||pl(q.data['f-enfant'])!==me)))return;
      ((q.data.__tests&&q.data.__tests.parent)||[]).forEach(function(x){if(!x.deleted)out.push(x)});
    })}catch(e){}
    return out.filter(function(x){return Object.keys(x.answers||{}).length}).sort(function(a,b){return tmKey(a)<tmKey(b)?-1:1}).pop()||null;
  }
    var NCP={
      b4:[{raquette:"Je le laisse gérer lui-même ses relations avec son entraîneur et les autres joueurs.",precision:"Je le laisse gérer lui-même ses relations avec son entraîneur et les autres joueurs.",combat:"Je le laisse gérer lui-même ses relations avec son entraîneur et ses partenaires d'entraînement.",endurance:"Je le laisse gérer lui-même ses relations avec son entraîneur et son groupe d'entraînement."}],
      g6:[undefined,undefined,['endurance']],
      d1:[{raquette:"Je lui parle surtout de classement, de victoires ou de sélection.",precision:"Je lui parle surtout de classement, de scores ou de sélection.",combat:"Je lui parle surtout de victoires, de classement ou de sélection.",endurance:"Je lui parle surtout de classement, de chronos ou de sélection."}],
      d2:[{raquette:"Je le compare à d'autres athlètes ou aux autres joueurs du club.",precision:"Je le compare à d'autres athlètes ou aux autres joueurs du club.",combat:"Je le compare à d'autres athlètes ou à ses partenaires d'entraînement.",endurance:"Je le compare à d'autres athlètes ou aux autres de son groupe."}],
      g3:["Je critique les choix de l'entraîneur (sélection, consignes) devant mon enfant ou d'autres personnes."],
      g5:["J'ai déjà fait pression sur l'encadrement pour obtenir une sélection ou une place."],
      h1:[{raquette:"Je m'entends bien avec les autres parents et je soutiens aussi les autres joueurs du club.",precision:"Je m'entends bien avec les autres parents et je soutiens aussi les autres joueurs du club."}],
      h2:[{raquette:"Je commente à voix haute les performances des autres joueurs.",precision:"Je commente à voix haute les performances des autres joueurs."}],
      h5:[{raquette:"Je critique d'autres joueurs du club devant mon enfant ou devant d'autres personnes.",precision:"Je critique d'autres joueurs du club devant mon enfant ou devant d'autres personnes.",combat:"Je critique des partenaires d'entraînement de mon enfant devant lui ou devant d'autres personnes.",endurance:"Je critique d'autres athlètes du groupe de mon enfant devant lui ou devant d'autres personnes."},{raquette:'Critiquer d\'autres joueurs',precision:'Critiquer d\'autres joueurs',combat:'Critiquer des partenaires',endurance:'Critiquer d\'autres athlètes'}]
    };
    var NCA={
      b4:[{raquette:"Ils me laissent gérer moi-même mes relations avec l'entraîneur et les autres joueurs.",precision:"Ils me laissent gérer moi-même mes relations avec l'entraîneur et les autres joueurs.",combat:"Ils me laissent gérer moi-même mes relations avec l'entraîneur et mes partenaires d'entraînement.",endurance:"Ils me laissent gérer moi-même mes relations avec l'entraîneur et mon groupe d'entraînement."}],
      g4:[undefined,undefined,['endurance']],
      d1:[{raquette:"Mes parents me parlent surtout de classement, de victoires ou de sélection.",precision:"Mes parents me parlent surtout de classement, de scores ou de sélection.",combat:"Mes parents me parlent surtout de victoires, de classement ou de sélection.",endurance:"Mes parents me parlent surtout de classement, de chronos ou de sélection."}],
      h2:[{raquette:"Ils critiquent d'autres joueurs du club devant moi ou devant d'autres personnes.",precision:"Ils critiquent d'autres joueurs du club devant moi ou devant d'autres personnes.",combat:"Ils critiquent des partenaires d'entraînement devant moi ou devant d'autres personnes.",endurance:"Ils critiquent d'autres athlètes du groupe devant moi ou devant d'autres personnes."},{raquette:'Critiquer d\'autres joueurs',precision:'Critiquer d\'autres joueurs',combat:'Critiquer des partenaires',endurance:'Critiquer d\'autres athlètes'}],
      h3:[{raquette:"J'ai déjà eu des remarques d'autres personnes (autres joueurs, parents, entraîneur) sur le comportement de mes parents.",precision:"J'ai déjà eu des remarques d'autres personnes (autres joueurs, parents, entraîneur) sur le comportement de mes parents.",combat:"J'ai déjà eu des remarques d'autres personnes (partenaires d'entraînement, parents, entraîneur) sur le comportement de mes parents.",endurance:"J'ai déjà eu des remarques d'autres personnes (autres athlètes, parents, entraîneur) sur le comportement de mes parents."}],
      h5:[{raquette:"Leur comportement a déjà créé des tensions avec d'autres parents ou d'autres joueurs.",precision:"Leur comportement a déjà créé des tensions avec d'autres parents ou d'autres joueurs.",combat:"Leur comportement a déjà créé des tensions avec d'autres parents ou des partenaires d'entraînement.",endurance:"Leur comportement a déjà créé des tensions avec d'autres parents ou d'autres athlètes."}]
    };
    var NCV={
      c1:[{raquette:"J'ai le sentiment que les critères de sélection ne sont ni clairs ni équitables.",precision:"J'ai le sentiment que les critères de sélection ne sont ni clairs ni équitables.",combat:"J'ai le sentiment que les critères de sélection ne sont ni clairs ni équitables.",endurance:"J'ai le sentiment que les critères de sélection ne sont ni clairs ni équitables."}],
      k6:[{endurance:"L'attitude des autres concurrents me stresse."},{endurance:'Autres concurrents'}],
      v2:[{all:"Je m'inquiète des sélections et des choix de l'entraîneur."}],
      v6:[{combat:"Je m'inquiète des blessures, des coups reçus (commotions) ou de la fatigue de mon enfant."},{combat:'Blessures et coups'}]
    };
  function item(r,i,mp){
      var e=(mp&&mp[r[0]])||[],it={id:r[0],code:String(i+1),label:V(r[3],e[1]),short:V(r[3],e[1]),prompt:V(r[4],e[0]),hasText:false,scaleTitle:'Fréquence',low:'jamais',high:'très souvent',dim:r[1],rawLabel:'fréquence'};
      if(r[2]){it.inverted=true;it.effLabel=V(r[3],e[1])}
      if(e[2])it.notFor=e[2];
      if(r[5])it.noAI=true;
      return it;
    }
    function T(id,n,label,prompt,hint){var it={id:id,code:'Q'+n,label:label,short:label,prompt:V(prompt),unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…',textPlaceholderVous:'Votre réponse…'};if(hint)it.hint=hint;return it}
    function mean(its,ids,negOnly,posOnly){
      var v=its.filter(function(i){return i.raw!=null&&ids.indexOf(i.dim)>-1&&(!negOnly||i.inverted)&&(!posOnly||!i.inverted)}).map(function(i){return i.raw});
      return v.length?v.reduce(function(a,b){return a+b},0)/v.length:null;
    }
    function f1(x){return String(Math.round(x*10)/10).replace('.',',')}
    function profile(its,sujet){
      var s=mean(its,POS),p=mean(its,NEGP),out=[];
      if(s==null||p==null)return out;
      var hs=s>=3.5,hp=p>=2.5;
      var nom=hs&&!hp?"constructif : soutien marqué, peu de pression":hs&&hp?"engagé et exigeant : soutien marqué, mais pression et comportements directifs présents":!hs&&hp?"orienté résultat : peu de soutien exprimé, pression et comportements directifs présents":"discret ou peu disponible : peu de soutien exprimé, peu de pression";
      out.push({tone:hp?'warn':'info',text:"Profil de fonctionnement "+sujet+" : "+nom+" (soutien "+f1(s)+"/5, pression "+f1(p)+"/5). Hypothèse de travail à confirmer en entretien : un profil décrit des comportements, pas une personne ni son intention."});
      return out;
    }
    function dimReadings(its,sujet){
      var ath=sujet==='athlète',out=[],e=mean(its,['enc'],true),g=mean(its,['grp'],true),t=mean(its,['ter'],true);
      if(e!=null&&e>=2.5)out.push({tone:'warn',text:ath?"L'athlète perçoit une tension de ses parents avec l'encadrement ("+f1(e)+"/5 : critiques, interventions à chaud, contestation de l'arbitrage). À explorer avec lui, sans lui faire porter ce conflit.":"Tension probable avec l'encadrement ("+f1(e)+"/5 : critiques, interpellations à chaud, pression pour une place ou contestation de l'arbitrage). À aborder dans l'entretien et, selon ton rôle, avec l'entraîneur."});
      if(g!=null&&g>=2.5)out.push({tone:'warn',text:ath?"L'athlète perçoit des comportements de ses parents qui gênent le groupe ("+f1(g)+"/5 : critiques de coéquipiers, tensions, honte, remarques reçues). À explorer avec tact.":"Comportements pouvant mettre mal à l'aise d'autres parents ou des coéquipiers ("+f1(g)+"/5 : comparaisons, commentaires, tensions). À traiter avec tact et sans étiquette."});
      if(t!=null&&t>=2.5)out.push({tone:'warn',text:ath?"L'athlète ressent des émotions marquées de ses parents au bord du terrain ("+f1(t)+"/5) : cela peut le déconcentrer ou le mettre mal à l'aise.":"Émotions marquées au bord du terrain ("+f1(t)+"/5) : une anxiété du parent qui déborde peut être ressentie par l'athlète."});
      return out;
    }
    var PARTXT=[
      T('t1',1,'Ce qui inquiète',"Qu'est-ce qui vous inquiète le plus dans le sport de votre enfant ?"),
      T('t2',2,'Ce que vous espérez',"Qu'espérez-vous pour votre enfant grâce à ce sport ?"),
      T('t3',3,'Situation à reprendre',"Décrivez une situation récente, au bord du terrain ou après une rencontre, que vous auriez souhaité gérer autrement."),
      T('t4',4,'Vos attentes',"Qu'attendez-vous de l'entraîneur ? Du préparateur mental ?"),
      T('t5',5,'Votre histoire sportive',"Avez-vous pratiqué un sport de compétition ? Qu'en gardez-vous aujourd'hui ?")];
    var ATXT=[
      T('t1',1,'Ce qui m\'aide',"Qu'est-ce que mes parents font qui m'aide le plus dans mon sport ?"),
      T('t2',2,'Ce que je voudrais changer',"Qu'est-ce que j'aimerais qu'ils changent ou qu'ils arrêtent de faire ?"),
      T('t3',3,'Moment difficile',"Y a-t-il eu une situation où je me suis senti(e) mal à l'aise à cause du comportement de mes parents ? Laquelle ?"),
      T('t4',4,'Ce que je voudrais leur dire',"Qu'est-ce que j'aimerais leur dire sur mon sport, si je pouvais le faire sans me sentir jugé(e) ?")];
    function secs(rows,txt,intro1,intro2,mp){
      var its=rows.map(function(r,i){return item(r,i,mp)}),by={};its.forEach(function(it){(by[it.dim]=by[it.dim]||[]).push(it)});
      var s=DIMS.map(function(d){return {id:d.id,title:d.title,intro:(d.id==='emo'?intro1:''),items:by[d.id]||[]}}).filter(function(x){return x.items.length});
      s.push({id:'txt',noNum:true,noCR:true,title:'Pour finir, avec tes mots',intro:intro2,items:txt});
      return s;
    }
    var COMMON_RULES="Règles impératives : français, concis, sans émoji ; aucun diagnostic ni jugement de valeur sur les personnes ; n'emploie jamais d'étiquette dévalorisante (pas de « saboteur », « toxique », etc.) : décris des comportements et leurs effets possibles ; tout est une hypothèse à confirmer en entretien, le praticien décide ; appuie-toi uniquement sur les données, cite-les, n'invente rien ; désigne l'enfant par « l'athlète » et le parent par « le parent » ; les affirmations notées sont des fréquences de 1 (jamais) à 5 (très souvent), les comportements négatifs étant déjà inversés dans « noteAnalyse » (10 = sain) mais « noteBrute » donne la fréquence réelle ; les attitudes valorisées sont le soutien émotionnel, l'autonomie et l'intérêt pratique ; sont à surveiller la pression sur le résultat, les comportements directifs, les émotions débordantes au bord du terrain, les tensions avec l'encadrement et avec le groupe.";
    var SYS_PARENT=[
      "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit le questionnaire rempli par un parent d'athlète, pour préparer son accompagnement et ajuster son discours.",
      COMMON_RULES,
      "Garde en tête la désirabilité sociale : un parent minimise souvent ses comportements négatifs ; des réponses très favorables partout sont à croiser avec le regard de l'athlète et de l'entraîneur.",
      "Structure avec des titres « ## » :",
      "## Profil de fonctionnement (neutre : constructif, engagé et exigeant, orienté résultat, discret ou peu disponible ; justifie par les données)",
      "## Points d'appui (ce que le parent apporte déjà et qui peut servir de levier)",
      "## Points de vigilance (pression, comportements directifs, bord du terrain, relation avec l'encadrement, relation avec le groupe ; les plus marqués d'abord, avec les réponses citées)",
      "## Ce que cela peut produire chez l'athlète (effets possibles, en hypothèses)",
      "## Comment s'adresser à ce parent (ton, vocabulaire, messages clés à passer ; ce qu'il vaut mieux éviter de dire ; comment poser les limites sans le braquer)",
      "## Ce qu'on peut lui proposer concrètement (rôle précis au bord du terrain, façon de parler du match après la rencontre, délai avant de commenter, ressource pour apaiser son anxiété)",
      "## Questions à poser au parent en entretien (6 maximum)",
      "## Points à croiser (avec l'athlète, l'entraîneur, le groupe)"
    ].join('\n');
    var SYS_MIROIR=[
      "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit le questionnaire rempli par un athlète sur le comportement de ses parents, pour comprendre ce qu'il ressent et ajuster son accompagnement.",
      COMMON_RULES,
      "Ce questionnaire est la perception de l'athlète, qui compte autant que l'intention des parents. Il est confidentiel : ne propose jamais de le montrer ou de le résumer aux parents ; si tu proposes un discours à tenir avec les parents, il ne doit pas permettre de deviner ce que l'athlète a répondu. Si le test contient une lecture croisée avec la version remplie par le parent, utilise-la pour décrire les écarts de perception.",
      "Si une réponse évoque une peur, une humiliation, des violences, une détresse ou une douleur, signale-le en tout premier, avec orientation vers le praticien et, en cas de danger pour l'enfant, vers les dispositifs de protection de l'enfance (119).",
      "Structure avec des titres « ## » :",
      "## Signaux à vérifier en premier (sinon écrire « Aucun signal repéré dans les réponses »)",
      "## Ce que l'athlète ressent (soutien ressenti et pression ressentie, avec citations)",
      "## Écarts avec le regard du parent (si disponible ; sinon l'omettre)",
      "## Effets possibles sur son jeu, sa motivation et son plaisir (hypothèses)",
      "## Ce dont l'athlète a besoin (en ses mots quand c'est possible)",
      "## Comment accompagner l'athlète (pistes de séance concrètes, par exemple apprendre à dire ce qu'il ressent, gérer la présence de ses parents au bord du terrain)",
      "## Comment ajuster le discours avec les parents sans trahir l'athlète",
      "## Questions à poser à l'athlète (6 maximum)"
    ].join('\n');
    TM.register({
      id:'parent',
      respondent:'parent',
      vous:true,
      title:"Parent de sportif",
      subtitle:"Mon rôle de parent dans le sport de mon enfant",
      description:V("Questionnaire pour le parent d'un athlète : soutien, autonomie laissée à l'enfant, pression, comportement au bord du terrain, relation avec l'entraîneur et avec le groupe. L'analyse IA propose un profil de fonctionnement et des pistes pour ajuster le discours."),
      duration:'15 à 20 min',
      not:['cabinet','coach'],
      noGlobal:true,
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      instructions:"Presque tous les parents se retrouvent dans plusieurs de ces situations : c'est humain, et il n'y a pas de bonne ou de mauvaise réponse. Répondre franchement permet de mieux accompagner votre enfant. Pour chaque affirmation, indiquez à quelle fréquence elle correspond à ce que vous faites : de 1 (jamais) à 5 (très souvent). Vos réponses sont confidentielles et ne sont pas transmises à votre enfant.",
      scoreNote:"10 = comportement qui aide l'athlète ; les comportements de pression sont déjà inversés (la fréquence brute est indiquée). Questionnaire propre à l'appli, pas un outil validé : un profil décrit des comportements, pas une personne.",
      aiSystem:SYS_PARENT,
      aiContext:"Questionnaire rempli par un parent d'athlète : 46 à 47 affirmations de fréquence (1 jamais à 5 très souvent) sur 9 dimensions (soutien émotionnel, autonomie, soutien pratique, soutien informationnel, pression sur le résultat, comportement directif, émotions au bord du terrain, relation avec l'encadrement, relation avec le groupe) et 5 questions écrites. Questionnaire propre à l'appli, lecture en hypothèses.",
      dimensions:DIMS,
      readings:function(its){return profile(its,'du parent').concat(dimReadings(its,'parent'))
        .concat((function(){var s=mean(its,POS),p=mean(its,NEGP);return(s!=null&&p!=null&&s>=4.5&&p<=1.3)?[{tone:'info',text:"Réponses très favorables partout : possible désirabilité sociale (le parent se décrit comme il souhaiterait être vu). À croiser avec la version de l'athlète et l'avis de l'entraîneur."}]:[]})())},
      sections:secs(P,PARTXT,"Pour chaque affirmation, indiquez à quelle fréquence elle vous correspond, de 1 (jamais) à 5 (très souvent).","Quelques questions pour mieux vous comprendre.",NCP)
    });
    TM.register({
      id:'parentmiroir',
      title:"Mes parents et mon sport",
      subtitle:"Comment je vis la place de mes parents dans mon sport",
      description:"Questionnaire pour l'athlète : ce qu'il ressent du soutien, de la pression et du comportement de ses parents autour de son sport. Réservé au coach : jamais montré aux parents. L'analyse IA compare avec la version remplie par le parent si elle existe.",
      duration:'10 à 15 min',
      not:['cabinet','coach'],
      noGlobal:true,
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      instructions:"Ce questionnaire est pour toi. Tes réponses ne sont pas montrées à tes parents. Il n'y a pas de bonne ou de mauvaise réponse et personne n'est jugé : dis ce que tu vis vraiment. Pour chaque affirmation, indique à quelle fréquence elle est vraie : de 1 (jamais) à 5 (très souvent).",
      scoreNote:"10 = ressenti qui aide l'athlète ; les comportements de pression sont déjà inversés (la fréquence brute est indiquée). Perception de l'athlète, à croiser avec la version du parent. Réservé au coach.",
      aiSystem:SYS_MIROIR,
      aiContext:"Questionnaire rempli par l'athlète sur le comportement de ses parents : 40 à 41 affirmations de fréquence (1 jamais à 5 très souvent) sur 9 dimensions identiques à la version parent, et 4 questions écrites. Perception de l'athlète ; lecture en hypothèses ; confidentiel vis-à-vis des parents.",
      dimensions:DIMS,
      readings:function(its){
        var out=profile(its,'ressenti par l\'athlète').concat(dimReadings(its,'athlète'));
        try{
          var ps=parentLinked();
          if(ps){
            var pa=TM.analyze(TM.resolve(TM.tests.parent,ps),ps).items,gaps=[];
            DIMS.forEach(function(d){
              var m=mean(its,[d.id]),q=mean(pa,[d.id]),pos=POS.indexOf(d.id)>-1;
              if(m==null||q==null)return;
              if(pos&&q-m>=1)gaps.push("« "+dT(d)+" » : le parent s'attribue "+f1(q)+"/5, l'athlète en perçoit "+f1(m)+"/5");
              if(!pos&&d.id!=='enc'&&d.id!=='grp'&&m-q>=1)gaps.push("« "+dT(d)+" » : l'athlète perçoit "+f1(m)+"/5, le parent s'attribue "+f1(q)+"/5");
            });
            out.push({parentData:true,tone:gaps.length?'warn':'info',text:gaps.length?"Écarts entre le parent et l'athlète (dernière passation « Parent de sportif » du dossier, écart d'au moins 1 point sur 5) : "+gaps.join(' ; ')+". À explorer sans opposer les deux versions.":"Pas d'écart marqué (au moins 1 point sur 5) entre la version du parent et celle de l'athlète."});
          }
        }catch(e){}
        return out;
      },
      alerts:function(its){
        var o=[];
        its.forEach(function(i){
          if(i.id==='s1'&&i.raw>=4)o.push("à la phrase « "+i.prompt+" » l'athlète répond souvent ou très souvent");
          if(i.id==='s2'&&i.raw>=3)o.push("à la phrase « "+i.prompt+" » l'athlète répond au moins parfois");
        });
        return o.length?[{text:"À explorer en entretien avec l'athlète : "+o.join(' ; ')+". À ne pas restituer aux parents sans réflexion préalable sur la protection de l'enfant ; en cas de danger, 119. Cette alerte n'est ni dans l'envoi à l'IA ni dans un compte rendu."}]:[];
      },
      sections:secs(A,ATXT,"Pour chaque affirmation, indique à quelle fréquence elle est vraie pour toi, de 1 (jamais) à 5 (très souvent).","Si tu veux, dis-en un peu plus avec tes mots.",NCA)
    });

    /* ---------- Vécu du parent : ce que le parent ressent et la façon dont il y fait face ----------
       Catégories de stress d'après la littérature sur les parents en sport jeune (Harwood et Knight : compétition, organisation, développement de l'enfant ; 1.52 : famille « club et entraîneur » ajoutée)
       et trois familles d'adaptation (agir sur la situation, prendre du recul, se mettre à distance). Items de formulation propre à l'appli, À RELIRE par Darius ;
       pas un outil validé ; aucun diagnostic ni conseil médical ; remplie par le parent (envoi par lien possible) ; praticien seulement, jamais de compte rendu pour le parent. */
    var VD=[
      {id:'cmp',title:'Stress autour de la compétition',short:'Compétition'},
      {id:'org',title:"Stress d'organisation (temps, argent, famille)",short:'Organisation'},
      {id:'dev',title:"Inquiétudes pour l'enfant et son avenir",short:'Avenir de l\'enfant'},
      {id:'clb',title:"Stress avec le club et l'entraîneur",short:'Club et entraîneur'},
      {id:'mai',title:"Agir sur la situation",short:'Agir'},
      {id:'reg',title:"Prendre du recul",short:'Recul'},
      {id:'ret',title:"Se mettre à distance",short:'Distance'}];
    var VSTRESS=['cmp','org','dev','clb'],VCOPE=['mai','reg'];
    /* [id, dimension, négatif(1), libellé court, texte] */
    var VR=[
      ['k1','cmp',1,'Regarder les rencontres',"Regarder mon enfant jouer ou concourir me rend nerveux(se)."],
      ['k2','cmp',1,'Impuissance',"Je me sens impuissant(e) quand je vois mon enfant en difficulté pendant une rencontre."],
      ['k3','cmp',1,'Après une défaite',"Consoler mon enfant après une défaite ou un mauvais résultat me pèse."],
      ['k4','cmp',1,'Réactions de l\'enfant',"Les réactions de mon enfant (colère, larmes, repli) pendant ou après une rencontre me stressent."],
      ['k5','cmp',1,'Autres parents',"Le comportement d'autres parents au bord du terrain me stresse."],
      ['k6','cmp',1,'Arbitrage',"Les décisions d'arbitrage ou l'attitude des adversaires me stressent."],
      ['o1','org',1,'Temps',"Le temps que le sport de mon enfant prend à la famille me pèse."],
      ['o2','org',1,'Argent',"Le coût du sport (licence, matériel, déplacements, stages) me pèse."],
      ['o3','org',1,'Déplacements',"Les trajets et l'organisation des entraînements et des rencontres me fatiguent."],
      ['o4','org',1,'Famille',"Le sport de mon enfant a des conséquences sur les autres membres de la famille (frères et sœurs, couple) qui me préoccupent."],
      ['o5','org',1,'Communication du club',"Je manque d'informations claires du club ou de l'encadrement (horaires, sélections, décisions)."],
      ['o6','org',1,'Dépassé(e)',"Je me sens parfois dépassé(e) par l'ensemble de ce que demande le sport de mon enfant."],
      ['v1','dev',1,'Progression',"Je m'inquiète de la progression de mon enfant, y compris par rapport aux autres."],
      ['v2','dev',1,'Sélection',"Je m'inquiète des sélections, des choix de l'entraîneur ou du temps de jeu."],
      ['v3','dev',1,'Études',"Je m'inquiète de l'équilibre entre son sport et sa scolarité ou ses études."],
      ['v4','dev',1,'Avenir',"Je m'inquiète de ce que deviendra son sport dans les années qui viennent."],
      ['v5','dev',1,'Plaisir et bien-être',"Je m'inquiète de son plaisir et de son bien-être dans son sport."],
      ['v6','dev',1,'Blessures',"Je m'inquiète des blessures ou de la fatigue de mon enfant."],
      ['m1','mai',0,'En parler avec l\'enfant',"Quand quelque chose me stresse, j'en parle avec mon enfant."],
      ['m2','mai',0,'S\'informer',"Je cherche des informations ou j'en parle à l'entraîneur ou à un responsable du club."],
      ['m3','mai',0,'S\'organiser',"J'organise mieux le temps, l'argent ou les trajets pour alléger la situation."],
      ['m4','mai',0,'Partager avec mon conjoint',"Je partage les responsabilités avec mon conjoint ou un autre proche."],
      ['r1','reg',0,'Changer de regard',"Je me rappelle ce qui compte vraiment : le plaisir de mon enfant avant le résultat."],
      ['r2','reg',0,'Soutien d\'un proche',"Je parle de ce que je ressens à un proche ou à un autre parent de confiance."],
      ['r3','reg',0,'Accepter',"J'accepte que certaines choses ne dépendent pas de moi."],
      ['r4','reg',0,'Me détendre',"Je me détends ou je me change les idées (respiration, marche, activité) avant ou après les rencontres."],
      ['w1','ret',1,'Ne pas regarder',"Je m'éloigne ou je ne regarde pas quand une rencontre me stresse trop."],
      ['w2','ret',1,'Éviter le sujet',"J'évite de parler du sport avec mon enfant pour ne pas envenimer les choses."],
      ['w3','ret',1,'Garder pour moi',"Je garde pour moi ce que je ressens, même quand cela me pèse."],
      ['w4','ret',1,'Réagir à chaud',"Il m'arrive de réagir à chaud (parole, geste) et de le regretter ensuite."],
      ['k7','cmp',1,'Coups reçus',"Voir mon enfant recevoir des coups ou se blesser pendant un combat m'angoisse.",['combat']],
      ['k8','cmp',1,'Blessure grave',"Je redoute que mon enfant se blesse gravement pendant une compétition."],
      ['k9','cmp',1,'Que dire après un échec',"Après une compétition ratée, je ne sais pas quoi lui dire pour ne pas aggraver les choses."],
      ['o7','org',1,'Imprévus financiers',"Les dépenses imprévues (qualification lointaine, matériel à remplacer) m'inquiètent."],
      ['v7','dev',1,'Potentiel',"Je suis dans l'incertitude sur son potentiel réel et sur ses chances d'aller plus haut."],
      ['c1','clb',1,'Critères de sélection',"J'ai le sentiment que les critères de sélection ou de composition des équipes ne sont ni clairs ni équitables."],
      ['c2','clb',1,'Façon de lui parler',"La façon dont l'entraîneur s'adresse à mon enfant dans les moments de tension me stresse."],
      ['c3','clb',1,'Désaccord avec l\'entraîneur',"Je ne suis pas d'accord avec certains choix de l'entraîneur et je ne sais pas comment le dire."],
      ['c4','clb',1,'Peur d\'être jugé(e)',"J'ai peur d'être mal vu(e) du club ou de l'entraîneur si je pose une question."],
      ['c5','clb',1,'Contraintes de l\'enfant',"L'encadrement tient peu compte des contraintes scolaires ou familiales de mon enfant."],
      ['c6','clb',1,'Tenu(e) à l\'écart',"Je me sens tenu(e) à l'écart des décisions qui concernent mon enfant."]];
    function vItem(r,i){
      var e=NCV[r[0]]||[],st=VSTRESS.indexOf(r[1])>-1,it={id:r[0],code:String(i+1),label:V(r[3],e[1]),short:V(r[3],e[1]),prompt:V(r[4],e[0]),hasText:false,dim:r[1],
        scaleTitle:st?'Ce que cela vous fait':'Fréquence',low:st?'pas du tout':'jamais',high:st?'énormément':'très souvent',rawLabel:st?'poids ressenti':'fréquence'};
      if(r[2]){it.inverted=true;it.effLabel=V(r[3],e[1])}
      if(r[5])it.onlyFor=r[5];
      return it;
    }
    var VTXT=[
      T('t1',1,'Ce qui pèse le plus',"Qu'est-ce qui vous pèse le plus aujourd'hui dans le sport de votre enfant ?"),
      T('t2',2,'Ce qui aide',"Qu'est-ce qui vous aide à tenir ou à rester serein(e) ?"),
      T('t3',3,'Situation difficile',"Décrivez une situation récente où vous avez été très stressé(e) ou très ému(e) (une rencontre, une décision, un déplacement)."),
      T('t4',4,'Ce que vous attendez',"Qu'aimeriez-vous que le club, l'entraîneur ou le préparateur mental fasse pour alléger les choses ?")];
    var VSYS=[
      "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui lit le questionnaire « Vécu du parent » rempli par un parent d'athlète, pour comprendre ce que le parent traverse et comment il y fait face.",
      COMMON_RULES,
      "Le parent n'est pas le client du praticien : ne propose aucun travail thérapeutique sur le parent ; tu aides à ajuster le discours, à alléger ce qui peut l'être et à orienter, si besoin, vers un médecin ou un professionnel pour lui-même. Un parent très stressé peut aussi transmettre son stress à l'enfant : formule-le sans culpabiliser. Distingue les stress sur lesquels le club ou le praticien peuvent agir (information, organisation) de ceux qui relèvent du parent.",
      "Les trois familles d'adaptation sont des repères de la littérature : agir sur la situation et prendre du recul sont en général plus efficaces que se mettre à distance, mais se mettre à distance ponctuellement n'est pas un défaut.",
      "Structure avec des titres « ## » :",
      "## Ce qui pèse le plus (les stress les plus marqués, avec les réponses citées)",
      "## Comment le parent y fait face (agir, prendre du recul, se mettre à distance ; points d'appui)",
      "## Effets possibles sur l'enfant et sur le bord du terrain (en hypothèses)",
      "## Ce qui peut être allégé (information, organisation, communication du club ou du praticien)",
      "## Comment s'adresser à ce parent (ton, messages clés)",
      "## Questions à poser au parent (6 maximum)",
      "## Points à croiser (avec « Parent de sportif », l'athlète, l'entraîneur)"
    ].join('\n');
    function vReadings(its){
      var out=[],ds=VSTRESS.map(function(d){return {d:d,m:mean(its,[d])}}).filter(function(x){return x.m!=null}).sort(function(a,b){return b.m-a.m});
      var top=its.filter(function(i){return i.raw!=null&&VSTRESS.indexOf(i.dim)>-1&&i.raw>=4}).sort(function(a,b){return b.raw-a.raw}).slice(0,3);
      var tot=mean(its,VSTRESS);
      if(tot!=null)out.push({tone:tot>=3.5?'warn':'info',text:"Poids ressenti global : "+f1(tot)+"/5"+(ds.length?" ; le plus marqué : « "+TITLE2(ds[0].d)+" » ("+f1(ds[0].m)+"/5)":"")+". Repère de l'appli, à confirmer en entretien : décrit ce que le parent ressent, pas son comportement."});
      if(top.length)out.push({tone:'info',text:"Situations qui pèsent le plus (4 ou 5 sur 5) : "+top.map(function(i){return '« '+i.prompt+' »'}).join(' ; ')});
      var a=mean(its,['mai']),r=mean(its,['reg']),w=mean(its,['ret']);
      if(a!=null||r!=null||w!=null){
        var fam=[['agir sur la situation',a],['prendre du recul',r],['se mettre à distance',w]].filter(function(x){return x[1]!=null}).sort(function(x,y){return y[1]-x[1]});
        out.push({tone:'info',text:"Façon de faire face la plus fréquente : "+fam[0][0]+" ("+f1(fam[0][1])+"/5). Repère : agir et prendre du recul sont en général plus efficaces que se mettre à distance, qui reste utile ponctuellement."});
        if(w!=null&&w>=3.5&&(a==null||a<3)&&(r==null||r<3))out.push({tone:'warn',text:"Recours fréquent à la mise à distance ("+f1(w)+"/5) avec peu d'actions ou de recul : le parent peut garder beaucoup pour lui. À explorer avec bienveillance."});
      }
      var ov=its.filter(function(i){return i.id==='o6'})[0];
      if(ov&&ov.raw!=null&&ov.raw>=4)out.push({tone:'warn',text:"Le parent se dit parfois dépassé par l'ensemble (réponse "+ov.raw+"/5). Pour lui-même, orientation possible vers son médecin ou un professionnel ; ce n'est pas l'objet de l'accompagnement de l'athlète."});
      return out;
    }
    function TITLE2(id){var d=VD.filter(function(x){return x.id===id})[0];return d?d.title:id}
    TM.register({
      id:'parentvecu',
      respondent:'parent',
      vous:true,
      title:"Vécu du parent",
      subtitle:"Ce que je ressens autour du sport de mon enfant",
      description:"Questionnaire pour le parent d'un athlète : ce qui le stresse (compétition, organisation, avenir de l'enfant, club et entraîneur) et comment il y fait face. Complète « Parent de sportif », qui décrit ses comportements. L'analyse IA relève ce qui pèse et ce qui peut être allégé.",
      duration:'10 à 15 min',
      not:['cabinet','coach'],
      noGlobal:true,
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      instructions:"Être parent d'un sportif demande beaucoup, et il est normal de ressentir du stress. Il n'y a pas de bonne ou de mauvaise réponse. Pour chaque situation, indiquez à quel point elle vous pèse ou à quelle fréquence elle vous correspond, de 1 à 5. Vos réponses sont confidentielles et ne sont pas transmises à votre enfant.",
      scoreNote:"10 = peu pesant ou façon de faire face qui aide ; le poids ressenti et la mise à distance sont déjà inversés (la valeur brute est indiquée). Questionnaire propre à l'appli, pas un outil validé ; il décrit ce que le parent ressent, pas son comportement.",
      aiSystem:VSYS,
      aiContext:"Questionnaire rempli par un parent d'athlète : 38 à 39 affirmations de 1 à 5 sur 7 dimensions (stress autour de la compétition, d'organisation, inquiétudes pour l'enfant, stress avec le club et l'entraîneur ; agir sur la situation, prendre du recul, se mettre à distance) et 4 questions écrites. Questionnaire propre à l'appli, lecture en hypothèses ; le parent n'est pas le client du praticien.",
      dimensions:VD,
      readings:vReadings,
      sections:(function(){
        var its=VR.map(vItem),by={};its.forEach(function(it){(by[it.dim]=by[it.dim]||[]).push(it)});
        var intros={cmp:"Pour chaque situation, indiquez à quel point elle vous pèse ou vous stresse, de 1 (pas du tout) à 5 (énormément).",mai:"Quand quelque chose vous stresse dans le sport de votre enfant, à quelle fréquence faites-vous cela ? De 1 (jamais) à 5 (très souvent)."};
        var s=VD.map(function(d){return {id:d.id,title:d.title,intro:intros[d.id]||'',items:by[d.id]||[]}}).filter(function(x){return x.items.length});
        s.push({id:'txt',noNum:true,noCR:true,title:'Pour finir, avec vos mots',intro:'Quelques questions pour mieux vous comprendre.',items:VTXT});
        return s;
      })()
    });

    /* ---------- Vue triade, lecture croisée stress / comportement et canevas d'entretien (praticien seulement) ---------- */
    var QP={emo:"Que faites-vous quand il perd ou rate ? Qu'aimeriez-vous lui dire ?",aut:"Quelles décisions sur son sport laissez-vous entièrement à votre enfant ? Lesquelles vous coûtent le plus de lâcher ?",pra:"Qu'est-ce que le sport de votre enfant change dans votre organisation, et qu'est-ce qui pèse ?",inf:"Quand vous donnez un conseil, comment le recevez-vous de votre enfant ? À qui laissez-vous le technique ?",pre:"Quand vous pensez à ses résultats, qu'est-ce qui compte pour vous ? Qu'est-ce que vous espérez qu'il ressente ?",dir:"Que dites-vous pendant ou juste après une rencontre ? Qu'est-ce que vous voudriez faire à la place ?",ter:"Que ressentez-vous au bord du terrain ? Qu'est-ce qui vous aide à rester calme ?",enc:"Comment se passent vos échanges avec l'entraîneur ? Qu'attendez-vous de lui ?",grp:"Comment vous sentez-vous parmi les autres parents ? Qu'est-ce qui vous gêne ou vous aide ?"};
    var QA={emo:"Quand tu perds ou que tu rates, qu'est-ce qui t'aide le plus de la part de tes parents ?",aut:"Quelles décisions sur ton sport aimerais-tu prendre toi-même ?",pra:"Qu'est-ce que tes parents font pour ton sport que tu apprécies, et qu'est-ce qui te met mal à l'aise (trajets, argent, temps) ?",inf:"Quand tes parents te donnent des conseils sur ton sport, qu'est-ce que ça te fait ? Qu'aimerais-tu qu'ils fassent à la place ?",pre:"Quand tu penses à tes résultats, qu'attendent tes parents de toi, d'après toi ?",dir:"Que se passe-t-il après une rencontre, dans la voiture ou à la maison ? Qu'est-ce que tu voudrais que ça devienne ?",ter:"Comment c'est quand tes parents sont là pendant une rencontre ? Qu'est-ce qui t'aide, qu'est-ce qui te dérange ?",enc:"Comment vis-tu les échanges de tes parents avec ton entraîneur ?",grp:"Comment tes parents se comportent-ils avec tes coéquipiers et leurs parents ? Comment tu le vis ?"};
    function dtl(x){return x&&x.date?new Date(x.date).toLocaleDateString('fr-FR'):''}
    function triad(selfTid,a){
      var other=selfTid==='parent'?'parentmiroir':'parent',os=linkedSession(other),model={title:'Deux regards : parent et athlète',canevas:true};
      if(!os||!TM.tests[other]){model.message='Pour voir les deux regards sur un même radar, il manque la passation « '+(TM.tests[other]?TM.tests[other].title:other)+' » du dossier lié (même nom d’athlète).';return model}
      var ot=TM.analyze(TM.resolve(TM.tests[other],os),os),mine={},th={};a.units.forEach(function(u){mine[u.id]=u.norm});ot.units.forEach(function(u){th[u.id]=u.norm});var par=selfTid==='parent'?mine:th,ath=selfTid==='parent'?th:mine;
      var P1=DIMS.map(function(d){return par[d.id]==null?null:par[d.id]}),A1=DIMS.map(function(d){return ath[d.id]==null?null:ath[d.id]});
      if(P1.some(function(x){return x!=null})&&A1.some(function(x){return x!=null})){model.labels=DIMS.map(function(d){return dS(d)});model.first=P1;model.second=A1;model.legend='Trait plein vert : ce que le parent déclare. Pointillé orange : ce que l’athlète perçoit. 10 = comportement qui aide l’athlète ; un écart de 2 points ou plus est un point à explorer, pas un reproche. Hypothèse de travail à confirmer en entretien.'}return model;
    }
    /* Lecture croisée : stress du parent et comportements au bord du terrain */
    function cross(tot,ter,dir){
      if(tot==null||tot<3.5||((ter==null||ter<2.5)&&(dir==null||dir<2.5)))return [];
      return [{tone:'warn',text:"Stress marqué du parent ("+f1(tot)+"/5) avec des émotions fortes au bord du terrain"+(ter!=null?" ("+f1(ter)+"/5)":"")+" ou des comportements directifs"+(dir!=null?" ("+f1(dir)+"/5)":"")+" : hypothèse à explorer, le stress du parent peut déborder sur l'athlète sans qu'il le veuille. À formuler sans culpabiliser."}];
    }
    var oldPR=TM.tests.parent.readings,oldVR=TM.tests.parentvecu.readings;
    TM.tests.parent.readings=function(its){
      var o=oldPR(its),vs=linkedSession('parentvecu');
      return o.concat(cross(rawOf(vs,VR,VSTRESS),mean(its,['ter']),mean(its,['dir'])));
    };
    TM.tests.parentvecu.readings=function(its){
      var o=oldVR(its),ps=linkedSession('parent');
      return o.concat(cross(mean(its,VSTRESS),rawOf(ps,P,['ter']),rawOf(ps,P,['dir'])));
    };
    TM.tests.parent.resultModel=function(a){return triad('parent',a)};
    TM.tests.parentmiroir.resultModel=function(a){return triad('parentmiroir',a)};
    TM.tests.parentvecu.resultModel=function(){return {canevas:true}};
    function canevasMd(){
      var ps=linkedSession('parent'),ms=linkedSession('parentmiroir'),vs=linkedSession('parentvecu'),isPar=store.__role==='parent';
      var kid=isPar?(v('f-enfant')||'l\'athlète'):(v('f-nom')||'l\'athlète'),par=isPar?(v('f-nom')||'le parent'):'le parent';
      var L=['# Canevas d\'entretien : '+kid,'*Document du coach, à ne pas remettre à la famille. Construit à partir des passations de ce dossier et du dossier lié ; tout est hypothèse de travail à confirmer, un écart décrit des perceptions, pas des fautes. Questionnaires propres à l\'appli, non validés.*'];
      L.push('','## 1. Avant l\'entretien','');
      L.push('- Parent de sportif'+(ps?' : '+dtl(ps):' : non passé')+' ; Mes parents et mon sport'+(ms?' : '+dtl(ms):' : non passé')+' ; Vécu du parent'+(vs?' : '+dtl(vs):' : non passé')+'.');
      var al=ms&&ms.answers&&((ms.answers.s1&&ms.answers.s1.score>=4)||(ms.answers.s2&&ms.answers.s2.score>=3));
      if(al)L.push('- **À vérifier d\'abord** : certaines réponses de l\'athlète appellent à s\'assurer de son bien-être avant toute restitution aux parents (voir l\'alerte du test ; 119 en cas de danger). Ne restitue rien de ses réponses sans y avoir réfléchi.');
      L.push('- Convenir avec l\'athlète de ce qui pourra être dit à ses parents, avant la partie commune.','- Une séance par temps (athlète seul, parent seul, puis ensemble) vaut mieux qu\'un seul entretien ; garder la partie commune courte.');
      var gaps=[],pos={emo:1,aut:1,pra:1,inf:1};
      DIMS.forEach(function(d){var pm=rawOf(ps,P,[d.id]),am=rawOf(ms,A,[d.id]);if(pm==null||am==null)return;
        if(pos[d.id]&&pm-am>=1)gaps.push([d,"le parent s'attribue "+f1(pm)+"/5, l'athlète en perçoit "+f1(am)+"/5"]);
        if(!pos[d.id]&&d.id!=='enc'&&d.id!=='grp'&&am-pm>=1)gaps.push([d,"l'athlète perçoit "+f1(am)+"/5, le parent s'attribue "+f1(pm)+"/5"]);});
      var press=[];['pre','dir','ter'].forEach(function(id){var am=rawOf(ms,A,[id]);if(am!=null&&am>=2.5)press.push(DIMS.filter(function(d){return d.id===id})[0])});
      var topD=gaps.map(function(g){return g[0]}).concat(press).filter(function(d,i,a){return a.indexOf(d)===i}).slice(0,4);
      if(!topD.length){var low=DIMS.map(function(d){return {d:d,m:rawOf(ps,P,[d.id])}}).filter(function(x){return x.m!=null&&pos[x.d.id]}).sort(function(a,b){return a.m-b.m}).slice(0,2);topD=low.map(function(x){return x.d})}
      L.push('','## 2. Ce que les passations montrent','');
      if(gaps.length)gaps.forEach(function(g){L.push('- « '+dT(g[0])+' » : '+g[1]+'.')});else L.push('- Pas d\'écart marqué (1 point ou plus) entre les deux versions'+(ps&&ms?'.':', ou une des deux versions manque.'));
      press.forEach(function(d){L.push('- Pression perçue par l\'athlète sur « '+dT(d)+' » : '+f1(rawOf(ms,A,[d.id]))+'/5.')});
      if(vs){var tot=rawOf(vs,VR,VSTRESS);if(tot!=null)L.push('- Poids ressenti par le parent : '+f1(tot)+'/5.')}
      L.push('','## 3. Temps avec l\'athlète seul (15 min)','','1. Qu\'est-ce que tes parents font pour ton sport qui t\'aide le plus ?');
      topD.forEach(function(d,i){L.push((i+2)+'. '+QA[d.id])});
      L.push((topD.length+2)+'. Si tu pouvais changer une seule chose dans la place de tes parents autour de ton sport, laquelle ?',(topD.length+3)+'. Que veux-tu qu\'ils sachent ? Qu\'est-ce que tu préfères garder pour toi ?');
      L.push('','## 4. Temps avec le parent seul (15 min)','','1. Qu\'espérez-vous pour votre enfant grâce à ce sport ?');
      topD.forEach(function(d,i){L.push((i+2)+'. '+QP[d.id])});
      if(vs){var tp=rawOf(vs,VR,VSTRESS);if(tp!=null&&tp>=3)L.push((topD.length+2)+'. Qu\'est-ce qui vous pèse le plus aujourd\'hui, et qu\'est-ce qui pourrait être allégé (information du club, organisation) ?')}
      L.push('- Écouter ce que le parent ressent avant de parler de ses comportements ; valoriser ce qu\'il fait déjà.','- Ne pas citer les réponses de l\'athlète : parler de situations, pas de ce qu\'il a répondu.');
      function spT(t){var k=sport();return SN[k]?subS(t,k):t}
      var best=null;POS.forEach(function(id){var pm=rawOf(ps,P,[id]),am=rawOf(ms,A,[id]);if(pm==null||am==null)return;var sc=Math.min(pm,am)-Math.abs(pm-am);if(!best||sc>best.sc)best={d:DIMS.filter(function(d){return d.id===id})[0],sc:sc,pm:pm,am:am}});
      L.push('','## 5. Temps commun (si l\'athlète est d\'accord, 45 à 60 min en tout, à garder court si c\'est la première fois)','');
      L.push('**Cadrage (5 à 10 min)** : poser l\'idée que le questionnaire ne mesure pas si l\'on est de bons ou de mauvais parents, mais comment les intentions sont vécues ; écoute sans interruption, droit à la nuance ; reconnaître que tout investissement des parents part d\'une volonté d\'aider.','');
      L.push('**Points d\'accord et forces (10 min)**'+(best?' : la dimension la plus proche entre les deux regards est « '+dT(best.d)+' » (parent '+f1(best.pm)+'/5, athlète '+f1(best.am)+'/5). ':' : ')+'Demander à l\'athlète en quoi cela le sécurise, aux parents ce que cela leur demande et ce qui leur fait plaisir.','');
      L.push('**Écarts de perception (20 à 25 min, deux dimensions au maximum, sans citer de score)**');
      var ex=0;
      if(topD.some(function(d){return d.id==='inf'}))L.push('- Soutien informationnel : à l\'athlète, « quand on te donne un conseil technique après la compétition, qu\'est-ce qui se passe pour toi, est-ce que cela aide ou fatigue ? » ; aux parents, « quel est votre objectif quand vous donnez ce conseil, et que ressentez-vous si vous gardez le silence sur la technique ? » ; piste : distinguer le rôle de l\'entraîneur (corriger, évaluer) et celui du parent (sécurité, sas de décompression).'),ex++;
      if(topD.some(function(d){return d.id==='aut'}))L.push('- Autonomie : à l\'athlète, « pourrais-tu dire demain que tu veux une pause ou changer d\'objectif sans décevoir ? » ; aux parents, « si votre enfant perd sa motivation ou réoriente son projet, quelle est votre première réaction intérieure ? » ; piste : dénouer la dette ressentie à cause du coût en argent et en temps.'),ex++;
      topD.filter(function(d){return d.id!=='inf'&&d.id!=='aut'}).slice(0,2-ex).forEach(function(d){L.push('- « '+dT(d)+' » : à l\'athlète, '+spT(QA[d.id])+' ; aux parents, '+spT(QP[d.id]))});
      L.push('','**Contrat de comportement (10 min, 2 ou 3 règles validées par tous)** ; trames à tester, à adapter au sport :');
      L.push('','| Situation | Comportement du parent | Rôle de l\'athlète |','|---|---|---|');
      L.push('| Trajet de retour après une défaite | Pas de débrief à chaud (silence technique) ; demander « de quoi as-tu besoin maintenant ? » | Dire son besoin : parler d\'autre chose, musique, se poser |');
      L.push(spT('| Pendant la rencontre, au bord du terrain | Encouragements neutres ou d\'effort, aucune consigne tactique ni geste d\'agacement | Rester sur les consignes de son entraîneur sans chercher le regard de ses parents à chaque erreur |'));
      L.push('| Décisions (calendrier, stages) | Valider le cadre budgétaire et scolaire | Choisir les priorités sportives, partager envies et doutes |','');
      L.push('Compléter par : ce qui reste à l\'entraîneur, ce qui reste à la famille.','');
      L.push('**Clôture (5 min)** : un mot de chacun, « avec quoi repartez-vous ? » ; fixer un point d\'étape à 4 ou 6 semaines.');
      L.push('','## 6. Après','','- Noter dans la séance ce qui a été convenu ; prévoir le point d\'étape à 4 ou 6 semaines pour voir comment le contrat est vécu, puis reprendre les deux questionnaires dans quelques mois.','- Si le stress du parent dépasse ce que l\'accompagnement de l\'athlète peut porter, l\'orienter vers son médecin ou un professionnel pour lui-même.');
      return L.join('\n');
    }
    ['parent','parentmiroir','parentvecu'].forEach(function(id){
      TM.tests[id].downloadCanevas=function(){pdfDownload(tmFileName(['Canevas-entretien',tmWho(),today()]),canevasMd())};
    });
  })();
