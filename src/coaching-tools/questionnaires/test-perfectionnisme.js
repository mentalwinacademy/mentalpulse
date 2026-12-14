  /* =====================================================================
     TEST : PERFECTIONNISME (20 affirmations, 4 dimensions, 1 à 5). Questionnaire de formulation propre à l'appli (pas un questionnaire validé), écrit à la demande de Darius. Convention : 10 = rapport sain (exigence souple, peu de peur de l'erreur, peu de doute, peu de pression perçue). Lecture croisée : peur de l'erreur forte avec pression perçue forte.
     ===================================================================== */
  (function(){
    /* id, dimension, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ["p1","exi","Je me fixe des objectifs élevés tout en les gardant atteignables.",0],
      ["p2","exi","Je sais être exigeant avec moi-même sans me dévaloriser.",0],
      ["p3","exi","Je peux être satisfait d'une bonne performance même imparfaite.",0],
      ["p4","exi","Je tire de la fierté de mes progrès, pas seulement des résultats.",0],
      ["p5","peu","J'ai peur de faire des erreurs devant les autres.",1],
      ["p6","peu","Une erreur me gâche le reste de {{cadre}}.",1],
      ["p7","peu","Je me critique durement quand je rate quelque chose.",1],
      ["p8","peu","Si je ne suis pas parfait, j'ai l'impression d'avoir échoué.",1],
      ["p9","peu","Je repense longtemps à mes erreurs.",1],
      ["p10","peu","Je peux admettre mes erreurs sans honte.",0],
      ["p11","dou","Même quand j'ai bien fait, je doute d'avoir fait assez bien.",1],
      ["p12","dou","Je revérifie ou je refais plusieurs fois par crainte de mal faire.",1],
      ["p13","dou","Je me sens rarement satisfait de ce que j'ai accompli.",1],
      ["p14","dou","Je remets à plus tard par peur de ne pas être à la hauteur.",1],
      ["p15","pre","J'ai le sentiment que les autres attendent de moi la perfection.",1],
      ["p16","pre","Je crains de décevoir {{coach}} ou mes proches si je fais des erreurs.",1],
      ["p17","pre","Mon entourage ne me reconnaît que quand je réussis.",1],
      ["p18","pre","Je me compare sans cesse aux autres.",1],
      ["p19","pre","Je me sens soutenu même quand je fais des erreurs.",0],
      ["p20","pre","Mes proches acceptent que je ne sois pas parfait.",0],
      /* 5.12.121 : dimension « Standards élevés » tirée du repérage fourni par Darius (items 1, 5, 9, 13), versions sport et générique ; ni bonne ni mauvaise en soi */
      ["p21","sta",{base:"Je me fixe des objectifs très élevés dans mon sport.",cabinet:"Je me fixe des objectifs très élevés dans ce que je fais.",coach:"Je me fixe des objectifs très élevés dans ce que je fais."},0],
      ["p22","sta",{base:"Je veux toujours faire mieux que ce que {{coach}} attend.",cabinet:"Je veux toujours faire mieux que ce qui est attendu.",coach:"Je veux toujours faire mieux que ce qui est attendu."},0],
      ["p23","sta",{base:"Je ne suis satisfait(e) que d'une performance excellente.",cabinet:"Je ne suis satisfait(e) que d'un résultat excellent.",coach:"Je ne suis satisfait(e) que d'un résultat excellent."},0],
      ["p24","sta",{base:"J'attache beaucoup d'importance à la qualité de mon geste et de mon entraînement.",cabinet:"J'attache beaucoup d'importance à la qualité de ce que je fais.",coach:"J'attache beaucoup d'importance à la qualité de ce que je fais."},0]
    ];
    /* Profil standards × préoccupations (grille de Darius) : S = somme des items p21 à p24 (4 à 20, haut dès 14) ; P = préoccupations des items p5 à p20 (peur de l'erreur, doute, pression perçue), ramenées sur 12 à 60 (haut dès 36, bas jusqu'à 28). Seuils indicatifs. */
    var SUJ={p6:"erreur qui gâche la suite",p7:"autocritique",p9:"ruminations",p11:"doute",p14:"évitement",p16:"peur de décevoir",p17:"reconnaissance conditionnelle"};
    function ctxSp(){try{var e=document.getElementById('f-sport');var v=e&&e.value;return v!=='cabinet'&&v!=='coach'}catch(x){return true}}
    function prof(its){
      var by={};its.forEach(function(i){by[i.id]=i});
      function raw(id){var i=by[id];return i&&i.raw!=null&&i.raw!==''?Number(i.raw):null}
      var S=0,sOk=true;['p21','p22','p23','p24'].forEach(function(id){var r=raw(id);if(r==null)sOk=false;else S+=r});
      function pre(id){var r=raw(id),q=Q.filter(function(x){return x[0]===id})[0];if(r==null)return null;return q[3]?r:6-r}
      function mean(ids){var v=ids.map(pre).filter(function(x){return x!=null});return v.length===ids.length?v.reduce(function(a,b){return a+b},0)/v.length:null}
      var all=[];for(var k=5;k<=20;k++)all.push('p'+k);
      return {S:sOk?S:null,P:mean(all),E:mean(['p5','p6','p8','p10','p11','p12','p13','p14']),A:mean(['p15','p16','p17','p18','p19','p20']),R:mean(['p7','p9']),raw:raw};
    }
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:"pas du tout d'accord",high:"tout à fait d'accord",dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[["exi", "Exigence saine", "Exigence"], ["peu", "Rapport à l'erreur", "Erreur"], ["dou", "Doute sur ses actions", "Doute"], ["pre", "Pression perçue des autres", "Pression"], ["sta", "Standards élevés", "Standards"]];
    TM.register({
      id:"perfectionnisme",
      title:"Perfectionnisme",
      subtitle:"Exigence, peur de l'erreur, doute, pression perçue, standards",
      description:"24 affirmations sur ton rapport à l'exigence et à l'erreur : exigence saine, peur de l'erreur, doute, pression perçue des autres, niveau de tes standards.",
      duration:"7 min",
      instructions:"Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien pour les quatre premières dimensions (affirmations négatives inversées) ; « Standards élevés » : 10 = standards très élevés, ni bon ni mauvais en soi, à lire avec les préoccupations.",
      aiContext:"Affirmations sur le perfectionnisme, notées de 1 (pas du tout d'accord) à 5 (tout à fait d'accord), en 4 dimensions : exigence saine (standards élevés mais souples), rapport à l'erreur (peur et rumination), doute sur ses actions, pression perçue des autres, plus une dimension « Standards élevés » (10 = standards très élevés, ni bon ni mauvais en soi). 10 = rapport sain pour les quatre premières (affirmations négatives inversées). Le profil croise standards et préoccupations (peur de l'erreur, doute, pression perçue) : adaptatif (standards hauts, préoccupations basses), inadapté (les deux hauts), peur de l'erreur sans standards, peu perfectionniste. Un score élevé n'indique pas un manque d'exigence mais une exigence souple. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      readings:function(items,sections){
        var g={};sections.forEach(function(s){g[s.id]=s.mean});
        var out=[];
        if(g.peu!=null&&g.peu<4&&g.pre!=null&&g.pre<4)out.push({tone:'warn',text:"Peur de l'erreur forte avec une pression perçue forte : à explorer (d'où vient l'attente perçue, ce qui est réellement exigé et ce qui est supposé)."});
        if(g.exi!=null&&g.exi>=7&&g.peu!=null&&g.peu<4)out.push({tone:'info',text:"Exigence saine mais peur de l'erreur forte : l'exigence est là, c'est la façon de vivre l'erreur qui pèse."});
        var f=prof(items),sp=ctxSp();
        if(f.S!=null&&f.P!=null){
          var P60=Math.round(f.P*12),sh=f.S>=14,ph=P60>=36,lvS=f.S<=9?'bas':(f.S<=13?'moyen':'haut'),lvP=P60<=28?'basses':(P60<=35?'moyennes':'hautes');
          var pr=sh&&!ph?["Perfectionnisme adaptatif","exigeant et serein, il tire de l'énergie de l'excellence. Ne pas chercher à « soigner » : soutenir, surveiller seulement la charge."]
            :sh&&ph?["Perfectionnisme inadapté","exigeant et sous pression : risque d'épuisement, de procrastination, de blessures ou de surentraînement. Travailler le rapport à l'erreur, le « suffisamment bien », la valeur personnelle indépendante du résultat."]
            :!sh&&ph?["Peur de l'erreur sans standards","pas de goût particulier pour l'excellence mais forte crainte de mal faire ou de décevoir ; souvent anxiété, confiance basse. Travailler l'estime de soi et la sécurité psychologique."]
            :["Peu perfectionniste","pas de signe notable. Si la personne manque d'exigence, explorer le sens et la motivation."];
          out.push({tone:sh&&ph?'warn':'info',text:"Profil standards × préoccupations : "+pr[0]+" (standards "+f.S+"/20, "+lvS+" ; préoccupations "+P60+"/60, "+lvP+") : "+pr[1]+" Seuils indicatifs."});
          if(sh&&ph){out.push({tone:'warn',text:"Exigence élevée et préoccupations élevées : compléter par les tests d'épuisement et de workaholisme."});if(sp)out.push({tone:'info',text:"Chez un sportif, vérifier aussi la charge d'entraînement et le sommeil."})}
          var T=window.TM_TRAVAIL,pe=null,mo=null;try{if(T){pe=T.pe();mo=T.mo()}}catch(e){}
          if(sh&&ph&&pe&&pe.T.C>=T.TH.pe.traitHaut&&pe.T.N>=T.TH.pe.traitHaut)out.push({tone:'warn',text:"Avec le profil de personnalité (conscience et névrosisme hauts) : terrain connu d'épuisement."});
          var mvI=(function(){try{var x=tmSorted('motivation').filter(function(z){return !z.deleted&&z.answers}).pop();if(!x)return null;var v=['mo9','mo10','mo11','mo12'].map(function(k){return x.answers[k]&&x.answers[k].score}).filter(function(y){return y!=null});return v.length>=3?v.reduce(function(a,b){return a+Number(b)},0)/v.length:null}catch(e){return null}})();
          if(sh&&ph&&((mo&&mo.rg&&mo.rg[2]>=T.TH.mo.intro)||(mvI!=null&&mvI>=4)))out.push({tone:'info',text:"Avec la motivation (pression interne haute) : la personne se met la pression pour prouver sa valeur. Travailler l'identité en dehors de la performance."});
          if(f.A!=null&&f.A>=3.5&&pe&&pe.st[3]>=T.TH.pe.stHaut)out.push({tone:'info',text:"Pression perçue forte et réaction au stress « appel et plaire » : besoin de plaire qui entretient la pression. Développer le jugement personnel."});
          if(f.E!=null&&f.E>=3.5&&pe&&pe.st[1]>=T.TH.pe.stHaut)out.push({tone:'info',text:"Peur de l'erreur forte et réaction au stress « retrait » : évitement par peur de l'erreur. Petits pas, expositions progressives."});
        }
        if(f.E!=null&&f.E>=3.5)out.push({tone:'info',text:"Peur de l'erreur haute : "+(sp?"crispation en compétition, évitement de certaines situations, peur de tenter. Travailler la préparation à l'erreur et la reprise de focus.":"procrastination, relectures excessives, difficulté à terminer et à déléguer. Fixer des critères de « terminé ».")});
        if(f.A!=null&&f.A>=3.5)out.push({tone:'info',text:"Attentes perçues hautes : "+(sp?"pression du coach, des parents ou du club. Vérifier ce qui est réellement attendu, travailler la communication.":"pression perçue de l'entourage ou de la hiérarchie. Clarifier les attentes réelles.")});
        if(f.R!=null&&f.R>=3.5)out.push({tone:'info',text:"Autocritique haute : "+(sp?"dialogue interne dur après une contre-performance. Travailler l'auto-compassion et la récupération après l'erreur.":"ruminations le soir, difficulté à se déconnecter. Travailler la récupération psychologique.")});
        if(f.S!=null&&f.S>=14)out.push({tone:'info',text:"Standards hauts : "+(sp?"moteur de progression, à condition que l'estime de soi ne dépende pas du résultat.":"qualité du travail, mais risque de surinvestissement si les préoccupations sont hautes.")});
        var hi=Object.keys(SUJ).filter(function(id){var r=f.raw(id);return r!=null&&r>=4}).map(function(id){return 'question '+id.slice(1)+' ('+SUJ[id]+')'});
        if(hi.length)out.push({tone:'info',text:"Questions à explorer en entretien (cotées 4 ou 5) : "+hi.join(', ')+"."});
        return out;
      },
      sections:[{id:'p1',title:'Questions',intro:"Indique ton degré d'accord : de 1 (pas du tout d'accord) à 5 (tout à fait d'accord).",items:items}]
    });
  })();
