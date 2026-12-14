  /* =====================================================================
     TEST : REPÉRAGE D'UNE PEUR OU D'UNE PHOBIE (20 affirmations, 4 dimensions, 1 à 5 + 2 questions écrites). Demandé par Darius (21/10/2026, protocoles phobies).
     Fiche de repérage pour situer une peur précise (objet, intensité, évitement, retentissement, maintien) et décider de la suite : exposition graduée (outil « Exposition »),
     EMDR / DSA si la peur vient d'un événement, tension appliquée si la réaction est vagale (sang, piqûre, blessure). Formulation propre à l'appli (pas un questionnaire validé),
     niveau « À tester », à relire. Ne pose aucun diagnostic de phobie. Alertes réservées au praticien (jamais dans le compte rendu ni l'IA). Items p17 (événement) et p18 (réaction vagale) non cotés.
     Doublon : aucun test existant ne porte sur une peur précise ; « Mon état avant l'échéance » (anxetat) mesure l'anxiété du moment, pas une peur ciblée.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["p1","peur","Face à cette situation ou à cet objet, ma peur est intense.",1],
      ["p2","peur","Je ressens des réactions physiques fortes (cœur qui s'emballe, souffle court, tremblements, sueurs).",1],
      ["p3","peur","J'y pense à l'avance et cela m'angoisse.",1],
      ["p4","peur","Je sais que ma peur dépasse le danger réel, mais elle reste là.",1],
      ["p5","peur","J'ai peur de perdre le contrôle ou de ne plus pouvoir me maîtriser.",1],
      ["p6","evit","J'évite cette situation ou cet objet autant que je le peux.",1],
      ["p7","evit","Je renonce à des projets ou à des déplacements à cause de cette peur.",1],
      ["p8","evit","J'organise mes journées pour ne pas y être confronté.",1],
      ["p9","evit","Quand je ne peux pas l'éviter, je cherche à m'en échapper vite.",1],
      ["p10","evit","Je peux rester un moment face à cette situation, même mal à l'aise.",0],
      ["p11","ret","Cette peur gêne ma vie de tous les jours (travail, famille, déplacements).",1],
      ["p12",'ret',{"base":"Cette peur gêne mon sport ou ma performance (déplacements, lieux, matériel).","cabinet":"Cette peur gêne mes projets ou mon activité.","coach":"Cette peur gêne mes projets ou mon activité."},1],
      ["p13","ret","J'en ai honte ou je préfère le cacher aux autres.",1],
      ["p14","ret","Cette peur me fait souffrir et je voudrais m'en débarrasser.",1],
      ["p15","ret","Mon entourage doit s'adapter à ma peur.",1],
      ["p16","mai","J'ai besoin d'un objet, d'une personne ou d'un rituel pour affronter la situation.",1],
      ["p17","mai","Cette peur a commencé après un événement précis dont je me souviens.",1],
      ["p18","mai","Face à la vue de sang, une piqûre ou une blessure, je me sens mal ou je risque de m'évanouir.",1],
      ["p19","mai","Je guette en permanence les signes de danger.",1],
      ["p20","mai","Je me sens prêt à m'exposer progressivement, avec un accompagnement.",0]
    ];
    var items=Q.map(function(r,i){
      var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Dans quelle mesure c'est vrai pour moi",low:"pas du tout",high:"tout à fait",dim:r[1]};
      if(r[3])it.inverted=true;
      if(r[0]==='p17'||r[0]==='p18'){it.unscored=true;delete it.dim;delete it.inverted}
      return it;
    });
    var D=[["peur","Intensité de la peur","Peur"],["evit","Évitement","Évitement"],["ret","Retentissement","Retentissement"],["mai","Maintien et ressources","Maintien"]];
    function by(its,id){var x=its.filter(function(i){return i.id===id})[0];return x?x.raw:null}
    TM.register({
      id:'phobie',
      title:{base:"Repérage d'une peur ou d'une phobie",cabinet:"Repérage d'une peur ou d'une phobie",coach:"Repérage d'une peur ou d'une phobie"},
      subtitle:"Situer une peur précise : intensité, évitement, retentissement",
      description:"Une peur précise (un lieu, un animal, un geste, une situation) : 20 affirmations pour situer l'intensité, l'évitement, le retentissement et ce qui l'entretient, puis deux questions écrites.",
      duration:"8 min",
      instructions:"Pense à une peur précise qui te gêne. Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = peu de gêne ; les affirmations formulées négativement sont déjà inversées. Repère pour l'entretien, jamais un diagnostic.",
      aiContext:"Fiche de repérage d'une peur précise : objet de la peur (texte), 20 affirmations de 1 à 5 en 4 dimensions (intensité de la peur, évitement, retentissement, maintien et ressources), 10 = peu de gêne (affirmations négatives inversées). Les items p17 (événement déclencheur) et p18 (réaction vagale) ne sont pas cotés. Hypothèses seulement : distinguer une peur intense sans évitement d'une peur évitée qui s'entretient, repérer ce qui vient d'un événement précis. Pas de diagnostic ; proposer une exposition graduée en première intention.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      alerts:function(its){
        var out=[];
        var vag=by(its,'p18'),evt=by(its,'p17');
        if(vag!=null&&vag>=4)out.push({text:"Réaction vagale possible (malaise ou évanouissement face au sang, aux piqûres ou aux blessures). Ne pas exposer debout ; envisager la tension appliquée ; avis médical si malaises répétés. Cette alerte n'est pas dans le compte rendu ni dans l'envoi à l'IA."});
        var a=its.filter(function(i){return (i.dim==='evit'||i.dim==='ret')&&i.norm!=null});
        if(a.length>=8){var m=a.reduce(function(s,i){return s+i.norm},0)/a.length;if(m<3.5)out.push({text:"Évitement et retentissement élevés (moyenne "+(Math.round(m*10)/10).toString().replace('.',',')+"/10). Peur très envahissante : situer avec un entretien clinique (phobie, trouble anxieux, traumatisme). Cet outil ne pose pas de diagnostic. Cette alerte n'est pas dans le compte rendu ni dans l'envoi à l'IA."})}
        if(evt!=null&&evt>=4)out.push({text:"Peur reliée à un événement précis : explorer un possible traumatisme avant toute exposition (EMDR, DSA). Cette alerte n'est pas dans le compte rendu ni dans l'envoi à l'IA."});
        return out;
      },
      readings:function(its){
        var out=[],vag=by(its,'p18');
        var peur=its.filter(function(i){return i.dim==='peur'&&i.norm!=null}),evit=its.filter(function(i){return i.dim==='evit'&&i.norm!=null});
        function mean(a){return a.length?a.reduce(function(s,i){return s+i.norm},0)/a.length:null}
        var mp=mean(peur),me=mean(evit);
        if(mp!=null&&me!=null){
          if(mp<=4&&me<=4)out.push({tone:'info',text:"Peur intense et évitement fort : la peur s'entretient par l'évitement. Piste : construire une hiérarchie de situations et commencer par un palier à environ 30-40 sur 100."});
          else if(mp<=4&&me>=6)out.push({tone:'info',text:"Peur intense mais peu d'évitement : la personne affronte malgré la peur. Piste : repérer les comportements de sécurité qui masquent l'apprentissage."});
          else if(mp>=6&&me<=4)out.push({tone:'info',text:"Peu de peur ressentie mais évitement fort : l'évitement est devenu une habitude. Piste : exposition progressive avec prédiction de ce qui pourrait arriver."});
        }
        if(vag!=null&&vag>=4)out.push({tone:'info',text:"Réaction vagale : tension appliquée (cycles de tension musculaire de 10 à 15 s) puis exposition en position assise ou allongée."});
        return out;
      },
      sections:[
        {id:'obj',title:"La peur",noNum:true,intro:"Décris-la simplement, sans nom propre. Tu peux laisser une case vide.",items:[
          {id:'p0',code:'0',label:"Objet de la peur",short:"Objet",unscored:true,noScale:true,textOptional:true,prompt:"De quelle peur s'agit-il ? (une situation, un lieu, un animal, un geste…)",hint:"Une peur à la fois : la plus gênante en ce moment."},
          {id:'p00',code:'00',label:"Depuis quand",short:"Depuis quand",unscored:true,noScale:true,textOptional:true,prompt:"Depuis quand, et dans quelles circonstances est-elle apparue ou a-t-elle augmenté ?",hint:"Une date, un événement, ou « depuis toujours »."}]},
        {id:'p1',title:'Affirmations',intro:"Indique dans quelle mesure chaque affirmation est vraie pour toi en ce moment : 1 = pas du tout, 5 = tout à fait.",items:items}
      ]
    });
  })();
