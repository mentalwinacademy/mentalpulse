  /* ---------- Export / import ---------- */
  function download(obj,name){
    return window.adnSave(new Blob([JSON.stringify(obj,null,1)],{type:'application/json'}),name);
  }
  var today=function(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
  /* ---------- Chiffrement des sauvegardes (mot de passe : AES-256-GCM, clé dérivée par PBKDF2) ---------- */
  var CRYPTO_ITER=600000;
  function b64(buf){var s='',a=new Uint8Array(buf);for(var i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)}
  function unb64(t){var s=atob(t),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
  function cryptoOk(){return !!(window.crypto&&crypto.subtle)}
  function deriveKey(pw,salt,iter){
    return crypto.subtle.importKey('raw',new TextEncoder().encode(String(pw).normalize('NFC')),'PBKDF2',false,['deriveKey']).then(function(k){
      return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:iter,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    });
  }
  function encryptJSON(obj,pw){
    var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
    return deriveKey(pw,salt,CRYPTO_ITER).then(function(key){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify(obj)))}).then(function(ct){
      return {app:'ADN Win',version:2,type:'chiffre',algo:'AES-GCM-256',kdf:'PBKDF2-SHA256',iter:CRYPTO_ITER,salt:b64(salt),iv:b64(iv),data:b64(ct),exported:new Date().toISOString(),note:'Fichier chiffré : ouvre-le avec ADN Win et ton mot de passe.'};
    });
  }
  function decryptEnv(env,pw){
    if(!(env.iter>=100000&&env.iter<=3000000))return Promise.reject(new Error('iter'));
    return deriveKey(pw,unb64(env.salt),env.iter).then(function(key){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(env.iv)},key,unb64(env.data))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))});
  }
  function askPass(msg){
    return new Promise(function(res){
      var ov=document.createElement('div');ov.className='modal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','pm-msg');
      var restoreFocus=modalKeys(ov,function(){done(null)}),closed=false;
      function done(value){if(closed)return;closed=true;window.ADNReact.release(ov);ov.remove();restoreFocus();res(value)}
      document.body.appendChild(ov);window.ADNReact.backupPassphrase(ov,{message:msg,onDone:done});ov.querySelector('#pm-in').focus();
    });
  }
  function toolMsg(t){$('#toolMsg').textContent=t}
  /* Fenêtres communes : confinement du clavier, Échap et retour au déclencheur. */
  function modalKeys(ov,cancel){
    var back=document.activeElement;
    function key(e){
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel();return}
      if(e.key!=='Tab')return;
      var els=Array.prototype.filter.call(ov.querySelectorAll('button,input,select,textarea,a[href],[tabindex="0"]'),function(x){return !x.disabled&&x.getClientRects().length});
      var first=els[0],last=els[els.length-1];if(!first){e.preventDefault();return}
      if(e.shiftKey&&(document.activeElement===first||!ov.contains(document.activeElement))){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&(document.activeElement===last||!ov.contains(document.activeElement))){e.preventDefault();first.focus()}
    }
    ov.addEventListener('keydown',key);
    return function(){ov.removeEventListener('keydown',key);if(back&&document.contains(back))back.focus()};
  }
  /* Données hors base principale : entreprise (CRM, devis, factures), séance, EMDR. */
  var LOCKEYS=['adnwin_ent','adnwin_sc','adnwin_emdr'];
  function locExp(){var o={};LOCKEYS.forEach(function(k){try{var x=localStorage.getItem(k);if(x)o[k]=x}catch(e){}});return o}
  function locMerge(o){
    if(!o||typeof o!=='object')return;
    LOCKEYS.forEach(function(k){
      var x=o[k];if(typeof x!=='string'||x.length>5000000)return;
      try{JSON.parse(x)}catch(e){return}
      if(k==='adnwin_ent'&&window.ENT_MERGE){window.ENT_MERGE(JSON.parse(x));return}
      try{if(!localStorage.getItem(k))localStorage.setItem(k,x)}catch(e){}
    });
  }
  function safetyCopy(){
    return Promise.resolve().then(function(){if(window.ADNIDB&&ADNIDB.ok&&ADNIDB.put)return ADNIDB.put('pre-import',JSON.stringify({at:Date.now(),db:DB.peek(),loc:locExp()}))});
  }
  /* Sans chiffrement, les clés des boîtes en attente (k, rt) ne sortent pas du fichier. */
  function stripEnvoiKeys(db){
    try{var c=JSON.parse(JSON.stringify(db));Object.keys(c.players||{}).forEach(function(id){var d=c.players[id]&&c.players[id].data;if(d&&d.__envois)d.__envois.forEach(function(e){delete e.k;delete e.rt})});return c}catch(e){return db}
  }
  function backupDb(){var all=DB.all();if(all.meta){delete all.meta.deletedUndo;delete all.meta.lastTestDelete}return all}
  /* Exporte obj ; chiffré si un mot de passe est saisi dans Réglages. */
  function exportFile(obj,name,okMsg,after){
    var p1=$('#bk-pass'),p2=$('#bk-pass2'),pw=p1?p1.value:'';
    var mode=document.querySelector('input[name="bk-mode"]:checked');
    if(mode&&mode.value==='encrypted'&&!pw){toolMsg('Saisis un mot de passe pour chiffrer le fichier.');if(p1)p1.focus();return Promise.resolve()}
    if(mode&&mode.value==='plain')pw='';
    function save(o,file,suffix){
      return Promise.resolve().then(function(){return download(o,file)}).then(function(result){
        if(result==='annule'){toolMsg('Export annulé : aucun enregistrement confirmé.');return}
        if(result==='dl'){toolMsg('Téléchargement lancé : vérifie que le fichier est bien enregistré dans tes téléchargements, puis range-le dans ton Drive. La date de sauvegarde reste inchangée car le navigateur ne confirme pas l\'enregistrement.'+suffix);return}
        if(result!=='ok')throw new Error('Enregistrement non confirmé');
        if(p1)p1.value='';if(p2)p2.value='';toolMsg(okMsg+suffix);if(after)after();
      });
    }
    function failed(){toolMsg('Export impossible : le fichier n\'a pas pu être enregistré. Réessaie en conservant ton mot de passe.')}
    if(!pw){
      return askConfirm('Exporter sans chiffrement ?',{text:"Ce fichier contient des données de santé. Sans mot de passe (Réglages), il sera lisible par n'importe qui. Les clés des liens en attente en seront retirées."},'Exporter quand même').then(function(ok){
        if(!ok){toolMsg('Export annulé : saisis un mot de passe dans Réglages pour chiffrer le fichier.');return}
        var o2=obj;if(obj&&obj.db)o2=Object.assign({},obj,{db:stripEnvoiKeys(obj.db)});else if(obj&&obj.data&&obj.data.__envois){o2=JSON.parse(JSON.stringify(obj));o2.data.__envois.forEach(function(e){delete e.k;delete e.rt})}
        return save(o2,name,' Fichier non chiffré : ajoute un mot de passe (Réglages) pour le protéger.');
      }).catch(failed)}
    if(pw!==p2.value){toolMsg('Les deux mots de passe ne sont pas identiques.');return}
    if(pw.length<8){toolMsg('Mot de passe trop court : 8 caractères minimum, de préférence une phrase.');return}
    if(!cryptoOk()){toolMsg('Chiffrement indisponible ici : ouvre l\'appli par son adresse https.');return}
    toolMsg('Chiffrement en cours…');
    return encryptJSON(obj,pw).then(function(env){return save(env,name.replace(/\.json$/,'_chiffre.json'),' Fichier chiffré : garde ton mot de passe, il n\'est pas récupérable.')})
      .catch(failed);
  }
  /* Documents HTML de séance (rangés à part, voir idb.js) : ajoutés au fichier exporté dans « docs ». */
  function withDocs(datas,cb){
    return Promise.resolve().then(function(){
      if(window.ADNIDB&&ADNIDB.docsFor)return ADNIDB.docsFor(datas);
      throw new Error('Lecture des documents indisponible');
    }).then(cb).catch(function(){toolMsg('Export interrompu : un document est manquant ou illisible. Aucun fichier complet n\'a été enregistré. Vérifie les documents de séance puis réessaie.')});
  }
  $('#bExport').onclick=function(){
    var nom=(v('f-nom')||'athlete').replace(/[^a-zA-Z0-9À-ÿ -]/g,'').trim().replace(/ +/g,'_');
    var data=JSON.parse(JSON.stringify(store));
    return withDocs([data],function(docs){
      return exportFile({app:'ADN Win',version:2,type:'joueur',exported:new Date().toISOString(),data:data,docs:docs},'ADNWin_'+nom+'_'+today()+'.json','Dossier exporté : range-le dans le dossier Drive de l\'athlète.');
    });
  };
  $('#bExportAll').onclick=function(){
    var at=Date.now(),all=backupDb(),ds=Object.keys(all.players||{}).map(function(k){return all.players[k]&&all.players[k].data});
    return withDocs(ds,function(docs){
      return exportFile({app:'ADN Win',version:2,type:'complet',exported:new Date(at).toISOString(),db:all,docs:docs,exo:(window.ADN_EXO?ADN_EXO.exp():{}),loc:locExp()},'ADNWin_sauvegarde_'+today()+'.json','Sauvegarde complète exportée : range-la dans ton Drive.',function(){if(at>=+(DB.meta('lastBackup')||0)){DB.meta('lastBackup',at);DB.meta('lastBackupDestination','Fichier enregistré depuis le navigateur')}if(typeof renderBackup==='function')renderBackup()});
    });
  };
  /* Sauvegarde automatique (autosave.js) : même contenu que « Sauvegarde complète », sans fenêtre ni saisie. */
  window.adnAuto={
    ok:cryptoOk,enc:encryptJSON,dec:decryptEnv,apply:applyImport,msg:toolMsg,
    preview:function(db){return DB.previewAll(db)},
    stamp:function(){var P=DB.peek().players||{};return Math.max(+(localStorage.getItem('adnwin_ent_upd')||0),Object.keys(P).reduce(function(m,k){return Math.max(m,(P[k]&&P[k].updated)||0)},0))},
    merge:function(o){return applyImport(o,true)},
    mark:function(at,destination){if(at>=+(DB.meta('lastBackup')||0)){DB.meta('lastBackup',at);DB.meta('lastBackupDestination',destination||'Sauvegarde automatique')}if(typeof renderBackup==='function')renderBackup()},
    build:function(){
      var at=Date.now(),all=backupDb(),ds=Object.keys(all.players||{}).map(function(k){return all.players[k]&&all.players[k].data});
      return Promise.resolve().then(function(){return ADNIDB.docsFor(ds)}).then(function(docs){
        return {app:'ADN Win',version:2,type:'complet',exported:new Date(at).toISOString(),db:all,docs:docs,exo:(window.ADN_EXO?ADN_EXO.exp():{}),loc:locExp()};
      });
    }
  };
  $('#bImport').onclick=function(){$('#fImport').click()};
  $$('input[name="bk-mode"]').forEach(function(r){r.onchange=function(){
    var plain=this.value==='plain';$('#bkEncryption').hidden=plain;$('#bkPlainHint').hidden=!plain;
  }});
  function askConfirm(title,content,okLabel){
    return new Promise(function(res){
      var ov=document.createElement('div');ov.className='modal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','cm-title');
      var restoreFocus=modalKeys(ov,function(){done(false)}),closed=false;
      function done(value){if(closed)return;closed=true;window.ADNReact.release(ov);ov.remove();restoreFocus();res(value)}
      document.body.appendChild(ov);window.ADNReact.backupConfirmation(ov,{title:title,content:content,okLabel:okLabel,onDone:done});ov.querySelector('#cm-no').focus();
    });
  }
  function askImportChoice(name){
    return new Promise(function(res){
      var ov=document.createElement('div');ov.className='modal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','import-choice-title');
      var card=document.createElement('div');card.className='modal-box';
      var title=document.createElement('h3');title.id='import-choice-title';title.textContent='Dossier déjà présent';
      var info=document.createElement('p');info.textContent='Un dossier « '+name+' » existe déjà sur cet appareil. Que veux-tu faire du dossier importé ?';
      var actions=document.createElement('div');actions.className='actions';
      var closed=false,restoreFocus=modalKeys(ov,function(){done('cancel')});
      function done(choice){if(closed)return;closed=true;ov.remove();restoreFocus();res(choice)}
      [['replace','Mettre à jour le dossier'],['separate','Créer un dossier séparé'],['cancel','Annuler l’import']].forEach(function(entry){
        var button=document.createElement('button');button.type='button';button.className=entry[0]==='replace'?'act':'sec';button.textContent=entry[1];button.onclick=function(){done(entry[0])};actions.appendChild(button);
      });
      card.appendChild(title);card.appendChild(info);card.appendChild(actions);ov.appendChild(card);document.body.appendChild(ov);actions.lastChild.focus();
    });
  }
  function applyDb(o){
        var r=DB.mergeAll(o.db);DB.meta('lastMerge',Date.now());loadPlayer();locMerge(o.loc);
        var bits=[];if(r.added)bits.push(r.added+' ajouté'+(r.added>1?'s':''));if(r.updated)bits.push(r.updated+' mis à jour');if(r.regrouped)bits.push(r.regrouped+' regroupé'+(r.regrouped>1?'s':''));if(r.deleted)bits.push(r.deleted+' supprimé'+(r.deleted>1?'s':''));
        toolMsg('Sauvegarde fusionnée'+(bits.length?' : '+bits.join(', ')+'.':' : rien de nouveau.'));
    if(o.exo&&window.ADN_EXO){var n=ADN_EXO.merge(o.exo);if(n)toolMsg($('#toolMsg').textContent+' Bibliothèque d\'exercices : '+n+' modification'+(n>1?'s':'')+' reprise'+(n>1?'s':'')+'.')}
  }
  /* Appelé seulement après confirmation : copie de secours, documents, puis fusion des dossiers. */
  function commitImport(o,apply){
    toolMsg('Import en cours…');
    var datas=o.db?Object.keys(o.db.players).map(function(k){return o.db.players[k].data}):[o.data];
    return safetyCopy().then(function(){return ADNIDB.docsIn(o.docs,datas)}).then(function(){
      apply();var message=$('#toolMsg').textContent;
      toolMsg('Enregistrement de l\'import…');
      return DB.flush().then(function(){if(DB.failing())throw new Error('Écriture des dossiers refusée.');toolMsg(message);if(window.scDocMigrate)window.scDocMigrate();return true});
    }).catch(function(){toolMsg('Import interrompu : la copie de sécurité ou les documents n\'ont pas pu être enregistrés, ou un document manque. Si une erreur de stockage est affichée, fais une sauvegarde avant de quitter.');return false});
  }
  /* Un fichier de sauvegarde est une donnée extérieure : on refuse ce qui pourrait sortir du HTML
     (identifiants de passation, photo) au lieu de le concaténer ensuite dans une page. */
  var IMP_ID=/^[A-Za-z0-9_-]{1,64}$/;
  function impIdsOk(a){return a==null||(Array.isArray(a)&&a.every(function(x){return !x||typeof x!=='object'||x.id==null||IMP_ID.test(String(x.id))}))}
  function impDataSafe(d){
    if(!d||typeof d!=='object'||Array.isArray(d))return false;
    if(d['f-photo']&&!tmPhotoOk(d['f-photo']))return false;
    var t=d.__tests;
    if(t!=null){
      if(typeof t!=='object'||Array.isArray(t))return false;
      if(!Object.keys(t).every(function(k){return IMP_ID.test(k)&&impIdsOk(t[k])}))return false;
    }
    if(!['__envois','__seances','__terrain','__bilans','__emdr','__expo','__arret','__carnets','__proto','__imagerie','__recus','__analyses','__conseil','__reg'].every(function(k){return impIdsOk(d[k])}))return false;
    var docs=[];
    if(d.__prepa&&d.__prepa.doc&&d.__prepa.doc.id)docs.push(d.__prepa.doc.id);
    (Array.isArray(d.__seances)?d.__seances:[]).forEach(function(s){if(s&&s.crDoc&&s.crDoc.id)docs.push(s.crDoc.id);if(s&&s.prepaDoc&&s.prepaDoc.id)docs.push(s.prepaDoc.id);});if(d.__cahier&&d.__cahier.cahDoc&&d.__cahier.cahDoc.id)docs.push(d.__cahier.cahDoc.id);
    return docs.every(function(id){return IMP_ID.test(String(id))});
  }
  function applyImport(o,silent){
    try{
      if(!o||o.app!=='ADN Win')throw 0;
      if(o.db){
        if(typeof o.db!=='object'||!o.db.players||typeof o.db.players!=='object')throw 0;
        Object.keys(o.db.players).forEach(function(id){
          var pl=o.db.players[id];
          if(!IMP_ID.test(id)||typeof pl!=='object'||pl===null){delete o.db.players[id];return}
          if(pl.data!==undefined&&!impDataSafe(pl.data))throw 0;
        });
      }
      else if(!o.data||typeof o.data!=='object'||Array.isArray(o.data)||!impDataSafe(o.data))throw 0;
      if(o.db){
        var pv=DB.previewAll(o.db),lb=Math.max(DB.meta('lastBackup')||0,DB.meta('lastMerge')||0),ex=o.exported?new Date(o.exported):null;
        var fd=function(d){return d?d.toLocaleDateString('fr-FR')+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'date inconnue'};
        var content={date:fd(ex),last:lb?fd(new Date(lb)):'',older:!!(ex&&lb&&ex.getTime()<lb),changes:pv.changes,same:pv.same};
        if(silent){if(!pv.changes||!pv.changes.length)return false;return commitImport(o,function(){applyDb(o)})}
        return askConfirm('Fusionner cette sauvegarde ?',content,'Fusionner').then(function(ok){
          if(!ok){toolMsg('Import annulé.');return}
          return commitImport(o,function(){applyDb(o)});
        });
      }
      if(!o.data)throw 0;
      var same=DB.list().filter(function(x){return o.data['f-nom']&&x.name===o.data['f-nom']&&(x.role||'')===(o.data.__role||'')&&((x.sport==='coach')===(o.data['f-sport']==='coach'))&&((x.sport==='cabinet')===(o.data['f-sport']==='cabinet'))})[0];
      return (same?askImportChoice(same.name):Promise.resolve('separate')).then(function(choice){
        if(choice==='cancel'){toolMsg('Import annulé.');return false}
        return commitImport(o,function(){
          if(choice==='replace'){DB.select(same.id);var mt=DB.mergeTests(DB.data(),o.data);store=o.data;if(Object.keys(mt).length)store.__tests=mt;saveStore();DB.meta('lastMerge',Date.now());loadPlayer();toolMsg('Dossier importé : athlète mis à jour, passations de tests conservées.');return}
          DB.create(o.data);loadPlayer();toolMsg('Dossier importé comme nouvel athlète.');
        });
      });
    }catch(e){toolMsg('Fichier non reconnu : exporte-le depuis ADN Win.')}
  }
  function openEncrypted(env,tries){
    if(!cryptoOk()){toolMsg('Déchiffrement indisponible ici : ouvre l\'appli par son adresse https.');return}
    askPass(tries?'Mot de passe incorrect ou fichier abîmé. Réessaie.':'Saisis le mot de passe de ce fichier.').then(function(pw){
      if(pw===null||pw===''){toolMsg('Import annulé.');return}
      toolMsg('Déchiffrement en cours…');
      decryptEnv(env,pw).then(applyImport).catch(function(){if((tries||0)>=2)toolMsg('Mot de passe incorrect : import annulé.');else openEncrypted(env,(tries||0)+1)});
    });
  }
  $('#fImport').onchange=function(){
    var f=this.files[0];if(!f)return;var rd=new FileReader();
    rd.onload=function(){
      var o;try{o=JSON.parse(rd.result)}catch(e){toolMsg('Fichier non reconnu : exporte-le depuis ADN Win.');return}
      if(o&&o.app==='ADN Win'&&o.type==='chiffre'&&o.data&&o.salt&&o.iv)openEncrypted(o,0);else applyImport(o);
    };
    rd.readAsText(f);this.value='';
  };
