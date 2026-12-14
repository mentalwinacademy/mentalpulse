  /* =====================================================================
     TEST : COLÈRE ET FRUSTRATION EN JEU (20 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius (audit des problématiques de la trame, 25/10/2026). Convention : 10 = bien (peu de montée, peu d'expression visible, bonne reprise en main, bonne réparation). Colère = émotion normale ; le test ne juge pas la personne. Recoupe en partie « Mes réactions dans l'effort et la relation » (mesreactions) et « Anxiété avant l'échéance » (anxetat) : ici seule la colère et la frustration en action sont lues. Niveau « À tester », à relire par Darius.
     ===================================================================== */
  (function(){
    /* id, dimension, texte, 1 = formulation négative (inversée) */
    var Q=[
      ["c1","dec","Je m'énerve vite quand {{cadre}} ne se passe pas comme prévu.",1],
      ["c2","dec","Une décision que je juge injuste (arbitrage, choix de {{coach}}, résultat) me met hors de moi.",1],
      ["c3","dec","Quand je rate une action facile, la colère monte tout de suite.",1],
      ["c4","dec","Les provocations ou les remarques des autres me touchent facilement.",1],
      ["c5","dec","Je sens venir la colère dans mon corps avant qu'elle n'éclate (chaleur, mâchoire, poings, souffle).",0],
      ["c6","exp","Ma colère se voit : gestes, cris, objet jeté, grimace.",1],
      ["c7","exp","Il m'arrive de dire des mots que je regrette ensuite.",1],
      ["c8","exp","Il m'arrive d'avoir un geste brusque ou trop dur envers un autre ou envers du matériel.",1],
      ["c9","exp","Je boude ou je me ferme quand je suis frustré.",1],
      ["c10","exp","Ma colère détériore l'ambiance autour de moi.",1],
      ["c11","rep","Je sais faire une pause de quelques secondes avant de réagir.",0],
      ["c12","rep","J'ai un geste, un mot ou une respiration qui m'aide à redescendre.",0],
      ["c13","rep","Je peux garder ma colère pour l'utiliser dans l'effort plutôt que contre quelqu'un.",0],
      ["c14","rep","Même énervé, je reste capable de penser à l'action suivante.",0],
      ["c15","rep","Je repère assez tôt les situations qui me mettent en colère pour m'y préparer.",0],
      ["c16","apr","Après un accès de colère, je reste agacé longtemps.",1],
      ["c17","apr","Je repense longtemps à ce qui m'a énervé.",1],
      ["c18","apr","Je sais m'excuser ou réparer quand j'ai dépassé les bornes.",0],
      ["c19","apr","Je parviens à retrouver mon jeu quelques minutes après une montée de colère.",0],
      ["c20","apr","Je peux parler de ce qui m'a mis en colère sans me justifier ni accuser.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["dec","Ce qui déclenche la colère","Déclencheurs"],["exp","Ce qui se voit","Expression"],["rep","Reprendre la main sur le moment","Reprise en main"],["apr","Réparer et retrouver son jeu","Après coup"]];
    TM.register({
      id:"colere",
      title:"Colère et frustration en jeu",
      subtitle:"Déclencheurs, expression, reprise en main, retour au jeu",
      description:"20 affirmations sur ta façon de vivre la colère et la frustration quand tu agis ou joues : ce qui la déclenche, ce qui se voit, comment tu reprends la main et comment tu retrouves ton jeu ensuite.",
      duration:"6 min",
      instructions:"Pense aux derniers mois. Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord). La colère est une émotion normale : il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      not:['cabinet'],
      scoreNote:"10 = bien (peu de montée, peu d'expression, bonne reprise en main) ; les affirmations formulées négativement sont déjà inversées. Repères de l'application, pas d'un outil validé.",
      aiContext:"Affirmations sur la colère et la frustration en action, notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 4 dimensions : ce qui déclenche la colère, ce qui se voit (expression), reprendre la main sur le moment, réparer et retrouver son jeu. 10 = bien (affirmations négatives inversées). La colère est une émotion normale ; ne jamais étiqueter la personne comme « colérique » ni parler de trouble. Les seuils sont ceux de l'application. Hypothèses à explorer, jamais un diagnostic. Si des gestes violents envers autrui sont décrits, le dire au praticien.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.dec!=null&&g.dec<4&&g.rep!=null&&g.rep<5)out.push({tone:'warn',text:"Colère facile à déclencher et peu d'outils pour redescendre : commencer par un geste ou un mot de reprise en main (pause, respiration longue, plan « si… alors… »), à répéter à froid."});
        if(g.exp!=null&&g.exp<4)out.push({tone:'warn',text:"La colère se voit nettement et pèse sur l'entourage : explorer ce que la personne cherche à protéger ou à exprimer, et ce qu'elle voudrait faire autrement. Pas de jugement sur la personne."});
        if(g.rep!=null&&g.rep>=7&&g.apr!=null&&g.apr<5)out.push({tone:'info',text:"Bonne reprise en main sur le moment mais retour au jeu ou réparation plus difficile : travailler la clôture (réparer, parler sans accuser, retrouver une première action simple)."});
        return out;
      },
      sections:[{id:'c1',title:'Questions',intro:"Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
