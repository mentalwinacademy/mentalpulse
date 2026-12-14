/* Sauvegarde automatique chiffrée, deux destinations possibles (l'une, l'autre ou les deux) :
   - un dossier de l'ordinateur (Chrome / Edge, API d'accès aux fichiers), par exemple ton dossier Drive synchronisé ;
   - Google Drive directement (téléphone, tablette, ordinateur) : dossier « ADN Win sauvegardes » créé par l'appli, accès limité
     aux fichiers qu'elle a créés (portée drive.file).
   Fichiers chiffrés AES-256-GCM avec le mot de passe, avant tout envoi. Un nouveau fichier daté à chaque sauvegarde, jamais d'écrasement ;
   les KEEP plus récents sont gardés. Écriture quand les données ont changé (appli en arrière-plan, fermeture, contrôle toutes les 30 s).
   Au démarrage : la plus récente est lue ; s'il y a du nouveau, la fenêtre habituelle de fusion s'affiche.
   Dossier, mot de passe et réglages restent sur l'appareil (base à part), jamais dans une sauvegarde ni un export. */
(function(){
  var KEEP=60,GAP=120000,POLL=30000,CHK=120000,FOLDER='ADN Win sauvegardes',SCOPE='https://www.googleapis.com/auth/drive.file';
  var CID_DEFAULT='';
  var RX=/^ADNWin_auto_(\d{4}-\d{2}-\d{2}_\d{6})_chiffre\.json$/;
  var mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var canDir=!!(window.showDirectoryPicker&&!mob&&window.self===window.top&&window.indexedDB);
  var canDrive=!!(window.indexedDB&&window.fetch&&window.self===window.top);
  var A=function(){return window.adnAuto};
  var st={dir:null,perm:'none',drive:false,token:null,exp:0,folder:null,pw:'',stamp:0,lastAt:0,busy:false,chk:false,seen:{},lastChk:0,info:'',dinfo:''};
  function $(s){return document.querySelector(s)}
  function cid(){var c='';try{c=localStorage.getItem('adnwin_gcid')||''}catch(e){}return c||CID_DEFAULT}
  /* Petite base à part (pas dans ADNIDB : rien de tout ça ne doit entrer dans les sauvegardes). */
  function kv(mode,fn){
    return new Promise(function(res,rej){
      var r=indexedDB.open('adnwin-auto',1);
      r.onupgradeneeded=function(){r.result.createObjectStore('k')};
      r.onerror=function(){rej(r.error)};
      r.onsuccess=function(){var t=r.result.transaction('k',mode),q=fn(t.objectStore('k'));t.oncomplete=function(){res(q&&q.result);r.result.close()};t.onerror=function(){rej(t.error)}};
    });
  }
  function kget(k){return kv('readonly',function(s){return s.get(k)})}
  function kset(k,v){return kv('readwrite',function(s){return s.put(v,k)})}
  function kdel(k){return kv('readwrite',function(s){return s.delete(k)})}
  /* 5.12.87 : les fichiers déjà lus ou écrits par cet appareil sont retenus d'une session à l'autre (base à part, jamais dans les sauvegardes) :
     au démarrage, seuls les fichiers venus d'un autre appareil sont lus et déchiffrés (avant : jusqu'à 5 fichiers par destination à chaque ouverture). */
  function saveSeen(){var k=Object.keys(st.seen).sort().slice(-60),o={};k.forEach(function(n){o[n]=1});st.seen=o;return kset('seen',o).catch(function(){})}
  function stampName(d){
    function p(n){return ('0'+n).slice(-2)}
    return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'_'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds());
  }
  /* ---- Source « dossier de l'ordinateur » ---- */
  function dirReady(){return !!st.dir&&st.perm==='granted'}
  function dirPerm(ask){
    if(!st.dir)return Promise.resolve('none');
    var o={mode:'readwrite'};
    return st.dir.queryPermission(o).then(function(p){return (p==='granted'||!ask)?p:st.dir.requestPermission(o)}).catch(function(){return 'denied'});
  }
  var DIR={
    label:'dossier',
    list:function(){var out=[];return (async function(){for await(var e of st.dir.values()){if(e.kind==='file'&&RX.test(e.name))out.push({name:e.name,ref:e.name})}return out.sort(byName)})()},
    read:function(ref){return st.dir.getFileHandle(ref).then(function(h){return h.getFile()}).then(function(f){return f.text()})},
    write:function(name,text){
      return st.dir.getFileHandle(name).then(function(){throw new Error('exists')},function(e){
        if(!e||e.name!=='NotFoundError')throw e;
        return st.dir.getFileHandle(name,{create:true});
      }).then(function(h){return h.createWritable()}).then(function(w){return w.write(text).then(function(){return w.close()})});
    },
    remove:function(ref){return st.dir.removeEntry(ref)}
  };
  function byName(a,b){return a.name<b.name?-1:a.name>b.name?1:0}
  /* ---- Source « Google Drive » ---- */
  var gsiP=null;
  function loadGsi(){
    if(window.google&&google.accounts&&google.accounts.oauth2)return Promise.resolve();
    if(gsiP)return gsiP;
    gsiP=new Promise(function(res,rej){
      var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;
      s.onload=function(){res()};s.onerror=function(){gsiP=null;rej(new Error('gsi'))};document.head.appendChild(s);
    });
    return gsiP;
  }
  function driveReady(){return st.drive&&!!st.token&&Date.now()<st.exp}
  /* quiet = sans fenêtre Google (démarrage) ; sinon la fenêtre de connexion s'ouvre si nécessaire (exige un appui). */
  function gToken(quiet){
    if(!cid())return Promise.reject(new Error('cid'));
    return loadGsi().then(function(){return new Promise(function(res,rej){
      var tc=google.accounts.oauth2.initTokenClient({client_id:cid(),scope:SCOPE,
        callback:function(r){if(!r||r.error){rej(new Error((r&&r.error)||'token'));return}st.token=r.access_token;st.exp=Date.now()+Math.max(60,(+r.expires_in||3600)-90)*1000;res()},
        error_callback:function(e){rej(new Error((e&&e.type)||'popup'))}});
      tc.requestAccessToken({prompt:quiet?'none':''});
    })});
  }
  /* Connexion déclenchée par l'appli (pas par un bouton) : une seule fenêtre Google par session. */
  function autoToken(){
    try{if(sessionStorage.getItem('adnwin_gauto'))return Promise.reject(new Error('auto'));sessionStorage.setItem('adnwin_gauto','1')}catch(e){}
    return gToken(false)}
  function gapi(url,opt){
    opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+st.token},opt.headers||{});
    return fetch(url,opt).then(function(r){
      if(r.status===401){st.token=null;throw new Error('auth')}
      if(!r.ok)throw new Error('http'+r.status);
      return r;
    });
  }
  function gFolder(){
    if(st.folder)return Promise.resolve(st.folder);
    var q=encodeURIComponent("name='"+FOLDER+"' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    return gapi('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=files(id)&pageSize=1').then(function(r){return r.json()}).then(function(j){
      if(j.files&&j.files[0])return j.files[0].id;
      return gapi('https://www.googleapis.com/drive/v3/files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FOLDER,mimeType:'application/vnd.google-apps.folder'})}).then(function(r){return r.json()}).then(function(j){return j.id});
    }).then(function(id){st.folder=id;kset('gfolder',id);return id});
  }
  var DRV={
    label:'Google Drive',
    list:function(){
      return gFolder().then(function(id){
        var q=encodeURIComponent("'"+id+"' in parents and trashed=false");
        return gapi('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=files(id,name)&orderBy=name&pageSize=1000');
      }).then(function(r){return r.json()}).then(function(j){return (j.files||[]).filter(function(f){return RX.test(f.name)}).map(function(f){return {name:f.name,ref:f.id}}).sort(byName)});
    },
    read:function(ref){return gapi('https://www.googleapis.com/drive/v3/files/'+ref+'?alt=media').then(function(r){return r.text()})},
    write:function(name,text){
      return gFolder().then(function(id){
        var b='adnwin'+Date.now();
        var body='--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify({name:name,parents:[id],mimeType:'application/json'})+'\r\n--'+b+'\r\nContent-Type: application/json\r\n\r\n'+text+'\r\n--'+b+'--';
        return gapi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:body});
      });
    },
    remove:function(ref){return gapi('https://www.googleapis.com/drive/v3/files/'+ref,{method:'DELETE'})}
  };
  function sources(){var s=[];if(dirReady())s.push(DIR);if(driveReady())s.push(DRV);return s}
  function wanted(){return !!(st.pw&&(st.dir||st.drive))}
  /* ---- Écriture ---- */
  function prune(src){
    return src.list().then(function(l){return Promise.all(l.slice(0,Math.max(0,l.length-KEEP)).map(function(f){return src.remove(f.ref).catch(function(){})}))});
  }
  function backup(force){
    var a=A(),ss=sources();
    if(!a||!st.pw||st.busy||!ss.length)return Promise.resolve(false);
    var stamp=a.stamp();
    if(!force&&(stamp<=st.stamp||Date.now()-st.lastAt<GAP))return Promise.resolve(false);
    st.busy=true;
    return checkLatest().then(function(){return a.build()}).then(function(o){return a.enc(o,st.pw)}).then(function(env){
      var name='ADNWin_auto_'+stampName(new Date())+'_chiffre.json',text=JSON.stringify(env),ok=0,errs=[],done=[];
      return Promise.all(ss.map(function(s){
        return s.write(name,text).then(function(){ok++;done.push(s.label);return prune(s)}).catch(function(e){errs.push(s.label+' : '+((e&&e.message)||'erreur'))});
      })).then(function(){
        if(!ok)throw new Error(errs.join(' ; '));
        st.seen[name]=1;saveSeen();st.stamp=a.stamp();st.lastAt=Date.now();
        st.info='Dernière sauvegarde automatique : '+new Date().toLocaleString('fr-FR')+(errs.length?' (échec : '+errs.join(' ; ')+')':'')+'.';
        a.mark(Date.now(),done.join(' et '));
        return kset('state',{stamp:stamp,at:st.lastAt}).then(function(){return true});
      });
    }).catch(function(e){st.info='Sauvegarde automatique impossible : '+((e&&e.message)||'erreur')+'.';return false})
      .then(function(r){st.busy=false;draw();return r});
  }
  /* ---- Lecture au démarrage ---- */
  function openEnv(env){return (env&&env.type==='chiffre')?A().dec(env,st.pw):Promise.resolve(env)}
  /* Lit les derniers fichiers de chaque destination (ceux pas encore vus) et les fusionne sans fenêtre :
     une suppression faite sur un autre appareil arrive ici (pierre tombale, la date la plus récente gagne). */
  var LAST=5;
  function checkLatest(){
    var a=A(),ss=sources();
    if(!a||!st.pw||!ss.length||st.chk)return Promise.resolve();
    st.chk=true;
    return Promise.all(ss.map(function(s){return s.list().then(function(l){return l.slice(-LAST).filter(function(f){return !st.seen[f.name]}).map(function(f){return {s:s,f:f}})}).catch(function(){return []})})).then(function(c){
      var todo=[].concat.apply([],c).sort(function(x,y){return byName(x.f,y.f)});
      var tot={n:0},seq=Promise.resolve();
      todo.forEach(function(it){it.p=it.s.read(it.f.ref);it.p.catch(function(){})});
      todo.forEach(function(it){
        seq=seq.then(function(){
          return it.p.then(function(t){return openEnv(JSON.parse(t))}).then(function(o){
            if(!o||o.app!=='ADN Win'||!o.db)throw new Error('format');
            var pv=a.preview(o.db);
            var p=(pv&&pv.changes&&pv.changes.length)?a.merge(o):false;
            return Promise.resolve(p).then(function(r){if(r)tot.n++;st.seen[it.f.name]=1});
          });
        });
      });
      return seq.then(function(){if(tot.n){st.info='Sauvegarde fusionnée automatiquement ('+tot.n+' fichier'+(tot.n>1?'s':'')+') : '+new Date().toLocaleString('fr-FR')+'.'}st.lastChk=Date.now();if(todo.length)saveSeen();draw();return tot.n});
    }).catch(function(e){
      st.info=(e&&e.name==='OperationError')?'Le mot de passe enregistré ne déchiffre pas la dernière sauvegarde. Désactive puis réactive avec le bon mot de passe.':'Lecture de la dernière sauvegarde impossible.';
      draw();return 'err';
    }).then(function(r){st.chk=false;return r});
  }
  /* ---- Réglages ---- */
  function draw(){var box=$('#autoBox');if(!box)return;window.ADNReact.automaticBackup(box,{state:{enabled:!!st.pw,keep:KEEP,info:st.info||'',canDirectory:canDir,directory:st.dir?st.dir.name:'',directoryGranted:st.perm==='granted',canDrive:canDrive,clientConfigured:!!cid(),drive:!!st.drive,driveReady:driveReady(),driveInfo:st.dinfo||'',folder:FOLDER,wanted:wanted()}})}
  /* Prend le mot de passe saisi (si aucun n'est enregistré) et la valide. */
  function takePass(){
    if(st.pw)return true;
    var p1=$('#au-pass'),p2=$('#au-pass2'),pw=p1?p1.value:'';
    if(pw.length<8){st.info='Mot de passe trop court : 8 caractères minimum.';draw();return false}
    if(pw!==(p2?p2.value:'')){st.info='Les deux mots de passe ne sont pas identiques.';draw();return false}
    if(!A().ok()){st.info='Chiffrement indisponible ici : ouvre l\'appli par son adresse https.';draw();return false}
    st.pw=pw;return true;
  }
  /* Vérifie le mot de passe sur la dernière sauvegarde existante de la destination, avant de l'adopter. */
  function verify(src){
    return src.list().then(function(l){if(!l.length)return true;return src.read(l[l.length-1].ref).then(function(t){return openEnv(JSON.parse(t))}).then(function(){return true},function(){return false})});
  }
  function bad(src){return 'Cette destination contient déjà des sauvegardes que ce mot de passe ne déchiffre pas. Utilise le mot de passe d\'origine ou une autre destination.'}
  async function pickDir(){
    var had=!!st.pw;if(!takePass())return;
    var dir;try{dir=await window.showDirectoryPicker({id:'adnwin-auto',mode:'readwrite'})}catch(e){if(!had)st.pw='';return}
    st.dir=dir;st.perm='granted';
    try{
      if(!(await verify(DIR))){st.dir=null;st.perm='none';if(!had)st.pw='';st.info=bad();draw();return}
      await kset('dir',dir);await kset('pw',st.pw);
    }catch(e){st.dir=null;if(!had)st.pw='';st.info='Activation impossible : '+((e&&e.name)||'erreur')+'.';draw();return}
    st.info='Dossier activé.';draw();await backup(true);await checkLatest();
  }
  async function connectDrive(){
    var had=!!st.pw;if(!takePass())return;
    var c=$('#au-cid');if(c&&c.value.trim()){try{localStorage.setItem('adnwin_gcid',c.value.trim())}catch(e){}}
    if(!cid()){st.dinfo='Colle d\'abord l\'identifiant client Google.';draw();return}
    try{await gToken(false)}catch(e){if(!had)st.pw='';st.dinfo='Connexion Google impossible ('+((e&&e.message)||'erreur')+'). Vérifie l\'identifiant client et que la fenêtre Google n\'est pas bloquée.';draw();return}
    st.drive=true;
    try{
      if(!(await verify(DRV))){st.drive=false;st.token=null;if(!had)st.pw='';st.dinfo=bad();draw();return}
      await kset('drive',true);await kset('pw',st.pw);
    }catch(e){st.drive=false;if(!had)st.pw='';st.dinfo='Activation impossible : '+((e&&e.message)||'erreur')+'.';draw();return}
    st.dinfo='';st.info='Google Drive activé.';draw();await backup(true);await checkLatest();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-au]');if(!b)return;
    var k=b.dataset.au;
    if(k==='dpick')pickDir();
    else if(k==='gon')connectDrive();
    else if(k==='dgrant')dirPerm(true).then(function(p){st.perm=p;st.info=p==='granted'?'Autorisation accordée.':'Autorisation refusée.';draw();if(p==='granted')return checkLatest()});
    else if(k==='gconn')gToken(false).then(function(){st.dinfo='';draw();return checkLatest()},function(){st.dinfo='Connexion Google impossible.';draw()});
    else if(k==='now')backup(true).then(function(ok){if(ok)A().msg('Sauvegarde automatique enregistrée.')});
    else if(k==='load')Promise.resolve(st.dir&&st.perm!=='granted'?dirPerm(true).then(function(p){st.perm=p}):0).then(function(){return (st.drive&&!driveReady())?autoToken().catch(function(){}):0}).then(function(){draw();return checkLatest()});
    else if(k==='doff'){st.dir=null;st.perm='none';kdel('dir').then(draw,draw)}
    else if(k==='goff'){st.drive=false;st.token=null;kdel('drive').then(draw,draw)}
    else if(k==='forget'){st.dir=null;st.perm='none';st.drive=false;st.token=null;st.pw='';st.info='Sauvegarde automatique désactivée. Les fichiers déjà enregistrés restent en place.';st.seen={};Promise.all([kdel('dir'),kdel('drive'),kdel('pw'),kdel('seen')]).then(draw,draw)}
  });
  /* ---- Démarrage, fermeture, contrôle périodique ---- */
  /* 5.11 : PREMIÈRE ACTION à l'ouverture de l'appli = vérifier la dernière sauvegarde. Un écran d'attente couvre l'appli le temps de la lecture et de la fusion
     (au plus quelques secondes, « Continuer sans attendre » toujours possible). Si l'accès Drive ou au dossier demande un appui, il est demandé ici. */
  function gate(){
    var ov=document.createElement('div');ov.id='auto-gate';ov.setAttribute('role','alertdialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','ag-t');
    ov.style.cssText='position:fixed;inset:0;z-index:10100;display:flex;align-items:center;justify-content:center;padding:20px;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit';
    ov.innerHTML='<div style="max-width:420px;width:100%;text-align:center"><h2 style="margin:0 0 10px;font-size:20px">ADN Win</h2><p id="ag-t" role="status" style="margin:0 0 14px;font-size:16px">Vérification de la dernière sauvegarde…</p><div id="ag-b" style="display:flex;flex-direction:column;gap:8px"></div><button type="button" id="ag-skip" style="margin-top:12px;min-height:44px;width:100%;border-radius:10px;border:1px solid var(--line2,#d2dae3);background:transparent;color:inherit;font:inherit;font-weight:600">Continuer sans attendre</button></div>';
    document.body.appendChild(ov);
    var closed=false,api={
      set:function(t,btns){ov.querySelector('#ag-t').textContent=t;var b=ov.querySelector('#ag-b');b.innerHTML='';(btns||[]).forEach(function(x){var e=document.createElement('button');e.type='button';e.textContent=x[0];e.style.cssText='min-height:48px;border-radius:10px;border:0;background:var(--accent,#1f6feb);color:#fff;font:inherit;font-weight:600';e.onclick=x[1];b.appendChild(e)})},
      close:function(){if(closed)return;closed=true;ov.remove()}
    };
    ov.querySelector('#ag-skip').onclick=api.close;ov.querySelector('#ag-skip').focus();
    setTimeout(api.close,20000);
    return api;
  }
  function boot(){
    draw();
    Promise.all([kget('dir'),kget('drive'),kget('pw'),kget('state'),kget('gfolder'),kget('seen')]).then(function(r){
      if(!r[2]||!(r[0]||r[1]))return;
      st.pw=r[2];st.dir=canDir?(r[0]||null):null;st.drive=!!r[1]&&canDrive;st.folder=r[4]||null;
      if(r[3]){st.stamp=r[3].stamp||0;st.lastAt=r[3].at||0}
      if(r[5]&&typeof r[5]==='object')Object.keys(r[5]).forEach(function(n){st.seen[n]=1});
      var g=gate();
      var p=st.dir?dirPerm(false).then(function(x){st.perm=x}):Promise.resolve();
      var q=st.drive?gToken(true).catch(function(){}):Promise.resolve();
      function run(){
        g.set('Vérification de la dernière sauvegarde…');
        return checkLatest().then(function(n){
          draw();
          if(n==='err'){g.set(st.info||'Lecture de la dernière sauvegarde impossible.');setTimeout(g.close,2500);return}
          g.set(n?'Sauvegarde fusionnée : tes données sont à jour.':'Sauvegarde à jour.');setTimeout(g.close,n?1500:400);
        });
      }
      function ask(){
        var needDir=st.dir&&st.perm!=='granted',needDrv=st.drive&&!driveReady()&&!!cid(),B=[];
        if(!needDir&&!needDrv)return run();
        if(needDir)B.push(['Autoriser le dossier de sauvegarde',function(){dirPerm(true).then(function(x){st.perm=x;draw();ask()})}]);
        if(needDrv)B.push(['Se connecter à Google Drive',function(){g.set('Connexion à Google Drive…');gToken(false).then(function(){draw();ask()},function(){g.set('Connexion Google impossible. Tu peux continuer sans attendre.')})}]);
        g.set('Pour vérifier ta dernière sauvegarde, une autorisation est nécessaire.',B);
      }
      return Promise.all([p,q]).then(function(){
        draw();
        if(navigator.onLine===false&&!(st.dir&&st.perm==='granted')){g.set('Hors ligne : la sauvegarde sera vérifiée au retour du réseau.');setTimeout(g.close,2000);return}
        return ask();
      });
    }).catch(function(){});
  }
  function tick(){if(document.visibilityState!=='visible')return;if(Date.now()-st.lastChk>CHK)checkLatest().then(function(){return backup(false)});else backup(false)}
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')backup(false);else if(Date.now()-st.lastChk>15000)checkLatest()});
  window.addEventListener('pagehide',function(){backup(false)});
  /* Bouton Terminer : état et sauvegarde immédiate (force, sans attendre l'intervalle). */
  /* 5.12.137 (décision de Darius, 07/12/2026) : dépôt d'un texte EN CLAIR dans un dossier de son Drive (même connexion Google, portée drive.file), pour l'analyse
     automatique des trames des coachs accompagnés par une tâche programmée de Claude. Seul usage : le texte préparé d'une trame, d'une problématique ou d'un complément. */
  var TXF={};
  window.adnDriveReady=function(){return !!st.drive};
  window.adnDriveText=function(folder,name,text){
    if(!st.drive)return Promise.reject(new Error('Google Drive n’est pas connecté (Réglages, sauvegarde automatique).'));
    return (driveReady()?Promise.resolve():gToken(true).catch(function(){return gToken(false)})).then(function(){
      if(TXF[folder])return TXF[folder];
      var q=encodeURIComponent("name='"+folder.replace(/'/g,"\\'")+"' and mimeType='application/vnd.google-apps.folder' and trashed=false");
      return gapi('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=files(id)&pageSize=1').then(function(r){return r.json()}).then(function(j){
        if(j.files&&j.files[0])return j.files[0].id;
        return gapi('https://www.googleapis.com/drive/v3/files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:folder,mimeType:'application/vnd.google-apps.folder'})}).then(function(r){return r.json()}).then(function(j){return j.id});
      }).then(function(id){TXF[folder]=id;return id});
    }).then(function(id){
      var b='adnwin'+Date.now();
      var body='--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify({name:name,parents:[id],mimeType:'text/markdown'})+'\r\n--'+b+'\r\nContent-Type: text/markdown; charset=UTF-8\r\n\r\n'+text+'\r\n--'+b+'--';
      return gapi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:body}).then(function(r){return r.json()});
    });
  };
  window.adnBackupState=function(){return {on:!!(st.pw&&(st.dir||st.drive)),drive:!!st.drive,dir:!!st.dir}};
  window.adnBackupNow=function(){return backup(true)};
  setInterval(tick,POLL);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,0)});
  else setTimeout(boot,0);
})();
