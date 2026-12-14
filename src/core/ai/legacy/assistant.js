  /* =====================================================================
     IA OPTIONNELLE (Gemini, Claude)
     - Les clés restent sur l'appareil (localStorage 'adnwin_ia'), hors des sauvegardes et exports.
     - Rien n'est envoyé sans clé ET sans consentement de l'athlète (case du profil).
     - Noms retirés de tout ce qui est envoyé (pseudo + iaMasks : dossier, autres dossiers, « ia-noms », équipe, e-mails, numéros) ;
       aperçu modifiable avant chaque envoi (iaGate, réglage « preview »).
     - L'appli fonctionne entièrement sans clé.
     ===================================================================== */
  var IA_KEY='adnwin_ia';
  function iaCfg(){try{return JSON.parse(localStorage.getItem(IA_KEY)||'{}')||{}}catch(e){return {}}}
  function iaSave(c){try{localStorage.setItem(IA_KEY,JSON.stringify(c))}catch(e){}}
  function iaHas(p){var c=iaCfg();return !!(c[p]&&c[p].key)}
  var GEM='https://generativelanguage.googleapis.com';
  var CLA='https://api.anthropic.com';
  function claHeaders(k){return {'x-api-key':k,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'}}
  function apiErr(j,res){return (j&&j.error&&(j.error.message||j.error.type))||('Erreur '+(res?res.status:'réseau'))}

  /* ---------- Modèles disponibles ---------- */
  function listModels(p){
    var c=iaCfg(),k=c[p]&&c[p].key;if(!k)return Promise.reject(new Error('Aucune clé'));
    if(p==='gem')return fetch(GEM+'/v1beta/models?pageSize=200',{headers:{'x-goog-api-key':k}}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(apiErr(j,r));
      return (j.models||[]).filter(function(m){return (m.supportedGenerationMethods||[]).indexOf('generateContent')>-1&&/gemini/.test(m.name)&&!/(embedding|tts|image|live|aqa|audio|robotics|computer)/.test(m.name)}).map(function(m){return {id:m.name.replace(/^models\//,''),label:m.displayName||m.name}})})});
    return fetch(CLA+'/v1/models?limit=50',{headers:claHeaders(k)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(apiErr(j,r));return (j.data||[]).map(function(m){return {id:m.id,label:m.display_name||m.id}})})});
  }
  function pickDefault(p,list){
    var ids=list.map(function(m){return m.id});
    if(p==='gem'){
      /* 5.12.33 : le plus récent des modèles Pro ou Flash (version la plus haute), à version égale le Pro ; ni Lite, ni outils personnalisés, ni aperçu d'image. */
      var cand=ids.filter(function(i){return /^gemini-[0-9]/.test(i)&&/-(pro|flash)(-|$)/.test(i)&&!/(lite|customtools|latest|thinking|exp)/.test(i)});
      var ver=function(i){var m=/^gemini-([0-9]+)(?:\.([0-9]+))?/.exec(i);return m?(+m[1])*100+(+(m[2]||0)):0};
      cand.sort(function(a,b){return ver(b)-ver(a)||(/-pro/.test(b)?1:0)-(/-pro/.test(a)?1:0)||(/preview/.test(a)?1:0)-(/preview/.test(b)?1:0)});
      if(cand[0])return cand[0];
      var pro=ids.filter(function(i){return /-pro(-latest)?$/.test(i)});var fl=ids.filter(function(i){return /-flash(-latest)?$/.test(i)});return pro[0]||fl[0]||ids[0]}
    var so=ids.filter(function(i){return /sonnet/.test(i)});return so[0]||ids[0];
  }
  function ensureModel(p){
    var c=iaCfg(),WEEKS2=14*864e5;
    if(c[p]&&c[p].model&&Date.now()-(c[p].modelsAt||0)<WEEKS2)return Promise.resolve(c[p].model);
    /* Liste des modèles relue tous les 14 jours : un modèle retiré par le fournisseur est remplacé sans action de Darius ; un modèle choisi à la main reste tant qu'il existe. */
    return listModels(p).then(function(l){c=iaCfg();var cur=c[p].model,m=(cur&&l.some(function(x){return x.id===cur}))?cur:pickDefault(p,l);if(!m)throw new Error('Aucun modèle disponible pour cette clé');c[p].model=m;c[p].models=l;c[p].modelsAt=Date.now();iaSave(c);iaRenderSettings();return m},function(e){if(c[p]&&c[p].model)return c[p].model;throw e});
  }

  /* ---------- Appels ---------- */
  /* Appel Gemini avec une seule nouvelle tentative si le modèle enregistré n'existe plus (retiré ou renommé) : on relit la liste et on reprend. */
  function gemPost(body,retry){
    return ensureModel('gem').then(function(model){var c=iaCfg();
      return fetch(GEM+'/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.gem.key},body:JSON.stringify(body)});
    }).then(function(r){return r.json().then(function(j){
      if(!r.ok&&!retry&&(r.status===404||/no longer available|is not found|not supported for generateContent|deprecated/i.test(apiErr(j,r)))){var c=iaCfg();c.gem.model='';c.gem.modelsAt=0;iaSave(c);return gemPost(body,true)}
      return {r:r,j:j};
    })});
  }
  function gemGenerate(system,parts){
    return iaGate('Gemini',system,parts).then(function(g){return gemPost({systemInstruction:{parts:[{text:g.system}]},contents:[{role:'user',parts:g.parts}],generationConfig:{temperature:0.3}})}).then(function(o){var r=o.r,j=o.j;
      if(!r.ok)throw new Error(apiErr(j,r));
      var t=(((j.candidates||[])[0]||{}).content||{}).parts;t=(t||[]).map(function(x){return x.text||''}).join('').trim();
      if(!t)throw new Error('Réponse vide de Gemini'+(j.promptFeedback&&j.promptFeedback.blockReason?' ('+j.promptFeedback.blockReason+')':''));
      return t;
    });
  }
  function claGenerate(system,text){
    var c=iaCfg(),G;
    return iaGate('Claude',system,[{text:text}]).then(function(g){G=g;return ensureModel('cla')}).then(function(model){
      return fetch(CLA+'/v1/messages',{method:'POST',headers:claHeaders(c.cla.key),body:JSON.stringify({model:model,max_tokens:4000,system:G.system,messages:[{role:'user',content:G.parts[0].text}]})});
    }).then(function(r){return r.json().then(function(j){
      if(!r.ok)throw new Error(apiErr(j,r));
      var t=(j.content||[]).map(function(x){return x.text||''}).join('').trim();if(!t)throw new Error('Réponse vide de Claude');return t;
    })});
  }
  /* Recherche web par l'IA (Gemini : Google Search ; Claude : web_search). Renvoie {text, links}. */
  function iaSearch(p,system,text){
    var c=iaCfg();
    return iaGate(p==='gem'?'Gemini (recherche web)':'Claude (recherche web)',system,[{text:text}]).then(function(g){return iaSearchGo(p,c,g.system,g.parts[0].text)});
  }
  function iaSearchGo(p,c,system,text){
    if(p==='gem')return gemPost({systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text:text}]}],tools:[{google_search:{}}],generationConfig:{temperature:0.2}}).then(function(o){var r=o.r,j=o.j;{
      if(!r.ok)throw new Error(apiErr(j,r));
      var cd=(j.candidates||[])[0]||{},t=((cd.content||{}).parts||[]).map(function(x){return x.text||''}).join('').trim();
      if(!t)throw new Error('Réponse vide de Gemini');
      var ln=(((cd.groundingMetadata||{}).groundingChunks)||[]).map(function(g){return g.web}).filter(Boolean).map(function(w){return {url:w.uri,title:w.title||''}});
      return {text:t,links:ln};
    }});
    return ensureModel('cla').then(function(model){
      return fetch(CLA+'/v1/messages',{method:'POST',headers:claHeaders(c.cla.key),body:JSON.stringify({model:model,max_tokens:6000,system:system,tools:[{type:'web_search_20250305',name:'web_search',max_uses:5}],messages:[{role:'user',content:text}]})});
    }).then(function(r){return r.json().then(function(j){
      if(!r.ok)throw new Error(apiErr(j,r));
      var cs=j.content||[],t=cs.filter(function(x){return x.type==='text'}).map(function(x){return x.text||''}).join('').trim();
      if(!t)throw new Error('Réponse vide de Claude');
      var ln=[];cs.forEach(function(x){if(x.type==='web_search_tool_result'&&Array.isArray(x.content))x.content.forEach(function(w){if(w.url)ln.push({url:w.url,title:w.title||''})})});
      return {text:t,links:ln};
    })});
  }
  function fileB64(f){return new Promise(function(ok,ko){var rd=new FileReader();rd.onload=function(){ok(String(rd.result).split(',')[1])};rd.onerror=function(){ko(new Error('Lecture de la vidéo impossible'))};rd.readAsDataURL(f)})}
  var INLINE_MAX=18*1024*1024;
  function gemUpload(f,status){
    var k=iaCfg().gem.key,mime=f.type||'video/mp4';
    status('Envoi de « '+f.name+' » ('+Math.round(f.size/1048576)+' Mo)…');
    return fetch(GEM+'/upload/v1beta/files',{method:'POST',headers:{'x-goog-api-key':k,'X-Goog-Upload-Protocol':'resumable','X-Goog-Upload-Command':'start','X-Goog-Upload-Header-Content-Length':String(f.size),'X-Goog-Upload-Header-Content-Type':mime,'Content-Type':'application/json'},body:JSON.stringify({file:{display_name:'video-bilan'}})})
    .then(function(r){
      var u=r.headers.get('x-goog-upload-url');
      if(!r.ok||!u)throw new Error("Envoi de la vidéo refusé ("+r.status+"). Essaie une vidéo plus courte (moins de 18 Mo).");
      return fetch(u,{method:'POST',headers:{'X-Goog-Upload-Offset':'0','X-Goog-Upload-Command':'upload, finalize'},body:f});
    }).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(apiErr(j,r));return j.file})})
    .then(function(file){
      var t0=Date.now();
      function poll(fl){
        if(fl.state==='ACTIVE')return {fileData:{mimeType:fl.mimeType||mime,fileUri:fl.uri}};
        if(fl.state==='FAILED')throw new Error('Gemini n\'a pas pu traiter la vidéo « '+f.name+' ».');
        if(Date.now()-t0>240000)throw new Error('Traitement de la vidéo trop long, réessaie plus tard.');
        status('Gemini prépare la vidéo « '+f.name+' »…');
        return new Promise(function(ok){setTimeout(ok,4000)}).then(function(){return fetch(GEM+'/v1beta/'+fl.name,{headers:{'x-goog-api-key':k}})}).then(function(r){return r.json()}).then(poll);
      }
      return poll(file);
    });
  }
  /* Garde-fou : au-delà de 10 s, on affiche la durée et le coût estimé et on demande confirmation avant tout envoi. */
  function vidAlert(){var n=+iaCfg().vidAlert;return n>0?n:10}
  function videoDuration(f){return new Promise(function(ok){
    var u=URL.createObjectURL(f),el=document.createElement('video'),end=false;
    function done(d){if(end)return;end=true;URL.revokeObjectURL(u);ok(d)}
    el.preload='metadata';el.muted=true;
    el.onloadedmetadata=function(){done(isFinite(el.duration)&&el.duration>0?el.duration:null)};
    el.onerror=function(){done(null)};
    setTimeout(function(){done(null)},8000);
    el.src=u;
  })}
  function videoGuard(files){
    return Promise.all(files.map(videoDuration)).then(function(ds){
      var long=ds.map(function(d,i){return {f:files[i],d:d}}).filter(function(x){return x.d===null||x.d>vidAlert()});
      if(!long.length)return true;
      var total=ds.reduce(function(a,d){return a+(d||0)},0),tokens=Math.round(total*300),cts=Math.max(0.1,Math.round(tokens/1e6*3*100*10)/10);
      var lines=long.map(function(x){return '- '+x.f.name+' : '+(x.d===null?'durée illisible':Math.round(x.d)+' s')});
      return confirm('Vidéo de plus de '+vidAlert()+' secondes :\n'+lines.join('\n')+'\n\nDurée totale lue : '+Math.round(total)+' s, soit environ '+tokens.toLocaleString('fr-FR')+' jetons.\nCoût estimé : moins de '+String(cts).replace('.',',')+' centime'+(cts>=2?'s':'')+' (hypothèse haute de 3 euros le million de jetons ; vérifie le tarif chez Google).\n\nEnvoyer quand même à Gemini ?');
    });
  }
  function videoPart(f,status){
    if(f.size<=INLINE_MAX){status('Préparation de « '+f.name+' »…');return fileB64(f).then(function(b){return {inlineData:{mimeType:f.type||'video/mp4',data:b}}})}
    return gemUpload(f,status);
  }

  /* ---------- Anonymisation ---------- */
  var IA_EXTRA='';
  function iaSetNames(x){IA_EXTRA=String(x||'')}
  function iaAccentRe(n){
    var M={a:'aàâä',e:'eéèêë',i:'iîï',o:'oôö',u:'uùûü',c:'cç',y:'yÿ',n:'nñ'};
    return n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').split('').map(function(ch){var l=ch.toLowerCase();return M[l]?'['+M[l]+M[l].toUpperCase()+']':ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');
  }
  function pseudo(t){
    t=String(t||'');
    var par=store.__role==='parent',coach=sport()==='coach',cab=sport()==='cabinet';
    var L=[[v('f-nom'),par?"le parent":(coach?"le coach":(cab?"le client":"l'athlète"))],[v('f-enfant'),"l'athlète"],[v('f-coach'),"l'entraîneur"]];
    IA_EXTRA.split(/[\n,;]+/).forEach(function(x){x=x.trim();if(x.length>=2)L.push([x,'[personne]'])});
    t=t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,'[email]').replace(/(?:\+?\d[\d .-]{7,}\d)/g,function(m){return /^\d{4}-\d{2}-\d{2}$/.test(m)||/^\d{1,2}[.-]\d{1,2}[.-]\d{4}$/.test(m)?m:'[numéro]'});
    L.forEach(function(p){
      var n=(p[0]||'').trim();if(!n)return;
      var parts=[n].concat(n.split(/\s+/).filter(function(w){return w.length>=3}));
      parts.forEach(function(w){try{t=t.replace(new RegExp(iaAccentRe(w),'gi'),p[1])}catch(e){}});
    });
    iaMasks().forEach(function(m){try{t=t.replace(m[0],m[1])}catch(e){}});
    return t;
  }
  /* Masques supplémentaires (5.12.120) : noms saisis dans le dossier (« ia-noms », une ligne ou une virgule par nom, « nom = remplacement » possible),
     équipe ou groupe, et noms de tous les autres dossiers de l'appli (nom complet, puis chaque partie de 3 lettres ou plus écrite avec une majuscule). */
  var IA_MCACHE={k:'',m:[]};
  function iaWordRe(w,cap){
    var M={a:'aàâä',e:'eéèêë',i:'iîï',o:'oôö',u:'uùûü',c:'cç',y:'yÿ',n:'nñ'},src=String(w).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),out='';
    for(var i=0;i<src.length;i++){var ch=src[i],l=ch.toLowerCase(),U=l.toUpperCase();
      if(/\s/.test(ch)){out+='\\s+';while(i+1<src.length&&/\s/.test(src[i+1]))i++;continue}
      if(ch==="'"||ch==='\u2019'){out+="['\u2019]";continue}
      if(l!==U||M[l]){var all=M[l]||l;out+='['+((cap&&i===0)?all.toUpperCase():all+all.toUpperCase())+']';continue}
      out+=ch.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')}
    return new RegExp('(?<![\\p{L}\\p{N}])'+out+'(?![\\p{L}\\p{N}])','gu');
  }
  function iaMasks(){
    var own=String(store['ia-noms']||''),eq=v('f-equipe'),cur='',others=[];
    try{cur=DB.current();var P=(DB.peek()||{}).players||{};Object.keys(P).forEach(function(id){if(id===cur)return;var d=(P[id]||{}).data||{};['f-nom','f-enfant'].forEach(function(k){var n=String(d[k]||'').trim();if(n.length>=2)others.push(n)})})}catch(e){}
    var key=own+'|'+eq+'|'+others.join(',');if(IA_MCACHE.k===key)return IA_MCACHE.m;
    var L=[];
    own.split(/[\n,;]+/).forEach(function(x){var q=x.split('='),n=(q[0]||'').trim(),r=(q[1]||'').trim()||'[personne]';if(n.length>=2)L.push([n,r,false])});
    if(eq&&eq.trim().length>=2)L.push([eq.trim(),'[groupe]',false]);
    var curN=(v('f-nom')||'').toLowerCase().split(/\s+/);
    others.forEach(function(n){L.push([n,'[personne]',false]);n.split(/\s+/).forEach(function(w){if(w.length>=3&&curN.indexOf(w.toLowerCase())<0)L.push([w,'[personne]',true])})});
    var seen={},m=[];L.sort(function(a,b){return b[0].length-a[0].length}).forEach(function(x){var k2=x[0].toLowerCase()+(x[2]?'^':'');if(seen[k2])return;seen[k2]=1;try{m.push([iaWordRe(x[0],x[2]),x[1]])}catch(e){}});
    IA_MCACHE={k:key,m:m};return m;
  }

  /* ---------- Aperçu avant chaque envoi à l'IA (5.12.120) : texte masqué une seconde fois, modifiable, envoi sur clic seulement ---------- */
  function iaPrevOn(){return iaCfg().preview!==false}
  function gEsc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function iaGate(who,system,parts){
    var sys=pseudo(system),P=(parts||[]).map(function(x){return x&&x.text!=null?{text:pseudo(x.text)}:x});
    if(!iaPrevOn())return Promise.resolve({system:sys,parts:P});
    return new Promise(function(ok,ko){
      var media=P.filter(function(x){return x&&x.text==null}).length,el=document.createElement('div');
      el.id='ia-gate';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Aperçu avant envoi');
      el.style.cssText='position:fixed;inset:0;z-index:10200;background:rgba(10,20,30,.55);display:flex;align-items:center;justify-content:center;padding:12px';
      var tx=P.map(function(x,i){return x&&x.text!=null?'<textarea data-gi="'+i+'" style="width:100%;box-sizing:border-box;min-height:180px;font:13px/1.45 ui-monospace,Menlo,monospace">'+gEsc(x.text)+'</textarea>':''}).join('');
      el.innerHTML='<div style="background:var(--surface,#fff);color:var(--text,#12202e);max-width:860px;width:100%;max-height:92vh;overflow:auto;border-radius:14px;padding:16px;box-shadow:0 8px 30px rgba(0,0,0,.35)"><h3 style="margin-top:0">Aperçu avant envoi à '+gEsc(who)+'</h3><p class="tm-mut" style="margin:4px 0 10px">Voici exactement ce qui part. Les noms connus sont déjà remplacés ; vérifie qu’il ne reste ni nom, ni lieu, ni détail qui identifie la personne. Tu peux corriger le texte avant d’envoyer.</p>'+(media?'<p class="box warn" style="margin:0 0 10px">'+media+' image(s) ou vidéo(s) jointe(s) : leur contenu ne peut pas être masqué.</p>':'')+tx+'<details style="margin-top:8px"><summary>Consigne envoyée avec le texte</summary><pre style="white-space:pre-wrap;font-size:12px">'+gEsc(sys)+'</pre></details><div class="actions" style="margin-top:12px"><button type="button" class="act" data-g="ok">Envoyer</button><button type="button" class="sec" data-g="no">Annuler</button></div></div>';
      function done(y){document.removeEventListener('keydown',kd,true);el.remove();if(!y){ko(new Error('Envoi annulé.'));return}
        $$('textarea[data-gi]',el).forEach(function(t){P[+t.dataset.gi]={text:pseudo(t.value)}});ok({system:sys,parts:P})}
      function kd(e){if(e.key==='Escape'){e.stopPropagation();done(false)}}
      el.addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(b)done(b.dataset.g==='ok')});
      document.addEventListener('keydown',kd,true);document.body.appendChild(el);var f=el.querySelector('[data-g=ok]');if(f)f.focus();
    });
  }

  /* ---------- Exports anonymes (5.12.120) : réglage de l'appareil ; documents HTML, PDF, impressions, noms de fichiers ---------- */
  var ANON_KEY='adnwin_anonexp';
  function anonOn(){try{return localStorage.getItem(ANON_KEY)==='1'}catch(e){return false}}
  function anonName(n){var t=pseudo(String(n||''));return t.replace(/l['\u2019]athl[eè]te|le client|le coach|le parent|l['\u2019]entra[iî]neur|\[personne\]|\[groupe\]|\[email\]|\[num[eé]ro\]/gi,'anonyme').replace(/(anonyme[\s_-]*){2,}/gi,'anonyme ')}
  function anonNode(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,ch=[];while((n=w.nextNode())){var pp=n.parentNode&&n.parentNode.nodeName;if(pp==='SCRIPT'||pp==='STYLE')continue;var nv=pseudo(n.nodeValue);if(nv!==n.nodeValue)ch.push([n,n.nodeValue,nv])}return ch}
  function anonHtml(h){
    var d=new DOMParser().parseFromString(String(h||''),'text/html'),ph=String(store['f-photo']||'');
    anonNode(d.documentElement).forEach(function(c){c[0].nodeValue=c[2]});
    d.querySelectorAll('[alt],[title],[aria-label],[placeholder],[value]').forEach(function(e){['alt','title','aria-label','placeholder','value'].forEach(function(a){if(e.hasAttribute(a))e.setAttribute(a,pseudo(e.getAttribute(a)))})});
    if(ph)d.querySelectorAll('img').forEach(function(i){if(i.getAttribute('src')===ph)i.remove()});
    return '<!DOCTYPE html>\n'+d.documentElement.outerHTML;
  }
  var anonPrint=null;
  window.addEventListener('beforeprint',function(){if(!anonOn())return;anonPrint={t:anonNode(document.body),i:[]};anonPrint.t.forEach(function(c){c[0].nodeValue=c[2]});var ph=String(store['f-photo']||'');if(ph)$$('img').forEach(function(i){if(i.getAttribute('src')===ph){anonPrint.i.push([i,i.style.visibility]);i.style.visibility='hidden'}})});
  window.addEventListener('afterprint',function(){if(!anonPrint)return;anonPrint.t.forEach(function(c){if(c[0].nodeValue===c[2])c[0].nodeValue=c[1]});anonPrint.i.forEach(function(x){x[0].style.visibility=x[1]});anonPrint=null});
  window.adnAnon={on:anonOn,html:function(h){return anonOn()?anonHtml(h):h},md:function(t){return anonOn()?pseudo(t):t},name:function(n){return anonOn()?anonName(n):n},set:function(b){try{localStorage.setItem(ANON_KEY,b?'1':'0')}catch(e){}anonBadge()}};
  function anonBadge(){var b=document.getElementById('anonBadge');if(!anonOn()){if(b)b.remove();return}if(b)return;b=document.createElement('a');b.id='anonBadge';b.href='#/reglages';b.textContent='Exports anonymes';b.title='Les documents exportés ou imprimés sont anonymisés. Réglages pour désactiver.';b.style.cssText='position:fixed;left:10px;bottom:84px;z-index:9000;background:#5b2a86;color:#fff;padding:6px 10px;border-radius:999px;font-size:12px;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,.25)';document.body.appendChild(b)}
  function anonSettings(){
    var host=document.querySelector('#v-reglages .settings-sections');if(!host||document.getElementById('conf-card'))return;
    var c=document.createElement('div');c.className='card';c.id='conf-card';
    c.innerHTML='<h3 style="margin-top:0">Confidentialité</h3><label class="chk"><input type="checkbox" id="anon-exp"> <span><b>Exports anonymes.</b> Documents HTML et PDF, impressions et noms de fichiers : noms des personnes (dossier, autres dossiers, noms à masquer du dossier), équipe, e-mails et numéros remplacés ; photo retirée. Les pages manuscrites du cahier ne peuvent pas être masquées. Réglage de cet appareil.</span></label><label class="chk ia-only" style="margin-top:8px"><input type="checkbox" id="ia-prev"> <span><b>Aperçu avant chaque envoi à l’IA.</b> Le texte, déjà masqué, s’affiche et se corrige avant de partir (Gemini ou Claude). Recommandé.</span></label>';
    host.parentNode.insertBefore(c,host);
    var a=c.querySelector('#anon-exp'),p=c.querySelector('#ia-prev');a.checked=anonOn();p.checked=iaPrevOn();
    a.onchange=function(){window.adnAnon.set(a.checked);$('#toolMsg').textContent=a.checked?'Exports anonymes activés.':'Exports anonymes désactivés.'};
    p.onchange=function(){var cf=iaCfg();cf.preview=p.checked;iaSave(cf)};
  }
  function htmlToText(h){
    var d=document.createElement('div');
    d.innerHTML=String(h||'').replace(/<\/(h3|h4|p|li|tr|div)>/g,'\n').replace(/<br\s*\/?>/g,'\n').replace(/<\/t[dh]>/g,' | ').replace(/<li>/g,'- ');
    return d.textContent.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  }
  function iaReady(p){
    if(!iaHas(p))return 'Ajoute une clé '+(p==='gem'?'Gemini':'Claude')+' dans Réglages pour activer cette fonction.';
    if(!on('ia-consent'))return "Coche d'abord l'accord de l'athlète (ou de son représentant légal) pour l'analyse par IA (profil de l'athlète, ou liste des tests).";
    if(navigator.onLine===false)return "Pas de connexion : l'IA n'est pas disponible hors ligne.";
    return '';
  }

  /* ---------- Rédaction du rapport ---------- */
  var lastRule='';
  var IA_SYS_RAPPORT=[
    "Tu es l'assistant de rédaction d'un préparateur mental certifié en biomécanique (pas médecin, pas entraîneur technique).",
    "Tu rédiges, en français, le rapport destiné à l'entraîneur (ou au prof) d'un athlète, à partir des données d'un bilan de terrain.",
    "Règles impératives :",
    "- N'invente aucune donnée, aucun chiffre, aucune source. Si une information manque, n'en parle pas ou signale qu'elle n'a pas été évaluée.",
    "- Aucun diagnostic médical, aucune correction technique du geste : formule des hypothèses à tester par l'entraîneur.",
    "- Toute douleur signalée ou déclenchée : recommander l'avis d'un professionnel de santé, sans interpréter la cause.",
    "- Distingue ce qui est mesuré, ce qui est observé et ce qui est déclaré par l'athlète ; si l'analyse vidéo contredit un test ou le ressenti, dis-le sans trancher.",
    "- Désigne toujours la personne par « l'athlète ». Ne mentionne jamais de score de confiance interne.",
    "- Ton professionnel, bienveillant et concret, phrases courtes, pas d'émoji, pas de jargon inutile. Une page environ.",
    "Structure, avec des titres commençant par « ## » et des listes commençant par « - » :",
    "## Contexte ; ## Ce que l'athlète sait déjà faire ; ## Comment il fonctionne ; ## Ce qui reste à travailler ; ## Analyse vidéo (seulement si des données vidéo existent) ; ## Regard, routine et focus (ou Focus en endurance) ; ## Pistes pour l'entraîneur (hypothèses à tester) ; ## Suivi ; ## Limites.",
    "Réponds uniquement avec le rapport."
  ].join('\n');
  var NOTES=[['acc-defaut',"Point technique signalé par l'entraîneur"],['acc-objectif',"Objectif de l'athlète"],['acc-fort',"Ce que l'athlète pense bien faire"],['acc-frein',"Ce qui le freine selon lui"],['foc-obs','Observations de la routine'],['end-q1','Pensées au début, au milieu, à la fin'],['end-q2','Ce qu\'il surveillait'],['end-q3','Moment de décrochage'],['end-q4','Discours interne dans le dur'],['visu-contraste','Contraste (observation)'],['visu-poursuite','Poursuite (observation)'],['vid-retenu','Ce que le coach retient de la vidéo'],['vid-verif','Points à vérifier en présentiel'],['vid-gem','Analyse vidéo brute (Gemini)']];
  function iaBilanTexte(){
    var s=sport(),L=[];
    L.push('Sport : '+(s?SPORTS[s].label+' (famille '+FAMILIES[SPORTS[s].fam].label.toLowerCase()+')':'non renseigné'));
    L.push("Destinataire : "+coachArt(s));
    L.push('\nSYNTHÈSE STRUCTURÉE PRODUITE PAR L\'OUTIL (règles fixes) :');
    L.push(htmlToText(lastRule.replace(/^[\s\S]*?<h4>/,'<h4>')));
    var n=NOTES.filter(function(x){return v(x[0]).trim()});
    if(n.length){L.push('\nNOTES DU PRATICIEN ET DONNÉES LIBRES :');n.forEach(function(x){L.push('['+x[1]+']\n'+v(x[0]).trim())})}
    return pseudo(L.join('\n'));
  }
  /* Appelée par render() : renvoie la version IA si elle est validée, sinon null */


  /* ---------- Interface : réglages ---------- */
  var setCard=document.createElement('div');setCard.className='card';setCard.style.marginTop='12px';setCard.id='ia-settings';
  var sel=document.getElementById('v-reglages').querySelector('.card');
  sel.parentNode.insertBefore(setCard,sel.nextElementSibling);
  function iaRenderSettings(){
    var c=iaCfg();
    var both=iaHas('gem')&&iaHas('cla');
    window.ADNReact.aISettings(setCard,{providers:[['gem','Clé Gemini (analyse vidéo)','À créer sur aistudio.google.com, dans un projet avec facturation activée : en formule gratuite, Google peut utiliser les contenus envoyés.'],['cla','Clé Claude (tests, profilage, rapports)','À créer sur console.anthropic.com. Claude ne lit pas les vidéos : il analyse les tests et les résultats et rédige les rapports.']].map(function(p){var x=c[p[0]]||{};return {id:p[0],title:p[1],help:p[2],hasKey:!!x.key,model:x.model||'',models:x.models||[]}}),both:both,preferred:c.redac||'cla',videoAlert:vidAlert(),videoName:iaHas('gem')?'Gemini ('+iaName('gem')+')':'Gemini (ajoute la clé)',textName:iaHas(redacProvider())?iaName(redacProvider()):'aucune clé'});
    var vi=$('#ia-vid');if(vi)vi.onchange=function(){var n=Math.round(+vi.value);var c=iaCfg();c.vidAlert=n>0?Math.min(n,600):10;iaSave(c);vi.value=c.vidAlert};
    $$('[data-ia-save]',setCard).forEach(function(b){b.onclick=function(){
      var p=b.dataset.iaSave,inp=$('#ia-key-'+p),k=inp.value.trim(),c=iaCfg();
      if(!k&&!(c[p]&&c[p].key)){$('#toolMsg').textContent='Colle d\'abord la clé.';return}
      if(k){c[p]={key:k};iaSave(c)}
      b.disabled=true;b.textContent='Test en cours…';
      listModels(p).then(function(l){var c2=iaCfg();c2[p].models=l;c2[p].model=(c2[p].model&&l.some(function(m){return m.id===c2[p].model}))?c2[p].model:pickDefault(p,l);iaSave(c2);iaRenderSettings();iaRefresh();$('#toolMsg').textContent='Clé '+(p==='gem'?'Gemini':'Claude')+' valide : '+l.length+' modèles disponibles.'})
      .catch(function(e){b.disabled=false;b.textContent='Enregistrer et tester';$('#toolMsg').textContent='Clé refusée : '+e.message});
    }});
    $$('[data-ia-del]',setCard).forEach(function(b){b.onclick=function(){var c=iaCfg();delete c[b.dataset.iaDel];iaSave(c);iaRenderSettings();iaRefresh();$('#toolMsg').textContent='Clé retirée de cet appareil.'}});
    $$('[data-ia-model]',setCard).forEach(function(s){s.onchange=function(){var c=iaCfg();c[s.dataset.iaModel].model=s.value;iaSave(c)}});
    var rd=$('#ia-redac');if(rd)$$('button',rd).forEach(function(b){b.onclick=function(){var c=iaCfg();c.redac=b.dataset.v;iaSave(c);iaRenderSettings();iaRefresh()}});
  }

  /* ---------- Interface : consentement dans le profil ---------- */
  var cons=document.createElement('label');cons.className='chk ia-only';cons.style.marginTop='14px';
  window.ADNReact.aIConsent(cons,{});
  var consSlot=document.getElementById('ia-consent-slot')||document.querySelector('#v-joueur .actions');if(consSlot){if(consSlot.classList.contains('actions'))consSlot.parentNode.insertBefore(cons,consSlot);else consSlot.appendChild(cons)}

  /* ---------- Interface : vidéo ---------- */
  var vCard=document.createElement('div');vCard.className='card ia-only';vCard.style.marginTop='14px';vCard.id='ia-video';
  window.ADNReact.aIVideo(vCard,{});
  var gemRaw=document.getElementById('vid-gem');gemRaw.parentNode.insertBefore(vCard,gemRaw.previousElementSibling);
  $('#ia-vid-go').onclick=function(){
    var st=$('#ia-vid-status'),why=iaReady('gem');if(why){st.textContent=why;return}
    var files=[].slice.call($('#ia-vid-files').files||[]);if(!files.length){st.textContent='Choisis au moins une vidéo.';return}
    var btn=this;btn.disabled=true;
    var status=function(t){st.textContent=t};
    var parts=[];
    videoGuard(files).then(function(go){
      if(!go)throw {cancel:true};
      return files.reduce(function(p,f){return p.then(function(){return videoPart(f,status).then(function(x){parts.push(x)})})},Promise.resolve());
    })
    .then(function(){
      status('Analyse en cours par Gemini (peut prendre une à deux minutes)…');
      var angles=[['vid-face','face'],['vid-cote','côté'],['vid-dos','dos']].filter(function(x){return on(x[0])}).map(function(x){return x[1]});
      var intro='Vidéos fournies : '+files.length+' fichier(s)'+(angles.length?' ; angles indiqués par le praticien : '+angles.join(', '):'')+(v('vid-vitesse')?' ; vitesse : '+optText('vid-vitesse').toLowerCase():'')+'.\n\n'+gemData();
      parts.push({text:pseudo(intro)});
      return gemGenerate($('#gem-prompt').value,parts);
    }).then(function(t){
      var ta=$('#vid-gem');ta.value=t;store['vid-gem']=t;saveStore();render();
      status('Analyse reçue et enregistrée dans « Retour brut du Gem ». Relis-la, puis complète « Ce que je retiens ».');
      $('#toolMsg').textContent='Analyse vidéo reçue.';
    }).catch(function(e){status(e&&e.cancel?'Envoi annulé : aucune vidéo n\'a été transmise.':'Échec : '+e.message)}).then(function(){btn.disabled=false});
  };

  /* ---------- Interface : rapport ---------- */
  var rCard=document.createElement('div');rCard.className='card no-print ia-only';rCard.id='ia-rapport-card';rCard.style.marginBottom='14px';
  window.ADNReact.aIReport(rCard,{});
  var rapDoc=document.getElementById('rapport');rapDoc.parentNode.insertBefore(rCard,rapDoc.previousElementSibling);
  function redacProvider(){var c=iaCfg();var p=c.redac||'cla';if(!iaHas(p))p=iaHas('cla')?'cla':(iaHas('gem')?'gem':p);return p}
  function iaName(p){var x=iaCfg()[p]||{},m=(x.models||[]).filter(function(y){return y.id===x.model})[0];return m?m.label:(x.model||(p==='gem'?'Gemini':'Claude'))}
  function iaOther(p){var o=p==='gem'?'cla':'gem';return iaHas(o)?o:''}
  function iaGen(p,system,text){return p==='gem'?gemGenerate(system,[{text:text}]):claGenerate(system,text)}
    function iaCompareBox(box,o,text,onUse){box.hidden=false;function close(){box.hidden=true;window.ADNReact.release(box);box.replaceChildren()}window.ADNReact.aIComparison(box,{provider:iaName(o),text:text,onUse:function(){onUse(text);close()},onClose:close})}

  $('#ia-rap-go').onclick=function(){
    var st=$('#ia-rap-status'),p=redacProvider(),why=iaReady(p);if(why){st.textContent=why;return}
    if(v('ia-rapport').trim()&&!confirm('Remplacer le texte actuel par une nouvelle rédaction ?'))return;
    var btn=this;btn.disabled=true;st.textContent='Rédaction en cours avec '+iaName(p)+'…';
    var txt=iaBilanTexte();
    (p==='gem'?gemGenerate(IA_SYS_RAPPORT,[{text:txt}]):claGenerate(IA_SYS_RAPPORT,txt)).then(function(t){
      var ta=$('#ia-rapport');ta.value=t;store['ia-rapport']=t;store['ia-rapport-ok']=false;$('#ia-rapport-ok').checked=false;saveStore();render();
      st.textContent='Brouillon reçu ('+iaName(p)+'). Relis-le, corrige si besoin, puis coche la case pour l\'utiliser.';
    }).catch(function(e){st.textContent='Échec : '+e.message}).then(function(){btn.disabled=false});
  };
  $('#ia-rap-cmp').onclick=function(){
    var st=$('#ia-rap-status'),o=iaOther(redacProvider());if(!o)return;
    var why=iaReady(o);if(why){st.textContent=why;return}
    var btn=this;btn.disabled=true;st.textContent='Comparaison en cours avec '+iaName(o)+'…';
    iaGen(o,IA_SYS_RAPPORT,iaBilanTexte()).then(function(t){
      st.textContent='';
      iaCompareBox($('#ia-rap-cmpout'),o,t,function(txt){
        if(v('ia-rapport').trim()&&!confirm('Remplacer le texte actuel par celui de '+iaName(o)+' ?'))return;
        var ta=$('#ia-rapport');ta.value=txt;store['ia-rapport']=txt;store['ia-rapport-ok']=false;$('#ia-rapport-ok').checked=false;saveStore();render();
        st.textContent='Texte de '+iaName(o)+' retenu. Relis-le, corrige si besoin, puis coche la case pour l\'utiliser.';
      });
    }).catch(function(e){st.textContent='Échec : '+e.message}).then(function(){btn.disabled=false});
  };

  /* ---------- État des boutons ---------- */
  function iaRefresh(){
    var g=iaHas('gem'),p=redacProvider(),any=g||iaHas('cla');
    $('#ia-vid-go').textContent=g?'Analyser avec '+iaName('gem'):'Ajoute une clé Gemini dans Réglages';
    $('#ia-rap-go').textContent=any?'Rédiger avec '+iaName(p):'Ajoute une clé IA dans Réglages';
    var o=any?iaOther(p):'',cb=$('#ia-rap-cmp');cb.hidden=!o;if(o)cb.textContent='Comparer avec '+iaName(o);
    /* Sans clé, les fonctions IA sont masquées partout (classe body.no-ia, éléments .ia-only) ; la vidéo demande Gemini ;
       la carte du rapport reste visible si un texte y est déjà écrit (il peut être rédigé à la main). */
    document.body.classList.toggle('no-ia',!any);
    var vc=document.getElementById('ia-video');if(vc)vc.classList.toggle('ia-off',!g);
    var rt=document.getElementById('ia-rapport'),rc=document.getElementById('ia-rapport-card');if(rc)rc.classList.toggle('ia-keep',!!(rt&&rt.value.trim()));
  }
  iaRenderSettings();iaRefresh();anonSettings();anonBadge();
  window.addEventListener('hashchange',function(){setTimeout(function(){iaRefresh();anonSettings();anonBadge()},80)});

