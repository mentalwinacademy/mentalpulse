  /* =====================================================================
     TEST : MA RELATION AVEC MES ATHLÈTES (coach sportif, miroir de « Relation avec {{coach}} »).
     Rempli par le coach : 25 affirmations, mêmes 5 dimensions que le test de l'athlète (confiance, communication, attentes, retours, soutien),
     échelle d'accord 1 à 7, sans texte libre, sans score global. Questionnaire propre à l'appli (pas un outil validé), niveau « À tester ».
     Miroir : dans le résultat, les dernières passations « Relation avec mon entraîneur » des athlètes dont le champ « Équipe ou groupe » du dossier
     est le même que celui du coach (minimum 3 athlètes, aucun nom) sont mises en regard de ce que le coach déclare. Praticien seulement.
     ===================================================================== */
  (function(){
    var AGR=["pas du tout d'accord","pas d'accord","pas vraiment d'accord","ni oui ni non","plutôt d'accord","d'accord","tout à fait d'accord"];
    var Q=[
      ['v1','conf',"Mes athlètes me font confiance pour les aider à progresser."],
      ['v2','conf',"Mes athlètes se sentent respectés par moi."],
      ['v3','conf',"Je connais bien les points forts de chacun de mes athlètes."],
      ['v4','conf',"Mes athlètes se méfient de mes décisions les concernant.",1],
      ['v5','conf',"Mes athlètes peuvent compter sur moi dans les moments difficiles."],
      ['v6','comm',"Mes athlètes osent me dire ce qu'ils pensent, même quand ce n'est pas facile."],
      ['v7','comm',"Mes athlètes se sentent écoutés quand ils s'expriment auprès de moi."],
      ['v8','comm',"Mes athlètes gardent pour eux des choses importantes qu'ils n'osent pas me dire.",1],
      ['v9','comm',"Nos échanges sont clairs et sans malentendu."],
      ['v10','comm',"Mes athlètes posent des questions quand ils ne comprennent pas ce que je demande."],
      ['v11','attentes',"Mes athlètes savent ce que j'attends d'eux."],
      ['v12','attentes',"Mes athlètes comprennent pourquoi je fais certains choix les concernant (rôle, temps de jeu, programme)."],
      ['v13','attentes',"Mes athlètes sont souvent surpris par mes décisions les concernant.",1],
      ['v14','attentes',"Les objectifs fixés avec chacun sont clairs."],
      ['v15','attentes',"Mes exigences sont adaptées au niveau et à la situation de chacun."],
      ['v16','retours',"Mes retours aident mes athlètes à progresser."],
      ['v17','retours',"Je donne des retours précis, pas seulement des remarques générales."],
      ['v18','retours',"Mes critiques découragent mes athlètes plus qu'elles ne les aident.",1],
      ['v19','retours',"Je donne aussi des encouragements quand c'est bien fait."],
      ['v20','retours',"Mes athlètes peuvent entendre une critique sans se braquer."],
      ['v21','soutien',"Je m'intéresse à mes athlètes en tant que personnes, pas seulement à leurs résultats."],
      ['v22','soutien',"Mes athlètes se sentent soutenus par moi après une erreur."],
      ['v23','soutien',"Certains athlètes peuvent avoir l'impression d'être moins importants que d'autres à mes yeux.",1],
      ['v24','soutien',"Mes athlètes sentent que je crois en eux."],
      ['v25','soutien',"Mes athlètes sont à l'aise pour me parler de leur vie en dehors du sport (fatigue, école, travail, famille)."]
    ];
    /* Engagement dans la relation (5.12.124), miroir des questions 26 à 29 de « Relation avec mon entraîneur ». */
    var ENG=[
      ['v26','eng',"Mes athlètes ont envie de continuer à travailler avec moi."],
      ['v27','eng',"Mes athlètes s'investissent pour que notre collaboration fonctionne."],
      ['v28','eng',"Mes athlètes et moi travaillons dans le même sens."],
      ['v29','eng',"Certains athlètes ont déjà pensé à arrêter de travailler avec moi à cause de notre relation.",1]
    ];
    var ids=['conf','comm','attentes','retours','soutien'],by={};Q.forEach(function(r){(by[r[1]]=by[r[1]]||[]).push(r)});
    var mixed=[];for(var i=0;i<5;i++)ids.forEach(function(d){mixed.push(by[d][i])});mixed=mixed.concat(ENG);
    var D=[['conf','Confiance et respect','Confiance'],['comm','Communication','Communication'],['attentes','Clarté des attentes','Attentes'],['retours','Retours donnés','Retours'],['soutien','Soutien et considération','Soutien'],['eng','Engagement dans la relation','Engagement']];
    var items=mixed.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[6],dim:r[1]};if(r[3])it.inverted=true;return it});
    var SELF='relationsport',OTHER='relationcoach';
    function plain(s){return String(s||'').trim().toLowerCase()}
    function mean(a){return a.reduce(function(x,y){return x+y},0)/a.length}
    /* Dernières passations des athlètes du même groupe : moyenne par dimension, sans nom. */
    function athletes(){
      if(window.TM_GROUPS)return window.TM_GROUPS.cur(OTHER); /* espace du coach sportif : groupes anonymes (store.__gres) */
      var eq=plain(v('f-equipe')),out=[];if(!eq)return {eq:'',list:out};
      try{var all=DB.peek?DB.peek():DB.all();Object.keys(all.players||{}).forEach(function(id){
        var p=all.players[id],d=p&&!p.deleted&&p.data;if(!d||d.__role==='parent')return;var sp=d['f-sport']||'';if(sp==='coach'||sp==='cabinet'||plain(d['f-equipe'])!==eq)return;
        var ss=((d.__tests&&d.__tests[OTHER])||[]).filter(function(x){return !x.deleted&&Object.keys(x.answers||{}).length}).sort(function(a,b){return tmKey(a)<tmKey(b)?-1:1});
        if(!ss.length)return;var se=ss[ss.length-1];out.push(TM.analyze(TM.resolve(TM.tests[OTHER],se),se).units);
      })}catch(e){}
      return {eq:v('f-equipe'),list:out};
    }
    function mirror(a){
      var T=athletes(),m={title:'Deux regards : le coach et ses athlètes'};
      if(!T.eq&&window.TM_GROUPS){m.message='Crée un groupe dans « Mes groupes d’athlètes », puis envoie-lui « Relation avec mon entraîneur » par lien anonyme : tu verras ici l’écart entre ton regard et celui de tes athlètes (3 réponses minimum).';return m}
      if(!T.eq){m.message='Renseigne « Équipe ou groupe » dans la fiche du coach (même intitulé que dans les dossiers de ses athlètes), puis envoie « Relation avec mon entraîneur » à ses athlètes par un lien d’équipe depuis l’espace Test athlètes.';return m}
      if(T.list.length<3&&window.TM_GROUPS){m.message=T.list.length+' réponse'+(T.list.length>1?'s':'')+' reçue'+(T.list.length>1?'s':'')+' pour le groupe « '+T.eq+' » : il en faut au moins 3 pour comparer.';return m}
      if(T.list.length<3){m.message=T.list.length+' athlète'+(T.list.length>1?'s':'')+' du groupe « '+T.eq+' » '+(T.list.length>1?'ont':'a')+' répondu à « Relation avec mon entraîneur ». Il en faut au moins 3 pour le miroir. Envoie le test par un lien d’équipe depuis l’espace Test athlètes, avec « Équipe ou groupe » = « '+T.eq+' ».';return m}
      var me={},th={};a.units.forEach(function(u){me[u.id]=u.norm});T.list.forEach(function(us){us.forEach(function(u){if(u.norm!=null)(th[u.id]=th[u.id]||[]).push(u.norm)})});
      var rows=D.map(function(d){var arr=th[d[0]]||[];return {id:d[0],t:d[1],c:me[d[0]],a:arr.length?mean(arr):null,min:arr.length?Math.min.apply(null,arr):null,max:arr.length?Math.max.apply(null,arr):null}}),f=function(x){return x==null?'-':tmFmt(tmR1(x))},gaps=rows.filter(function(r){return r.c!=null&&r.a!=null&&Math.abs(r.c-r.a)>=2});
      m.labels=rows.map(function(r){return r.t});m.first=rows.map(function(r){return r.c});m.second=rows.map(function(r){return r.a});m.legend='Trait plein vert : ce que le coach déclare. Pointillé orange : moyenne de ce que perçoivent '+T.list.length+' athlètes du groupe « '+T.eq+' ». 10 = point d’appui. Aucun nom, aucune réponse individuelle.';
      m.lines=rows.map(function(r){var d=r.c!=null&&r.a!=null?r.c-r.a:null;return r.t+' : coach '+f(r.c)+', athlètes '+f(r.a)+(r.min!=null?' (de '+f(r.min)+' à '+f(r.max)+(r.max-r.min>=4?', avis très partagés':'')+')':'')+(d!=null&&Math.abs(d)>=2?(d>0?' : le coach se voit plus favorablement que ses athlètes':' : le coach se voit moins favorablement que ses athlètes'):'')});
      m.conclusion=gaps.length?'À explorer en séance : '+gaps.map(function(r){return r.t}).join(', ')+'. Un écart de 2 points ou plus est une hypothèse de travail, pas un jugement : demander au coach ce qu’il pense que ses athlètes ressentent, puis lui montrer l’écart.':'Pas d’écart de 2 points ou plus entre le regard du coach et celui du groupe.';return m;
    }
    TM.register({
      id:SELF,
      only:['coach'],
      title:"Ma relation avec mes athlètes",
      subtitle:'Confiance, communication, attentes, retours, soutien, engagement',
      description:"29 affirmations sur ta relation avec tes athlètes, telle que tu la perçois : confiance et respect, communication, clarté des attentes, retours donnés, soutien et engagement dans la relation. Miroir de « Relation avec mon entraîneur », que remplissent tes athlètes.",
      duration:'7 min',
      instructions:"Réponds en pensant à l'ensemble de tes athlètes, spontanément. Il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = point d'appui ; les affirmations formulées à l'envers sont déjà inversées",
      aiContext:"Questionnaire de 29 affirmations fermées, sans texte libre, sur la relation que le coach pense avoir avec ses athlètes : confiance et respect, communication, clarté des attentes, retours donnés, soutien, engagement dans la relation. Perception du coach, à confronter à celle de ses athlètes. Hypothèses à explorer, jamais de jugement.",
      aiSystem:"Tu aides un psychologue du sport qui accompagne un entraîneur. Les réponses décrivent ce que le coach pense de sa relation avec ses athlètes. Propose des hypothèses prudentes, des questions à lui poser et des pistes de travail, sans jugement ni diagnostic, et rappelle que sa perception doit être confrontée à celle de ses athlètes.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items}]
    });
    TM.tests[SELF].resultModel=function(a){return mirror(a)};
  })();
