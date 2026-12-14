
  /* =====================================================================
     PROFILAGE : synthèse de l'athlète, bilans archivés et comparaison,
     observations / plan d'action avec aide IA, rappel de retest.
     Données : store.__bilans = [{id,at,date,sport,sum:[{g,l,v}],plan}] ; store.__plan = {observations,strengths,weaknesses,plan:[3]}
     ===================================================================== */
  var PF_FOCUS=[['foc-pause','Pause avant le geste'],['foc-regul','Régularité de la routine'],['foc-fix','Fixation (/10)'],['foc-reus','Réussite (/10)'],['kd-temps','King-Devick (temps)'],['tempo-res','Tempo']];
  var PF_RES={ok:'Réussi',fail:'Échec',douleur:'Douleur'};
  function pfPlan(){var o=store.__plan;if(!o)o=store.__plan={observations:'',strengths:'',weaknesses:'',plan:['','','']};if(!o.plan)o.plan=['','',''];if(!Array.isArray(o.done))o.done=[false,false,false];return o}
  function pfTxt(id){var el=document.getElementById(id);if(!el||!el.value)return '';return el.tagName==='SELECT'?optText(id):el.value}

  /* Résumé du bilan actuel, lu dans les résultats calculés de la page. forAI : sans douleur ni orientation. */
  function pfSummary(forAI){
    var s=sport(),out=[];
    function add(g,l,val){if(val!==''&&val!=null&&val!=='-')out.push({g:g,l:l,v:String(val)})}
    var a=pfTxt('lat-main');
    add('Latéralité','Œil directeur',$('#k-eye')&&$('#k-eye').textContent);
    add('Latéralité','Dominance de l\'œil',$('#k-str')&&$('#k-str').textContent);
    add('Latéralité','Main',$('#p-main')&&$('#p-main').textContent);
    add('Latéralité','Pied (frappe / appui)',$('#p-pied')&&$('#p-pied').textContent);
    add('Latéralité','Profil',$('#p-prof')&&$('#p-prof').textContent);
    ALLSCREEN.forEach(function(x){var r=v(x.key);if(!r)return;if(forAI&&r==='douleur')return;add('Écran physique',x.s.n,PF_RES[r]||r)});
    t3All(s).forEach(function(x){if(x.r.done)add('Tests du sport',x.t.n,x.r.txt)});
    FEEL.filter(function(f){return forSport(f,s)&&v(f.id)}).forEach(function(f){if(forAI&&f.id==='feel-tension')return;add('Ressenti',f.q,optText(f.id))});
    PF_FOCUS.forEach(function(f){add('Regard et focus',f[1],pfTxt(f[0]))});
    [['pm-marche','Marche observée'],['pm-vision','Fréquence de vision'],['pm-type','Profil moteur dominant'],['pm-coord','Coordination du tronc'],['pm-ouv','Ouverture des coudes'],['pm-axe','Axe moteur'],['pm-main','Main motrice'],['pm-oeil','Œil directeur'],['pm-ei','Orientation de l\'énergie'],['pm-sn','Recueil d\'information'],['pm-tf','Décision sous pression'],['pm-consigne','Consigne retenue'],['pm-conf','Fiabilité de la lecture'],['pm-obs','Observations motrices'],['pm-bio','Tendances biomécaniques']].forEach(function(f){if(forAI&&f[0]==='pm-bio')return;add('Préférence motrice et biomécanique',f[1],pfTxt(f[0]))});
    return out;
  }
  function pfGroups(sum){var g={},o=[];sum.forEach(function(x){if(!g[x.g]){g[x.g]=[];o.push(x.g)}g[x.g].push(x)});return o.map(function(k){return {g:k,items:g[k]}})}

  /* ---------- Synthèse de l'athlète ---------- */
    function pfSynth(){
    var host=$('#synth');if(!host)return;var s=sport(),rows=[],plans=[],alerts=[],pp=pfPlan().plan.map(function(x,i){return x&&pfPlan().done[i]?x+' (atteint)':x}).filter(Boolean);if(pp.length)plans.push({title:'Profilage',items:pp});
    TM.order.forEach(function(tid){var T=TM.tests[tid];if(!T)return;var ss=tmSessions(tid).filter(function(x){return Object.keys(x.answers||{}).length}).sort(function(x,y){return tmKey(x)<tmKey(y)?-1:1});if(!ss.length)return;var se=ss[ss.length-1],t=TM.resolve(T,se),a;try{a=TM.analyze(t,se,tmPrevious(tid,se))}catch(e){return}var d=a.evolution&&a.evolution.globalDelta;rows.push({id:tid,session:se.id,title:t.title,date:tmDate(se.date),score:t.noGlobal||a.globalMean==null?'-':tmFmt(a.globalMean)+'/10',delta:d==null?'':(d>0?'+':'')+tmFmt(d),count:ss.length});var c=se.coach;if(c&&c.plan&&c.plan.some(Boolean))plans.push({title:t.title,items:c.plan.filter(Boolean)});(a.alerts||[]).forEach(function(x){alerts.push({title:t.title,text:x.text})})});
    window.ADNReact.profileSummary(host,{name:v('f-nom'),sport:SPORTS[s]?SPORTS[s].label:'',level:{debutant:'Débutant',loisir:'Loisir régulier',confirme:'Confirmé',competition:'Compétition'}[v('f-niveau')]||'',date:v('f-date')?fmt(v('f-date')):'',objective:v('acc-objectif'),concern:v('acc-defaut'),pains:$$('[data-pain]').filter(function(c){return c.checked}).length,flags:$$('[data-flag]').filter(function(c){return c.checked}).length,groups:pfGroups(pfSummary(false)),tests:rows,alerts:alerts,plans:plans,retest:pfRetestText()});
  }

  function pfRetest(){var d=v('f-date');if(!d)return null;var r=new Date(d+'T12:00:00');r.setDate(r.getDate()+42);return r}
  function pfRetestText(){var r=pfRetest();return r?'Retest conseillé le '+r.toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'})+'.':'Renseigne la date du bilan pour calculer la date de retest.'}

  /* ---------- Bilans archivés et comparaison ---------- */
  function pfBilans(){return (store.__bilans||[]).filter(function(b){return !b.deleted})}
  function pfArchive(){
    var sm=pfSummary(false);if(!sm.length)return false;
    (store.__bilans=store.__bilans||[]).push({id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:new Date().toISOString(),date:v('f-date')||today(),sport:sport()||'',sum:sm,plan:JSON.parse(JSON.stringify(store.__plan||null))});
    saveStore();return true;
  }
  function pfNewBilan(){
    Object.keys(store).forEach(function(k){if(k.indexOf('__')===0||/^(f-|sel-|ch-)/.test(k))return;delete store[k]});
    delete store.__plan;store.__step='plan';store['f-date']=today();
    saveStore();restore();refresh();
  }
  function pfLabel(b){return fmt(b.date)+(b.sport&&SPORTS[b.sport]?' · '+SPORTS[b.sport].label:'')}
    function pfCompare(A,B){
    var KA={},KB={},order=[];A.forEach(function(x){KA[x.g+'|'+x.l]=x.v;if(order.indexOf(x.g+'|'+x.l)<0)order.push(x.g+'|'+x.l)});B.forEach(function(x){KB[x.g+'|'+x.l]=x.v;if(order.indexOf(x.g+'|'+x.l)<0)order.push(x.g+'|'+x.l)});
    return order.map(function(k){var p=k.split('|'),a=KA[k],b=KB[k],ev='',changed=false;if(a===undefined)ev='Nouveau';else if(b===undefined)ev='Absent du second bilan';else if(a===b)ev='Identique';else{var na=parseFloat(a),nb=parseFloat(b);if(!isNaN(na)&&!isNaN(nb)&&/^[-\d.,\s]/.test(a)&&/^[-\d.,\s]/.test(b)&&String(na)===a.trim()&&String(nb)===b.trim()){var d=nb-na;ev=(d>0?'+':'')+String(Math.round(d*10)/10).replace('.',',')}else ev='Modifié';changed=true}return {group:p[0],label:p.slice(1).join('|'),a:a===undefined?'-':a,b:b===undefined?'-':b,change:ev,changed:changed}});
  }

    function pfRenderBilans(){
    var host=$('#bilans');if(!host)return;var L=pfBilans(),A=L.length>1?L[L.length-2].id:L.length?L[L.length-1].id:'cur',B=L.length>1?L[L.length-1].id:'cur',message='';
    function get(id){if(id==='cur')return pfSummary(false);var b=L.find(function(x){return x.id===id});return b?b.sum:[]}
    function draw(){window.ADNReact.profileArchives(host,{archives:L.map(function(b){return {id:b.id,label:pfLabel(b),count:b.sum.length}}),a:A,b:B,rows:pfCompare(get(A),get(B)),message:message,onSelect:function(side,id){if(side==='a')A=id;else B=id;draw()},onAction:function(action,id){
      if(action==='archive'||action==='new'){if(!pfSummary(false).length){message='Rien à archiver : aucun résultat de bilan.';draw();return}if(action==='new'&&!confirm('Archiver le bilan actuel puis vider les pages du bilan (identité et tests mentaux conservés) ?'))return;pfArchive();if(action==='new')pfNewBilan();$('#toolMsg').textContent=action==='new'?'Nouveau bilan commencé : l’ancien est archivé.':'Bilan archivé.'}
      if(action==='delete'){if(!confirm('Supprimer ce bilan archivé ?'))return;var i=store.__bilans.findIndex(function(x){return x.id===id});if(i>=0)store.__bilans[i]={id:id,deleted:true,at:new Date().toISOString(),sum:[]};saveStore()}
      pfRenderBilans();
    }})}draw();
  }



  /* ---------- Observations et plan d'action (restitution) avec aide IA ---------- */
  var PF_SYS_PROP=[
    "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui prépare la restitution d'un bilan de profilage d'un athlète (latéralité, écran physique, tests du sport, ressenti, regard et focus).",
    "Tu reçois les résultats du bilan et quelques notes de l'athlète. Aucun diagnostic, aucune correction technique du geste, aucun avis médical : toute douleur ou question médicale relève d'un kinésithérapeute ou d'un médecin. Formule des hypothèses de travail, le praticien décide. N'invente aucune donnée ; appuie-toi sur ce qui est fourni.",
    TM_JSON].join('\n');
    function pfCoachFill(){
    var host=$('#prof-coach');if(!host)return;var c=pfPlan(),record=DB.current();
    window.ADNReact.profileNotes(host,{key:record,notes:c,available:iaHas('gem')||iaHas('cla'),onChange:function(key,value,index){if(key==='plan')c.plan[index]=value;else c[key]=value;saveStore();pfCoachFill()},onGenerate:function(kind,notes){
      var pr=redacProvider(),why=iaReady(pr);if(why)return Promise.reject(new Error(why));var sys,txt;notes=notes.trim();
      if(kind==='str'){if(!notes)return Promise.reject(new Error('Écris ou dicte d’abord tes notes.'));sys=TM_SYS_STR;txt='Notes du praticien :\n'+pseudo(notes)}else{var s=sport(),data={sport:s?SPORTS[s].label:null,niveau:pfTxt('f-niveau')||null,bilan:pfGroups(pfSummary(true)).map(function(G){return {rubrique:G.g,resultats:G.items.map(function(x){return x.l+' : '+x.v})}}),texteAthlete:{pointTechnique:pseudo(v('acc-defaut')),objectif:pseudo(v('acc-objectif')),pointFort:pseudo(v('acc-fort')),frein:pseudo(v('acc-frein'))}};sys=PF_SYS_PROP;txt='Données du bilan (JSON) :\n'+JSON.stringify(data,null,1)+(notes?'\nNotes du praticien (à intégrer) :\n'+pseudo(notes):'')}
      return iaGen(pr,sys,txt).then(function(out){var j=tmCoachParse(out);if(!j)throw new Error('Réponse illisible, réessaie.');return j});
    },onAccept:function(draft){if(DB.current()!==record)return false;var fields=['observations','strengths','weaknesses'],had=fields.some(function(k){return draft[k].trim()&&String(c[k]||'').trim()})||draft.plan.some(function(x,i){return x.trim()&&String(c.plan[i]||'').trim()});if(had&&!confirm('Remplacer le contenu déjà saisi (les champs vides du brouillon ne touchent à rien) ?'))return false;fields.forEach(function(k){if(draft[k].trim())c[k]=draft[k].trim()});draft.plan.forEach(function(x,i){if(x.trim())c.plan[i]=x.trim()});saveStore();pfCoachFill();return true}});
  }

  function pfBindCoach(){pfCoachFill()}

  /* ---------- Suivi : plan d'action et rappel de retest ---------- */
  function pfIcs(){
    var r=pfRetest();if(!r)return;
    var p=function(n){return (n<10?'0':'')+n},d=r.getFullYear()+p(r.getMonth()+1)+p(r.getDate());
    var n2=new Date(r);n2.setDate(n2.getDate()+1);var e=n2.getFullYear()+p(n2.getMonth()+1)+p(n2.getDate());
    var ini=(v('f-nom')||'').split(/\s+/).filter(Boolean).map(function(w){return w.charAt(0).toUpperCase()}).join('');
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//FR','BEGIN:VEVENT','UID:adnwin-retest-'+d+'-'+Date.now()+'@adn-win','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+e,'SUMMARY:Retest ADN Win'+(ini?' ('+ini+')':''),'DESCRIPTION:Retest du bilan à 6 semaines.','END:VEVENT','END:VCALENDAR'].join('\r\n');
    window.adnSave(new Blob([ics],{type:'text/calendar;charset=utf-8'}),'retest-adn-win.ics');
  }
  /* 5.12.192 : fin d'objectif. Cocher « Atteint » sur un objectif du profilage propose un brouillon d'encouragement (à relire, jamais envoyé seul), comme la fin de phase des protocoles. store.__plan.done = [bool, bool, bool]. */
  var pfEnc=null,pfEncMsg='';
  function pfEncText(x){var t=String(x||'').trim();if(t.length>120)t=t.slice(0,117)+'…';return 'Bravo : tu as atteint cet objectif (« '+t+' »). Ce que tu as mis en place t’appartient maintenant. On fait le point ensemble à la prochaine séance.'}
  function pfSuiviPlan(){
    var host=$('#suivi-plan');if(!host)return;var c=pfPlan(),record=DB.current();
    var items=c.plan.map(function(x,i){return {index:i,text:x,done:!!c.done[i]}}).filter(function(x){return x.text});
    window.ADNReact.profileFollowup(host,{items:items,retest:pfRetestText(),enabled:!!pfRetest(),onCalendar:pfIcs,
      draft:pfEnc&&pfEnc.rec===record?pfEnc.txt:null,canSend:!!window.afSetNote,message:pfEncMsg,
      onToggle:function(i){c.done[i]=!c.done[i];saveStore();pfEncMsg='';pfEnc=c.done[i]?{rec:record,txt:pfEncText(c.plan[i])}:null;pfSuiviPlan()},
      onDraft:function(action,txt){
        txt=String(txt||'').trim();
        if(action==='no'){pfEnc=null;pfEncMsg='';pfSuiviPlan();return}
        if(!txt){pfEncMsg='Le message est vide.';pfSuiviPlan();return}
        if(action==='copy'){try{navigator.clipboard.writeText(txt).then(function(){pfEncMsg='Message copié.';pfSuiviPlan()},function(){pfEncMsg='Copie impossible sur cet appareil.';pfSuiviPlan()})}catch(e){pfEncMsg='Copie impossible sur cet appareil.';pfSuiviPlan()}return}
        if(action==='send'){if(!window.afSetNote){pfEncMsg='Envoi indisponible ici : copie le message.';pfSuiviPlan();return}
          pfEnc.txt=txt;pfEncMsg='Envoi…';pfSuiviPlan();window.afSetNote(txt).then(function(m){if(/^Message du mois/.test(m||''))pfEnc=null;pfEncMsg=m||'';if(DB.current()===record)pfSuiviPlan()})}
      }})}

  function profRoute(id){
    if(id==='mental'){try{sessionStorage.removeItem('adnBack')}catch(e){}}
    if(id==='rapport'||id==='fiche')render();
    if(id==='terrain')pfTerrain();
    else if(id==='mental')pfMentalPage();
    else if(id==='synthese')pfSynth();
    else if(id==='bilans')pfRenderBilans();
    else if(id==='restit'){pfBindCoach();pfCoachFill()}
    else if(id==='suivi')pfSuiviPlan();
  }

  /* =====================================================================
     OBSERVATION VIDÉO DE TERRAIN (entraînement, match) : Gemini
     store.__terrain = [{id,at,date,ctx,mode,lib,sport,text,ret,deleted}]
     ===================================================================== */
  var TR_CTX={entrainement:'Entraînement',match:'Match',autre:'Autre situation'};
  var TR_ADJ={
    golf:"Routine avant chaque coup, tempo entre les coups, réaction après un mauvais coup, gestes ou paroles entre les coups, évolution au fil des trous.",
    tir:"Routine entre les tirs, stabilité avant le lâcher, réaction après un mauvais tir, régularité du rythme sur la série.",
    tennis:"Routine entre les points et au service, langage corporel après un point perdu, réaction aux temps faibles, régularité sur les jeux importants.",
    basket:"Routine au lancer franc, réaction après une perte de balle ou une faute, retour en défense, communication, langage corporel après une erreur.",
    foot:"Routine sur coups de pied arrêtés ou penalty, réaction après une erreur ou un but encaissé, communication, replacement après une perte de balle.",
    hand:"Routine au jet de 7 m, réaction après une erreur ou un arrêt adverse, communication, replacement défensif.",
    volley:"Routine au service, réaction après un point perdu, communication entre les points, regard et attitude en réception.",
    combat:"Garde et regard, réaction après un coup reçu, gestion entre les rounds ou les séquences, régulation émotionnelle, enchaînements sous pression.",
    running:"Gestion de l'allure, signes de fatigue, relances, régularité de l'attitude dans les moments difficiles.",
    velo:"Gestion de l'effort, signes de fatigue, relances, régularité de l'attitude dans les moments difficiles.",
    natation:"Régularité de la nage, gestion du rythme, signes de fatigue, attitude avant et après l'épreuve.",
    autre:"Routine, regard, réaction aux erreurs, communication, évolution au fil de la séquence."
  };
  function trSystem(s,ctx,mode,pm){
    var L=["Tu es l'assistant d'observation vidéo d'un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin). Tu observes un "+(ctx==='match'?'match':(ctx==='entrainement'?'entraînement':'moment de pratique'))+(s&&SPORTS[s]?' de '+SPORTS[s].label.toLowerCase():'')+'.',
      "Ta sortie est une matière brute destinée au praticien : il relit, trie et décide. Elle n'est pas transmise telle quelle à l'athlète.",
      "RÈGLES IMPÉRATIVES",
      "- Aucun diagnostic, aucun avis médical, aucune correction technique du geste, aucun jugement de valeur sur la personne. Formule des hypothèses de travail à vérifier avec l'athlète.",
      "- Distingue toujours ce qui est OBSERVÉ (visible, daté), ce qui est INTERPRÉTÉ (hypothèse) et ce qui est INCERTAIN (cadrage, distance, qualité).",
      "- Donne l'heure dans la vidéo (mm:ss) pour chaque moment cité. Ne cite jamais un moment dont tu n'es pas sûr de l'heure.",
      "- Ne transcris ni n'utilise aucun nom propre, prénom ni numéro de licence entendu ou lu dans la vidéo. Désigne les personnes par leur rôle (« l'athlète », « un coéquipier », « l'entraîneur », « l'arbitre »).",
      "- Si tu ne peux pas suivre la personne ciblée de façon fiable, dis-le plutôt que de deviner.",
      "- Signale une détresse apparente, une douleur ou une blessure en premier et recommande d'en parler au praticien et, si besoin, à un professionnel de santé.",
      "- Réponds en français, sans émoji, avec des titres « ## »."];
    if(mode==='equipe')L.push("- LECTURE D'ÉQUIPE : décris des dynamiques collectives (énergie, communication, réactions groupées, soutien, temps faibles) sans identifier ni décrire physiquement aucun individu, surtout s'il peut s'agir de mineurs. Aucune comparaison entre personnes.");
    else L.push("- ATHLÈTE CIBLÉ : observe uniquement la personne désignée par le praticien ; les autres ne sont décrits que par leur rôle et seulement en lien avec ses réactions.");
    L.push("OBSERVATIONS À RELEVER",(TR_ADJ[s]||TR_ADJ.autre));
    if(pm)L.push("PRÉFÉRENCE MOTRICE ET BIOMÉCANIQUE (hypothèses de travail, niveau « à tester »)","Ajoute une section « ## Préférence motrice et biomécanique » : décris la marche et les déplacements naturels (initiés par le haut du corps avec foulée rebondie, ou par le bas avec appui rasant), les appuis, le rythme, les gestes spontanés, la manière de balayer l'espace du regard, et les différences avec les moments sous pression. Reste descriptif et donne l'heure de chaque observation. Ne mesure aucun angle, ne corrige aucun geste, ne pose aucun diagnostic ; toute douleur ou gêne visible est signalée pour orientation vers un kinésithérapeute ou un médecin.");
    L.push("STRUCTURE","## Cadrage : ce qui est filmé, la qualité, les limites",
      "## Moments marquants : heure, ce qui se passe, réaction observée, lecture possible (étiquetée observé / interprété / incertain)",
      "## Routines et régularité","## Réactions aux erreurs, à l'arbitrage, au score, aux consignes","## Communication et langage corporel",
      "## Évolution du début à la fin : fatigue, concentration, énergie","## Ce qui n'a pas pu être observé","## Questions à poser en séance"+(mode==='equipe'?' à l\'équipe':' à l\'athlète'));
    return L.join('\n');
  }
  function trList(){return (store.__terrain||[]).filter(function(x){return !x.deleted}).sort(function(a,b){return (a.date||'')<(b.date||'')?1:-1})}
  function trMd(x){return '# Observation vidéo : '+TR_CTX[x.ctx]+' · '+(x.mode==='equipe'?'lecture d\'équipe':'athlète ciblé')+(x.lib?' · '+x.lib:'')+'\nDate : '+fmt(x.date)+(x.sport&&SPORTS[x.sport]?'\nSport : '+SPORTS[x.sport].label:'')+'\n\n'+x.text+(x.ret?'\n\n## Ce que je retiens\n'+x.ret:'')}
  function pfTerrain(){
    var el=$('#terrain');if(!el)return;
    window.ADNReact.release(el);el.replaceChildren();window.ADNReact.terrainForm(el,{date:today(),contexts:Object.keys(TR_CTX).map(function(k){return {id:k,label:TR_CTX[k]}})});
    $('#tr-go').onclick=function(){
      var st=$('#tr-st'),why=iaReady('gem');if(why){st.textContent=why;return}
      var files=[].slice.call($('#tr-files').files||[]);if(!files.length){st.textContent='Choisis au moins une vidéo.';return}
      var btn=this,status=function(t){st.textContent=t},parts=[],mode=$('#tr-mode').value,ctx=$('#tr-ctx').value;btn.disabled=true;
      videoGuard(files).then(function(go){
        if(!go)throw {cancel:true};
        return files.reduce(function(p,f){return p.then(function(){return videoPart(f,status).then(function(x){parts.push(x)})})},Promise.resolve());
      }).then(function(){
        status('Analyse en cours par Gemini (peut prendre plusieurs minutes pour une longue vidéo)…');
        var intro='Vidéos fournies : '+files.length+' fichier(s). Contexte : '+TR_CTX[ctx].toLowerCase()+'. Vue : '+(mode==='equipe'?'lecture d\'équipe':'athlète ciblé')+'.'+
          (mode==='athlete'&&$('#tr-rep').value.trim()?'\nRepère de l\'athlète dans l\'image : '+$('#tr-rep').value.trim():'')+
          ($('#tr-focus').value.trim()?'\nCe que le praticien veut regarder : '+$('#tr-focus').value.trim():'');
        parts.push({text:pseudo(intro)});
        return gemGenerate(trSystem(sport(),ctx,mode,$('#tr-pm').checked),parts);
      }).then(function(t){$('#tr-res').value=t;status('Analyse reçue. Relis-la, corrige, puis enregistre.')})
      .catch(function(e){status(e&&e.cancel?'Envoi annulé : aucune vidéo n\'a été transmise.':'Échec : '+e.message)}).then(function(){btn.disabled=false});
    };
    $('#tr-save').onclick=function(){
      var t=$('#tr-res').value.trim(),r=$('#tr-ret').value.trim();
      if(!t&&!r){$('#tr-st').textContent='Rien à enregistrer.';return}
      (store.__terrain=store.__terrain||[]).push({id:'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:new Date().toISOString(),date:$('#tr-date').value||today(),ctx:$('#tr-ctx').value,mode:$('#tr-mode').value,lib:$('#tr-lib').value.trim(),sport:sport()||'',text:t,ret:r});
      saveStore();$('#tr-res').value='';$('#tr-ret').value='';$('#tr-files').value='';$('#tr-st').textContent='Observation enregistrée.';pfTerrainList();
    };
    pfTerrainList();
  }
    function pfTerrainList(){
    var host=$('#tr-list');if(!host)return;host.classList.add('solo-list');window.ADNReact.terrainHistory(host,{records:trList().map(function(x){return {id:x.id,date:fmt(x.date),context:TR_CTX[x.ctx]||'',team:x.mode==='equipe',label:x.lib||'',text:x.text||'',retained:x.ret||''}}),onCopy:function(id){var x=trList().find(function(y){return y.id===id});if(x)copy(trMd(x),'Observation copiée.')},onDelete:function(id){if(!confirm('Supprimer cette observation ?'))return;var i=store.__terrain.findIndex(function(y){return y.id===id});if(i>=0)store.__terrain[i]={id:id,deleted:true,at:new Date().toISOString()};saveStore();pfTerrainList()}});
  }


  /* =====================================================================
     PROFIL MENTAL dans le profilage : lu dans la dernière passation de quelques tests mentaux
     ===================================================================== */
  var PF_MT=['checkup','forcementale','habiletes','habiletesbase','confiance'];
  var pfMemo={k:'',v:null};
  function pfMtOk(T){var s=sport(),o=T.only,n=T.not;return (!o||(s&&o.indexOf(s)>-1))&&!(n&&s&&n.indexOf(s)>-1)}
  function pfMentalData(){
    var tests=PF_MT.filter(function(tid){return TM.tests[tid]&&pfMtOk(TM.tests[tid])}),last={};
    tests.forEach(function(tid){
      var ss=tmSessions(tid).filter(function(x){return Object.keys(x.answers||{}).length}).sort(function(x,y){return tmKey(x)<tmKey(y)?-1:1});
      last[tid]=ss.length?ss[ss.length-1]:null;
    });
    var key=DB.current()+'|'+sport()+'|'+tests.map(function(tid){var se=last[tid];return tid+':'+(se?se.id+'/'+(se.updatedAt||'')+'/'+Object.keys(se.answers||{}).length:'')}).join('|');
    if(pfMemo.k===key&&pfMemo.v)return pfMemo.v;
    var out=tests.map(function(tid){
      var se=last[tid],T=TM.tests[tid];
      if(!se)return {tid:tid,title:TM.resolve(T,null).title,done:false};
      try{
        var t=TM.resolve(T,se),a=TM.analyze(t,se,tmPrevious(tid,se));
        var u=tmUnits(t,a).filter(function(x){return x.norm!=null&&!(t.sections||[]).some(function(s){return s.id===x.id&&s.noCR})});
        return {tid:tid,title:t.title,done:true,se:se,t:t,a:a,units:u,
          strong:u.filter(function(x){return x.level==='strong'}).sort(function(x,y){return y.norm-x.norm}),
          mid:u.filter(function(x){return x.level==='mid'}),
          weak:u.filter(function(x){return x.level==='weak'}).sort(function(x,y){return x.norm-y.norm})};
      }catch(e){return {tid:tid,title:TM.resolve(T,null).title,done:false}}
    });
    pfMemo={k:key,v:out};return out;
  }
  function pfCross(D){
    var all=[];D.forEach(function(d){if(d.done)d.units.forEach(function(u){all.push({l:u.label,lv:u.level})})});
    function has(re,lv){return all.some(function(x){return x.lv===lv&&re.test(x.l)})}
    var sc=screen(),out=[],fx=num('foc-fix');
    if(has(/confiance/i,'weak')&&sc.fails.length)out.push('Confiance à travailler dans les tests, et limitation(s) à l\'écran physique ('+sc.fails.map(function(x){return x.n}).join(', ')+') : voir si la retenue dans le geste vient d\'abord de la limitation physique plutôt que d\'un manque de confiance.');
    if(has(/concentr|attention|focus/i,'weak')&&fx!==null&&fx<=4)out.push('Concentration à travailler dans les tests et fixation du regard faible ('+fx+'/10) : lien à explorer ; la routine regard peut servir de point d\'appui.');
    if(has(/confiance/i,'strong')&&sc.ok.length>=3)out.push('Confiance solide et écran physique réussi sur '+sc.ok.length+' items : base favorable pour monter l\'exigence progressivement.');
    return out;
  }
  function pfNames(arr,n){return arr.slice(0,n).map(function(x){return x.label}).join(', ')}
    function pfMentalPage(){
    var host=$('#mental');if(!host)return;var D=pfMentalData();function back(){try{sessionStorage.setItem('adnBack','#/p/mental')}catch(e){}}
    window.ADNReact.mentalProfile(host,{tests:D.map(function(d){return {id:d.tid,title:d.title,done:d.done,session:d.done?d.se.id:undefined,date:d.done?tmDate(d.se.date):'',score:d.done&&!d.t.noGlobal&&d.a.globalMean!=null?tmFmt(d.a.globalMean)+'/10':'',alerts:d.done?(d.a.alerts||[]).map(function(x){return x.text}):[],units:d.units||[],strong:d.done?pfNames(d.strong,5):'',mid:d.done?pfNames(d.mid,5):'',weak:d.done?pfNames(d.weak,5):''}}),cross:pfCross(D),onBack:back,onNew:function(id){if(!sport()){$('#toolMsg').textContent='Choisis d’abord le sport de l’athlète.';return}var se=tmCreate(id);back();location.hash='#/t/'+id+'/'+se.id}});
  }

  function pfMentalDocument(){
    if(!on('pf-mental-rap'))return [];var D=pfMentalData().filter(function(d){return d.done});if(!D.length)return [];
    var blocks=[{kind:'paragraph',muted:true,text:"Auto-évaluations de l'athlète (tests mentaux) : sa perception, à confirmer en séance, pas un diagnostic."}];
    D.forEach(function(d){blocks.push({kind:'paragraph',label:d.title,text:'('+fmt(d.se.date)+')'+(d.strong.length?' : points forts, '+pfNames(d.strong,4):'')+(d.mid.length?' ; à consolider, '+pfNames(d.mid,4):'')+(d.weak.length?' ; axes de progression, '+pfNames(d.weak,4):'')+'.'})});
    var X=pfCross(pfMentalData());if(X.length){blocks.push({kind:'paragraph',label:'Croisements physique / mental (hypothèses à tester) :'});blocks.push({kind:'list',items:X})}return blocks;
  }
  function pfMentalHandout(){
    if(!on('pf-mental-fiche'))return [];var D=pfMentalData().filter(function(d){return d.done}),st=[],wk=[],blocks=[];
    function add(arr,l){if(arr.indexOf(l)<0)arr.push(l)}D.forEach(function(d){d.strong.slice(0,3).forEach(function(x){add(st,x.label)});d.weak.slice(0,3).forEach(function(x){add(wk,x.label)})});
    if(st.length)blocks.push({kind:'paragraph',label:'Ce qui est déjà bien en place :',text:st.slice(0,5).join(', ')+'.'});if(wk.length)blocks.push({kind:'paragraph',label:"Ce qu'on va travailler ensemble :",text:wk.slice(0,5).join(', ')+'.'});return blocks;
  }
