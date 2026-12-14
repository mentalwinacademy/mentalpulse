  /* =====================================================================
     TEST : TÉNACITÉ MENTALE (MTQ10, 5.12.124, demandé par Darius après la veille de décembre 2026).
     10 affirmations, de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), une seule dimension. Questions 2, 3, 6 et 7 inversées.
     Total de 10 à 50 et moyenne de 1 à 5 (sur les réponses inversées). Repères adolescents de la version aMTQ10 (élèves britanniques) :
     moyenne 2,5 ≈ rang 14, 3,0 ≈ rang 37, 4,0 ≈ rang 88. Pas de repère adulte ici. Traduction de travail de l'appli, À VALIDER par Darius.
     Athlètes et cabinet ; pas le coach.
     ===================================================================== */
  (function(){
    var ST="1 = pas du tout d'accord, 2 = pas d'accord, 3 = ni d'accord ni pas d'accord, 4 = d'accord, 5 = tout à fait d'accord";
    var Q=[
      ['m1',"Même sous une forte pression, je reste généralement calme."],
      ['m2',"J'ai tendance à m'inquiéter des choses bien avant qu'elles n'arrivent.",1],
      ['m3',"J'ai souvent du mal à trouver de l'enthousiasme pour ce que j'ai à faire.",1],
      ['m4',"En général, je fais bien face aux problèmes qui se présentent."],
      ['m5',"En général, je sens que je suis une personne qui a de la valeur."],
      ['m6',"Quand j'ai plusieurs choses à faire en même temps, je ne sais pas par où commencer.",1],
      ['m7',"Quand je fais une erreur, elle m'inquiète souvent pendant plusieurs jours.",1],
      ['m8',"En général, j'ai le sentiment de garder le contrôle."],
      ['m9',"En général, je suis capable de réagir vite quand il se passe quelque chose d'imprévu."],
      ['m10',"En général, je vois le bon côté des choses."]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[1],hasText:false,scaleTitle:ST,low:"pas du tout d'accord",high:"tout à fait d'accord",labelled:true};if(r[2])it.inverted=true;return it});
    var F=function(n){return String(Math.round(n*100)/100).replace('.',',')};
    /* Rang approché chez des élèves (aMTQ10) par interpolation entre les trois repères connus. */
    var REF=[[2.5,14],[3.0,37],[4.0,88]];
    function rank(m){if(m<REF[0][0])return 'sous le rang 14';if(m>REF[2][0])return 'au-dessus du rang 88';for(var i=0;i<REF.length-1;i++){var a=REF[i],b=REF[i+1];if(m>=a[0]&&m<=b[0])return 'environ au rang '+Math.round(a[1]+(b[1]-a[1])*(m-a[0])/(b[0]-a[0]))}return ''}
    var BANDS=[[24,'warn','moyenne sous 2,5',"Ténacité perçue basse : à explorer (pression, inquiétude anticipée, rapport à l'erreur)."],[29,'info','moyenne de 2,5 à 2,9',"Ténacité perçue moyenne basse."],[39,'info','moyenne de 3 à 3,9',"Ténacité perçue dans la moyenne."],[50,'good','moyenne de 4 et plus',"Ténacité perçue élevée : vérifier la cohérence avec ce qui est dit en séance."]];
    TM.register({
      id:'mtq10',
      not:['coach'],
      title:"Ténacité mentale (MTQ10)",
      subtitle:"10 affirmations, une minute ou deux",
      description:"10 affirmations sur la ténacité mentale : calme sous pression, inquiétude, enthousiasme, contrôle, réaction à l'imprévu, regard sur soi.",
      duration:"2 min",
      instructions:"Indique ton degré d'accord avec chaque affirmation : 1 = pas du tout d'accord, 2 = pas d'accord, 3 = ni d'accord ni pas d'accord, 4 = d'accord, 5 = tout à fait d'accord.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      scoreNote:"10 = ténacité élevée ; les questions 2, 3, 6 et 7 sont déjà inversées. Total de 10 à 50 et moyenne de 1 à 5.",
      aiContext:"Questionnaire court de ténacité mentale (MTQ10) : 10 affirmations de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), une seule dimension, questions 2, 3, 6 et 7 inversées (inquiétude anticipée, manque d'enthousiasme, ne pas savoir par où commencer, erreur qui inquiète plusieurs jours). Total de 10 à 50, moyenne de 1 à 5. Les repères connus sont ceux d'élèves adolescents (moyenne 2,5 ≈ rang 14, 3 ≈ rang 37, 4 ≈ rang 88). Hypothèses à explorer en séance, jamais un diagnostic ni une étiquette.",
      kit:{cotation:function(){return ['Notes de 1 (pas du tout d\'accord) à 5 (tout à fait d\'accord).','','**Questions à inverser** : 2, 3, 6 et 7 (note retenue = 6 - réponse).','','**Total** : somme des 10 notes retenues, de 10 à 50. **Moyenne** : total divisé par 10.','','**Repères adolescents** (élèves) : moyenne 2,5 ≈ rang 14 ; 3,0 ≈ rang 37 ; 4,0 ≈ rang 88. Pas de repère adulte publié ici.']}},
      readings:function(its){
        if(!its.every(function(i){return typeof i.eff==='number'}))return [];
        var tot=its.reduce(function(m,i){return m+i.eff},0),m=tot/10,k=tot<=24?0:tot<=29?1:tot<=39?2:3,b=BANDS[k];
        return [{tone:b[1],card:TM.cardOf(BANDS,k,tot,50,10),text:"Total : "+tot+"/50, moyenne "+F(m)+"/5. "+b[3]},
          {tone:'info',text:"Repère adolescents (élèves) : moyenne "+F(m)+", "+rank(m)+". Repère indicatif, à ne pas appliquer tel quel à un adulte."}];
      },
      sections:[{id:'p1',title:'Affirmations',intro:"Indique ton degré d'accord avec chaque affirmation, de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
