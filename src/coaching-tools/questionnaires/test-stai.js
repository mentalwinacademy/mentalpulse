  /* =====================================================================
     TEST : ANXIÉTÉ-TRAIT (20 affirmations, 1 à 4, 12 sports + cabinet, formulation générale « en général »). Test fourni par Darius.
     Réponses : 1 presque jamais, 2 parfois, 3 souvent, 4 presque toujours. Affirmations positives (pos = 1) cotées à l'envers pour le total d'anxiété
     (4 pour presque jamais) ; pour le score sur 10 de l'appli (10 = peu d'anxiété), ce sont les affirmations d'anxiété qui sont inversées.
     Total d'anxiété sur 80. Repères de son fichier selon la grille choisie (Hommes ou Femmes) : moyenne 39 / 47 ; élevée au-dessus de 51 / 61.
     Son fichier avait deux grilles de niveaux contradictoires (feuille Questionnaire et feuille Synthèse) et un seuil de surveillance sans distinction
     de grille : seule la première (3 niveaux) est reprise. Repères adultes : prudence pour un mineur. Pas de diagnostic, hypothèses à explorer en séance.
     Aucune source affichée à l'athlète.
     ===================================================================== */
  (function(){
    var FREQ=['presque jamais','parfois','souvent','presque toujours'];
    /* id, texte, pos (affirmation positive) */
    var Q=[
      ['s1',"Je me sens dans de bonnes dispositions",1],
      ['s2',"Je me sens nerveux(se) et agité(e)",0],
      ['s3',"Je suis content(e) de moi",1],
      ['s4',"Je voudrais être aussi heureux(se) que les autres semblent l'être",0],
      ['s5',"Je me sens un(e) raté(e)",0],
      ['s6',"Je me sens paisible",1],
      ['s7',"Je suis calme, détendu(e) et de sang froid",1],
      ['s8',"J'ai l'impression que les difficultés se multiplient à un point tel que je ne peux les surmonter",0],
      ['s9',"Je m'inquiète trop à propos de choses qui n'en valent pas la peine",0],
      ['s10',"Je suis heureux(se)",1],
      ['s11',"J'ai des pensées qui me tourmentent",0],
      ['s12',"Je manque de confiance en moi",0],
      ['s13',"Je suis sûr(e) de moi",1],
      ['s14',"Je prends facilement des décisions",1],
      ['s15',"Je ne me sens pas à la hauteur",0],
      ['s16',"Je suis content(e)",1],
      ['s17',"Des pensées sans importance me trottent dans la tête et me tracassent",0],
      ['s18',"Je ressens les contretemps si fortement que je ne peux les chasser de mon esprit",0],
      ['s19',"Je suis quelqu'un de calme",1],
      ['s20',"Je suis tendu(e) ou agité(e) dès que je réfléchis à mes soucis et problèmes actuels",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[1],hasText:false,scaleTitle:"En général, je me sens...",low:FREQ[0],high:FREQ[3]};if(!r[2])it.inverted=true;return it});
    var POS={};Q.forEach(function(r){POS[r[0]]=r[2]});
    var REF={h:{label:'Hommes',mean:39,high:51},f:{label:'Femmes',mean:47,high:61}};
    TM.register({
      id:'stai',
      title:"Anxiété-trait",
      subtitle:'Comment tu te sens en général',
      description:"20 affirmations sur la façon dont tu te sens en général : calme, inquiétude, confiance en toi.",
      duration:'5 min',
      instructions:"Lis chaque affirmation et choisis ce qui décrit le mieux ce que tu ressens EN GÉNÉRAL, pas seulement en ce moment : 1 = presque jamais, 2 = parfois, 3 = souvent, 4 = presque toujours. Il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:4},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      choice:{key:'grille',label:'Grille de lecture (repères adultes)',options:[['h','Hommes'],['f','Femmes']],hint:"Sert uniquement à situer le score par rapport aux repères de la grille."},
      thermometer:{label:'Comment te sens-tu en ce moment, globalement ?',min:0,max:10,low:'très mal',high:'excellent'},
      scoreNote:"10 = peu d'anxiété ; les affirmations positives (calme, confiance) comptent dans le bon sens. Repères de lecture : grille de Darius.",
      aiContext:"Questionnaire d'anxiété-trait de 20 affirmations (disposition générale, pas l'anxiété du moment), notées de 1 (presque jamais) à 4 (presque toujours). Le total d'anxiété sur 80 est situé par rapport à des repères selon la grille choisie (Hommes : moyenne 39, élevée au-dessus de 51 ; Femmes : moyenne 47, élevée au-dessus de 61), repères adultes de la grille du praticien, pas un outil validé ici. Chaque question est notée sur 10 avec 10 = peu d'anxiété. Formuler des hypothèses à explorer en séance, jamais un diagnostic. Si la lecture évoque une détresse, le signaler en premier.",
      readings:function(its,secs,se){
        var r=its.filter(function(i){return i.raw!==null&&i.raw!==undefined});
        if(r.length<its.length)return [];
        var tot=its.reduce(function(m,i){return m+(POS[i.id]?5-i.raw:i.raw)},0),g=REF[se&&se.grille],out=[];
        if(!g){out.push({tone:'info',card:{value:tot,max:80,unit:'/80',label:'grille de lecture à choisir',tone:'info',note:'Choisis la grille de lecture (Hommes ou Femmes) pour situer le score.',rows:[]},text:"Total d'anxiété : "+tot+"/80. Choisis la grille de lecture (Hommes ou Femmes) pour situer le score."});return out}
        var lv=tot>g.high?['warn',"anxiété élevée (au-dessus de "+g.high+")","À explorer en séance : orientation vers un professionnel de santé à envisager si cela se confirme. Travail possible : régulation émotionnelle, restructuration des pensées, détente."]:tot>g.mean?['info',"au-dessus de la moyenne (au-dessus de "+g.mean+")","Disposition anxieuse présente : préparer les situations de pression."]:['good',"dans la moyenne ou en dessous (jusqu'à "+g.mean+")","La disposition anxieuse n'est pas un frein majeur."];
        var kk=tot>g.high?2:tot>g.mean?1:0;
        out.push({tone:lv[0],card:TM.cardOf([[g.mean,'good','dans la moyenne',lv[2]],[g.high,'info','au-dessus de la moyenne',lv[2]],[80,'warn','anxiété élevée',lv[2]]],kk,tot,80,20,'/80 · grille '+g.label.toLowerCase()),text:"Total d'anxiété : "+tot+"/80, "+lv[1]+" pour la grille "+g.label.toLowerCase()+". "+lv[2]});
        if(se&&se.majeur===false)out.push({tone:'info',text:"Les repères de la grille sont ceux d'adultes : à interpréter avec prudence pour un mineur."});
        return out;
      },
      sections:[{id:'p1',title:'En général, je me sens...',intro:"Choisis ce qui décrit le mieux ce que tu ressens en général, de 1 (presque jamais) à 4 (presque toujours).",items:items}]
    });
  })();
