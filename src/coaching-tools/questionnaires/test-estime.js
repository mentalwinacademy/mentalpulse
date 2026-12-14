  /* =====================================================================
     TEST : ÉCHELLE D'ESTIME DE SOI (10 questions, 1 à 4, 12 sports + cabinet, formulation générale). Test fourni par Darius.
     Items 3, 5, 8, 9, 10 inversés (cotation 5 - réponse). Score total sur 40, niveaux de sa grille : < 25 très faible, 25 à 31 faible,
     32 à 34 moyen, 35 à 39 fort, 40 très fort. Deux regroupements de son fichier : estime positive (1, 2, 4, 6, 7) et absence de dévalorisation
     (3, 5, 8, 9, 10), forte >= 14, modérée 10 à 13, faible < 10 sur 20. Dans son fichier la recommandation changeait de palier à 31 alors que le
     niveau « faible » va jusqu'à 31 : ici les paliers sont alignés sur les niveaux. Pas de score global moyen (noGlobal) : la lecture se fait sur le total.
     Pas de diagnostic : lectures présentées comme des hypothèses à explorer en séance. Aucune source affichée à l'athlète.
     ===================================================================== */
  (function(){
    var AGR=['tout à fait en désaccord','plutôt en désaccord','plutôt en accord','tout à fait en accord'];
    /* id, dimension (pos = estime positive, neg = absence de dévalorisation), texte, inversé */
    var Q=[
      ['r1','pos',"Je pense que je suis une personne de valeur, au moins égale à n’importe qui d’autre."],
      ['r2','pos',"Je pense que je possède un certain nombre de belles qualités."],
      ['r3','neg',"Tout bien considéré, je suis porté(e) à me considérer comme un(e) raté(e).",1],
      ['r4','pos',"Je suis capable de faire les choses aussi bien que la majorité des gens."],
      ['r5','neg',"Je sens peu de raisons d’être fier(e) de moi.",1],
      ['r6','pos',"J’ai une attitude positive vis-à-vis de moi-même."],
      ['r7','pos',"Dans l’ensemble, je suis satisfait(e) de moi."],
      ['r8','neg',"J’aimerais avoir plus de respect pour moi-même.",1],
      ['r9','neg',"Parfois je me sens vraiment inutile.",1],
      ['r10','neg',"Il m’arrive de penser que je suis un(e) bon(ne) à rien.",1]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"Ton degré d'accord",low:AGR[0],high:AGR[3],dim:r[1]};if(r[3])it.inverted=true;return it});
    TM.register({
      id:'estime',
      title:"Estime de soi",
      subtitle:'10 affirmations sur la façon dont tu te vois',
      description:"10 affirmations pour faire le point sur l'estime de soi : valeur personnelle, fierté, satisfaction, respect de soi.",
      duration:'3 min',
      instructions:"Pour chaque affirmation, indique à quel point elle est vraie pour toi : 1 = tout à fait en désaccord, 2 = plutôt en désaccord, 3 = plutôt en accord, 4 = tout à fait en accord. Il n'y a pas de bonne ou de mauvaise réponse, base-toi sur ton ressenti réel.",
      scale:{min:1,max:4},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = estime de soi forte ; les affirmations négatives sont déjà inversées. Niveaux sur 40 : grille de Darius.",
      aiContext:"Échelle de 10 affirmations sur l'estime de soi, notées de 1 (tout à fait en désaccord) à 4 (tout à fait en accord), dont 5 formulées négativement (déjà inversées). Score total sur 40 (niveaux : moins de 25 très faible, 25 à 31 faible, 32 à 34 moyen, 35 à 39 fort, 40 très fort : grille du praticien, pas un outil validé ici) et deux dimensions : estime positive (affirmations positives) et absence de dévalorisation (affirmations négatives). Pas de score global moyen. Formuler des hypothèses à explorer en séance, jamais un diagnostic. Si la lecture évoque une détresse, le signaler en premier.",
      dimensions:[{id:'pos',title:'Estime positive',short:'Positive'},{id:'neg',title:'Absence de dévalorisation',short:'Dévalorisation'}],
      readings:function(its){
        var r=its.filter(function(i){return i.eff!==null&&i.eff!==undefined});
        if(r.length<its.length)return [];
        function sum(ids){return its.filter(function(i){return !ids||ids.indexOf(i.dim)>-1}).reduce(function(m,i){return m+i.eff},0)}
        var tot=sum(),pos=sum(['pos']),neg=sum(['neg']),out=[];
        var lv=tot<25?['warn',"très faible","Un travail approfondi sur l'estime de soi semble souhaitable : à explorer en séance, avec une orientation vers un professionnel de santé à envisager si cela se confirme."]:tot<=31?['warn',"faible","Estime de soi fragile : un accompagnement en préparation mentale ou en coaching est à envisager."]:tot<=34?['info',"moyen","Estime de soi correcte : travailler la gestion du regard des autres et la façon de relire les échecs."]:tot<=39?['good',"fort","Estime de soi solide : entretenir la confiance par des routines positives."]:['good',"très fort","Estime de soi très forte : maintenir les acquis et s'appuyer sur les ressources positives."];
        out.push({tone:lv[0],card:TM.cardOf([[24,'warn','très faible',lv[2]],[31,'warn','faible',lv[2]],[34,'info','moyen',lv[2]],[39,'good','fort',lv[2]],[40,'good','très fort',lv[2]]],tot<25?0:tot<=31?1:tot<=34?2:tot<=39?3:4,tot,40,10),text:"Score total : "+tot+"/40, niveau "+lv[1]+". "+lv[2]});
        out.push({tone:pos>=14?'good':pos>=10?'info':'warn',text:"Estime positive : "+pos+"/20. "+(pos>=14?"Dimension forte (valeur, qualités, compétences, attitude, satisfaction).":pos>=10?"Dimension modérée : des ressources à renforcer.":"Dimension faible : travail prioritaire sur l'image de soi positive.")});
        out.push({tone:neg>=14?'good':neg>=10?'info':'warn',text:"Absence de dévalorisation : "+neg+"/20. "+(neg>=14?"Peu de dévalorisation : bonne résilience face aux échecs et au jugement.":neg>=10?"Dévalorisation modérée : attention aux pensées négatives sur soi.":"Dévalorisation importante : axe de travail prioritaire.")});
        return out;
      },
      alerts:function(its){
        var hit=its.filter(function(i){return (i.id==='r9'||i.id==='r10')&&i.raw===4}).map(function(i){return '« '+i.prompt+' »'});
        return hit.length?[{text:"À explorer avec l'athlète : réponse « tout à fait en accord » à "+hit.join(' et ')+". Cette alerte n'est pas dans le compte rendu de l'athlète ni dans l'envoi à l'IA."}]:[];
      },
      sections:[{id:'p1',title:'Affirmations',intro:"Indique à quel point chaque affirmation est vraie pour toi, de 1 (tout à fait en désaccord) à 4 (tout à fait en accord).",items:items}]
    });
  })();
