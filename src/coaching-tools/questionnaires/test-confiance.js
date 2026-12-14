  /* =====================================================================
     TEST : INVENTAIRE DE LA CONFIANCE (calibrage de la confiance). Test fourni par Darius (inventaire de confiance en soi, 11 aptitudes).
     Pour chaque aptitude, l'athlète répartit son temps sur la période écoulée entre trois états : pas assez confiant, confiant, trop confiant
     (total = 100 %). Type de réponse `split` : la note de l'aptitude = la part de temps « confiant » (0 à 100, ramenée sur 10) ; elle n'existe
     que si le total fait 100. Sa feuille ne donnait pas de clé de cotation : seuils de l'appli (7 / 4) ; lecture croisée quand « pas assez » ou
     « trop » atteint 30 % du temps (seuil de l'appli). Regroupement en 3 blocs proposé par l'appli (validé : « ok pour moi »).
     « compétition » -> {{cadre}}, « mon entraîneur » -> {{coach}} ; « revenir en arrière ? » (ambigu) reformulé « rebondir après une erreur ou
     un passage difficile » ; cabinet : variantes écrites par l'appli (à relire). Pas de score global, pas de diagnostic.
     ===================================================================== */
  (function(){
    var PARTS=['Pas assez confiant(e)','Confiant(e)','Trop confiant(e)'];
    /* id, bloc, texte, texte cabinet (ou null), libellé court */
    var Q=[
      ['c1','tec',"Mon aptitude à être juste tactiquement","Mon aptitude à faire des choix justes","Justesse tactique"],
      ['c2','tec',"Mon aptitude à prendre des décisions importantes pendant {{cadre}}","Mon aptitude à prendre des décisions importantes dans les situations à enjeu","Décisions importantes"],
      ['c3','tec',"Mon aptitude à être juste techniquement","Mon aptitude à bien exécuter ce que j'ai à faire","Justesse technique"],
      ['c4','men',"Mon aptitude à me concentrer",null,"Concentration"],
      ['c5','men',"Mon aptitude à m'exprimer pleinement sous pression",null,"Expression sous pression"],
      ['c6','men',"Mon aptitude à contrôler mes émotions pendant {{cadre}}","Mon aptitude à contrôler mes émotions dans les situations à enjeu","Contrôle des émotions"],
      ['c7','men',"Mon aptitude à rebondir après une erreur ou un passage difficile",null,"Rebond"],
      ['c8','eng',"Mon aptitude à fournir l'effort requis pour réussir",null,"Effort"],
      ['c9','eng',"Ma condition physique",null,"Condition physique"],
      ['c10','eng',"Mon aptitude à m'entraîner","Mon aptitude à me mettre au travail régulièrement","Entraînement"],
      ['c11','eng',"Mon aptitude à entretenir une bonne relation avec {{coach}}",null,"Relation avec l'encadrement"]
    ];
    function mk(r,i){
      var it={id:r[0],code:String(i+1),label:r[4],short:r[4],prompt:r[3]?{base:r[2],cabinet:r[3], coach: r[3]}:r[2],hasText:false,split:PARTS};
      return it;
    }
    var S=[['tec','Technique et tactique'],['men','Mental sous pression'],['eng','Engagement et entourage']];
    var n=0;
    TM.register({
      id:'confiance',
      title:"Inventaire de la confiance",
      subtitle:"Ta confiance sur la période écoulée, aptitude par aptitude",
      description:"11 aptitudes : pendant quelle part de ton temps as-tu été pas assez, assez ou trop confiant ?",
      duration:'8 min',
      instructions:{base:"Pense à la période écoulée (la saison ou depuis le dernier bilan). Pour chaque aptitude, indique en pourcentage la part de ton temps où tu as été pas assez confiant, confiant, puis trop confiant. Le total doit faire 100 %.",
        cabinet:"Pense à la période écoulée (depuis le dernier bilan). Pour chaque aptitude, indique en pourcentage la part de ton temps où tu as été pas assez confiant, confiant, puis trop confiant. Le total doit faire 100 %.", coach: "Pense à la période écoulée (depuis le dernier bilan). Pour chaque aptitude, indique en pourcentage la part de ton temps où tu as été pas assez confiant, confiant, puis trop confiant. Le total doit faire 100 %."},
      scale:{min:0,max:100},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"Note = part du temps passée dans l'état « confiant » (100 % = 10/10). Les seuils sont ceux de l'application.",
      aiContext:"Inventaire de confiance : 11 aptitudes, pour chacune l'athlète répartit son temps sur la période écoulée entre pas assez confiant, confiant, trop confiant (total 100 %). La note de chaque aptitude est la part de temps « confiant » ramenée sur 10. Une part élevée de « trop confiant » signale un excès de confiance (risque de relâchement ou de prise de risque), une part élevée de « pas assez » un manque de confiance. Les seuils sont ceux de l'application (lecture croisée à partir de 30 %), pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      readings:function(items,sections,session){
        var out=[],low=[],high=[],ans=(session&&session.answers)||{};
        items.forEach(function(it){
          var p=(ans[it.id]||{}).parts;
          if(!p||p[0]+p[1]+p[2]!==100)return;
          if(p[0]>=30)low.push(it.label+' ('+p[0]+' %)');
          if(p[2]>=30)high.push(it.label+' ('+p[2]+' %)');
        });
        if(low.length)out.push({tone:'info',text:"Manque de confiance au moins 30 % du temps : "+low.join(', ')+". À explorer : ce qui fait baisser la confiance et ce qui la rétablit."});
        if(high.length)out.push({tone:'info',text:"Excès de confiance au moins 30 % du temps : "+high.join(', ')+". À explorer : relâchement, prise de risque, écart entre l'image de soi et les résultats."});
        return out;
      },
      sections:S.map(function(s){return {id:s[0],title:s[1],intro:"Pour chaque aptitude : pendant quelle part de ton temps as-tu été dans chacun de ces trois états ? Le total doit faire 100 %.",items:Q.filter(function(r){return r[1]===s[0]}).map(function(r){return mk(r,Q.indexOf(r))})}})
    });
  })();
