  /* =====================================================================
     TESTS MENTAUX : moteur, écrans (liste, passation, résultat), IA, exports
     Les passations sont rangées dans le dossier de l'athlète : store.__tests = { <idTest>: [passations] }.
     Une passation supprimée laisse une pierre tombale {id, deleted, updatedAt} pour se propager à la fusion.
     ===================================================================== */
  var TM={tests:{},order:[]};
  /* 5.12.134 (audit, validé par Darius) : dimensions nommées d'après la difficulté alors que 10 = peu de difficulté : le titre affiché reçoit « (10 = faible) » (ou une précision propre), pour la lisibilité. */
  var TM_LOW={'blessure.peur':1,'apresblessure.peur':1,'chargesport.cha':1,'chargesport.pre':1,'poulsgroupe.pression':1,'poulsgroupe.corps':' (10 = sans gêne)','poulsathlete.pression':1,'poulsathlete.corps':' (10 = sans gêne)','parentssport.att':1,'parent.pre':1,'parent.dir':1,'parent.ter':1,'parentmiroir.pre':1,'parentmiroir.dir':1,'parentmiroir.ter':1,'parentvecu.cmp':1,'parentvecu.org':1,'parentvecu.dev':1,'parentvecu.clb':1,'fatigue.phys':1,'fatigue.ment':1,'anxetat.cog':1,'anxetat.som':1,'anxetat.lut':1,'procrastination.emo':1,'procrastination.dis':1,'procrastination.csq':1,'phobie.peur':1,'phobie.evit':1,'phobie.ret':1,'habitude.envie':1,'habitude.cons':1,'anxcab.inq':1,'anxcab.evit':1,'anxcab.pan':1,'anxcab.soc':1,'deuil.evit':1,'deuil.cul':1,'deuil.man':1,'couple.conf':1,'douleur.cat':1,'douleur.peur':1,'douleur.ret':1,'obsessions.evit':1,'obsessions.obs':1,'obsessions.rit':1,'perfectionnisme.dou':1,'perfectionnisme.pre':1,'colere.dec':1,'colere.exp':1,'emotionssport.dec':1,'emotionssport.vis':1,'poids.met':' (10 = peu utilisées)','poids.hum':' (10 = peu touchée)','transition.rep':1,'mesreactions.evi':1,'mesreactions.imp':1,'legitime.imp':1,'legitimecoach.imp':1,'reactionscoach.evi':1,'reactionscoach.irr':1,'usurecoach.epu':1,'usurecoach.cha':1,'usurecoach.eco':1,'usurecoach.sol':1,'audit.dep':1,'audit.cons':1,'audit.cq':1,'pcl5.B':1,'pcl5.C':1,'pcl5.D':1,'pcl5.E':1,'abq.epe':1,'abq.dev':1,'abq.rsa':1,'apsq.reg':' (10 = peu de difficultés)','apsq.perf':' (10 = peu de difficultés)','apsq.fac':' (10 = peu de difficultés)'};
  function tmLowSuffix(t){(t.dimensions||[]).forEach(function(d){var s=TM_LOW[t.id+'.'+d.id];if(!s)return;function add(v){if(typeof v!=='string'||/10 ?=/.test(v))return v;return v+(s===1?(/^\S+s\b/i.test(v)?' (10 = faibles)':' (10 = faible)'):s)}if(typeof d.title==='string')d.title=add(d.title);else if(d.title&&typeof d.title==='object'){var o={};for(var k in d.title)o[k]=add(d.title[k]);d.title=o}})}
  TM.register=function(t){tmLowSuffix(t);TM.tests[t.id]=t;if(TM.order.indexOf(t.id)<0)TM.order.push(t.id)};

  /* ---------- Utilitaires ---------- */
  function tmNum(x){return typeof x==='number'&&isFinite(x)}
  function tmR1(x){return Math.round(x*10)/10}
  function tmFmt(n){return n==null?'–':String(n).replace('.',',')}
  function tmEsc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}

  /* Identifiant de passation (importé d'une sauvegarde) : encodé pour une URL, jamais concaténé brut. */
  function tmSid(x){return encodeURIComponent(String(x==null?'':x))}

  function tmDate(d){if(!d)return '';var x=new Date(d);return isNaN(x)?tmEsc(d):x.toLocaleDateString('fr-FR')}
  function tmUid(){return 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
  /* Photo d'une fiche (ou d'un import) : data-URL JPEG stricte, jamais un attribut injectable. */
  function tmPhotoOk(x){return typeof x==='string'&&x.length<=200000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x)}
  function tmIso(){return new Date().toISOString()}
  var TM_LEVEL={strong:'Point fort',mid:'À consolider',weak:'Axe de progression'};

  /* ---------- Moteur : variantes par sport, seuils, analyse ---------- */
  // Option d'item : notFor / onlyFor = listes de sports ou de familles (ex. ['endurance'], ['combat']).
  function tmForSport(it,s){var k=s&&SPORTS[s]?[s,SPORTS[s].fam]:[];if(it.notFor&&it.notFor.some(function(x){return k.indexOf(x)>-1}))return false;if(it.onlyFor&&!it.onlyFor.some(function(x){return k.indexOf(x)>-1}))return false;return true}
  function tmRv(x,s){return (x&&typeof x==='object'&&!Array.isArray(x))?adj(x,s):x}
  // Renvoie le test avec tous les textes résolus pour le sport courant (et la variante « majeur »).
  TM.resolve=function(test,session,spOverride){
    var s=spOverride||(session&&session.sport)||sport(),adult=!!(session&&session.majeur===true),T={};
    Object.keys(test).forEach(function(k){T[k]=test[k]});
    ['title','subtitle','description','instructions'].forEach(function(k){if(test[k]!==undefined)T[k]=tmTok(tmRv(test[k],s),s)});
    T.sections=test.sections.filter(function(sec){return !sec.only||(s&&sec.only.indexOf(s)>-1)}).map(function(sec){return Object.assign({},sec,{id:sec.id,title:tmTok(tmRv(sec.title,s),s),intro:tmTok(tmRv(sec.intro,s),s),items:sec.items.filter(function(it){return (!it.adultOnly||adult||tmIsCab(s))&&tmForSport(it,s)}).map(function(it){
      var o={};Object.keys(it).forEach(function(k){o[k]=it[k]});
      if(adult&&it.adult)Object.keys(it.adult).forEach(function(k){o[k]=it.adult[k]});
      ['label','short','prompt','hint','scaleTitle','low','high','followUp','effLabel'].forEach(function(k){if(o[k]!==undefined)o[k]=tmTok(tmRv(o[k],s),s)});
      if(o.levers)o.levers={weak:tmRv(o.levers.weak,s)};
      delete o.adult;return o;
    })})});
    if(test.dimensions)T.dimensions=test.dimensions.map(function(d){return Object.assign({},d,{title:tmTok(tmRv(d.title,s),s),short:tmTok(tmRv(d.short,s),s)})});
    if(test.thermometer&&typeof test.thermometer.label==='object')T.thermometer=Object.assign({},test.thermometer,{label:tmTok(tmRv(test.thermometer.label,s),s)});
    var md=TM.modeOf(test,session);
    if(md){ /* version choisie (court / standard / complet) : filtre et ordre des questions */
      var ord={};md.items.forEach(function(id,i){ord[id]=i});
      T.sections=T.sections.map(function(sec){return Object.assign({},sec,{items:sec.items.filter(function(it){return ord[it.id]!==undefined}).sort(function(a,b){return ord[a.id]-ord[b.id]})})}).filter(function(sec){return sec.items.length});
      T.mode=md.id;
    }
    return T;
  };
  TM.modeOf=function(t,se){if(!t.modes||!t.modes.length)return null;var id=(se&&se.mode)||t.defaultMode||t.modes[0].id;return t.modes.filter(function(m){return m.id===id})[0]||t.modes[0]};
  TM.thr=function(t){return Object.assign({strong:7,weak:4},t.thresholds||{})};
  TM.scaleOf=function(t,it){return Object.assign({min:0,max:10},t.scale||{},it.scale||{})};
  TM.items=function(t){return t.sections.reduce(function(a,s){return a.concat(s.items.map(function(i){return Object.assign({sectionId:s.id},i)}))},[])};
  TM.levelOf=function(t,n){if(!tmNum(n)||(t&&t.neutral))return null;var th=TM.thr(t);return n>=th.strong?'strong':n<th.weak+1?'weak':'mid'};
  TM.chartLabel=function(it){return it.inverted&&it.effLabel?it.effLabel:it.label};
  /* Référence d'item lisible : numéro + sujet court (le praticien n'a pas à retourner voir le test) */
  TM.itemRef=function(it){var l=String(it.short||TM.chartLabel(it)||'').replace(/\s+/g,' ').trim();if(!l||l===it.code||/^(q|question|affirmation|item)\s*[a-z]?\d+$/i.test(l))l=String(typeof it.prompt==='string'?it.prompt:'').replace(/\s+/g,' ').trim();if(l.length>52)l=l.slice(0,49).replace(/\s+\S*$/,'')+'…';return it.code+(l&&l!==it.code?' ('+l+')':'')};
  function tmCmp(op,a,b){switch(op){case '>=':return a>=b;case '<=':return a<=b;case '>':return a>b;case '<':return a<b;case '==':return a===b}return false}
  function tmCond(c,x){
    var val;
    if(c.item)val=x.byId[c.item]?x.byId[c.item].norm:null;
    else if(c.section)val=x.secById[c.section]?x.secById[c.section].mean:null;
    else if(c.global)val=x.globalMean;
    else if(c.thermoGap)val=x.thermoGap;
    if(!tmNum(val))return null;
    return tmCmp(c.op,val,c.v);
  }
  function tmRule(r,x){
    var list=r.all||r.any||[],res=list.map(function(c){return tmCond(c,x)});
    if(res.some(function(y){return y===null}))return false;
    return r.any?res.some(Boolean):res.every(Boolean);
  }
  /* Carte de score (outils à total et paliers) : bands = [[max inclus, ton, libellé, conduite], ...], k = palier courant, s = total, lo0 = plus petit total possible.
     Une lecture qui porte `card` fait afficher le total en grand avec la grille (palier courant marqué) en tête de la synthèse. */
  TM.cardOf=function(bands,k,s,max,lo0,unit){
    var lo=lo0||0,rows=bands.map(function(b,i){var r={lo:lo,hi:b[0],label:b[2],tone:b[1],cur:i===k};lo=b[0]+1;return r});
    return {value:s,max:max,unit:unit||('/'+max),label:bands[k][2],tone:bands[k][1],note:bands[k][3]||'',rows:rows};
  };
  // session = { thermo, answers:{id:{text,score}}, ... } ; previous = passation précédente (facultative)
  var TM_WATCH=/suicid|mourir|me tuer|en finir|me faire du mal|me faire mal|idées? noires?|plus envie de vivre|disparaître|me scarifi|m'automutil|\bviol(s|é|ée|er)?\b|harcèl|abus(é|ée|er|e)?\b|on me frappe|il me frappe|elle me frappe|attouchement/i;
  TM.analyze=function(test,session,previous){
    var answers=session.answers||{};
    var items=TM.items(test).map(function(it){
      var a=answers[it.id]||{},sc=TM.scaleOf(test,it);
      var raw=tmNum(a.score)?a.score:null,skipped=false;
      if(it.skipWhen){var rf=answers[it.skipWhen.id];if(rf&&tmNum(rf.score)&&rf.score===it.skipWhen.eq){raw=0;skipped=true}} /* question passée (ex. AUDIT : « jamais » à la question 1) : comptée 0 */
      var eff=raw===null?null:(it.inverted?sc.min+sc.max-raw:raw);
      var norm=(eff===null||it.unscored)?null:(sc.raw?eff:((eff-sc.min)/(sc.max-sc.min))*10); /* scale.raw : la note est déjà sur 10, sans recalage (échelle 1 à 10) */
      return Object.assign({},it,{raw:raw,eff:eff,norm:norm,skipped:skipped,level:TM.levelOf(test,norm),text:(a.text||'').trim(),scale:sc});
    });
    var byId={};items.forEach(function(i){byId[i.id]=i});
    var defs=test.dimensions?test.dimensions.map(function(d){return {id:d.id,title:d.title,short:d.short,levers:d.levers,followUp:d.followUp,its:items.filter(function(i){return i.dim===d.id})}}).filter(function(d){return d.its.length})
      :test.sections.map(function(s){return {id:s.id,title:s.title,short:s.short,its:items.filter(function(i){return i.sectionId===s.id})}});
    var sections=defs.map(function(d){
      var sc=d.its.filter(function(i){return i.norm!==null});
      var tot=d.its.filter(function(i){return !i.unscored}).length,need=tot>=3?Math.max(2,Math.ceil(tot*0.6)):1;
      var few=sc.length>0&&sc.length<need; /* trop peu de réponses : pas de note pour ce bloc */
      var mean=(sc.length&&!few)?tmR1(sc.reduce(function(a,i){return a+i.norm},0)/sc.length):null;
      return {id:d.id,title:d.title,short:d.short,levers:d.levers,followUp:d.followUp,mean:mean,few:few,level:TM.levelOf(test,mean),items:d.its};
    });
    var secById={};sections.forEach(function(s){secById[s.id]=s});
    var scored=items.filter(function(i){return i.norm!==null});
    /* Même règle que les blocs, appliquée à l'ensemble : une moyenne globale ne se lit pas sur une passation partielle. */
    var totAll=items.filter(function(i){return !i.unscored}).length;
    var needAll=totAll>=3?Math.max(2,Math.ceil(totAll*0.6)):1;
    var fewAll=scored.length>0&&scored.length<needAll;
    var globalMean=(scored.length&&!fewAll&&!test.noGlobal)?tmR1(scored.reduce(function(a,i){return a+i.norm},0)/scored.length):null;
    if(globalMean!==null&&test.dimensions){var dm=sections.filter(function(x){return x.mean!==null});if(dm.length)globalMean=tmR1(dm.reduce(function(a,x){return a+x.mean},0)/dm.length)} /* dimensions de tailles inégales : chacune pèse autant */
    var thermo=tmNum(session.thermo)?session.thermo:null,thermoNorm=null;
    if(thermo!==null&&test.thermometer){var th=test.thermometer;thermoNorm=((thermo-(th.min||0))/((th.max||10)-(th.min||0)))*10}
    var thermoGap=thermoNorm!==null&&globalMean!==null?tmR1(thermoNorm-globalMean):null;
    var units=scored;
    if(test.dimensions){ /* lecture par dimension : points forts et axes de progression portent sur les moyennes */
      units=sections.filter(function(x){return x.mean!==null}).map(function(x){return {id:x.id,code:'',label:x.title,short:x.short||x.title,norm:x.mean,level:x.level,levers:x.levers,followUp:x.followUp}});
      units.forEach(function(u){byId[u.id]=u});
    }
    var strengths=units.filter(function(i){return i.level==='strong'}).sort(function(a,b){return b.norm-a.norm});
    var weaknesses=units.filter(function(i){return i.level==='weak'}).sort(function(a,b){return a.norm-b.norm});
    var mids=units.filter(function(i){return i.level==='mid'}).sort(function(a,b){return a.norm-b.norm});
    var priorities=weaknesses.concat(mids).slice(0,3);
    var ctx={byId:byId,secById:secById,globalMean:globalMean,thermoGap:thermoGap},insights=[];
    (test.insights||[]).forEach(function(r){if(tmRule(r,ctx))insights.push({tone:r.tone||'info',text:tmRv(r.text,sport())})});
    if(thermoGap!==null&&thermoGap>=2)insights.push({tone:'info',text:'Le thermomètre global ('+thermo+'/10) est nettement au-dessus de la moyenne des réponses ('+tmFmt(globalMean)+'/10) : possible minimisation, ou difficultés ressenties surtout sur des points précis. À explorer.'});
    if(thermoGap!==null&&thermoGap<=-2)insights.push({tone:'warn',text:'Le thermomètre global ('+thermo+'/10) est nettement sous la moyenne des réponses ('+tmFmt(globalMean)+'/10) : quelque chose pèse peut-être hors du questionnaire. À explorer en début de séance.'});
    if(globalMean!==null&&globalMean>=8.5&&scored.length>=5&&!test.dimensions)insights.push({tone:'info',text:'Scores très élevés partout : vérifier la cohérence avec les réponses écrites (désirabilité sociale possible, ou vrai socle solide).'});
    var ans=sections.filter(function(s){return s.mean!==null});
    /* 5.12.147 : option `noBlocks` (tests où une note haute n'est ni « solide » ni « fragile », comme « Pourquoi l'école est difficile ») */
    if(ans.length>=2&&!test.noBlocks){
      var so=ans.slice().sort(function(a,b){return b.mean-a.mean}),hi=so[0],lo=so[so.length-1];
      if(hi.mean-lo.mean>=1.5)insights.push({tone:'info',text:'Bloc le plus solide : '+hi.title+' ('+tmFmt(hi.mean)+'/10). Bloc le plus fragile : '+lo.title+' ('+tmFmt(lo.mean)+'/10).'});
    }
    var missing=[];
    items.forEach(function(i){
      if(i.norm!==null&&i.text===''&&i.hasText!==false&&!i.unscored&&!i.textOptional)missing.push({code:TM.itemRef(i),msg:'note sans réponse écrite'});
      if(i.norm===null&&i.text!==''&&!i.unscored)missing.push({code:TM.itemRef(i),msg:'réponse écrite sans note'});
    });
    var evolution=null;
    if(previous){
      var pa=TM.analyze(test,previous);
      var evRows=test.dimensions?units:items.filter(function(i){return !i.unscored});
      evolution={date:previous.date,globalDelta:globalMean!==null&&pa.globalMean!==null?tmR1(globalMean-pa.globalMean):null,
        items:evRows.map(function(i){var p=pa.byId[i.id];var d=i.norm!==null&&p&&p.norm!==null?tmR1(i.norm-p.norm):null;return {id:i.id,prev:p&&p.norm,cur:i.norm,delta:d,sure:d!==null&&Math.abs(d)>=1}})}; /* sure : écart d'au moins 1 point sur 10 */
    }
    var sessionQuestions=priorities.filter(function(i){return i.followUp}).slice(0,4).map(function(i){return {code:i.code,label:TM.chartLabel(i),q:i.followUp}});
    var planDraft=test.fixedPlan?test.fixedPlan.slice():priorities.map(function(i){
      var lever=(i.levers&&i.levers.weak)||'à préciser avec la personne : la situation concrète, le signe observable d’un progrès, l’échéance.';
      return TM.chartLabel(i)+' ('+tmFmt(tmR1(i.norm))+'/10) : '+lever;
    });
    var done=scored.length,total=items.filter(function(i){return !i.unscored}).length;
    if(test.textOnly){done=items.filter(function(i){return i.text!==''}).length;total=items.length}
    if(test.readings)test.readings(items,sections,session).forEach(function(r){insights.push(r)});
    var alerts=test.alerts?test.alerts(items,sections,session):[];
    /* Repérage local de mots de détresse dans les réponses écrites (praticien seul, jamais un diagnostic) */
    var wd=[];
    items.forEach(function(i){if(i.text&&TM_WATCH.test(i.text))wd.push(TM.itemRef(i))});
    if(wd.length)alerts=alerts.concat([{tone:'warn',text:'Mots à lire avec attention dans les réponses écrites ('+wd.join(', ')+') : détresse, idées noires, violence ou danger possibles. Repérage automatique par mots, qui peut se tromper : relire les réponses. Idées suicidaires : 3114 (24 h/24) ; mineur en danger : 119.'}]);
    var skipped=items.filter(function(i){return i.noAI&&!i.unscored&&i.norm===null&&i.text===''});
    if(test.alerts&&skipped.length)alerts=alerts.concat([{tone:'info',text:'Question sensible non répondue ('+skipped.map(TM.itemRef).join(', ')+') : l\'absence d\'alerte ne vaut pas absence de difficulté. À aborder en séance.'}]);
    return {alerts:alerts,items:items,units:units,byId:byId,sections:sections,globalMean:globalMean,thermo:thermo,thermoGap:thermoGap,strengths:strengths,weaknesses:weaknesses,mids:mids,
      insights:insights,missing:missing,evolution:evolution,sessionQuestions:sessionQuestions,planDraft:planDraft,
      completion:{done:done,total:total,complete:done===total&&(!test.thermometer||thermo!==null)}};
  };

  /* État de saisie pour l'interface : les règles de cotation restent celles du moteur. */
  function tmEntryState(t,a){
    var missing=a.items.filter(function(i){return t.textOnly?!i.text:!i.unscored&&(i.raw===null||(i.hasText!==false&&!i.textOptional&&!i.text))});
    var thermo=!!t.thermometer&&a.thermo===null;
    return {empty:!a.items.some(function(i){return i.raw!==null||i.text}),missing:missing,thermo:thermo,
      complete:a.completion.complete&&!missing.length};
  }


  /* ---------- Passations dans le dossier de l'athlète ---------- */
  function tmAll(tid){return (store.__tests&&store.__tests[tid])||[]}
  function tmSessions(tid){return tmAll(tid).filter(function(x){return !x.deleted})}
  function tmSession(tid,sid){return tmSessions(tid).filter(function(x){return x.id===sid})[0]||null}
  function tmKey(x){return (x.date||'')+'|'+(x.createdAt||'')}
  function tmSorted(tid){return tmSessions(tid).slice().sort(function(a,b){return tmKey(a)<tmKey(b)?-1:1})}
  function tmPrevious(tid,cur){
    return tmSorted(tid).filter(function(x){return x.id!==cur.id&&tmKey(x)<tmKey(cur)&&Object.keys(x.answers||{}).length}).pop()||null;
  }
  /* 5.12.54 : une passation ouverte puis refermée sans rien saisir n'est pas une passation incomplète : elle est retirée (marqueur de suppression, comme ailleurs) à l'affichage de la liste. */
  function tmPurgeEmpty(keep){
    var ch=false,T=store.__tests||{};
    Object.keys(T).forEach(function(tid){(T[tid]||[]).forEach(function(se,i){
      if(!se||se.deleted||se.id===keep)return;
      var c=se.coach||{},pl=(c.plan||[]).join('');
      if(Object.keys(se.answers||{}).some(function(k){var a=se.answers[k]||{};return (a.score!=null&&a.score!=='')||(String(a.text||'').trim()&&!(se.pre&&se.pre[k]===a.text))||(a.parts||[]).some(function(x){return x!=null})})||se.thermo!=null||se.seance||se.ai||c.observations||c.strengths||c.weaknesses||pl||se.envoi||se.from)return;
      T[tid][i]={id:se.id,deleted:true,updatedAt:tmIso()};ch=true})});
    if(ch)saveStore();return ch;
  }
  var tmResetSnap=null;
  function tmCreate(tid){
    store.__tests=store.__tests||{};store.__tests[tid]=store.__tests[tid]||[];
    var t=tmIso(),s={id:tmUid(),testId:tid,createdAt:t,updatedAt:t,date:today(),majeur:(sport()==='coach'||window.TM_ADULT===true?true:(window.TM_MINOR===true?false:null)),seance:'',thermo:null,answers:{},
      coach:{observations:'',strengths:'',weaknesses:'',plan:['','','']},ai:null};
    var T0=TM.tests[tid];
    if(T0&&typeof T0.prefill==='function'){ /* reprise de la passation précédente du dossier (ex. engagements de l'entretien) : texte seulement, mémorisé dans `pre` pour que l'ouverture sans saisie reste une passation vide */
      var prevs=store.__tests[tid].filter(function(x){return x&&!x.deleted&&x.answers}).sort(function(a,b){return a.createdAt<b.createdAt?1:-1}),pf={};
      for(var q=0;q<prevs.length&&!Object.keys(pf).length;q++)pf=T0.prefill(prevs[q])||{};
      var pk=Object.keys(pf);if(pk.length){s.pre={};pk.forEach(function(k){s.answers[k]={text:pf[k]};s.pre[k]=pf[k]})}
    }
    store.__tests[tid].push(s);saveStore();return s;
  }
  function tmUndoInfo(){
    var last=DB.meta('lastTestDelete');
    if(last&&Date.now()-last.deletedAt>7*864e5){DB.meta('lastTestDelete',null);return null}
    if(!last||DB.current()!==last.playerId)return null;
    var a=tmAll(last.tid),t=a.find(function(x){return x.id===last.sid});
    if(!t||!t.deleted||t.updatedAt!==last.at){DB.meta('lastTestDelete',null);return null}
    return last;
  }
  function tmDelete(tid,sid){
    var a=tmAll(tid),i=a.findIndex(function(x){return x.id===sid});
    if(i>=0&&!a[i].deleted){var at=tmIso();DB.meta('lastTestDelete',{playerId:DB.current(),tid:tid,sid:sid,session:JSON.parse(JSON.stringify(a[i])),at:at,deletedAt:Date.now()});a[i]={id:sid,deleted:true,updatedAt:at}}
    saveStore();
  }
  function tmUndoDelete(){
    var last=tmUndoInfo();if(!last)return false;
    var a=tmAll(last.tid),i=a.findIndex(function(x){return x.id===last.sid});
    if(i<0||!a[i].deleted||a[i].updatedAt!==last.at)return false;
    last.session.updatedAt=tmIso();a[i]=last.session;DB.meta('lastTestDelete',null);saveStore();return true;
  }
  var tmTimer=null;
  function tmTouch(se){if(!ATH&&typeof DB!=="undefined"&&DB.pending)DB.pending();se.updatedAt=tmIso();clearTimeout(tmTimer);tmTimer=setTimeout(tmFlush,250)}
  function tmFlush(){if(tmTimer){clearTimeout(tmTimer);tmTimer=null;saveStore()}}
  function tmCommit(se){if(se)se.updatedAt=tmIso();clearTimeout(tmTimer);tmTimer=null;saveStore()}
  window.addEventListener('pagehide',tmFlush);
  window.addEventListener('beforeunload',tmFlush);
  function tmScoreOf(tid,se){var t=TM.resolve(TM.tests[tid],se);return TM.analyze(t,se)}

  /* ---------- Graphiques ---------- */

  function tmCats(t,a){if(!t.dimensions||!t.catLabels)return [];var o=[];Object.keys(t.catLabels).forEach(function(k){var ids=t.dimensions.filter(function(d){return d.cat===k}).map(function(d){return d.id});var us=a.units.filter(function(u){return ids.indexOf(u.id)>=0&&u.norm!=null});if(us.length){var m=us.reduce(function(x,u){return x+u.norm},0)/us.length;o.push({title:t.catLabels[k],mean:m,level:TM.levelOf(t,m)})}});return o}

  /* Écran résultat : synthèse lisible (verdict, classement, détail replié) */



  /* Réponses écrites, rangées par section : lisibles comme une fiche (tests sans note : c'est tout le résultat) */


    function tmEvolutionModel(tid){
    var ss=tmSorted(tid).filter(function(x){return Object.keys(x.answers||{}).length});if(!ss.length)return null;
    var an=ss.map(function(se){return {se:se,a:tmScoreOf(tid,se)}}),cols=an.slice(-6),t=TM.resolve(TM.tests[tid],cols[cols.length-1].se);
    return {noGlobal:!!t.noGlobal,points:an.filter(function(x){return x.a.globalMean!=null}).map(function(x){return {label:tmDate(x.se.date),v:x.a.globalMean}}),dates:cols.map(function(x){return tmDate(x.se.date)}),rows:(t.dimensions?cols[cols.length-1].a.sections:TM.items(t).filter(function(i){return !i.unscored})).map(function(it){return {label:it.title||TM.chartLabel(it),values:cols.map(function(x){var r=x.a.byId[it.id]||{};return {norm:r.norm==null?null:tmR1(r.norm),level:r.level}})}}),means:cols.map(function(x){return x.a.globalMean}),scoreNote:t.scoreNote};
  }


  /* ---------- Écran : liste des tests (#/tests) ---------- */
  /* Prénom et nom obligatoires (deux mots au moins) pour toute passation : c'est ce qui alimente la liste des athlètes. */
  function tmNameMsg(){
    var par=store.__role==='parent',co=sport()==='coach',cb=sport()==='cabinet',n=String(v('f-nom')||'').trim().split(/\s+/).filter(Boolean);
    if(n.length<2)return 'Renseigne le prénom et le nom '+(co?'du coach':(cb?'du client':(par?'du parent':'de l\'athlète')))+' dans la fiche avant de commencer.';
    if(par){var e=String(v('f-enfant')||'').trim().split(/\s+/).filter(Boolean);if(e.length<2)return 'Renseigne le prénom et le nom de l\'athlète concerné.'}
    return '';
  }
  function tmWho(){return v('f-nom')||(store.__role==='parent'?'Parent sans nom':(sport()==='coach'?'Coach sans nom':(sport()==='cabinet'?'Client sans nom':'Athlète sans nom')))}
  /* ---------- Vue d'équipe : moyenne des dernières passations des athlètes d'une même équipe (sans noms) ---------- */
  var TM_COLLECTIF=['foot','basket','hand','volley'];
    function tmViewTeam(box,test){
    tmRunRefresh=null;var ui=tmReact(),generation=++tmResultGeneration;ui.release(box);box.replaceChildren();box.onclick=null;box.onchange=null;box.oninput=null;
    var all=DB.peek?DB.peek():DB.all(),teams={};
    Object.keys(all.players||{}).forEach(function(id){
      var p=all.players[id];if(!p||p.deleted||!p.data)return;
      var d=p.data,eq=String(d['f-equipe']||'').trim(),sp=d['f-sport']||'';if(d.__role==='parent'||sp==='coach'||sp==='cabinet')return;
      if(!eq||(test.only&&test.only.indexOf(sp)<0))return;
      var ss=((d.__tests&&d.__tests[test.id])||[]).filter(function(x){return !x.deleted&&Object.keys(x.answers||{}).length}).sort(function(a,b){return tmKey(a)<tmKey(b)?-1:1});
      if(!ss.length)return;
      var se=ss[ss.length-1],a=TM.analyze(TM.resolve(test,se,sp),se),k=sp+'|'+eq.toLowerCase();
      var TT=(teams[k]=teams[k]||{eq:eq,sp:sp,list:[],ath:[]});TT.list.push(a.units);TT.ath.push({nom:d['f-nom']||'',ok:!!d['ia-consent'],se:se,a:a});
    });

    var state={};Object.keys(teams).forEach(function(k){var T=teams[k],by={};T.list.forEach(function(us){us.forEach(function(u){if(u.norm!=null)(by[u.id]=by[u.id]||{label:u.label,v:[]}).v.push(u.norm)})});state[k]={id:k,name:T.eq,sport:SPORTS[T.sp]?SPORTS[T.sp].label:T.sp,count:T.list.length,status:'',text:'',busy:false,rows:Object.keys(by).map(function(id){var vals=by[id].v,m=vals.reduce(function(x,y){return x+y},0)/vals.length;return {label:by[id].label,norm:m,level:TM.levelOf(test,m),min:Math.min.apply(null,vals),max:Math.max.apply(null,vals),n:vals.length}}).sort(function(a,b){return a.norm-b.norm})}});
    function render(){if(generation!==tmResultGeneration||!box.isConnected)return;ui.teamResults(box,{title:TM.resolve(test,null).title,teams:Object.keys(state).sort().map(function(k){return state[k]}),onCopy:function(k){copy(state[k].text,'Analyse copiée.')},onAnalyze:analyze})}
    function analyze(k){var T=teams[k],st=state[k];if(!T||st.busy)return;var ok=T.ath.filter(function(x){return x.ok}),pr=redacProvider();
      if(!iaHas(pr)){st.status='Ajoute une clé Gemini ou Claude dans Réglages pour activer cette fonction.';render();return}
      if(navigator.onLine===false){st.status="Pas de connexion : l'IA n'est pas disponible hors ligne.";render();return}
      if(ok.length<3){st.status=ok.length+' athlète'+(ok.length>1?'s':'')+' sur '+T.ath.length+" avec l'accord pour l'IA : il en faut au moins 3 (case « Accord … pour l'analyse par IA » dans chaque dossier).";render();return}
      st.busy=true;st.status='Analyse de '+ok.length+' athlètes sur '+T.ath.length+' (accord donné) avec '+iaName(pr)+'…';render();
      iaGen(pr,TM.resolve(test,null).aiSystem?TM_SYS_TEAM+'\nConsigne propre à ce questionnaire (version individuelle, à adapter au groupe) :\n'+TM.resolve(test,null).aiSystem:TM_SYS_TEAM,tmTeamAiText(test,T)).then(function(text){st.text=text;st.status=''}).catch(function(err){st.status='Échec : '+err.message}).then(function(){st.busy=false;render()});
    }
    render();
  }

  /* Analyse collective par l'IA : réponses anonymes (« athlète 1, 2… »), seulement les athlètes qui ont donné leur accord, noms masqués. */
  var TM_SYS_TEAM=[
    "Tu assistes un préparateur mental qui lit, pour un groupe (équipe), les réponses anonymes de plusieurs athlètes au même questionnaire.",
    "Les étiquettes « athlète 1, 2… » sont arbitraires : ne cherche pas à identifier quelqu'un, ne les rapproche pas de personnes réelles, ne cite pas de phrase qui permettrait de reconnaître un athlète.",
    "Produis en français, sans émoji, avec ces titres : « Tendances communes », « Divergences et sous-groupes », « Points d'attention pour le groupe », « Pistes pour une séance collective », « Ce qui manque pour conclure ».",
    "Appuie-toi sur les notes et les réponses écrites fournies. Ce sont des perceptions individuelles : formule des hypothèses à vérifier, jamais de diagnostic, aucun jugement sur une personne, aucune comparaison entre athlètes nommés.",
    "Les douleurs physiques sont orientées vers un kinésithérapeute ou un médecin. Pas de correction technique du geste."
  ].join('\n');

  function tmTeamAiText(test,T){
    var t0=TM.resolve(test,null),ok=T.ath.filter(function(x){return x.ok});
    function mask(txt,x){
      txt=String(txt||'');
      T.ath.map(function(y){return [y.nom,y===x?"l'athlète":"un autre athlète"]}).concat([[T.eq,"l'équipe"]]).forEach(function(pr){
        var n=(pr[0]||'').trim();if(!n)return;
        [n].concat(n.split(/\s+/).filter(function(w){return w.length>=3})).forEach(function(w){txt=txt.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),pr[1])});
      });
      return txt;
    }
    var order=ok.map(function(x,i){return i}).sort(function(a,b){return Math.random()-.5});
    var data={test:t0.title,sport:SPORTS[T.sp]?SPORTS[T.sp].label:T.sp,nombreAthletes:ok.length,
      athletes:order.map(function(i,n){
        var x=ok[i],a=x.a,t=TM.resolve(test,x.se),units=(t.dimensions&&a.units)?a.units.filter(function(u){return u.norm!=null}).map(function(u){return {dimension:u.label,noteSur10:tmR1(u.norm)}}):undefined;
        return {athlete:'athlète '+(n+1),majeur:x.se.majeur===true?true:(x.se.majeur===false?false:null),
          notesParDimension:units&&units.length?units:undefined,
          questions:a.items.filter(function(it){return !tmAiSkip(t,it)&&(it.text||(!t.dimensions&&it.norm!=null))}).map(function(it){return {code:it.code,question:String(it.prompt).replace(/\n/g,' '),reponseEcrite:it.text?mask(it.text,x):undefined,noteSur10:(!t.dimensions&&it.norm!=null)?tmR1(it.norm):undefined}})};
      })};
    return 'Contexte : '+(t0.aiContext||'')+'\nDonnées du groupe (JSON) :\n'+JSON.stringify(data,null,1);
  }

  var tmTheme='',tmQuery='',tmOpen={};
  /* filtres gardés tant qu'on reste dans le même dossier (5.12.163) */
  var tmQueryFor=null;function tmCurDos(){try{return typeof DB!=='undefined'&&DB.current?DB.current():null}catch(e){return null}}
  window.tmSetQuery=function(q){tmQuery=String(q||'');tmTheme='';tmQueryFor=tmCurDos()};
  var TM_THEMES=[
    {id:'coachs',label:'Coaching et accompagnement',tests:['notreseance','debutsuper','expresscoach','identitecoach','legitimecoach','competencescoach','outilscoach','stylecoach','reactionscoach','cadrecoach','cassuper','usurecoach','projetcoach','alliancecoach','preparationsuper','debriefcoach','observer','ancrecoach','bilansuper','emotionssport','savoiretresport','autonomiesport','presencesport','efficacitesport','groupesport','chargesport','cadresport','parentssport','pressionsport','engagementsport','departsport','debutsport','debriefsport','expresssport','bilansport','relationsport']},
    /* 5.12.134 (audit) : outils de suivi entre les séances, auparavant dans « Autres tests » */
    {id:'suivi',label:'Suivi entre les séances',tests:['expressathlete','poulsathlete','poulsgroupe','trameathlete','visioathlete']},
    {id:'bilans',label:'Bilans généraux',tests:['checkup','debutaccomp','prepaseance','apresseance','bilanaccomp','situations','questionnaire','projet','smart','valeurs','succes','velo','equilibre','importconf','organisation','procrastination','personnalite']},
    {id:'habiletes',label:'Habiletés mentales',tests:['habiletes','habiletesbase','ppi','forcementale','confiance','ancre','legitime','motivation','outilsmentaux','mesressources','attention','moteurs','mtq10','bmss']},
    {id:'competition',label:'Compétition',tests:['precompet','leviers','postcompet','bilanleviers','decider','swot','switch','modes','anxetat','flow','izof','routine','autoconf']},
    {id:'emotions',label:'Émotions et bien-être',tests:['phobie','ecolediff','ecolediffparent','etudesdiff','stress','stai','estime','sommeil','fatigue','resilience','mesreactions','discours','perfectionnisme','workaholisme','epuisement','colere','plancolere','pleineconscience','humeur','abq','apsq']},
    {id:'cliniques',label:'Outils cliniques (cabinet)',tests:['phq9','gad7','bdi','bai','asrs','isi','who5','swls','pcl5']},
    {id:'addictions',label:'Addictions et habitudes (cabinet)',tests:['habitude','audit','fagerstrom','cast']},
    {id:'situations',label:'Situations de vie et de santé (cabinet)',tests:['anxcab','obsessions','deuil','transition','couple','douleur']},
    {id:'relations',label:'Relations et collectif',tests:['entretien','cohesion','charte','relationcoach','pressionclub','soutien','alliance','moncadre','monstyle','parent','parentvecu','parentmiroir']},
    {id:'sante',label:'Santé et reprise',tests:['arretblessure','blessure','apresblessure','poids','activite','identite','apresport']}
  ];
  /* Tests existants repris dans l'espace Mentorat de coachs (validés par Darius) ; les tests `only:['coach']` y sont tous. */
  var TM_COACH_OK=['checkup','forcementale','habiletesbase','confiance','resilience','perfectionnisme','motivation','equilibre','sommeil','fatigue','stai','estime','smart','switch','valeurs','succes','humeur','pleineconscience','identite','personnalite','moteurs'];
  function test_def_mode(tid){var t=TM.tests[tid];return t.defaultMode||(t.modes&&t.modes[0]&&t.modes[0].id)}
    /* 5.12.192 : régularité des carnets — bande 28 jours pour l'onglet Suivi du dossier. */
    function tmYmd(t){var d=new Date(t);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function tmCarnetBande(){
      var C=store.__carnets;if(!C||!C.length)return [];
      var byK={};C.forEach(function(e){if(e.deleted||e.cid)return;var k=e.k;if(!k)return;if(!byK[k])byK[k]={dn:{},first:Infinity,n:0};var dt=e.date||String(e.at||'').slice(0,10);if(dt){byK[k].dn[dt]=1;var ts=Date.parse(dt);if(ts&&ts<byK[k].first)byK[k].first=ts}byK[k].n++});
      var out=[];Object.keys(byK).forEach(function(k){var g=byK[k],now=Date.now(),s='',n7=0,n28=0;
        for(var i=27;i>=0;i--){var d=tmYmd(now-i*864e5),f=!!g.dn[d];if(f){s+='f';n28++;if(i<7)n7++}else s+='n'}
        var title=window.carnetTitle?window.carnetTitle(k):k;if(!title)return;
        out.push({id:k,title:title,count:g.n,band:s,r7:n7,r28:n28,text:n28+' jour'+(n28>1?'s':'')+' sur 28'})});
      return out.sort(function(a,b){return b.r28-a.r28||a.title.localeCompare(b.title)});
    }
    function tmViewList(box){
    var cd=tmCurDos();if(cd!==tmQueryFor){if(tmQueryFor!==null){tmQuery='';tmTheme=''}tmQueryFor=cd}
    var ui=tmReact(),generation=++tmResultGeneration;tmRunRefresh=null;ui.release(box);box.replaceChildren();box.oninput=null;box.onchange=null;
    var identityOpen=!(v('f-nom')&&sport()),identitySummary='',identityHint='',needSport=false;
    function active(){return generation===tmResultGeneration&&box.isConnected}
    function real(id,val,ev){var el=$('#'+id);if(el.type==='checkbox')el.checked=val;else el.value=val;el.dispatchEvent(new Event(ev,{bubbles:true}))}
    function subtitle(){(window.adnHeaderSubtitle||function(text){$('#viewSub').textContent=text})(tmWho()+' · '+(sport()?SPORTS[sport()].label:'Sport à choisir'))}
    function draw(){
      if(!active())return;tmPurgeEmpty();var s=sport(),CO=s==='coach',CB=s==='cabinet',PA=!CO&&!CB&&store.__role==='parent';
      var tmAv=function(tid){var o=TM.tests[tid].only,n=TM.tests[tid].not;return (!o||(s&&o.indexOf(s)>-1))&&!(n&&s&&n.indexOf(s)>-1)&&(!CO||(o&&o.indexOf('coach')>-1)||TM_COACH_OK.indexOf(tid)>-1)};var tests=TM.order.filter(function(tid){return (tmAv(tid)||tmSessions(tid).length>0)&&(PA?TM.tests[tid].respondent==='parent':TM.tests[tid].respondent!=='parent')}).map(function(tid){
        var av=tmAv(tid),ss=tmSorted(tid).reverse(),t=TM.resolve(TM.tests[tid],av?null:ss[0]),completed=ss.filter(function(se){return tmEntryState(TM.resolve(TM.tests[tid],se),tmScoreOf(tid,se)).complete}).length;
        return {id:tid,title:t.title,description:t.description,duration:t.duration,noSend:!!t.noSend||!av,past:!av,open:tmOpen[tid]!==undefined?tmOpen[tid]:completed<ss.length,modes:t.modes||[],mode:test_def_mode(tid)||'',evolution:tmEvolutionModel(tid),sessions:ss.map(function(se){var a=tmScoreOf(tid,se),entry=tmEntryState(TM.resolve(TM.tests[tid],se),a);return {id:se.id,date:tmDate(se.date),seance:se.seance||'',summary:a.globalMean==null?(a.completion.done?a.completion.done+' / '+a.completion.total+' notées':'Pas encore noté'):'Score global '+tmFmt(a.globalMean)+'/10',done:a.completion.done,total:a.completion.total,complete:entry.complete,empty:entry.empty}})};
      });
      var ids=tests.map(function(t){return t.id}),used={},themes=[];TM_THEMES.forEach(function(g){var list=g.tests.filter(function(id){return ids.indexOf(id)>-1});list.forEach(function(id){used[id]=1});if(list.length)themes.push({id:g.id,label:g.label,ids:list})});var rest=ids.filter(function(id){return !used[id]});if(rest.length)themes.push({id:'autres',label:'Autres tests',ids:rest});
      var fields={};['nom','enfant','tel','mail','equipe','photo'].forEach(function(k){fields[k]=v('f-'+k)});fields.noms=v('ia-noms');
      ui.questionnaireCatalogue(box,{state:{section:((location.hash||'').match(/^#\/tests\/(profil|suivi)\b/)||[])[1]||'tests',protos:(function(){try{return window.protoBrief?window.protoBrief():[]}catch(e){return []}})(),name:v('f-nom'),who:v('f-nom')||(CO?'Nouveau coach':CB?'Nouveau client':PA?'Nouveau parent':'Nouvel athlète'),sport:s||'',sportLabel:s?SPORTS[s].label:'',coach:CO,cabinet:CB,parent:PA,fields:fields,photo:tmPhotoOk(v('f-photo'))?v('f-photo'):'',consent:on('ia-consent'),auto:on('ia-auto'),autoGlobal:!!(window.adnAutoSuivi&&window.adnAutoSuivi.on()),autoReady:!!(window.adnAutoSuivi&&window.adnAutoSuivi.ready()),autoCode:store.__anon||'',autoPending:(store.__autoq||[]).length,etudiant:on('f-etudiant'),linked:!!store.__athleteId,identityOpen:identityOpen,identitySummary:identitySummary,identityHint:identityHint,needSport:needSport,sports:Array.from($('#f-sport').options).filter(function(o){return o.value!=='coach'&&o.value!=='cabinet'}).map(function(o){return {id:o.value,label:o.text}}),collective:TM_COLLECTIF.indexOf(s)>-1,tests:tests,themes:themes,theme:tmTheme,query:tmQuery,courses:tmCourses(s,PA?'parent':''),links:envoiModel(),localCarnets:tmCarnetBande(),undoTest:!!tmUndoInfo(),onField:function(key,value){
        if(key==='identityOpen'){identityOpen=value;draw();return}
        if(key==='enfant'){delete store.__athleteId;identityHint='Nom renseigné manuellement, sans dossier sélectionné.'}
        if(key==='consent')real('ia-consent',value,'change');else if(key==='auto'){real('ia-auto',value,'change');if(value&&window.adnAutoSuivi)window.adnAutoSuivi.ensure();if(value&&window.adnAutoSuivi&&!window.adnAutoSuivi.on()&&confirm('L\u2019analyse automatique des suivis est désactivée pour toute l\u2019appli. L\u2019activer maintenant ?'))window.adnAutoSuivi.set(true)}else if(key==='autoGlobal'){if(window.adnAutoSuivi)window.adnAutoSuivi.set(!!value)}else if(key==='autoRun'){if(window.adnAutoSuivi)window.adnAutoSuivi.run().then(function(){draw()})}else if(key==='etudiant')real('f-etudiant',value,'change');else if(key==='noms')real('ia-noms',value,'input');else real('f-'+key,value,key==='sport'?'change':'input');
        if(key==='nom'){identitySummary=value.trim()?value:'';subtitle()}
        if(key==='sport'){needSport=false;subtitle()}
        draw();
      },onFilter:function(key,value){if(key==='query')tmQuery=value;if(key==='theme')tmTheme=value;if(key==='fold'){var test=tests.find(function(t){return t.id===value});tmOpen[value]=!test.open}draw()},onPhoto:function(file){
        var im=new Image(),url=URL.createObjectURL(file),record=store;im.onload=function(){URL.revokeObjectURL(url);if(!active()||record!==store)return;var canvas=document.createElement('canvas'),size=192,m=Math.min(im.width,im.height),ctx=canvas.getContext('2d');canvas.width=canvas.height=size;ctx.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);real('f-photo',canvas.toDataURL('image/jpeg',0.75),'input');identityOpen=true;draw()};im.onerror=function(){URL.revokeObjectURL(url)};im.src=url;
      }}});
      if(CO&&window.supDossierMount)window.supDossierMount(box.querySelector('#tm-supervised-record'));
      if(!CO&&window.supAthMount)window.supAthMount(box.querySelector('#tm-athlete-follow'));
      if(!CO&&!PA&&!CB&&window.parentRegardMount)window.parentRegardMount(box.querySelector('#tm-parent-regard'));
      if(CO&&window.supCoachMount)window.supCoachMount(box.querySelector('#tm-access-follow'));
    }
    draw();envoiPoll().then(function(n){if(n&&active()){$('#toolMsg').textContent=n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+' par lien.';draw()}});
    box.onclick=function(e){
      var b=e.target.closest('button');if(!b)return;var s=sport();
      if(b.dataset.undoTest){var ok=tmUndoDelete();draw();$('#toolMsg').textContent=ok?'Passation restaurée.':'Restauration impossible : la passation a changé.';return}
      if(b.id==='tm-link-ath'&&window.adnFind){window.adnFind({title:'Choisir l’athlète concerné',filter:function(p){return p.role!=='parent'&&p.sport!=='cabinet'&&p.sport!=='coach'&&!!p.name.trim()},pick:function(id){var d=DB.peek().players[id];if(!d||d.deleted)return;store.__athleteId=id;real('f-enfant',d.data['f-nom']||'','input');if(d.data['f-sport'])real('f-sport',d.data['f-sport'],'change');saveStore();draw()}});return}
      if(b.id==='tm-unlink-ath'){delete store.__athleteId;saveStore();var kid=$('#tm-enfant');if(kid)kid.focus();identityHint='Sans dossier existant : renseigne le nom et le sport ci-dessus.';draw();return}
      if(b.dataset.tmStart){var msg=tmNameMsg();if(msg){identityOpen=true;draw();$('#tm-nom').focus();$('#toolMsg').textContent=msg;return}if(b.dataset.tmStart==='seance'){window.scOpen('avant');return}identityOpen=false;draw();var catalog=$('#tm-catalog-title');catalog.tabIndex=-1;catalog.focus();catalog.scrollIntoView({block:'start'});return}
      if(b.dataset.kit){var kt=TM.tests[b.dataset.kit];if(!s){$('#toolMsg').textContent="Choisis d'abord un sport dans la fiche : les formulations s'y adaptent.";return}var fl=!!b.dataset.full,ms=document.getElementById('kitm-'+b.dataset.kit),mv=ms?ms.value:null;pdfDownload(tmFileName([TM.resolve(kt,null).title,fl?'kit-complet':'fiche-vierge',mv,SPORTS[s].label]),tmKitMd(kt,!fl,mv));return}
      if(b.dataset.new){var nm=tmNameMsg();if(nm){var ni=$('#tm-nom');identityOpen=true;draw();if(ni){ni.focus();ni.scrollIntoView({block:'center'})}$('#toolMsg').textContent=nm;return}}
      if(envoiClick(b,box))return;
      if(b.id==='tm-photo-x'){real('f-photo','','input');draw();identityOpen=true;draw();return}
      if(b.id==='tm-delath'){$('#bDel').click();return}
      if(b.id==='tm-convert'){
        var cur=sport(),to=cur==='coach'?'cabinet':cur==='cabinet'?'coach':'';if(!to)return;
        var nm=v('f-nom')||'cette personne',lab=to==='cabinet'?'client du cabinet':'coach (Mentorat)';
        if(!confirm('Passer '+nm+' en '+lab+' ? Les passations, séances et documents sont conservés et gardent leurs formulations d\'origine. Les tests proposés ensuite seront ceux de l\'espace '+(to==='cabinet'?'Cabinet':'Mentorat')+'. L\'accès en ligne éventuel n\'est pas modifié.'))return;
        Object.keys(store.__tests||{}).forEach(function(t){(store.__tests[t]||[]).forEach(function(x){if(x&&!x.deleted&&!x.sport)x.sport=cur})});
        real('f-sport',to,'change');saveStore();
        if(location.hash==='#/tests/profil')window.dispatchEvent(new HashChangeEvent('hashchange'));else location.hash='#/tests/profil';
        setTimeout(function(){var m=$('#toolMsg');if(m)m.textContent=nm+' est maintenant '+(to==='cabinet'?'client du cabinet':'dans l\'espace Mentorat')+'.'},120);return;
      }
      if(b.id==='tm-delall'){
        var n=Object.keys(store.__tests||{}).reduce(function(m,t){return m+tmSessions(t).length},0);
        if(!n){$('#toolMsg').textContent='Aucune passation à effacer.';return}
        if(!confirm('Supprimer les '+n+' passation'+(n>1?'s':'')+' de '+(v('f-nom')||'cet athlète')+' ? L\'athlète et sa fiche sont conservés. Pense à faire une sauvegarde avant.'))return;
        Object.keys(store.__tests).forEach(function(t){store.__tests[t]=store.__tests[t].map(function(x){return x.deleted?x:{id:x.id,deleted:true,updatedAt:tmIso()}})});
        saveStore();draw();$('#toolMsg').textContent='Passations supprimées.';return;
      }
      if(b.dataset.new&&!sport()){needSport=true;identityOpen=true;draw();var sl=$('#tm-sport');sl.focus();sl.scrollIntoView({block:'center'});return}
      if(b.dataset.new){var se=tmCreate(b.dataset.new);location.hash='#/t/'+b.dataset.new+'/'+tmSid(se.id)}
      else if(b.dataset.del){
        var p=b.dataset.del.split('|');
        if(confirm('Supprimer cette passation des listes ? La dernière suppression peut être annulée pendant 7 jours sur cet appareil.')){tmDelete(p[0],p[1]);draw();$('#toolMsg').textContent='Passation supprimée des listes.'}
      }
    };
  }


  /* ---------- Écran : passation (#/t/<test>/<id>) ---------- */
  /* réponse « répartition en 3 parts » (item.split) : trois pourcentages dont le total fait 100 ; la note = la part du milieu (adéquate) */
  function tmSplitScore(p){
    if(!p||p.some(function(x){return x===null||x===undefined}))return null;
    return p[0]+p[1]+p[2]===100?p[1]:null;
  }

  var tmProgressStop=null;

    var tmRunRefresh=null;
  function tmReact(){return window.ADNClient||window.ADNCoach||window.ADNReact}
  function tmViewRun(box,test,se){
    ++tmResultGeneration;
    box.oninput=null;box.onclick=null;box.onchange=null;
    var ui=tmReact();ui.release(box);box.replaceChildren();
    function refresh(){
      if(!box.isConnected)return;var t=TM.resolve(test,se),s=sport(),a=TM.analyze(t,se),state=tmEntryState(t,a),external=typeof rRunState==='function'?rRunState():{};
      ui.questionnaireRun(box,{state:Object.assign({canUndo:!!(tmResetSnap&&tmResetSnap.id===se.id),title:t.title,instructions:t.instructions||'',name:tmWho(),sport:s,sportLabel:s&&SPORTS[s]?SPORTS[s].label:'',parent:store.__role==='parent',vous:!!test.vous,recipient:!!ATH,anonymous:!!(ATH&&ATH.p&&ATH.p.u),disclosure:typeof supDisclosure==='function'?supDisclosure():'',offline:false,session:se,sections:t.sections.map(function(sec){return Object.assign({},sec,{items:sec.items.map(function(it){return Object.assign({},it,{scale:TM.scaleOf(t,it)})})})}),dimensions:!!t.dimensions,textOnly:!!t.textOnly,mode:t.mode,modes:t.modes,modeDescription:(TM.modeOf(test,se)||{}).desc||'',choice:t.choice,choiceValue:t.choice?se[t.choice.key]:null,thermometer:t.thermometer,progress:Object.assign({},state,a.completion),bicycle:t.bicycle,testId:test.id,saveStatus:'',sendStatus:'',sending:false,retry:false,identityErrors:[],onSend:function(){athSend(box,test,se)},update:update},external)});
    }
    function update(kind,key,value,index){
      if(kind==='identity'){se[key]=value;if(typeof rIdentityChanged==='function')rIdentityChanged(key);saveStore();refresh();return}
      if(kind==='reset'){
        var c0=se.coach||{},res=!!(se.ai||c0.observations||c0.strengths||c0.weaknesses||(c0.plan||[]).join(''));
        if(!confirm('Effacer toutes les réponses de cette passation ?'+(res?'\n\nLes notes du praticien et la proposition de l\u2019IA seront aussi effacées.':'')+'\n\nLa date, la séance et la version choisie sont gardées.'))return;
        tmResetSnap={id:se.id,answers:JSON.parse(JSON.stringify(se.answers||{})),thermo:se.thermo==null?null:se.thermo,coach:JSON.parse(JSON.stringify(se.coach||{})),ai:se.ai==null?null:JSON.parse(JSON.stringify(se.ai))};
        se.answers={};se.thermo=null;se.ai=null;se.coach={observations:'',strengths:'',weaknesses:'',plan:['','','']};tmCommit(se);refresh();return}
      if(kind==='undo'){if(tmResetSnap&&tmResetSnap.id===se.id){se.answers=tmResetSnap.answers;se.thermo=tmResetSnap.thermo;se.coach=tmResetSnap.coach;se.ai=tmResetSnap.ai;tmResetSnap=null;tmCommit(se);refresh()}return}
      if(kind==='session')se[key]=value;
      if(kind==='text')(se.answers[key]=se.answers[key]||{}).text=value;
      if(kind==='part'){var answer=se.answers[key]=se.answers[key]||{};answer.parts=answer.parts||[null,null,null];var n=value===''?null:Math.max(0,Math.min(100,Math.round(Number(value))));answer.parts[index]=n===null||!Number.isFinite(n)?null:n;answer.score=tmSplitScore(answer.parts)}
      if(kind==='score'){var answer=se.answers[key]=se.answers[key]||{};answer.score=answer.score===value?null:value}
      if(kind==='thermo')se.thermo=se.thermo===value?null:value;
      if(kind==='mode')se.mode=value;
      if(kind==='adult')se.majeur=se.majeur===value?null:value;
      if(kind==='choice'){var choice=test.choice.key;se[choice]=se[choice]===value?null:value}
      if(['score','thermo','mode','adult','choice'].indexOf(kind)>=0)tmCommit(se);else tmTouch(se);refresh();
    }
    tmRunRefresh=refresh;refresh();
  }


  /* ---------- Export Markdown (base des exports PDF et de l'analyse de séance) ---------- */
  function tmMarkdown(t,se,a){
    var L=[],s=sport(),nom=tmWho();
    L.push('# '+t.title+' : '+nom);
    if(!tmEntryState(t,a).complete)L.push('','**Questionnaire incomplet — résultat provisoire ('+a.completion.done+'/'+a.completion.total+').**','');
    L.push('*'+[tmDate(se.date),s?SPORTS[s].label:'',se.seance?'séance '+se.seance:'',(t.noGlobal?'':'score global '+(a.globalMean==null?'non calculé':tmFmt(a.globalMean)+'/10')),a.thermo!=null?'thermomètre '+a.thermo+'/10':''].filter(Boolean).join(' · ')+'*');
    if(a.alerts&&a.alerts.length&&!window.TM_SELF){L.push('','## Alertes (à ne pas transmettre)','');a.alerts.forEach(function(x){L.push('- '+x.text)})}
    L.push('','## Scores','','| Indicateur | Note sur 10 | Niveau |','|---|---|---|');
    (t.dimensions?a.units:a.items.filter(function(i){return !i.unscored})).forEach(function(i){L.push('| '+TM.chartLabel(i)+' | '+(i.norm==null?'–':tmFmt(tmR1(i.norm)))+' | '+(i.level?TM_LEVEL[i.level]:'Non renseigné')+' |')});
    if(tmCats(t,a).length){L.push('','## Par grande catégorie','','| Catégorie | Note sur 10 |','|---|---|');tmCats(t,a).forEach(function(c){L.push('| '+c.title+' | '+tmFmt(tmR1(c.mean))+' |')})}
    if(t.scoreNote===undefined)L.push('','*Le stress est inversé : 10 = bien géré.*');else if(t.scoreNote)L.push('','*'+t.scoreNote+'*');
    function list(title,arr,fn){if(arr.length){L.push('','## '+title,'');arr.forEach(function(x){L.push('- '+fn(x))})}}
    list('Points forts',a.strengths,function(i){return TM.chartLabel(i)+' ('+tmFmt(tmR1(i.norm))+'/10)'});
    list('Axes de progression',a.weaknesses,function(i){return TM.chartLabel(i)+' ('+tmFmt(tmR1(i.norm))+'/10)'});
    list('À consolider',a.mids,function(i){return TM.chartLabel(i)+' ('+tmFmt(tmR1(i.norm))+'/10)'});
    if(a.evolution&&a.evolution.globalDelta!=null)L.push('','Évolution du score global depuis le '+tmDate(a.evolution.date)+' : '+(a.evolution.globalDelta>0?'+':'')+tmFmt(a.evolution.globalDelta)+'.');
    list('Lectures croisées',a.insights,function(x){return x.text});
    list('Questions pour la séance',a.sessionQuestions,function(q){return q.code+' : '+q.q});
    var _txt=a.items.some(function(i){return i.hasText!==false});
    L.push('','## Réponses de l\'athlète');
    a.items.forEach(function(i){L.push('','### '+i.code+' : '+i.label+(i.unscored?'':' ('+(i.raw==null?'non noté':i.raw+'/'+i.scale.max)+')'),'',i.text?i.text.split('\n').map(function(x){return '> '+x}).join('\n'):(_txt?'*Pas de réponse écrite.*':''))});
    var c=se.coach||{};
    if(c.observations||c.strengths||c.weaknesses||(c.plan||[]).some(Boolean)){
      L.push('','## Observation du '+tmTok('{{prat}}',sport()));
      if(c.observations)L.push('','**Observations initiales** : '+c.observations);
      if(c.strengths)L.push('','**Points forts** : '+c.strengths);
      if(c.weaknesses)L.push('','**Axes de progression** : '+c.weaknesses);
      var pl=(c.plan||[]).filter(Boolean);if(pl.length){L.push('','**Plan d\'action**','');pl.forEach(function(p,k){L.push((k+1)+'. '+p)})}
    }
    if(se.ai&&se.ai.text)L.push('','## Analyse IA (hypothèses à vérifier)','',se.ai.text);
    return L.join('\n');
  }
  var TM_DOC_CSS='*{box-sizing:border-box}body{margin:0;padding:40px 32px;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;background:#FFF;color:#1A1A1A;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}.wrap{max-width:1220px;margin:0 auto}.bar{max-width:1220px;margin:0 auto 22px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:#F6F6F6;border:1px solid #E6E6E6;border-radius:12px;padding:12px 16px;font-size:14px}.bar button{font:inherit;font-weight:600;background:#FFF;border:1px solid #D9D9D9;border-radius:8px;padding:7px 14px;cursor:pointer}.bar button:hover{background:#F0F0F0}.bar button.on{background:#DFF0D8;border-color:#C7E3B8}.bar input{font:inherit;border:1px solid #D9D9D9;border-radius:8px;padding:7px 10px;width:130px}.bar .hint{color:#888;font-size:13px}.badge{display:inline-block;background:#DFF0D8;padding:8px 18px;border-radius:22px;font-size:15px;font-weight:700;margin-right:8px}.badge.warn{background:#FDF1DC}h1{font-size:42px;font-weight:800;margin:20px 0 10px;letter-spacing:-.8px}.sub{font-size:19px;color:#444;font-weight:600;margin:0 0 18px}.key{font-size:19px;font-weight:800;border-left:5px solid #C7E3B8;padding:4px 0 4px 16px;margin:0 0 22px}h3.part{font-size:22px;font-weight:800;margin:34px 0 14px;padding-bottom:6px;border-bottom:2px solid #E6E6E6}.grid{display:grid;gap:22px;margin-bottom:22px}.r2{grid-template-columns:1fr 1fr}.r4{grid-template-columns:repeat(4,1fr)}.card{border-radius:16px;padding:30px;margin-bottom:22px}.grid .card{margin-bottom:0}.rose{background:#FDEDED;border:1px solid #F6DADA}.green{background:#DFF0D8;border:1px solid #C7E3B8}.lav{background:#EEF1FB;border:1px solid #DCE2F5}.blue{background:#EAF1FA;border:1px solid #D6E4F2}.pale{background:#EDF7E6;border:1px solid #D5EBC6}.card h2{font-size:24px;font-weight:800;margin:0 0 18px}.lead{font-size:16px;color:#4A4A4A;margin:0 0 18px}.kpi{text-align:center}.kpi .big{font-size:40px;font-weight:800;letter-spacing:-1px;line-height:1.05}.kpi .l{font-size:14px;font-weight:700;margin-top:6px}ul.pts{margin:0;padding-left:20px;font-size:16px}ul.pts li{margin-bottom:10px}table{width:100%;border-collapse:collapse;font-size:15px;background:#FFF;border-radius:12px;overflow:hidden}th,td{padding:10px 12px;text-align:left;border-bottom:1px solid #ECECEC;vertical-align:top}th{font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#8A7A7A}.dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px}.ok{background:#6B8E4E}.wa{background:#D9A43A}.ko{background:#B03030}.bar2{position:relative;height:12px;background:#E3E7EE;border-radius:6px}.bar2 span{position:absolute;left:0;top:0;bottom:0;border-radius:6px}.bar2 i{position:absolute;left:50%;top:-3px;bottom:-3px;border-left:2px dashed #555}ul.todo{list-style:none;margin:0;padding:0}ul.todo li{display:flex;gap:12px;font-size:16px;margin-bottom:14px}ul.todo input[type=checkbox]{flex:none;width:17px;height:17px;margin:4px 0 0;accent-color:#6B8E4E;cursor:pointer}ul.todo input[type=checkbox]:checked+span{text-decoration:line-through;opacity:.55}.ia{font-size:16px}.foot{margin-top:26px;font-size:12px;color:#999}[contenteditable=true]:focus{outline:2px solid #9CC6E8;outline-offset:3px;border-radius:4px}@media print{.bar{display:none}body{padding:0}.card{break-inside:avoid}h1{font-size:32px}h3.part{break-after:avoid}h3.part:not(:first-of-type){break-before:page}}@media (max-width:768px){body{padding:24px 16px}h1{font-size:30px}.r2,.r4{grid-template-columns:1fr!important}}.box{border:1px dashed #CFCFCF;border-radius:8px;padding:10px 12px;min-height:48px;color:#999;font-size:14px;margin:6px 0 14px;background:#FFF}.sign{font-weight:800;margin-top:12px}.ex{background:#FFF;border:1px solid #ECECEC;border-radius:12px;padding:18px 20px;margin:0 0 12px}.ex h4{margin:0 0 4px;font-size:17px}.ex .meta{font-size:13px;color:#777;margin:0 0 8px}.ex p{margin:0 0 6px}.lvl{display:inline-block;font-size:13px;font-weight:700;background:#FFF;border:1px solid #D9D9D9;border-radius:14px;padding:2px 10px;margin-left:8px;vertical-align:middle}';
  var TM_DOC_JS='(function(){var editing=false,wrap=document.querySelector(".wrap"),bEdit=document.getElementById("bEdit");bEdit.onclick=function(){editing=!editing;wrap.contentEditable=editing?"true":"false";bEdit.textContent=editing?"Édition activée":"Modifier le contenu";bEdit.className=editing?"on":""};document.getElementById("bRepl").onclick=function(){var a=document.getElementById("fFrom").value,b=document.getElementById("fTo").value;if(!a){return}var n=0,w=document.createTreeWalker(wrap,NodeFilter.SHOW_TEXT),t=[];while(w.nextNode())t.push(w.currentNode);t.forEach(function(x){if(x.nodeValue.indexOf(a)>-1){n+=x.nodeValue.split(a).length-1;x.nodeValue=x.nodeValue.split(a).join(b)}});if(document.title.indexOf(a)>-1)document.title=document.title.split(a).join(b);document.getElementById("msg").textContent=n+" remplacement(s)."};document.getElementById("bSave").onclick=function(){wrap.contentEditable="false";var h="<!DOCTYPE html>\\n"+document.documentElement.outerHTML,a=document.createElement("a");a.href=URL.createObjectURL(new Blob([h],{type:"text/html;charset=utf-8"}));a.download=(document.title.replace(/[^a-zA-Z0-9À-ÿ-_ ]/g,"").trim().replace(/ +/g,"_")||"dossier")+".html";a.click();URL.revokeObjectURL(a.href);if(editing)wrap.contentEditable="true"};document.getElementById("bPrint").onclick=function(){window.print()}})();';
  /* Texte généré (analyse IA) -> HTML à la même mise en forme que PlainMarkdown : titres en blocs, listes, gras, italique. Tout est échappé avant. */
  function tmMdHtml(text){
    var E=tmEsc,lines=String(text||'').replace(/\r/g,'').split('\n'),out=[],stack=[],open=false;
    function inl(t){return E(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<em>$2</em>')}
    function closeLists(to){while(stack.length>to)out.push('</li></'+stack.pop().tag+'>')}
    function openSec(){if(open)out.push('</section>');open=false}
    lines.forEach(function(l){
      var h=/^(#{1,6})\s+(.*)$/.exec(l),b=/^(\s*)([-*•]|\d+[.)])\s+(.*)$/.exec(l);
      if(h){closeLists(0);if(h[1].length<=2){openSec();out.push('<section class="md-sec">');open=true;out.push('<h4 class="md-h">'+inl(h[2])+'</h4>')}else out.push('<h5 class="md-h2">'+inl(h[2])+'</h5>');return}
      if(b){var ind=b[1].length,tag=/\d/.test(b[2])?'ol':'ul';
        while(stack.length&&ind<stack[stack.length-1].ind)out.push('</li></'+stack.pop().tag+'>');
        if(!stack.length||ind>stack[stack.length-1].ind){out.push('<'+tag+' class="md-list"><li>');stack.push({ind:ind,tag:tag})}else out.push('</li><li>');
        out.push(inl(b[3]));return}
      if(!l.trim()){closeLists(0);return}
      if(stack.length&&/^\s{2,}\S/.test(l)){out.push(' '+inl(l.trim()));return}
      closeLists(0);out.push('<p class="md-p">'+inl(l.trim())+'</p>');
    });
    closeLists(0);openSec();return '<div class="md md-secs">'+out.join('')+'</div>';
  }
  /* Radar : toutes les unités notées (dimensions, sinon sections, sinon 3 à 8 questions), sans plafond ; étiquettes coupées sur deux ou trois lignes, taille réduite quand il y a beaucoup de branches. */
  function tmRadarUnits(t,a){
    if(t.textOnly)return [];
    var u;
    if(t.dimensions)u=a.units;
    else if(t.radarSection)u=a.items.filter(function(i){return i.sectionId===t.radarSection&&!i.unscored});
    else{
      var it=a.items.filter(function(i){return !i.unscored&&i.norm!=null}),generic=it.length>0&&it.every(function(i){return /^Question \d+$/.test(i.label||'')});
      u=(it.length>=3&&it.length<=8&&!generic)?it:a.sections.filter(function(x){return x.mean!=null&&!x.few}).map(function(x){return {id:x.id,label:x.title,short:x.short||x.title,norm:x.mean,level:x.level}});
    }
    if(t.radarDims)u=u.filter(function(i){return t.radarDims.indexOf(i.id)>-1});
    u=u.filter(function(i){return i.norm!=null});
    return u.length>=3?u:[];
  }
  function tmRadarWrap(t){var w=String(t||'').split(/\s+/),L=[],c='';w.forEach(function(x){if(c&&(c+' '+x).length>14){L.push(c);c=x}else c=c?c+' '+x:x});if(c)L.push(c);if(L.length>3){L=L.slice(0,3);L[2]=L[2].replace(/.{0,1}$/,'')+'…'}return L}
  function tmRadarSvg(scored){var E=tmEsc;
      var n=scored.length,R=n>10?140:130,fs=n>12?12:n>8?13:14,K=n>10?1.14:1.16;
      var P=function(i,v,r){var an=-Math.PI/2+2*Math.PI*i/n;return [260+Math.cos(an)*(r||R)*v/10,204+Math.sin(an)*(r||R)*v/10]};
      var svg='<svg viewBox="-130 0 780 400" width="100%" style="max-width:720px;display:block;margin:0 auto" role="img" aria-label="Profil radar">';
      [2.5,5,7.5,10].forEach(function(v){svg+='<polygon points="'+scored.map(function(_,i){return P(i,v).join(',')}).join(' ')+'" fill="none" stroke="#C9CED6" stroke-width="1"'+(v===5?' stroke-dasharray="5 4"':'')+'/>'});
      scored.forEach(function(x,i){var p=P(i,10),l=P(i,10*K),c=Math.cos(-Math.PI/2+2*Math.PI*i/n),ln=tmRadarWrap(x.short||x.code||x.label||'');
        svg+='<line x1="260" y1="204" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#C9CED6"/><text x="'+l[0]+'" y="'+l[1]+'" font-size="'+fs+'" fill="#1A1A1A" text-anchor="'+(Math.abs(c)<.2?'middle':c>0?'start':'end')+'" dominant-baseline="middle">'+ln.map(function(z,k){return '<tspan x="'+l[0]+'" dy="'+(k?'1.1em':(-(ln.length-1)*0.55)+'em')+'">'+E(z)+'</tspan>'}).join('')+'</text>'});
      svg+='<polygon points="'+scored.map(function(x,i){return P(i,x.norm||0).join(',')}).join(' ')+'" fill="rgba(107,142,78,.28)" stroke="#4F7A33" stroke-width="2.5"/>';
      scored.forEach(function(x,i){var p=P(i,x.norm||0);svg+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="#4F7A33"/>'});
    return svg+'</svg>';
  }
  /* ---------- Dossier complet (HTML autonome, charte du cabinet, imprimable) : Synthèse, Lecture, Praticien, Analyse IA. Lecture mécanique de l'appli, aucune interprétation clinique ajoutée. ---------- */
  function tmDlHtml(html,name){if(window.adnAnon){html=window.adnAnon.html(html);name=window.adnAnon.name(name)}var da=document.createElement('a');da.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));da.download=name.replace(/\.md$/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'.html';document.body.appendChild(da);da.click();setTimeout(function(){URL.revokeObjectURL(da.href);da.remove()},500)}
  /* Mode d'emploi du profil (5.12.109) : document HTML pour le praticien ou le coach, jamais pour la personne testée. */
  function tmModeHtml(t,md,coach){var E=tmEsc,css='body{font-family:Georgia,serif;max-width:780px;margin:24px auto;padding:0 16px;color:#222;line-height:1.5}h1{font-size:22px}h2{font-size:18px;border-bottom:1px solid #ccc;padding-bottom:4px;margin-top:26px}h3{font-size:15px}.n{background:#fff4e5;border:1px solid #e0b36a;padding:8px 12px;border-radius:6px;font-size:13px}@media print{.n{border-color:#999}}';return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mode d\u2019emploi du profil</title><style>'+css+'</style></head><body><h1>Mode d\u2019emploi du profil'+(coach?' (version coach)':'')+'</h1><p class="n">Document pour '+(coach?'le coach, remis avec l\u2019accord de l\u2019athlète':'le praticien')+', à ne pas remettre à la personne testée. Hypothèses de travail, pas des étiquettes.</p>'+tmMdHtml(md)+'</body></html>'}
  function tmDossierHtml(t,se,a){
    var E=tmEsc,s=sport(),nom=tmWho(),th=TM.thr(t),done=tmEntryState(t,a).complete;
    var units=t.dimensions?a.units:a.items.filter(function(i){return !i.unscored}),str=a.strengths,wk=a.weaknesses,mid=a.mids;
    var generic=!t.dimensions&&units.length>0&&units.every(function(i){return /^Question \d+$/.test(i.label||'')});
    if(generic){units=a.sections.filter(function(x){return x.mean!=null}).map(function(x){return {id:x.id,label:x.title,short:x.title,norm:x.mean,level:x.level}});var lv=function(k){return units.filter(function(i){return i.level===k}).sort(function(x,y){return k==='strong'?y.norm-x.norm:x.norm-y.norm})};str=lv('strong');wk=lv('weak');mid=lv('mid')}
    var lab=function(i){return generic?i.label:TM.chartLabel(i)};
    var scored=units.filter(function(i){return i.norm!=null});
    function li(arr,fn){return arr.length?'<ul class="pts">'+arr.map(function(x){return '<li>'+fn(x)+'</li>'}).join('')+'</ul>':'<p class="lead">Aucun pour l’instant.</p>'}
    function sc(i){return '<strong>'+E(lab(i))+'</strong> : '+tmFmt(tmR1(i.norm))+'/10'}
    var H=[];
    /* Repères */
    var kp=[];
    if(!t.noGlobal)kp.push([a.globalMean==null?'–':tmFmt(a.globalMean)+'/10','Score global']);
    if(a.thermo!=null)kp.push([a.thermo+'/'+(t.thermometer&&t.thermometer.max||10),'Thermomètre']);
    if(!t.neutral){kp.push([String(str.length),'Points forts']);kp.push([String(wk.length),'Axes de progression'])}
    kp.push([a.completion.done+'/'+a.completion.total,'Questions répondues']);
    var kpi='<div class="grid r4">'+kp.slice(0,4).map(function(k){return '<div class="card lav kpi"><div class="big">'+E(k[0])+'</div><div class="l">'+E(k[1])+'</div></div>'}).join('')+'</div>';
    H.push(kpi);
    /* Alertes praticien */
    if(a.alerts&&a.alerts.length&&!window.TM_SELF)H.push('<div class="card rose"><h2>Alertes (praticien seul, à ne pas transmettre)</h2><ul class="pts">'+a.alerts.map(function(x){return '<li>'+E(x.text)+'</li>'}).join('')+'</ul></div>');
    /* 1. Synthèse */
    H.push('<h3 class="part">1. Synthèse</h3>');
    if(!t.neutral)H.push('<div class="grid r2"><div class="card green"><h2>Points forts</h2>'+li(str,sc)+'</div><div class="card rose"><h2>Axes de progression</h2>'+li(wk,sc)+'</div></div>');
    if(mid.length&&!t.neutral)H.push('<div class="card blue"><h2>À consolider</h2>'+li(mid,sc)+'</div>');
    var rows=scored.slice().sort(function(x,y){return x.norm-y.norm}).map(function(i){var c=i.level==='strong'?'ok':i.level==='weak'?'ko':'wa',col=c==='ok'?'#6B8E4E':c==='ko'?'#B03030':'#D9A43A';return '<tr><td>'+E(lab(i))+'</td><td style="width:42%"><div class="bar2"><span style="width:'+Math.max(0,Math.min(100,i.norm*10))+'%;background:'+col+'"></span><i></i></div></td><td><strong>'+tmFmt(tmR1(i.norm))+'/10</strong></td><td><span class="dot '+c+'"></span>'+E(i.level?TM_LEVEL[i.level]:'')+'</td></tr>'}).join('');
    if(rows)H.push('<div class="card lav"><h2>Scores ('+scored.length+', du plus faible au plus fort)</h2><table><tr><th>Indicateur</th><th>Échelle</th><th>Note</th><th>Niveau</th></tr>'+rows+'</table><p class="lead" style="margin:14px 0 0;font-size:14px">Trait pointillé : seuil de 5/10. Point fort à partir de '+th.strong+', axe de progression en dessous de '+(th.weak+1)+' (repères de l’appli, pas des normes).'+(t.scoreNote===undefined?' Le stress est inversé : 10 = bien géré.':t.scoreNote?' '+E(t.scoreNote):'')+'</p></div>');
    var cats=tmCats(t,a);
    if(cats.length)H.push('<div class="card lav"><h2>Par grande catégorie</h2><table><tr><th>Catégorie</th><th>Note</th></tr>'+cats.map(function(c){return '<tr><td>'+E(c.title)+'</td><td><strong>'+tmFmt(tmR1(c.mean))+'/10</strong></td></tr>'}).join('')+'</table></div>');
    var rdU=tmRadarUnits(t,a);if(rdU.length)H.push('<div class="card lav"><h2>Profil</h2>'+tmRadarSvg(rdU)+'</div>');
    if(a.evolution&&a.evolution.globalDelta!=null)H.push('<div class="card blue"><p class="lead" style="margin:0">Évolution du score global depuis le '+tmDate(a.evolution.date)+' : <strong>'+(a.evolution.globalDelta>0?'+':'')+tmFmt(a.evolution.globalDelta)+'</strong>.</p></div>');
    /* 2. Lecture */
    H.push('<h3 class="part">2. Lecture</h3>');
    H.push('<div class="card lav"><h2>Lectures croisées</h2>'+(a.insights.length?'<ul class="pts">'+a.insights.map(function(x){return '<li>'+E(x.text)+'</li>'}).join('')+'</ul>':'<p class="lead">Aucune lecture croisée particulière à signaler.</p>')+(a.missing&&a.missing.length?'<p class="lead" style="margin-top:12px">À compléter : '+a.missing.map(function(x){return E(x.code+' ('+x.msg+')')}).join(', ')+'.</p>':'')+'</div>');
    H.push('<div class="card pale"><h2>Questions pour la séance</h2>'+(a.sessionQuestions.length?'<ul class="todo">'+a.sessionQuestions.map(function(q){return '<li><input type="checkbox"><span><strong>'+E(q.code+' : '+q.label)+'</strong><br>'+E(q.q)+'</span></li>'}).join('')+'</ul>':'<p class="lead">Aucune question proposée.</p>')+'</div>');
    /* 3. Praticien */
    var c=se.coach||{},own=c.src==='ia'?{}:c,pl=(own.plan||[]).filter(Boolean),hasOwn=own.observations||own.strengths||own.weaknesses||pl.length,ap=tmAutoPrat(t,se,a,true),apl=ap.plan.concat(pl);
    /* 5.12.39 : lecture automatique (sans IA) ; l'analyse IA et les notes issues de l'IA ne sont jamais exportées. */
    H.push('<div class="card blue"><h2>Observation du '+E(tmTok('{{prat}}',s))+'</h2><div class="ia">'+tmMdHtml(tmAutoPratMd(Object.assign({},ap,{plan:[]})))+'</div><p class="lead" style="font-size:14px">Lecture automatique de l’appli : calculée à partir des réponses, sans IA.</p>'+(hasOwn?'<h2 style="margin-top:22px;font-size:20px">Notes du praticien</h2>'+(own.observations?'<p><strong>Observations</strong><br>'+E(own.observations).replace(/\n/g,'<br>')+'</p>':'')+(own.strengths?'<p><strong>Points forts</strong><br>'+E(own.strengths).replace(/\n/g,'<br>')+'</p>':'')+(own.weaknesses?'<p><strong>Axes de progression</strong><br>'+E(own.weaknesses).replace(/\n/g,'<br>')+'</p>':''):'')+(apl.length?'<p><strong>Plan d’action</strong></p><ul class="todo">'+apl.map(function(p){return '<li><input type="checkbox"><span>'+E(p)+'</span></li>'}).join('')+'</ul>':'')+'</div>');
    /* Annexe : réponses */
    var txt=a.items.some(function(i){return i.hasText!==false});
    H.push('<h3 class="part">Annexe : réponses</h3>');
    H.push('<div class="card lav"><table><tr><th>Question</th><th>Note</th><th>Réponse écrite</th></tr>'+a.items.map(function(i){var gl=/^Question \d+$/.test(i.label||'')&&typeof i.prompt==='string'&&i.prompt;return '<tr><td><strong>'+E(i.code)+'</strong> '+E(gl?i.prompt.replace(/\n/g,' '):i.label)+'</td><td>'+(i.unscored?'':(i.raw==null?'non noté':(i.skipped?'<strong>Question passée</strong><br><span style="color:#777">comptée 0</span>':tmAnsLabel(i)?'<strong>'+E(tmAnsLabel(i))+'</strong><br><span style="color:#777">'+E(i.raw+'/'+i.scale.max)+' point(s)</span>':E(i.raw+'/'+i.scale.max))))+'</td><td>'+(i.text?E(i.text).replace(/\n/g,'<br>'):(txt?'<span style="color:#999">Pas de réponse écrite.</span>':''))+'</td></tr>'}).join('')+'</table></div>');
    var meta=[tmDate(se.date),s&&SPORTS[s]?SPORTS[s].label:'',se.seance?'séance '+se.seance:''].filter(Boolean).join(' · ');
    var title=t.title+' — '+nom;
    var css=TM_DOC_CSS,js=TM_DOC_JS;
    return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+E(title)+'</title><style>'+css+'</style></head><body><div class="bar"><button id="bEdit">Modifier le contenu</button><span class="hint">Remplacer</span><input id="fFrom" value="'+E(nom)+'"><span class="hint">par</span><input id="fTo" placeholder="Prénom"><button id="bRepl">Appliquer</button><button id="bSave">Télécharger</button><button id="bPrint">Imprimer / PDF</button><span class="hint" id="msg"></span></div><div class="wrap"><span class="badge warn">Document praticien : ne pas remettre à la personne</span>'+(done?'':'<span class="badge warn">Résultat provisoire ('+a.completion.done+'/'+a.completion.total+')</span>')+'<h1>'+E(t.title)+'</h1><p class="sub">'+E(nom)+(meta?' · '+E(meta):'')+'</p><p class="key">'+(t.noGlobal?'Dossier complet du test':(a.globalMean==null?'Score global non calculé':'Score global '+tmFmt(a.globalMean)+'/10'))+(a.thermo!=null?' · thermomètre '+a.thermo+'/'+(t.thermometer&&t.thermometer.max||10):'')+'</p>'+H.join('')+'<p class="foot">Dossier généré par ADN Win : lecture automatique (calculs, seuils et lectures croisées de l’appli), sans interprétation clinique ajoutée. Les lectures croisées et l’analyse IA sont des hypothèses de travail. Mental Win.</p></div><script>'+js+'<\/script></body></html>';
  }
  /* Export pour croiser avec une transcription de séance : sans nom, sans alertes praticien, sans item noAI, textes pseudonymisés */
  /* Libellé de la réponse choisie, lu dans l'échelle écrite de la question (« 0 = jamais, 1 = … ») ; vide si l'échelle n'est pas de ce format. */
  function tmAnsLabel(i){
    if(i.raw==null||!i.scaleTitle)return '';
    var re=/(\d+)\s*=\s*(.+?)(?=,\s*\d+\s*=|$)/g,m,map={};
    while((m=re.exec(String(i.scaleTitle))))map[m[1]]=m[2].trim();
    return map[String(i.raw)]||'';
  }
  function tmQrMd(t,se,a){
    var L=[],sp=sport();
    L.push('# '+t.title+' : questions et réponses');
    if(!tmEntryState(t,a).complete)L.push('','**Questionnaire incomplet ('+a.completion.done+'/'+a.completion.total+').**','');
    L.push('*'+[tmWho(),tmDate(se.date),sp?SPORTS[sp].label:''].filter(Boolean).join(' · ')+'*');
    t.sections.forEach(function(sec){
      var its=a.items.filter(function(i){return i.sectionId===sec.id});if(!its.length)return;
      L.push('','## '+sec.title);if(sec.intro)L.push('',sec.intro);
      its.forEach(function(i){
        var an=(se.answers&&se.answers[i.id])||{},par=an.parts&&an.parts.some(function(x){return x!=null})?' (répartition : '+an.parts.map(function(x){return x==null?'–':x+' %'}).join(' / ')+')':'';
        L.push('','**'+i.code+'. '+String(i.prompt).replace(/\n/g,' ')+'**');
        if(i.hasText!==false||i.text)L.push('','Réponse : '+(i.text||'(non répondu)'));
        if(!i.unscored&&i.scale&&!i.noScale)var al=i.skipped?'Question passée (pas posée)':tmAnsLabel(i);L.push('',(al?'Réponse choisie : '+al+'\n\n':'')+'Note : '+(i.raw==null?'non noté':i.raw+'/'+i.scale.max)+par);
      });
    });
    if(t.thermometer&&a.thermo!=null)L.push('','**Thermomètre global** : '+a.thermo+'/'+t.thermometer.max);
    return L.join('\n');
  }


  /* Test à total (grille de paliers) : sonde l'analyse avec des réponses simulées pour retrouver le total possible, les questions inversées dans le total et la grille. */
  function tmKitCard(t,scored){
    var opts=t.choice?t.choice.options:[[null,'']];
    function run(opt,f){var se={answers:{},majeur:true};if(t.choice)se[t.choice.key]=opt;scored.forEach(function(i){se.answers[i.id]={score:f(i,TM.scaleOf(t,i))}});var r=TM.analyze(t,se).insights.filter(function(x){return x.card})[0];return r&&r.card}
    var base=run(opts[0][0],function(i,sc){return sc.min});
    if(!base)return null;
    var rev=[];
    scored.forEach(function(it){var c=run(opts[0][0],function(i,sc){return i.id===it.id?sc.min+1:sc.min});if(c&&c.value<base.value)rev.push(it.code)});
    var grids=opts.map(function(o){var c=run(o[0],function(i,sc){return Math.round((sc.min+sc.max)/2)});return {label:o[1],rows:(c&&c.rows)||[]}}).filter(function(g){return g.rows.length});
    return grids.length?{lo:grids[0].rows[0].lo,max:base.max,rev:rev,grids:grids}:null;
  }
  /* Kit vierge : passation à imprimer + cotation + repères de lecture, pour les praticiens coachs accompagnés (aucune donnée de personne). */
  function tmKitMd(test,sheetOnly,mode){
    var s=sport(),t=TM.resolve(test,{majeur:true,mode:mode||undefined}),items=TM.items(t),L=[],sp=s&&SPORTS[s]?SPORTS[s].label:'';
    var th=TM.thr(t),sc0=TM.scaleOf(t,{}),scored=items.filter(function(i){return !i.unscored});
    var noGrid=typeof SUPFULL!=='undefined'; /* PDF du coach accompagné : ni grille de lecture ni repères de lecture (3.21) */
    var hasText=items.some(function(i){return i.hasText!==false});
    function tok(x){return tmTok(tmRv(x,s),s)}
    /* 1. Passation */
    var SP='\u00A6';
    function D(a){return a.map(function(x){return String(x==null?'':x).replace(/\n/g,' ').replace(/\u00A6/g,'|')}).join(SP)}
    L.push(D(['@@HEAD',t.title,(sheetOnly?'Fiche vierge':'Kit vierge')+(sp?' · '+sp:'')+(t.duration?' · '+t.duration:'')]));
    L.push(D(['@@ID']),'');
    if(t.instructions)L.push(t.instructions,'');
    t.sections.forEach(function(sec){
      if(sec.title&&t.sections.length>1)L.push(D(['@@SEC',sec.title,sec.intro&&sec.intro!==t.instructions?sec.intro:'']));
      else if(sec.intro&&sec.intro!==t.instructions)L.push(sec.intro,'');
      sec.items.forEach(function(i){
        var sc=TM.scaleOf(t,i),mn='',mx='',note='',anc='',extra='';
        if(i.split){extra='Répartis 100 % entre : '+(Array.isArray(i.split)?i.split:['Pas assez','Confiant(e)','Trop']).join(' ____ %   ')+' ____ %'}
        else if(!i.unscored&&!i.noScale&&sc.max-sc.min<=10){
          mn=sc.min;mx=sc.max;
          if(i.kitNote)note=i.kitNote;
          if(i.low||i.high)anc=sc.min+' = '+(i.low||'')+' ; '+sc.max+' = '+(i.high||'');
        }else if(!i.unscored&&!i.noScale)extra='Note de '+sc.min+' à '+sc.max+' : ______';
        L.push(D(['@@Q',i.code,String(i.prompt)+(i.adultOnly?' (majeur uniquement)':''),mn,mx,note,anc,i.hasText!==false?2:0,extra]));
      });
    });
    if(t.thermometer){var th2=t.thermometer;L.push(D(['@@SEC','Thermomètre global','']),D(['@@Q','','Thermomètre global'+(th2.label?' : '+th2.label:''),th2.max-th2.min<=10?th2.min:'',th2.max-th2.min<=10?th2.max:'','',(th2.low||th2.high)?th2.min+' = '+(th2.low||'')+' ; '+th2.max+' = '+(th2.high||''):'',0,th2.max-th2.min<=10?'':'Note : ______ / '+th2.max]),'')}
    L.push('');
    if(sheetOnly)return L.join('\n');
    L.push('<<<PAGE>>>');
    /* 2. Cotation */
    L.push('## 2. Cotation','');
    var card=(!t.textOnly&&scored.length&&!t.kit)?tmKitCard(t,scored):null;
    if(t.kit&&t.kit.cotation){L.push(t.kit.cotation(t,items,s))}
    else if(card){
      L.push('Échelle : de '+sc0.min+' à '+sc0.max+'. **Total = somme des notes retenues** (de '+card.lo+' à '+card.max+').');
      if(card.rev.length)L.push('','**Questions à inverser avant le calcul** : '+card.rev.join(', ')+'. Note retenue = '+(sc0.min+sc0.max)+' - réponse.');
      if(!noGrid)card.grids.forEach(function(g){
        L.push('','**Grille de lecture'+(g.label?' : '+g.label:'')+'** (repères de l\'appli)','','| Total | Niveau |','|---|---|');
        g.rows.forEach(function(r){L.push('| '+(r.lo>=r.hi?r.hi:r.lo+' à '+r.hi)+' | '+r.label+' |')});
      });
    }
    else if(t.textOnly||!scored.length){L.push('Ce questionnaire est sans note : la lecture est qualitative'+(noGrid?'.':' (voir la partie 3).'),'')}
    else{
      var inv=scored.filter(function(i){return i.inverted}).map(TM.itemRef);
      L.push('Échelle : de '+sc0.min+' à '+sc0.max+'.'+(sc0.raw?' Les notes sont déjà sur 10.':' Ramener chaque réponse sur 10 : (réponse - '+sc0.min+') / ('+sc0.max+' - '+sc0.min+') x 10.'));
      if(inv.length)L.push('','**Questions à inverser avant le calcul** : '+inv.join(', ')+'. Note retenue = '+(sc0.min+sc0.max)+' - réponse.');
      if(items.some(function(i){return i.split}))L.push('','Pour les questions à répartition : la note est la part de la case du milieu (« confiant(e) »), ramenée sur 10, comptée seulement si le total fait 100 %.');
      var un=items.filter(function(i){return i.unscored}).map(TM.itemRef);
      if(un.length)L.push('','Questions non notées (à lire seulement) : '+un.join(', ')+'.');
      L.push('','**Regroupement** : moyenne des questions de chaque ligne, sur 10.','','| Dimension | Questions |','|---|---|');
      (t.dimensions?t.dimensions.map(function(d){return {title:d.title,its:items.filter(function(i){return i.dim===d.id})}}):t.sections.map(function(x){return {title:x.title,its:x.items}})).forEach(function(d){
        var c=d.its.filter(function(i){return !i.unscored}).map(function(i){return i.code});if(c.length)L.push('| '+d.title+' | '+c.join(', ')+' |');
      });
      L.push('',t.noGlobal?'Pas de score global pour ce test.':'**Score global** : moyenne de toutes les questions notées, sur 10.');
      if(!noGrid)L.push('','**Niveaux (repères de l\'appli, pas d\'un outil validé)** : '+th.strong+' ou plus = point fort ; de '+(th.weak+1)+' à moins de '+th.strong+' = à consolider ; moins de '+(th.weak+1)+' = axe de progression.');
      if(t.scoreNote&&!/invers|Darius/.test(t.scoreNote))L.push('','*'+t.scoreNote+'*');
    }
    /* 3. Lecture */
    if(noGrid){L.push('---',tok('*Outil de repérage propre à l\'application ADN Win : les scores sont des hypothèses à explorer avec le coaché, jamais un diagnostic.*'));return L.join('\n')}
    L.push('','## 3. Repères de lecture','');
    var dims=t.dimensions?t.dimensions.map(function(d){return {id:d.id,title:d.title,lv:d.levers,fu:d.followUp,its:items.filter(function(i){return i.dim===d.id})}}):t.sections.map(function(x){return {id:x.id,title:x.title,lv:null,fu:null,its:x.items}});
    var G=(typeof TM_GUIDES!=='undefined'&&TM_GUIDES[test.id])||null;
    if(G)G=JSON.parse(tmTok(JSON.stringify(G),s));
    if(G){
      L.push('**Ce que mesure le test** : '+G.mesure,'','**Comment lire** : '+G.lire,'');
      var drows=[];dims.forEach(function(d){var g=G.dims&&G.dims[d.id];if(g&&d.its.length)drows.push('| '+d.title+' | '+g.bas+' | '+g.question+' | '+g.piste+' |')});
      if(drows.length)L.push.apply(L,['| Dimension | Si le score est bas | Question à poser | Première piste |','|---|---|---|---|'].concat(drows,['']));
      if(G.qs&&G.qs.length)L.push.apply(L,['| Question | Ce que la réponse peut montrer | Relance possible |','|---|---|---|'].concat(G.qs.map(function(x){return '| '+x[0]+' | '+x[1]+' | '+x[2]+' |'}),['']));
      if(G.croise&&G.croise.length){L.push('','**Lectures croisées**','');G.croise.forEach(function(x){L.push('- '+x)})}
      if(G.signaux)L.push('','**Signaux** : '+G.signaux);
      if(G.suivi)L.push('','**Suivi** : '+G.suivi);
      L.push('');
    }
    var lib=G?null:TM.exoLib(test.id),first=!!G;
    dims.forEach(function(d){
      if(G)return;
      var lv=d.lv&&d.lv.weak?tok(d.lv.weak):'',fu=d.fu?tok(d.fu):'';
      if(!lv&&!fu&&!(lib&&lib[d.id]))return;
      if(first){L.push('**Par dimension** (si le score est bas)','');first=false}
      L.push('**'+d.title+'**');
      if(lv)L.push('- Piste : '+lv);
      if(fu)L.push('- Question à poser : '+fu);
      if(lib&&lib[d.id])lib[d.id].filter(function(e){return tmExOk(e,s)}).slice(0,2).forEach(function(e){L.push('- Exercice ('+(e.niveau||'À tester')+') : '+e.titre+(e.duree?' ('+e.duree+')':'')+'. '+tmTokE(e.consigne,s))});
      L.push('');
    });
    function lab(c){var k=c.item?items.filter(function(i){return i.id===c.item})[0]:null;if(k)return 'question '+TM.itemRef(k);if(c.section){var d=dims.filter(function(x){return x.id===c.section})[0];return d?d.title:c.section}return c.global?'score global':'écart avec le thermomètre'}
    var ins=G?[]:(t.insights||[]).filter(function(r){return r.all||r.any});
    if(ins.length){
      L.push('**Lectures croisées**','');
      ins.forEach(function(r){L.push('- Si '+(r.all||r.any).map(function(c){return lab(c)+' '+c.op+' '+c.v}).join(r.any?' ou ':' et ')+' : '+tok(r.text))});
      L.push('');
    }
    if(!G&&(!first||ins.length||t.readings))L.push('Le test comporte aussi des lectures calculées automatiquement dans l\'application ; ici, la lecture se fait à la main à partir des scores.','');
    if(!G&&(t.alerts||items.some(function(i){return i.noAI})))L.push('> **Signaux à surveiller.** Certaines réponses peuvent révéler une difficulté qui dépasse l\'accompagnement (santé, détresse, danger). Dans ce cas, orienter vers un médecin ou un psychologue ; en cas d\'idées suicidaires, le 3114 (24 h/24) ; pour un mineur en danger, le 119.','');
    if(!G)L.push('**Pour lire les résultats** : regarder d\'abord les dimensions les plus basses et les plus hautes, puis les réponses isolées très basses ; en parler avec le coaché plutôt que de lui annoncer un score ; refaire le test quelques semaines plus tard pour voir l\'évolution.','');
    L.push('---',tok('*Outil de repérage propre à l\'application ADN Win, en cours de validation : les scores sont des hypothèses à explorer avec le coaché, jamais un diagnostic. Document réservé au {{prat}}.*'));
    return L.join('\n');
  }
  TM.kitMd=tmKitMd;window.tmKit=function(id,sheet,mode){return tmKitMd(TM.tests[id],sheet,mode)};
  function tmSeanceMd(t,se,a){
    var L=[],s=sport();
    L.push('# Test passé en séance : '+t.title);
    if(!tmEntryState(t,a).complete)L.push('','**Questionnaire incomplet — résultat provisoire ('+a.completion.done+'/'+a.completion.total+').**','');
    L.push('*'+[tmDate(se.date),s?SPORTS[s].label:'',(t.noGlobal||a.globalMean==null?'':'score global '+tmFmt(a.globalMean)+'/10'),a.thermo!=null?'thermomètre '+a.thermo+'/10':''].filter(Boolean).join(' · ')+'*');
    L.push('','Document à joindre à la transcription de la même séance : les réponses de l\'athlète au test, à croiser avec ce qu\'il a dit.');
    L.push('','## Scores','','| Indicateur | Note sur 10 | Niveau |','|---|---|---|');
    (t.dimensions?a.units:a.items.filter(function(i){return !i.unscored&&!i.noAI})).forEach(function(i){L.push('| '+TM.chartLabel(i)+' | '+(i.norm==null?'–':tmFmt(tmR1(i.norm)))+' | '+(i.level?TM_LEVEL[i.level]:'Non renseigné')+' |')});
    if(t.scoreNote===undefined)L.push('','*Le stress est inversé : 10 = bien géré.*');else if(t.scoreNote)L.push('','*'+t.scoreNote+'*');
    function list(title,arr){if(arr.length){L.push('','## '+title,'');arr.forEach(function(i){L.push('- '+TM.chartLabel(i)+' ('+tmFmt(tmR1(i.norm))+'/10)')})}}
    list('Points forts',a.strengths);list('Axes de progression',a.weaknesses);list('À consolider',a.mids);
    L.push('','## Réponses de l\'athlète');
    a.items.filter(function(i){return !i.noAI}).forEach(function(i){
      L.push('','### '+i.code+' : '+i.label+(i.unscored?'':' ('+(i.raw==null?'non noté':i.raw+'/'+i.scale.max)+')'));
      if(i.text)L.push('',pseudo(i.text).split('\n').map(function(x){return '> '+x}).join('\n'));
    });
    return L.join('\n');
  }
  /* Nom de fichier lisible : morceaux sans caractères interdits, espaces remplacés par « _ », reliés par « _ » (ex. Inventaire_de_la_confiance_Thomas_Berard_2026-10-11.md). */
  function tmFileName(parts){return parts.filter(Boolean).map(function(x){return String(x).replace(/[^a-zA-Z0-9À-ÿ' -]/g,' ').replace(/'/g,' ').trim().replace(/[ ]+/g,'_')}).filter(Boolean).join('_').slice(0,140)+'.md'}

  /* Passations d'un jour du dossier ouvert, en Markdown complet (export de la séance complète). */
  window.tmDayMd=function(date){
    var out=[];if(!date)return out;
    TM.order.forEach(function(tid){
      tmSorted(tid).filter(function(se){return se.date===date&&(Object.keys(se.answers||{}).length||(se.ai&&se.ai.text))}).forEach(function(se){
        try{var t=TM.resolve(TM.tests[tid],se),a=TM.analyze(t,se,tmPrevious(tid,se));out.push({title:t.title,md:tmMarkdown(t,se,a)})}catch(e){}
      });
    });
    return out;
  };

  /* ---------- IA (clés et consentement d'ADN Win ; aucun nom envoyé) ---------- */
  var TM_SYS=[
    "Tu assistes un préparateur mental et psychothérapeute (le praticien, qui n'est pas médecin) qui prépare une séance avec un athlète.",
    "Tu reçois les réponses écrites et les notes d'un test, ainsi qu'une analyse chiffrée déjà calculée par l'outil.",
    "Règles impératives :",
    "- Réponds en français, de façon concise et structurée, sans émoji.",
    "- Aucun diagnostic. Formule des hypothèses à vérifier en séance ; le praticien garde toutes les décisions.",
    "- Appuie-toi uniquement sur les données fournies, cite les réponses de l'athlète quand tu les interprètes, n'invente ni donnée ni source.",
    "- Signale les écarts entre ce qui est écrit et la note donnée.",
    "- Les notes (noteAnalyse, noteSur10, moyenne) sont sur 10 après inversion des questions formulées à l'envers : 10 = favorable (peu de symptômes, peu de freins, peu de pression). Repères de l'appli : 7 et plus = point fort, moins de 5 = axe de progression ; ce ne sont pas des normes. Un score bas désigne le point de travail, même pour le stress ou la pression.",
    "- Un bloc ou une dimension sans note (moyenne null, peuDeReponses) manque de réponses : ne l'interprète pas. Une question sans réponse reste sans lecture, ne la comble pas.",
    "- Si reperesDeLecture est fourni, il décrit ce que mesure le test, comment le lire, les lectures croisées et les signaux d'orientation : suis-le avant toute autre piste. Un test d'auto-évaluation donne le regard de la personne, pas une mesure objective.",
    "- Évolution : un écart de moins de 1 point sur 10 n'est pas interprété comme un changement.",
    "- Désigne toujours la personne par « l'athlète ». Si une réponse évoque une détresse, une douleur ou un danger, signale-le en premier et recommande d'en parler au praticien.",
    "Structure avec des titres « ## » : ## Lecture d'ensemble ; ## Cohérence entre notes et réponses écrites ; ## Points d'appui ; ## Axes prioritaires et hypothèses ; ## Questions à poser en séance ; ## Pistes pour le plan d'action (3 objectifs maximum)."
  ].join('\n');
  function tmSysFor(t){
    if(t.aiSystem)return t.aiSystem;
    if(sport()!=='coach')return TM_SYS;
    return TM_SYS.split("de l'athlète").join("du coach").split("un athlète").join("un coach accompagné").split("l'athlète").join("le coach").split("« le coach »").join("« le coach »");
  }
  /* Repères de lecture du guide du test (ce que mesure le test, comment lire, par dimension : signe d'un score bas et question, lectures croisées, signaux) : joints à l'analyse IA, sans donnée de la personne. Rien en usage personnel (TM_SELF). */
  function tmGuideForAi(t,a){
    var G=(typeof TM_GUIDES!=='undefined'&&TM_GUIDES[t.id])||null;
    if(!G||window.TM_SELF)return undefined;
    var tok=function(x){try{return tmTok(String(x||''),sport())}catch(e){return String(x||'')}};
    var d={};
    if(G.dims)(t.dimensions||t.sections).forEach(function(x){var g=G.dims[x.id];if(g)d[x.short||x.title]={signeScoreBas:tok(g.bas),questionAPoser:tok(g.question)}});
    return {ceQueMesureLeTest:G.mesure?tok(G.mesure):undefined,commentLire:G.lire?tok(G.lire):undefined,parDimension:Object.keys(d).length?d:undefined,lecturesCroiseesPossibles:G.croise?G.croise.map(tok):undefined,signauxPourOrienter:G.signaux?tok(G.signaux):undefined};
  }
  /* 16/11/2026 (décision de Darius) : tout part à l'IA sauf les noms. Seuls les tests sous licence (énoncés saisis sur l'appareil) restent exclus. */
  var TM_AI_LICENSED={bdi:1,bai:1,asrs:1};
  function tmAiSkip0(t,i){return !!(i.noAI&&TM_AI_LICENSED[t.id])}
  function tmAiSkip(t,i){return tmAiSkip0(t,i)}
  /* Tests dont toutes les réponses sont exclues de l'IA : seul le résultat calculé part (total, niveau, sous-scores), jamais une réponse, une alerte ni un nom. */
  function tmAiSummaryText(t,se,a){
    var L=['Test : '+t.title+'.','Seuls les résultats calculés sont fournis ; les réponses individuelles ne sont pas transmises : ne rien supposer à leur sujet.','Personne majeure : '+(se.majeur===true?'oui':se.majeur===false?'non':'non précisé')+'.'];
    var cd=(a.insights.find(function(x){return x.card})||{}).card;
    if(cd)L.push('Score total : '+cd.value+'/'+cd.max+', niveau : '+cd.label+'.');
    a.sections.filter(function(x){return x.mean!=null}).forEach(function(x){L.push(x.title+' : '+tmFmt(x.mean)+'/10')});
    if(t.scoreNote)L.push('Lecture des notes : '+String(t.scoreNote).replace(/\s*Jamais transmis à l.IA\.?/,''));
    return L.join('\n');
  }
  /* full (5.12.138, analyse automatique des suivis, décision de Darius) : tout part, items des tests sous licence compris, et les alertes praticien sont ajoutées ;
     le texte reste pseudonymisé (pseudo) et ne part que dans le Drive de Darius. */
  function tmAiText(t,se,a,full){
    var s=sport(),tmAiSkip=full?function(){return false}:tmAiSkip0;
    /* Tests sous licence : leurs items ne partent pas ; on recalcule sans eux. */
    if(a.items.some(function(i){return tmAiSkip(t,i)})){
      var t2=Object.assign({},t,{readings:undefined,alerts:undefined,sections:t.sections.map(function(sc){return Object.assign({},sc,{items:sc.items.filter(function(i){return !tmAiSkip(t,i)})})}).filter(function(sc){return sc.items.length})});
      a=TM.analyze(t2,se);
    }
    var data={test:t.title,sport:s?SPORTS[s].label:null,athleteMajeur:se.majeur===true?true:(se.majeur===false?false:null),
      thermometreGlobal:a.thermo,moyenneGlobale:a.globalMean,
      questions:a.items.filter(function(i){return !tmAiSkip(t,i)}).map(function(i){return {code:i.code,question:String(i.prompt).replace(/\n/g,' '),reponseEcrite:i.text?pseudo(i.text):null,reponseChoisie:tmAnsLabel(i)||undefined,noteBrute:i.raw,
        ancres:{min:i.low,max:i.high},inversee:!!i.inverted,noteAnalyse:i.norm==null?null:tmR1(i.norm),niveau:i.level?TM_LEVEL[i.level]:null}}),
      blocs:a.sections.map(function(x){var k=x.items.filter(function(i){return !tmAiSkip(t,i)&&i.norm!==null});return {bloc:x.title,moyenne:(k.length&&!x.few)?tmR1(k.reduce(function(m,i){return m+i.norm},0)/k.length):null,peuDeReponses:x.few?true:undefined}}),
      dimensions:t.dimensions?a.units.map(function(u){return {dimension:u.label,noteSur10:u.norm==null?null:tmR1(u.norm),niveau:u.level?TM_LEVEL[u.level]:null}}):undefined,
      categories:tmCats(t,a).length?tmCats(t,a).map(function(c){return {categorie:c.title,noteSur10:tmR1(c.mean)}}):undefined,
      lecturesCroisees:a.insights.filter(function(x){return !x.parentData}).map(function(x){return x.text}),
      evolution:a.evolution?{depuis:a.evolution.date,variationGlobale:a.evolution.globalDelta,changementsFiables:a.evolution.items.filter(function(x){return x.sure}).map(function(x){var it=a.byId[x.id];return {element:it?TM.chartLabel(it):x.id,variation:x.delta}})}:null,
      noteDuTest:t.scoreNote?String(t.scoreNote).replace(/<[^>]+>/g,''):undefined,
      reperesDeLecture:tmGuideForAi(t,a)};
    var out='Contexte : '+(t.aiContext||'')+'\nDonnées du test (JSON) :\n'+JSON.stringify(data,null,1);
    if(full&&a.alerts&&a.alerts.length)out+='\n\nALERTES PRATICIEN (pour Darius seul, jamais dans un document remis à la personne) :\n'+a.alerts.map(function(x){return '- '+pseudo(String(x.text||'').replace(/<[^>]+>/g,'').replace(/\s*(Cette alerte|Ces alertes)[^.]*(IA|compte rendu)[^.]*\./g,''))}).join('\n');
    return out;
  }

  /* ---------- Écran : résultat (#/t/<test>/<id>/resultat) ---------- */
  var TM_RTABS=[['syn','Synthèse'],['lec','Lecture'],['prat','{{Prat}}'],['ia','Analyse IA']];
  /* Usage personnel (offre « athlète suivi », window.TM_SELF) : personne ne relit les alertes à sa place, donc le message s'adresse à elle, sans chiffre ni étiquette. */

  /* Alertes du praticien : toujours visibles avec le résultat, jamais dans le compte rendu remis à la personne. */

    var tmResultGeneration=0;
  function tmViewResult(box,test,se){
    tmRunRefresh=null;var ui=tmReact();ui.release(box);box.replaceChildren();box.onclick=null;box.oninput=null;box.onchange=null;
    if(window.envoiSeenTest)window.envoiSeenTest(test.id);
    var generation=++tmResultGeneration,t=TM.resolve(test,se),a=TM.analyze(t,se,tmPrevious(test.id,se)),s=sport(),entry=tmEntryState(t,a),th=TM.thr(t),units=t.dimensions?a.units:a.items.filter(function(i){return !i.unscored});
    var generic=!t.dimensions&&units.length>0&&units.every(function(i){return /^Question \d+$/.test(i.label||'')}),strengths=a.strengths,weaknesses=a.weaknesses,mids=a.mids;
    if(generic){units=a.sections.filter(function(x){return x.mean!=null}).map(function(x){return {id:x.id,label:x.title,short:x.title,norm:x.mean,level:x.level}});var level=function(k){return units.filter(function(i){return i.level===k}).sort(function(x,y){return k==='strong'?y.norm-x.norm:x.norm-y.norm})};strengths=level('strong');weaknesses=level('weak');mids=level('mid')}
    var card=(a.insights.find(function(x){return x.card})||{}).card||null,notes=se.coach||(se.coach={observations:'',strengths:'',weaknesses:'',plan:['','','']});if(!notes.plan)notes.plan=['','',''];
    var aiBlank=!a.items.some(function(i){return !tmAiSkip(t,i)&&(i.text||i.norm!=null)}),any=iaHas('gem')||iaHas('cla'),provider=redacProvider(),personal=!!window.TM_SELF||typeof SUPAT!=='undefined'&&(SUPAT||SUPCS),back='',tab='syn',rawNotes='',preview=null,comparison=null,aiStatus='',coachStatus='',aiBusy=false,coachBusy=false;
    try{back=sessionStorage.getItem('adnBack')||'';tab=localStorage.getItem('adnwin_rtab')||'syn'}catch(e){}
    var modeEmp=(!personal&&typeof t.modeEmploi==='function')?t.modeEmploi(a.items):null;
    if(!TM_RTABS.concat([['mode','']]).some(function(x){return x[0]===tab})||(tab==='mode'&&!modeEmp)||(personal&&['lec','prat'].indexOf(tab)>=0)||(tab==='ia'&&document.body.classList.contains('no-ia')))tab='syn';
    var guide=typeof TM_GUIDES!=='undefined'&&TM_GUIDES[test.id];guide=guide?{lire:tmTok(guide.lire||'',s),signaux:tmTok(guide.signaux||'',s),suivi:tmTok(guide.suivi||'',s)}:null;
    function active(){return generation===tmResultGeneration&&box.isConnected&&(!box.firstChild||box.querySelector('[data-react-questionnaire="result"]'))}
    function refresh(){if(!active())return;ui.questionnaireResult(box,{state:{paired:!personal&&t.resultModel?t.resultModel(a,se):null,testId:test.id,sessionId:se.id,title:t.title,date:se.date,sport:s,practitioner:tmTok('{{prat}}',s),personal:personal,self:!!window.TM_SELF,textOnly:!!t.textOnly,noGlobal:!!t.noGlobal,scoreNote:t.scoreNote,entry:entry,completion:a.completion,alerts:a.alerts||[],insights:a.insights,sessionQuestions:a.sessionQuestions,missing:a.missing,units:units,strengths:strengths,weaknesses:weaknesses,mids:mids,hideVerdict:!!card||!!t.neutral||generic&&units.length<2,noRank:generic&&units.length<2,neutral:!!t.neutral,generic:generic,dimensions:!!t.dimensions,sections:a.sections,writtenSections:t.sections,items:a.items,categories:tmCats(t,a),radar:tmRadarUnits(t,a),globalMean:a.globalMean,thermo:a.thermo,thermometerMax:t.thermometer&&t.thermometer.max,thresholds:th,evolution:a.evolution,card:card,bicycle:t.bicycle,answers:se.answers,guide:guide,hasReport:!!TM.exoLib(test.id),hasRecit:typeof t.recit==='function',back:back,tab:tab,tabs:TM_RTABS.map(function(x){return [x[0],tmTok(x[1],s)]}).concat(modeEmp?[['mode','Mode d\u2019emploi']]:[]),modeMd:modeEmp?modeEmp.full:'',hasMode:!!modeEmp,notes:notes,autoMd:tmAutoPratMd(tmAutoPrat(t,se,a)),aiBlank:aiBlank,hasDraft:!!a.planDraft.length,aiAvailable:any,provider:any?iaName(provider):'',otherProvider:any&&iaOther(provider)?iaName(iaOther(provider)):'',ai:se.ai||null,aiStatus:aiStatus,coachStatus:coachStatus,aiBusy:aiBusy,coachBusy:coachBusy,rawNotes:rawNotes,preview:preview,comparison:comparison,onAction:action,onTab:function(k){tab=k;try{localStorage.setItem('adnwin_rtab',k)}catch(e){}refresh()},onUpdate:update}})}
    function update(section,key,value){if(section==='raw')rawNotes=value;else{var target=section==='preview'?preview:notes;if(!target)return;if(key.indexOf('plan')===0)target.plan[+key.slice(4)]=value;else target[key]=value;if(section==='notes'){notes.src='';tmTouch(se)}}refresh()}
    function coachRun(kind){
      if(coachBusy)return;var pr=redacProvider(),why=iaReady(pr);if(why){coachStatus=why;refresh();return}var text=rawNotes.trim(),sys,txt;
      if(kind==='str'){if(!text){coachStatus='Écris ou dicte d’abord tes notes.';refresh();return}sys=TM_SYS_STR;txt='Notes du praticien :\n'+pseudo(text)}else{sys=tmSysProp();txt=(aiBlank?tmAiSummaryText(t,se,a):tmAiText(t,se,a))+(text?'\nNotes du praticien (à intégrer) :\n'+pseudo(text):'')}
      coachBusy=true;coachStatus='Rédaction en cours avec '+iaName(pr)+'…';refresh();iaGen(pr,sys,txt).then(function(out){var parsed=tmCoachParse(out);if(!parsed)throw new Error('réponse illisible, réessaie');preview=parsed;coachStatus=''},function(err){throw err}).catch(function(err){coachStatus='Échec : '+err.message}).finally(function(){coachBusy=false;refresh()});
    }
    function analyze(compare){
      if(aiBusy)return;var pr=compare?iaOther(redacProvider()):redacProvider();if(!pr)return;var why=iaReady(pr);if(why){aiStatus=why;refresh();return}aiBusy=true;aiStatus=(compare?'Comparaison':'Analyse')+' en cours avec '+iaName(pr)+'…';refresh();
      iaGen(pr,tmSysFor(t),tmAiText(t,se,a)).then(function(out){if(!active())return;if(compare)comparison={text:out,provider:iaName(pr)};else{se.ai={text:out,at:tmIso(),provider:iaName(pr)};tmCommit(se)}aiStatus=''}).catch(function(err){aiStatus='Échec : '+err.message}).finally(function(){aiBusy=false;refresh()});
    }
    function action(id){
      if(id==='pr-canevas'&&!personal&&test.downloadCanevas){test.downloadCanevas();return}
      if(id==='tm-print'){box.querySelectorAll('#tm-doc details:not(.tm-exp)').forEach(function(d){d.open=true});box.classList.add('print-target');document.body.classList.add('printing');window.print();setTimeout(function(){document.body.classList.remove('printing');box.classList.remove('print-target')},300);return}
      if(id==='tm-acopy'){copy(tmAiText(t,se,a),'Données copiées (sans le nom).');return}
      if(id==='tm-aclaude'||id==='tm-aia'){if(!store['ia-consent']&&!confirm('L’accord pour l’analyse par IA n’est pas coché dans ce dossier. Copier quand même (le nom n’est pas inclus) ?'))return;var target=sport()==='coach'?'un coach accompagné':sport()==='cabinet'?'un client du cabinet':store.__role==='parent'?'un parent':'un athlète';copy(window.adnConsigne[id==='tm-aclaude'?'claude':'ia']({kind:'test',label:t.title,txt:tmAiText(t,se,a),pour:target}),id==='tm-aclaude'?'Texte copié avec la consigne : colle-le dans Claude ou Gemini (tes skills).':'Consigne copiée : colle-la dans l’IA de ton choix (ChatGPT, Gemini…).');return}
      if(id==='tm-adel'){if(confirm('Supprimer cette passation des listes ? La dernière suppression peut être annulée pendant 7 jours sur cet appareil.')){tmDelete(test.id,se.id);location.hash='#/tests'}return}
      if(id==='tm-mode'||id==='tm-mode-coach'){var me=typeof t.modeEmploi==='function'?t.modeEmploi(a.items):null;if(!me||personal)return;var cc=id==='tm-mode-coach';if(cc&&!store['ia-consent']&&!confirm('L\u2019accord de l\u2019athlète (ou du représentant légal pour un mineur) n\u2019est pas coché dans ce dossier. Produire quand même le document pour le coach ?'))return;tmDlHtml(tmModeHtml(t,cc?me.coach:me.full,cc),tmFileName([cc?'Mode emploi coach':'Mode emploi',t.title,tmWho(),se.date||today()]));return}
      if(id==='tm-dos'){tmDlHtml(tmDossierHtml(t,se,a),tmFileName([t.title,tmWho(),se.date||today()]));return}
      if(id==='tm-bil'){var bl=TM.exoLib(test.id);if(bl)tmDlHtml(tmBilanHtml(t,se,a,bl,s),tmFileName(['Bilan',t.title,tmWho(),se.date||today()]));return}
      if(id==='tm-recit'||id==='tm-recitc'){var rm=t.recit(t,se);if(id==='tm-recitc')copy(rm,'Récit copié.');else pdfDownload(tmFileName([t.title,'recit',tmWho(),se.date||today()]),rm);return}
      if(id==='tm-qr'){pdfDownload(tmFileName([t.title,'questions-reponses',tmWho(),se.date||today()]),tmQrMd(t,se,a));return}
      if(id==='tm-mds'){pdfDownload(tmFileName([t.title,'analyse-seance',se.date||today()]),tmSeanceMd(t,se,a));return}
      if(id==='tm-mdf'){pdfDownload(tmFileName([t.title,tmWho(),se.date||today()]),tmMarkdown(t,se,a));return}
      if(id==='tm-draft'){var k=0,draft=a.planDraft.filter(function(x){return notes.plan.indexOf(x)<0});[0,1,2].forEach(function(i){if(!String(notes.plan[i]||'').trim()&&draft[k])notes.plan[i]=draft[k++]});tmCommit(se);refresh();return}
      if(id==='tm-cb-prop'||id==='tm-cb-str'){coachRun(id==='tm-cb-str'?'str':'prop');return}
      if(id==='tm-pv-no'){preview=null;refresh();return}
      if(id==='tm-pv-ok'&&preview){var fields=['observations','strengths','weaknesses'],had=fields.some(function(k){return preview[k].trim()&&String(notes[k]||'').trim()})||preview.plan.some(function(x,i){return x.trim()&&String(notes.plan[i]||'').trim()});if(had&&!confirm('Remplacer le contenu déjà saisi (les champs vides du brouillon ne touchent à rien) ?'))return;fields.forEach(function(k){if(preview[k].trim())notes[k]=preview[k].trim()});preview.plan.forEach(function(x,i){if(x.trim())notes.plan[i]=x.trim()});notes.src='ia';preview=null;tmCommit(se);refresh();return}
      if(id==='tm-ai-go'||id==='tm-ai-cmp'){analyze(id==='tm-ai-cmp');return}
      if(id==='tm-ai-close'){comparison=null;refresh();return}
      if(id==='tm-ai-keep'&&comparison){if(se.ai&&se.ai.text&&!confirm('Remplacer l’analyse actuelle par celle de '+comparison.provider+' ?'))return;se.ai={text:comparison.text,at:tmIso(),provider:comparison.provider};tmCommit(se);refresh()}
    }
    refresh();
  }

  var TM_JSON=[
    "Réponds uniquement par un objet JSON, sans texte autour ni balise de code, de la forme :",
    '{"observations":"...","strengths":"...","weaknesses":"...","plan":["...","...","..."]}',
    "observations = observations initiales ; strengths = points forts ; weaknesses = axes de progression ; plan = 3 objectifs courts, concrets, mesurables. Chaîne vide si rien à dire. Français, sans émoji, désigne la personne par « l'athlète »."
  ].join('\n');
  var TM_SYS_PROP=[
    "Tu assistes un préparateur mental et psychothérapeute qui prépare ses observations et un plan d'action pour un athlète.",
    "Tu reçois les données d'un test (notes, réponses écrites, analyse chiffrée). Aucun diagnostic : hypothèses à vérifier en séance, le praticien décide. N'invente aucune donnée ; appuie-toi sur les réponses fournies.",
    TM_JSON].join('\n');
  /* Consigne de la proposition IA : « client » au cabinet, et pas de point fort ni de contexte inventé. */
  function tmSysProp(){
    var x=TM_SYS_PROP+"\nN'écris un point fort que s'il s'appuie sur un chiffre ou une réponse fournis, sinon laisse la chaîne vide. N'invente ni délai, ni contexte (sport, travail, vie personnelle) absent des données.";
    return sport()==='cabinet'?x.replace(/l'athlète/g,'le client').replace(/un athlète/g,'un client').replace(/athlète/g,'client'):x;
  }
  var TM_SYS_STR=[
    "Tu mets en forme des notes de séance d'un préparateur mental. Tu ne dois RIEN ajouter de ton cru : ni interprétation, ni conseil, ni information absente des notes. Tu reformules, trie et corriges seulement. Ce qui n'est pas dans les notes reste une chaîne vide ; si les notes ne contiennent pas trois objectifs, laisse les cases vides.",
    "Répartis : observations générales, points forts, axes de progression, objectifs du plan d'action.",
    TM_JSON].join('\n');
  /* 5.12.39 : partie Praticien rédigée par l'appli, sans IA, uniquement à partir du calcul (scores, seuils, lectures croisées). */
  function tmAutoPrat(t,se,a,noIns){
    var obs=[],lab=function(i){return TM.chartLabel(i)};
    var c=a.completion;
    obs.push((c.done===c.total?'Passation complète':'Passation partielle')+' : '+c.done+' sur '+c.total+' réponses notées'+(t.thermometer?(a.thermo!=null?', thermomètre '+a.thermo+'/'+t.thermometer.max:', thermomètre non renseigné'):'')+'.');
    if(a.globalMean!=null&&!t.noGlobal)obs.push('Moyenne globale : '+tmFmt(a.globalMean)+'/10 (repère de l’appli, pas une norme).');
    if(!noIns)a.insights.forEach(function(r){if(r&&r.text)obs.push(r.text)});
    if(a.evolution){var d=a.evolution.globalDelta;obs.push('Depuis la passation du '+tmDate(a.evolution.date)+' : '+(d==null?'écart global non calculable':d>0?'global en hausse de '+tmFmt(d)+' point(s)':d<0?'global en baisse de '+tmFmt(Math.abs(d))+' point(s)':'global stable')+'.')}
    if(a.missing.length)obs.push(a.missing.length+' réponse(s) incomplète(s) (note sans texte ou texte sans note) : '+a.missing.slice(0,5).map(function(m){return m.code}).join(', ')+(a.missing.length>5?'…':'')+'.');
    var gen=!t.dimensions&&a.units.length>0&&a.units.every(function(i){return /^Question \d+$/.test(i.label||'')}),str=a.strengths,wk=a.weaknesses;
    if(gen){var u=a.sections.filter(function(x){return x.mean!=null}).map(function(x){return {label:x.title,short:x.title,norm:x.mean,level:x.level,code:''}});str=u.filter(function(i){return i.level==='strong'});wk=u.filter(function(i){return i.level==='weak'})}
    var nm=function(i){return gen?i.label:lab(i)};
    return {observations:obs.map(function(x){return '- '+x}).join('\n'),
      strengths:str.length?str.map(function(i){return '- '+nm(i)+' : '+tmFmt(tmR1(i.norm))+'/10'}).join('\n'):'',
      strengthsNone:'Aucun point ne dépasse le repère de 7/10 (repère de l’appli).',
      weaknesses:wk.length?wk.map(function(i){return '- '+nm(i)+' : '+tmFmt(tmR1(i.norm))+'/10'}).join('\n'):'',
      weaknessesNone:'Aucun point sous le repère de 5/10 (repère de l’appli).',
      plan:a.planDraft.slice(0,3)};
  }
  function tmAutoPratMd(p){
    return ['## Observations','',p.observations,'','## Points forts','',p.strengths||p.strengthsNone,'','## Axes de progression','',p.weaknesses||p.weaknessesNone].concat(p.plan.length?['','## Plan d’action proposé','',p.plan.map(function(x,i){return (i+1)+'. '+x}).join('\n')]:[]).join('\n');
  }
  function tmCoachParse(out){
    var m=String(out||'').match(/\{[\s\S]*\}/);if(!m)return null;
    try{var j=JSON.parse(m[0]),r={};
      ['observations','strengths','weaknesses'].forEach(function(k){r[k]=typeof j[k]==='string'?j[k].trim():''});
      r.plan=[0,1,2].map(function(i){return Array.isArray(j.plan)&&typeof j.plan[i]==='string'?j.plan[i].trim():''});
      return r}catch(e){return null}
  }




  /* ---------- Exercices et compte rendu pour l'athlète ---------- */
  var TM_EXO_KEY='adnwin_exo';
  function tmExoOver(){try{return JSON.parse(localStorage.getItem(TM_EXO_KEY)||'{}')||{}}catch(e){return {}}}
  /* _t = date de dernière modification par entrée (tid.dimension), pour que la fusion de sauvegardes garde la plus récente */
  function tmExoSave(o){
    try{
      var prev=tmExoOver(),T=o._t=o._t||{},now=Date.now();
      Object.keys(o).forEach(function(tid){if(tid==='_t'||typeof o[tid]!=='object')return;
        Object.keys(o[tid]||{}).forEach(function(d){if(JSON.stringify((prev[tid]||{})[d])!==JSON.stringify(o[tid][d]))T[tid+'.'+d]=now})});
      localStorage.setItem(TM_EXO_KEY,JSON.stringify(o));
    }catch(e){}
  }
  window.ADN_EXO={exp:function(){return tmExoOver()}};
  TM.exoExport=window.ADN_EXO.exp;
  TM.exoMerge=function(inc){
    if(!inc||typeof inc!=='object')return 0;
    var loc=tmExoOver(),T=loc._t=loc._t||{},IT=inc._t||{},n=0;
    function exoEntryOk(e){return !!(e&&typeof e==='object'&&typeof e.id==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(e.id))}
    Object.keys(inc).forEach(function(tid){if(tid==='_t'||typeof inc[tid]!=='object'||!/^[A-Za-z0-9_-]{1,64}$/.test(tid))return;
      Object.keys(inc[tid]||{}).forEach(function(d){
        var arr=inc[tid][d];
        if(!/^[A-Za-z0-9_-]{1,64}$/.test(d)||!Array.isArray(arr)||!arr.every(exoEntryOk))return;
        var k=tid+'.'+d,has=loc[tid]&&loc[tid][d]!==undefined;
        if(has&&JSON.stringify(loc[tid][d])===JSON.stringify(arr))return;
        if(!has||(IT[k]||0)>(T[k]||0)){loc[tid]=loc[tid]||{};loc[tid][d]=arr;T[k]=IT[k]||Date.now();n++}
      })});
    if(n)try{localStorage.setItem(TM_EXO_KEY,JSON.stringify(loc))}catch(e){}
    return n;
  };
  window.ADN_EXO.merge=TM.exoMerge;
  TM.exoLib=function(tid){ /* bibliothèque par défaut + modifications de Darius (par dimension) */
    var def=(typeof TM_EXO_DEF!=='undefined'&&TM_EXO_DEF[tid])||null;if(!def)return null;
    var ov=tmExoOver()[tid]||{},o={};
    function ok(e){return !!(e&&typeof e==='object'&&typeof e.id==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(e.id))}
    Object.keys(def).forEach(function(d){
      var arr=ov[d]!==undefined?ov[d]:def[d];
      o[d]=Array.isArray(arr)?arr.filter(ok):def[d];
      if(!o[d].length)o[d]=def[d];
    });
    return o;
  };
  /* 5.12.131 : `not` par exercice (exercice masqué pour ces sports, ex. not:['cabinet']) */
  function tmExOk(e,s){return (!e.only||(s&&e.only.indexOf(s)>-1))&&!(e.not&&s&&e.not.indexOf(s)>-1)}
  function tmTokE(x,s){return tmTok(tmCabRep(x,s),s)}
  var TM_LVL_ATH={strong:'bien en place',mid:'à consolider',weak:'à travailler'};
  var TM_SYS_EXO_CLIN=" Mode cabinet : le praticien est psychologue. Tu peux aussi proposer des interventions cliniques fondées sur des preuves (par exemple thérapies cognitives et comportementales, ACT, EMDR, hypnose, exposition graduée) et citer des outils d'évaluation standardisés qu'il pourra passer lui-même ; ajoute \"clinique\":true aux propositions de ce type. Tu proposes des hypothèses de travail, le diagnostic et les décisions restent les siens.";
  var TM_SYS_EXO=[
    "Tu assistes un préparateur mental (le praticien, qui n'est pas médecin) qui cherche de nouveaux exercices pour travailler une habileté mentale d'un athlète.",
    "Recherche sur le web des travaux récents et crédibles (revues à comité de lecture, méta-analyses, revues systématiques, organismes reconnus) sur des exercices ou interventions qui travaillent cette habileté chez des sportifs, si possible dans le sport indiqué.",
    "Réponds UNIQUEMENT par un tableau JSON de 0 à 3 objets, sans texte autour : [{\"titre\":\"\",\"duree\":\"\",\"consigne\":\"\",\"objectif\":\"\",\"niveau\":\"Solide|Plausible|À tester\",\"nouveaute\":\"ce que cela apporte de plus que les exercices déjà en bibliothèque\",\"source\":{\"titre\":\"\",\"auteurs\":\"\",\"annee\":\"\",\"url\":\"\"}}].",
    "La consigne est écrite en français, en tutoyant l'athlète, concrète et réalisable seul en quelques minutes. Niveau : Solide seulement pour une méta-analyse ou une revue systématique ; Plausible pour une étude contrôlée ; À tester sinon.",
    "N'invente jamais de source : si tu ne trouves rien de fiable, renvoie []. Ne reprends pas un exercice déjà en bibliothèque (titres fournis). Pas de diagnostic, pas de correction technique du geste, pas d'exercice clinique sauf si le mode cabinet est précisé plus bas ; pour une douleur physique, renvoie vers un professionnel de santé."
  ].join(' ');
  var TM_SYS_CR=[
    "Tu aides un préparateur mental (le praticien, qui n'est pas médecin) à rédiger un court message personnalisé pour un athlète, à joindre à son compte rendu après un test.",
    "À partir des données JSON, écris en français, en tutoyant l'athlète, un message chaleureux et concret de 120 à 180 mots, en 2 ou 3 paragraphes : d'abord ce qui est déjà solide, ensuite ce qu'on va travailler et pourquoi cela vaut le coup, enfin un encouragement à choisir un exercice et à le pratiquer régulièrement.",
    "Appuie-toi uniquement sur les données fournies : n'invente aucun fait, aucun chiffre, aucune histoire personnelle. Pas de diagnostic, pas de vocabulaire médical ou clinique, pas de correction technique du geste. Si une douleur physique est évoquée, renvoie vers un kinésithérapeute ou un médecin. Ne cite pas de notes chiffrées.",
    "Si le champ analysePraticien est présent, c'est une analyse réservée au praticien, faite d'hypothèses : elle peut seulement orienter le choix des angles et des mots. Ne la cite jamais, ne présente jamais une hypothèse comme un fait, ne reprends aucun élément clinique, aucune alerte, aucun jugement sur l'entourage de l'athlète.",
    "Réponds uniquement par le texte du message, sans titre, sans liste, sans formule d'introduction ni de signature."
  ].join(' ');
  /* Repères de lecture du praticien (guide du test), repliés sous le résultat ; masqués pour une personne qui lit son propre résultat */

  function tmUnits(t,a){return t.dimensions?a.units:a.sections.filter(function(x){return x.mean!=null}).map(function(x){return {id:x.id,label:x.title,norm:x.mean,level:x.level}})}
  /* Unités du compte rendu remis à la personne : les sections `noCR` n'y entrent jamais. */
  function tmUnitsCR(t,a){var noCR={};(t.sections||[]).forEach(function(s){if(s.noCR)noCR[s.id]=1});return tmUnits(t,a).filter(function(x){return !noCR[x.id]})}
  function tmCRAxes(t,a,se){
    var cr=se.cr||{},u=tmUnits(t,a).filter(function(x){return x.norm!=null&&!t.sections.some(function(s){return s.id===x.id&&s.noCR})});
    if(cr.axes)return cr.axes.filter(function(id){return u.some(function(x){return x.id===id})});
    return u.filter(function(x){return x.level!=='strong'}).sort(function(x,y){return x.norm-y.norm}).slice(0,3).map(function(x){return x.id});
  }
  /* Par défaut, deux exercices par axe (hors pistes cliniques) : un compte rendu court se lit et se met en pratique ; le praticien en ajoute avec « Inclure ». */
  function tmDefOff(lib,s){var o={};Object.keys(lib).forEach(function(id){var k=0;(lib[id]||[]).filter(function(e){return tmExOk(e,s)}).forEach(function(e){if(e.clinique){o[e.id]=1;return}k++;o[e.id]=k>2?1:0})});return o}
  function tmUrl(u){return typeof u==='string'&&/^https?:\/\//i.test(u)}
  function tmCRText(t,se,a,lib,s){
    var axes=tmCRAxes(t,a,se),off=(se.cr&&se.cr.off)||{},L=[],DEF=tmDefOff(lib,s);function isOff(e){return off[e.id]!==undefined?!!off[e.id]:!!DEF[e.id]}
    L.push('# Ton compte rendu','*'+tmWho()+' · '+tmDate(se.date)+(s?' · '+SPORTS[s].label:'')+'*');
    if(!tmEntryState(t,a).complete)L.push('','**Compte rendu provisoire : questionnaire incomplet ('+a.completion.done+'/'+a.completion.total+').**','');
    if(se.cr&&se.cr.aiOn&&se.cr.aiText)L.push('','## Un mot pour toi','',se.cr.aiText);
    var st=tmUnitsCR(t,a).filter(function(x){return x.level==='strong'});
    if(st.length){L.push('','## Ce qui est déjà solide','');st.forEach(function(x){L.push('- '+x.label)})}
    L.push('','## Ce qu\'on va travailler');
    axes.forEach(function(id){
      var u=tmUnitsCR(t,a).filter(function(x){return x.id===id})[0],ex=(lib[id]||[]).filter(function(e){return tmExOk(e,s)&&!isOff(e)});
      L.push('','### '+u.label+' ('+TM_LVL_ATH[u.level]+')');
      ex.forEach(function(e){L.push('','**'+tmTokE(e.titre,s)+'** ('+e.duree+')','',tmTokE(e.consigne,s),'','*Objectif : '+tmTokE(e.objectif,s)+'*');var rl=window.respLink&&window.respLink(e.id);if(rl)L.push('','Guide de respiration à suivre sur ton téléphone : '+rl)});
    });
    L.push('','---','Choisis un exercice par axe et pratique-le régulièrement. On en reparle à la prochaine séance. Ce document est un support de travail, pas un diagnostic.');
    return L.join('\n');
  }
  /* ---------- Bilan pour l'athlète (HTML autonome, charte du cabinet) : remis à la personne. Jamais d'alerte praticien, de note brute, de lecture croisée ni d'analyse du praticien ; sections noCR exclues. Coexiste avec le compte rendu de l'appli. ---------- */
  function tmBilanHtml(t,se,a,lib,s){
    var E=tmEsc,tu=s!=='cabinet'&&!t.vous,T=function(x,y){return tu?x:y},full=v('f-nom')||'',first=full.split(/\s+/)[0]||'',cr=se.cr||{},off=cr.off||{},DEF=tmDefOff(lib,s);
    function isOff(e){return off[e.id]!==undefined?!!off[e.id]:!!DEF[e.id]}
    var units=tmUnitsCR(t,a).filter(function(x){return x.norm!=null}),strong=units.filter(function(x){return x.level==='strong'}).sort(function(x,y){return y.norm-x.norm}).slice(0,5);
    var axes=tmCRAxes(t,a,se).map(function(id){return units.filter(function(x){return x.id===id})[0]}).filter(Boolean),done=tmEntryState(t,a).complete,H=[];
    var word=cr.aiOn&&cr.aiText?E(cr.aiText).replace(/\n+/g,'<br><br>'):E(T('Merci d’avoir pris le temps de répondre. Ce bilan reprend ce qui est déjà solide chez toi et quelques repères à ajouter pour avancer, à ton rythme.','Merci d’avoir pris le temps de répondre. Ce bilan reprend ce qui est déjà solide chez vous et quelques repères à ajouter pour avancer, à votre rythme.'));
    H.push('<div class="card lav"><h2>'+E(T('Un mot pour toi','Un mot pour vous'))+'</h2><p class="lead" style="margin:0">'+word+'</p></div>');
    H.push('<div class="card green"><h2>'+E(T('Ce qui est déjà solide','Ce qui est déjà solide'))+'</h2>'+(strong.length?'<ul class="pts">'+strong.map(function(x){return '<li><strong>'+E(x.label)+'</strong></li>'}).join('')+'</ul>':'<p class="lead" style="margin:0">'+E(T('Tu as répondu à '+a.completion.done+' question'+(a.completion.done>1?'s':'')+' sur '+a.completion.total+' : c’est une base solide pour avancer ensemble.','Vous avez répondu à '+a.completion.done+' question'+(a.completion.done>1?'s':'')+' sur '+a.completion.total+' : c’est une base solide pour avancer ensemble.'))+'</p>')+'</div>');
    var rows=units.slice().sort(function(x,y){return x.norm-y.norm}).map(function(i){var col=i.level==='strong'?'#6B8E4E':i.level==='weak'?'#B8693A':'#D9A43A';return '<tr><td>'+E(i.label)+'</td><td style="width:46%"><div class="bar2"><span style="width:'+Math.max(0,Math.min(100,i.norm*10))+'%;background:'+col+'"></span></div></td><td>'+E(TM_LVL_ATH[i.level]||'')+'</td></tr>'}).join('');
    if(rows)H.push('<div class="card lav"><h2>'+E(T('Où tu en es aujourd’hui','Où vous en êtes aujourd’hui'))+'</h2><table><tr><th>Repère</th><th>Échelle</th><th></th></tr>'+rows+'</table></div>');
    var rdB=tmRadarUnits(t,a).filter(function(x){return units.some(function(u){return u.id===x.id})});if(rdB.length>=3)H.push('<div class="card lav"><h2>'+E(T('Ton profil','Votre profil'))+'</h2>'+tmRadarSvg(rdB)+'</div>');
    if(strong.length)H.push('<div class="card pale"><h2>'+E(T('Tes points forts à consolider','Vos points forts à consolider'))+'</h2><ul class="todo">'+strong.map(function(x){return '<li><input type="checkbox"><span><strong>'+E(x.label)+'</strong><br>'+E(T('Cette semaine, note un moment où cela t’a servi et ce que tu as fait précisément.','Cette semaine, notez un moment où cela vous a servi et ce que vous avez fait précisément.'))+'</span></li>'}).join('')+'</ul></div>');
    if(axes.length){H.push('<div class="card blue"><h2>'+E(T('Ce qu’on va travailler','Ce qu’on va travailler'))+'</h2><p class="lead">'+E(T('Ce ne sont pas des erreurs : ce sont des repères à ajouter. Choisis un exercice par axe et pratique-le régulièrement.','Ce ne sont pas des erreurs : ce sont des repères à ajouter. Choisissez un exercice par axe et pratiquez-le régulièrement.'))+'</p>'+axes.map(function(u){var ex=(lib[u.id]||[]).filter(function(e){return tmExOk(e,s)&&!isOff(e)});return '<h3 style="font-size:19px;margin:18px 0 10px">'+E(u.label)+'<span class="lvl">'+E(TM_LVL_ATH[u.level]||'')+'</span></h3>'+(ex.length?ex.map(function(e){var rl=window.respLink&&window.respLink(e.id);return '<div class="ex"><h4>'+E(tmTokE(e.titre,s))+'</h4><p class="meta">'+E(e.duree||'')+'</p><p>'+E(tmTokE(e.consigne,s))+'</p><p><em>Objectif : '+E(tmTokE(e.objectif,s))+'</em></p>'+(rl?'<p>Guide de respiration : '+E(rl)+'</p>':'')+'</div>'}).join(''):'<p class="lead">'+E(T('On choisira ensemble un exercice à la prochaine séance.','Nous choisirons ensemble un exercice à la prochaine séance.'))+'</p>')}).join('')+'</div>')}
    H.push('<div class="card lav"><h2>'+E(T('Pour notre prochain échange','Pour notre prochain échange'))+'</h2>'+[T('Qu’est-ce qui t’a le plus parlé dans ce bilan ?','Qu’est-ce qui vous a le plus parlé dans ce bilan ?'),T('Quel exercice vas-tu essayer en premier, et à quel moment de la semaine ?','Quel exercice allez-vous essayer en premier, et à quel moment de la semaine ?'),T('Qu’est-ce qui pourrait t’en empêcher, et comment le contourner ?','Qu’est-ce qui pourrait vous en empêcher, et comment le contourner ?')].map(function(q,i){return '<p><strong>'+(i+1)+'.</strong> '+E(q)+'</p><div class="box">'+E(T('Ta réponse :','Votre réponse :'))+'</div>'}).join('')+'</div>');
    H.push('<div class="card green"><p>'+E(T('Tu as déjà de vraies ressources, et chaque petit pas compte. On en reparle à la prochaine séance. Ce document est un support de travail, pas un diagnostic.','Vous avez déjà de vraies ressources, et chaque petit pas compte. Nous en reparlons à la prochaine séance. Ce document est un support de travail, pas un diagnostic.'))+'</p><p class="sign">Darius — Mental Win</p></div>');
    var meta=[tmDate(se.date),s&&SPORTS[s]?SPORTS[s].label:''].filter(Boolean).join(' · ');
    return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+E('Bilan — '+(first||'Athlète')+' — '+t.title)+'</title><style>'+TM_DOC_CSS+'</style></head><body><div class="bar"><button id="bEdit">Modifier le contenu</button><span class="hint">Remplacer</span><input id="fFrom" value="'+E(first)+'"><span class="hint">par</span><input id="fTo" placeholder="Prénom"><button id="bRepl">Appliquer</button><button id="bSave">Télécharger</button><button id="bPrint">Imprimer / PDF</button><span class="hint" id="msg"></span></div><div class="wrap"><span class="badge">Bilan</span>'+(done?'':'<span class="badge warn">Provisoire ('+a.completion.done+'/'+a.completion.total+')</span>')+'<h1>'+E(T('Ton bilan','Votre bilan')+(first?' '+first:''))+'</h1><p class="sub">'+E(t.title)+(meta?' · '+E(meta):'')+'</p><p class="key">'+E(T('Merci pour tes réponses : voici ce que j’en retiens et par où commencer.','Merci pour vos réponses : voici ce que j’en retiens et par où commencer.'))+'</p>'+H.join('')+'<p class="foot">Mental Win</p></div><script>'+TM_DOC_JS+'<\/script></body></html>';
  }
  var tmCRTab='doc',tmCROpen={};
    function tmViewCR(box,test,se){
    tmRunRefresh=null;var ui=tmReact();ui.release(box);box.replaceChildren();box.onclick=null;box.onchange=null;box.oninput=null;
    var generation=++tmResultGeneration,t=TM.resolve(test,se),a=TM.analyze(t,se,tmPrevious(test.id,se)),s=sport(),lib=TM.exoLib(test.id),entry=tmEntryState(t,a);
    if(entry.empty){tmViewResult(box,test,se);return}if(!lib){location.replace('#/t/'+test.id+'/'+tmSid(se.id)+'/resultat');return}
    var cr=se.cr||(se.cr={}),off=cr.off||(cr.off={}),status='',textStatus='',busy=false,textBusy=false;
    function included(e){var defaults=tmDefOff(lib,s);return !(off[e.id]!==undefined?!!off[e.id]:!!defaults[e.id])}
    function safeSource(x){var source=x.source||{};return Object.assign({},x,{source:Object.assign({},source,{url:tmUrl(source.url)?source.url:undefined})})}
    function refresh(){if(generation!==tmResultGeneration||!box.isConnected)return;var axes=tmCRAxes(t,a,se),any=iaHas('gem')||iaHas('cla');ui.questionnaireReport(box,{testId:test.id,sessionId:se.id,complete:entry.complete,done:a.completion.done,total:a.completion.total,name:tmWho(),date:tmDate(se.date),sportLabel:s?SPORTS[s].label:'',tab:tmCRTab,units:tmUnitsCR(t,a).filter(function(u){return u.norm!=null}).map(function(u){return Object.assign({},u,{selected:axes.indexOf(u.id)>-1,levelLabel:TM_LVL_ATH[u.level],exercises:(lib[u.id]||[]).filter(function(e){return tmExOk(e,s)}).map(function(e){return Object.assign({},e,{titre:tmTokE(e.titre,s),consigne:tmTokE(e.consigne,s),objectif:tmTokE(e.objectif,s),ref:e.ref&&tmUrl(e.ref.url)?e.ref:null,included:included(e),respiration:window.respLink&&window.respLink(e.id)||''})})})}),aiAvailable:any,provider:any?iaName(redacProvider()):'',hasAnalysis:!!(se.ai&&se.ai.text),clinical:!!cr.clin,aiUse:cr.aiUse!==0,aiText:cr.aiText||'',aiOn:!!cr.aiOn,suggestions:Object.fromEntries(Object.entries(cr.ia||{}).map(function(pair){return [pair[0],pair[1].map(safeSource)]})),links:(cr.iaLinks||[]).filter(function(l){return tmUrl(l.url)}).slice(0,15),status:status,textStatus:textStatus,busy:busy,textBusy:textBusy,onTab:function(tab){tmCRTab=tab;refresh();window.scrollTo(0,0)},onChange:change,onAction:action})}
    function change(kind,key,value){if(kind==='axis'){var axes=tmCRAxes(t,a,se).filter(function(id){return id!==key});if(value)axes.push(key);cr.axes=axes}else if(kind==='exercise')off[key]=value?0:1;else if(kind==='clinical')cr.clin=value;else if(kind==='aiUse')cr.aiUse=value?1:0;else cr[kind]=value;tmCommit(se);refresh()}
    async function writeText(){
      if(textBusy)return;var pr=redacProvider(),why=iaReady(pr),ids=tmCRAxes(t,a,se);if(why||!ids.length){textStatus=why||'Coche au moins un axe.';refresh();return}
      var units=tmUnits(t,a),data={sport:s?SPORTS[s].label:'non précisé',athleteMajeur:se.majeur===true?true:se.majeur===false?false:null,test:t.title,pointsSolides:units.filter(function(x){return x.level==='strong'}).map(function(x){return x.label}),axesATravailler:ids.map(function(id){var u=units.find(function(x){return x.id===id});return {habilete:u.label,niveau:TM_LVL_ATH[u.level],exercicesRetenus:(lib[id]||[]).filter(function(e){return tmExOk(e,s)&&included(e)}).map(function(e){return tmTokE(e.titre,s)})}})};
      if(se.ai&&se.ai.text&&cr.aiUse!==0)data.analysePraticien=pseudo(String(se.ai.text)).slice(0,6000);
      textBusy=true;textStatus='Rédaction en cours…';refresh();try{var text=String(await iaGen(pr,TM_SYS_CR,JSON.stringify(data))||'').trim();if(!text)throw new Error('Réponse vide');cr.aiText=text;cr.aiOn=true;cr.aiBy=iaName(pr);tmCommit(se);textStatus=''}catch(e){textStatus='Erreur : '+(e&&e.message||e)}finally{textBusy=false;refresh()}
    }
    async function search(){
      if(busy)return;var pr=redacProvider(),why=iaReady(pr),ids=tmCRAxes(t,a,se);if(why||!ids.length){status=why||'Coche au moins un axe.';refresh();return}busy=true;cr.ia={};cr.iaLinks=[];
      try{for(var k=0;k<ids.length;k++){var id=ids[k],u=tmUnits(t,a).find(function(x){return x.id===id});status='Recherche en cours ('+(k+1)+'/'+ids.length+') : '+u.label+'…';refresh();var msg=JSON.stringify({sport:s?SPORTS[s].label:'non précisé',athleteMajeur:se.majeur===true?true:se.majeur===false?false:null,habilete:u.label,niveauActuel:TM_LVL_ATH[u.level],exercicesDejaEnBibliotheque:(lib[id]||[]).map(function(e){return tmTokE(e.titre,s)}),test:t.title}),result=await iaSearch(pr,TM_SYS_EXO+(cr.clin?TM_SYS_EXO_CLIN:''),msg),arr=[];try{var match=result.text.match(/\[[\s\S]*\]/);arr=JSON.parse(match?match[0]:'[]')}catch(e){}cr.ia[id]=Array.isArray(arr)?arr.filter(function(x){return x&&typeof x==='object'}).slice(0,3):[];(result.links||[]).forEach(function(l){cr.iaLinks.push(l)});tmCommit(se)}status='Terminé : vérifie les sources avant d’ajouter.'}catch(e){status='Erreur : '+(e&&e.message||e)}finally{busy=false;refresh()}
    }
    function action(id,key,index){
      if(id==='cr-aitxt'){writeText();return}if(id==='cr-ai'){search();return}
      if(id==='add'||id==='skip'){var x=((cr.ia||{})[key]||[])[index];if(!x)return;if(id==='add'){var overrides=tmExoOver();overrides[test.id]=overrides[test.id]||{};var current=overrides[test.id][key]||(TM.exoLib(test.id)[key]||[]).slice();current.push({id:'ia'+Date.now().toString(36),titre:x.titre||'Exercice',duree:x.duree||'',consigne:x.consigne||'',objectif:x.objectif||'',niveau:'À tester',ref:x.source&&tmUrl(x.source.url)?{url:x.source.url,txt:[x.source.auteurs,x.source.annee,x.source.titre].filter(Boolean).join(' ')}:null,niveauIA:x.niveau||'',clinique:!!x.clinique});overrides[test.id][key]=current;tmExoSave(overrides);lib=TM.exoLib(test.id)}cr.ia[key].splice(index,1);tmCommit(se);refresh();return}
      if(id==='cr-print'){tmCRTab='doc';refresh();box.classList.add('print-target');document.body.classList.add('printing');window.print();setTimeout(function(){document.body.classList.remove('printing');box.classList.remove('print-target')},300);return}
      if(id==='cr-md'){copy(tmCRText(t,se,a,lib,s),'Compte rendu copié.');return}
      if(id==='cr-html'){tmDlHtml(tmBilanHtml(t,se,a,lib,s),tmFileName(['Bilan',t.title,tmWho(),se.date||today()]));return}
      if(id==='cr-mdf')pdfDownload(tmFileName(['Compte-rendu',t.title,tmWho(),se.date||today()]),tmCRText(t,se,a,lib,s));
    }
    refresh();
  }

  /* Bibliothèque d'exercices modifiable (#/t/<test>/exercices) */
    function tmViewExo(box,test){
    ++tmResultGeneration;
    tmRunRefresh=null;var ui=tmReact();ui.release(box);box.replaceChildren();box.oninput=null;box.onchange=null;box.onclick=null;
    var lib=TM.exoLib(test.id);if(!lib){location.replace('#/tests');return}var resolved=TM.resolve(test,null),dimensions=resolved.dimensions||resolved.sections,current=box.dataset.exoDim&&lib[box.dataset.exoDim]?box.dataset.exoDim:dimensions[0].id;
    function save(){var overrides=tmExoOver();overrides[test.id]=overrides[test.id]||{};overrides[test.id][current]=lib[current];tmExoSave(overrides)}
    function render(){box.dataset.exoDim=current;ui.exerciseLibrary(box,{title:TM.resolve(test,null).title,dimension:current,dimensions:dimensions,exercises:lib[current]||[],onDimension:function(id){current=id;render()},onChange:function(i,key,value){lib[current][i][key]=value;save();render()},onAction:function(action,index){if(action==='remove'){lib[current].splice(index,1);save()}if(action==='add'){lib[current]=lib[current]||[];lib[current].push({id:'x'+Date.now().toString(36),titre:'Nouvel exercice',duree:'5 min',consigne:'',objectif:'',niveau:'À tester'});save()}if(action==='reset'){var overrides=tmExoOver();if(overrides[test.id])delete overrides[test.id][current];tmExoSave(overrides);lib=TM.exoLib(test.id)}render()}})}render();
  }


  /* ---------- Écran : dossier de l'athlète (#/tests/dossier) ---------- */
    function tmViewDossier(box){
    ++tmResultGeneration;tmRunRefresh=null;var ui=tmReact();ui.release(box);box.replaceChildren();box.onclick=null;box.onchange=null;box.oninput=null;
    var rows=[];TM.order.forEach(function(tid){tmSessions(tid).forEach(function(se){rows.push({tid:tid,se:se})})});rows.sort(function(a,b){return tmKey(a.se)<tmKey(b.se)?1:-1});
    ui.questionnaireRecord(box,{name:v('f-nom'),coach:sport()==='coach',rows:rows.map(function(r){var t=TM.resolve(TM.tests[r.tid],r.se),a=TM.analyze(t,r.se),entry=tmEntryState(t,a);return {id:r.se.id,test:r.tid,title:t.title,date:tmDate(r.se.date),summary:a.globalMean==null?a.completion.done+' / '+a.completion.total+' notées':'Score global '+tmFmt(a.globalMean)+'/10',empty:entry.empty,complete:entry.complete,done:a.completion.done,total:a.completion.total}})});
    if(sport()==='coach'&&window.supDossierMount)window.supDossierMount(box.querySelector('#tm-supervised-record'));
  }


  /* ---------- Routage (appelé par route()) ---------- */
  function renderTests(parts){
    tmFlush();
    var box=$('#v-tests');
    if(parts[0]==='tests'&&parts[1]==='dossier')return tmViewDossier(box);
    if(parts[0]==='tests'||!parts[1])return tmViewList(box);
    var test=TM.tests[parts[1]];
    if(!test){location.replace('#/tests');return}
    if(!parts[2])return tmViewList(box);
    if(parts[2]==='exercices')return tmViewExo(box,test);
    if(parts[2]==='equipe')return tmViewTeam(box,test);
    var se=tmSession(test.id,parts[2]);
    if(!se){location.replace('#/tests');return}
    if(parts[3]==='resultat')return tmViewResult(box,test,se);
    if(parts[3]==='compterendu')return tmViewCR(box,test,se);
    tmViewRun(box,test,se);
    if(parts[3]==='reprendre')requestAnimationFrame(function(){var b=$('#tm-first-missing');if(b&&!b.hidden)b.click()});
  }
