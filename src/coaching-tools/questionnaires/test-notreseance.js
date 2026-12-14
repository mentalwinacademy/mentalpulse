  /* =====================================================================
     TEST : NOTRE SÉANCE (5.12.124, veille de décembre 2026) : trois questions notées de 0 à 10 sur l'alliance d'une séance de mentorat,
     remplies par le coach accompagné juste après la séance. Mêmes questions que le début de « Après la séance » (athlètes et clients).
     Formulation propre à l'appli, niveau « À tester ». Réservé à l'espace Mentorat (only coach). Suivi d'une séance à l'autre par l'évolution.
     ===================================================================== */
  (function(){
    var ST="De 0 (pas du tout) à 10 (tout à fait)";
    var Q=[["ns1","Nous avons travaillé sur ce qui était important pour moi."],["ns2","La façon de travailler aujourd'hui m'a convenu."],["ns3","Je me suis senti(e) écouté(e) et respecté(e)."]];
    var items=Q.map(function(r,i){return {id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[1],hasText:false,scaleTitle:ST,low:'pas du tout',high:'tout à fait',dim:'sea'}});
    TM.register({
      id:'notreseance',
      only:['coach'],
      title:"Notre séance",
      subtitle:"Trois notes juste après la séance",
      description:"Trois questions notées de 0 à 10, juste après une séance : avons-nous travaillé sur ce qui comptait pour toi, la façon de travailler t'a-t-elle convenu, t'es-tu senti écouté et respecté.",
      duration:"1 min",
      instructions:"Juste après la séance, donne une note de 0 (pas du tout) à 10 (tout à fait) à chaque affirmation. Sois franc : tes réponses servent à ajuster le travail.",
      scale:{min:0,max:10},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = alliance solide sur la séance. À suivre d'une séance à l'autre.",
      aiContext:"Retour bref du coach accompagné après une séance de mentorat : trois notes de 0 à 10 (travail sur ce qui comptait pour lui, façon de travailler, écoute et respect). C'est un retour sur le travail du praticien : le lire comme une information pour ajuster, sans se défendre.",
      dimensions:[{id:'sea',title:'Notre séance',short:'Séance'}],
      readings:function(its){var l=its.filter(function(i){return typeof i.raw==='number'&&!i.unscored});if(l.length<3)return [];var lo=l.filter(function(i){return i.raw<=6});return lo.length?[{tone:'warn',text:"À reprendre au début de la prochaine séance : "+lo.map(function(i){return 'question '+i.code+' ('+i.raw+'/10)'}).join(', ')+"."}]:[{tone:'good',text:"Alliance de la séance solide (les trois notes sont à 7 ou plus)."}]},
      sections:[{id:'p1',title:'Notre séance',intro:"Donne une note de 0 (pas du tout) à 10 (tout à fait).",items:items},
        {id:'w1',noNum:true,noCR:true,title:'Si tu veux',intro:"Une phrase suffit. Tu peux laisser vide.",items:[{id:'nsw',code:'W1',label:'Pour la prochaine fois',short:'Prochaine fois',prompt:"Une chose à changer ou à garder pour la prochaine séance.",unscored:true,noScale:true,textOptional:true,textPlaceholder:'Ta réponse…'}]}]
    });
  })();
