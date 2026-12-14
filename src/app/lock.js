  /* ---------- Code de verrouillage (facultatif) ----------
     Verrou d'interface : il masque l'appli à l'ouverture et après un temps en arrière-plan.
     Le vrai rempart reste le verrouillage de l'appareil. Le code n'est jamais stocké en clair (PBKDF2). */
  var LOCK_KEY='adnwin_lock';
  function lkGet(){try{return JSON.parse(localStorage.getItem(LOCK_KEY)||'null')}catch(e){return null}}
  function lkSet(o){try{if(o)localStorage.setItem(LOCK_KEY,JSON.stringify(o));else localStorage.removeItem(LOCK_KEY)}catch(e){}}
  function lkHash(code,salt,iter){
    return crypto.subtle.importKey('raw',new TextEncoder().encode(String(code)),'PBKDF2',false,['deriveBits']).then(function(k){
      return crypto.subtle.deriveBits({name:'PBKDF2',salt:salt,iterations:iter,hash:'SHA-256'},k,256)}).then(b64);
  }
  var lkOv=null,lkHidden=0,lkFail=0;
  (function(){var st=document.createElement('style');st.textContent='body.locked #seance,body.locked #ent,body.locked [id^=emdr]{visibility:hidden!important}';document.head.appendChild(st)})();
  function lkShow(){
    var L=lkGet();if(!L||lkOv||!cryptoOk())return;
    lkOv=document.createElement('div');lkOv.className='modal';lkOv.id='lock-ov';lkOv.style.zIndex=20000;document.body.classList.add('locked');lkOv.style.background='var(--bg,#0f1a24)';
    lkOv.setAttribute('role','dialog');lkOv.setAttribute('aria-modal','true');
    document.body.appendChild(lkOv);window.ADNReact.lockPrompt(lkOv,{});setTimeout(function(){var i=$('#lk-in');if(i)i.focus()},50);
    lkOv.querySelector('form').onsubmit=function(e){
      e.preventDefault();var inp=$('#lk-in');
      lkHash(inp.value,unb64(L.salt),L.iter).then(function(h){
        if(h===L.hash){window.ADNReact.release(lkOv);document.body.removeChild(lkOv);lkOv=null;lkFail=0;document.body.classList.remove('locked')}
        else{lkFail++;var w=lkFail>=3?Math.min(60,Math.pow(2,lkFail-2)):0;$('#lk-msg').textContent='Code incorrect.'+(w?' Attends '+w+' s avant de réessayer.':'');inp.value='';if(w){inp.disabled=true;setTimeout(function(){if(inp){inp.disabled=false;inp.focus()}},w*1000)}else inp.focus()}
      });
    };
  }
  lkShow();
  window.adnLockNow=lkShow;
  /* 5.12.35 : Terminer = dernier enregistrement, sauvegarde chiffrée si elle est activée, puis verrouillage ou fermeture. */
  window.adnFinish=function(){
    if($('#fin-ov'))return;
    var ov=document.createElement('div');ov.className='modal';ov.id='fin-ov';ov.style.zIndex=19000;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    document.body.appendChild(ov);window.ADNReact.finishDialog(ov,{});
    function done(){try{window.ADNReact.release(ov)}catch(e){}if(ov.parentNode)ov.parentNode.removeChild(ov)}
    var steps=$('#fin-steps'),msg=$('#fin-msg'),note=$('#fin-note'),bLock=$('#fin-lock'),bClose=$('#fin-close'),bBack=$('#fin-back');
    bBack.onclick=done;bBack.focus();
    function step(t){var li=document.createElement('li');li.textContent=t;steps.appendChild(li);return function(r){li.textContent=r}}
    var s1=step('Enregistrement des données sur cet appareil…');
    var flush=Promise.resolve();
    try{window.dispatchEvent(new Event('pagehide'))}catch(e){}
    try{if(window.DB&&DB.flush)flush=Promise.resolve(DB.flush())}catch(e){}
    flush.then(function(){s1('Données enregistrées sur cet appareil.')},function(){s1('Enregistrement à vérifier : exporte une sauvegarde depuis Réglages avant de fermer.')}).then(function(){
      var bs=window.adnBackupState?window.adnBackupState():{on:false};
      if(!bs.on){step('Sauvegarde automatique non activée (Réglages, Sauvegarde).');return}
      var s2=step('Sauvegarde chiffrée en cours…');
      var timeout=new Promise(function(res){setTimeout(function(){res('late')},25000)});
      return Promise.race([window.adnBackupNow().then(function(x){return x?'ok':'same'},function(){return 'err'}),timeout]).then(function(x){
        s2(x==='ok'?'Sauvegarde chiffrée faite.':x==='same'?'Sauvegarde chiffrée déjà à jour (ou en attente du réseau).':x==='late'?'Sauvegarde chiffrée longue : elle continue en arrière-plan, garde l’appli ouverte un instant.':'Sauvegarde chiffrée impossible pour le moment : exporte une sauvegarde depuis Réglages.')});
    }).then(function(){
      var live=document.getElementById('bSeance');
      if(live&&live.classList.contains('live'))step('Une séance est encore ouverte : tu la retrouveras à la prochaine ouverture.');
      msg.textContent='Tout est enregistré. Tu peux fermer l’appli.';
      var L=lkGet();
      if(L&&cryptoOk()){bLock.hidden=false;bLock.onclick=function(){done();lkShow()}}
      else note.textContent='Astuce : un code de verrouillage (Réglages) protège les dossiers quand tu t’éloignes de l’appareil.';
      bClose.hidden=false;bClose.onclick=function(){window.close();setTimeout(function(){note.textContent='Ce navigateur ne ferme pas l’onglet depuis l’appli : ferme-le toi-même (ou ferme l’appli depuis le système).'},400)};
    });
  };
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-finish]');if(!b)return;e.preventDefault();window.adnFinish()});
  document.addEventListener('visibilitychange',function(){
    var L=lkGet();if(!L)return;
    if(document.hidden)lkHidden=Date.now();
    else if(lkHidden&&Date.now()-lkHidden>(L.delay==null?60:L.delay)*1000)lkShow();
  });
  var lkCard=document.createElement('div');lkCard.className='card';lkCard.id='lock-card';
  var lkAnchor=$('#v-reglages .card');if(lkAnchor)lkAnchor.parentNode.insertBefore(lkCard,lkAnchor.nextElementSibling);
  function lkRender(){
    var L=lkGet();
    window.ADNReact.lockSettings(lkCard,{active:!!L,delay:L&&L.delay!=null?L.delay:60});
    if(L){$('#lk-delay').value=String(L.delay==null?60:L.delay);
      $('#lk-delay').onchange=function(){var x=lkGet();x.delay=+this.value;lkSet(x)};
      $('#lk-off').onclick=function(){lkSet(null);lkRender();toolMsg('Code retiré.')}}
    else $('#lk-on').onclick=function(){
      var a=$('#lk-new').value,b=$('#lk-new2').value;
      if(a!==b){toolMsg('Les deux codes ne sont pas identiques.');return}
      if(a.length<6){toolMsg('Code trop court : 6 caractères minimum.');return}
      if(!cryptoOk()){toolMsg('Verrouillage indisponible ici : ouvre l\'appli par son adresse https.');return}
      var salt=crypto.getRandomValues(new Uint8Array(16));
      lkHash(a,salt,200000).then(function(h){lkSet({salt:b64(salt),iter:200000,hash:h,delay:60});lkRender();toolMsg('Code activé. Note-le : il n\'est pas récupérable.')});
    };
  }
  lkRender();

  /* Accessibilité : libellé des champs de tableau sans étiquette (colonne + ligne). */
  function labelCells(){
    $$('td input:not([aria-label]),td select:not([aria-label])').forEach(function(i){
      var td=i.closest('td'),tr=td.parentNode,tb=tr.closest('table');if(!tb)return;
      var idx=Array.prototype.indexOf.call(tr.children,td),th=tb.querySelectorAll('thead th')[idx];
      var first=tr.children[0]&&tr.children[0]!==td?tr.children[0].textContent.trim():'';
      var lab=[first,th?th.textContent.trim():''].filter(Boolean).join(' : ');
      if(i.id&&document.querySelector('label[for="'+i.id+'"]'))return;
      if(lab)i.setAttribute('aria-label',lab);
    });
  }
  labelCells();
  window.addEventListener('hashchange',function(){setTimeout(labelCells,50)});

/* Passe automatique sur tout ce qui s'affiche (appli et fenêtres Séance, Respiration, Entreprise, EMDR) :
   1) typographie française : espace insécable avant ? ! : ; » et après « (évite un signe seul en début de ligne) ;
   2) étiquette d'accessibilité pour un champ sans <label> associé : texte de l'élément qui le précède (titre, .l, .q), sinon son placeholder. */
(function(){
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1,PRE:1};
  function typo(n){var v=n.nodeValue;if(!v||v.indexOf(' ')<0||SKIP[n.parentNode&&n.parentNode.nodeName])return;var w=v.replace(/ ([?!:;»])/g,' $1').replace(/« /g,'« ');if(w!==v)n.nodeValue=w}
  var autoLabelId=0;
  function label(el){
    if(el.type==='hidden'||el.type==='button'||el.type==='submit'||el.getAttribute('aria-label')||el.getAttribute('aria-labelledby'))return;
    if(el.labels&&el.labels.length)return;
    var source=el.previousElementSibling;
    if(source&&/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(source.nodeName))source=null;
    if(!source&&el.parentNode&&el.parentNode.children.length===1)source=el.parentNode.previousElementSibling;
    if(source&&(source.textContent||'').trim()){
      if(!source.id){var labelId;do{labelId='field-label-auto-'+(++autoLabelId)}while(document.getElementById(labelId));source.id=labelId}
      el.setAttribute('aria-labelledby',source.id);
    }else{
      var t=el.getAttribute('placeholder')||el.getAttribute('title')||'';
      if(t)el.setAttribute('aria-label',t.replace(/\s+/g,' ').trim());
    }
  }
  function pass(root){
    if(!root)return;
    if(root.nodeType===3){typo(root);return}
    if(root.nodeType!==1||SKIP[root.nodeName])return;
    var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;while((n=tw.nextNode()))typo(n);
    if(/^(INPUT|SELECT|TEXTAREA)$/.test(root.nodeName))label(root);
    root.querySelectorAll&&root.querySelectorAll('input,select,textarea').forEach(label);
  }
  function start(){
    pass(document.body);
    new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(pass)})}).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
