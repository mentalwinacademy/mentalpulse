  /* =====================================================================
     TEST : ÉTATS DE PERFORMANCE (FLOW) (20 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius ; inspiré des dimensions classiques du flow, sans reprendre les items d'un outil validé. À remplir après une expérience précise. Pas de score global. Cabinet : « compétition ou entraînement » reste valable pour une situation importante.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["fl1","abs","J'étais totalement absorbé par ce que je faisais.",0],
      ["fl2","abs","Je ne pensais plus à moi ni au regard des autres.",0],
      ["fl3","abs","Je perdais la notion du temps.",0],
      ["fl4","abs","Mon attention était entièrement sur l'action en cours.",0],
      ["fl5","abs","Des pensées parasites m'ont sorti de ce que je faisais.",1],
      ["fl6","cla","Je savais exactement ce que je devais faire à chaque instant.",0],
      ["fl7","cla","Je voyais tout de suite si ce que je faisais fonctionnait.",0],
      ["fl8","cla","Mes objectifs étaient clairs.",0],
      ["fl9","cla","Je sentais le bon rythme dans mon action.",0],
      ["fl10","con","Je me sentais en contrôle de ce que je faisais.",0],
      ["fl11","con","Mes gestes semblaient venir tout seuls.",0],
      ["fl12","con","Le niveau de difficulté était à ma mesure.",0],
      ["fl13","con","Je n'avais pas peur de rater.",0],
      ["fl14","con","J'ai senti que la situation me dépassait.",1],
      ["fl15","pla","Je prenais un vrai plaisir à ce que je vivais.",0],
      ["fl16","pla","J'aurais voulu que cela dure.",0],
      ["fl17","pla","Je me sentais pleinement moi-même.",0],
      ["fl18","pla","Cette expérience avait du sens pour moi.",0],
      ["fl19","pla","Je me sentais plein d'énergie.",0],
      ["fl20","pla","À la fin, j'étais fier de ce que j'avais vécu.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Pendant cette expérience",low:"presque jamais",high:"presque toujours",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["abs", "Absorption", "Absorption"], ["cla", "Clarté et rythme", "Clarté"], ["con", "Contrôle et confiance", "Contrôle"], ["pla", "Plaisir et sens", "Plaisir"]];
    TM.register({
      id:"flow",
      title:"États de performance (flow)",
      subtitle:"Absorption, clarté, contrôle, plaisir",
      description:"20 affirmations sur ta dernière expérience : absorption, clarté, contrôle, plaisir. À remplir après une compétition ou un entraînement.",
      duration:"5 min",
      instructions:"Pense à ta dernière expérience importante : {{cadre}} ou un entraînement. Indique à quelle fréquence chaque affirmation était vraie pendant cette expérience : de 1 (presque jamais) à 5 (presque toujours).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Affirmations sur une expérience récente (compétition ou entraînement), notées de 1 (presque jamais) à 5 (presque toujours), en 4 dimensions : absorption, clarté et rythme, contrôle et confiance, plaisir et sens. 10 = état proche du flow (affirmations négatives inversées). Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance : conditions qui favorisent ou empêchent cet état.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        var by={};items.forEach(function(i){by[i.id]=i});
        var fd=by.fd&&by.fd.raw,fc=by.fc&&by.fc.raw;
        if(fd!=null&&fc!=null){var e=fd-fc;
          out.push({tone:Math.abs(e)>=3?'warn':'info',text:'Défi perçu '+fd+'/10, compétence perçue '+fc+'/10 : '+(e>=3?"le défi dépassait nettement les ressources (risque d'anxiété plutôt que de flow).":e<=-3?"les ressources dépassaient nettement le défi (risque d'ennui, de routine).":"défi et compétence proches : conditions favorables au flow.")});}
        if(g.abs!=null&&g.abs<4&&g.cla!=null&&g.cla>=7)out.push({tone:'info',text:"Clarté bonne mais absorption faible : l'attention est dérangée par des pensées parasites plus que par le manque de repères."});
        if(g.con!=null&&g.con<4&&g.pla!=null&&g.pla>=7)out.push({tone:'info',text:"Plaisir présent mais contrôle faible : possible écart entre défi et ressources (trop difficile)."});
        return out;
      },
      sections:[{id:'ctx',noNum:true,title:"L'expérience décrite",intro:"Pour pouvoir comparer plusieurs passations, indique de quelle expérience tu parles.",items:[
        {id:'fx',code:'0',label:'Expérience décrite',short:'Expérience',unscored:true,noScale:true,textOptional:true,prompt:"De quelle expérience parles-tu : {{cadre}} ou entraînement (date, lieu, enjeu) ?",textPlaceholder:'Ta réponse…'}]},
        {id:'p1',title:'Questions',intro:"Pense à ta dernière expérience importante : {{cadre}} ou un entraînement. Indique à quelle fréquence chaque affirmation était vraie pendant cette expérience : de 1 (presque jamais) à 5 (presque toujours).",items:items},
        {id:'fdc',noNum:true,title:"Défi et compétence",intro:"Deux notes de 0 à 10 sur cette même expérience (non comptées dans les dimensions).",items:[
        {id:'fd',code:'21',label:'Difficulté perçue',short:'Défi',unscored:true,hasText:false,scale:{min:0,max:10,raw:true},prompt:"La difficulté de ce que j'avais à faire",scaleTitle:'Difficulté perçue',low:'très facile',high:'très difficile'},
        {id:'fc',code:'22',label:'Compétence perçue',short:'Compétence',unscored:true,hasText:false,scale:{min:0,max:10,raw:true},prompt:"Mes ressources pour y faire face",scaleTitle:'Compétence perçue',low:'très insuffisantes',high:'très solides'}]}]
    });
  })();
