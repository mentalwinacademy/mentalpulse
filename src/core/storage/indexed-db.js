/* STOCKAGE : IndexedDB (repli localStorage). Chargé avant l'appli ; migre l'ancienne base localStorage
   (adnwin_db_v2) après vérification, en gardant une copie de sécurité dans IndexedDB ('pre-migration'). */
(function(){
  var NAME='adnwin',STORE='kv',LSKEY='adnwin_db_v2';
  var A=window.ADNIDB={ok:false,raw:null,err:null,db:null};
  function open(){return new Promise(function(res,rej){
    if(!window.indexedDB)return rej(new Error('IndexedDB absent'));
    var done=false,t=setTimeout(function(){if(!done){done=true;rej(new Error('IndexedDB ne répond pas'))}},4000),r;
    try{r=indexedDB.open(NAME,1)}catch(e){clearTimeout(t);return rej(e)}
    r.onupgradeneeded=function(){r.result.createObjectStore(STORE)};
    r.onsuccess=function(){clearTimeout(t);if(done){r.result.close();return}done=true;res(r.result)};
    r.onerror=function(){clearTimeout(t);if(!done){done=true;rej(r.error||new Error('IndexedDB refusé'))}};
  })}
  function get(k){return new Promise(function(res,rej){var q=A.db.transaction(STORE,'readonly').objectStore(STORE).get(k);q.onsuccess=function(){res(q.result===undefined?null:q.result)};q.onerror=function(){rej(q.error)}})}
  function put(k,v){return new Promise(function(res,rej){var tx=A.db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(v,k);tx.oncomplete=function(){res()};tx.onerror=tx.onabort=function(){rej(tx.error||new Error('Écriture refusée'))}})}
  A.get=function(k){return A.db?get(k):Promise.reject(new Error('IndexedDB indisponible'))};
  A.put=function(k,v){return A.db?put(k,v):Promise.reject(new Error('IndexedDB indisponible'))};
  function del(k){return new Promise(function(res,rej){var tx=A.db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(k);tx.oncomplete=function(){res()};tx.onerror=tx.onabort=function(){rej(tx.error||new Error('Suppression refusée'))}})}
  function keys(){return new Promise(function(res,rej){var st=A.db.transaction(STORE,'readonly').objectStore(STORE);if(!st.getAllKeys){var o=[],c=st.openCursor();c.onsuccess=function(){var x=c.result;if(x){o.push(x.key);x.continue()}else res(o)};c.onerror=function(){rej(c.error)};return}var q=st.getAllKeys();q.onsuccess=function(){res(q.result||[])};q.onerror=function(){rej(q.error)}})}
  A.del=function(k){return A.db?del(k):Promise.reject(new Error('IndexedDB indisponible'))};
  A.keys=function(){return A.db?keys():Promise.resolve([])};
  /* Documents HTML de séance (préparation, compte rendu) : rangés à part sous la clé « doc-<id> », hors de la base principale,
     pour que chaque enregistrement ne réécrive pas ces fichiers. Le dossier ne garde qu'une référence {id,name,size}
     (champs crDoc / prepaDoc d'une séance, doc de store.__prepa). Les sauvegardes complètes et les exports de dossier les ajoutent
     dans « docs » ; l'import les range de nouveau à part. */
  A.docRefs=function(data){var o=[];if(!data||typeof data!=='object')return o;var P=data.__prepa;if(P&&P.doc&&P.doc.id)o.push(P.doc.id);(Array.isArray(data.__seances)?data.__seances:[]).forEach(function(s){if(s&&s.crDoc&&s.crDoc.id)o.push(s.crDoc.id);if(s&&s.prepaDoc&&s.prepaDoc.id)o.push(s.prepaDoc.id);});var K=data.__cahier;if(K&&K.cahDoc&&K.cahDoc.id)o.push(K.cahDoc.id);return o};
  A.docsFor=function(datas){var ids=[];(datas||[]).forEach(function(d){A.docRefs(d).forEach(function(i){if(ids.indexOf(i)<0)ids.push(i)})});if(!ids.length)return Promise.resolve({});
    if(!A.db)return Promise.reject(new Error('Documents inaccessibles : stockage indisponible.'));var out={};
    return Promise.all(ids.map(function(i){return get('doc-'+i).then(function(h){if(typeof h!=='string')throw new Error('Document manquant : '+i);out[i]=h})})).then(function(){return out})};
  /* Valider tous les documents avant d'écrire. Un import ne remplace jamais un document local :
     nouveaux identifiants, transaction unique, références modifiées seulement après son succès. */
  A.docsIn=function(docs,datas){
    docs=docs==null?{}:docs;var refs=[],ids=[];
    function ref(o,k,html,name){if(o&&o[k])refs.push({o:o,k:k,html:html,name:name,id:o[k].id})}
    (datas||[]).forEach(function(d){if(!d)return;ref(d.__prepa,'doc','html','name');(d.__seances||[]).forEach(function(s){ref(s,'crDoc','crHtml','crName');ref(s,'prepaDoc','prepaHtml','prepaName');})});(datas||[]).forEach(function(d){if(d&&d.__cahier)ref(d.__cahier,'cahDoc','cahHtml','cahName')});
    if(typeof docs!=='object'||Array.isArray(docs))return Promise.reject(new Error('Documents invalides.'));
    for(var i=0;i<refs.length;i++){var id=refs[i].id;
      if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(id)||!Object.prototype.hasOwnProperty.call(docs,id)||typeof docs[id]!=='string'||docs[id].length>4000000)return Promise.reject(new Error('Document manquant ou invalide : '+String(id)));
      if(ids.indexOf(id)<0)ids.push(id);
    }
    if(!A.db){refs.forEach(function(r){r.o[r.html]=docs[r.id];r.o[r.name]=r.o[r.k].name;delete r.o[r.k]});return Promise.resolve(ids.length)}
    if(!ids.length)return Promise.resolve(0);
    var mapped=Object.create(null);
    return new Promise(function(res,rej){
      var tx=A.db.transaction(STORE,'readwrite'),st=tx.objectStore(STORE);
      tx.oncomplete=function(){refs.forEach(function(r){r.o[r.k]=Object.assign({},r.o[r.k],{id:mapped[r.id]})});res(ids.length)};
      tx.onerror=tx.onabort=function(){rej(tx.error||new Error('Import des documents refusé.'))};
      try{ids.forEach(function(id){var bytes=crypto.getRandomValues(new Uint8Array(12)),suffix=Array.prototype.map.call(bytes,function(b){return ('0'+b.toString(16)).slice(-2)}).join('');var fresh='d'+Date.now().toString(36)+'-'+suffix;mapped[id]=fresh;st.add(docs[id],'doc-'+fresh)})}
      catch(e){tx.abort();rej(e)}
    });
  };
  A.boot=function(cb){
    open().then(function(db){A.db=db;return get('db')}).then(function(raw){
      /* Copie d'urgence écrite de façon synchrone quand la page se ferme avant la fin d'une écriture : plus récente que la base. */
      var pend=null;try{pend=localStorage.getItem('adnwin_pending')}catch(e){}
      if(pend){
        var okp=false;try{okp=!!JSON.parse(pend).players}catch(e){}
        /* Ne supprimer la copie d'urgence qu'après une écriture réussie : si put échoue, elle reste pour le prochain démarrage. */
        if(okp)return put('db',pend).then(function(){try{localStorage.removeItem('adnwin_pending')}catch(e){}return pend});
        try{localStorage.removeItem('adnwin_pending')}catch(e){}
      }
      if(raw!=null)return raw;
      var ls=null;try{ls=localStorage.getItem(LSKEY)}catch(e){}
      if(!ls)return null;
      return put('pre-migration',ls).then(function(){return put('db',ls)}).then(function(){return get('db')}).then(function(back){
        if(back!==ls)throw new Error('Migration non vérifiée');
        try{localStorage.removeItem(LSKEY)}catch(e){}
        return back;
      });
    }).then(function(raw){A.raw=raw;A.ok=true}).catch(function(e){A.ok=false;A.err=e;A.db=null}).then(function(){cb()});
  };
})();

/* Enregistrer un fichier en laissant choisir l'emplacement :
   ordinateur (Chrome, Edge) = fenêtre « Enregistrer sous » ; téléphone et tablette = feuille de partage (« Enregistrer dans Fichiers », Drive…) ;
   sinon (Safari ou Firefox sur ordinateur) = téléchargement classique (le navigateur peut demander l'emplacement selon ses réglages). */
window.adnSave=function(blob,name){
  function anchor(){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},4000);return 'dl'}
  var mime=String(blob.type||'application/octet-stream').split(';')[0].trim()||'application/octet-stream',ext=(String(name).match(/\.([A-Za-z0-9]+)$/)||[])[1]||'';
  var mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  try{
    if(!mob&&window.showSaveFilePicker&&window.self===window.top){
      var acc={};acc[mime]=ext?['.'+ext]:[];
      return window.showSaveFilePicker({suggestedName:name,types:ext?[{description:ext.toUpperCase(),accept:acc}]:undefined})
        .then(function(h){return h.createWritable()}).then(function(w){return w.write(blob).then(function(){return w.close()})})
        .then(function(){return 'ok'},function(e){if(e&&e.name==='AbortError')return 'annule';return anchor()});
    }
    if(mob&&navigator.share&&navigator.canShare&&window.File){
      /* Chrome Android et Safari refusent de partager certains types (.json) : on essaie le type d'origine, puis le même fichier en texte, puis nommé .txt (l'import accepte les deux) */
      var cands=[[mime,name],['text/plain',name],['text/plain',String(name).replace(/\.json$/,'')+'.txt']].map(function(t){return new File([blob],t[1],{type:t[0]})});
      var idx=-1,mem=0;try{mem=+localStorage.getItem('adnwin_sharefmt')||0}catch(e){}
      for(var i=Math.min(mem,cands.length-1);i<cands.length;i++){if(navigator.canShare({files:[cands[i]]})){idx=i;break}}
      /* Le partage exige un appui frais (périmé après le chiffrement) : on passe toujours par un écran « Fichier prêt » dont le bouton déclenche le partage ; si un format est refusé, un nouvel appui essaie le suivant */
      if(idx>=0){
        return new Promise(function(res){
          var ov=document.createElement('div');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
          ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
          var bx=document.createElement('div');bx.style.cssText='background:#1b2430;color:#fff;border-radius:14px;padding:18px;max-width:340px;width:100%;font:16px/1.4 system-ui,sans-serif';
          var closed=false;
          function close(){if(closed)return;closed=true;(window.ADNReact||window.ADNCoach||window.ADNClient).release(bx);ov.remove()}
          (window.ADNReact||window.ADNCoach||window.ADNClient).saveFile(bx,{name:name,share:async function(){
            try{await navigator.share({files:[cands[idx]],title:cands[idx].name});try{localStorage.setItem('adnwin_sharefmt',String(idx))}catch(e){}close();res('ok');return null}
            catch(e){if(e&&e.name==='AbortError'){close();res('annule');return null}var nm=e&&e.name||'erreur';idx++;return idx<cands.length?{error:'Format refusé ('+nm+'). Appuie à nouveau pour essayer en texte.',retry:true}:{error:'Partage impossible sur cet appareil ('+nm+'). Utilise « Télécharger directement ».',retry:false}}
          },download:function(){close();res(anchor())},cancel:function(){close();res('annule')}});
          ov.appendChild(bx);document.body.appendChild(ov);
        });
      }
    }
  }catch(e){}
  return Promise.resolve(anchor());
};
