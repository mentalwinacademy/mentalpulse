  /* Page destinataire autonome. Aucune navigation ni base de dossiers praticien.
     Les brouillons sont séparés par boîte ; seule la charge chiffrée est déposée. */
  var RP=null,RSE=null,RBOX=document.getElementById('recipient'),RSTORE='',RREADY=false,RBUSY=false,RGEN=0;
  function rRead(k,fallback){try{return JSON.parse(localStorage.getItem(k)||'null')||fallback}catch(e){return fallback}}
  function rWrite(k,x){try{localStorage.setItem(k,JSON.stringify(x));return true}catch(e){return false}}
    var recipientSaveStatus='',recipientSendStatus='',recipientRetry=false,recipientIdentityErrors=[];
  function rRunState(){return {offline:!RREADY,saveStatus:recipientSaveStatus,sendStatus:recipientSendStatus,sending:RBUSY,retry:recipientRetry,identityErrors:recipientIdentityErrors}}
  function rIdentityChanged(key){recipientIdentityErrors=recipientIdentityErrors.filter(function(k){return k!==key})}
  function rRefresh(){if(tmRunRefresh)tmRunRefresh()}
  function rSave(){var ok=rWrite(RSTORE,store);recipientSaveStatus=ok?'Brouillon enregistré sur cet appareil.':'Enregistrement local impossible : garde cette page ouverte jusqu’à l’envoi.';rRefresh();return ok}
  function rRun(resume){ATH={p:RP,sid:RSE.id};rSave();tmViewRun(RBOX,TM.tests[RP.t],RSE);if(resume)requestAnimationFrame(function(){var b=$('#tm-first-missing');if(b&&!b.hidden)b.click()})}
  async function athSend(box,test,se){
    if(RBUSY)return;
    recipientIdentityErrors=RP.u?[]:['recipientFirst','recipientLast'].filter(function(key){return !String(se[key]||'').trim()});
    if(recipientIdentityErrors.length){recipientSendStatus='Indique ton prénom et ton nom avant l’envoi.';rRefresh();document.getElementById(recipientIdentityErrors[0]==='recipientFirst'?'ath-pre':'ath-nom').focus();return}
    var t=TM.resolve(test,se),state=tmEntryState(t,TM.analyze(t,se));
    if(!state.complete){recipientSendStatus='Questionnaire incomplet : complète les réponses écrites, les notes attendues et le thermomètre avant l’envoi.';rRefresh();$('#tm-first-missing').click();return}
    RBUSY=true;recipientSendStatus='Vérification, chiffrement et envoi…';rRefresh();tmFlush();
    try{
      var status=await rStatus();if(status.state==='submitted'){rDone();return}if(status.state==='full')throw new Error('full');
      var out={};Object.keys(se).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','recipientFirst','recipientLast'].indexOf(k)<0)out[k]=se[k]});if(!RP.u)out.athNom=((se.recipientFirst||'').trim()+' '+(se.recipientLast||'').trim()).trim();
      var encrypted=await envEnc(RP.k,{v:1,t:RP.t,se:out});var r=await rFetch(RP.g?'?x='+store.__deposit:'',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(encrypted)});
      if(r.status===409){var after=await rStatus();if(after.state!=='submitted')throw new Error('full')}
      else if(!r.ok)throw new Error(r.status===404?'closed':r.status===429?'rate':'network');rDone();
    }catch(e){if(e.message==='closed'||e.message==='expired')rError(e);else{recipientSendStatus=e.message==='full'?'Ce lien d’équipe a atteint son nombre de réponses. Ton brouillon est conservé : contacte ton accompagnant.':e.message==='rate'?'Trop d’envois : réessaie dans quelques minutes.':'Envoi non confirmé. Ton brouillon est conservé : vérifie ta connexion puis réessaie.';recipientRetry=true}}finally{RBUSY=false;rRefresh()}
  }

  saveStore=rSave;
  function rFetch(q,opt){var ac=new AbortController(),timer=setTimeout(function(){ac.abort()},12000);return fetch('/api/box/'+RP.i+q,Object.assign({cache:'no-store',signal:ac.signal},opt||{})).finally(function(){clearTimeout(timer)})}
  function rX(){if(!RP.g)return '';var saved=rRead(RSTORE,{}).__deposit;if(saved)store.__deposit=saved;if(!store.__deposit){store.__deposit=envRand(16);rSave()}return '&x='+store.__deposit}
  function rStatus(){return rFetch('?status=1'+rX()).then(function(r){if(!r.ok)throw new Error(r.status===404?'closed':r.status===410?'expired':r.status===429?'rate':'network');return r.json()})}
  function rEnd(title,text,actions){tmRunRefresh=null;ATH=false;window.ADNClient.receipt(RBOX,title,text,actions)}
  function rReceipt(at){var title=RP.a==='m3'?'Questionnaire anonyme':TM.resolve(TM.tests[RP.t],RSE).title;rEnd('Réponses transmises',title+' · dépôt chiffré confirmé'+(at?' le '+new Date(at).toLocaleString('fr-FR'):'')+'. Ton accompagnant pourra les relever. Cette confirmation ne signifie pas qu’il les a déjà lues. Tu peux fermer cette page.')}
  function rDone(){var d=rRead('adnwin_ath_done',{}),at=Date.now();d[RP.i]=at;rWrite('adnwin_ath_done',d);clearTimeout(tmTimer);tmTimer=null;try{localStorage.removeItem(RSTORE)}catch(e){}rReceipt(at)}
  function rHasDraft(){if(RP.a==='m3')return !!(store.__anon&&Object.values(store.__anon).some(Boolean));return !!(RSE&&(RSE.recipientFirst||RSE.recipientLast||RSE.thermo!==null||!tmEntryState(TM.resolve(TM.tests[RP.t],RSE),TM.analyze(TM.resolve(TM.tests[RP.t],RSE),RSE)).empty))}
  function rError(e){var closed=e.message==='closed'||e.message==='expired';rEnd(closed?'Lien fermé ou expiré':'Connexion indisponible',closed?'Ce questionnaire ne peut plus recevoir de réponses. Ton éventuel brouillon est conservé sur cet appareil.':e.message==='rate'?'Trop de tentatives : réessaie dans quelques minutes. Ton brouillon est conservé.':'Impossible de vérifier le lien. Vérifie ta connexion puis réessaie. Ton brouillon est conservé.',{newLink:closed,onRetry:closed?undefined:rBoot,onResume:!closed&&rHasDraft()?function(){RREADY=false;if(RP.a==='m3')rAnon();else rRun(true)}:undefined})}
  function rWelcome(){var t=TM.resolve(TM.tests[RP.t],RSE),st=tmEntryState(t,TM.analyze(t,RSE));ATH=false;window.ADNClient.welcome(RBOX,{title:t.title,description:t.description,duration:t.duration||'à ton rythme',recipient:RP.q||'',expires:store.__expires,resume:!st.empty,saved:rSave(),onStart:function(){rRun(!st.empty)}})}



  function athEnd(box,msg,ok){if(ok)rDone();else rEnd('Questionnaire',msg)}
    function rAnon(){tmRunRefresh=null;window.ADNClient.release(RBOX);RBOX.replaceChildren();try{sessionStorage.setItem('adnwin_x'+RP.i,store.__deposit)}catch(e){}renderAnon(RBOX,RP)}

  async function rBoot(){
    tmRunRefresh=null;
    if(RSTORE)tmFlush();var generation=++RGEN;RREADY=false;RSE=null;window.ADNClient.release(RBOX);window.ADNClient.messageCard(RBOX,{message:'Vérification du lien…',status:true});
    try{var payload=location.hash.replace(/^#(?:\/r\/)?/,'');RP=JSON.parse(new TextDecoder().decode(envUnb64u(payload)));if(RP.l&&/^[A-Za-z0-9_-]{22,64}$/.test(RP.i||'')&&envUnb64u(RP.k).length===32){var lr=await rFetch('?lic=1');if(!lr.ok)throw new Error('invalid');var lo=await envDec(RP.k,await lr.json());if(!window.licInject||!window.licInject(lo))throw new Error('invalid')}if(!/^[A-Za-z0-9_-]{22,64}$/.test(RP.i||'')||envUnb64u(RP.k).length!==32||(RP.s&&!SPORTS[RP.s])||(!TM.tests[RP.t]&&RP.a!=='m3'&&RP.a!=='pdj'&&!(RP.a==='car'&&window.carnetSendable&&window.carnetSendable(RP.t))))throw new Error('invalid')}catch(e){rEnd('Lien incomplet','Ouvre le lien entier reçu de ton accompagnant.');return}
    if(!window.crypto||!crypto.subtle){rEnd('Chiffrement indisponible','Ouvre ce lien en HTTPS dans Chrome ou Safari.');return}
    RSTORE='adnwin_recipient_'+RP.i;store=rRead(RSTORE,{});store['f-sport']=RP.s||'';$('#f-sport').value=RP.s||'';
    if(RP.a==='car'){
      try{var cs=await rFetch('?status=1&x='+envRand(16));if(!cs.ok)throw new Error(cs.status===404?'closed':cs.status===410?'expired':cs.status===429?'rate':'network')}catch(e){if(generation===RGEN)rError(e.message?e:new Error('network'));return}
      if(generation!==RGEN)return;RREADY=true;ATH=false;window.ADNClient.release(RBOX);RBOX.replaceChildren();
      window.carnetsRemote(RP.t,{sport:RP.s||'',send:function(ents){return envEnc(RP.k,{v:1,a:'car',k:RP.t,ents:ents}).then(function(o){return rFetch('?x='+envRand(16),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)})}).then(function(r){if(r.status===404||r.status===410)throw new Error('closed');if(r.status===409)throw new Error('plein');if(r.status===429)throw new Error('rate');if(!r.ok)throw new Error('http')})}});
      return}
    /* 5.12.155 : point du jour d'un athlète de coach accompagné (lien durable) : réglage dans le lien, un dépôt chiffré par point */
    if(RP.a==='pdj'){
      if(!window.PDJ||!RP.p||!Array.isArray(RP.p.q)){rEnd('Lien incomplet','Demande un nouveau lien à ton coach.');return}
      try{var ps=await rFetch('?status=1');if(!ps.ok)throw new Error(ps.status===404?'closed':ps.status===410?'expired':ps.status===429?'rate':'network')}catch(e){if(generation===RGEN)rError(e.message?e:new Error('network'));return}
      if(generation!==RGEN)return;RREADY=true;ATH=false;window.ADNClient.release(RBOX);RBOX.replaceChildren();var ph=document.createElement('div');RBOX.appendChild(ph);
      window.PDJ.remote(ph,{id:RP.i,pj:{q:RP.p.q,f:RP.p.f||'3',s:RP.p.s||['douleur'],at:RP.p.at||0},min:RP.m===0,send:function(ent){return envEnc(RP.k,{v:1,a:'pdj',e:ent}).then(function(o){return rFetch('?x='+envRand(16),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)})}).then(function(r){if(r.status===404||r.status===410)throw new Error('closed');if(r.status===409)throw new Error('plein');if(r.status===429)throw new Error('rate');if(!r.ok)throw new Error('http')})}});
      return}
    var prior=rRead('adnwin_ath_done',{})[RP.i];if(prior){RSE={mode:RP.o,majeur:!!RP.m};rReceipt(prior);return}
    if(RP.a!=='m3'){
      RSE=tmSessions(RP.t)[0];
      // Reprise des liens 2.53 : importer uniquement la passation désignée, en lecture seule.
      if(!RSE){var old=rRead('adnwin_ath',{})[RP.i];if(old){try{if(!ADNIDB.ok)await new Promise(function(resolve){ADNIDB.boot(resolve)});if(generation!==RGEN)return;var raw=JSON.parse(ADNIDB.raw||localStorage.getItem('adnwin_db_v2')||'{}'),data=raw.players[old.pid].data;RSE=((data.__tests||{})[RP.t]||[]).find(function(s){return s.id===old.sid});if(RSE){store.__tests={};store.__tests[RP.t]=[RSE]}}catch(e){}}}
      if(!RSE){RSE=tmCreate(RP.t);RSE.majeur=!!RP.m;if(RP.o)RSE.mode=RP.o;if(RP.c&&TM.tests[RP.t].choice)RSE[TM.tests[RP.t].choice.key]=RP.c;rSave()}
    }
    try{var s=await rStatus();if(generation!==RGEN)return;if(s.state==='submitted'){rDone();return}if(s.state==='full'){rEnd('Lien complet','Ce lien d’équipe a atteint son nombre de réponses.');return}RREADY=true;store.__expires=s.exp;if(RP.a==='m3')rAnon();else rWelcome()}catch(e){if(generation===RGEN)rError(e)}
  }
  window.addEventListener('hashchange',function(){if(!RBUSY)rBoot()});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(function(){});
  rBoot();
