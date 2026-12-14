  /* =====================================================================
     TESTS SOUS LICENCE (cabinet) : BDI (inventaire de dépression de Beck) et BAI (inventaire d'anxiété de Beck).
     Demandés par Darius (06/11/2026). Ces deux outils sont des tests commerciaux protégés : leurs ÉNONCÉS NE SONT PAS DANS LE CODE (le site est servi publiquement).
     Darius les saisit une fois depuis ses exemplaires sous licence (écran « Tests sous licence », catalogue des outils du Cabinet) ; ils sont gardés dans
     localStorage `adnwin_lic` sur cet appareil seulement : ni sauvegardes, ni exports, ni IA. Envoi par lien (4.100) : les énoncés du test envoyé partent chiffrés dans la boîte (`PUT ?lic=1`, clé AES du lien), le répondant les garde en mémoire seulement (`licInject`).
     Tant que les énoncés ne sont pas saisis, les tests n'apparaissent pas dans la liste. Moteur : `mk` de test-cliniques.js (window.TM_CLIN).
     BDI : 21 groupes d'énoncés cotés 0 à 3 (un groupe peut avoir 7 énoncés 0, 1a, 1b, 2a, 2b, 3a, 3b : cotés 0, 1, 1, 2, 2, 3, 3), total sur 63 ; version au choix :
     BDI-II (14 / 20 / 29, repères de la littérature) ou BDI d'origine (grille du cours de Darius : 1-10, 11-16, 17-20, 21-30, 31-40, plus de 40).
     BAI : 21 symptômes cotés 0 à 3, total sur 63 (8 / 16 / 26). Seuils = repères de la littérature, À CONTRÔLER dans le manuel de Darius ; jamais un diagnostic.
     Alertes praticien (jamais compte rendu ni IA) : BDI groupe 9 (idées suicidaires) coté 1 ou plus avec rappel du 3114, BDI sévère, BAI sévère.
     ===================================================================== */
  (function(){
    var C=(typeof window!=='undefined'&&window.TM_CLIN)||null;
    if(!C||typeof TM==='undefined')return;
    var KEY='adnwin_lic';
    var MEM=null;/* énoncés reçus par un lien d'envoi : gardés en mémoire seulement, jamais écrits sur l'appareil du répondant */
    function load(){if(MEM)return MEM;try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
    function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    var BD2=[[13,'good','minimale',"Peu ou pas de symptômes dépressifs."],[19,'info','légère',"Dépression légère : suivi attentif, réévaluer à distance."],[28,'warn','modérée',"Dépression modérée : plan de traitement à envisager, avis médical."],[63,'warn','sévère',"Dépression sévère : traitement actif et avis médical à envisager."]];
    var BD1=[[10,'good','hauts et bas considérés comme normaux',"Hauts et bas de l'existence."],[16,'info','trouble bénin de l\'humeur',"Trouble bénin de l'humeur : des corrections comportementales seraient profitables."],[20,'info','limite de la dépression clinique',"À la limite de la dépression clinique : évaluation plus poussée."],[30,'warn','dépression',"Dépression : plan de traitement à envisager, avis médical."],[40,'warn','dépression grave',"Dépression grave : traitement actif et avis médical."],[63,'warn','dépression extrême',"Dépression extrême : prise en charge médicale à organiser."]];
    var BAI=[[7,'good','minimale',"Anxiété minimale."],[15,'info','légère',"Anxiété légère : techniques de régulation, suivi."],[25,'warn','modérée',"Anxiété modérée : évaluation clinique plus poussée à envisager."],[63,'warn','sévère',"Anxiété sévère : traitement actif et avis médical à envisager."]];
    var CAB=['cabinet'];
    /* ---- lecture des textes collés ---- */
    function strip(l){return String(l).replace(/^\s*(?:[0-3][abAB]?|\d{1,2})\s*[-–—.):]\s*/,'').trim()}
    function parseBdi(txt){
      var blocks=String(txt||'').replace(/\r/g,'').split(/\n\s*\n/).map(function(b){return b.split('\n').map(function(l){return l.trim()}).filter(Boolean)}).filter(function(b){return b.length});
      var bad=blocks.filter(function(b){return b.length!==4&&b.length!==7});
      if(blocks.length!==21)return {err:"J'ai trouvé "+blocks.length+" groupe"+(blocks.length>1?'s':'')+" ; il en faut 21, séparés par une ligne vide."};
      if(bad.length)return {err:"Un groupe doit avoir 4 énoncés (ou 7 : 0, 1a, 1b, 2a, 2b, 3a, 3b), un par ligne."};
      return {items:blocks.map(function(b){return b.map(strip)})};
    }
    function parseBai(txt){
      var L=String(txt||'').replace(/\r/g,'').split('\n').map(function(l){return strip(l)}).filter(Boolean);
      if(L.length!==21)return {err:"J'ai trouvé "+L.length+" ligne"+(L.length>1?'s':'')+" ; il en faut 21, une par symptôme."};
      return {items:L};
    }
    function parseAsrs(txt){
      var L=String(txt||'').replace(/\r/g,'').split('\n').map(function(l){return strip(l)}).filter(Boolean);
      if(L.length!==6&&L.length!==18)return {err:"J'ai trouvé "+L.length+" ligne"+(L.length>1?'s':'')+" ; il en faut 6 (partie A, repérage) ou 18 (A puis B), une question par ligne."};
      return {items:L};
    }
    function bdiLegend(g){
      if(g.length===7)return "0 = "+g[0]+" ; 1 = "+g[1]+" ou "+g[2]+" ; 2 = "+g[3]+" ou "+g[4]+" ; 3 = "+g[5]+" ou "+g[6];
      return g.map(function(x,i){return i+" = "+x}).join(" ; ");
    }
    /* ---- enregistrement des tests selon ce qui est saisi ---- */
    function apply(){
      ['bdi','bai','asrs'].forEach(function(id){delete TM.tests[id];var i=TM.order.indexOf(id);if(i>-1)TM.order.splice(i,1)});
      var c=load();
      if(c.bdi&&c.bdi.length===21){
        var BD=c.v==='bdi1'?BD1:BD2,hi=c.v==='bdi1'?31:29;
        C.mk({id:'bdi',title:"BDI : inventaire de dépression de Beck",subtitle:"21 groupes d'énoncés (énoncés saisis sur cet appareil)",description:"21 groupes d'énoncés sur l'état des derniers jours : repérage des symptômes dépressifs, total sur 63. Outil de repérage utilisé au cabinet, à lire avec ton accompagnant.",duration:"5 min",
          instr:c.bdiInstr||"Dans chaque groupe d'énoncés, choisis celui qui décrit le mieux ce que tu as ressenti ces derniers temps. Les réponses possibles de chaque groupe sont rappelées sous la question.",scale:{min:0,max:3},st:"",lo:"0",hi:"3",only:CAB,adult:1,noAI:1,
          scoreNote:"10 = peu de symptômes. Total sur 63 et grille dans la lecture.",
          ai:"BDI : jamais transmis à l'IA.",
          Q:c.bdi.map(function(g,i){return {id:'d'+(i+1),t:"Groupe d'énoncés "+(i+1)+" sur 21",st:bdiLegend(g),lo:"0",hi:"3"}}),
          readings:function(its){if(!C.full(its))return [];var s=C.tot(its),k=C.lvl(BD,s),b=BD[k];return [{tone:b[1],card:TM.cardOf(BD,k,s,63),text:"Score total : "+s+"/63, "+b[2]+". "+b[3]},{tone:'info',text:C.grid(BD,k,'total sur 63')+(c.v==='bdi1'?" Grille de la version d'origine.":" Grille du BDI-II.")+" Repères de la littérature, à contrôler dans ton manuel."}]},
          alerts:function(its){var out=[],m={};its.forEach(function(i){m[i.id]=i});
            if(m.d9&&m.d9.raw>=1)out.push({text:"Alerte : groupe 9 (idées suicidaires) coté "+m.d9.raw+"/3. À aborder sans délai avec la personne et à orienter : 3114 (prévention du suicide, 24 h/24), 15 ou 112 en cas de danger immédiat. Vérifie que le groupe 9 de tes énoncés est bien celui des idées suicidaires. Cette alerte n'est ni dans le compte rendu ni dans l'envoi à l'IA."});
            if(C.full(its)&&C.tot(its)>=hi)out.push({text:"BDI à "+C.tot(its)+"/63 (niveau sévère) : hypothèse de travail à confirmer par ton évaluation clinique ; avis médical à envisager. Pas dans le compte rendu ni l'IA."});
            return out}});
      }
      if(c.asrs&&(c.asrs.length===6||c.asrs.length===18)){
        C.mk({id:'asrs',title:"ASRS : repérage de l'attention chez l'adulte",subtitle:c.asrs.length+" questions (énoncés saisis sur cet appareil)",description:"Questions sur la fréquence de difficultés d'attention, d'agitation et d'impulsivité au cours des six derniers mois. Outil de repérage utilisé au cabinet : il ne pose aucun diagnostic et se lit avec ton accompagnant.",duration:"5 min",
          instr:c.asrsInstr||"Pour chaque question, indique la fréquence de ce comportement au cours des six derniers mois.",scale:{min:0,max:4},st:c.asrsSt||"0 = jamais, 1 = rarement, 2 = parfois, 3 = souvent, 4 = très souvent",lo:"jamais",hi:"très souvent",only:CAB,adult:1,noAI:1,
          scoreNote:"10 = peu de difficultés. Repérage : partie A (6 premières questions) lue dans la lecture.",
          ai:"ASRS : jamais transmis à l'IA.",
          Q:c.asrs.map(function(t,i){return {id:'s'+(i+1),t:t}}),
          readings:function(its){var A=its.filter(function(i){return /^s[1-6]$/.test(i.id)});if(A.length<6||A.some(function(i){return i.raw===null||i.raw===undefined}))return [];
            var pos=A.filter(function(i){var n=+i.id.slice(1);return i.raw>=(n<=3?2:3)}).length,tot6=A.reduce(function(m,i){return m+(i.raw||0)},0);
            return [{tone:pos>=4?'warn':'info',text:"Partie A : "+pos+" réponse"+(pos>1?'s':'')+" dans la zone de repérage sur 6 (total "+tot6+"/24). "+(pos>=4?"4 ou plus : des difficultés compatibles avec un trouble de l'attention de l'adulte sont possibles ; hypothèse de travail à explorer en séance et à orienter vers une évaluation par un psychiatre.":"Moins de 4 : repérage peu marqué ; ne l'écarte pas si le tableau clinique est évocateur.")},{tone:'info',text:"Zone de repérage : questions 1 à 3 cotées « parfois » ou plus, questions 4 à 6 cotées « souvent » ou plus. Repères de la littérature, à contrôler dans ton exemplaire. Ni diagnostic, ni évaluation : seul un professionnel de santé habilité en fait un."}]}});
      }
      if(c.bai&&c.bai.length===21){
        C.mk({id:'bai',title:"BAI : inventaire d'anxiété de Beck",subtitle:"21 symptômes (énoncés saisis sur cet appareil)",description:"21 symptômes d'anxiété cotés selon la gêne ressentie : repérage de l'anxiété, total sur 63. Outil de repérage utilisé au cabinet, à lire avec ton accompagnant.",duration:"5 min",
          instr:c.baiInstr||"Indique à quel point chacun de ces symptômes t'a gêné(e) durant la période demandée.",scale:{min:0,max:3},st:c.baiSt||"0 = pas du tout, 1 = un peu, 2 = modérément, 3 = beaucoup",lo:"pas du tout",hi:"beaucoup",only:CAB,adult:1,noAI:1,
          scoreNote:"10 = peu de symptômes. Total sur 63 et grille dans la lecture.",
          ai:"BAI : jamais transmis à l'IA.",
          Q:c.bai.map(function(t,i){return {id:'a'+(i+1),t:t}}),
          readings:function(its){if(!C.full(its))return [];var s=C.tot(its),k=C.lvl(BAI,s),b=BAI[k];return [{tone:b[1],card:TM.cardOf(BAI,k,s,63),text:"Score total : "+s+"/63, anxiété "+b[2]+". "+b[3]},{tone:'info',text:C.grid(BAI,k,'total sur 63')+" Repères de la littérature, à contrôler dans ton manuel."}]},
          alerts:function(its){return C.full(its)&&C.tot(its)>=26?[{text:"BAI à "+C.tot(its)+"/63 (anxiété sévère) : hypothèse de travail à confirmer par ton évaluation clinique ; avis médical à envisager. Pas dans le compte rendu ni l'IA."}]:[]}});
      }
    }
    apply();
    /* Envoi par lien : sous-ensemble des énoncés propres au test envoyé (chiffré avec la clé du lien, jamais dans le code public). */
    window.licExport=function(tid){var c=load(),o={};
      if(tid==='bdi'&&c.bdi&&c.bdi.length===21){o.bdi=c.bdi;o.v=c.v;if(c.bdiInstr)o.bdiInstr=c.bdiInstr}
      else if(tid==='bai'&&c.bai&&c.bai.length===21){o.bai=c.bai;if(c.baiSt)o.baiSt=c.baiSt;if(c.baiInstr)o.baiInstr=c.baiInstr}
      else if(tid==='asrs'&&c.asrs&&(c.asrs.length===6||c.asrs.length===18)){o.asrs=c.asrs;if(c.asrsSt)o.asrsSt=c.asrsSt;if(c.asrsInstr)o.asrsInstr=c.asrsInstr}
      else return null;return o};
    window.licInject=function(o){if(!o||typeof o!=='object')return false;MEM={};['bdi','bai','asrs'].forEach(function(k){if(Array.isArray(o[k])&&o[k].length<=21&&o[k].every(function(x){return typeof x==='string'||Array.isArray(x)}))MEM[k]=o[k]});['v','bdiInstr','baiSt','baiInstr','asrsSt','asrsInstr'].forEach(function(k){if(typeof o[k]==='string')MEM[k]=o[k].slice(0,600)});apply();return true};
    /* ---- écran de saisie ---- */
    var ov=null,msg='',confirmDel=false;
    function $x(id){return document.getElementById(id)}
    function status(){var c=load();return "BDI : "+(c.bdi&&c.bdi.length===21?"21 groupes enregistrés":"non saisi")+" · BAI : "+(c.bai&&c.bai.length===21?"21 symptômes enregistrés":"non saisi")+" · ASRS : "+(c.asrs&&(c.asrs.length===6||c.asrs.length===18)?c.asrs.length+" questions enregistrées":"non saisi")}
    function close(){if(ov){ov.remove();ov=null}}
    function render(){
      var c=load();
      ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)"><h2 style="margin:0;font-size:18px;flex:1">Tests sous licence</h2><button type="button" id="lic-x" style="min-height:44px;padding:0 14px" class="sec">Fermer</button></div>'+
      '<div style="flex:1;overflow:auto;padding:12px 14px 40px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box">'+
      '<p class="tm-mut">Le BDI, le BAI et l’ASRS sont des tests protégés : leurs énoncés ne sont pas dans l’appli. Colle ici ceux de tes exemplaires sous licence. Ils restent sur cet appareil seulement (pas dans les sauvegardes ni les exports, jamais envoyés à l’IA) et les tests ne s’envoient pas par lien : ils se passent en séance sur cet appareil.</p>'+
      '<p class="tm-mut" id="lic-st"><b>'+esc(status())+'</b></p>'+
      (msg?'<p class="box warn" role="status">'+esc(msg)+'</p>':'')+
      '<h3>BDI</h3><label for="lic-v">Version</label><select id="lic-v" style="width:100%;min-height:44px;margin-bottom:8px"><option value="bdi2"'+(c.v==='bdi1'?'':' selected')+'>BDI-II (seuils 14 / 20 / 29)</option><option value="bdi1"'+(c.v==='bdi1'?' selected':'')+'>BDI d’origine (grille du cours : 1-10, 11-16, 17-20, 21-30, 31-40, plus de 40)</option></select>'+
      '<label for="lic-bdi">21 groupes d’énoncés : un énoncé par ligne (4 par groupe, ou 7 : 0, 1a, 1b, 2a, 2b, 3a, 3b), une ligne vide entre deux groupes. Le groupe 9 doit être celui des idées suicidaires. Les numéros en début de ligne (0-, 1-…) sont retirés.</label><textarea id="lic-bdi" rows="12" style="width:100%;box-sizing:border-box;font:inherit;padding:10px" placeholder="Colle ici les 21 groupes"></textarea>'+
      '<label for="lic-bdii" style="margin-top:8px;display:block">Consigne du BDI (facultatif, la tienne remplace celle de l’appli)</label><input type="text" id="lic-bdii" style="width:100%;box-sizing:border-box;min-height:44px;padding:0 10px" value="'+esc(c.bdiInstr||'')+'">'+
      '<h3>BAI</h3><label for="lic-bai">21 symptômes, un par ligne</label><textarea id="lic-bai" rows="10" style="width:100%;box-sizing:border-box;font:inherit;padding:10px" placeholder="Colle ici les 21 symptômes"></textarea>'+
      '<label for="lic-bais" style="margin-top:8px;display:block">Échelle de réponse du BAI (facultatif)</label><input type="text" id="lic-bais" style="width:100%;box-sizing:border-box;min-height:44px;padding:0 10px" value="'+esc(c.baiSt||'0 = pas du tout, 1 = un peu, 2 = modérément, 3 = beaucoup')+'">'+
      '<label for="lic-baii" style="margin-top:8px;display:block">Consigne du BAI (facultatif)</label><input type="text" id="lic-baii" style="width:100%;box-sizing:border-box;min-height:44px;padding:0 10px" value="'+esc(c.baiInstr||'')+'">'+
      '<h3>ASRS (attention de l\'adulte)</h3><label for="lic-asrs">6 questions (partie A) ou 18 (A puis B), une par ligne</label><textarea id="lic-asrs" rows="8" style="width:100%;box-sizing:border-box;font:inherit;padding:10px" placeholder="Colle ici les questions de ton exemplaire"></textarea>'+
      '<label for="lic-asrss" style="margin-top:8px;display:block">Échelle de réponse (facultatif)</label><input type="text" id="lic-asrss" style="width:100%;box-sizing:border-box;min-height:44px;padding:0 10px" value="'+esc(c.asrsSt||'0 = jamais, 1 = rarement, 2 = parfois, 3 = souvent, 4 = très souvent')+'">'+
      '<label for="lic-asrsi" style="margin-top:8px;display:block">Consigne (facultatif)</label><input type="text" id="lic-asrsi" style="width:100%;box-sizing:border-box;min-height:44px;padding:0 10px" value="'+esc(c.asrsInstr||'')+'">'+
      '<p style="margin-top:14px"><button type="button" class="act" id="lic-save" style="min-height:44px;padding:0 16px">Enregistrer</button> <button type="button" class="sec" id="lic-del" style="min-height:44px;padding:0 16px">'+(confirmDel?'Confirmer : tout effacer':'Effacer les énoncés')+'</button></p>'+
      '<p class="tm-mut">Après l’enregistrement, les tests « BDI » et « BAI » apparaissent dans la liste des tests de l’espace Cabinet (thème Outils cliniques). Laisse un champ vide pour ne pas le modifier.</p></div>';
      $x('lic-x').onclick=close;
      $x('lic-save').onclick=function(){
        var o=load(),m=[];
        o.v=$x('lic-v').value;o.bdiInstr=$x('lic-bdii').value.trim();o.baiSt=$x('lic-bais').value.trim();o.baiInstr=$x('lic-baii').value.trim();o.asrsSt=$x('lic-asrss').value.trim();o.asrsInstr=$x('lic-asrsi').value.trim();
        var tb=$x('lic-bdi').value.trim(),ta=$x('lic-bai').value.trim();
        if(tb){var r=parseBdi(tb);if(r.err)m.push('BDI : '+r.err);else{o.bdi=r.items;m.push('BDI enregistré (21 groupes).')}}
        if(ta){var q=parseBai(ta);if(q.err)m.push('BAI : '+q.err);else{o.bai=q.items;m.push('BAI enregistré (21 symptômes).')}}
        var tc=$x('lic-asrs').value.trim();if(tc){var z=parseAsrs(tc);if(z.err)m.push('ASRS : '+z.err);else{o.asrs=z.items;m.push('ASRS enregistré ('+z.items.length+' questions).')}}
        if(!tb&&!ta&&!tc)m.push('Réglages enregistrés.');
        save(o);apply();msg=m.join(' ');confirmDel=false;render();
      };
      $x('lic-del').onclick=function(){if(!confirmDel){confirmDel=true;render();return}var o=load();delete o.bdi;delete o.bai;delete o.asrs;save(o);apply();msg='Énoncés effacés de cet appareil.';confirmDel=false;render()};
    }
    window.licOpen=function(){
      if(ov)return;msg='';confirmDel=false;
      ov=document.createElement('div');ov.id='lic';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Tests sous licence');
      ov.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
      document.body.appendChild(ov);render();
    };
  })();
