  /* =====================================================================
     ENVOIS PAR LIEN : boîte aux lettres chiffrée
     Le praticien crée un lien par test : #/r/<données>, où les données contiennent l'identifiant de la boîte, une clé
     AES-256 aléatoire et les réglages du test. Tout est après le « # » : le serveur ne reçoit jamais la clé.
     L'athlète remplit le test sur son appareil, ses réponses sont chiffrées (AES-GCM) puis déposées dans la boîte
     (functions/api/box). Le praticien relève, déchiffre sur son appareil, crée la passation, puis efface la boîte.
     Les envois sont rangés dans le dossier de l'athlète : store.__envois = [{id,k,rt,t,at,exp,st,m,o,c}].
     ===================================================================== */
  var ENV_API='/api/box/',ENV_DAYS=30;
  function envB64u(buf){var a=new Uint8Array(buf),s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function envUnb64u(t){t=String(t).replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';var s=atob(t),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
  function envRand(n){return envB64u(crypto.getRandomValues(new Uint8Array(n)))}
  function envSha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return [].map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
  function envKey(k){return crypto.subtle.importKey('raw',envUnb64u(k),'AES-GCM',false,['encrypt','decrypt'])}
  function envEnc(k,obj){
    var iv=crypto.getRandomValues(new Uint8Array(12));
    return envKey(k).then(function(key){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify(obj)))}).then(function(ct){return {iv:envB64u(iv),ct:envB64u(ct)}});
  }
  function envDec(k,o){
    return envKey(k).then(function(key){return crypto.subtle.decrypt({name:'AES-GCM',iv:envUnb64u(o.iv)},key,envUnb64u(o.ct))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))});
  }
  function envFetch(method,id,opt){
    opt=opt||{};var h={};if(opt.tok)h['X-Read']=opt.tok;if(opt.body)h['Content-Type']='application/json';
    return fetch(ENV_API+id+(opt.q||''),{method:method,headers:h,body:opt.body?JSON.stringify(opt.body):undefined,cache:'no-store'});
  }
  function envLink(e){
    var p={i:e.id,k:e.k,t:e.t,s:e.s||'',m:e.m?1:0};if(e.o)p.o=e.o;if(e.c)p.c=e.c;if(e.exp)p.e=e.exp;if(e.l)p.l=1;if(e.car)p.a='car';if(e.team){p.g=1;if(e.eq)p.q=e.eq}
    return location.origin+'/repondre/#/r/'+envB64u(new TextEncoder().encode(JSON.stringify(p)));
  }
    function envModal(){
    var ov=document.createElement('div');ov.className='modal';ov.style.zIndex='10050';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);var previous=document.activeElement,restoreKeys=typeof modalKeys==='function'?modalKeys(ov,close):null;
    function close(){window.ADNReact.release(ov);if(restoreKeys)restoreKeys();ov.remove();if(previous&&previous.isConnected&&previous.focus)previous.focus()}
    return {host:ov,close:close};
  }


  /* ---- Praticien : créer un envoi ---- */
    function envToast(m){var el=$('#toolMsg');if(el)el.textContent=m;else alert(m)}
    function envoiDialog(tid,box){
    var test=TM.tests[tid],s=sport();
    if(!cryptoOk()){envToast('Chiffrement indisponible ici : ouvre l’appli par son adresse https.');return}if(navigator.onLine===false){envToast('Pas de connexion : l’envoi par lien demande internet.');return}if(!s){envToast('Choisis d’abord le sport dans la fiche, pour adapter les formulations.');return}
    var subject=test.respondent==='parent'?'parent':s==='coach'?'coach':s==='cabinet'?'cabinet':'athlete',modal=envModal(),record=store;
    window.ADNReact.createQuestionnaireLink(modal.host,{title:TM.resolve(test,{majeur:null}).title,subject:subject,days:ENV_DAYS,group:v('f-equipe'),modes:test.modes||[],choice:test.choice||null,onClose:modal.close,onSubmit:async function(opt){
      if(opt.major===null)throw new Error(subject==='cabinet'?'Indique si le client est majeur.':'Indique si l’athlète est majeur.');if(!opt.consent)throw new Error(subject==='cabinet'?'Coche l’accord du client.':'Coche l’accord de l’athlète.');if(!opt.team&&subject!=='parent'&&subject!=='coach'){var nameMessage=tmNameMsg();if(nameMessage)throw new Error(nameMessage)}if(opt.team&&!(Number.isInteger(opt.count)&&opt.count>=2&&opt.count<=60))throw new Error('Nombre de réponses : entre 2 et 60.');
      var e={id:envRand(16),k:envRand(32),rt:envRand(24),t:tid,s:s,m:opt.major,o:opt.mode,c:opt.choice,at:tmIso(),exp:Date.now()+ENV_DAYS*864e5,st:'attente'};if(opt.team){e.team=true;e.eq=opt.group.trim();e.n=opt.count;e.got=[];e.cnt=0}
      var hash=await envSha(e.rt),response=await envFetch('POST',e.id,{body:opt.team?{h:hash,n:opt.count}:{h:hash}});if(!response.ok)throw new Error('Échec : '+(response.status===503?'service non configuré':response.status===429?'trop de liens créés en peu de temps, réessaie dans quelques minutes':'erreur '+response.status));
      var lic=window.licExport&&window.licExport(tid);if(lic){var sealed=await envEnc(e.k,lic),put=await envFetch('PUT',e.id,{tok:e.rt,body:sealed,q:'?lic=1'});if(!put.ok){await envFetch('DELETE',e.id,{tok:e.rt});throw new Error('Échec de l’envoi des énoncés (erreur '+put.status+')')}e.l=1}
      (record.__envois=record.__envois||[]).push(e);if(record===store)saveStore();else DB.touch();var show=modal.host.isConnected&&record===store;modal.close();if(show)envoiShow(e,box);
    }});
  }

    function envoiShow(e,box){var modal=envModal();window.ADNReact.shareQuestionnaireLink(modal.host,{url:envLink(e),message:e.car?'Bonjour,\n\nVoici ton carnet à remplir entre nos séances, sur ton téléphone ou ton ordinateur. Tes notes restent sur ton appareil ; quand tu veux, tu les envoies : elles sont chiffrées avant l\'envoi et seul Darius peut les lire. Le lien reste ouvert 30 jours.\n\nDarius, Mental Win':TM.tests[e.t]&&TM.tests[e.t].vous?'Bonjour,\n\nVoici le questionnaire à remplir sur votre téléphone ou votre ordinateur. Les réponses sont chiffrées avant d\'être envoyées : seul Darius peut les lire. Le lien ne sert qu\'une fois et expire au bout de 30 jours. Pour un mineur, l\'accord d\'un parent est nécessaire avant de commencer.\n\nDarius, Mental Win':'Bonjour,\n\nVoici le questionnaire à remplir sur ton téléphone ou ton ordinateur. Tes réponses sont chiffrées avant d\'être envoyées : seul Darius peut les lire. Le lien ne sert qu\'une fois et expire au bout de 30 jours. Si tu es mineur, l\'accord d\'un de tes parents est nécessaire avant de commencer.\n\nDarius, Mental Win',team:!!e.team,carnet:!!e.car,count:e.n||0,days:ENV_DAYS,phone:String(store['f-tel']||'').replace(/[^\d+]/g,''),mail:String(store['f-mail']||'').trim(),onClose:function(){modal.close();if(box&&box.isConnected)tmViewList(box)}})}

  function envoiGet(id){return (store.__envois||[]).filter(function(e){return e.id===id})[0]}
    function envoiModel(){return (store.__envois||[]).slice().sort(function(x,y){return x.at<y.at?1:-1}).map(function(e){var t=TM.tests[e.t],active=e.st==='attente'&&e.exp>=Date.now(),lab=e.car?(active?'Carnet · '+(e.cnt||0)+' envoi'+((e.cnt||0)>1?'s':'')+' reçu'+((e.cnt||0)>1?'s':'')+' · lien ouvert':'Carnet · clos ('+(e.cnt||0)+' envoi'+((e.cnt||0)>1?'s':'')+' reçu'+((e.cnt||0)>1?'s':'')+')'):e.team?(active?'Équipe '+(e.eq||'')+' · '+(e.cnt||0)+' / '+e.n+' reçue'+((e.cnt||0)>1?'s':'')+(e.dup?' · '+e.dup+' nom déjà connu (vérifier les doublons)':''):'Équipe '+(e.eq||'')+' · clos ('+(e.cnt||0)+' reçue'+((e.cnt||0)>1?'s':'')+')'):(e.st==='attente'?(e.exp<Date.now()?'Expiré':'En attente'):(e.st==='reçu'?'Reçu'+(e.nomRep?' de '+e.nomRep:'')+(e.mis?' · nom différent du dossier : vérifier':''):'Expiré'));return {id:e.id,title:e.car?'Carnet : '+(window.carnetTitle?window.carnetTitle(e.t):e.t):t?TM.resolve(t,{majeur:e.m}).title:e.t,date:tmDate(e.at),label:lab,active:active,team:!!e.team,waiting:e.st==='attente',carnet:!!e.car,carnetKey:e.car?e.t:undefined}})}

  /* Filtre d'un dépôt reçu : types bornés, clés sûres, textes forcés en chaîne. */
  function envClean(x,depth){
    depth=depth||0;
    if(x===null||typeof x==='boolean')return x;
    if(typeof x==='number')return isFinite(x)?x:null;
    if(typeof x==='string')return x.slice(0,20000);
    if(depth>5)return null;
    if(Array.isArray(x))return x.slice(0,500).map(function(y){return envClean(y,depth+1)});
    if(typeof x==='object'){var o={};Object.keys(x).slice(0,600).forEach(function(k){if(/^[A-Za-z0-9_.:-]{1,60}$/.test(k)&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype')o[k]=envClean(x[k],depth+1)});return o}
    return null;
  }
  function envSession(src){
    var c=envClean(src)||{};
    if(c.answers&&typeof c.answers==='object'&&!Array.isArray(c.answers)){Object.keys(c.answers).forEach(function(k){var a=c.answers[k];if(!a||typeof a!=='object'){delete c.answers[k];return}if(a.text!=null&&typeof a.text!=='string')a.text=String(a.text);if(a.v!=null&&typeof a.v!=='number'&&typeof a.v!=='string')a.v=null})}else c.answers={};
    return c;
  }
  window.envSession=envSession;
  /* ---------- Mesure anonyme à 3 mois (animation entreprise) ----------
     Lien d'équipe SANS nom : p.a='m3'. Le répondant remplit WHO-5 (5 items 0 à 5), 4 curseurs 0 à 10 et les gestes tenus ;
     tout est chiffré avant dépôt (clé dans le lien). Aucun dossier créé : le praticien relève depuis l'animation entreprise (entreprise.js).
     Questionnaire de formulation propre à l'appli (WHO-5 : libellés usuels), à relire par Darius. */
  var M3={
    w:['Je me suis senti(e) bien et de bonne humeur','Je me suis senti(e) calme et tranquille','Je me suis senti(e) plein(e) d\'énergie et vigoureux(se)','Je me suis réveillé(e) en me sentant frais(che) et dispos(e)','Ma vie quotidienne a été remplie de choses qui m\'intéressent'],
    wo:['Jamais','De temps en temps','Moins de la moitié du temps','Plus de la moitié du temps','La plupart du temps','Tout le temps'],
    c:['Énergie','Tension','Sommeil','Envie d\'aller au travail'],
    g:['Respiration','Thermomètre du dimanche','Micro-pauses','Conversation de 10 minutes','Écran coupé le soir','Autre geste du parcours','Aucun pour l\'instant']
  };
  window.ENVX={rand:envRand,sha:envSha,fetch:envFetch,enc:envEnc,dec:envDec,b64u:envB64u,days:ENV_DAYS,m3:M3};
    function renderAnon(box,p){
    var done={};try{done=JSON.parse(localStorage.getItem('adnwin_ath_done')||'{}')||{}}catch(e){}
    if(done[p.i]){athEnd(box,'Vous avez déjà envoyé vos réponses avec ce lien. Merci !',true);return}
    var busy=false,status='',invalid='',draft=store.__anon||{},ui=window.ADNClient||window.ADNReact;
    function render(){if(box.isConnected)ui.anonymousQuestionnaire(box,{phase:p.f,questions:M3.w,options:M3.wo,points:M3.c,gestures:M3.g,draft:draft,busy:busy,status:status,invalid:invalid,onChange:change,onSend:send})}
    function focusInvalid(sel){requestAnimationFrame(function(){var el=box.querySelector(sel);if(el){el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}})}
    function change(key,value){invalid='';if(/^m3w\d+\|/.test(key)){var group=key.split('|')[0];Object.keys(draft).forEach(function(k){if(k.indexOf(group+'|')===0)draft[k]=false})}draft[key]=value;store.__anon=draft;saveStore();render()}
    function send(){
      if(busy)return;var w=[],c=[],g=[];
      for(var i=0;i<M3.w.length;i++){var k=M3.wo.findIndex(function(_,k){return !!draft['m3w'+i+'|'+k]});if(k<0){invalid='m3w'+i;status='Question '+(i+1)+' : choisis une réponse pour les deux dernières semaines.';render();focusInvalid('input[name="'+invalid+'"]');return}w.push(k)}
      for(var i=0;i<M3.c.length;i++){var v=draft['m3c'+i];if(v===undefined||v===''||!Number.isInteger(+v)||+v<0||+v>10){invalid='m3c'+i;status=M3.c[i]+' : choisis une note de 0 à 10.';render();focusInvalid('#'+invalid);return}c.push(+v)}
      if(p.f!=='debut')M3.g.forEach(function(_,i){if(draft['g'+i])g.push(i)});
      busy=true;status='Chiffrement et envoi…';render();
      var xk='adnwin_x'+p.i,x=null;try{x=sessionStorage.getItem(xk)}catch(e){}if(!x){x=envRand(16);try{sessionStorage.setItem(xk,x)}catch(e){}}
      envEnc(p.k,{v:1,a:'m3',w:w,c:c,g:g}).then(function(o){return envFetch('PUT',p.i,{body:o,q:'?x='+x})}).then(function(r){
        if(r.status===409)throw new Error('deja');if(r.status===404)throw new Error('absent');if(r.status===429)throw new Error('trop');if(!r.ok)throw new Error('http');
        try{var dn=JSON.parse(localStorage.getItem('adnwin_ath_done')||'{}')||{};dn[p.i]=Date.now();localStorage.setItem('adnwin_ath_done',JSON.stringify(dn))}catch(e){}
        athEnd(box,'Vos réponses ont été envoyées, chiffrées et sans nom. Vous pouvez fermer cette page. Si vous traversez une période difficile, parlez-en à votre médecin ; en cas de détresse, le 3114 répond jour et nuit.',true);
      }).catch(function(e){busy=false;status=e.message==='deja'?'Ce lien a déjà servi, ou il a atteint son nombre maximum de réponses.':e.message==='trop'?'Trop d’envois en peu de temps depuis ce réseau : réessayez dans quelques minutes.':e.message==='absent'?'Ce lien n’est plus valide : demandez-en un nouveau.':'Envoi impossible pour le moment : vérifiez la connexion et réessayez.';render()});
    }
    render();
  }

  var envBusy=false;
  function envPlain(t){return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
  /* Relève d'équipe : une réponse = une passation dans le dossier de l'athlète du même nom (créé sinon). */
  function envDist(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
  function envToks(k){return k.split(' ').filter(Boolean).sort().join(' ')}
  /* Dossier le plus proche d'un nom (déjà passé par envPlain) : mêmes mots dans un autre ordre, ou 1 à 2 lettres d'écart (selon la longueur) ; sinon null. */
  function envNear(key,L){
    var best=null,bd=99,tk=envToks(key),lim=key.length>=10?2:1;
    if(key.length<4)return null;
    L.forEach(function(x){var k=envPlain(x.name);if(!k)return;var d=envToks(k)===tk?0:Math.min(envDist(key,k),envDist(tk,envToks(k)));if(d<=lim&&d<bd){bd=d;best=x}});
    return best;
  }
  function envoiTeamAdd(e,d){
    var back=DB.current(),src=envSession(d&&d.se),nm=String(src.athNom||'').trim()||'Athlète sans nom',key=envPlain(nm);
    var cands=DB.list().filter(function(x){return !x.empty&&x.role!=='parent'&&x.sport!=='coach'&&x.sport!=='cabinet'});
    var ex=cands.filter(function(x){return envPlain(x.name)===key})[0];
    /* 5.12.04 : nom proche d'un dossier existant (faute de frappe, nom et prénom inversés) : on propose ce dossier avant d'en créer un autre. */
    var viaNear=false;
    if(!ex){
      var near=envNear(key,cands);
      if(near&&confirm('Une réponse du lien d\'équipe est signée « '+nm+' ». Ce nom ressemble à « '+near.name+' », déjà dans tes dossiers. Est-ce la même personne ?\n\nOK = ranger la réponse dans « '+near.name+' ». Annuler = créer un nouveau dossier « '+nm+' ».'))ex=near,nm=near.name,viaNear=true;
    }
    if(ex&&!viaNear&&!confirm('Une réponse du lien d\'équipe est signée « '+nm+' », nom déjà présent dans tes dossiers. La ranger dans ce dossier ? (Annuler = créer un dossier « '+nm+' (lien) »)'))ex=null,nm=nm+' (lien)';
    if(ex)DB.select(ex.id);else DB.create({'f-nom':nm.slice(0,120),'f-sport':e.s||'','f-equipe':e.eq||''});
    loadPlayer();
    var had=!!ex&&tmSessions(e.t).some(function(x){return Object.keys(x.answers||{}).length});
    try{
      var se=tmCreate(e.t);
      Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','athNom'].indexOf(k)<0)se[k]=src[k]});
      se.fromLink=true;se.majeur=e.m;tmCommit(se);
      if(window.adnAutoSuivi&&window.adnAutoSuivi.test(e.t,se.id))saveStore();
      if(e.eq&&!store['f-equipe']){store['f-equipe']=e.eq;saveStore()}
    }finally{DB.select(back);loadPlayer()}
    return had;
  }
  /* Relève les boîtes en attente de l'athlète courant ; renvoie le nombre de passations créées. */
  function envoiPoll(stats){
    var pend=(store.__envois||[]).filter(function(e){return e.st==='attente'});
    if(stats)stats.attempted+=pend.filter(function(e){return e.exp>=Date.now()}).length;
    if(stats&&navigator.onLine===false)stats.offline=true;
    if(stats&&!cryptoOk())stats.failed+=pend.length;
    if(stats&&envBusy)stats.busy=true;
    if(envBusy||!pend.length||navigator.onLine===false||!cryptoOk())return Promise.resolve(0);
    envBusy=true;var n=0,chain=Promise.resolve(),st0=store,id0=DB.current();
    function checkedGet(e){return envFetch('GET',e.id,{tok:e.rt}).then(function(r){if(stats){if(r.ok||r.status===404)stats.checked++;else stats.failed++}return r})}
    pend.forEach(function(e){chain=chain.then(function(){
      if(e.exp<Date.now()){e.st='expiré';return}
      if(e.car){
        return checkedGet(e).then(function(r){
          if(r.status===404){e.st='expiré';return}
          if(!r.ok)return;
          return r.json().then(function(o){
            var c2=Promise.resolve();e.got=e.got||[];
            ((o&&o.items)||[]).forEach(function(it){c2=c2.then(function(){
              if(e.got.indexOf(it.x)>-1)return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              return envDec(e.k,it).then(function(d){
                if(store!==st0||DB.current()!==id0)return;
                if(window.carnetMerge&&d&&d.a==='car'&&window.carnetMerge(d.ents,e.t)&&window.adnAutoSuivi)window.adnAutoSuivi.carnet(e.t,d.ents);
                e.got.push(it.x);e.cnt=(e.cnt||0)+1;e.vu=false;n++;
                return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              }).catch(function(){if(stats)stats.failed++});
            })});
            return c2;
          });
        }).catch(function(){if(stats)stats.failed++});
      }
      if(e.team){
        return checkedGet(e).then(function(r){
          if(r.status===404){e.st='expiré';return}
          if(!r.ok)return;
          return r.json().then(function(o){
            var c2=Promise.resolve();e.got=e.got||[];
            ((o&&o.items)||[]).forEach(function(it){c2=c2.then(function(){
              if(e.got.indexOf(it.x)>-1)return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              return envDec(e.k,it).then(function(d){
                if(store!==st0||DB.current()!==id0)return;
                if(envoiTeamAdd(e,d))e.dup=(e.dup||0)+1;e.got.push(it.x);e.cnt=(e.cnt||0)+1;e.vu=false;n++;
                return envFetch('DELETE',e.id,{tok:e.rt,q:'?x='+it.x}).catch(function(){});
              }).catch(function(){if(stats)stats.failed++});
            })});
            return c2;
          });
        }).catch(function(){if(stats)stats.failed++});
      }
      return checkedGet(e).then(function(r){
        if(r.status===404){e.st='expiré';return}
        if(!r.ok)return;
        return r.json().then(function(o){
          if(!o||!o.ct)return;
          return envDec(e.k,o).then(function(d){
            if(store!==st0||DB.current()!==id0)return;
            var se=tmCreate(e.t),src=envSession(d.se);
            Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId','athNom'].indexOf(k)<0)se[k]=src[k]});
            se.fromLink=true;se.majeur=e.m;tmCommit(se);
            if(window.adnAutoSuivi)window.adnAutoSuivi.test(e.t,se.id);
            if(src.athNom){e.nomRep=String(src.athNom);if(envPlain(src.athNom)!==envPlain(v('f-nom')))e.mis=true}
            e.st='reçu';e.k='';n++;
            return envFetch('DELETE',e.id,{tok:e.rt}).then(function(){e.rt=''},function(){});
          });
        });
      }).catch(function(){if(stats)stats.failed++});
    })});
    return chain.then(function(){envBusy=false;saveStore();if(n&&window.adnAutoSuivi)setTimeout(function(){window.adnAutoSuivi.run().catch(function(){})},50);return n},function(){envBusy=false;return 0});
  }
  /* Carnet envoyé par lien (5.01) : boîte à dépôts multiples (n = 60), le client dépose ses notes chiffrées autant de fois qu'il veut. */
  window.envoiPollNow=function(){return envoiPoll()};
  /* 5.12.05 : vue d'ensemble des envois de tous les dossiers (qui, quel test), et relève de tous les dossiers d'un coup. */
  window.envoiOverview=function(){
    var pl=DB.peek().players||{},out=[];
    Object.keys(pl).forEach(function(id){
      var P=pl[id];if(!P||P.deleted)return;var d=P.data||{};
      (d.__envois||[]).forEach(function(e){
        /* 5.12.70 : une boîte d'équipe ou un carnet qui a reçu des dépôts non lus compte « à lire » même si le lien est encore ouvert (avant : « en attente » jusqu'à l'expiration). */
        var st=(e.team||e.car)&&(e.cnt||0)>0&&!e.vu?'rec':e.st==='attente'&&e.exp>=Date.now()?'att':e.st==='reçu'&&!e.vu?'rec':'';
        if(!st)return;
        var lab=(TM.tests[e.t]&&TM.tests[e.t].title)||e.t;if(typeof lab!=='string')lab=e.t;
        if(e.car)lab=(window.carnetTitle&&window.carnetTitle(e.t))||'Carnet';
        var nx=st==='rec'&&window.protoNext?window.protoNext(d):null;
        out.push({nx:nx,pid:id,eid:e.id,name:e.team?(e.n?'Lien d’équipe':'Lien d’équipe'):(d['f-nom']||'Athlète sans nom'),team:!!e.team,label:lab,st:st,cnt:e.cnt||0,at:e.at||''});
      });
    });
    return out;
  };
  /* Clients en protocole sans rien en attente ni à lire : prochain envoi à préparer. */
  window.envoiTodo=function(){
    var pl=DB.peek().players||{},out=[];
    Object.keys(pl).forEach(function(id){
      var P=pl[id];if(!P||P.deleted)return;var d=P.data||{};
      if((d.__envois||[]).some(function(e){return (e.st==='attente'&&e.exp>=Date.now())||((e.st==='reçu'||((e.team||e.car)&&(e.cnt||0)>0))&&!e.vu)}))return;
      var n=window.protoNext?window.protoNext(d):null;if(!n)return;
      out.push({pid:id,name:d['f-nom']||'Athlète sans nom',nx:n});
    });
    return out;
  };
  window.envoiSeen=function(pid){
    var P=DB.peek().players[pid];if(!P||!P.data)return;var ch=false;
    (P.data.__envois||[]).forEach(function(e){if(!e.vu&&(e.st==='reçu'||((e.team||e.car)&&(e.cnt||0)>0))){e.vu=true;ch=true}});
    if(ch)DB.touch();
  };
  /* 5.12.20 : une réponse est « lue » dès que le résultat du test est ouvert (dossier courant), ou par « Tout marquer comme lu ». */
  window.envoiSeenTest=function(tid){
    var ch=false;(store.__envois||[]).forEach(function(e){if(!e.vu&&!e.car&&e.t===tid&&(e.st==='reçu'||(e.team&&(e.cnt||0)>0))){e.vu=true;ch=true}});
    if(ch)saveStore();
  };
  window.envoiSeenAll=function(){
    var pl=DB.peek().players||{},ch=false;
    Object.keys(pl).forEach(function(id){var P=pl[id];if(!P||P.deleted||!P.data)return;(P.data.__envois||[]).forEach(function(e){if(!e.vu&&(e.st==='reçu'||((e.team||e.car)&&(e.cnt||0)>0))){e.vu=true;ch=true}})});
    if(ch)DB.touch();
  };
  /* 5.12.06 : boîte de réception unique (accueil) : réponses à lire, puis envois en attente, tous dossiers confondus. */
  window.inboxOpen=function(sec){
    var m=envModal(),h=m.host;
    function sugg(n){return n?(n.next?'<span style="display:block;font-size:.85rem;opacity:.85">Séance '+n.phase+' sur '+n.total+' : '+tmEsc(n.titre)+'. Suggestion : envoyer « '+tmEsc(n.next.label)+' »</span>':'<span style="display:block;font-size:.85rem;opacity:.85">Séance '+n.phase+' sur '+n.total+' : '+tmEsc(n.titre)+'. Tout est envoyé : prochaine séance.</span>'):''}
    var BST='display:block;width:100%;text-align:left;font:inherit;padding:10px 12px;margin:0 0 6px;border:1px solid var(--line,#d5dde6);border-radius:10px;background:var(--surface,#fff);color:inherit;cursor:pointer;min-height:44px';
    function row(x){return '<button type="button" data-ibgo="'+tmEsc(x.pid)+'" style="'+BST+'"><b>'+tmEsc(x.name)+'</b> : '+tmEsc(x.label)+(x.cnt>1?' ('+x.cnt+')':'')+sugg(x.nx)+'</button>'+(x.nx&&x.nx.next?'<button type="button" class="act" data-ibsend="'+tmEsc(x.pid)+'" data-k="'+tmEsc(x.nx.next.kind)+'" data-id="'+tmEsc(x.nx.next.id)+'" style="margin:-2px 0 8px">Envoyer « '+tmEsc(x.nx.next.label)+' »</button>':'')}
    function trow(x){return '<button type="button" data-ibgo="'+tmEsc(x.pid)+'" style="'+BST+'"><b>'+tmEsc(x.name)+'</b> : '+tmEsc(x.nx.proto)+sugg(x.nx)+'</button>'+(x.nx.next?'<button type="button" class="act" data-ibsend="'+tmEsc(x.pid)+'" data-k="'+tmEsc(x.nx.next.kind)+'" data-id="'+tmEsc(x.nx.next.id)+'" style="margin:-2px 0 8px">Envoyer « '+tmEsc(x.nx.next.label)+' »</button>':'')}
    function draw(msg){
      var td=window.envoiTodo?window.envoiTodo():[],ov=window.envoiOverview(),rec=ov.filter(function(x){return x.st==='rec'}),att=ov.filter(function(x){return x.st==='att'});
      var athR=[],coR=[];try{athR=window.supRecvList?window.supRecvList('ath'):[];coR=window.supRecvList?window.supRecvList('coach'):[]}catch(e){}
      h.innerHTML='<div role="document" style="background:var(--surface,#fff);color:var(--text,#12202e);max-width:520px;width:100%;max-height:86vh;overflow:auto;padding:18px;border-radius:14px"><h2 style="margin:0 0 10px;font-size:1.1rem">Boîte de réception</h2>'
      +(msg?'<p role="status" style="margin:0 0 10px"><b>'+tmEsc(msg)+'</b></p>':'')
      +[['Athlètes suivis',athR],['Coachs accompagnés',coR]].map(function(sec){var l=sec[1];return l.length?'<h3 style="margin:10px 0 6px;font-size:.95rem">'+sec[0]+' ('+l.length+')</h3>'+l.map(function(g){return '<button type="button" data-ibgo="'+tmEsc(g.pid)+'" style="'+BST+'"><b>'+tmEsc(g.nom)+'</b> : '+tmEsc(g.labels.join(', '))+'</button>'}).join(''):''}).join('')
      +'<h3 id="ib-h-rec" style="margin:10px 0 6px;font-size:.95rem">Réponses à lire ('+rec.length+')</h3>'+(rec.length?rec.map(row).join(''):'<p style="margin:0 0 8px">Aucune.</p>')+(rec.length>0?'<button type="button" class="sec" id="ib-seen" style="margin:0 0 8px">Tout marquer comme lu</button>':'')
      +(td.length?'<h3 id="ib-h-todo" style="margin:10px 0 6px;font-size:.95rem">À envoyer ('+td.length+')</h3>'+td.map(trow).join(''):'')
      +'<h3 id="ib-h-att" style="margin:10px 0 6px;font-size:.95rem">En attente ('+att.length+')</h3>'+(att.length?att.map(row).join(''):'<p style="margin:0 0 8px">Aucun envoi en attente.</p>')
      +'<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="act" id="ib-poll"'+(att.length?'':' disabled')+'>Relever maintenant</button><button type="button" class="sec" id="ib-close">Fermer</button></div>'
      +(DB.meta('lastInboxCheck')?'<p class="tm-mut">Dernière relève complète : '+new Date(DB.meta('lastInboxCheck')).toLocaleString('fr-FR')+'.</p>':'')+'</div>';
      h.querySelector('#ib-close').onclick=m.close;
      var sn=h.querySelector('#ib-seen');if(sn)sn.onclick=function(){window.envoiSeenAll();draw('Tout est marqué comme lu.');if(window.inboxRefresh)window.inboxRefresh()};
      var sl=h.querySelector('#ib-sup');if(sl)sl.onclick=m.close;
      h.querySelector('#ib-poll').onclick=function(){this.textContent='Vérification…';this.disabled=true;window.envoiPollAll().then(function(result){
        var n=result.received,msg=result.busy?'Une relève est déjà en cours. Réessaie dans un instant.':result.failed||result.offline?(result.checked?'Vérification partielle : ':'Vérification impossible : ')+(n?n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+'. ':'')+'Vérifie ta connexion, puis réessaie.':n?n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':''):'Rien de nouveau pour l\'instant.';
        draw(msg);if(window.inboxRefresh)window.inboxRefresh()
      })};
      Array.prototype.forEach.call(h.querySelectorAll('[data-ibsend]'),function(b){b.onclick=function(){var pid=b.dataset.ibsend,k=b.dataset.k,id=b.dataset.id;m.close();if(window.adnOpenPerson)window.adnOpenPerson(pid,'tests');setTimeout(function(){if(k==='car'){if(window.envoiCarnet)window.envoiCarnet(id)}else if(window.envoiTest)window.envoiTest(id)},250);if(window.inboxRefresh)window.inboxRefresh()}});
      Array.prototype.forEach.call(h.querySelectorAll('[data-ibgo]'),function(b){b.onclick=function(){var pid=b.dataset.ibgo;m.close();if(window.envoiSeen)window.envoiSeen(pid);if(window.adnOpenPerson)window.adnOpenPerson(pid,'tests/suivi');if(window.inboxRefresh)window.inboxRefresh()}});
    }
    draw();
    /* 5.12.162 : un chiffre de l'accueil ouvre sa partie de la boîte */
    var hd=sec&&h.querySelector('#ib-h-'+sec);if(hd&&hd.scrollIntoView)hd.scrollIntoView({block:'start'});
  };
  window.envoiPollAll=function(){
    var back=DB.current(),pl=DB.peek().players||{},ids=Object.keys(pl).filter(function(id){var P=pl[id];return P&&!P.deleted&&((P.data||{}).__envois||[]).some(function(e){return e.st==='attente'})}),tot=0,stats={attempted:0,checked:0,failed:0,offline:false},chain=Promise.resolve();
    ids.forEach(function(id){chain=chain.then(function(){DB.select(id);loadPlayer();return envoiPoll(stats).then(function(n){tot+=n})})});
    return chain.then(function(){DB.select(back);loadPlayer();stats.received=tot;if(stats.attempted&&stats.checked===stats.attempted&&!stats.failed&&!stats.offline&&!stats.busy)DB.meta('lastInboxCheck',Date.now());return stats},function(){DB.select(back);loadPlayer();stats.failed++;stats.received=tot;return stats});
  };
  window.envoiTest=function(tid){if(TM.tests[tid])envoiDialog(tid,null)};
  window.envoiCarnet=function(key){
    var s=sport(),cab=s==='cabinet',m=envModal(),h=m.host;
    if(!s){alert('Choisis d’abord le sport dans la fiche, pour adapter les formulations.');m.close();return}
    h.innerHTML='<div role="document" style="background:var(--surface,#fff);color:var(--text,#12202e);max-width:460px;width:100%;padding:18px;border-radius:14px"><h2 style="margin:0 0 8px;font-size:1.1rem">Envoyer le carnet « '+tmEsc(window.carnetTitle?window.carnetTitle(key):key)+' » par lien</h2><p style="margin:0 0 10px">La personne remplit le carnet sur son appareil et t’envoie ses notes chiffrées quand elle veut. Le lien reste ouvert 30 jours.</p><label style="display:block;margin-bottom:8px">'+(cab?'Le client':'L’athlète')+' est majeur ? <select id="car-maj" style="min-height:44px"><option value="">Choisir</option><option value="oui">Oui</option><option value="non">Non</option></select></label><label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:10px"><input type="checkbox" id="car-ok" style="margin-top:4px"><span>'+(cab?'J’ai l’accord du client (ou du représentant légal pour un mineur).':'J’ai l’accord de l’athlète (ou du représentant légal pour un mineur).')+'</span></label><p id="car-msg" role="status" style="color:#b3261e;margin:0 0 8px"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" id="car-no" style="min-height:44px;padding:0 14px">Annuler</button><button type="button" id="car-go" style="min-height:44px;padding:0 14px">Créer le lien</button></div></div>';
    var msg=h.querySelector('#car-msg');h.querySelector('#car-no').onclick=m.close;
    h.querySelector('#car-go').onclick=async function(){
      try{
        if(!cryptoOk())throw new Error('Chiffrement indisponible ici : ouvre l’appli par son adresse https.');if(navigator.onLine===false)throw new Error('Pas de connexion : l’envoi par lien demande internet.');
        var mj=h.querySelector('#car-maj').value;if(!mj)throw new Error('Indique si la personne est majeure.');if(!h.querySelector('#car-ok').checked)throw new Error('Coche l’accord de la personne.');
        var e={id:envRand(16),k:envRand(32),rt:envRand(24),t:key,a:'car',car:1,s:s,m:mj==='oui',at:tmIso(),exp:Date.now()+ENV_DAYS*864e5,st:'attente',n:60,cnt:0,got:[]},record=store;
        var hash=await envSha(e.rt),r=await envFetch('POST',e.id,{body:{h:hash,n:60}});if(!r.ok)throw new Error('Échec : '+(r.status===503?'service non configuré':r.status===429?'trop de liens créés en peu de temps, réessaie dans quelques minutes':'erreur '+r.status));
        (record.__envois=record.__envois||[]).push(e);if(record===store)saveStore();else DB.touch();var show=h.isConnected&&record===store;m.close();if(show)envoiShow(e,null);
      }catch(er){msg.textContent=er.message||'Échec.'}
    };
  };
  function envoiClick(b,box){
    if(b.dataset.carnetview){if(window.carnetsOpen)window.carnetsOpen({only:[b.dataset.carnetview]});return true}
    var id=b.dataset.envcopy||b.dataset.envdel||b.dataset.envrm,e=id&&envoiGet(id);
    if(b.dataset.send){envoiDialog(b.dataset.send,box);return true}
    if(b.dataset.envcheck){
      $('#toolMsg').textContent='Vérification…';
      envoiPoll().then(function(n){$('#toolMsg').textContent=n?n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+'.':'Rien de nouveau pour l\'instant.';tmViewList(box)});return true;
    }
    if(b.dataset.envcopy&&e){envoiShow(e,null);return true}
    if(b.dataset.envdel&&e){
      if(!confirm(e.team?'Clôturer ce lien d\'équipe ? Les réponses pas encore relevées seront perdues et le lien ne fonctionnera plus.':'Annuler cet envoi ? Le lien ne fonctionnera plus.'))return true;
      envFetch('DELETE',e.id,{tok:e.rt}).catch(function(){});
      store.__envois=store.__envois.filter(function(x){return x.id!==e.id});saveStore();tmViewList(box);return true;
    }
    if(b.dataset.envrm&&e){store.__envois=store.__envois.filter(function(x){return x.id!==e.id});saveStore();tmViewList(box);return true}
    return false;
  }

  /* Compatibilité des anciennes routes : la saisie vit uniquement sur /repondre/. */
  var ATH=null;
  function renderAthlete(box,payload){location.replace('/repondre/#/r/'+payload)}
  function athPatch(){}
  function athSend(){location.replace('/repondre/'+location.hash)}
    function athEnd(box,msg,ok){var ui=window.ADNClient||window.ADNReact;ui.release(box);box.replaceChildren();ui.messageCard(box,{title:ok?'Merci !':'Questionnaire',message:msg})}
