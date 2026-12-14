  /* =====================================================================
     TEST : FORCE MENTALE BRÈVE (BMSS, 5.12.124, demandé par Darius après la veille de décembre 2026).
     6 affirmations sur le mois écoulé, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord). Deux dimensions : faire face à l'échec (1 à 3)
     et faire face aux obstacles (4 à 6). Score = moyenne (globale et par dimension), de 1 à 7. Outil récent (prépublication du 31/10/2026,
     non relue par des pairs, validée surtout en sports de combat) : repère « À tester ». Traduction de travail de l'appli, À VALIDER par Darius.
     Athlètes, tous sports ; ni cabinet ni coach.
     ===================================================================== */
  (function(){
    var ST="1 = pas du tout d'accord, 2 = pas d'accord, 3 = plutôt pas d'accord, 4 = ni d'accord ni pas d'accord, 5 = plutôt d'accord, 6 = d'accord, 7 = tout à fait d'accord";
    var Q=[
      ['b1','ech',"Je me remets rapidement des moments difficiles."],
      ['b2','ech',"J'ai une grande capacité à rebondir face à l'adversité."],
      ['b3','ech',"Je suis résilient(e) et capable de me remettre vite des revers."],
      ['b4','obs',"Je vais au bout de ce que j'ai à faire, même quand je manque de motivation."],
      ['b5','obs',"Je suis déterminé(e) à atteindre mes objectifs et je n'abandonne pas facilement."],
      ['b6','obs',"Quand je rencontre des obstacles, je travaille dur pour les surmonter."]
    ];
    var items=Q.map(function(r,i){return {id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:ST,low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1],labelled:true}});
    var D=[['ech',"Faire face à l'échec",'Échec'],['obs','Faire face aux obstacles','Obstacles']];
    var F=function(n){return String(Math.round(n*100)/100).replace('.',',')};
    function mean(its,dim){var l=its.filter(function(i){return (!dim||i.dim===dim)&&typeof i.raw==='number'});return l.length?l.reduce(function(m,i){return m+i.raw},0)/l.length:null}
    TM.register({
      id:'bmss',
      not:['cabinet','coach'],
      title:"Force mentale brève (BMSS)",
      subtitle:"6 affirmations sur le mois écoulé",
      description:"6 affirmations sur ta force mentale ce dernier mois : rebondir après un échec, aller au bout malgré les obstacles.",
      duration:"1 min",
      instructions:"Pense au mois qui vient de passer. Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",
      scale:{min:1,max:7},
      thresholds:{strong:7,weak:4},
      scoreNote:"10 = force mentale élevée. Score de l'outil = moyenne des réponses, de 1 à 7.",
      aiContext:"Échelle brève de force mentale (BMSS) : 6 affirmations sur le mois écoulé, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord), en 2 dimensions : faire face à l'échec (se remettre vite, rebondir, résilience) et faire face aux obstacles (aller au bout sans motivation, détermination, travailler dur face aux obstacles). Score = moyenne de 1 à 7. Outil récent, validé surtout en sports de combat, sans norme publiée : lire par comparaison entre passations. Hypothèses à explorer, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      kit:{cotation:function(){return ['Notes de 1 (pas du tout d\'accord) à 7 (tout à fait d\'accord), aucune question inversée.','','**Score** : moyenne des 6 réponses, de 1 à 7. **Faire face à l\'échec** : moyenne des questions 1 à 3. **Faire face aux obstacles** : moyenne des questions 4 à 6.','','Pas de seuil publié : comparer d\'une passation à l\'autre.']}},
      readings:function(its){
        var m=mean(its),e=mean(its,'ech'),o=mean(its,'obs');if(m==null)return [];
        var out=[{tone:'info',text:"Score BMSS : "+F(m)+"/7 (faire face à l'échec "+(e==null?'-':F(e))+"/7, faire face aux obstacles "+(o==null?'-':F(o))+"/7). Outil sans norme publiée : comparer d'une passation à l'autre."}];
        if(e!=null&&o!=null&&Math.abs(e-o)>=1.5)out.push({tone:'info',text:e<o?"Va au bout malgré les obstacles, mais rebondit moins après un échec : piste du rapport à l'erreur et de la récupération après une défaite.":"Rebondit bien après un échec, mais tient moins quand la motivation manque : piste des routines et des objectifs de processus."});
        return out;
      },
      sections:[{id:'p1',title:'Le mois écoulé',intro:"Pense au mois qui vient de passer. Indique ton degré d'accord, de 1 (pas du tout d'accord) à 7 (tout à fait d'accord).",items:items}]
    });
  })();
