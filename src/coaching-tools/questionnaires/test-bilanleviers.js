  /* =====================================================================
     TEST : MON BILAN DE MES 5 LEVIERS (fiche courte après le match, suite de « Mes 5 leviers pour le prochain match »). Cinq notes de 0 à 10
     avec commentaire facultatif (objectif, points clés, laisser agir, s'accrocher, mantra), puis deux réponses écrites sans note : ce que la
     personne retient et sa décision pour la prochaine fois. Pas de score global, un radar à cinq branches, seuils de l'appli comme les tests de
     compétition (7 et plus solide, 5-6 à surveiller, 4 et moins axe de travail). Validé par Darius le 28/10/2026 : nouveau test à part (n'altère pas
     « Bilan de post-compétition »), 12 sports + cabinet, pas de coach ni de parent. Formulations écrites par l'appli, niveau « À tester ».
     ===================================================================== */
  (function(){
    function it(id,code,label,prompt,hint){return {id:id,code:code,label:label,short:label,unscored:true,noScale:true,textOptional:true,prompt:prompt,hint:hint||''}}
    function lv(id,code,label,short,prompt,hint,low,high,weak,follow){return {id:id,code:code,dim:id,label:label,short:short,textOptional:true,prompt:prompt,hint:hint,scaleTitle:label,low:low,high:high,levers:{weak:weak},followUp:follow}}
    TM.register({
      id:'bilanleviers',
      title:{base:"Mon bilan de mes 5 leviers",cabinet:"Mon bilan de mes 5 leviers"},
      subtitle:"Après {{cadre}} : ce que j'ai appliqué de ma préparation",
      description:{base:"Cinq notes de 0 à 10 sur ce que tu as tenu de ta préparation (objectif, points clés, laisser agir, s'accrocher, mantra), puis ce que tu retiens et ta décision pour la prochaine fois. À remplir après {{cadre}}.",
        cabinet:"Cinq notes de 0 à 10 sur ce que tu as tenu de ta préparation (objectif, points clés, laisser agir, s'accrocher, mantra), puis ce que tu retiens et ta décision pour la prochaine fois. À remplir après ton échéance."},
      duration:'10 min',
      instructions:{base:"Relis ta fiche « Mes 5 leviers » si tu l'as faite. Pour chaque levier, note de 0 à 10 ce que tu as réellement appliqué, pas le résultat obtenu. Un commentaire est possible, il n'est pas obligatoire.",
        cabinet:"Relis ta fiche « Mes 5 leviers » si tu l'as faite. Pour chaque levier, note de 0 à 10 ce que tu as réellement appliqué, pas le résultat obtenu. Un commentaire est possible, il n'est pas obligatoire."},
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"Pas de score global : chaque levier se lit séparément, et la note mesure ce que la personne a appliqué, pas son résultat.",
      dimensions:[{id:'l1',title:"Objectif",short:"Objectif"},{id:'l2',title:"Points clés",short:"Points clés"},{id:'l3',title:"Laisser agir",short:"Laisser agir"},{id:'l4',title:"S'accrocher",short:"S'accrocher"},{id:'l5',title:"Mantra",short:"Mantra"}],
      aiContext:"Bilan après une compétition (ou échéance) de cinq leviers de préparation fixés la veille : objectif, engagement sur les points clés, ce que la personne laisse agir, ce à quoi elle s'accroche, mantra. Chaque levier est noté de 0 à 10 sur ce qui a été appliqué (pas sur le résultat), avec commentaire facultatif, puis ce que la personne retient et sa décision pour la prochaine fois. Seuils : 7 et plus solide, 5-6 à surveiller, 4 et moins axe de travail. Repérer le levier le mieux tenu et le moins tenu, l'écart avec la préparation, la cohérence de la décision. Hypothèses seulement, aucun conseil technique sur le geste.",
      sections:[
        {id:'leviers',title:{base:"Mes cinq leviers",cabinet:"Mes cinq leviers"},items:[
          lv('l1','L1',"Mon objectif","Objectif",
            {base:"Ai-je tenu mon objectif pendant {{cadre}} ?",cabinet:"Ai-je tenu mon objectif pendant cette échéance ?"},
            "Note ce que tu as appliqué de l'objectif que tu t'étais fixé, pas le résultat final.",
            'pas tenu','très bien tenu',"relire l'objectif de départ et le rendre plus simple ou plus précis pour la prochaine fois.","Qu'est-ce qui t'a aidé à tenir ton objectif, ou t'en a éloigné ?"),
          lv('l2','L2',"Mes points clés","Points clés",
            {base:"Me suis-je appuyé sur mes points clés dans les moments tendus ?",cabinet:"Me suis-je appuyé sur mes points clés dans les moments tendus ?"},
            "Pense à un moment tendu ou décisif : as-tu fait ce à quoi tu t'étais engagé ?",
            "pas du tout","à chaque fois","choisir un point clé plus précis et l'écrire sur la fiche de la veille.","Dans quel moment as-tu pu t'appuyer dessus, ou l'as-tu oublié ?"),
          lv('l3','L3',"Ce que j'ai laissé agir","Laisser agir",
            {base:"Ai-je réussi à laisser partir ce que je voulais lâcher ?",cabinet:"Ai-je réussi à laisser partir ce que je voulais lâcher ?"},
            "La pensée ou l'attitude que tu voulais laisser passer : est-elle revenue ? Comment as-tu réagi ?",
            "je me suis accroché","j'ai laissé passer","repérer le moment où la pensée revient et préparer le geste qui ramène à la tâche.","Quand cette pensée est revenue, qu'as-tu fait ?"),
          lv('l4','L4',"Ce à quoi je me suis accroché","S'accrocher",
            {base:"Ai-je tenu sur l'aspect où je flanche d'habitude ?",cabinet:"Ai-je tenu sur l'aspect où je flanche d'habitude ?"},
            "Pense au moment le plus dur : as-tu tenu sur ce que tu t'étais promis ?",
            "j'ai lâché","j'ai tenu","choisir un seul aspect plus petit et plus concret pour la prochaine fois.","Qu'est-ce qui t'a permis de tenir, ou de lâcher ?"),
          lv('l5','L5',"Mon mantra","Mantra",
            {base:"Mon mantra m'a-t-il aidé pendant {{cadre}} ?",cabinet:"Mon mantra m'a-t-il aidé pendant cette échéance ?"},
            "Te l'es-tu redit ? T'a-t-il remis sur la tâche ? S'il ne t'a pas servi, c'est une information, pas un échec.",
            "il ne m'a pas servi","il m'a vraiment aidé","raccourcir la phrase ou la changer pour qu'elle te vienne naturellement.","À quel moment te l'es-tu dit, et qu'est-ce que ça a changé ?")]},
        {id:'suite',title:{base:"Ce que j'en retiens",cabinet:"Ce que j'en retiens"},items:[
          it('l6','L6',"Ce que j'en retiens",{base:"Qu'est-ce que je retiens de ma préparation et de {{cadre}} ?",cabinet:"Qu'est-ce que je retiens de ma préparation et de cette échéance ?"},"Une ou deux phrases, des faits, pas de verdict."),
          it('l7','L7',"Ma décision pour la prochaine fois","Qu'est-ce que je décide de garder, de changer ou d'essayer la prochaine fois ?","Un seul changement concret, que tu peux écrire sur ta prochaine fiche « Mes 5 leviers ».")]}
      ]
    });
    /* Comparaison avec la fiche d'avant (« Mes 5 leviers », texte seul) : pour chaque levier, ce qui était prévu et la note appliquée. Demandée par Darius le 28/10/2026.
       Pas de radar (la fiche d'avant n'a pas de note) ; réservé à la vue praticien (le moteur n'affiche `paired` qu'au praticien). */
    var LV=[['l1','Objectif'],['l2','Points clés'],['l3','Ce que je laisse agir'],['l4','Ce à quoi je m\'accroche'],['l5','Mantra']];
    function txt(x,id){var r=x&&x.answers&&x.answers[id];return r?String(r.text||'').trim():''}
    function plan(se){
      var l=tmSorted('leviers').filter(function(x){return x.id!==se.id&&Object.keys(x.answers||{}).some(function(k){return txt(x,k)})}),k=function(x){return tmKey(x)},cut=k(se),av=l.filter(function(x){return k(x)<=cut});
      return (av.length?av:l).pop()||null;
    }
    TM.tests.bilanleviers.resultModel=function(a,se){
      var p=plan(se),m={title:'Prévu la veille et appliqué'};
      if(!p){m.message="Aucune fiche « Mes 5 leviers » remplie dans ce dossier : la comparaison n'est pas possible. Elle apparaît quand la fiche d'avant-match a été faite pour cet athlète.";return m}
      var nm={};a.units.forEach(function(u){nm[u.id]=u.norm});
      m.message="Fiche d'avant-match du "+(p.date||'')+" (ce qui était prévu) et note donnée après (ce qui a été appliqué). Pas de radar : la fiche d'avant n'a pas de note.";
      m.lines=LV.map(function(r){var q=txt(p,r[0]),c=txt(se,r[0]),n=nm[r[0]];return r[1]+' : '+(q?'prévu « '+q+' »':'rien de noté la veille')+' ; appliqué '+(n==null?'(non noté)':tmFmt(Math.round(n*10)/10)+' sur 10')+(c?' (« '+c+' »)':'')+'.'});
      var low=LV.filter(function(r){return nm[r[0]]!=null&&nm[r[0]]<=4&&txt(p,r[0])}).map(function(r){return r[1]}),sol=LV.filter(function(r){return nm[r[0]]!=null&&nm[r[0]]>=7&&txt(p,r[0])}).map(function(r){return r[1]});
      m.conclusion=(sol.length?'Tenu comme prévu : '+sol.join(', ')+'. ':'')+(low.length?'Prévu mais peu appliqué : '+low.join(', ')+'. À explorer : qu\'est-ce qui a manqué, le levier lui-même ou le moment ? ':'')+'Hypothèses de travail, pas un jugement.';
      return m;
    };
  })();
