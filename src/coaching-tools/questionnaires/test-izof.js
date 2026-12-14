  /* =====================================================================
     TEST : MA ZONE OPTIMALE (IZOF, Hanin). Outil d'entretien : la personne décrit sa meilleure et sa pire performance (ou situation) puis note
     l'intensité de 16 émotions et états dans chacune, et, si elle le souhaite, juste avant une échéance. La lecture rapproche les trois relevés :
     états à retrouver, états à surveiller, écart avec la zone avant l'échéance. Pas de score, aucun seuil : les intensités ne sont ni bonnes ni mauvaises
     en soi, seule leur place dans la zone de la personne compte. Liste d'états écrite par l'appli (pas un questionnaire validé), niveau « À tester ».
     ===================================================================== */
  (function(){
    /* id, libellé, famille : po = agréable utile, no = désagréable utile, nd = désagréable gênant, pd = agréable excessif */
    var E=[
      ['e1','Confiance','po'],['e2','Joie, plaisir','po'],['e3','Énergie','po'],['e4','Détermination','po'],['e5','Calme','po'],
      ['e6','Colère qui mobilise','no'],['e7','Tension qui stimule','no'],['e8','Nervosité utile','no'],
      ['e9','Peur de perdre','nd'],['e10','Doute','nd'],['e11','Découragement','nd'],['e12','Tension qui bloque','nd'],['e13','Honte, peur du jugement','nd'],
      ['e14','Relâchement excessif','pd'],['e15','Excès de confiance','pd'],['e16','Fatigue','nd']
    ];
    var FAM={po:'agréable et utile',no:'désagréable mais utile',nd:'désagréable et gênant',pd:'agréable mais excessif'};
    function block(pfx,intro,textPrompt){
      var items=[{id:pfx+'t',code:pfx.toUpperCase()+'0',label:'Description',short:'Description',unscored:true,noScale:true,textOptional:false,prompt:textPrompt,hint:"Où, quand, avec qui, ce qui s'est passé, comment tu t'es senti dans ton corps et dans ta tête."}];
      E.forEach(function(e,i){items.push({id:pfx+(i+1),code:pfx.toUpperCase()+(i+1),label:e[1],short:e[1],unscored:true,hasText:false,prompt:{base:e[1]+" : à quel niveau d'intensité ?"},scaleTitle:e[1],low:'absent',high:'très fort'})});
      return items;
    }
    TM.register({
      id:'izof',
      title:{base:"Ma zone optimale (IZOF)",cabinet:"Ma zone optimale de fonctionnement",coach:"Ma zone optimale de fonctionnement"},
      subtitle:"Émotions et niveau d'activation de mes meilleures et de mes pires performances",
      description:{base:"Décrire sa meilleure et sa pire performance, puis noter 16 émotions et états dans chacune. Sert à repérer sa zone personnelle, et à la comparer à l'état du moment avant une échéance.",
        cabinet:"Décrire sa meilleure et sa pire situation, puis noter 16 émotions et états dans chacune. Sert à repérer sa zone personnelle et à la comparer à l'état du moment.",
        coach:"Décrire sa meilleure et sa pire situation, puis noter 16 émotions et états dans chacune. Sert à repérer sa zone personnelle et à la comparer à l'état du moment."},
      duration:'15 à 20 min',
      instructions:"Pense à une situation précise. Décris-la, puis note de 0 à 10 l'intensité de chaque émotion ou état à ce moment-là. Il n'y a pas de bonne ou de mauvaise réponse : on cherche ce qui te correspond.",
      scale:{min:0,max:10},
      noGlobal:true,
      scoreNote:"Aucune note : les intensités se lisent dans la comparaison entre la meilleure situation, la pire et l'état du moment.",
      aiContext:"Relevé des émotions et états (16, intensité de 0 à 10) dans la meilleure et dans la pire performance de la personne, puis éventuellement dans l'état du moment avant une échéance (modèle des zones individuelles de fonctionnement optimal de Hanin). Aucune intensité n'est bonne ou mauvaise en soi : la zone propre à la personne se lit par comparaison. Ne pas poser de diagnostic ; formuler des hypothèses à confirmer avec la personne.",
      readings:function(items){
        var by={};items.forEach(function(i){by[i.id]=i.raw});
        var out=[],up=[],down=[],gap=[],has=false;
        E.forEach(function(e,i){
          var b=by['b'+(i+1)],w=by['w'+(i+1)],n=by['n'+(i+1)];
          if(b==null||w==null)return;has=true;
          if(b-w>=3)up.push(e[1]+' ('+b+' contre '+w+')');
          if(w-b>=3)down.push(e[1]+' ('+w+' contre '+b+')');
          if(n!=null&&Math.abs(n-b)>=3&&Math.abs(b-w)>=2)gap.push(e[1]+' : '+n+' maintenant, '+b+' dans la meilleure situation');
        });
        if(up.length)out.push({tone:'info',text:"États nettement plus présents dans la meilleure situation (à retrouver) : "+up.join(', ')+'. Hypothèse de zone à confirmer avec la personne.'});
        if(down.length)out.push({tone:'warn',text:"États nettement plus présents dans la pire situation (à surveiller) : "+down.join(', ')+'.'});
        if(gap.length)out.push({tone:'info',text:"Écart entre l'état du moment et la meilleure situation : "+gap.join(' ; ')+'. Piste : réguler ces états avant l\'échéance (respiration, routine, imagerie).'});
        if(has){
          var rows=E.map(function(e,i){var b=by['b'+(i+1)],w=by['w'+(i+1)],n=by['n'+(i+1)];return e[1]+' ('+FAM[e[2]]+') : meilleure '+(b==null?'–':b)+', pire '+(w==null?'–':w)+(n!=null?', maintenant '+n:'')});
          out.unshift({tone:'info',text:"Intensités notées de 0 à 10 : "+rows.join(' ; ')+'.'});
        }else out.push({tone:'info',text:"Remplis la meilleure et la pire situation pour voir apparaître la zone."});
        return out;
      },
      sections:[
        {id:'best',title:{base:"Ma meilleure performance",cabinet:"Ma meilleure situation",coach:"Ma meilleure situation"},intro:"Pense à la fois où tu as été à ton meilleur niveau, ou dans ton meilleur état.",
          items:block('b','',{base:"Décris ta meilleure performance, celle où tout était fluide.",cabinet:"Décris ta meilleure situation, celle où tu étais à ton meilleur.",coach:"Décris ta meilleure situation, celle où tu étais à ton meilleur."})},
        {id:'worst',title:{base:"Ma pire performance",cabinet:"Ma pire situation",coach:"Ma pire situation"},intro:"Pense à une fois où tu as été très en dessous de ton niveau.",
          items:block('w','',{base:"Décris ta pire performance, celle où rien ne passait.",cabinet:"Décris ta pire situation, celle où tu as été en dessous de tout.",coach:"Décris ta pire situation, celle où tu as été en dessous de tout."})},
        {id:'now',title:"Maintenant, avant l'échéance (facultatif)",intro:"Remplis cette partie avant une échéance pour comparer ton état du moment à ta zone. Tu peux la laisser vide.",
          items:block('n','',{base:"Quelle échéance approche, et comment te sens-tu à l'idée d'y être ?"}).map(function(it,i){if(i===0)it.textOptional=true;it.optional=true;return it})}
      ]
    });
  })();
