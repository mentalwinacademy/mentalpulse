(function(){
  /* ---------- Accès des coachs accompagnés (page « Accès et abonnements ») ----------
     Darius crée un lien personnel par coach accompagné (page /superv/, voir functions/api/sup/[op].js), le suspend, le réactive, fixe une expiration,
     change le niveau (fiche | complet), génère un nouveau lien ou le supprime. Le serveur ne garde que l'empreinte du code : le lien complet
     n'est montré qu'à la création ou au renouvellement. Le secret d'administrateur (variable SUP_ADMIN du projet Cloudflare Pages) reste sur
     l'appareil (localStorage `adnwin_supadmin`), hors des sauvegardes et des exports, jamais envoyé ailleurs que vers /api/sup/admin. */
  var SK='adnwin_supadmin',card=document.createElement('div'),items=null,note='',fresh=null,busy=false,pick=null,openK=null,form=false,draft={},fieldErrors={},follow={},leaveFrom=location.hash;
  try{follow=JSON.parse(localStorage.getItem('adnwin_suividrafts')||'{}')||{}}catch(e){}
  if(!follow||typeof follow!=='object'||Array.isArray(follow))follow={};
  card.id='acces-card';
  (function(){var a=document.getElementById('sup-adm');if(a)a.appendChild(card)})();
  function sec(){try{return localStorage.getItem(SK)||''}catch(e){return ''}}
  function setSec(v){try{if(v)localStorage.setItem(SK,v);else localStorage.removeItem(SK)}catch(e){}}
  function api(body){
    return fetch('/api/sup/admin',{method:'POST',headers:{'Content-Type':'application/json','X-Admin':sec()},body:JSON.stringify(body),cache:'no-store'}).then(function(r){
      return r.json().catch(function(){throw Object.assign(new Error('Réponse illisible.'),{uncertain:true})}).then(function(j){if(r.status===401)throw new Error('Secret refusé.');if(r.status===503&&j.e!=='stripe')throw new Error('Service indisponible ou configuration incomplète. Réessaie, puis consulte l’aide technique ci-dessous si nécessaire.');if(r.status===429)throw new Error('Trop de demandes, réessaie dans quelques minutes.');if(j.e==='stripe')throw new Error(r.status===503?'Stripe n\'est pas encore configuré (variables STRIPE_KEY et STRIPE_PRICE sur Cloudflare).':'Stripe a refusé la demande'+(j.m?' : '+j.m:'')+'.');if(j.e==='deja')throw new Error('Cet abonnement est déjà actif.');if(!r.ok)throw new Error('Erreur ('+(j.e||r.status)+').');return j}).catch(function(error){
        error.uncertain=Boolean(error.uncertain||r.status>=500);
        throw error;
      });
    },function(error){
      error.uncertain=true;
      throw error;
    });
  }
  /* 5.12.189 : certificats d'un coach accompagné : Darius les consulte, les vérifie auprès de France Compétences et marque « Vérifié » ou « Non vérifié » (formation non reconnue) ; les athlètes du coach voient ce statut */
  var CERT={k:null,nom:'',items:null,msg:'',txt:''};
  function certE(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function certFd(t){return t?new Date(t).toLocaleDateString('fr-FR'):''}
  function certPanel(){
    var o=document.getElementById('cert-panel');
    if(!CERT.k){if(o)o.remove();return}
    if(!o){o=document.createElement('div');o.id='cert-panel';o.setAttribute('role','dialog');o.setAttribute('aria-label','Certificats du coach');o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px';document.body.appendChild(o)}
    var h='<div class="card" style="background:var(--bg,#fff);max-width:640px;width:100%;padding:16px"><h3 style="margin-top:0">Certificats de '+certE(CERT.nom)+'</h3>';
    if(!CERT.items)h+='<p class="tm-mut">Lecture…</p>';
    else if(!CERT.items.length)h+='<p class="tm-mut">Aucun certificat déposé pour le moment.</p>';
    else h+=CERT.items.map(function(c){
      var st=c.st===1?'<b>Vérifié</b> le '+certFd(c.vu)+(c.rn?' · '+certE(c.rn):''):c.st===2?'<b>Non vérifié</b> (traité le '+certFd(c.vu)+')':'À vérifier';
      return '<div style="border-top:1px solid var(--line,#dde);padding:8px 0"><b>'+certE(c.t)+'</b><br><small class="tm-mut">'+certE(c.o)+' · obtenu le '+certE(c.d)+' · déposé le '+certFd(c.at)+'</small><br><span>'+st+'</span>'
        +'<div class="actions" style="flex-wrap:wrap;margin-top:6px"><button type="button" class="sec" data-cert="view" data-n="'+c.n+'">Ouvrir le fichier</button><button type="button" class="sec" data-cert="prep" data-n="'+c.n+'" title="Copie une consigne à coller dans Claude : il cherche la certification dans le registre de France Compétences. Le fichier n’est pas envoyé.">Préparer la vérification</button>'
        +'<button type="button" class="act" data-cert="ok" data-n="'+c.n+'">Vérifié</button><button type="button" class="sec" data-cert="no" data-n="'+c.n+'">Non vérifié</button>'
        +(c.st?'<button type="button" class="sec" data-cert="reset" data-n="'+c.n+'">À vérifier de nouveau</button>':'')
        +'<button type="button" class="sec" data-cert="del" data-n="'+c.n+'">Supprimer</button></div></div>'}).join('');
    h+='<p class="tm-mut" style="font-size:.85rem">« Vérifié » : tu as retrouvé la certification sur France Compétences. « Non vérifié » : tu n’as pas pu la vérifier (formation non reconnue, introuvable). Ses athlètes voient le statut, jamais ton commentaire interne sauf la référence que tu saisis.</p>'
      +(CERT.msg?'<p class="tm-hint" role="status">'+certE(CERT.msg)+'</p>':'')+(CERT.txt?'<textarea readonly rows="8" style="width:100%" aria-label="Consigne à copier">'+certE(CERT.txt)+'</textarea>':'')+'<div class="actions"><button type="button" class="sec" data-cert="close">Fermer</button></div></div>';
    o.innerHTML=h}
  function certLoad(){return api({act:'glist',k:CERT.k}).then(function(j){CERT.items=j.items||[]}).catch(function(e){CERT.items=[];CERT.msg=e.message}).then(certPanel)}
  function certOpen(r){CERT={k:r.k,nom:r.nom,items:null,msg:'',txt:''};certPanel();certLoad()}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-cert]');if(!b||!CERT.k)return;var a=b.dataset.cert,n=Number(b.dataset.n);
    if(a==='close'){CERT.k=null;certPanel();return}
    var upd=function(p,msg){CERT.msg='…';certPanel();p.then(function(j){CERT.items=j.items||CERT.items;CERT.msg=msg;certPanel();return api({act:'list'}).then(function(l){items=l.items||items;render()})}).catch(function(e){CERT.msg=e.message;certPanel()})};
    if(a==='view'){api({act:'gget',k:CERT.k,n:n}).then(function(j){var bin=atob(j.f),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);window.open(URL.createObjectURL(new Blob([u],{type:j.mime})),'_blank')}).catch(function(e){CERT.msg=e.message;certPanel()});return}
    if(a==='prep'){var c0=(CERT.items||[]).filter(function(x){return x.n===n})[0];if(!c0)return;
      var tx='Vérifie dans le registre de France Compétences (répertoire national des certifications professionnelles RNCP et répertoire spécifique RS) la certification suivante, déclarée par un coach que j’accompagne.\n\nCoach : '+CERT.nom+'\nIntitulé déclaré : '+c0.t+'\nOrganisme déclaré : '+c0.o+'\nDate d’obtention déclarée : '+c0.d+'\n\nCherche sur francecompetences.fr (et le site de l’organisme si utile). Réponds en quelques lignes, avec les sources : 1) la certification existe-t-elle (numéro RNCP ou RS, intitulé officiel, niveau) ; 2) l’organisme certificateur correspond-il à celui déclaré ; 3) était-elle enregistrée et valide à la date d’obtention déclarée ; 4) ce que tu n’as pas pu vérifier. Tu ne peux pas confirmer que cette personne détient le titre : dis-le, ne conclus pas à l’authenticité du document.';
      CERT.txt=tx;CERT.msg='Consigne prête : colle-la dans Claude.';
      try{navigator.clipboard.writeText(tx).then(function(){CERT.msg='Consigne copiée : colle-la dans Claude.';certPanel()},function(){certPanel()})}catch(e){}certPanel();return}
    if(a==='ok'){var rn=prompt('Référence France Compétences (RNCP ou RS), facultatif :','');if(rn===null)return;upd(api({act:'gvu',k:CERT.k,n:n,rn:String(rn).trim()}),'Marqué « Vérifié ».');return}
    if(a==='no'){upd(api({act:'gvu',k:CERT.k,n:n,st:2}),'Marqué « Non vérifié ».');return}
    if(a==='reset'){upd(api({act:'gvu',k:CERT.k,n:n,vu:false}),'Remis à vérifier.');return}
    if(a==='del'){if(!confirm('Supprimer ce certificat ?'))return;upd(api({act:'gdel',k:CERT.k,n:n}),'Certificat supprimé.')}});
  function link(code,key){return location.origin+'/superv/#'+code+(key?'~'+key:'')}
  /* 5.12.79 : le lien complet est gardé sur les appareils de Darius (entrée « L:<accès> » du même trousseau que les clés, donc dans le coffre synchronisé chiffré), jamais sur le serveur, pour pouvoir le renvoyer tel quel */
  /* enregistrer le lien d'un accès créé avant 5.12.79 (retrouvé dans un mail envoyé) : vérifié localement, l'empreinte du code doit être celle de l'accès */
  function saveLink(r){
    var t=prompt('Colle le lien de '+r.nom+' (par exemple depuis le mail que tu lui as envoyé) :','');if(t===null)return;t=String(t).trim();
    var m=t.match(/#([^~\s]+)(?:~([^\s]+))?/);if(!m){alert('Ce n’est pas un lien d’accès (il doit contenir « /superv/# »).');return}
    crypto.subtle.digest('SHA-256',new TextEncoder().encode(m[1])).then(function(b){var h=Array.prototype.map.call(new Uint8Array(b),function(x){return x.toString(16).padStart(2,'0')}).join('');
      if(h!==r.k){alert('Ce lien n’est pas celui de '+r.nom+' (ou il a été remplacé par un nouveau lien). Rien n’est enregistré.');return}
      var km=keys();if(m[2]&&km[r.k]&&km[r.k]!==m[2]){alert('La clé de ce lien ne correspond pas à celle gardée sur cet appareil. Rien n’est enregistré.');return}
      km['L:'+r.k]=m[1];if(m[2]&&!km[r.k])km[r.k]=m[2];setKeys(km);note='Lien de '+r.nom+' enregistré : tu peux le renvoyer quand tu veux.';render();afRedraw()})}
  function codeOf(k){return keys()['L:'+k]||''}
  function linkOf(k){var c=codeOf(k);return c?link(c,keys()[k]):''}
  /* clés de chiffrement des retours : une par accès, générée ici, gardée sur cet appareil (hors sauvegardes), mise dans le lien après « ~ » ; le serveur ne la connaît pas */
  var KK='adnwin_supkeys';
  function keys(){try{return JSON.parse(localStorage.getItem(KK)||'{}')||{}}catch(e){return {}}}
  function setKeys(m){try{localStorage.setItem(KK,JSON.stringify(m))}catch(e){}setTimeout(vpush,300)}
  /* Coffre synchronisé : les clés sont chiffrées ici avec un mot de passe de synchronisation (PBKDF2 + AES-GCM) puis déposées sur le serveur, qui ne peut pas les lire ; un autre appareil les retrouve avec le même mot de passe. */
  var VP='adnwin_supvp',VA='adnwin_supvault_at',VBUSY=false;
  function lsg(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
  function lss(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch(e){}}
  function vder(pw,salt){return crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
  function vpush(){
    var pw=lsg(VP),km=keys();if(!pw||VBUSY||!sec()||!Object.keys(km).length)return Promise.resolve();
    VBUSY=true;var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
    return vder(pw,salt).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(km)))}).then(function(ct){
      return api({act:'vput',base:+lsg(VA)||0,d:{salt:b64u(salt),iv:b64u(iv),ct:b64u(ct)}})}).then(function(j){if(j&&j.at)lss(VA,String(j.at))}).catch(function(){}).then(function(){VBUSY=false})}
  var VST='';
  function vsync(pw0){
    if(!sec()||VBUSY)return Promise.resolve();
    return api({act:'vget'}).then(function(j){
      var km=keys(),have=Object.keys(km).length;
      if(!j||!j.ok)return;
      if(j.none){VST=lsg(VP)?'on':(have?'create':'nokeys');render();return}
      var pw=pw0||lsg(VP);
      if(!pw){VST='enter';render();return}
      var d=j.d;
      return vder(pw,unb64u(d.salt)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64u(d.iv)},k,unb64u(d.ct))}).then(function(pt){
        var rm=JSON.parse(new TextDecoder().decode(pt)),cur=keys(),add=0,extra=false;
        Object.keys(rm).forEach(function(h){if(!cur[h]){cur[h]=rm[h];add++}});
        Object.keys(cur).forEach(function(h){if(!rm[h])extra=true});
        try{localStorage.setItem(KK,JSON.stringify(cur))}catch(e){}
        lss(VP,pw);lss(VA,String(j.at));VST='on';
        note=add?add+' clé'+(add>1?'s':'')+' retrouvée'+(add>1?'s':'')+' sur cet appareil.':'Synchronisation des clés activée.';render();
        if(extra)return vpush()
      },function(){lss(VP,'');VST='enter';note='Mot de passe de synchronisation incorrect : les clés n\'ont pas été reprises.';render()})
    }).catch(function(){})}
  function vgo(){
    var a=document.getElementById('ac-vpw'),c=document.getElementById('ac-vpw2'),p1=a?a.value:'',p2=c?c.value:'';
    if(!p1){note='Saisis le mot de passe de synchronisation.';render();return}
    if(VST==='create'){
      if(p1.length<6){note='Choisis au moins 6 caractères.';render();return}
      if(p1!==p2){note='Les deux mots de passe ne correspondent pas.';render();return}
      lss(VP,p1);VST='on';note='Synchronisation des clés activée.';render();vpush();return}
    vsync(p1)}
  function b64u(buf){var a=new Uint8Array(buf),t='';for(var i=0;i<a.length;i++)t+=String.fromCharCode(a[i]);return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function unb64u(t){t=String(t).replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';var s=atob(t),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
  function newKey(){return b64u(crypto.getRandomValues(new Uint8Array(32)))}
  function decr(key,d){return crypto.subtle.importKey('raw',unb64u(key),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64u(d.iv)},k,unb64u(d.ct))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))})}
  function encr(key,obj){var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.importKey('raw',unb64u(key),'AES-GCM',false,['encrypt']).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(obj)))}).then(function(ct){return {iv:b64u(iv),ct:b64u(ct)}})}
  /* Documents déposés pour un coach accompagné (trame + 20 retours de problématique) : chiffrés ici avec la clé du lien, le serveur ne lit jamais le contenu (voir [op].js, sup:d:) */
  var DOCS={k:'',busy:false,items:[],err:''},DOCMAXB=500000,FIXED=['trame','bilan','exemple'],SLOTS=FIXED.concat(Array.apply(null,Array(20)).map(function(_,i){return 'p'+(i<9?'0':'')+(i+1)}));
  /* 5.12.136 (demande de Darius) : ouverture des outils proposés par les skills. Les documents produits par analyse-trame-supervise / analyse-problematique-supervise
     portent une étiquette invisible (balise script de type application/json, id « adnwin-outils », contenu {"ouvrir":[...],"option":[...]}) (ou les lignes « ADNWIN-OUTILS : … » et
     « ADNWIN-OPTION : … » du tableau de bord). Au dépôt (document du coach ou tableau de bord), l'appli compare à son accès et propose d'ouvrir d'un clic ce qui manque ;
     rien ne s'ouvre sans ce clic, rien ne se ferme. */
  var OUV=null;
  function ouvParse(txt){txt=String(txt||'');var o={ouvrir:[],option:[]},m=/<script[^>]*id=["']adnwin-outils["'][^>]*>([\s\S]*?)<\/script>/i.exec(txt);
    function ids(x){return String(x||'').split(/[\s,;]+/).map(function(y){return y.trim().replace(/\.md$/i,'')}).filter(function(y){return /^[a-z][a-z0-9]{1,40}$/i.test(y)})}
    if(m){try{var j=JSON.parse(m[1]);o.ouvrir=(j.ouvrir||[]).map(String);o.option=(j.option||[]).map(String)}catch(e){}}
    else{var a=/ADNWIN-OUTILS\s*:\s*([^\n<]+)/i.exec(txt),b=/ADNWIN-OPTION\s*:\s*([^\n<]+)/i.exec(txt);if(a)o.ouvrir=ids(a[1]);if(b)o.option=ids(b[1])}
    var seen={};o.ouvrir=o.ouvrir.filter(function(x){return seen[x]?false:(seen[x]=1)});o.option=o.option.filter(function(x){return seen[x]?false:(seen[x]=1)});return o}
  function ouvSet(k,txt,from){var r=(items||[]).filter(function(x){return x.k===k})[0];if(!r)return false;var o=ouvParse(txt);if(!o.ouvrir.length&&!o.option.length)return false;
    var c=cands(r.offre||'super',r.csp===true),allowed=Array.isArray(r.tests)?r.tests:c;
    function st(id){if(!TM.tests[id]&&c.indexOf(id)<0&&!/^outil/.test(id))return 'inconnu';if(c.indexOf(id)<0)return 'non';return allowed.indexOf(id)>-1?'ouvert':'todo'}
    OUV={k:k,from:String(from||'').slice(0,120),done:false,list:o.ouvrir.map(function(id){return {id:id,opt:false}}).concat(o.option.map(function(id){return {id:id,opt:true}})).map(function(x){x.st=st(x.id);x.name=x.st==='inconnu'?x.id:tname(x.id);return x})};return true}
  function ouvView(k){if(!OUV||OUV.k!==k)return null;var L=OUV.list;return {from:OUV.from,done:OUV.done,todo:L.filter(function(x){return x.st==='todo'}).map(function(x){return {id:x.id,name:x.name,opt:x.opt}}),open:L.filter(function(x){return x.st==='ouvert'}).map(function(x){return {id:x.id,name:x.name,opt:x.opt}}),unknown:L.filter(function(x){return x.st==='inconnu'||x.st==='non'}).map(function(x){return {id:x.id,name:x.name,why:x.st==='non'?'non disponible pour ce type d’accès':'inconnu dans cette version de l’appli'}})}}
  function docsOrd(a,b){var x=a.o==null?1e6+(+a.s.slice(1)||0):a.o,y=b.o==null?1e6+(+b.s.slice(1)||0):b.o;return x-y}
  function docsShape(list,key){return Promise.all((list||[]).map(function(d){return (key?decr(key,d.m):Promise.reject()).then(function(m){return {s:d.s,at:d.at,title:String(m&&m.titre||'Document'),o:typeof (m&&m.o)==='number'?m.o:null}},function(){return {s:d.s,at:d.at,title:'Document (titre illisible sur cet appareil)',o:null}})})).then(function(a){return a.sort(docsOrd)})}
  function docsLoad(k){DOCS={k:k,busy:true,items:[],err:''};render();return api({act:'dlist',k:k}).then(function(j){return docsShape(j.items,keys()[k])}).then(function(it){if(DOCS.k===k)DOCS.items=it}).catch(function(e){if(DOCS.k===k)DOCS.err=e.message}).then(function(){if(DOCS.k===k)DOCS.busy=false;render()})}
  function docsApply(k,p){DOCS.busy=true;DOCS.err='';render();return p.then(function(j){return docsShape(j.items,keys()[k])}).then(function(it){if(DOCS.k===k)DOCS.items=it}).catch(function(e){DOCS.err=e.message}).then(function(){DOCS.busy=false;render()})}
  function docsReorder(k,l){var key=keys()[k];if(!key)return;
    docsApply(k,l.reduce(function(p,d,n){return d.o===n?p:p.then(function(){return encr(key,{titre:d.title,o:n}).then(function(m){return api({act:'dmeta',k:k,s:d.s,m:m})})})},Promise.resolve({items:[]})).then(function(){return api({act:'dlist',k:k})}))}
  function docsDrop(k,from,to,after){var l=DOCS.items.filter(function(d){return FIXED.indexOf(d.s)<0}),i=l.findIndex(function(d){return d.s===from}),j=l.findIndex(function(d){return d.s===to});if(i<0||j<0||from===to)return;var x=l.splice(i,1)[0];j=l.findIndex(function(d){return d.s===to});l.splice(after?j+1:j,0,x);docsReorder(k,l)}
  function docsPut(k,s,file){var key=keys()[k];if(!key){DOCS.err='Génère d’abord un nouveau lien pour ce coach accompagné (clé de chiffrement absente sur cet appareil).';render();return}
    if(file.size>DOCMAXB){DOCS.err='Fichier trop lourd (500 Ko maximum).';render();return}
    var used={};DOCS.items.forEach(function(d){used[d.s]=1});if(s==='auto'){s=SLOTS.filter(function(x){return FIXED.indexOf(x)<0&&!used[x]})[0];if(!s){DOCS.err='Les 20 emplacements sont pleins : remplace ou supprime un retour.';render();return}}
    docsApply(k,new Promise(function(ok,ko){var fr=new FileReader();fr.onload=function(){ok(String(fr.result||''))};fr.onerror=function(){ko(new Error('Lecture du fichier impossible.'))};fr.readAsText(file)}).then(function(html){
      var m=/<title[^>]*>([^<]{1,120})<\/title>/i.exec(html),titre=((m&&m[1].trim())||file.name.replace(/\.[a-z]+$/i,'')||'Document').slice(0,120);
      var ex=DOCS.items.filter(function(d){return d.s===s})[0],o=ex&&ex.o!=null?ex.o:DOCS.items.reduce(function(n,d){return Math.max(n,d.o==null?0:d.o+1,DOCS.items.indexOf(d)+1)},0);
      return Promise.all([encr(key,{titre:titre,o:o}),encr(key,{titre:titre,html:html})]).then(function(r){if(r[1].ct.length>900000)throw new Error('Fichier trop lourd après chiffrement.');return api({act:'dput',k:k,s:s,m:r[0],d:r[1]})}).then(function(j){ouvSet(k,html,titre);return j})}))}
  /* Tableau de bord praticien d'un coach accompagné : rangé dans SON dossier sur cet appareil (store.__tdbSup = {title,html,at}), jamais envoyé au serveur ni au coach accompagné. */
  var TDBMAX=300000;
  /* photo du dossier de la personne (même nom), seulement si elle est valide */
  function accessPhoto(r){try{var pid=r.par?findParent(r.nom):findDossier(r.nom,(r.offre||'super')==='athlete'),p=pid&&DB.peek&&DB.peek().players[pid],ph=p&&p.data&&p.data['f-photo'];return typeof tmPhotoOk==='function'&&tmPhotoOk(ph)?ph:''}catch(e){return ''}}
  function tdbData(k){var r=(items||[]).filter(function(x){return x.k===k})[0];if(!r)return null;var pid=findDossier(r.nom,(r.offre||'super')==='athlete');var p=pid&&DB.peek&&DB.peek().players[pid];return p&&p.data?p.data:null}
  function tdbInfo(k){var d=tdbData(k),t=d&&d.__tdbSup;return t&&t.html?{title:String(t.title||'Tableau de bord'),date:fd(t.at)}:null}
  function tdbPut(k,file){
    var d=tdbData(k);if(!d){DOCS.err='Dossier du coach accompagné introuvable sur cet appareil.';render();return}
    if(file.size>TDBMAX){DOCS.err='Fichier trop lourd (300 Ko maximum).';render();return}
    var fr=new FileReader();fr.onload=function(){var html=String(fr.result||''),m=/<title[^>]*>([^<]{1,120})<\/title>/i.exec(html);
      d.__tdbSup={title:((m&&m[1].trim())||file.name.replace(/\.[a-z]+$/i,'')||'Tableau de bord').slice(0,120),html:html,at:new Date().toISOString()};DB.touch();DOCS.err='';ouvSet(k,html,d.__tdbSup.title);render()};
    fr.onerror=function(){DOCS.err='Lecture du fichier impossible.';render()};fr.readAsText(file)}
  function tdbOpen(k){var d=tdbData(k),t=d&&d.__tdbSup;if(t&&t.html)showDoc(t.title,t.html)}
  /* Ouvre un document déposé (récupéré chiffré, déchiffré ici avec la clé de cet appareil) pour le consulter en séance, sans passer par un fichier. */
  function docsOpen(k,s){var key=keys()[k];if(!key){DOCS.err='Clé de chiffrement absente sur cet appareil : génère un nouveau lien pour ce coach accompagné.';render();return}
    DOCS.err='';DOCS.busy=true;render();
    api({act:'dget',k:k,s:s}).then(function(j){return decr(key,j.d)}).then(function(o){DOCS.busy=false;render();if(o.pdf)showPdf(String(o.titre||'Document'),o.pdf,function(){pdfBlobOpen(o.pdf)});else showDoc(String(o.titre||'Document'),String(o.html||''))}).catch(function(e){DOCS.busy=false;DOCS.err=e&&e.message?e.message:'Ouverture impossible.';render()})}
  function showDoc(title,html){
    var t={title:title,html:html};
    var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:10000;background:var(--bg,#fff);display:flex;flex-direction:column';
    var bar=document.createElement('div');bar.style.cssText='padding:8px 12px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line,#ccc)';
    var bt=document.createElement('button');bt.type='button';bt.className='sec';bt.textContent='Fermer';bt.onclick=function(){o.remove()};
    var tt=document.createElement('strong');tt.textContent=t.title;bar.appendChild(bt);bar.appendChild(tt);
    var f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-modals');f.setAttribute('title',t.title);f.style.cssText='flex:1;border:0;background:#fff';f.srcdoc=String(t.html);
    o.appendChild(bar);o.appendChild(f);document.body.appendChild(o)}
  /* 5.12.174 : lecture d'un PDF déposé, à l'écran, sans fichier (pdf.js servi par /superv/pdfjs/, mis en cache hors ligne par le service worker). */
  function showPdf(title,b64,dl){
    var o=document.createElement('div');o.id='adn-pdfv';o.style.cssText='position:fixed;inset:0;z-index:10000;background:var(--bg,#fff);display:flex;flex-direction:column';
    var bar=document.createElement('div');bar.style.cssText='padding:8px 12px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line,#ccc)';
    var bt=document.createElement('button');bt.type='button';bt.className='sec';bt.textContent='Fermer';bt.onclick=function(){o.remove()};
    var tt=document.createElement('strong');tt.textContent=title;tt.style.flex='1';bar.appendChild(bt);bar.appendChild(tt);
    if(dl){var bd=document.createElement('button');bd.type='button';bd.className='sec';bd.textContent='Télécharger';bd.onclick=dl;bar.appendChild(bd)}
    var sc=document.createElement('div');sc.style.cssText='flex:1;overflow:auto;padding:12px;background:#eee';var wrap=document.createElement('div');wrap.id='adn-pdfv-pages';wrap.style.cssText='max-width:900px;margin:0 auto';
    var st=document.createElement('p');st.id='adn-pdfv-st';st.textContent='Chargement du PDF…';wrap.appendChild(st);sc.appendChild(wrap);o.appendChild(bar);o.appendChild(sc);document.body.appendChild(o);
    function fail(){st.textContent='Impossible d’afficher ce PDF ici. Utilise « Télécharger ».'}
    var u8;try{var bin=atob(b64);u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i)}catch(e){fail();return}
    import('/superv/pdfjs/pdf.min.mjs').then(function(m){m.GlobalWorkerOptions.workerSrc='/superv/pdfjs/pdf.worker.min.mjs';return m.getDocument({data:u8,isEvalSupported:false,enableScripting:false}).promise}).then(function(doc){
      var n=Math.min(doc.numPages,100),k=0,dpr=Math.min(window.devicePixelRatio||1,2);st.textContent=doc.numPages>100?'Les 100 premières pages sont affichées : télécharge le document pour voir la suite.':'';
      function next(){if(k>=n||!document.getElementById('adn-pdfv-pages'))return;k++;
        doc.getPage(k).then(function(pg){var w=Math.max(280,Math.min(wrap.clientWidth||360,900)),v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:w/v0.width*dpr}),cv=document.createElement('canvas');
          cv.width=Math.floor(vp.width);cv.height=Math.floor(vp.height);cv.style.cssText='display:block;width:100%;height:auto;margin:0 0 10px;background:#fff';cv.setAttribute('role','img');cv.setAttribute('aria-label','Page '+k+' sur '+doc.numPages);wrap.appendChild(cv);
          return pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise.then(function(){pg.cleanup()})}).then(next,fail)}
      next()}).catch(fail)}
  window.adnShowPdf=showPdf;
  function pdfBlobOpen(b64){var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);var url=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));window.open(url,'_blank');setTimeout(function(){URL.revokeObjectURL(url)},60000)}
  function fd(t){return t?new Date(t).toLocaleDateString('fr-FR'):''}
  function etat(r){if(!r.actif)return 'Suspendu';if(r.exp&&Date.now()>r.exp)return 'Expiré';return 'Actif'}
  /* Un accès a son dossier (coach : espace Mentorat ; athlète suivi : espace Athlètes, sport à choisir) dès le chargement de la liste, sans attendre un premier retour. */
  function ensureDossiers(list){
    try{var back=DB.current(),n=0;
      (list||[]).forEach(function(r){var off=r.offre||'super',ath=off==='athlete',nom=String(r.nom||'').trim();if(!nom||r.par||findDossier(nom,ath))return;DB.create(ath?{'f-nom':nom.slice(0,120)}:{'f-nom':nom.slice(0,120),'f-sport':'coach'});n++});
      if(n){DB.select(back);loadPlayer()}
    }catch(e){}
  }
  function load(){
    if(!sec()){items=null;render();return}
    busy=true;note='Chargement…';render();
    api({act:'list'}).then(function(j){items=j.items||[];note='';vsync();ensureDossiers(items);if(wantName){var w=items.filter(function(x){return String(x.nom||'').trim().toLowerCase()===wantName})[0];if(w)openK=w.k;wantName=''}if(pendingCreate){decideCreate(pendingCreate);pendingCreate=null}}).catch(function(e){items=null;note=e.message}).then(function(){busy=false;render();window.supInbox(true)});
  }

  /* ---------- Retours des coachs accompagnés : relève, déchiffrement local, rangement ----------
     Le coach accompagné dépose un blob chiffré (functions/api/sup/[op].js, op dep). Ici : relève (admin inbox), déchiffrement avec la clé gardée sur cet appareil, rangement
     dans le dossier du même nom (créé sinon : coach pour les offres accompagnement et coach sportif, athlète pour l'offre athlète suivi), puis effacement du dépôt serveur.
     Trame et réponses de coachés (offre accompagnement) : texte dans `store.__recus` du dossier ; passations des offres coach sportif et athlète suivi : vraies passations du dossier. */
  function normN(t){return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
  function findDossier(nom,ath){
    var P=(DB.peek&&DB.peek().players)||{},k=normN(nom),id=null;
    Object.keys(P).forEach(function(pid){var p=P[pid];if(id||!p||p.deleted||!p.data)return;var d=p.data;if(normN(d['f-nom'])!==k||d.__role==='parent')return;var co=d['f-sport']==='coach';if(ath?!co:co)id=pid});
    return id;
  }
  /* 5.12.142 : dossier parent du même nom (espace parent) */
  function findParent(nom){var P=(DB.peek&&DB.peek().players)||{},k=normN(nom),id=null;Object.keys(P).forEach(function(pid){var p=P[pid];if(id||!p||p.deleted||!p.data)return;if(p.data.__role==='parent'&&normN(p.data['f-nom'])===k)id=pid});return id}
  function recvAll(){
    var out=[],P=(DB.peek&&DB.peek().players)||{};
    Object.keys(P).forEach(function(pid){var p=P[pid];if(!p||p.deleted||!p.data)return;(p.data.__recus||[]).forEach(function(r){if(r&&!r.deleted)out.push({pid:pid,nom:p.data['f-nom']||'',r:r})})});
    out.sort(function(a,b){return (b.r.at||'')<(a.r.at||'')?-1:1});
    return out;
  }
  /* retours non lus, regroupés par coach : [{nom, labels[]}] pour la ligne d'accueil */
  /* kind : 'ath' = retours d'athlètes suivis (lus dans leur dossier, 5.12.75), 'coach' = retours des coachs, rien = tous */
  function recvKind(x,kind){return !kind||(kind==='ath'?x.r.off==='athlete':x.r.off!=='athlete')}
  window.supRecvList=function(kind){try{var g={},o=[];recvAll().filter(function(x){return !x.r.seen&&recvKind(x,kind)}).forEach(function(x){var n=x.nom||(x.r.off==='athlete'?'Athlète sans nom':'Coach sans nom'),e=g[x.pid];if(!e){e=g[x.pid]={nom:n,pid:x.pid,labels:[]};o.push(e)}e.labels.push(String(x.r.label||'Retour'))});return o}catch(e){return []}};
  window.supRecvCount=function(kind){try{return recvAll().filter(function(x){return !x.r.seen&&recvKind(x,kind)}).length}catch(e){return 0}};
  /* ouvrir le dossier d'un athlète suivi vaut lecture de ses retours */
  window.supCoachSeen=function(pid){try{var P=DB.peek().players,p=P[pid],n=0;if(!p||!p.data)return 0;(p.data.__recus||[]).forEach(function(r){if(r&&!r.deleted&&!r.seen&&r.off!=='athlete'){r.seen=true;r.upd=new Date().toISOString();n++}});if(n)DB.touch();return n}catch(e){return 0}};
  window.supAthSeen=function(pid){try{var P=DB.peek().players,p=P[pid],n=0;if(!p||!p.data)return 0;(p.data.__recus||[]).forEach(function(r){if(r&&!r.deleted&&!r.seen&&r.off==='athlete'){r.seen=true;r.upd=new Date().toISOString();n++}});if(n)DB.touch();return n}catch(e){return 0}};
  function recvPatch(pid,rid,fn){
    var P=DB.peek().players,p=P[pid];if(!p||!p.data)return;
    (p.data.__recus||[]).forEach(function(r){if(r.id===rid){fn(r);r.upd=new Date().toISOString()}});DB.touch();
  }
  /* range un dépôt déchiffré ; renvoie le dossier concerné */
  /* Problématiques de la trame d'un coach accompagné (mêmes clés que TR_PB dans le contrôleur des coachs accompagnés) → protocole. Seules celles réellement renseignées sont proposées. */
  var PB_PROTO=[['conf','Manque de confiance','confdoute'],['str','Stress','stress'],['org','Organisation','organisation'],['mot','Motivation','motivation'],['com','Communication','communication'],['sou','Soutien','soutien'],['fat','Fatigue','fatigue'],['pp','Pression des parents','pressionparents'],['pc','Pression du coach ou du club','pressionclub'],['anc','Retrouver vite un état utile (ancre)','ancrage'],['ble','Blessure d\u2019un athlète',['blesschoc','blessarret','blessprepa','blessretour'],['le choc','accepter et faire de l\u2019arrêt un temps utile','préparer la reprise','retrouver sa place et rebondir']],['con','Concentration et distractions','concentration'],['err','Erreur et rebond','erreurrebond'],['pre','Préparation de compétition','perfcomp'],['emo','Émotions de jeu (colère, frustration)','colere'],['gro','Place dans le groupe','placegroupe'],['tra','Transition','transition']];
  function pbHit(data){var pb=(data&&data.pb)||{};return PB_PROTO.filter(function(x){var o=pb[x[0]]||{};return !o.na&&(String(o.s4||'').trim()||String(o.s5||'').trim())}).map(function(x){return x[0]})}
  function protosOf(r){var o=[];(r.pb||[]).forEach(function(k){var x=PB_PROTO.filter(function(y){return y[0]===k})[0];if(!x)return;[].concat(x[2]).forEach(function(id,i){o.push({id:id,label:x[3]?x[1]+' ('+x[3][i]+')':x[1]})})});return o}
  function recvFile(it,d){
    var off=it.offre||'super',ath=off==='athlete',par=ath&&it.par===true,nom=it.nom||(par?'Parent':'Coach accompagné'),at=new Date(it.at||Date.now()).toISOString();
    var pid=par?findParent(nom):findDossier(nom,ath),back=DB.current(),made=false;
    var sport=ath?String((d&&d.sport)||''):'coach';
    if(!pid){pid=DB.create({'f-nom':nom.slice(0,120),'f-sport':sport});made=true}
    try{
      DB.select(pid);loadPlayer();
      if(par&&store.__role!=='parent'){store.__role='parent'}
      store.__recus=store.__recus||[];
      var ent=store.__recus.filter(function(x){return x.rid===it.id})[0];
      if(!ent){ent={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),rid:it.id};store.__recus.push(ent)}
      ent.deleted=false;ent.upd=new Date().toISOString();ent.at=at;ent.seen=false;ent.kind=(d.kind==='trame'||d.kind==='squelette'||d.kind==='probleme')?d.kind:'test';ent.label=String(d.label||'').slice(0,120);ent.off=off;
      if(d.kind==='fait'){ent.kind='fait';if(d.xid){ent.xid=String(d.xid).slice(0,80);ent.txt='A fait : '+String(d.titre||'').slice(0,120)+'.';var im=d.im,ok=function(n){return typeof n==='number'&&n>=0&&n<=10&&Math.round(n)===n};if(im&&ok(im.n)&&ok(im.c)){ent.im={n:im.n,c:im.c};ent.txt+=' Image : netteté '+im.n+'/10, contrôle '+im.c+'/10.'}}else ent.txt='A marqué comme faite la fiche : '+String(d.titre||'').slice(0,120)+'.'}
      else if(d.kind==='carnet'){var ck=String(d.ck||'').slice(0,20),nn=window.carnetMerge?window.carnetMerge(d.ents,ck):0;ent.kind='carnet';ent.ck=ck;ent.txt=nn+' note'+(nn>1?'s':'')+' du carnet « '+((window.carnetTitle&&window.carnetTitle(ck))||ck)+' » rangée'+(nn>1?'s':'')+' dans le dossier.';if(nn)sqQueue({k:'carnet',ck:ck,ids:(Array.isArray(d.ents)?d.ents:[]).filter(function(x){return x&&x.k===ck&&!x.deleted&&x.id}).map(function(x){return String(x.id)}).slice(0,300)})}
      else if(d.kind==='mot'){var sb=d.sub==='avant'?'avant':'mot',tx=String(d.txt||'').trim().slice(0,1000);if(!tx)return null;ent.kind='mot';ent.sub=sb;ent.label=sb==='avant'?'Avant notre séance':'Un mot pour toi';ent.txt=tx}
      else if(d.kind==='photo'){if(!tmPhotoOk(d.img))return null;store['f-photo']=d.img;ent.kind='fait';ent.txt='A envoyé sa photo : elle est appliquée au dossier.'}
      else if(d.kind==='trame'){ent.txt=String(d.md||'').slice(0,60000);ent.pb=pbHit(d.data)}
      else if(d.kind==='squelette'){ent.txt=String(d.md||'').slice(0,60000)}
      else if(d.kind==='probleme'){ent.txt=String(d.md||'').slice(0,60000);ent.pid=String(d.pid||'').slice(0,8);ent.titre=String(d.titre||'').slice(0,120);ent.pb=PB_PROTO.filter(function(x){return x[0]===ent.pid}).map(function(x){return x[0]})}
      else if(d.kind==='test'&&TM.tests[d.tid]&&d.se&&window.envSession){
        var src=window.envSession(d.se);ent.tid=d.tid;
        if(off==='super'){
          ent.who=String(d.who||'').slice(0,60);
          try{var se0=Object.assign({},src,{id:'x'});var itr=TM.resolve(TM.tests[d.tid],se0),ia=TM.analyze(itr,se0,null);ent.txt=tmAiText(itr,se0,ia)}catch(e){ent.txt='Réponses reçues pour le repère « '+ent.who+' » : lecture impossible dans cette version.'}
        }else{
          var se=ent.sid?tmSession(d.tid,ent.sid):null;if(!se)se=tmCreate(d.tid);
          Object.keys(src).forEach(function(k){if(['id','createdAt','updatedAt','coach','ai','cr','testId'].indexOf(k)<0)se[k]=src[k]});
          se.fromLink=true;se.fromSup=true;tmCommit(se);ent.sid=se.id;ent.txt='Passation rangée dans le dossier de '+nom+'.';
          sqQueue({k:'test',tid:d.tid,sid:se.id});
        }
      }else return null;
      if(ent.kind==='fait'&&off!=='super')sqQueue({k:'fait',txt:ent.txt});
      saveStore();
      if(off==='super'&&/^(trame|squelette|probleme)$/.test(ent.kind)&&!ent.drv)AQ.push({pid:pid,id:ent.id,nom:nom,k:it.h});
    }finally{DB.select(back);loadPlayer()}
    return pid;
  }
  /* 5.12.137 (décision de Darius, 07/12/2026) : analyse automatique des trames. Quand l'option est activée et Google Drive connecté, chaque trame, problématique ou
     complément relevé d'un coach accompagné est déposé en clair, avec sa consigne, dans le dossier Drive « ADN Win trames à analyser » ; une tâche programmée de
     Claude l'analyse avec les skills et range les documents dans « ADN Win à relire ». Darius relit puis dépose dans ADN Win (outils ouverts d'un clic). */
  var AQ=[],ATF='ADN Win trames à analyser';
  function autoOn(){try{return localStorage.getItem('adnwin_autotrame')==='1'}catch(e){return false}}
  function autoReady(){return autoOn()&&window.adnDriveReady&&window.adnDriveReady()}
  function autoName(r,nom){var d=new Date(),p=function(n){return ('0'+n).slice(-2)};var w=r.kind==='probleme'?'problematique '+(r.titre||''):(r.kind==='squelette'?'squelette':'trame');
    return (d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+'h'+p(d.getMinutes())+' '+nom+' - '+w).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim().slice(0,150)+'.md'}
  function autoSend(job){
    var r=null;try{var pl=DB.peek().players[job.pid];r=pl&&pl.data&&(pl.data.__recus||[]).filter(function(x){return x.id===job.id})[0]}catch(e){}
    if(!r||r.deleted||r.drv)return Promise.resolve(false);
    var k=job.k||'';if(!k)(items||[]).forEach(function(x){if(!k&&normT(x.nom)===normT(job.nom))k=x.k});
    return ((r.kind==='probleme'&&k&&keys()[k])?trameDeposee(k):Promise.resolve('')).then(function(ex){
      var head='<!-- ADNWIN-TRAME v1 | type : '+r.kind+' | coach : '+job.nom+(r.titre?' | problématique : '+r.titre:'')+' | reçu le '+(r.at||'').slice(0,10)+' -->\n\n';
      var txt=head+consigneClaude(r,job.nom)+(ex?'\n\nEXTRAITS DU SQUELETTE DÉJÀ LIVRÉ (à reprendre à l\'identique) :\n\n'+ex:'');
      return window.adnDriveText(ATF,autoName(r,job.nom),txt)}).then(function(){recvPatch(job.pid,job.id,function(x){x.drv=new Date().toISOString()});return true});
  }
  function autoRun(){if(!AQ.length||!autoReady())return Promise.resolve(0);var L=AQ.splice(0),ok=0;
    return L.reduce(function(p,j){return p.then(function(){return autoSend(j).then(function(x){if(x)ok++},function(e){AQ.push(j);note='Analyse automatique : dépôt dans le Drive impossible ('+((e&&e.message)||'erreur')+').'})})},Promise.resolve()).then(function(){if(ok){note=(ok>1?ok+' trames déposées':'Une trame déposée')+' dans le Drive pour l\'analyse automatique.';render()}return ok})}
  window.adnAutoTrame={on:autoOn,set:function(v){try{localStorage.setItem('adnwin_autotrame',v?'1':'0')}catch(e){}},send:function(pid,id,nom){AQ.push({pid:pid,id:id,nom:nom});return autoRun()},ready:autoReady};
  /* 5.12.138 (décision de Darius, 07/12/2026) : analyse automatique des suivis. Option globale (localStorage `adnwin_autosuivi`) + accord écrit de la personne
     coché dans son dossier (`ia-auto`). Chaque retour relevé (test passé par lien ou par un athlète suivi, notes de carnet, « Je l'ai fait ») est mis en file dans
     son dossier (`store.__autoq` : références seulement, pas de texte), puis déposé EN CLAIR mais pseudonymisé (repère `store.__anon`, pseudo() : nom, proches,
     équipe, autres dossiers, e-mails, numéros) dans le dossier Drive « ADN Win suivis à analyser ». Tout part, items sensibles, alertes praticien et tests sous
     licence compris (tmAiText(...,true)) ; l'en-tête signale « vigilance : oui » sans contenu. La tâche programmée de Claude analyse et range dans
     « ADN Win à relire / Suivis / <repère> ». Rien n'est déposé chez la personne : Darius relit puis dépose depuis ADN Win. */
  var SQF='ADN Win suivis à analyser',SQ_BUSY=false;
  function sqOn(){try{return localStorage.getItem('adnwin_autosuivi')==='1'}catch(e){return false}}
  function sqReady(){return sqOn()&&!!(window.adnDriveReady&&window.adnDriveReady())}
  function sqCode(){if(!store.__anon){var A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',c='',r=new Uint8Array(5);try{crypto.getRandomValues(r)}catch(e){for(var j=0;j<5;j++)r[j]=Math.floor(Math.random()*256)}for(var i=0;i<5;i++)c+=A[r[i]%A.length];store.__anon='S-'+c}return store.__anon}
  function sqPub(){var s=sport();return s==='coach'?'coach':s==='cabinet'?'client du cabinet':store.__role==='parent'?'parent d’athlète':'athlète'}
  /* À appeler dans le dossier concerné (store), avant saveStore(). */
  function sqQueue(job){
    if(!sqOn()||!store['ia-auto']||!job)return false;sqCode();
    job.q='q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);job.at=new Date().toISOString();
    var L=(store.__autoq=store.__autoq||[]);L.push(job);if(L.length>200)store.__autoq=L.slice(-200);return true;
  }
  function sqDay(iso){var d=iso?new Date(iso):new Date(),p=function(n){return ('0'+n).slice(-2)};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+'h'+p(d.getMinutes())}
  /* Construit le fichier d'un job (dossier ouvert). */
  function sqText(job){
    var code=store.__anon||sqCode(),pub=sqPub(),kind=job.k,titre='',body='',cons='',vig=false,maj='non précisé';
    if(kind==='test'){
      var se=tmSession(job.tid,job.sid);if(!se||!TM.tests[job.tid])return null;
      var t=TM.resolve(TM.tests[job.tid],se),a=TM.analyze(t,se,tmPrevious(job.tid,se));
      titre=t.title;vig=!!(a.alerts&&a.alerts.length);maj=se.majeur===true?'oui':se.majeur===false?'non':maj;
      body=tmAiText(t,se,a,true);
      cons="analyse ce résultat de test ADN Win (« "+titre+" »), passé par un "+pub+" suivi par Darius (repère "+code+") : skill analyse-resultats-adn-win (tableau de bord praticien et bilan pour la personne). Les alertes praticien, s'il y en a, se traitent en premier dans le tableau de bord praticien et ne figurent jamais dans le bilan remis à la personne.";
    }else if(kind==='carnet'){
      titre=(window.carnetTitle&&window.carnetTitle(job.ck))||job.ck;
      var tx=pseudo(window.carnetText?window.carnetText(job.ck,job.ids):'');if(!tx)return null;
      vig=TM_WATCH.test(tx);
      body='Carnet « '+titre+' » : '+(job.ids?job.ids.length:'')+' note(s) reçue(s).\n\n'+tx;
      cons="analyse ces notes de carnet ADN Win (« "+titre+" »), écrites par un "+pub+" suivi par Darius (repère "+code+") : skill analyse-formulaire-libre. Relève ce qui bouge d'une note à l'autre et ce qui est à reprendre en séance ; ni diagnostic ni étiquette.";
    }else if(kind==='fait'){
      titre='retour';body=pseudo(String(job.txt||''));if(!body)return null;
      cons="note ce retour d'un "+pub+" suivi par Darius (repère "+code+") : une fiche ou un exercice marqué comme fait. Pas de document à produire s'il n'y a rien à analyser ; une ligne suffit dans le journal.";
    }else return null;
    var head='<!-- ADNWIN-SUIVI v1 | type : '+kind+' | repère : '+code+' | public : '+pub+' | titre : '+String(titre).replace(/[|>]/g,' ')+' | majeur : '+maj+' | reçu le '+(job.at||'').slice(0,10)+' | vigilance : '+(vig?'oui':'non')+' -->\n\n';
    var name=(sqDay(job.at)+' '+code+' - '+kind+' '+titre).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim().slice(0,150)+'.md';
    return {name:name,text:head+cons+'\n\n'+body,vig:vig};
  }
  function sqDrop(pid,q){try{var d=DB.peek().players[pid].data;d.__autoq=(d.__autoq||[]).filter(function(x){return x.q!==q});DB.touch()}catch(e){}}
  function sqRun(){
    if(SQ_BUSY||!sqReady())return Promise.resolve(0);
    var P=(DB.peek()||{}).players||{},pids=Object.keys(P).filter(function(id){var d=P[id]&&P[id].data;return d&&d['ia-auto']&&d.__autoq&&d.__autoq.length});
    if(!pids.length)return Promise.resolve(0);
    SQ_BUSY=true;var built=[],back=DB.current();
    try{pids.forEach(function(pid){DB.select(pid);loadPlayer();(store.__autoq||[]).slice(0,40).forEach(function(j){var x=null;try{x=sqText(j)}catch(e){}built.push({pid:pid,q:j.q,x:x})})})}
    finally{DB.select(back);loadPlayer()}
    var ok=0,nv=0;
    return built.reduce(function(p,b){return p.then(function(){
      if(!b.x){sqDrop(b.pid,b.q);return}
      return window.adnDriveText(SQF,b.x.name,b.x.text).then(function(){sqDrop(b.pid,b.q);ok++;if(b.x.vig)nv++},function(e){note='Analyse automatique des suivis : dépôt dans le Drive impossible ('+((e&&e.message)||'erreur')+'), nouvel essai à la prochaine relève.'})})},Promise.resolve())
    .then(function(){SQ_BUSY=false;if(ok){note=(ok>1?ok+' retours de suivis déposés':'Un retour de suivi déposé')+' dans le Drive pour l’analyse automatique'+(nv?' (vigilance : '+nv+')':'')+'.';render()}return ok},function(){SQ_BUSY=false;return 0});
  }
  function sqPending(){var P=(DB.peek()||{}).players||{},n=0;Object.keys(P).forEach(function(id){var d=P[id]&&P[id].data;if(d&&d['ia-auto']&&d.__autoq)n+=d.__autoq.length});return n}
  window.adnAutoSuivi={on:sqOn,set:function(v){try{localStorage.setItem('adnwin_autosuivi',v?'1':'0')}catch(e){}},ready:sqReady,pending:sqPending,run:sqRun,
    test:function(tid,sid){return sqQueue({k:'test',tid:String(tid),sid:String(sid)})},
    carnet:function(ck,list){var ids=(Array.isArray(list)?list:[]).filter(function(x){return x&&x.k===ck&&!x.deleted&&x.id}).map(function(x){return String(x.id)}).slice(0,300);return ids.length?sqQueue({k:'carnet',ck:String(ck),ids:ids}):false},
    fait:function(txt){return sqQueue({k:'fait',txt:String(txt||'').slice(0,600)})},
    code:function(){return store.__anon||''},ensure:function(){var had=!!store.__anon,c=sqCode();if(!had)saveStore();return c}};
  var INB_AT=0,INB_BUSY=false;
  window.supInbox=function(force){
    if(INB_BUSY||!sec()||!window.crypto||!crypto.subtle||navigator.onLine===false)return Promise.resolve(0);
    if(!force&&Date.now()-INB_AT<90000)return Promise.resolve(0);
    INB_BUSY=true;INB_AT=Date.now();
    var n=0,km=keys();
    return api({act:'inbox'}).then(function(j){
      var chain=Promise.resolve();
      (j.items||[]).forEach(function(it){chain=chain.then(function(){
        var key=km[it.h];if(!key)return;
        return decr(key,it.d).then(function(d){
          if(!d||typeof d!=='object')return;
          var pid=recvFile(it,d);if(!pid)return;
          n++;return api({act:'rdel',h:it.h,id:it.id}).catch(function(){});
        }).catch(function(){});
      })});
      return chain;
    }).catch(function(){}).then(function(){INB_BUSY=false;if(n){note=(n>1?n+' retours reçus':'Un retour reçu')+' (déchiffrés ici, effacés du serveur).';render()}return autoRun().catch(function(){}).then(function(){return sqRun().catch(function(){})}).then(function(){return n})});
  };

  var openR=null;
  /* ---------- Bloc « Reçu du coach accompagné » dans le dossier du coach (espace Mentorat) ----------
     Montre la trame et les réponses reçues (store.__recus du dossier ouvert) et dit si la trame a déjà été envoyée / reçue
     (`store.__trameEnv` = date posée à la main par Darius quand il envoie la trame hors de l'appli). */
  var openD=null,wantName='';
  window.adnConsigne={claude:function(r,nom){return consigneClaude(r,nom)},ia:function(r,nom){return consigneIA(r,nom)}};
  /* Consigne autonome pour une autre IA (ChatGPT, Gemini…) : reprend les règles du skill « analyse-trame-supervise » et le catalogue des tests proposables, tiré de l'appli. Rien n'est envoyé : copie dans le presse-papiers. */
  var NO_SUP=['phq9','gad7','isi','who5','swls','audit','fagerstrom','pcl5','activite','humeur','pleineconscience','stress'];
  function catalogueSup(){
    var out=[];
    TM.order.forEach(function(id){
      var t=TM.tests[id];if(!t||NO_SUP.indexOf(id)>-1)return;
      if(t.only&&t.only.length&&t.only.every(function(x){return x==='cabinet'||x==='coach'}))return;
      var r=t;try{r=TM.resolve(t,null)||t}catch(e){}
      var d=String(r.description||'').replace(/\s+/g,' ').trim();if(d.length>220)d=d.slice(0,217)+'…';
      out.push('- '+String(r.title||id)+(t.duration?' ('+t.duration+')':'')+' : '+d);
    });
    return out.join('\n');
  }
  function peutAnalyser(r){return r&&(r.kind==='trame'||r.kind==='squelette'||r.kind==='probleme'||(r.kind==='test'&&r.off==='super'))}
  /* consigne pour Claude (déclenche les skills de Darius) */
  function consigneClaude(r,nom){
    var tx=r.txt||'';
    if(r.kind==='trame')return "analyse la trame d'accompagnement de "+(nom||'ce coach accompagné')+" et propose les outils ADN Win à lui ouvrir.\n\n"+tx;
    if(r.kind==='squelette')return "analyse le squelette de la trame d'accompagnement de "+(nom||'ce coach accompagné')+" (skill analyse-trame-supervise : séances 1 à 3, bilan, fil conducteur, kit d'outils communs). Contrôle aussi qu'au moins un test de personnalité (« Profil de personnalité », id personnalite) figure à la séance 1 ou 2 ; sinon, signale-le et propose de l'y mettre. Les problématiques arriveront une par une, ne les traite pas ici.\n\n"+tx;
    if(r.kind==='probleme')return "analyse la problématique « "+(r.titre||'à préciser')+" » envoyée par "+(nom||'ce coach accompagné')+" (skill analyse-problematique-supervise) : produis sa fiche de protocole, avec sa durée, la place de ses bilans et ses outils. Reprends sans la modifier la carte du fil, le kit d'outils et le modèle de bilan de son squelette déjà livré (extraits ci-dessous si disponibles, sinon le dossier Google Drive du coach accompagné).\n\n"+tx;
    if(r.pour)return "analyse ce résultat de test ADN Win ("+(r.label||'test')+"), passé par "+r.pour+".\n\n"+tx;
    return "analyse ce résultat de test ADN Win ("+(r.label||'test')+(r.who?', repère « '+r.who+' » : un coaché de '+(nom||'ce coach accompagné'):', passé par '+(nom||'ce coach accompagné'))+").\n\n"+tx;
  }
  /* consigne autonome pour une autre IA */
  function consigneIA(r,nom){
    if(r.kind==='trame'||r.kind==='squelette'||r.kind==='probleme')return consigneAutreIA(nom,r.txt||'');
    var par=r.pour?' passé par '+r.pour:(r.who?' passé par un coaché (repère « '+r.who+' ») d\'un coach qu\'il accompagne':', passé par un coach qu\'il accompagne');
    return "Tu es l'assistant d'un préparateur mental et psychologue (Darius, Mental Win). Voici le résultat d'un test de son appli ADN Win"+par+". Lis-le et prépare l'entretien. Tu proposes, Darius décide. Français, sans émoji, concis.\n\n"+
    "RÈGLES\n"+
    "1. Tout est hypothèse à explorer en séance : ni diagnostic, ni étiquette, ni jugement sur la personne.\n"+
    "2. Ne rien inventer : réponse vide, question non notée ou test incomplet = le dire tel quel. Une dimension avec trop peu de réponses n'est pas interprétée.\n"+
    "3. Chaque note est ramenée sur 10 ; les questions formulées à l'envers sont déjà inversées (10 = situation favorable, sauf mention contraire dans les repères de lecture du test). Repères de l'appli, pas des normes : 7 et plus = point solide, de 5 à moins de 7 = à consolider, moins de 5 = point fragile. Un écart d'au moins 1 point entre deux passations est un changement fiable ; en dessous, ne pas l'interpréter.\n"+
    "4. Pas de score global quand le test n'en a pas : lis par dimension. Le thermomètre global, s'il existe, se compare à la moyenne des dimensions ; un écart marqué est une piste de discussion.\n"+
    "5. Appuie-toi sur les repères de lecture fournis dans les données (reperesDeLecture, lecturesCroisees). N'invente ni seuil ni contenu.\n"+
    "6. Cite les mots écrits de la personne quand il y en a. N'écris aucun prénom ni nom.\n"+
    "7. Pas de protocole thérapeutique. Douleur : médecin ou kinésithérapeute. Souffrance psychique : professionnel de santé. Idées de se faire du mal : médecin ou urgences (15 ou 112, ou 3114) ; mineur en danger : 119.\n\n"+
    "À PRODUIRE\nA. Lecture pour Darius : points solides, points à consolider, points fragiles, lectures croisées, ce qui est à confirmer en séance.\nB. Questions à poser en entretien.\nC. Pistes d'exercices, en peu de nombre, avec fréquence et durée.\n\n"+
    "TEST : "+(r.label||'')+"\n\n"+(r.txt||'');
  }
  function consigneAutreIA(nom,tx){
    return "Tu es l'assistant d'un préparateur mental et psychologue (Darius, Mental Win) qui accompagne des coachs. Un coach accompagné a rempli sa « trame d'accompagnement » : comment il conduit un accompagnement en 6 séances. Analyse-la, puis propose une trame complète avec les outils de l'appli ADN Win. Tu proposes, Darius décide. Écris en français, sans émoji, de façon concise.\n\n"+
    "VOCABULAIRE\n- Le coach accompagné est le coach ; son « sportif » est le coaché du coach accompagné.\n\n"+
    "RÈGLES\n"+
    "1. Tout est hypothèse à confirmer en accompagnement : ni diagnostic, ni note globale, ni jugement sur la personne.\n"+
    "2. Une force ou une faiblesse se cite avec les mots du coach accompagné. Pas de force sans appui écrit ; s'il n'y en a pas pour une étape, écris-le. Une trame presque vide ne se complète pas par des suppositions. Le bilan s'ouvre sur au moins deux points d'appui réels ; s'il y en a moins, dis-le.\n"+
    "3. Garde ses formulations, rituels et outils tant qu'ils tiennent. Marque ce qui vient de lui (« Ta trame ») et ce qui est ajouté (« Proposé »).\n"+
    "4. Propose peu d'outils, et dis lesquels ne pas donner pour l'instant. N'utilise que les outils du catalogue ci-dessous, sans rien inventer : pas de score, de seuil ou de contenu autres que ceux de la liste. Pour un outil propre du coach accompagné, ne devine pas son contenu d'après son nom.\n"+
    "5. Outils jamais proposés aux sportifs d'un coach accompagné : outils cliniques (PHQ-9, GAD-7, ISI, WHO-5, SWLS, AUDIT, Fagerström, PCL-5), « Rapport à l'activité physique », « Humeur et bien-être », « Pleine conscience », « Êtes-vous stressé ? ». Les tests du coach accompagné lui-même (accompagnement, identité de coach…) ne sont pas pour ses sportifs.\n"+
    "6. Rythme : deux séances d'accompagnement sont espacées d'au moins 14 jours (le sportif doit pratiquer entre deux séances). Le premier bilan formel a lieu au moins 3 mois après la séance 1. Garde 6 séances et espace la dernière. Si la trame prévoit plus rapproché, signale-le comme un écart à la consigne (hypothèse), pas comme une faute.\n"+
    "7. Un outil de plus de 20 minutes se remplit avant la séance : la séance sert à le lire.\n"+
    "8. Alertes réservées au praticien (outils sommeil, fatigue…) : jamais montrées au sportif ; une alerte conduit à l'orientation, pas à un exercice.\n"+
    "9. Public mineur ou âge non précisé : l'accord des parents et le cadre du club se vérifient avant de commencer ; les échanges avec les parents ou le club se font avec l'accord du sportif. Si la trame prévoit de recevoir un parent : sportif prévenu et d'accord, temps séparé de sa séance, rien rapporté sans son accord, moment fixé pour les échanges. Un critère de réussite centré sur un tiers (« les parents sont contents ») est une faiblesse : propose un critère côté sportif.\n"+
    "10. Pas de protocole thérapeutique. Douleur : médecin ou kinésithérapeute. Souffrance psychique : professionnel de santé. Idées de se faire du mal : médecin ou urgences (15 ou 112) ; pour un mineur, 119 en cas de doute sur sa sécurité.\n"+
    "11. N'écris aucun prénom ni nom présent dans la trame (écris « le jeune », « sa mère »), et signale-le à Darius.\n"+
    "12. Si l'âge du public ou le niveau d'accès manque, écris « non précisé » et pose au plus une question à la fin.\n\n"+
    "GRILLE DE RÉFÉRENCE (6 séances)\n"+
    "1. Mise en route : cadrer, état des lieux. Outils : Check-up de l'athlète ; Début d'accompagnement.\n"+
    "2. Identité du sportif : Place du sport dans mon identité ; Qualité de mon objectif (SMART).\n"+
    "3. Diagnostic des besoins : Habiletés mentales de base (la version complète du Profil des habiletés est à garder pour plus tard).\n"+
    "4. Selon les besoins, un seul axe : confiance = Inventaire de la confiance ; stress = Anxiété avant l'échéance ; organisation = Préparation à la compétition ou Équilibre de vie ; motivation = Motivation : pourquoi je m'investis ; communication et pression du coach ou du club = Relation avec mon entraîneur ; soutien et pression parentale = Parent de sportif et Mes parents et mon sport ; fatigue = Fatigue et surcharge ou Sommeil et récupération.\n"+
    "5. Analyse et protocoles : ajuster (compte rendu, exercices, retest de l'outil de la séance 4).\n"+
    "6. Bilan du premier cycle : retest du Check-up, Bilan d'accompagnement, retour sur l'objectif SMART, décision sur la suite.\n\n"+
    "REPÈRES DE LECTURE DE L'APPLI : chaque note est ramenée sur 10 ; 7 et plus = point solide, de 5 à moins de 7 = à consolider, moins de 5 = point fragile (seuils de l'appli, pas des normes). Les consignes de conduite portent sur la séance, pas sur une interprétation chiffrée.\n\n"+
    "CATALOGUE DES OUTILS ADN WIN PROPOSABLES\n"+catalogueSup()+"\n\n"+
    "À PRODUIRE, dans cet ordre\n"+
    "A. Analyse pour Darius : forces et faiblesses étape par étape (citations), écarts à la consigne de rythme, ce qui manque, outils à ne pas donner pour l'instant.\n"+
    "B. Bilan pour le coach accompagné : ton bienveillant, deux points d'appui au moins, les manques présentés comme des repères à ajouter.\n"+
    "C. Trame complète en 6 séances avec, pour chacune, l'outil proposé, le déroulé et la durée, selon sa problématique, avec un exemple travaillé.\n\n"+
    "TRAME DE "+(nom||'ce coach accompagné')+"\n\n"+tx;
  }
  /* ---------- Analyses déjà livrées et complément (4.50) ----------
     `store.__analyses` : une entrée par analyse livrée {id, v, at, upd, probs:{problématique:{s4,s5}}, etapes:{clé:texte}}, posée par « Marquer comme analysée ».
     La différence avec la trame reçue ensuite (nouvelles problématiques, écrits modifiés) est calculée ici, par le code ; Claude n'analyse que le nouveau. */
  function trParse(md){
    var sec='',pb='',q='',acc={},na={};
    function key(){return pb?'pb|'+pb+'|'+(/^Séance 4/.test(q)?'s4':'s5'):'e|'+sec+'|'+q}
    String(md||'').split('\n').forEach(function(ln){
      var t=ln.trim(),m;
      if(/^## /.test(t)){sec=t.slice(3);pb='';q='';return}
      if(/^### /.test(t)){pb=t.slice(4);q='';return}
      if(/^\*Je ne sais pas encore/.test(t)){if(pb)na[pb]=1;return}
      m=/^\*\*([^*]+)\*\*(?: : (.*))?$/.exec(t);
      if(m){q=m[1];acc[key()]=m[2]||'';return}
      if(t&&q){var k=key();acc[k]=(acc[k]?acc[k]+'\n':'')+t}
    });
    Object.keys(acc).forEach(function(k){if(acc[k]==='(non renseigné)')acc[k]=''});
    return {acc:acc,na:na};
  }
  function trSnap(md){
    var P=trParse(md),probs={},et={};
    Object.keys(P.acc).forEach(function(k){
      var a=k.split('|');
      if(a[0]==='pb'){var o=probs[a[1]]=probs[a[1]]||{s4:'',s5:''};o[a[2]]=P.acc[k]}
      else if(P.acc[k])et[k]=P.acc[k];
    });
    Object.keys(probs).forEach(function(k){if(!probs[k].s4.trim()&&!probs[k].s5.trim())delete probs[k]});
    return {probs:probs,etapes:et};
  }
  function nz(t){return String(t||'').replace(/\s+/g,' ').trim()}
  function lastAnalyse(){var l=(store.__analyses||[]).filter(function(x){return x&&!x.deleted}).sort(function(a,b){return (b.v||0)-(a.v||0)});return l[0]||null}
  function trDiff(md,liv){
    var cur=trSnap(md),last=lastAnalyse(),d={last:last,cur:cur,nouv:[],modP:[],modE:[],disp:[],liv:liv||[]};
    if(liv&&liv.length){var base=last?{v:last.v,at:last.at,probs:Object.assign({},last.probs),etapes:last.etapes}:{v:0,at:'',probs:{},etapes:null};
      liv.forEach(function(k){if(cur.probs[k]&&!base.probs[k])base.probs[k]=cur.probs[k]});
      d.base=base;last=base;d.last=last}
    if(!last)return d;
    if(!last.etapes)last={v:last.v,at:last.at,probs:last.probs,etapes:cur.etapes};
    Object.keys(cur.probs).forEach(function(k){
      var o=last.probs&&last.probs[k];
      if(!o)d.nouv.push(k);
      else if(nz(o.s4)!==nz(cur.probs[k].s4)||nz(o.s5)!==nz(cur.probs[k].s5))d.modP.push({k:k,av:o,ap:cur.probs[k]});
    });
    Object.keys(last.probs||{}).forEach(function(k){if(!cur.probs[k])d.disp.push(k)});
    var keys={};Object.keys(last.etapes||{}).concat(Object.keys(cur.etapes)).forEach(function(k){keys[k]=1});
    Object.keys(keys).forEach(function(k){var a=nz((last.etapes||{})[k]),b=nz(cur.etapes[k]);if(a!==b)d.modE.push({k:k,av:(last.etapes||{})[k]||'',ap:cur.etapes[k]||''})});
    return d;
  }
  function etLabel(k){var a=k.split('|');return (a[1]||'')+' — '+(a[2]||'')}
  function trameInfo(r){
    if(r.kind!=='trame')return undefined;
    var d=trDiff(r.txt||''),l=d.last;
    return {has:!!l,last:l?'Analyse n°'+(l.v||1)+' du '+fd(Date.parse(l.at))+' : '+Object.keys(l.probs||{}).length+' problématique(s) livrée(s) ('+Object.keys(l.probs||{}).join(', ')+').':'',
      nouv:d.nouv,mod:d.modP.map(function(x){return x.k}),modE:d.modE.length,disp:d.disp,count:Object.keys(d.cur.probs).length};
  }
  /* extraits de la trame déposée (HTML livré) : cartes dont le titre est connu, tableaux mis en lignes « a | b | c » */
  function trameExtraits(html){
    try{var doc=new DOMParser().parseFromString(String(html||''),'text/html'),want=[['fil de ton accompagnement','CARTE DU FIL (séances 1 à 3, à reprendre à l\'identique)'],['kit d\'outils','KIT D\'OUTILS DÉJÀ LIVRÉ (à compléter, jamais à réduire)'],['séances 4 et suivantes','PROBLÉMATIQUES DÉJÀ LIVRÉES (durées, bilans, mesures, fiches)'],['modèle de bilan','MODÈLE DE BILAN (à reprendre à l\'identique, avec sa place dans la fiche)']],out=[];
      var cards=[].slice.call(doc.querySelectorAll('.card'));
      want.forEach(function(w){var c=cards.filter(function(x){var h=x.querySelector('h2');return h&&normT(h.textContent).indexOf(normT(w[0]))>=0})[0];if(!c)return;
        var rows=[].slice.call(c.querySelectorAll('tr')).map(function(tr){return [].slice.call(tr.children).map(function(td){return td.textContent.replace(/\s+/g,' ').trim()}).join(' | ')});
        if(rows.length)out.push(w[1]+' :',rows.join('\n'),'')});
      return out.join('\n')}catch(e){return ''}}
  function trameDeposee(k){return api({act:'dget',k:k,s:'trame'}).then(function(j){return decr(keys()[k],j.d)}).then(function(o){return trameExtraits(o&&o.html)}).catch(function(){return ''})}
  function normT(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
  /* problématiques de la trame déjà livrées d'après les fiches déposées dans « Documents du coach accompagné » (titre du fichier : « Fiche — Prénom — problématique ») */
  function fichesLivrees(md,nom){
    var cur=trSnap(md),labs=Object.keys(cur.probs),k=null;
    (items||[]).forEach(function(r){if(!k&&normT(r.nom)===normT(nom))k=r.key||r.k});
    if(!k||!keys()[k])return Promise.resolve({liv:[],n:0,ok:false,ex:''});
    return api({act:'dlist',k:k}).then(function(j){return docsShape(j.items,keys()[k])}).then(function(it){
      var f=it.filter(function(d){return FIXED.indexOf(d.s)<0}),liv=[];
      f.forEach(function(d){var t=normT(String(d.title).split(/\s[—-]\s/).pop());labs.forEach(function(l){var n=normT(l);if(n&&t&&(t===n||t.indexOf(n)>=0||n.indexOf(t)>=0)&&liv.indexOf(l)<0)liv.push(l)})});
      return trameDeposee(k).then(function(ex){return {liv:liv,n:f.length,ok:true,ex:ex}})}).catch(function(){return {liv:[],n:0,ok:false,ex:''}});
  }
  function consigneComplement(r,nom,liv,ex){
    var d=trDiff(r.txt||'',liv),l=d.last,o=[];
    o.push("complément de l'analyse de la trame d'accompagnement de "+(nom||'ce coach accompagné')+" (skill complement-trame-supervise, analyse n°"+((l&&l.v||0)+1)+").","");
    o.push("Ne refais pas l'analyse : n'analyse que les problématiques nouvelles ci-dessous, et ne modifie aucun document déjà livré (bilan, trame, séances 1 à 3, carte du fil, fiches existantes, exemple, durées). Relis d'abord les documents livrés dans le dossier Google Drive de "+(nom||'ce coach accompagné')+" pour reprendre la carte du fil et le kit d'outils tels quels.","");
    o.push("DÉJÀ LIVRÉ ("+(l&&l.v?"analyse n°"+l.v+" du "+fd(Date.parse(l.at)):"fiches déposées dans les documents du coach accompagné")+(l&&l.v&&liv&&liv.length?", plus les fiches déposées":"")+") : "+Object.keys(l&&l.probs||{}).join(', ')+".","");
    o.push("PROBLÉMATIQUES NOUVELLES À ANALYSER : "+(d.nouv.length?d.nouv.length:'aucune')+".");
    d.nouv.forEach(function(k){var p=d.cur.probs[k];o.push("","### "+k,"Séance 4 : "+(nz(p.s4)||'(vide)'),"Séance 5 : "+(nz(p.s5)||'(vide)'))});
    if(d.modP.length){o.push("","ÉCRITS MODIFIÉS DEPUIS L'ANALYSE (ne touche pas aux fiches livrées ; signale-les-moi dans le tableau de bord de complément, ancien et nouveau texte) :");
      d.modP.forEach(function(x){o.push("","### "+x.k,"Avant, séance 4 : "+(nz(x.av.s4)||'(vide)'),"Avant, séance 5 : "+(nz(x.av.s5)||'(vide)'),"Maintenant, séance 4 : "+(nz(x.ap.s4)||'(vide)'),"Maintenant, séance 5 : "+(nz(x.ap.s5)||'(vide)'))})}
    if(d.modE.length){o.push("","ÉTAPES MODIFIÉES :");d.modE.forEach(function(x){o.push("- "+etLabel(x.k)+" — avant : "+(nz(x.av)||'(vide)')+" ; maintenant : "+(nz(x.ap)||'(vide)'))})}
    if(d.disp.length)o.push("","DISPARUES DE LA TRAME (ne rien supprimer, le signaler) : "+d.disp.join(', ')+".");
    if(ex)o.push("","EXTRAITS DE LA TRAME DÉJÀ LIVRÉE (repris du document déposé dans les documents du coach accompagné ; tu n'as pas besoin de les chercher dans le Drive) :","",ex);
    if(!d.nouv.length&&!d.modP.length&&!d.modE.length&&!d.disp.length)o.push("","Rien n'a changé depuis l'analyse : ne produis rien.");
    return o.join('\n');
  }
  function dossRecus(){return (store.__recus||[]).filter(function(r){return r&&!r.deleted}).sort(function(a,b){return (b.at||'')<(a.at||'')?-1:1})}
  function trameEtat(d){
    var rec=(d.__recus||[]).filter(function(r){return r&&!r.deleted&&(r.kind==='trame'||r.kind==='squelette')}).sort(function(a,b){return (b.at||'')<(a.at||'')?-1:1})[0],env=d.__trameEnv||'';
    if(rec)return {k:'recue',t:'Trame reçue le '+fd(Date.parse(rec.at))};
    if(env)return {k:'env',t:'Trame envoyée le '+fd(Date.parse(env))+', pas encore reçue'};
    return {k:'non',t:'Trame pas encore envoyée'};
  }
  /* Suivi de l'athlète suivi (offre athlete) : tendance du pouls et des débriefs rangés dans le dossier, calculée localement, jamais envoyée. */
  var PROTOS_SV=[];
  function suiviTxt(){
    PROTOS_SV=[];var out=[],T=[['poulsathlete','Pouls de la semaine'],['expressathlete','Débriefs après match ou séance'],['trameathlete','visioathlete','Trame']];
    try{T.forEach(function(t){
      if(!TM.tests[t[0]]||typeof tmSessions!=='function')return;
      var l=tmSessions(t[0]).filter(function(x){return !x.deleted}).sort(function(a,b){return (a.createdAt||0)<(b.createdAt||0)?-1:1});
      if(!l.length)return;
      if(t[0]==='trameathlete'){
        var last=l[l.length-1],an=(last&&last.answers)||{},TH=[['conf','Confiance en moi','Confiance, doute et rapport à l\'erreur','confdoute'],['stress','Stress et pression','Stress','stress'],['emo','Émotions pendant l\'action','Colère et frustration en jeu','colere'],['foc','Concentration','Concentration et pensées parasites','concentration'],['err','Erreurs et reprise','Erreur et rebond','erreurrebond'],['mot','Motivation et régularité','Motivation et régularité','motivation'],['rel','Relations','Relations dans le sport','relationssport'],['rec','Sommeil, fatigue et récupération','Fatigue, surcharge et épuisement','fatigue'],['perf','Perfectionnisme','Perfectionnisme et peur de décevoir','perfectionnisme'],['equ','Équilibre de vie','Équilibre entre sport, études ou travail et vie personnelle','equilibre']],
          hit=TH.filter(function(x){return ['1','2'].some(function(n){var r=an['t_'+x[0]+n];return r&&String(r.text||'').trim()})});
        PROTOS_SV=hit.map(function(x){return {id:x[3],label:x[2]}});
        out.push(t[1]+' reçue ('+l.length+'). Thèmes renseignés : '+(hit.length?hit.map(function(x){return x[1]+' → protocole « '+x[2]+' »'}).join(' ; '):'aucun')+'.');return}
      var rows=l.slice(-8).map(function(se){var it=TM.resolve(TM.tests[t[0]],se),a=TM.analyze(it,se),u=tmUnitsCR(it,a).filter(function(x){return x.norm!=null});if(!u.length)return null;return {d:new Date(se.updatedAt||se.createdAt||0).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}),m:u.reduce(function(s,x){return s+x.norm},0)/u.length,u:u}}).filter(Boolean);
      if(!rows.length)return;
      out.push(t[1]+' ('+l.length+' passation'+(l.length>1?'s':'')+') :');
      rows.forEach(function(r){out.push('  '+r.d+' : moyenne '+tmFmt(tmR1(r.m))+' — '+r.u.map(function(u){return u.label+' '+tmFmt(tmR1(u.norm))}).join(', '))});
      if(rows.length>=2){var df=rows[rows.length-1].m-rows[0].m;out.push('  Écart premier / dernier : '+(df>0?'+':'')+tmFmt(tmR1(df))+(Math.abs(df)<0.5?' (bruit de mesure possible)':''))}
    })}catch(e){}
    return out.length?out.join('\n')+'\nRepères, pas des preuves.':'';
  }
  function ficheDossier(){
    try{var nom=v('f-nom'),it=(items||[]).filter(function(x){return x.nom===nom&&(x.offre||'super')==='super'})[0];if(!it||!it.fiche)return null;
      var f=fichesFor('super').filter(function(x){return x.id===it.fiche})[0];if(!f)return null;
      return {id:'fiche',label:'Fiche du moment choisie',who:'',date:'',seen:true,text:'« '+f.titre+' » : fiche mise à disposition de ce coach dans son espace (à changer dans Coachs accompagnés).',analyzable:false}}catch(e){return null}
  }
  window.supDossierMount=function(host){
    if(!host)return;var e=trameEtat(store);
    window.ADNReact.supervisedRecord(host,{state:{status:e.t,sent:e.k==='env',received:e.k==='recue',marked:!!store.__trameEnv,open:openD||'',records:(function(){var l=dossRecus().slice(0,40).map(function(r){return {id:r.id,label:r.label||'Retour',who:r.who||'',date:fd(Date.parse(r.at)),seen:!!r.seen,tid:r.tid,sid:r.sid,off:r.off,text:r.txt||'',analyzable:peutAnalyser(r),protos:(r.kind==='trame'||r.kind==='probleme')?protosOf(r):undefined,auto:(r.off==='super'&&/^(trame|squelette|probleme)$/.test(r.kind))?(r.drv?'déposée le '+fd(Date.parse(r.drv)):''):undefined,trame:trameInfo(r)}});var fc=ficheDossier();if(fc)l.unshift(fc);var sv=suiviTxt();if(sv)l.unshift({id:'suivi',label:'Suivi de l’athlète (tendances)',who:'',date:'',seen:true,text:sv,analyzable:false,protos:PROTOS_SV});return l})(),autoOn:autoOn(),autoReady:autoReady()}});
  };
  /* Suivi à distance dans le dossier d'un athlète suivi (5.12.74, décision de Darius du 23/11/2026) : outils débloqués, prochain bilan,
     message du mois et tendances, sur les mêmes données et avec les mêmes appels que la carte de la page « Accès et abonnements ».
     Le compte (lien, paiement, suspension, durée) se gère toujours sur cette page. Rien n'est affiché sans le secret administrateur. */
  var AF={add:'',msg:'',busy:false,loading:false};
  /* 5.12.80 (décision de Darius) : l'athlète suivi n'a plus de liste d'outils à utiliser seul. Depuis son dossier, Darius lui envoie « À faire maintenant » :
     un test à la fois, plusieurs carnets de suivi, plusieurs exercices (bibliothèque du compte rendu, respiration guidée, fiches courtes), avec une recherche par mot.
     Les tests servis à l'athlète en découlent côté serveur (champ af de l'accès). Retours : passation, notes de carnet et « fait » chiffrés, rangés dans ce dossier. */
  var AF_SUIVI=['poulsathlete','expressathlete','visioathlete'];
  /* Fiches courtes pour l'athlète, à utiliser seul (trames de départ de l'appli, niveau « À tester », à relire par Darius ; aucun avis médical). Envoyées comme exercices. */
  var AT_OUTILS=[
    {id:'souffle',titre:'Respirer avant l’effort',duree:'1 à 2 min',quand:'Juste avant un départ, un lancer, une reprise ou un moment important.',etapes:['Pose les pieds et relâche les épaules.','Inspire par le nez en comptant 3.','Souffle lentement par la bouche en comptant 5.','Répète trois fois, puis lance-toi.'],phrase:'Je souffle, je me pose, j’y vais.'},
    {id:'reprise',titre:'Ma phrase de reprise après une erreur',duree:'2 min à préparer',quand:'Après une erreur, pour revenir tout de suite à l’action suivante.',etapes:['Écris ce que tu te dis aujourd’hui après une erreur.','Choisis une phrase courte et calme (trois à cinq mots).','Répète-la à l’entraînement après une erreur volontaire.','Utilise-la en match.'],phrase:'Suivante. Je reviens à ce que je contrôle.'},
    {id:'rituel',titre:'Mon rituel avant de commencer',duree:'3 à 5 min',quand:'Avant chaque séance ou compétition, toujours dans le même ordre.',etapes:['Choisis trois gestes simples (boire, respirer, une phrase).','Fais-les dans le même ordre à chaque fois.','Note ce que tu remarques sur ton état après le rituel.'],phrase:'Je suis prêt, je commence.'},
    {id:'objectif',titre:'Mon objectif de séance en une phrase',duree:'2 min',quand:'Au début de chaque séance.',etapes:['Écris une seule chose à travailler aujourd’hui.','Formule-la sur ce que tu contrôles (une action, pas un résultat).','En fin de séance, note si tu l’as fait.'],phrase:'Aujourd’hui, je travaille : …'},
    {id:'shadow',fam:'combat',titre:'Shadow avec images',duree:'5 à 10 min',quand:'À l’échauffement, à l’entraînement ou chez toi, dans les jours qui précèdent le combat.',etapes:['Choisis une situation du combat à préparer : l’entrée, le premier round, un moment difficile ou une fin de round.','Imagine ton adversaire en face de toi : sa distance, son rythme, ses armes.','Fais ton shadow à vitesse réelle en gardant l’image : tu vois, tu ressens et tu respires comme le jour du combat.','Au milieu, glisse un moment difficile (coup reçu, round perdu) et lance ton plan « si… alors… ».','Termine sur une série réussie, puis reviens au calme avec trois respirations lentes.'],phrase:'Je me prépare comme je vais combattre.'},
    {id:'ancrage',titre:'Revenir au présent (5 – 4 – 3 – 2 – 1)',duree:'2 min',quand:'Quand ta tête s’emballe ou que tu penses trop avant d’agir.',etapes:['Repère 5 choses que tu vois.','Repère 4 choses que tu sens ou touches.','Repère 3 sons.','Prends deux respirations lentes, puis reviens à ta tâche.'],phrase:'Ici, maintenant, la prochaine action.'},
    {id:'nervosite',titre:'Accueillir ma nervosité',duree:'1 min',quand:'Quand la nervosité monte avant ou pendant l’action, et que chercher à te calmer ne marche pas.',etapes:['Je remarque ce que je ressens dans le corps.','Je le nomme sans le juger (« voilà mon cœur qui accélère »).','Je respire une fois lentement.','Je choisis mon prochain geste et je le fais.'],phrase:'Je la sens, je la laisse là, je joue.'},
    {id:'bilan3',titre:'Mon bilan en trois questions',duree:'3 min',quand:'Après un match ou une séance, quand tu as un peu de temps.',etapes:['Qu’est-ce qui a bien marché ?','Qu’est-ce que je referais autrement ?','Quelle est la prochaine chose à travailler ?'],phrase:'Je garde, je change, je continue.'},
    {id:'arretutile',titre:'Mon arrêt utile',duree:'15 min',quand:'Pendant un arrêt (blessure, douleur, surmenage), une fois les premières semaines passées.',etapes:['Écris trois choses que l’arrêt t’enlève, puis trois choses qu’il te permet.','Liste ce que tu n’avais plus le temps de faire (études, famille, amis, une autre activité).','Choisis ce que tu peux travailler pour ton sport sans ton corps : imagerie, revoir des vidéos, mieux comprendre ton sport.','Place deux ou trois de ces choses dans ta semaine, autour des soins ou de la rééducation.','Chaque dimanche, note ce que tu as fait de ce temps.'],phrase:'Cet arrêt, j’en fais quelque chose.'},
    {id:'appris',titre:'Ce que la blessure m’a appris',duree:'15 min',quand:'Après le retour, quand la première compétition est passée.',etapes:['Écris ce que tu sais aujourd’hui sur toi que tu ne savais pas avant ta blessure.','Écris ce que tu as appris sur ton corps et sur ton sport.','Note les habitudes de l’arrêt que tu veux garder.','Écris un objectif qui va plus loin que ton niveau d’avant.'],phrase:'Je ne reviens pas comme avant : je reviens plus fort.'},
    {id:'echecappris',titre:'Ce que cet échec m’a appris',duree:'15 min',quand:'Quelques jours après une défaite, une erreur coûteuse ou un échec, quand l’émotion est retombée.',etapes:['Écris ce qui s’est passé, en faits, sans verdict sur toi.','Écris ce que tu sais aujourd’hui sur toi, ton sport ou ta préparation que tu ne savais pas avant.','Note ce que tu gardes et ce que tu changes.','Écris un objectif qui va plus loin qu’avant cet échec.'],phrase:'Cet échec m’apprend quelque chose : je repars plus loin.'},
    {id:'planretour',titre:'Mon plan de retour en cours',duree:'20 min, à remplir avec ton accompagnant',quand:'Quand aller en cours est devenu difficile, avant de reprendre pas à pas.',etapes:['Écris ce qui est le plus difficile : le trajet, l’entrée, un cours, la cantine, les autres, une personne.','Classe les étapes de la plus facile à la plus difficile (de « aller jusqu’à l’établissement » à « une journée entière »).','Choisis l’étape de la semaine et le jour où tu la fais.','Note la personne repère à l’arrivée et le lieu où te poser si c’est trop dur.','Après chaque étape, note ton angoisse de 0 à 10 avant et après.'],phrase:'Un pas à la fois, et je le note.'},
    {id:'matins',titre:'Les matins d’école (pour les parents)',duree:'5 min à lire, puis chaque matin',quand:'Quand votre enfant a du mal à partir à l’école le matin.',etapes:['Gardez le même horaire de lever et de départ, même les jours difficiles.','Accueillez la peur en peu de mots (« je vois que c’est dur »), sans négocier longtemps si l’on part ou non.','Restez calme et bref : un ton posé aide plus que les explications.','Si votre enfant reste à la maison, la journée ressemble à une journée d’école : travail aux heures de cours, sans écrans ni sorties.','Notez le matin dans votre carnet « Ce que j’observe à la maison » et parlez-en avec Darius, pas devant votre enfant.'],phrase:'Calme, bref, et le même cadre chaque matin.'}
  ];
  var SPO='';
  function afSport(){if(SPO)return SPO;var s=v('f-sport')||'';return s&&s!=='coach'&&typeof SPORTS!=='undefined'&&SPORTS[s]?s:''}
  function afOk(t,s){return !!t&&(!t.only||(s&&t.only.indexOf(s)>-1))&&!(t.not&&s&&t.not.indexOf(s)>-1)}
  function afData(r){var a=(r&&r.af)||{};return {t:a.t||null,c:Array.isArray(a.c)?a.c:[],x:Array.isArray(a.x)?a.x:[]}}
  function afTok(x,s){x=String(x||'');try{return typeof tmTokE==='function'?tmTokE(x,s):x}catch(e){return x}}
  function afTestCands(){var s=afSport(),pa=afIsPar();return cands('athlete').filter(function(id){var t=TM.tests[id];return AF_SUIVI.indexOf(id)<0&&afOk(t,s)&&((t.respondent==='parent')===pa)}).map(function(id){var t=TM.tests[id];return {id:id,label:tname(id),sub:String(t.duration||''),group:'Tests'}})}
  function afCarCands(){var pa=afIsPar();return (window.carnetList?window.carnetList():[]).filter(function(x){return (x[0]==='parentobs')===pa}).map(function(x){var d=window.carnetDetail?window.carnetDetail(x[0]):null,i=d?String(d.intro||''):'';return {id:x[0],label:x[1],sub:i.length>140?i.slice(0,137)+'…':i,group:'Carnets de suivi'}})}
  function afExoAll(){
    var s=afSport(),out=[],seen={};
    if(typeof TM_EXO_DEF!=='undefined')Object.keys(TM_EXO_DEF).forEach(function(tid){var T=TM.tests[tid];if(!afOk(T,s)||(T.only&&T.only.indexOf('coach')>-1))return;var lib=TM.exoLib(tid)||{},tt=tname(tid);
      Object.keys(lib).forEach(function(d){(lib[d]||[]).forEach(function(e){if(e.only&&e.only.indexOf(s)<0)return;var ti=afTok(e.titre,s),key=ti.toLowerCase();if(!ti||seen[key])return;seen[key]=1;var rx=window.respExr?window.respExr(e.id):null,o={k:'exo',id:tid+'.'+e.id,t:ti,d:String(e.duree||''),b:[afTok(e.consigne,s)],o:afTok(e.objectif,s),g:'Bibliothèque d’exercices',sub:tt+(e.niveau?' · '+e.niveau:'')};if(rx){o.r=rx.k;o.m=rx.m}out.push(o)})})});
    (window.respRhythms?window.respRhythms():[]).forEach(function(r){out.push({k:'resp',id:r.k,t:'Respiration : '+r.t,d:r.m+' min',b:[r.d],o:'',g:'Respiration guidée',sub:r.d+(r.ev?' · '+r.ev:''),r:r.k,m:r.m})});
    AT_OUTILS.forEach(function(f){if(f.fam&&cpFamOf(s)!==f.fam)return;out.push({k:'fiche',id:f.id,t:f.titre,d:f.duree,q:f.quand,b:f.etapes.slice(),f:f.phrase,o:'',g:'Fiches courtes',sub:f.quand})});
    /* 5.12.124 : exercice d'imagerie (titre ou consigne) : l'athlète note netteté et contrôle de l'image quand il clique « Je l'ai fait » */
    out.forEach(function(x){if(afIm(x))x.im=1});
    return out}
  var AF_IMG=/imag(e|erie|ine)|visualis/i;
  function afIm(x){if(!x||x.k==='resp')return false;var t=(String(x.t||'')+' '+(Array.isArray(x.b)?x.b:[]).join(' ')).replace(/image de (soi|moi)/gi,'');return AF_IMG.test(t)}
  function afExoCands(){return afExoAll().map(function(x){return {id:x.k+':'+x.id,label:x.t,sub:(x.d?x.d+' · ':'')+x.sub,group:x.g}})}
  function afRecus(){return (store.__recus||[]).filter(function(x){return x&&!x.deleted})}
  function afLast(l){var m=0;l.forEach(function(x){var t=Date.parse(x.at)||0;if(t>m)m=t});return m}
  /* 5.12.81 : documents laissés à l'athlète suivi (bilans, comptes rendus de séance, autres), chiffrés avec la clé de son lien (emplacements a01 à a40 de sup:d:),
     lus et téléchargés dans son espace. Le serveur ne lit jamais le contenu. */
  var AD={k:'',busy:false,items:null,err:'',mode:''},ASLOTS=Array.apply(null,Array(40)).map(function(_,i){return 'a'+(i<9?'0':'')+(i+1)}),AKIND={bilan:'Bilan',cr:'Compte rendu de séance',doc:'Document'};
  function adLoad(r){var key=keys()[r.k];AD.k=r.k;AD.busy=true;AD.err='';
    api({act:'dlist',k:r.k}).then(function(j){return Promise.all((j.items||[]).filter(function(d){return /^a\d\d$/.test(d.s)}).map(function(d){return (key?decr(key,d.m):Promise.reject()).then(function(m){return {s:d.s,at:d.at,t:String(m&&m.titre||'Document'),kind:AKIND[m&&m.kind]?m.kind:'doc',f:m&&m.f==='pdf'?'pdf':'html'}},function(){return {s:d.s,at:d.at,t:'Document (illisible sur cet appareil)',kind:'doc',f:'html'}})}))})
      .then(function(l){if(AD.k===r.k)AD.items=l.sort(function(a,b){return b.at-a.at})}).catch(function(e){if(AD.k===r.k){AD.items=AD.items||[];AD.err=e.message||'Liste des documents illisible.'}}).then(function(){AD.busy=false;afRedraw()})}
  function adEsc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function adWriteHtml(t,txt,kind){var d=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),ps=String(txt||'').split(/\n\s*\n/).map(function(p){return '<p>'+adEsc(p.trim()).replace(/\n/g,'<br>')+'</p>'}).join('');
    return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+adEsc(t)+'</title><style>body{margin:0;padding:32px 22px;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#1A1A1A;line-height:1.55;background:#fff}.w{max-width:760px;margin:0 auto}.k{display:inline-block;background:#DFF0D8;padding:6px 14px;border-radius:18px;font-size:13px;font-weight:700}h1{font-size:28px;margin:14px 0 4px}.d{color:#777;margin:0 0 22px}p{font-size:16px}.s{font-weight:800;margin-top:26px}@media print{body{padding:0}}</style></head><body><div class="w"><span class="k">'+adEsc(AKIND[kind]||'Document')+'</span><h1>'+adEsc(t)+'</h1><p class="d">'+adEsc(d)+'</p>'+ps+'<p class="s">Darius — Mental Win</p></div></body></html>'}
  function adPut(r,o){
    var key=keys()[r.k];if(!key){AF.msg='Clé de chiffrement absente sur cet appareil : sans elle, le document ne peut pas être chiffré pour lui. Crée un nouveau lien depuis « Gérer l’accès ».';afRedraw();return Promise.resolve(false)}
    var used={};(AD.items||[]).forEach(function(d){used[d.s]=1});var sl=ASLOTS.filter(function(x){return !used[x]})[0];if(!sl){AF.msg='40 documents au maximum : supprime d’abord un ancien document.';afRedraw();return Promise.resolve(false)}
    AD.busy=true;AF.msg='Chiffrement et dépôt…';afRedraw();
    var meta={titre:o.titre,kind:o.kind,f:o.f},data={titre:o.titre,kind:o.kind,f:o.f};if(o.f==='pdf')data.pdf=o.pdf;else data.html=o.html;
    return Promise.all([encr(key,meta),encr(key,data)]).then(function(x){if(x[1].ct.length>900000)throw new Error('Document trop lourd après chiffrement (500 Ko maximum).');return api({act:'dput',k:r.k,s:sl,m:x[0],d:x[1]})})
      .then(function(){AD.mode='';var ov=o.f==='html'&&ovRead(o.html,o.titre);AF.msg='Document déposé : '+o.titre+'. '+(afIsPar()?'Le parent':v('f-sport')==='cabinet'?'Ton client':'Ton athlète')+' peut le lire et le télécharger dans son espace.'+(ov?' Le skill propose des outils : coche ceux à mettre dans « À faire maintenant ».':'');adLoad(r);return true},function(e){AD.busy=false;AF.msg=e.message||'Dépôt impossible.';afRedraw();return false})}
  function adFile(r){var f=document.getElementById('ad-file'),file=f&&f.files&&f.files[0];if(!file){AF.msg='Choisis un fichier (HTML ou PDF).';afRedraw();return}
    if(file.size>500000){AF.msg='Fichier trop lourd (500 Ko maximum).';afRedraw();return}
    var kind=(document.getElementById('ad-kind')||{}).value||'bilan',tt=String((document.getElementById('ad-title')||{}).value||'').trim(),pdf=/\.pdf$/i.test(file.name)||file.type==='application/pdf',fr=new FileReader();
    fr.onerror=function(){AF.msg='Lecture du fichier impossible.';afRedraw()};
    fr.onload=function(){var res=String(fr.result||'');
      if(pdf){var b=res.slice(res.indexOf(',')+1);if(atob(b.slice(0,8)).indexOf('%PDF')!==0){AF.msg='Ce fichier n’est pas un PDF valide.';afRedraw();return}adPut(r,{titre:(tt||file.name.replace(/\.pdf$/i,'')).slice(0,120),kind:kind,f:'pdf',pdf:b});return}
      if(!/<html|<body|<!doctype/i.test(res)){AF.msg='Ce fichier n’est pas une page HTML.';afRedraw();return}
      var m=/<title[^>]*>([^<]{1,120})<\/title>/i.exec(res);adPut(r,{titre:(tt||(m&&m[1].trim())||file.name.replace(/\.html?$/i,'')||'Document').slice(0,120),kind:kind,f:'html',html:res})};
    if(pdf)fr.readAsDataURL(file);else fr.readAsText(file)}
  function adOpen(r,sl){var key=keys()[r.k];if(!key)return;AF.msg='Ouverture…';afRedraw();
    api({act:'dget',k:r.k,s:sl}).then(function(j){return decr(key,j.d)}).then(function(o){AF.msg='';afRedraw();
      if(o.pdf)showPdf(String(o.titre||'Document'),o.pdf,function(){pdfBlobOpen(o.pdf)});
      else showDoc(String(o.titre||'Document'),String(o.html||''))}).catch(function(e){AF.msg=e&&e.message||'Ouverture impossible.';afRedraw()})}
  /* 5.12.99 : sur un nouvel appareil, le dossier d'un athlète suivi demande lui-même le mot de passe de synchronisation (et le secret administrateur s'il manque), retrouve les clés du coffre et recharge les documents ; si le mot de passe est déjà gardé sur l'appareil, rien à saisir. */
  var VTRY={};
  function adVault(r){
    if(keys()[r.k])return '';
    if(sec()&&lsg(VP)&&!VTRY[r.k]){VTRY[r.k]=1;vsync().then(function(){if(keys()[r.k])AD.k='';afRedraw()})}
    return sec()?'ask':'nosec'}
  function adView(r){
    if(AD.k!==r.k){AD={k:r.k,busy:false,items:null,err:'',mode:''};adLoad(r)}
    var crs=AD.mode==='cr'&&window.scCrList?window.scCrList().map(function(x){return {id:x.id,label:'Séance du '+(x.date?new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR'):'?')+(x.name?' · '+x.name:'')}}):[];
    return {busy:AD.busy,mode:AD.mode,err:AD.err,hasKey:!!keys()[r.k],vault:adVault(r),items:AD.items?AD.items.map(function(d){return {s:d.s,title:d.t,kind:AKIND[d.kind],pdf:d.f==='pdf',date:fd(d.at)}}):null,crs:crs};
  }
  /* 5.12.82 : planning de la semaine ou programme sur plusieurs semaines (outil « Planning », window.planPayload), déposé chiffré dans l'espace de l'athlète suivi
     (emplacement « plan » des documents) ; store.__plandep = date du dernier dépôt, pour signaler les modifications pas encore déposées. */
  /* 5.12.171 : fiche de séance (« Ce que je retiens », « Ce qu'on a décidé », tâches) déposée dans « Mes documents » de la personne ; liste lue d'abord pour prendre un emplacement libre (rien n'est remplacé) */
  /* 5.12.171 : « Avant notre séance » et « Un mot pour Darius » (dépôts chiffrés de la personne, kind 'mot') : lus dans son dossier ; « Avant notre séance » aussi dans « Ma préparation » du centre de séance (10 derniers jours) */
  function motsOf(d){return ((d&&d.__recus)||[]).filter(function(x){return x&&!x.deleted&&x.kind==='mot'&&x.txt}).sort(function(a,b){return (b.at||'')<(a.at||'')?-1:1})}
  window.afAvant=function(){try{var lim=Date.now()-10*864e5;return motsOf(store).filter(function(x){return x.sub==='avant'&&(Date.parse(x.at)||0)>=lim}).slice(0,3).map(function(x){return {date:fd(x.at),txt:x.txt}})}catch(e){return []}};
  function motsView(){return motsOf(store).slice(0,12).map(function(x){return {id:x.id,date:fd(x.at),sub:x.sub==='avant'?'Avant la séance':'Un mot',txt:x.txt}})}
  /* 5.12.171 : « Sans nouvelles » : personnes suivies en ligne (accès actif) dont aucun retour reçu (test, carnet, « Je l'ai fait », mot, photo) ni point du jour déjà lu n'est arrivé depuis n jours ; sert à relancer, rien n'est envoyé. Le point du jour ne compte que s'il a déjà été lu sur cet appareil. */
  window.supSansNouvelles=function(n){
    try{if(!items||!items.length)return [];var lim=Date.now()-(n||10)*864e5,P=(DB.peek&&DB.peek().players)||{},out=[];
      items.forEach(function(r){
        if(r.offre!=='athlete'||r.par||r.actif===false||(r.exp&&Date.now()>r.exp)||(r.c||0)>lim)return;
        var pid=findDossier(r.nom,true),p=pid&&P[pid];if(!p||p.deleted||!p.data)return;
        var last=r.c||0;(p.data.__recus||[]).forEach(function(x){if(x&&!x.deleted){var t=Date.parse(x.at)||0;if(t>last)last=t}});
        var c=PDJC[r.k];if(c&&c.list)c.list.forEach(function(e){var t=Date.parse((e.d||'')+'T12:00:00')||0;if(t>last)last=t});
        if(last<lim)out.push({pid:pid,name:r.nom,last:last,days:Math.floor((Date.now()-last)/864e5)})});
      return out}catch(e){return []}};
  /* 5.12.171 : message du moment (champ `note`, « Message du mois ») fixé depuis un protocole ; demande confirmation s'il y en a déjà un */
  /* 5.12.193 : envoi depuis un protocole. Si le dossier a un espace en ligne, le test ou le carnet part dans « À faire maintenant » au lieu d'un lien ; l'état se lit dans l'accès et les retours reçus (même forme que store.__envois pour réutiliser l'affichage du protocole). */
  window.afProto={
    has:function(){try{return !!afAccess()}catch(e){return false}},
    canTest:function(id){try{return !!afAccess()&&ATH_IDS.indexOf(id)>-1&&afOk(TM.tests[id],afSport())}catch(e){return false}},
    canCarnet:function(id){try{return !!afAccess()&&afCarCands().some(function(c){return c.id===id})}catch(e){return false}},
    state:function(kind,id){try{var r=afAccess();if(!r)return null;var af=afData(r),R=afRecus();
      if(kind==='test'){if(!af.t||af.t.id!==id)return null;var got=R.filter(function(x){return x.kind==='test'&&x.tid===id&&(Date.parse(x.at)||0)>=af.t.at});return {t:id,at:new Date(af.t.at).toISOString(),st:got.length?'reçu':'attente',en:1}}
      var c=af.c.filter(function(y){return y.id===id})[0];if(!c)return null;var n=R.filter(function(x){return x.kind==='carnet'&&x.ck===id&&(Date.parse(x.at)||0)>=c.at}).length;return {t:id,car:true,at:new Date(c.at||Date.now()).toISOString(),cnt:n,en:1}}catch(e){return null}},
    sendTest:function(id){var r=afAccess();if(!r)return Promise.resolve('Pas d’espace en ligne pour ce dossier.');var af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.slice()};
      if(af.t&&af.t.id!==id&&!confirm('Remplacer le test en cours « '+tname(af.t.id)+' » par « '+tname(id)+' » ? Les réponses déjà reçues restent dans le dossier.'))return Promise.resolve('Envoi annulé : le test en cours est conservé.');
      af.t={id:id};return afSave(r,af,'Envoi du test…','Test envoyé : '+tname(id)+'.').then(function(ok){return ok?'Test envoyé dans son espace (« À faire maintenant ») : '+tname(id)+'.':(AF.msg||'Envoi impossible.')})},
    sendCarnet:function(id){var r=afAccess();if(!r)return Promise.resolve('Pas d’espace en ligne pour ce dossier.');var af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.slice()};
      if(af.c.some(function(c){return c.id===id}))return Promise.resolve('Ce carnet est déjà dans son espace.');
      if(af.c.length>=8)return Promise.resolve('8 carnets au maximum dans son espace : retire-en un d’abord.');
      af.c.push({id:id});return afSave(r,af,'Envoi du carnet…','Carnet envoyé.').then(function(ok){return ok?'Carnet envoyé dans son espace (« À faire maintenant »).':(AF.msg||'Envoi impossible.')})}
  };
  window.afSetNote=function(txt){
    var r=afAccess();if(!r)return Promise.resolve('Cette personne n’a pas d’espace en ligne : copie le message.');
    txt=String(txt||'').trim().slice(0,600);if(!txt)return Promise.resolve('Le message est vide.');
    if(r.note&&r.note!==txt&&!confirm('Remplacer le message du mois actuel ?\n\n« '+r.note+' »'))return Promise.resolve('Message non envoyé : le message actuel est conservé.');
    return api({act:'set',k:r.k,note:txt}).then(function(){r.note=txt;return 'Message du mois mis à jour : la personne le voit dans son espace.'},function(e){return e&&e.message?e.message:'Envoi impossible.'})};
  window.afDepositFiche=function(titre,txt){
    var r=afAccess();if(!r)return Promise.resolve('Cette personne n’a pas d’espace en ligne : copie ou imprime la fiche.');
    var key=keys()[r.k];if(!key)return Promise.resolve('Clé de chiffrement absente sur cet appareil : crée un nouveau lien depuis « Gérer l’accès ».');
    return api({act:'dlist',k:r.k}).then(function(j){var used={};(j.items||[]).forEach(function(d){used[d.s]=1});var sl=ASLOTS.filter(function(x){return !used[x]})[0];if(!sl)return '40 documents au maximum dans son espace : supprime d’abord un ancien document.';
      var t=String(titre||'Ma séance').slice(0,120),html=adWriteHtml(t,txt,'cr');
      return Promise.all([encr(key,{titre:t,kind:'cr',f:'html'}),encr(key,{titre:t,kind:'cr',f:'html',html:html})]).then(function(x){if(x[1].ct.length>900000)return 'Fiche trop longue.';return api({act:'dput',k:r.k,s:sl,m:x[0],d:x[1]}).then(function(){if(AD.k===r.k)adLoad(r);return 'Fiche déposée : elle est dans « Mes documents » de son espace.'})})
    }).catch(function(e){return e&&e.message?e.message:'Dépôt impossible.'})};
  window.afPlanDeposit=function(){
    var r=afAccess();if(!r)return Promise.resolve('Pas d’accès en ligne pour ce dossier : crée d’abord son accès (athlète suivi).');
    var key=keys()[r.k];if(!key)return Promise.resolve('Clé de chiffrement absente sur cet appareil : crée un nouveau lien depuis « Gérer l’accès ».');
    var o=window.planPayload?window.planPayload():null;if(!o)return Promise.resolve('Rien à déposer : construis d’abord une semaine ou un programme.');
    return Promise.all([encr(key,{titre:'Planning',kind:'plan'}),encr(key,o)]).then(function(x){if(x[1].ct.length>900000)throw new Error('Planning trop lourd.');return api({act:'dput',k:r.k,s:'plan',m:x[0],d:x[1]})})
      .then(function(){store.__plandep=new Date().toISOString();saveStore();afRedraw();return o.w.length?'Programme de '+o.w.length+' semaine'+(o.w.length>1?'s':'')+' déposé dans son espace.':'Planning déposé dans son espace.'},function(e){return e&&e.message?e.message:'Dépôt impossible.'})};
  function plView(){var o=window.planPayload?window.planPayload():null,dep=store.__plandep||'';
    return {has:!!o,weeks:o?o.w.length:0,start:o&&o.start?new Date(o.start+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):'',plans:o?o.p.length:0,dep:dep?fd(dep):'',dirty:!!dep&&!!(window.planDirty&&window.planDirty(dep))}}
  /* 5.12.83 : programme de compétition (demande de Darius, contenu validé le 23/11/2026) : compte à rebours accroché à la date de l'échéance, 4 ou 6 semaines.
     Chaque étape : séance avec Darius (outils remplis ensemble) + ce que l'athlète reçoit dans « À faire maintenant » (exercices, carnet, questionnaire, message du moment).
     L'appli prépare l'étape à sa date ; Darius l'envoie d'un clic (ou la saute). Deux questionnaires seulement remplis seul : anxiété avant l'échéance (J-7) et bilan (J+2).
     Pas de nouveauté dans les 3 derniers jours. Ajustements par famille : combat (pesée, repérage poids sans conseil) ; 5.12.85 : collectifs, golf, tennis, endurance (voir CP_STEPS.f). Données : store.__compet = {date, w:4|6, st:{étape:{s:'sent'|'skip', at}}, cx:[exercices posés], cc:[carnets posés], upd}.
     Textes « À tester », à relire par Darius. */
  var CP_R={coh:{k:'resp',id:'coh55'},act3:{k:'exo',t:'Descendre en activation'},act2:{k:'exo',t:'Monter en activation'},img1:{k:'exo',t:'Imagerie guidée courte'},conf2:{k:'exo',t:'Rejouer une réussite'},rituel:{k:'fiche',id:'rituel'},ancrage:{k:'fiche',id:'ancrage'},
    img2:{k:'exo',id:'habiletes.img2'},vis:{k:'exo',id:'precompet.pc_p3'},ima:{k:'exo',id:'outilsmentaux.out_ima1'},ima2:{k:'exo',id:'outilsmentaux.out_ima2'},shadow:{k:'fiche',id:'shadow'}};
  /* 5.12.85 : ajustements par famille ou par sport (clé sport avant famille) : f:{combat|collectif|endurance|golf|tennis:{se (ajouté), tools (ajoutés), x (remplace), m (remplace)}}.
     Imagerie et visualisation (demande de Darius) : img1 imagerie guidée courte, img2 imagerie fidèle à la situation, vis visualisation de l'échéance, ima image de la veille, ima2 remplacer une image gênante.
     Golf et tennis : étapes « entre les tours » (CP_MID), une par jour de compétition après le premier ; le bilan (jp2) se décale de deux jours après le dernier. */
  var CP_MID={
    tir:{t:'Entre deux manches',se:'Pas de séance, ou un appel court : on garde ce qui a marché, on laisse le reste, on se recentre sur la routine avant chaque tir. Imagerie de la prochaine manche ; « Reprendre après une erreur » (outil Imagerie et visualisation) si la manche s’est mal passée.',x:['coh','ima2','img1','ancrage'],m:'La manche est finie. Note une chose réussie et laisse le reste. Ce soir, cinq minutes d’imagerie de la prochaine manche : ton premier tir, ta routine, ta respiration. Si une image d’échec revient, remplace-la par ce que tu veux faire.'},
    golf:{t:'Entre deux tours',se:'Pas de séance, ou un appel court : on garde ce qui a marché, on laisse le reste, on se recentre sur la routine avant chaque coup. Imagerie du prochain tour ; « Reprendre après une erreur » (outil Imagerie et visualisation) si le tour s’est mal passé.',x:['coh','ima2','img1','ancrage'],m:'Le tour est fini. Note une chose réussie et laisse le reste. Ce soir, cinq minutes d’imagerie du prochain tour : ton premier coup, ta routine, ta respiration. Si une image d’échec revient, remplace-la par ce que tu veux faire.'},
    tennis:{t:'Entre deux matchs',se:'Pas de séance, ou un appel court : on garde ce qui a marché, on laisse le reste, on se recentre sur la routine entre les points. Imagerie du prochain match ; « Reprendre après une erreur » (outil Imagerie et visualisation) si le match s’est mal passé.',x:['coh','ima2','img1','ancrage'],m:'Le match est fini. Note une chose réussie et laisse le reste. Ce soir, cinq minutes d’imagerie du prochain match : ton premier service ou retour, ta routine, ta respiration. Si une image d’échec revient, remplace-la par ce que tu veux faire.'}
  };
  var CP_STEPS=[
    {id:'j42',d:-42,w6:1,t:'Cadrage et mesure de départ',se:'Échéance, enjeu, trois objectifs (résultat, performance, processus) ; plan de compétition relu et corrigé ensemble ; mesure de départ de la confiance.',tools:['precompet','confiance'],x:['coh'],c:['confiance'],m:'Ta compétition approche : on a six semaines pour construire ta confiance. Après chaque entraînement, note une réussite précise dans ton carnet, et pratique ta respiration lente chaque jour.'},
    {id:'j35',d:-35,w6:1,t:'Confiance et imagerie',se:'Travail de fond sur la confiance (preuves, réussites revécues) et premières images de la compétition.',tools:[],x:['coh','conf2'],c:['confiance'],m:'Cette semaine, revis une de tes meilleures réussites, cinq minutes par jour, et continue ton carnet.'},
    {id:'j28',d:-28,t:'Cadrage',t6:'Point d’étape',se:'Échéance, enjeu, trois objectifs (résultat, performance, processus) ; plan de compétition relu et corrigé ensemble. Déposer la semaine de préparation (Planning).',se6:'Point d’étape sur les deux premières semaines ; ajuster les objectifs ; déposer la semaine de préparation (Planning).',tools:['precompet'],tools6:[],x:['coh'],c6:['confiance'],m:'Quatre semaines avant ta compétition. Chaque jour, cinq minutes de respiration lente, à heure fixe.',
      f:{combat:{se:' Combat : Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le combat, le résultat et le chemin pour y arriver.'},
        collectif:{se:' Collectif : repérer les matchs du week-end de la période et choisir le match clé comme échéance. Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le résultat et le chemin pour y arriver.',m:'Quatre semaines avant ton match clé. Chaque jour, cinq minutes de respiration lente, à heure fixe, et la même routine à chaque match du week-end.'},
        golf:{se:' Golf : Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le résultat et le chemin pour y arriver.'},
        tir:{se:' Tir / arc : Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le résultat et le chemin pour y arriver.'},
        tennis:{se:' Tennis : Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le résultat et le chemin pour y arriver.'},
        endurance:{se:' Endurance : Visualisation (outil Imagerie et visualisation) : « Me voir réussir l’échéance et préparer ma stratégie » : voir le résultat et le chemin pour y arriver.'}}},
    {id:'j21',d:-21,t:'Zone optimale et activation',se:'« Ma zone optimale » relu et corrigé ensemble ; apprendre à faire monter et descendre son activation. Si la dimension « Accepter et agir » est basse ou si les techniques pour se calmer échouent : proposer la fiche « Accueillir ma nervosité » à la place.',tools:['izof'],x:['coh','act3','act2'],c6:['confiance'],m:'Cette semaine, tu apprends à régler ton niveau d’énergie : le faire descendre quand ça monte trop, le faire monter quand tu es à plat.',
      f:{combat:{tools:['poids'],se:' Combat : repérage avec « Poids, alimentation et humeur », relu et corrigé ensemble, sans aucun conseil de poids ni de déshydratation.'},
        collectif:{se:' Collectif : zone optimale selon ton poste et ton rôle (entrée en jeu, remplacement, temps fort ou faible du match).'},
        golf:{se:' Golf : régler son activation entre deux coups et sur la durée d’un tour.'},
        tir:{se:' Tir / arc : régler son activation entre deux tirs et pendant l’attente sur la ligne de tir ou au stand.'},
        tennis:{se:' Tennis : régler son activation entre les points et sur la durée d’un match.'},
        endurance:{se:' Endurance : activation et anxiété d’avant-course ; pas de repérage de poids ni de conseil alimentaire. Premières images du parcours.',x:['coh','act3','act2','img1']}}},
    {id:'j14',d:-14,t:'Routine et plans « si… alors… »',se:'« Ma routine » relue et corrigée ensemble : routine avant l’action, mot-clé, trois plans « si… alors… » ; imagerie de la compétition.',tools:['routine'],x:['coh','img1','rituel'],c6:['confiance'],m:'Deux semaines : ta routine et tes images. Répète ta routine à chaque entraînement et fais ton imagerie chaque jour.',
      f:{combat:{se:' Combat : routine entre la pesée et le combat, et plans « si… alors… » pour les moments du combat (round perdu, coup reçu, consigne du coin).'+""+' Combat : Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ». Shadow avec images : le shadow devient une imagerie en mouvement (adversaire imaginé, distance, rythme), à vitesse réelle, sans correction technique.',x:['coh','img2','vis','rituel','shadow']},
        collectif:{se:' Collectif : routine d’avant-match et plans « si… alors… » pour les moments du match (erreur, faute, remplacement, série de l’adversaire, décision d’arbitrage, temps mort). Imagerie fidèle : ton poste, la tenue, le lieu ; visualisation du match. Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ».',x:['coh','img2','vis','rituel'],m:'Deux semaines avant ton match clé : ta routine et tes images. Répète ta routine à chaque match du week-end et fais ton imagerie chaque jour.'},
        golf:{se:' Golf : routine avant chaque coup (mot-clé, respiration), plans « si… alors… » pour un mauvais coup, un trou raté, l’attente sur le tee ou la météo. Imagerie des coups et du parcours ; visualisation du tour. Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ».',x:['coh','img2','vis','rituel']},
        tir:{se:' Tir / arc : routine avant chaque tir (mot-clé, respiration), plans « si… alors… » pour un mauvais tir, le vent ou la météo, l’attente, le bruit autour. Imagerie des tirs ; visualisation de la série. Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ».',x:['coh','img2','vis','rituel']},
        tennis:{se:' Tennis : routine entre les points (serviette, respiration, mot-clé), plans « si… alors… » pour un break perdu, une série de fautes, un tie-break, un coup de nerfs. Imagerie des services et des échanges ; visualisation du match. Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ».',x:['coh','img2','vis','rituel']},
        endurance:{se:' Endurance : plans « si… alors… » pour le coup de mou, la douleur ressentie (orienter vers un kinésithérapeute ou un médecin si elle persiste), l’allure et les ravitaillements ; attention associée ou dissociée selon les moments. Imagerie fidèle du parcours ; visualisation de la course. Imagerie (outil Imagerie et visualisation) : « Vivre à l’avance une situation à venir », puis « Répéter une action en 4 phases ».',x:['coh','img2','vis','rituel']}}},
    {id:'j7',d:-7,t:'Répétition sous pression',se:'Mise en situation à l’entraînement (répétition de la routine et des plans sous pression). Dernière nouveauté autorisée.',tools:[],test:'anxetat',x:['coh','img1','rituel'],c6:['confiance'],m:'Dernière semaine de préparation. Remplis le questionnaire du moment, puis on ne change plus rien : tu répètes ce que tu sais faire.',
      f:{combat:{se:' Combat : Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ». Shadow sous pression : même shadow avec une consigne qui change, un moment difficile glissé au milieu (coup reçu, round perdu) et un plan « si… alors… » lancé.',x:['coh','img1','vis','rituel','shadow']},
        collectif:{se:' Collectif : mise en situation à l’entraînement (score serré, infériorité numérique, fin de match). Le match du week-end sert de répétition de la routine. Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ».',x:['coh','img1','vis','rituel'],m:'Dernière semaine de préparation avant ton match clé. Remplis le questionnaire du moment, puis on ne change plus rien. Garde la même routine pour le match du week-end.'},
        golf:{se:' Golf : parcours ou séries avec enjeu (score à battre, conséquence en cas d’échec), sous la routine. Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ».',x:['coh','img1','vis','rituel']},
        tir:{se:' Tir / arc : séries avec enjeu (score à battre, conséquence en cas d’échec), sous la routine. Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ».',x:['coh','img1','vis','rituel']},
        tennis:{se:' Tennis : sets ou tie-breaks avec enjeu, sous la routine. Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ».',x:['coh','img1','vis','rituel']},
        endurance:{tools:['sommeil'],se:' Endurance : affûtage, on ne change plus rien (volume, matériel, routine du matin). « Sommeil et récupération » relu et corrigé ensemble. Imagerie : « Vivre à l’avance une situation à venir » sous pression, puis « Reprendre après une erreur ».',x:['coh','img1','vis','rituel'],m:'Dernière semaine : on affûte, on ne change plus rien. Remplis le questionnaire du moment, puis répète ce que tu sais faire et vois ton parcours dans ta tête.'}}},
    {id:'j3',d:-3,t:'Rien de nouveau',se:'Pas de séance, ou un appel court : on ne fait que répéter.',tools:[],x:['coh','img1','ancrage'],m:'Plus rien de nouveau : ta routine, trois minutes d’imagerie, ta respiration. Dors bien.',
      f:{combat:{se:' Combat : après la pesée, un point court (récupération, sommeil, routine du matin). Shadow court de trois minutes avec les images, la veille.',x:['coh','img1','ima','ancrage','shadow'],m:'Plus rien de nouveau : ta routine, trois minutes d’imagerie, un shadow court avec tes images, ta respiration. Après la pesée, récupère et garde ta routine. Dors bien.'},
        collectif:{se:' Collectif : veille de match (sommeil, déplacement, routine du matin).',x:['coh','img1','ima','ancrage'],m:'Plus rien de nouveau : ta routine, trois minutes d’imagerie, ta respiration. La veille, vois-toi dans le match. Dors bien.'},
        golf:{se:' Golf : reconnaissance du parcours et routine du matin.',x:['coh','img1','ima','ancrage'],m:'Plus rien de nouveau : ta routine, ton imagerie du parcours, ta respiration. La veille, vois-toi sur tes premiers coups. Dors bien.'},
        tir:{se:' Tir / arc : repérage du stand ou du pas de tir et routine du matin.',x:['coh','img1','ima','ancrage'],m:'Plus rien de nouveau : ta routine, ton imagerie de la série, ta respiration. La veille, vois-toi sur tes premiers tirs. Dors bien.'},
        tennis:{se:' Tennis : repérage du site (surface, balles, horaires) et routine du matin.',x:['coh','img1','ima','ancrage'],m:'Plus rien de nouveau : ta routine, ton imagerie du match, ta respiration. La veille, vois-toi sur tes premiers points. Dors bien.'},
        endurance:{se:' Endurance : imagerie du parcours (départ, passages clés, arrivée) et veille de course (sommeil, routine du matin).',x:['coh','img1','ima','ancrage'],m:'Plus rien de nouveau : ta routine, ton imagerie du parcours, ta respiration. La veille, vois ton départ, tes passages clés et ton arrivée. Dors bien.'}}},
    {id:'j0',d:0,t:'Jour J',se:'Pas de séance.',tools:[],x:['rituel'],m:'C’est le jour. Ta routine, ton mot-clé, et le moment présent. Rien à remplir aujourd’hui.'},
    {id:'jp2',d:2,t:'Bilan',se:'Débrief de la compétition, à froid.',tools:[],test:'postcompet',x:[],m:'Ta compétition est passée. Prends dix minutes pour ton bilan, à froid. On en parle à la prochaine séance.'}
  ];
  function cpData(){var c=store.__compet;return c&&c.date&&!c.deleted?c:null}
  function cpFamOf(s){return s&&typeof SPORTS!=='undefined'&&SPORTS[s]?SPORTS[s].fam:''}
  function cpFam(){return cpFamOf(v('f-sport')||'')}
  function cpSteps(c,sp){var sk=sp===undefined?(v('f-sport')||''):sp,fam=cpFamOf(sk),six=c.w===6,mid=CP_MID[sk],n=mid?Math.max(1,Math.min(4,c.n||1)):1;
    var list=CP_STEPS.filter(function(x){return six||!x.w6}).map(function(x){var o=x.f&&(x.f[sk]||x.f[fam])||null;
      return {id:x.id,d:x.id==='jp2'?n+1:x.d,t:six&&x.t6?x.t6:x.t,se:(six&&x.se6?x.se6:x.se)+(o&&o.se?o.se:''),tools:(six&&x.tools6?x.tools6:x.tools||[]).concat(o&&o.tools?o.tools:[]).filter(function(id){return TM.tests[id]}),test:x.test&&TM.tests[x.test]?x.test:'',x:o&&o.x?o.x:x.x,c:(x.c||[]).concat(six&&x.c6?x.c6:[]),m:o&&o.m?o.m:x.m}});
    for(var k=1;k<n;k++)list.push({id:'jr'+k,d:k,t:mid.t,se:mid.se,tools:[],test:'',x:mid.x,c:[],m:mid.m});
    list.sort(function(a,b){return a.d-b.d});return list}
  window.cpGets=function(c,sp){return cpSteps(c,sp).map(function(x){return {id:x.id,d:x.d,want:x.x.length,got:x.x.filter(function(k){return cpRef(CP_R[k])}).length,titles:x.x.map(function(k){var e=cpRef(CP_R[k]);return e?e.t:'?'})}})};
  function cpDate(c,d){var t=new Date(c.date+'T12:00:00');t.setDate(t.getDate()+d);return t}
  function cpYmd(t){return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
  function cpRef(ref){var all=afExoAll();return all.filter(function(x){return x.k===ref.k&&(ref.id?x.id===ref.id:x.t===ref.t)})[0]||null}
  /* 5.12.88 : un test d'une étape peut être envoyé pour que l'athlète le remplisse seule (puis relu en séance) ou rempli ensemble si elle n'a pas eu le temps. Un seul test à la fois dans son espace. */
  function cpTool(r,id){var af=afData(r),can=ATH_IDS.indexOf(id)>-1&&afOk(TM.tests[id],afSport()),o={id:id,label:tname(id),canSend:can,sent:'',got:''};
    if(can&&af.t&&af.t.id===id){var got=afRecus().filter(function(x){return x.kind==='test'&&x.tid===id&&(Date.parse(x.at)||0)>=af.t.at}),lt=afLast(got);o.sent=fd(af.t.at);o.got=lt?fd(lt):''}
    return o}
  function cpView(r){var c=cpData();if(!c)return {on:false,multi:!!CP_MID[v('f-sport')||''],dw:cpFam()==='endurance'?6:4};var today=cpYmd(new Date()),st=c.st||{},J=Math.round((new Date(c.date+'T12:00:00')-new Date(today+'T12:00:00'))/864e5),next=null;
    var steps=cpSteps(c).map(function(x){var dd=cpYmd(cpDate(c,x.d)),s=st[x.id]||{},state=s.s==='sent'?'sent':s.s==='skip'?'skip':dd<=today?'ready':'later';if(!next&&state!=='sent'&&state!=='skip')next=x.id;
      return {id:x.id,label:(x.d<0?'J'+x.d:x.d>0?'J+'+x.d:'Jour J')+' · '+cpDate(c,x.d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}),title:x.t,se:x.se,tools:x.tools.map(function(id){return cpTool(r,id)}),gets:x.x.map(function(k){var e=cpRef(CP_R[k]);return e?e.t:''}).filter(Boolean).concat(x.c.map(function(k){return 'Carnet '+((window.carnetTitle&&window.carnetTitle(k))||k)})).concat(x.test?['Questionnaire « '+tname(x.test)+' »']:[]),state:state,at:s.at?fd(s.at):''}});
    return {on:true,n:CP_MID[v('f-sport')||'']?Math.max(1,Math.min(4,c.n||1)):1,date:new Date(c.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),j:J,w:c.w,steps:steps,next:next}}
  function cpSend(r,sid){
    var c=cpData();if(!c)return;var x=cpSteps(c).filter(function(y){return y.id===sid})[0];if(!x)return;
    var af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.slice()};
    if(x.test&&af.t&&af.t.id!==x.test&&!confirm('Cette étape envoie le questionnaire « '+tname(x.test)+' » à la place de « '+tname(af.t.id)+' ». Continuer ?'))return;
    var prevX=c.cx||[],prevC=c.cc||[],newX=x.x.map(function(k){return cpRef(CP_R[k])}).filter(Boolean);
    af.x=af.x.filter(function(y){return prevX.indexOf(y.k+':'+y.id)<0});newX.forEach(function(e){if(!af.x.some(function(y){return y.k===e.k&&y.id===e.id})&&af.x.length<10)af.x.push(e)});
    af.c=af.c.filter(function(y){return prevC.indexOf(y.id)<0});x.c.forEach(function(k){if(!af.c.some(function(y){return y.id===k})&&af.c.length<8)af.c.push({id:k})});
    if(x.test)af.t={id:x.test};
    var body={t:af.t?{id:af.t.id}:null,c:af.c.map(function(y){return {id:y.id}}),x:af.x.map(function(y){var o={k:y.k,id:y.id,t:y.t,d:y.d||'',o:y.o||'',q:y.q||'',f:y.f||'',b:Array.isArray(y.b)?y.b:[]};if(y.r){o.r=y.r;o.m=y.m||5}if(afIm(y))o.im=1;return o}),s:afSport(),m:x.m,e:{d:c.date,t:'Compétition'}};
    afRun(api({act:'set',k:r.k,af:body}),'Envoi de l’étape…','Étape envoyée : '+x.t+'. Elle apparaît dans son espace.').then(function(ok){if(!ok)return;c.st=c.st||{};c.st[sid]={s:'sent',at:new Date().toISOString()};c.cx=newX.map(function(e){return e.k+':'+e.id});c.cc=x.c.slice();c.upd=new Date().toISOString();store.__compet=c;saveStore();afRedraw()});
  }
  /* 5.12.84 : étapes prêtes à envoyer, tous dossiers confondus (accueil, rubrique « À suivre »). Une seule étape par athlète : la première non envoyée ni sautée dont la date est arrivée ; plus rien une semaine après la compétition. */
  window.cpReady=function(){
    var out=[];try{var pl=(DB.peek()||{}).players||{},today=cpYmd(new Date());
      Object.keys(pl).forEach(function(id){var P=pl[id];if(!P||P.deleted||!P.data)return;var d=P.data,c=d.__compet;
        if(!c||!c.date||c.deleted||!d['f-nom'])return;
        var J=Math.round((new Date(c.date+'T12:00:00')-new Date(today+'T12:00:00'))/864e5);if(J<-7)return;
        var st=c.st||{},step=cpSteps(c,d['f-sport']||'').filter(function(x){var s=st[x.id]||{};return s.s!=='sent'&&s.s!=='skip'&&cpYmd(cpDate(c,x.d))<=today})[0];
        if(step)out.push({pid:id,name:d['f-nom'],step:step.id,title:step.t,d:step.d,J:J})});
    }catch(e){}
    return out};
  /* 5.12.144 (demande de Darius) : outils proposés par le skill d'analyse dans un document déposé pour un athlète, un client ou un parent (étiquette
     adnwin-outils, lue par ouvParse). Rangés dans le dossier (`store.__ouvAth`) ; rien n'est mis dans « À faire maintenant » sans clic de Darius ;
     un seul test à la fois : les autres restent en attente. */
  function ovClassify(id){
    var t=afTestCands().filter(function(c){return c.id===id})[0];if(t)return {id:id,kind:'test',name:t.label};
    var c=afCarCands().filter(function(x){return x.id===id})[0];if(c)return {id:id,kind:'carnet',name:c.label};
    var e=afExoAll().filter(function(x){return x.id===id||x.k+':'+x.id===id||String(x.id).split('.').pop()===id})[0];if(e)return {id:e.k+':'+e.id,kind:'exo',name:e.t};
    return {id:id,kind:'inconnu',name:(TM.tests[id]?tname(id)+' (non disponible pour '+(afIsPar()?'un parent':'cette personne')+')':id)}}
  function ovRead(html,titre){
    var o=ouvParse(html);if(!o.ouvrir.length&&!o.option.length)return false;
    var L=o.ouvrir.map(function(id){return {id:id,opt:false}}).concat(o.option.map(function(id){return {id:id,opt:true}})).map(function(x){var c=ovClassify(x.id);c.opt=x.opt;c.st=c.kind==='inconnu'?'inconnu':'attente';return c});
    store.__ouvAth={at:new Date().toISOString(),from:String(titre||'').slice(0,120),list:L};saveStore();return true}
  function ovView(r){var o=store.__ouvAth;if(!o||!o.list||!o.list.length)return null;var af=afData(r);
    var cur=function(x){return x.kind==='test'?(af.t&&af.t.id===x.id):x.kind==='carnet'?af.c.some(function(c){return c.id===x.id}):x.kind==='exo'?af.x.some(function(y){return y.k+':'+y.id===x.id}):false};
    var L=o.list.map(function(x){return {id:x.id,kind:x.kind,name:x.name,opt:!!x.opt,st:x.st==='attente'&&cur(x)?'envoye':x.st}});
    if(!L.some(function(x){return x.st==='attente'}))return null;
    return {from:o.from,date:fd(Date.parse(o.at)),list:L}}
  function ovSend(r,ids){
    var o=store.__ouvAth;if(!o)return;var af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.slice()};var sent=[],skip=[],test=null;
    o.list.forEach(function(x){if(ids.indexOf(x.id)<0||x.st!=='attente')return;
      if(x.kind==='test'){if(!test){test=x}return}
      if(x.kind==='carnet'){if(af.c.some(function(c){return c.id===x.id})){x.st='envoye';return}if(af.c.length>=8){skip.push(x.name);return}af.c.push({id:x.id});x.st='envoye';sent.push(x.name);return}
      if(x.kind==='exo'){if(af.x.some(function(y){return y.k+':'+y.id===x.id})){x.st='envoye';return}if(af.x.length>=10){skip.push(x.name);return}var e=afExoAll().filter(function(y){return y.k+':'+y.id===x.id})[0];if(!e)return;af.x.push(e);x.st='envoye';sent.push(x.name)}});
    if(test){if(af.t&&af.t.id!==test.id&&!confirm('Remplacer le test en cours « '+tname(af.t.id)+' » par « '+test.name+' » ? Les réponses déjà reçues restent dans le dossier.'))test=null;else{af.t={id:test.id};test.st='envoye';sent.push(test.name)}}
    if(!sent.length){AF.msg=skip.length?'Rien envoyé : limite atteinte (8 carnets, 10 exercices).':'Rien à envoyer : coche au moins un outil.';afRedraw();return}
    saveStore();
    var wait=o.list.filter(function(x){return x.kind==='test'&&x.st==='attente'}).length;
    afSave(r,af,'Envoi…','Mis dans « À faire maintenant » : '+sent.join(', ')+'.'+(wait?' '+wait+' autre'+(wait>1?'s tests restent':' test reste')+' en attente (un seul test à la fois).':'')+(skip.length?' Non envoyé (limite) : '+skip.join(', ')+'.':''));
  }
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-ov]');if(!b||AF.busy)return;var r=afAccess();if(!r)return;var a=b.dataset.ov;
    if(a==='send'){var ids=[].slice.call(document.querySelectorAll('[data-ov-id]')).filter(function(c){return c.checked}).map(function(c){return c.dataset.ovId});ovSend(r,ids);return}
    if(a==='one'){ovSend(r,[b.dataset.id]);return}
    if(a==='skip'){var o=store.__ouvAth;if(!o)return;o.list.forEach(function(x){if(x.id===b.dataset.id)x.st='ignore'});saveStore();afRedraw();return}
    if(a==='clear'){if(!confirm('Ignorer toutes les propositions restantes ?'))return;delete store.__ouvAth;saveStore();afRedraw();return}});
  function afSave(r,af,msg,ok){
    var cur=(r.af||{}),body={t:af.t?{id:af.t.id}:null,c:af.c.map(function(c){return {id:c.id}}),x:af.x.map(function(x){var o={k:x.k,id:x.id,t:x.t,d:x.d||'',o:x.o||'',q:x.q||'',f:x.f||'',b:Array.isArray(x.b)?x.b:[]};if(x.r){o.r=x.r;o.m=x.m||5}if(afIm(x))o.im=1;if(x.g>=1&&x.g<=6)o.g=x.g;return o}),s:afSport()};if(cur.m&&cpData())body.m=cur.m;if(cur.e&&cpData())body.e=cur.e;
    return afRun(api({act:'set',k:r.k,af:body}),msg,ok);
  }
  /* 5.12.102 : carte de la semaine. Individuel : graine propre ; groupe (même « Équipe ou groupe », plusieurs membres) : graine et lundi de départ communs, donc la même carte pour tous. */
  function cwTeam(){var t=String(store['f-equipe']||'').trim();return t&&typeof grOf==='function'&&grOf(store).length>1?t:''}
  function cwNew(r){var t=cwTeam(),mon=window.cartesSem?cartesSem.monday():'',seed='a:'+newKey().slice(0,16);
    if(t){seed='g:'+t.slice(0,60).replace(/[^\w:.\- ]/g,'_');var f=grOf(store).map(function(m){return grAccess(m.d)}).filter(function(x){return x&&x.af&&x.af.w&&x.af.w.s===seed})[0];if(f)mon=f.af.w.d}
    return {s:seed,d:mon}}
  function cwView(r){
    if(!window.cartesSem)return null;var w=(r.af||{}).w,o={on:!!w,team:cwTeam()};
    if(w){var n=cartesSem.week(w.d),c=n>=0?cartesSem.pick(w.s,n):null;if(c){o.text=c.text;o.src=c.src;o.tier=c.tier;o.color=c.color;o.since=fd(new Date(w.d+'T12:00:00'));cartesSem.css();o.html=cartesSem.html(c)}else o.wait=true}
    return o}
  /* 5.12.175 : régularité. Bande des 28 derniers jours (oldest -> today) : f = fait, m = prévu non fait (exercice quotidien), n = rien d'attendu, x = avant l'envoi. */
  function ymd(t){var d=new Date(t);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function afBande(done,sentAt,daily){var s='',now=Date.now(),sd=ymd(sentAt||now),n7=0,n28=0,exp7=0;
    for(var i=27;i>=0;i--){var k=ymd(now-i*864e5),f=!!done[k],after=k>=sd;if(f){s+='f';n28++;if(i<7)n7++}else if(!after)s+='x';else s+=daily?'m':'n';if(after&&i<7)exp7++}
    return {b:s,n7:n7,n28:n28,e7:exp7}}
  function afView(r){
    var af=afData(r),R=afRecus(),who=afIsPar()?'le parent':v('f-sport')==='cabinet'?'le client':'l’athlète';
    var test=null;if(af.t){var got=R.filter(function(x){return x.kind==='test'&&x.tid===af.t.id&&(Date.parse(x.at)||0)>=af.t.at}),lt=afLast(got);test={id:af.t.id,label:tname(af.t.id),sent:fd(af.t.at),got:lt?fd(lt):''}}
    var carnets=af.c.map(function(c){var got=R.filter(function(x){return x.kind==='carnet'&&x.ck===c.id&&(Date.parse(x.at)||0)>=c.at}),n=(store.__carnets||[]).filter(function(e){return !e.deleted&&e.k===c.id&&!e.cid}).length,lt=afLast(got),dn={};(store.__carnets||[]).forEach(function(e){if(!e.deleted&&e.k===c.id&&!e.cid&&e.date)dn[e.date]=1});var bd=afBande(dn,c.at,false);return {id:c.id,label:(window.carnetTitle&&window.carnetTitle(c.id))||c.id,sent:fd(c.at),got:lt?fd(lt):'',n:n,band:bd.b,r7:bd.n7,r28:bd.n28}});
    var exos=af.x.map(function(x){var key=x.k+':'+x.id,got=R.filter(function(y){return y.kind==='fait'&&y.xid===key&&(Date.parse(y.at)||0)>=x.at}),lt=afLast(got),dn={};got.forEach(function(y){var t=Date.parse(y.at);if(t)dn[ymd(t)]=1});var g=x.g>=1&&x.g<=6?x.g:7,bd=afBande(dn,x.at,g===7),gi=got.filter(function(y){return y.im}).sort(function(a,b){return (Date.parse(a.at)||0)-(Date.parse(b.at)||0)}).slice(-6);return {id:key,g:g,band:bd.b,r7:bd.n7,e7:Math.min(g,bd.e7),r28:bd.n28,label:x.t,kind:x.k==='resp'?'Respiration':x.k==='fiche'?'Fiche courte':'Exercice',sent:fd(x.at),n:got.length,got:lt?fd(lt):'',img:gi.length?'image : netteté '+gi.map(function(y){return y.im.n}).join(' → ')+', contrôle '+gi.map(function(y){return y.im.c}).join(' → '):''}});
    var list=AF.add==='test'?afTestCands().filter(function(c){return !af.t||c.id!==af.t.id}):AF.add==='carnet'?afCarCands().filter(function(c){return !af.c.some(function(y){return y.id===c.id})}):AF.add==='exo'?afExoCands().filter(function(c){return !af.x.some(function(y){return y.k+':'+y.id===c.id})}):null;
    return {test:test,carnets:carnets,exos:exos,add:AF.add,cands:list,who:who,maxC:af.c.length>=8,maxX:af.x.length>=10};
  }
  /* Suivi d'un coach (offre super ou coachsport) dans son dossier de l'espace Mentorat (5.12.76) : la même carte que la page, partie « suivi » */
  var FK='';
  /* 5.12.156 : chiffres d'usage du point du jour du coach (aucun contenu) : athlètes actifs, remplissage 28 jours, signaux en attente, traités sur 28 jours */
  function pjStatsShow(host,r){
    var id='pj-stats-coach',el=document.getElementById(id);if(!host.parentNode)return;
    if(!el){el=document.createElement('section');el.id=id;el.className='card';el.style.margin='0 0 12px';host.parentNode.insertBefore(el,host.nextSibling)}
    var x=r.pjs;if(!x){el.innerHTML='<h4 style="margin:0 0 4px">Point du jour de ses athlètes</h4><p class="tm-mut" style="margin:0">Aucun chiffre reçu pour l’instant (pas encore de point du jour actif, ou son espace pas rouvert depuis la mise à jour).</p>';return}
    var old=Date.now()-x.at>14*864e5;
    el.innerHTML='<h4 style="margin:0 0 4px">Point du jour de ses athlètes</h4><p style="margin:0"><b>'+x.n+'</b> athlète'+(x.n>1?'s':'')+' avec un point actif · remplissage <b>'+x.r+' %</b> sur 28 jours · <b>'+x.o+'</b> signal'+(x.o>1?'s':'')+' en attente · <b>'+x.t+'</b> traité'+(x.t>1?'s':'')+' sur 28 jours</p><p class="tm-mut" style="margin:4px 0 0;font-size:.85rem">Chiffres d’usage seuls, sans aucune réponse ni repère d’athlète · reçus le '+fd(x.at)+(old?' (anciens : il n’a pas ouvert son espace depuis)':'')+'.'+(x.n&&(x.r<50||x.o>=3)?' À reprendre en Mentorat : '+(x.r<50?'ses athlètes remplissent peu':'')+(x.r<50&&x.o>=3?' ; ':'')+(x.o>=3?'des signaux restent sans suite':'')+'.':'')+'</p>';
  }
  window.supCoachMount=function(host){
    if(!host||!window.ADNReact||!window.ADNReact.accessFollow)return;
    var oldS=document.getElementById('pj-stats-coach');if(oldS)oldS.remove();
    if(!sec()){afInvite(host);return}
    if(!items){host.hidden=true;if(!AF.loading){AF.loading=true;api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(function(){AF.loading=false;var h=document.getElementById('tm-access-follow');if(items&&h)window.supCoachMount(h)})}return}
    var nm=String(v('f-nom')||'').trim().toLowerCase(),r=items.filter(function(x){return x.offre!=='athlete'&&String(x.nom||'').trim().toLowerCase()===nm})[0];
    if(!r){FK='';afInvite(host);return}
    window.supCoachSeen(DB.current());
    if(FK!==r.k){FK=r.k;openK=r.k;if(pick&&pick.k!==r.k)pick=null;if(keys()[r.k]){docsLoad(r.k);}else{DOCS={k:r.k,busy:false,items:[],err:''};render()}}else render();
    pjStatsShow(host,r);
    window.supInbox().then(function(n){var bx=document.getElementById('v-tests');if(n&&bx&&/^#\/tests/.test(location.hash)&&typeof tmViewList==='function')tmViewList(bx)},function(){});
  };
  /* envoyé : marqué, ou déjà ouvert, ou accès créé avant 5.12.140 par le formulaire (lien remis à la création) */
  function afSent(r){return !!(r&&(r.envoi||r.n>0||!r.hors))}
  function afHost(){return document.getElementById('tm-athlete-follow')}
  function afIsPar(){return store.__role==='parent'}
  function afAccess(){var nm=String(v('f-nom')||'').trim().toLowerCase(),pa=afIsPar();if(!nm||!items)return null;return items.filter(function(x){return x.offre==='athlete'&&!!x.par===pa&&String(x.nom||'').trim().toLowerCase()===nm})[0]||null}
  /* 5.12.78 : sans accès, une ligne « Pas d'accès en ligne » + « Créer son accès » à l'endroit où viendra le bloc de suivi */
  function afInvite(host){host.hidden=false;var co=v('f-sport')==='coach',cb=v('f-sport')==='cabinet';
    var pa=afIsPar();window.ADNReact.athleteFollow(host,{state:{k:'invite',invite:true,prep:sec()&&!co,parent:pa,status:sec()?(co?'Pas d’accès en ligne pour ce coach.':(pa?'Espace parent':'Espace de suivi')+' pas encore préparé pour '+(pa?'ce parent':cb?'ce client':'cet athlète')+'. Rien n’est envoyé tant que tu ne cliques pas sur « Envoyer le lien ».'):'Accès en ligne : connecte-toi à « Accès et abonnements » pour le voir ou le créer.',bilan:'',note:'',trends:'',busy:AF.busy,msg:AF.msg,action:sec()?'Créer son accès':'Se connecter',todo:null}})}
  /* 5.12.140 (décision de Darius) : chaque dossier a son espace de suivi. « Préparer son espace » crée l'accès sans mail (offre athlète, niveau complet,
     sans limite, `hors` = payé hors appli) ; seul le nom est gardé sur le serveur. Darius prépare le contenu, puis décide d'envoyer le lien (`envoi`). */
  function afPrep(mi){
    var nom=String(v('f-nom')||'').trim().slice(0,80);if(!nom){alert('Donne d’abord un nom à ce dossier.');return}
    if(afAccess()){afRedraw();return}
    var mail=String(v('f-mail')||'').trim();if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail))mail='';
    var kc=newKey(),body={act:'create',nom:nom,mail:mail,niveau:'complet',offre:'athlete',hors:true,s:afSport()};if(afIsPar())body.par=true;else if(mi)body.mineur=true;
    AF.busy=true;AF.msg='Préparation de son espace…';afRedraw();
    api(body).then(function(j){var km=keys();km[j.k]=kc;km['L:'+j.k]=j.code;setKeys(km);return api({act:'list'})})
    .then(function(j){items=j.items||[];AF.busy=false;AF.msg='Espace prêt, lien non envoyé : prépare son contenu, puis « Envoyer le lien » quand tu le décides.';afRedraw()})
    .catch(function(x){AF.busy=false;AF.msg=(x&&x.message)||'Échec de la préparation.';afRedraw()});
  }
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-af-prep]');if(!b||AF.busy)return;var mi=b.dataset.afPrep==='mineur';
    if(!items){api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(function(){afPrep(mi)});return}afPrep(mi)});
  /* premier envoi du lien : mail obligatoire à ce moment-là, puis `envoi` côté serveur */
  function afFirstMail(r,u){var pr=String(r.nom||'').trim().split(/\s+/)[0]||'',cb=v('f-sport')==='cabinet';
    if(r.par)return 'Bonjour,\n\nComme convenu, voici le lien personnel de votre espace parent Mental Win : '+u+'\n\nVous y trouverez les documents et questionnaires que je vous adresse, et un carnet pour noter ce que vous observez à la maison. À la première ouverture, vous choisissez un code de 4 à 8 chiffres, qui vous sera demandé à chaque visite : ne le communiquez à personne, y compris à votre enfant. Rien ne reste enregistré sur l\'appareil après la fermeture de la page. Gardez ce mail : ce lien est votre seul accès.\n\nDarius, Mental Win\ndarius@mentalwin.fr';
    return r.mineur?'Bonjour,\n\nComme convenu, voici le lien personnel de l\'espace de suivi de '+pr+' : '+u+'\n\nÀ la première ouverture, le représentant légal lit et accepte les conditions d\'utilisation. Le lien fonctionne dans le navigateur, sans compte ni mot de passe. Gardez ce mail : ce lien est le seul accès. Ne le transférez à personne.\n\nDarius, Mental Win\ndarius@mentalwin.fr'
      :'Bonjour '+pr+',\n\nComme convenu, voici ton lien personnel pour ouvrir ton espace de suivi Mental Win : '+u+'\n\nTu y trouveras ce que nous avons prévu ensemble entre les séances'+(cb?'':' (tests, carnets, exercices)')+'. Il fonctionne dans ton navigateur, sans compte ni mot de passe. À la première ouverture, tu acceptes les conditions d\'utilisation. Garde ce mail : ce lien est ton seul accès. Ne le transfère à personne.\n\nDarius, Mental Win\ndarius@mentalwin.fr'}
  function afSend(r,how){
    var u=linkOf(r.k);if(!u)return;
    var mark=function(){if(afSent(r))return;api({act:'set',k:r.k,envoi:true}).then(function(){return api({act:'list'})}).then(function(j){items=j.items||[];afRedraw()}).catch(function(){})};
    if(how==='copy'){try{navigator.clipboard.writeText(u).then(function(){AF.msg='Lien copié : il est marqué comme envoyé.';mark();afRedraw()},function(){prompt('Copie ce lien :',u);mark()})}catch(x){prompt('Copie ce lien :',u);mark()}return}
    var m=r.mail||String(v('f-mail')||'').trim();
    if(!r.mail){m=prompt('E-mail '+(r.par?'personnel du parent (pas une adresse familiale ni celle de l’enfant)':r.mineur?'du représentant légal':'de '+r.nom)+' :',m||'');if(m===null)return;m=m.trim();if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(m)){AF.msg='E-mail non valide.';afRedraw();return}
      api({act:'set',k:r.k,mail:m}).then(function(){return api({act:'list'})}).then(function(j){items=j.items||[];afRedraw()}).catch(function(){})}
    location.href='mailto:'+encodeURIComponent(m).replace(/%40/g,'@')+'?subject='+encodeURIComponent(r.par?'Votre espace parent Mental Win':r.mineur?'Espace de suivi Mental Win':'Ton espace de suivi Mental Win')+'&body='+encodeURIComponent(afFirstMail(r,u));
    AF.msg='Mail préparé dans ta messagerie : le lien est marqué comme envoyé.';mark();afRedraw();
  }

  /* 5.12.128 : protocole en autonomie dans le dossier (r.pq tenu par le serveur) */
  var PQ={pick:'',draft:null,k:''};
  function pqTests(){var s=afSport();return ATH_IDS.filter(function(id){return AF_SUIVI.indexOf(id)<0&&TM.tests[id]&&afOk(TM.tests[id],s)}).map(function(id){return {id:id,label:tname(id)}}).sort(function(a,b){return a.label.localeCompare(b.label,'fr')})}
  function pqDraft(pid){
    var P=(window.protoDefs?window.protoDefs():[]).filter(function(p){return p.id===pid})[0];if(!P)return null;
    var ok=pqTests().map(function(x){return x.id}),car=(window.protoCarnets?window.protoCarnets(pid):[]).filter(function(k){return k!=='tcci'&&(!window.carnetSendable||window.carnetSendable(k))}).slice(0,8),ph=(P.phases||[]).slice(0,20);
    return ph.map(function(f,i){var t=(f.tests||[]).filter(function(id){return ok.indexOf(id)>-1})[0]||'',nx=ph[i+1];
      return {n:(function(x){return x.charAt(0).toUpperCase()+x.slice(1)})(String(f.titre||('Étape '+(i+1))).replace(/^(Contact|Séance|Semaine)\s*\d+\s*:\s*/i,'')).slice(0,80),t:t,c:car,m:String(f.entre||'').slice(0,500),d:nx&&isFinite(nx.ecart)?Math.max(0,Math.min(60,Math.round(nx.ecart))):7,g:(i===0||i===ph.length-1)?'retour':'auto'}})}
  function pqView(r){
    var q=r.pq,tl=function(id){return id?tname(id):''};
    if(q&&Array.isArray(q.steps)){
      var et={run:'Étape en cours',wait:'Réponse reçue : en attente de ton retour',next:'Étape terminée : la suivante s’ouvre '+(q.next?'le '+fd(q.next):'bientôt'),pause:'En pause',fini:'Programme terminé'}[q.st]||'';
      return {on:true,titre:q.titre,etat:(q.st==='fini'?'':'Étape '+(q.i+1)+' sur '+q.steps.length+' · ')+et,al:!!q.al,canGo:q.st!=='fini',paused:q.st==='pause',steps:q.steps.map(function(s,i){return {n:s.n,t:s.t,tl:tl(s.t),g:s.g,d:s.d,cur:i===q.i&&q.st!=='fini',done:i<q.i||q.st==='fini'}})}}
    if(PQ.k!==r.k){PQ={pick:'',draft:null,k:r.k}}
    var ch=(window.protoDefs?window.protoDefs():[]).filter(function(p){return !p.hidden}).map(function(p){return {id:p.id,titre:p.titre}}).sort(function(a,b){return a.titre.localeCompare(b.titre,'fr')});
    return {on:false,choices:ch,pick:PQ.pick,draft:PQ.draft?PQ.draft.map(function(s){return {n:s.n,t:s.t,tl:tl(s.t),g:s.g,d:s.d}}):null,tests:pqTests()};
  }
  function pqUi(ev){
    var b=ev.target.closest&&ev.target.closest('[data-pq]');if(!b||AF.busy)return;var a=b.dataset.pq,r=afAccess();if(!r)return;
    if(ev.type==='click'&&['pick','test','mode','delay'].indexOf(a)>-1)return;
    if(ev.type!=='click'&&['pick','test','mode','delay'].indexOf(a)<0)return;
    if(a==='pick'){PQ.pick=b.value;PQ.draft=b.value?pqDraft(b.value):null;PQ.titre=b.value?((window.protoDefs().filter(function(p){return p.id===b.value})[0]||{}).titre||''):'';afRedraw();return}
    var i=+b.dataset.i;
    if(a==='test'&&PQ.draft&&PQ.draft[i]){PQ.draft[i].t=b.value;afRedraw();return}
    if(a==='mode'&&PQ.draft&&PQ.draft[i]){PQ.draft[i].g=b.value==='retour'?'retour':'auto';afRedraw();return}
    if(a==='delay'&&PQ.draft&&PQ.draft[i]){var n=Math.round(+b.value);PQ.draft[i].d=isFinite(n)?Math.max(0,Math.min(60,n)):7;return}
    if(a==='launch'&&PQ.draft){
      if(r.af&&r.af.t&&!confirm('Le programme remplace le questionnaire et les carnets actuellement envoyés. Lancer ?'))return;
      var body={id:PQ.pick,titre:PQ.titre,s:afSport(),steps:PQ.draft.map(function(s){return {n:s.n,t:s.t,c:s.c,m:s.m,d:s.d,g:s.g}})};
      afRun(api({act:'set',k:r.k,pq:body}),'Lancement du programme…','Programme lancé : la première étape est dans son espace.').then(function(ok){if(ok){PQ.draft=null;PQ.pick=''}});return}
    if(a==='go'){if(r.pq&&r.pq.al&&!confirm('Une alerte a été repérée. As-tu lu ses réponses et fait le point avec la personne ? Débloquer la suite ?'))return;afRun(api({act:'set',k:r.k,pqAct:'go'}),'Ouverture de l’étape suivante…','Étape suivante ouverte dans son espace.');return}
    if(a==='pause'||a==='reprise'){afRun(api({act:'set',k:r.k,pqAct:a}),'Enregistrement…',a==='pause'?'Programme en pause.':'Programme repris.');return}
    if(a==='stop'){if(!confirm('Arrêter ce programme ? Les réponses déjà reçues restent dans le dossier.'))return;afRun(api({act:'set',k:r.k,pqAct:'stop'}),'Arrêt…','Programme arrêté.');return}
  }
  document.addEventListener('click',pqUi);document.addEventListener('change',pqUi);document.addEventListener('input',function(ev){var b=ev.target.closest&&ev.target.closest('[data-pq=delay]');if(b)pqUi({type:'change',target:b})});
  /* accueil, rubrique « À suivre » : programmes en autonomie qui attendent ton retour ou sont en pause sur alerte */
  window.pqWaiting=function(){
    if(!items){if(sec()&&!AF.loading){AF.loading=true;api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(function(){AF.loading=false})}return []}
    var pl={};try{var P=(DB.peek()||{}).players||{};Object.keys(P).forEach(function(id){var d=P[id]&&!P[id].deleted&&P[id].data;if(d&&d['f-nom'])pl[String(d['f-nom']).trim().toLowerCase()]=id})}catch(e){}
    return items.filter(function(r){return r.offre==='athlete'&&r.pq&&(r.pq.st==='wait'||r.pq.al)}).map(function(r){var q=r.pq;return {pid:pl[String(r.nom||'').trim().toLowerCase()]||'',name:r.nom,al:!!q.al,title:q.titre,step:(q.steps[q.i]||{}).n||'',since:q.al?q.alAt:q.wait}}).filter(function(x){return x.pid})};
  /* 5.12.142 (validé par Darius) : « Regard des parents » dans le dossier de l'athlète : notes du carnet « Ce que j'observe à la maison » des dossiers parents liés
     (même nom d'enfant, ou lien de dossier), en face du pouls de la semaine de l'athlète le plus proche (± 4 jours). Perception du parent, pas un fait ; rien n'est
     montré à l'athlète. Écart signalé à partir de 4 points sur 10. */
  function prEsc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
  function prParents(){var P=(DB.peek()||{}).players||{},me=normN(v('f-nom')),cur=DB.current(),out=[];if(!me)return out;
    Object.keys(P).forEach(function(id){var p=P[id];if(!p||p.deleted||!p.data||p.data.__role!=='parent')return;var d=p.data;
      if((d.__athleteId&&d.__athleteId===cur)||(!d.__athleteId&&normN(d['f-enfant'])===me))out.push({id:id,nom:String(d['f-nom']||'Parent'),notes:(d.__carnets||[]).filter(function(e){return e&&e.k==='parentobs'&&!e.deleted})})});
    return out}
  function prPouls(){var out=[];try{(typeof tmSessions==='function'?tmSessions('poulsathlete'):[]).forEach(function(se){var a=se.answers||{},g=function(k){var x=a[k]&&a[k].score;return typeof x==='number'?Math.round((x-1)/4*100)/10:null};var dt=String(se.date||se.updatedAt||se.createdAt||'').slice(0,10);if(dt)out.push({d:dt,som:g('pa4'),ene:g('pa1')})})}catch(e){}return out}
  function prNear(L,d){var t=Date.parse(d),best=null,bd=4.5*864e5;L.forEach(function(x){var dd=Math.abs(Date.parse(x.d)-t);if(dd<=bd){bd=dd;best=x}});return best}
  window.parentRegardMount=function(host){
    if(!host)return;var PS=prParents();if(!PS.length){host.hidden=true;host.innerHTML='';return}
    var pl=prPouls(),M={sem:'semaine',avant:'avant compét.',apres:'après compét.',evt:'événement'},N=function(x){return x==null||x===''?'–':String(x).replace('.',',')};
    var rows=[],txt=[],all=[];PS.forEach(function(p){p.notes.forEach(function(e){all.push({p:p.nom,e:e})})});
    all.sort(function(a,b){return String(b.e.date||b.e.at||'')<String(a.e.date||a.e.at||'')?-1:1});
    all.slice(0,10).forEach(function(x){var e=x.e,d=String(e.date||e.at||'').slice(0,10),q=prNear(pl,d),ec=[];
      if(q&&q.som!=null&&e.som!=null&&Math.abs(q.som-e.som)>=4)ec.push('sommeil');
      if(q&&q.ene!=null&&e.fat!=null&&Math.abs((10-q.ene)-e.fat)>=4)ec.push('fatigue / énergie');
      rows.push('<tr><td>'+prEsc(d.split('-').reverse().join('/'))+(PS.length>1?'<br><span class="tm-mut">'+prEsc(x.p)+'</span>':'')+'</td><td>'+prEsc(M[e.mom]||'')+'</td><td>'+N(e.som)+' · '+N(e.fat)+' · '+N(e.hum)+' · '+N(e.cha)+'</td><td>'+(q?N(q.som)+' · '+N(q.ene):'<span class="tm-mut">pas de pouls</span>')+'</td><td>'+(ec.length?'<b>écart : '+prEsc(ec.join(', '))+'</b>':'')+'</td></tr>');
      var t=[];if(e.dit)t.push('Ce qu’il ou elle dit du sport : '+e.dit);if(e.comp)t.push('Avant / après la compétition : '+e.comp);if(e.evt)t.push('Événement : '+e.evt);if(e.inq)t.push('Inquiétude : '+e.inq);if(e.bien)t.push('Ce qui va bien : '+e.bien);
      if(t.length)txt.push('<li><b>'+prEsc(d.split('-').reverse().join('/'))+'</b> : '+t.map(prEsc).join(' · ')+'</li>')});
    host.hidden=false;
    host.innerHTML='<section class="card" style="margin-bottom:12px"><h3>Regard des parents</h3><p class="tm-mut" style="margin:0 0 8px">Ce que '+(PS.length>1?'les parents observent':prEsc(PS[0].nom)+' observe')+' à la maison, en face du pouls de la semaine de l’athlète (± 4 jours). C’est la perception du parent, pas un fait : un écart est une piste à explorer. Rien de cela n’apparaît dans l’espace de l’athlète.</p>'+
      (all.length?'<div style="overflow-x:auto"><table class="tm-table" style="width:100%;font-size:.9rem"><thead><tr><th>Date</th><th>Moment</th><th>Parent : sommeil · fatigue · humeur · charge (sur 10)</th><th>Athlète : sommeil · énergie (sur 10)</th><th></th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div>'+(txt.length?'<details style="margin-top:8px"><summary>Ce que le parent a écrit</summary><ul>'+txt.join('')+'</ul></details>':''):'<p style="margin:0">Aucune note du parent pour l’instant. Envoie-lui le carnet « Ce que j’observe à la maison » depuis son dossier parent.</p>')+'</section>';
  };
  /* ---------- 5.12.151 : point du jour (suivi entre les séances, lot 1) ----------
     Réglage : af.pj = {q, f, s} (serveur). Lecture : la copie automatique chiffrée de son espace (sget avec son code, clé dérivée de la clé de son lien),
     déchiffrée ici, jamais par le serveur ; toutes les lectures se font à la demande, rien n'est gardé sur cet appareil. Pouls de la semaine déjà reçus : repris dans les courbes (1 à 5 -> 0 à 10). */
  var PDJC={},PDJE={},PDJS_SK={};
  var PDJ_POULS={pa1:'energie',pa2:'pression',pa3:'confiance',pa4:'sommeil',pa5:'envie',pa6:'douleur'};
  function pdjPouls(){
    if(typeof tmSessions!=='function'||!TM.tests.poulsathlete)return [];
    return tmSessions('poulsathlete').filter(function(se){return !se.deleted&&se.answers}).map(function(se){
      var v={},d=new Date(se.date?se.date+'T12:00:00':se.createdAt||0);Object.keys(PDJ_POULS).forEach(function(k){var a=se.answers[k];if(a&&typeof a.score==='number')v[PDJ_POULS[k]]=Math.round((a.score-1)*25)/10});
      return Object.keys(v).length?{id:'pouls-'+se.id,d:PDJ.ymd(d),v:v,m:'',pouls:1}:null}).filter(Boolean)}
  function pdjLoad(r,force){
    var c=PDJC[r.k];if(c&&(c.st==='loading'||(!force&&c.st==='ok'&&Date.now()-c.t<120000)))return;
    var code=codeOf(r.k),key=keys()[r.k];
    if(!code||!key){PDJC[r.k]={st:'nolink',t:Date.now()};return}
    PDJC[r.k]={st:'loading',t:Date.now()};
    fetch('/api/sup/sget',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:code}),cache:'no-store'}).then(function(x){return x.json().then(function(j){return [x.status,j]})}).then(function(x){
      var j=x[1];if(x[0]===404||(j&&j.e==='vide')){PDJC[r.k]={st:'ok',t:Date.now(),list:[],faits:{},moments:[],at:0};return}
      if(!j||!j.ok||!j.d)throw new Error(j&&j.e||'lecture');
      return crypto.subtle.digest('SHA-256',new TextEncoder().encode(key+'|sync')).then(function(h){return crypto.subtle.importKey('raw',h,'AES-GCM',false,['decrypt'])}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64u(j.d.iv)},k,unb64u(j.d.ct))}).then(function(pt){
        var o=JSON.parse(new TextDecoder().decode(pt)),raw=o&&o.data&&o.data.adnwin_sup_store,st={};try{st=JSON.parse(raw||'{}')||{}}catch(e){}
        PDJC[r.k]={st:'ok',t:Date.now(),list:Array.isArray(st.__pdj)?st.__pdj:[],faits:st.__faits&&typeof st.__faits==='object'?st.__faits:{},moments:Array.isArray(st.__moments)?st.__moments:[],at:j.at||0}});
    }).catch(function(e){PDJC[r.k]={st:'err',t:Date.now(),e:String(e&&e.message||'')}}).then(function(){afRedraw();pdjMatinRedraw()});
  }
  function pdjView(r){
    if(!window.PDJ||r.par)return null;
    var pj=(r.af||{}).pj||null,min=r.mineur===true,cab=v('f-sport')==='cabinet',ctx={cab:cab,min:min},E=PDJE[r.k];
    var lib=Object.keys(PDJ.ITEMS).map(function(id){var it=PDJ.ITEMS[id];return {id:id,n:it.n,q:PDJ.label(id,ctx),min:!!PDJ.NOT_MIN[id]}});
    var freq=Object.keys(PDJ.FREQ).map(function(f){return {id:f,label:PDJ.FREQ[f]}});
    var X=((r.af||{}).x||[]).filter(function(x){return x&&x.k!=='fiche'});
    var o={habits:[0,1,2].map(function(i){var h=pj&&pj.h&&pj.h[i];return h?h.t:''}),targets:X.map(function(x){var k=x.k+':'+x.id;return {k:k,t:x.t,n:pj&&pj.w&&pj.w[k]||0}}),prog:null,mots:(pdjWords()||PDJ.WORDS).join('\n'),on:!!pj,edit:!!E,f:(E&&E.f)||(pj&&pj.f)||'3',q:(pj&&pj.q)||PDJ.DEF.slice(),s:(pj&&pj.s)||['douleur'],freq:freq,lib:lib,summary:'',data:null};
    if(!pj)return o;
    PDJ.css();
    o.summary=PDJ.FREQ[pj.f]+' · depuis le '+fd(pj.at);
    pdjLoad(r);var c=PDJC[r.k];
    if(!c||c.st==='loading'){o.data={state:'loading',note:'',sig:[],learn:'',dots:'',rate7:'',rate28:'',rows:[],words:[]};return o}
    if(c.st==='nolink'){o.data={sig:[],learn:'',state:'nolink',note:'Son lien n’est pas enregistré sur cet appareil : enregistre-le (bouton plus bas) ou ouvre le coffre des clés pour lire ses réponses.',dots:'',rate7:'',rate28:'',rows:[],words:[]};return o}
    if(c.st==='err'){o.data={sig:[],learn:'',state:'err',note:'Lecture impossible pour le moment (réseau ou accès). Réessaie avec « Actualiser ».',dots:'',rate7:'',rate28:'',rows:[],words:[]};return o}
    var t=PDJ.ymd(),from=PDJ.add(t,-27),own=PDJ.points(c.list),all=PDJ.points(own.concat(pdjPouls().filter(function(p){return !own.some(function(e){return e.d===p.d})}))),r7=PDJ.rate(pj,own,7,t),r28=PDJ.rate(pj,own,28,t),sens=pj.s||['douleur'];
    var ids=PDJ.items(pj,ctx).slice();PDJ.items({q:Object.keys(PDJ_POULS).map(function(k){return PDJ_POULS[k]})},ctx).forEach(function(id){if(ids.indexOf(id)<0&&all.some(function(e){return e.d>=from&&typeof e.v[id]==='number'}))ids.push(id)});
    var last=own[own.length-1],hasP=all.some(function(e){return e.pouls&&e.d>=from});
    o.data={state:'ok',note:(own.length?'dernier point : '+fd(new Date(last.d+'T12:00:00')):'aucun point reçu pour l’instant')+(c.at?' · copie du '+new Date(c.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'')+(hasP?' · pouls de la semaine repris':''),
      dots:PDJ.dots(pj,own,t),rate7:r7.exp?r7.got+' / '+r7.exp:'—',rate28:r28.exp?r28.got+' / '+r28.exp:'—',
      rows:ids.map(function(id){var it=PDJ.ITEMS[id],lv=null;for(var i=all.length-1;i>=0;i--)if(typeof all[i].v[id]==='number'){lv=all[i];break}
        return {id:id,n:it.n,anchors:'0 = '+it.lo+' · 10 = '+it.hi,last:lv?'dernier : '+String(lv.v[id]).replace('.',',')+' ('+new Date(lv.d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+')':'pas de réponse',html:PDJ.curve(all,id,from,t,{label:it.n,marks:(function(){var sc=pdjLastSeance();return sc?[sc.date]:[]})()}),sens:sens.indexOf(id)>=0}}),
      since:(function(){var sn=pdjSince(r,pj,own,all,ctx);PDJS_SK[r.k]=function(){return pdjSkills(r,pj,ctx,sn,all)};delete sn.inP;delete sn.fromIso;return sn})(),
      prog:(function(){var F=c.faits||{},M=(c.moments||[]).filter(function(x){return x&&!x.deleted}),hab=(pj.h||[]).map(function(h){var a=PDJ.habitRate(h.id,own,7,t),b=PDJ.habitRate(h.id,own,28,t);return h.t+' : '+a.yes+' / '+a.n+' sur 7 jours, '+b.yes+' / '+b.n+' sur 28 jours'});
        var ex=X.map(function(x){var k=x.k+':'+x.id,m=PDJ.mastery(k,F,M),w=pj.w&&pj.w[k];return {t:x.t,st:m.st,label:m.label,detail:m.n+' fois dont '+m.real+' en situation réelle, sur '+m.weeks+' semaine'+(m.weeks>1?'s':'')+(w?' · cette semaine '+PDJ.weekCount(k,F,M,t)+' / '+w:'')}});
        var by={};M.forEach(function(e){if(typeof e.ta==='number'&&typeof e.tb==='number'){var o2=by[e.x]||(by[e.x]={n:0,s:0});o2.n++;o2.s+=e.ta-e.tb}});
        var best=Object.keys(by).filter(function(k){return by[k].n>=2&&by[k].s>0}).sort(function(a,b){return by[b].s/by[b].n-by[a].s/by[a].n}).slice(0,3).map(function(k){var x=X.filter(function(y){return y.k+':'+y.id===k})[0];return (x?x.t:k)+' : −'+String(Math.round(by[k].s/by[k].n*10)/10).replace('.',',')+' de tension en moyenne ('+by[k].n+' fois)'});
        return {habits:hab,exos:ex,best:best,moments:M.slice(-8).reverse().map(function(e){var x=X.filter(function(y){return y.k+':'+y.id===e.x})[0];return fd(e.at)+' · '+e.sit+(x?' · '+x.t:'')+(typeof e.ta==='number'&&typeof e.tb==='number'?' · tension '+e.ta+' → '+e.tb:'')})}})(),
      team:pdjTeam(),
      sig:pdjSig(r,own).map(function(x){return {text:x.text,type:x.type,state:x.state}}),learn:pdjLearn(pj,own,ctx),
      words:own.filter(function(e){return e.m&&e.d>=PDJ.add(t,-60)}).reverse().slice(0,20).map(function(e){return {d:new Date(e.d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}),m:e.m}})};
    return o;
  }
  /* ---------- 5.12.152 : signaux et carte « Ce matin » (lot 2) ----------
     Calcul sur cet appareil (PDJ.signals). États « Vu » / « Noté » dans les métadonnées du praticien (DB.meta pdjSeen, comprises dans ses sauvegardes) ;
     un signal noté ne revient pas avant 3 jours pour la même question, sauf aggravation. Mots d'alerte : liste de Darius (DB.meta pdjMots, dans ses sauvegardes), sinon celle de l'appli. */
  var MAT={all:false,open:'',loading:false,host:null};
  var PM_ACT={appel:'Appel passé',message:'Message envoyé',outil:'Outil envoyé',seance:'À voir en séance',vu:'Vu'};
  function pdjWords(){var t=DB.meta('pdjMots');return Array.isArray(t)&&t.length?t:null}
  function pdjSeen(){var m=DB.meta('pdjSeen');return m&&typeof m==='object'?m:{}}
  function pdjSig(r,own){
    var pj=(r.af||{}).pj;if(!pj)return [];var seen=pdjSeen(),now=Date.now();
    return PDJ.signals(pj,own,{today:PDJ.ymd(),comp:(r.af||{}).e,min:r.mineur===true,words:pdjWords()}).map(function(x){
      var k=r.k.slice(0,16)+'|'+x.key,st=seen[k],sup=seen[r.k.slice(0,16)+'|q|'+x.type+'|'+(x.item||'')];
      x.sk=k;x.state=st?st.act:'';
      if(!st&&sup&&now-sup.at<3*864e5&&!(x.dev&&sup.dev!=null&&x.dev>sup.dev+0.5))x.state='suivi';
      return x}).filter(function(x){return x.state!=='suivi'})}
  /* 5.12.153 : « Depuis la dernière séance » : période exacte depuis la dernière séance close du dossier (sinon l'activation), synthèse calculée, mots, envois reçus, ce qu'on a décidé */
  function pdjLastSeance(){var t=PDJ.ymd();return (store.__seances||[]).filter(function(x){return x&&!x.deleted&&x.status!=='open'&&/^\d{4}-\d{2}-\d{2}$/.test(String(x.date||''))&&x.date<=t}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0})[0]||null}
  function pdjTrend(id,all,from){
    var it=PDJ.ITEMS[id],inP=all.filter(function(e){return e.d>=from&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]}),ref=all.filter(function(e){return e.d<from&&e.d>=PDJ.add(from,-28)&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});
    if(inP.length<2||ref.length<3)return '';var m=inP.reduce(function(a,b){return a+b},0)/inP.length,d=m-PDJ.median(ref);
    if(Math.abs(d)<1)return it.n+' stable';var worse=it.bad==='low'?d<0:it.bad==='high'?d>0:false;return it.n+' en '+(d<0?'baisse':'hausse')+(worse?' (à regarder)':'')}
  function pdjSince(r,pj,own,all,ctx){
    var sc=pdjLastSeance(),t=PDJ.ymd(),from=sc?sc.date:(pj.at?PDJ.ymd(new Date(pj.at)):PDJ.add(t,-27)),inP=own.filter(function(e){return e.d>=from});
    var n=Math.max(1,Math.round((new Date(t+'T12:00:00')-new Date(from+'T12:00:00'))/864e5)+1),rt=PDJ.rate(pj,own,n,t);
    var parts=[(rt.exp?rt.got+' point'+(rt.got>1?'s':'')+' sur '+rt.exp+' prévu'+(rt.exp>1?'s':''):inP.length+' point'+(inP.length>1?'s':''))];
    PDJ.items(pj,ctx).forEach(function(id){var x=pdjTrend(id,all,from);if(x)parts.push(x)});
    var got=[];Object.keys(store.__tests||{}).forEach(function(tid){var k=(store.__tests[tid]||[]).filter(function(se){return se&&!se.deleted&&String(se.date||new Date(se.createdAt||0).toISOString().slice(0,10))>=from}).length;if(k&&TM.tests[tid])got.push(TM.tests[tid].title+(k>1?' ('+k+')':''))});
    var car=(store.__carnets||[]).filter(function(x){return x&&!x.deleted&&String(x.date||x.at||'').slice(0,10)>=from}).length;if(car)got.push(car+' note'+(car>1?'s':'')+' de carnet');
    var seen=pdjSeen(),noted=Object.keys(seen).filter(function(k){return k.indexOf(r.k.slice(0,16)+'|')===0&&k.indexOf('|q|')<0&&seen[k].at>=new Date(from+'T00:00:00').getTime()}).map(function(k){return seen[k].act+' le '+fd(seen[k].at)});
    var dc=(r.af||{}).dc||null;
    return {from:fd(new Date(from+'T12:00:00')),fromSeance:!!sc,sentence:parts.join(' · '),words:inP.filter(function(e){return e.m}).map(function(e){return {d:new Date(e.d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}),m:e.m}}),got:got,noted:noted,decide:sc&&sc.decide?String(sc.decide):'',decideShown:dc?dc.t:'',decideAt:dc&&dc.d?fd(new Date(dc.d+'T12:00:00')):'',fromIso:from,inP:inP};
  }
  function pdjSkills(r,pj,ctx,since,all){
    var ids=PDJ.items(pj,ctx),L=['# Point du jour depuis la '+(since.fromSeance?'dernière séance':'mise en route')+' ('+since.from+')','','Personne : '+(ctx.cab?'un client du cabinet':'un athlète')+(r.mineur?' mineur':'')+'. Fréquence : '+PDJ.FREQ[pj.f]+'. Échelle 0 à 10 (sens : '+ids.map(function(id){var it=PDJ.ITEMS[id];return it.n+' '+(it.bad==='low'?'10 = favorable':it.bad==='high'?'0 = favorable':'neutre')}).join(', ')+').','','Synthèse : '+since.sentence+'.',''];
    L.push('## Réponses','','| Date | '+ids.map(function(id){return PDJ.ITEMS[id].n}).join(' | ')+' |','|---|'+ids.map(function(){return '---'}).join('|')+'|');
    all.filter(function(e){return e.d>=since.fromIso}).forEach(function(e){L.push('| '+e.d+(e.pouls?' (pouls)':'')+' | '+ids.map(function(id){return typeof e.v[id]==='number'?String(e.v[id]).replace('.',','):''}).join(' | ')+' |')});
    if(since.words.length){L.push('','## Ses mots','');since.words.forEach(function(w){L.push('- '+w.d+' : « '+w.m+' »')})}
    if(since.noted.length)L.push('','## Signaux traités','',since.noted.map(function(x){return '- '+x}).join('\n'));
    if(since.got.length)L.push('','## Reçu sur la période','',since.got.map(function(x){return '- '+x}).join('\n'));
    if(since.decide)L.push('','## Ce qu’on a décidé à la dernière séance','',since.decide);
    var txt=L.join('\n');return typeof pseudo==='function'?pseudo(txt):txt;
  }
  /* 5.12.157 : vue d'équipe (même « Équipe ou groupe ») : moyenne du groupe par question et par jour sur 14 jours (jour compté dès 3 réponses), 3 athlètes au moins, et membres en signal */
  function pdjTeam(){
    var t0=String(store['f-equipe']||'').trim();if(!t0||typeof grOf!=='function')return null;
    var M=grOf(store).map(function(m){var r=grAccess(m.d);return r&&r.af&&r.af.pj?{m:m,r:r}:null}).filter(Boolean);if(M.length<3)return {name:t0,n:M.length,few:true,rows:[],sig:[],wait:0};
    var t=PDJ.ymd(),from=PDJ.add(t,-13),days={},ids=[],sig=[],wait=0;
    M.forEach(function(x){pdjLoad(x.r);var c=PDJC[x.r.k];if(!c||c.st==='loading'){wait++;return}if(c.st!=='ok')return;var own=PDJ.points(c.list);
      PDJ.items(x.r.af.pj,{min:x.r.mineur===true}).forEach(function(id){if(ids.indexOf(id)<0)ids.push(id)});
      own.filter(function(e){return e.d>=from}).forEach(function(e){var o=days[e.d]||(days[e.d]={});Object.keys(e.v).forEach(function(id){(o[id]=o[id]||[]).push(e.v[id])})});
      var sg=pdjSig(x.r,own).filter(function(z){return !z.state});if(sg.length)sig.push({name:x.r.nom,text:sg.map(function(z){return z.text}).join(' ; ')})});
    var L=Object.keys(days).sort().map(function(d){var v={};Object.keys(days[d]).forEach(function(id){var a=days[d][id];if(a.length>=3)v[id]=Math.round(a.reduce(function(p,q){return p+q},0)/a.length*10)/10});return {d:d,v:v,m:''}});
    var rows=ids.map(function(id){var it=PDJ.ITEMS[id],w=L.filter(function(e){return e.d>PDJ.add(t,-7)&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});return {id:id,n:it.n,mean:w.length?String(Math.round(w.reduce(function(p,q){return p+q},0)/w.length*10)/10).replace('.',','):'—',html:PDJ.curve(L,id,from,t,{h:48,label:it.n+' : moyenne du groupe'})}});
    return {name:t0,n:M.length,few:false,rows:rows,sig:sig,wait:wait};
  }
  /* 5.12.157 : exports d'une personne : page à imprimer à la charte (courbes, signaux, mots) et tableur (CSV, séparateur « ; », UTF-8) */
  function pdjRows(r){var c=PDJC[r.k];if(!c||c.st!=='ok')return null;return PDJ.points(c.list)}
  function pdjPrint(r){
    var own=pdjRows(r);if(!own)return;var pj=r.af.pj,ctx={cab:v('f-sport')==='cabinet',min:r.mineur===true},ids=PDJ.items(pj,ctx),t=PDJ.ymd(),from=PDJ.add(t,-27),E=function(x){return PDJ.esc(x)};
    var sig=pdjSig(r,own),r28=PDJ.rate(pj,own,28,t),W=own.filter(function(e){return e.m&&e.d>=from}).reverse();
    var h='<!doctype html><html lang="fr"><meta charset="utf-8"><title>Point du jour</title><style>body{font:14px/1.5 Georgia,serif;color:#16202a;max-width:760px;margin:28px auto;padding:0 18px}h1{font-size:22px;margin:0}h2{font-size:16px;margin:22px 0 6px;border-bottom:1px solid #ccd;padding-bottom:3px}.mut{color:#667}.row{margin:6px 0 12px;break-inside:avoid}.row b{display:block}.pdj-curve{color:#3b6ea5}table{border-collapse:collapse;width:100%;font-size:12px}td,th{border:1px solid #ccd;padding:3px 5px;text-align:center}th:first-child,td:first-child{text-align:left}@media print{button{display:none}}</style>'
      +'<p class="mut">Mental Win · Darius Nicaise Kudu</p><h1>Point du jour de '+E(r.nom)+'</h1><p class="mut">Du '+E(fd(new Date(from+'T12:00:00')))+' au '+E(fd(new Date(t+'T12:00:00')))+' · '+E(PDJ.FREQ[pj.f])+' · remplissage '+r28.got+' / '+r28.exp+' sur 28 jours</p>'
      +'<h2>Signaux</h2>'+(sig.length?'<ul>'+sig.map(function(z){return '<li>'+E(z.text)+(z.state?' · '+E(z.state):'')+'</li>'}).join('')+'</ul>':'<p class="mut">Aucun signal.</p>')
      +'<h2>Courbes (28 jours)</h2>'+ids.map(function(id){var it=PDJ.ITEMS[id];return '<div class="row"><b>'+E(it.n)+' <span class="mut">(0 = '+E(it.lo)+', 10 = '+E(it.hi)+')</span></b>'+PDJ.curve(own,id,from,t,{h:70,label:it.n})+'</div>'}).join('')
      +(W.length?'<h2>Ses mots</h2><ul>'+W.map(function(e){return '<li><span class="mut">'+E(fd(new Date(e.d+'T12:00:00')))+'</span> « '+E(e.m)+' »</li>'}).join('')+'</ul>':'')
      +'<h2>Réponses</h2><table><tr><th>Date</th>'+ids.map(function(id){return '<th>'+E(PDJ.ITEMS[id].n)+'</th>'}).join('')+'</tr>'+own.filter(function(e){return e.d>=from}).map(function(e){return '<tr><td>'+E(e.d)+'</td>'+ids.map(function(id){return '<td>'+(typeof e.v[id]==='number'?E(String(e.v[id]).replace('.',',')):'')+'</td>'}).join('')+'</tr>'}).join('')+'</table>'
      +'<p class="mut" style="margin-top:18px">Document du praticien. Repères de suivi, pas un diagnostic.</p><p><button onclick="print()">Imprimer ou enregistrer en PDF</button></p></html>';
    var w=window.open('','_blank');if(!w){AF.msg='Le navigateur a bloqué l’ouverture : autorise les fenêtres pour cette page.';afRedraw();return}w.document.write(h);w.document.close();
  }
  function pdjCsv(r){
    var own=pdjRows(r);if(!own)return;var pj=r.af.pj,ids=PDJ.items(pj,{cab:v('f-sport')==='cabinet',min:r.mineur===true}),H=(pj.h||[]),q=function(x){x=String(x==null?'':x);return /[;"\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
    var L=[['Date'].concat(ids.map(function(id){return PDJ.ITEMS[id].n}),H.map(function(h){return h.t}),['Mot']).map(q).join(';')];
    own.forEach(function(e){L.push([e.d].concat(ids.map(function(id){return typeof e.v[id]==='number'?String(e.v[id]).replace('.',','):''}),H.map(function(h){return e.h&&typeof e.h[h.id]==='number'?(e.h[h.id]?'fait':'pas fait'):''}),[e.m||'']).map(q).join(';'))});
    var blob=new Blob(['﻿'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a'),nm=String(r.nom||'personne').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');
    a.href=u;a.download='point-du-jour-'+nm+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},2000);
  }
  function pdjLearn(pj,own,ctx){var ids=PDJ.items(pj,ctx),n=ids.length?Math.min.apply(null,ids.map(function(id){return PDJ.learning(pj,own,id)})):0;return n<10?'Référence en construction : '+n+' point'+(n>1?'s':'')+' sur 10. D’ici là, seuls les seuils fixes (3 et moins, 8 et plus) et les mots d’alerte comptent.':''}
  function pdjTargets(){return (items||[]).filter(function(r){return r.offre==='athlete'&&!r.par&&r.actif!==false&&r.af&&r.af.pj})}
  function pdjPerson(r){var nm=String(r.nom||'').trim().toLowerCase();var p=DB.list().filter(function(x){return String(x.name||'').trim().toLowerCase()===nm&&x.role!=='parent'})[0];return p||null}
  function pdjMatinRedraw(){if(MAT.host&&document.body.contains(MAT.host))window.pdjMatin(MAT.host)}
  window.pdjMatin=function(host){
    MAT.host=host;if(!host)return;
    if(!window.PDJ||!sec()){host.hidden=true;return}
    if(!items){if(!MAT.loading){MAT.loading=true;api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(function(){MAT.loading=false;if(items){pdjMatinRedraw();try{if(window.inboxRefresh&&/^#\/?(accueil)?$/.test(location.hash||''))window.inboxRefresh()}catch(e){}}})}host.hidden=true;return}
    var T=pdjTargets();if(!T.length){host.hidden=true;return}
    PDJ.css();
    var wait=0,blind=0,rows=[],t=PDJ.ymd();
    T.forEach(function(r){pdjLoad(r);var c=PDJC[r.k];if(!c||c.st==='loading'){wait++;return}if(c.st!=='ok'){blind++;return}
      var own=PDJ.points(c.list),sig=pdjSig(r,own),open=sig.filter(function(x){return !x.state});if(!open.length)return;
      var p=pdjPerson(r);rows.push({r:r,p:p,sig:open,top:open[0],own:own})});
    rows.sort(function(a,b){return a.top.rank-b.top.rank||(b.top.dev||0)-(a.top.dev||0)});
    var strong=rows.filter(function(x){return x.top.rank<2}),rest=rows.filter(function(x){return x.top.rank>=2}),shown=MAT.all?rows:strong;
    var h='<section class="card pdj-matin" aria-label="Ce matin"><h3 style="margin:0 0 6px">Ce matin</h3>';
    if(wait)h+='<p class="tm-mut" style="margin:0">Lecture des points du jour… ('+(T.length-wait)+' / '+T.length+')</p>';
    else if(!rows.length)h+='<p style="margin:0"><span aria-hidden="true" style="color:#2f7d4f">●</span> Tout va bien pour '+(T.length-blind)+(T.length-blind>1?' personnes suivies':' personne suivie')+'.</p>';
    else{
      h+='<p style="margin:0 0 8px"><b>'+rows.length+' personne'+(rows.length>1?'s':'')+' à regarder</b>'+(strong.length<rows.length&&!MAT.all?' · '+strong.length+' en priorité':'')+'</p>';
      shown.forEach(function(x){
        var r=x.r,s0=x.sig.filter(function(z){return z.item})[0]||x.top,it=s0.item&&PDJ.ITEMS[s0.item],sp=x.p?(DB.peek().players[x.p.id].data||{})['f-sport']:'',where=sp==='cabinet'?'Cabinet':'Athlètes';
        h+='<div class="pdj-mrow" style="border-top:1px solid var(--line,#dde);padding:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>'+PDJ.esc(r.nom)+'</b><small class="tm-mut">'+where+'</small></div>'
          +'<ul style="margin:4px 0;padding-left:18px">'+x.sig.map(function(z){return '<li'+(z.type===1?' style="font-weight:600"':'')+'>'+PDJ.esc(z.text)+'</li>'}).join('')+'</ul>'
          +(it?'<div style="max-width:320px" aria-label="'+PDJ.esc(it.n)+' sur 14 jours">'+PDJ.curve(x.own,s0.item,PDJ.add(t,-13),t,{h:40,label:it.n+' sur 14 jours'})+'</div>':'')
          +'<div class="actions" style="margin:6px 0 0;flex-wrap:wrap">'+(x.p?'<button type="button" class="sec tm-mini" data-pm="open" data-k="'+r.k+'">Ouvrir</button><button type="button" class="sec tm-mini" data-pm="tool" data-k="'+r.k+'">Envoyer un outil</button>':'<span class="tm-mut">Dossier introuvable (nom différent)</span>')+'<button type="button" class="sec tm-mini" data-pm="seen" data-k="'+r.k+'" aria-expanded="'+(MAT.open===r.k)+'">Vu</button></div>'
          +(MAT.open===r.k?'<div class="actions" style="margin:6px 0 0;flex-wrap:wrap" role="group" aria-label="Suite donnée">'+Object.keys(PM_ACT).map(function(a){return '<button type="button" class="'+(a==='vu'?'sec':'act')+' tm-mini" data-pm="note" data-act="'+a+'" data-k="'+r.k+'">'+PM_ACT[a]+'</button>'}).join('')+'</div>':'')+'</div>';
      });
      if(rest.length&&!MAT.all)h+='<button type="button" class="sec tm-mini" data-pm="all">Voir '+(rest.length>1?'les '+rest.length+' autres signaux':'l’autre signal')+'</button>';
      else if(MAT.all&&rest.length)h+='<button type="button" class="sec tm-mini" data-pm="less">Seulement les priorités</button>';
    }
    if(blind)h+='<p class="tm-mut" style="margin:6px 0 0;font-size:.85rem">'+blind+' personne'+(blind>1?'s':'')+' non lisible'+(blind>1?'s':'')+' sur cet appareil (lien non enregistré ou réseau).</p>';
    host.innerHTML=h+'<p class="tm-mut" style="margin:6px 0 0;font-size:.8rem">L’appli signale, tu décides. Rien n’est envoyé à la personne.</p></section>';host.hidden=false;
    host.onclick=function(ev){var b=ev.target.closest('[data-pm]');if(!b)return;var a=b.dataset.pm,r=(items||[]).filter(function(x){return x.k===b.dataset.k})[0];
      if(a==='all'||a==='less'){MAT.all=a==='all';pdjMatinRedraw();return}
      if(!r)return;var p=pdjPerson(r);
      if(a==='open'&&p){window.adnOpenPerson(p.id,'tests/suivi');return}
      if(a==='tool'&&p){AF.k=r.k;AF.add='exo';AF.msg='Choisis l’outil à mettre dans « À faire maintenant ».';window.adnOpenPerson(p.id,'tests/suivi');return}
      if(a==='seen'){MAT.open=MAT.open===r.k?'':r.k;pdjMatinRedraw();return}
      if(a==='note'){var c=PDJC[r.k];if(!c||c.st!=='ok')return;var m=pdjSeen(),now=Date.now();pdjSig(r,PDJ.points(c.list)).forEach(function(z){if(z.state)return;m[z.sk]={act:PM_ACT[b.dataset.act],at:now};m[r.k.slice(0,16)+'|q|'+z.type+'|'+(z.item||'')]={at:now,dev:z.dev==null?null:z.dev}});
        Object.keys(m).forEach(function(k){if(now-(m[k].at||0)>60*864e5)delete m[k]});DB.meta('pdjSeen',m);MAT.open='';pdjMatinRedraw();afRedraw();return}
    };
  };
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-pdjp]');if(!b)return;var r=afAccess();if(!r)return;var a=b.dataset.pdjp;
    if(a==='edit'){PDJE[r.k]={};afRedraw();return}
    if(a==='cancel'){delete PDJE[r.k];afRedraw();return}
    if(a==='reload'){pdjLoad(r,true);afRedraw();return}
    if(a==='print'){pdjPrint(r);return}
    if(a==='csv'){pdjCsv(r);return}
    if(a==='skills'){var f=PDJS_SK[r.k];if(!f)return;var txt=f();if(!store['ia-consent']&&!confirm('L’accord pour l’analyse par IA n’est pas coché dans ce dossier. Copier quand même (le nom n’est pas inclus) ?'))return;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){AF.msg='Copié : colle-le dans Claude avec ton skill de préparation de séance.';afRedraw()},function(){window.prompt('Copie ce texte :',txt)});return}
    if(a==='dcshow'){var sc=pdjLastSeance();if(!sc||!sc.decide)return;afRun(api({act:'set',k:r.k,af:grBody(r,{dc:{t:String(sc.decide).slice(0,400),d:sc.date}},afSport())}),'Envoi…','« Ce qu’on a décidé » est en tête de son point du jour.');return}
    if(a==='dchide'){afRun(api({act:'set',k:r.k,af:grBody(r,{dc:null},afSport())}),'Retrait…','Retiré de son point du jour.');return}
    if(a==='mots'){var ta=document.getElementById('pdj-mots');if(!ta)return;var L=ta.value.split('\n').map(function(x){return x.trim()}).filter(Boolean).slice(0,200);DB.meta('pdjMots',L.length?L:null);AF.msg='Mots d’alerte enregistrés ('+(L.length||PDJ.WORDS.length)+').';afRedraw();pdjMatinRedraw();return}
    if(a==='stop'){if(!confirm('Arrêter le point du jour ? Ses réponses déjà données restent lisibles tant que son espace existe ; le point disparaît de son espace à sa prochaine ouverture.'))return;afRun(api({act:'set',k:r.k,af:grBody(r,{pj:null},afSport())}),'Arrêt…','Point du jour arrêté.');return}
    if(a==='save'){
      var box=document.getElementById('pdj-set');if(!box)return;var f=(box.querySelector('input[name="pdj-f"]:checked')||{}).value||'3';
      var q=[].slice.call(box.querySelectorAll('[data-pdj-q]')).filter(function(x){return x.checked}).map(function(x){return x.dataset.pdjQ});
      var sn=[].slice.call(box.querySelectorAll('[data-pdj-s]')).filter(function(x){return x.checked}).map(function(x){return x.dataset.pdjS}).filter(function(id){return q.indexOf(id)>=0});
      var hb=[].slice.call(box.querySelectorAll('[data-pdj-h]')).map(function(x,i){return {id:'h'+(i+1),t:x.value.trim()}}).filter(function(x){return x.t});
      var wt={};[].slice.call(box.querySelectorAll('[data-pdj-w]')).forEach(function(x){var n=parseInt(x.value,10);if(n>=1&&n<=14)wt[x.dataset.pdjW]=n});
      if(!q.length){alert('Choisis au moins une question.');return}if(q.length>6){alert('Six questions au plus : décoche-en '+(q.length-6)+'.');return}
      var on=!!(r.af&&r.af.pj);delete PDJE[r.k];
      afRun(api({act:'set',k:r.k,af:grBody(r,{pj:{q:q,f:f,s:sn,h:hb,w:wt}},afSport())}),'Enregistrement…',on?'Réglage du point du jour enregistré.':'Point du jour activé : il apparaît en tête de son espace à sa prochaine ouverture.');return}
  });
  function afRedraw(){var h=afHost();if(h)window.supAthMount(h)}
  window.afRedrawExt=afRedraw;
  window.supAthMount=function(host){
    if(!host||!window.ADNReact||!window.ADNReact.athleteFollow)return;
    if(!sec()){afInvite(host);return}
    if(!items){host.hidden=true;if(!AF.loading){AF.loading=true;api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(function(){AF.loading=false;if(items)afRedraw()})}return}
    var r=afAccess();if(!r){afInvite(host);return}
    window.supAthSeen(DB.current());
    window.supInbox().then(function(n){var bx=document.getElementById('v-tests');if(n&&bx&&/^#\/tests/.test(location.hash)&&typeof tmViewList==='function')tmViewList(bx)},function(){});
    if(AF.k!==r.k){AF.k=r.k;AF.add='';AF.msg=''}
    host.hidden=false;
    var CBc=v('f-sport')==='cabinet',PAc=!!r.par,st=(PAc?'Espace parent':CBc?'Client suivi':'Athlète suivi')+(r.mineur?' (mineur)':'')+' · '+(PAc?((r.pinF||0)>=8?'CODE BLOQUÉ (8 essais faux)':r.pin?'code choisi':'code pas encore choisi')+' · ':'')+(afSent(r)?(r.envoi?'lien envoyé le '+fd(r.envoi):'lien envoyé'):'lien pas encore envoyé')+' · '+(r.actif?'accès actif':'accès suspendu')+' · '+(r.hors?'payé hors appli':'abonnement : '+(r.abo?(r.abo.st==='impayé'?'paiement refusé':r.abo.st):'pas encore payé'))+' · '+(r.exp?'valable jusqu’au '+fd(r.exp):'sans limite de durée')+' · dernière ouverture : '+(fd(r.last)||'jamais');
    window.ADNReact.athleteFollow(host,{state:{k:r.k,status:st,pq:PAc?null:pqView(r),todo:afView(r),ouv:ovView(r),compet:(CBc||PAc)?null:cpView(r),carte:PAc?null:cwView(r),pdj:PAc?null:pdjView(r),docs:adView(r),plan:PAc?null:plView(),mots:PAc?[]:motsView(),bilan:r.bilan||'',bilanH:r.bilanH||'',tele:r.tele||'',note:r.note||'',trends:PAc?'':suiviTxt(),busy:AF.busy,msg:AF.msg,hasLink:!!codeOf(r.k),sent:afSent(r),unsend:!!(r.hors&&r.envoi&&!r.n),parent:PAc,pinSet:!!r.pin||(r.pinF||0)>0,remind:PAc?'Si l’athlète est majeur : son accord avant de partager quoi que ce soit le concernant. Rien de ses réponses ni de ses propos n’apparaît ici.':'',who:PAc?'le parent':CBc?'le client':'l’athlète'}});
    msgMount(host,r);
  };
  /* 5.12.199 : fil de messages (texte seul) de l'athlète : Darius écrit sous « o » ; clé du fil gardée avec les autres clés de cet appareil (`F:<accès>`), déposée chiffrée dans l'emplacement « fil » de l'athlète et des parents rattachés */
  function msgDeposit(ak,T){var key=keys()[ak];if(!key)return Promise.reject(new Error('Clé de cet espace absente sur cet appareil : crée un nouveau lien depuis « Gérer l’accès ».'));
    return Promise.all([encr(key,{titre:'Messages',kind:'fil'}),encr(key,{t:T})]).then(function(x){return api({act:'dput',k:ak,s:'fil',m:x[0],d:x[1]})})}
  function msgRefresh(){return api({act:'list'}).then(function(j){items=j.items||[]})}
  function msgParents(r){return (items||[]).filter(function(x){return x.par&&r.fil&&x.fil===r.fil})}
  function msgMount(host,r){
    var box=document.getElementById('af-msg');
    if(!window.MWThread||!r||r.offre!=='athlete'){if(box)box.remove();return}
    if(!box){box=document.createElement('div');box.id='af-msg';host.parentNode.insertBefore(box,host.nextSibling)}
    if(r.par){var li=(items||[]).filter(function(x){return !x.par&&x.fil&&x.fil===r.fil})[0];
      box.removeAttribute('data-sig');box.innerHTML='<section class="card" style="margin-bottom:12px"><h3 style="margin:0 0 4px">Messages</h3><p class="tm-mut" style="margin:0">'+(r.fil?'Rattaché au fil de son enfant'+(li?' ('+esc(li.nom)+')':'')+' : il lit et écrit dans le même fil que son enfant et toi.':'Pas encore rattaché. Depuis le dossier de son enfant : « Rattacher un parent » dans Messages.')+'</p>'+(r.fil?'<div class="actions"><button type="button" class="sec" data-msg="detach" data-k="'+esc(r.k)+'">Détacher du fil</button></div>':'')+'</section>';return}
    var T=keys()['F:'+r.k]||'',pa=msgParents(r),sig=r.k+'|'+(r.fil||'')+'|'+(T?1:0)+'|'+pa.map(function(x){return x.k}).join(',')+'|'+(AF.msgBusy?1:0)+'|'+(AF.msgErr||'');
    if(box.getAttribute('data-sig')===sig)return;box.setAttribute('data-sig',sig);
    if(!r.fil||!T){box.innerHTML='<section class="card" style="margin-bottom:12px"><h3 style="margin:0 0 4px">Messages</h3><p class="tm-mut" style="margin:0 0 8px">'+(r.fil&&!T?'Le fil existe mais sa clé n’est pas sur cet appareil : ouvre-le depuis l’appareil qui l’a préparé.':'Un fil de texte entre toi et '+(v('f-sport')==='cabinet'?'ce client':'cet athlète')+(r.mineur?', où ses parents peuvent être rattachés':'')+'. Texte seulement, chiffré : le serveur ne lit rien. Pas pour les urgences ni les sujets sensibles.')+'</p>'+(r.fil&&!T?'':'<div class="actions"><button type="button" class="act" data-msg="open" data-k="'+esc(r.k)+'"'+(AF.msgBusy?' disabled':'')+'>Ouvrir le fil de messages</button></div>')+(AF.msgErr?'<p class="tm-hint" role="status">'+esc(AF.msgErr)+'</p>':'')+'</section>';return}
    box.innerHTML='<div id="af-msg-th"></div><section class="card" style="margin:-4px 0 12px"><b>Parents rattachés au fil</b> : '+(pa.length?pa.map(function(x){return esc(x.nom)+' <button type="button" class="sec" data-msg="detach" data-k="'+esc(x.k)+'" style="font-size:.85em">Détacher</button>'}).join(' · '):'aucun')+'<div class="actions" style="margin-top:6px"><button type="button" class="sec" data-msg="attach" data-k="'+esc(r.k)+'">Rattacher un parent</button></div>'+(AF.msgErr?'<p class="tm-hint" role="status">'+esc(AF.msgErr)+'</p>':'')+'</section>';
    window.MWThread.mount(box.querySelector('#af-msg-th'),{title:'Messages',me:'o',all:true,seen:'adnwin_msgseen:'+r.k,names:{o:'Moi',a:String(r.nom||'').split(/\s+/)[0]||'Athlète',p:'Parent'},
      notice:r.mineur?'Texte seulement. '+(pa.length?'Les parents rattachés lisent tout ce qui s’écrit ici : rien de sensible, cela se dit en séance.':'Aucun parent rattaché pour l’instant.'):'Texte seulement, chiffré. Rien de sensible : cela se dit en séance.',
      key:function(){return Promise.resolve(T)},get:function(since){return api({act:'mlist',k:r.k,since:since})},put:function(d){return api({act:'mput',k:r.k,d:d})},del:function(id){return api({act:'mdel',k:r.k,id:id})}});
  }
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-msg]');if(!b||AF.msgBusy)return;var a=b.getAttribute('data-msg'),k=b.getAttribute('data-k'),r=(items||[]).filter(function(x){return x.k===k})[0];if(!r)return;
    function done(m){AF.msgBusy=false;AF.msgErr=m||'';return msgRefresh().catch(function(){}).then(afRedraw)}
    function fail(e){return done(e&&e.message?e.message:'Échec. Réessaie.')}
    if(a==='open'){AF.msgBusy=true;var T=window.MWThread.newKey();api({act:'mlist',k:r.k,open:true}).then(function(){return msgDeposit(r.k,T)}).then(function(){var km=keys();km['F:'+r.k]=T;setKeys(km);return done('')},fail);return}
    if(a==='attach'){var T0=keys()['F:'+r.k];if(!T0)return;window.adnFind({title:'Rattacher quel parent au fil ?',filter:function(p){return p.role==='parent'},pick:function(id){var p=DB.peek().players[id];if(!p||!p.data)return;var nm=String(p.data['f-nom']||'').trim().toLowerCase(),pr=(items||[]).filter(function(x){return x.par&&String(x.nom||'').trim().toLowerCase()===nm})[0];
      if(!pr){AF.msgErr='Ce parent n’a pas encore d’espace : prépare d’abord son espace parent depuis son dossier.';afRedraw();return}
      AF.msgBusy=true;api({act:'mlink',k:r.k,p:pr.k}).then(function(){return msgDeposit(pr.k,T0)}).then(function(){return done('')},fail)}});return}
    if(a==='detach'){if(!confirm('Détacher ce parent du fil ? Il ne pourra plus le lire.'))return;var ch=(items||[]).filter(function(x){return !x.par&&x.fil&&x.fil===r.fil})[0];if(!ch){return}AF.msgBusy=true;api({act:'mlink',k:ch.k,p:r.k,off:true}).then(function(){return api({act:'ddel',k:r.k,s:'fil'})}).then(function(){return done('')},fail)}});
  function afRun(p,msg,ok){AF.busy=true;AF.msg=msg;afRedraw();return p.then(function(){return api({act:'list'})}).then(function(j){items=j.items||[];AF.busy=false;AF.msg=ok;afRedraw();return true}).catch(function(x){AF.busy=false;AF.msg=x.message||'Échec de l’enregistrement.';afRedraw();return false})}
  /* 5.12.77 : créer l'accès d'une personne depuis son dossier (athlète, client du cabinet, coach), sans ressaisie ; si l'accès existe, ouvrir sa carte */
  function prefillFrom(d){var co=d['f-sport']==='coach';draft={nom:String(d['f-nom']||'').slice(0,80),mail:String(d['f-mail']||'').trim().slice(0,120),off:co?(draft.off==='coachsport'?'coachsport':'super'):'athlete',pub:draft.pub||'adulte',niv:draft.niv||'complet',tst:draft.tst||'choisir',jours:draft.jours||''};fieldErrors={}}
  var pendingCreate=null;
  function decideCreate(d){
    var nm=String(d['f-nom']||'').trim().toLowerCase(),co=d['f-sport']==='coach',r=(items||[]).filter(function(x){return (co?x.offre!=='athlete':x.offre==='athlete')&&String(x.nom||'').trim().toLowerCase()===nm})[0];
    pick=null;fresh=null;
    if(r){openK=r.k;form=false}else{openK=null;draft={};prefillFrom(d);form=true}
  }
  function goCreate(){
    var d=Object.assign({},store);if(!String(d['f-nom']||'').trim()){alert('Donne d’abord un nom à ce dossier.');return}
    if(items)decideCreate(d);else pendingCreate=d; /* pas encore connecté : décision après la connexion (évite un doublon) */
    location.hash='#/supervises';render();
  }
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-af-create]');if(!b)return;
    if(!items&&sec()){api({act:'list'}).then(function(j){items=j.items||[]}).catch(function(){}).then(goCreate);return}goCreate()});
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-af-link]');if(!b)return;
    var nm=String(v('f-nom')||'').trim().toLowerCase(),co=v('f-sport')==='coach',pa=afIsPar(),r=(items||[]).filter(function(x){return (co?x.offre!=='athlete':(x.offre==='athlete'&&!!x.par===pa))&&String(x.nom||'').trim().toLowerCase()===nm})[0];if(!r)return;
    if(b.dataset.afLink==='pinreset'){if(!confirm('Réinitialiser le code de ce parent ? À sa prochaine ouverture, il en choisira un nouveau.'))return;afRun(api({act:'set',k:r.k,pinReset:true}),'Réinitialisation…','Code réinitialisé : il en choisira un nouveau à sa prochaine ouverture.');return}
    if(b.dataset.afLink==='save'){saveLink(r);return}
    if(!afSent(r)&&(b.dataset.afLink==='mail'||b.dataset.afLink==='copy')){afSend(r,b.dataset.afLink);return}
    if(b.dataset.afLink==='unsent'){api({act:'set',k:r.k,envoi:false}).then(function(){return api({act:'list'})}).then(function(j){items=j.items||[];afRedraw()}).catch(function(){});return}
    /* 5.12.133 : aperçu de son espace (lien « #! » : lecture seule, rien enregistré ni envoyé, voir public/superv) */
    if(b.dataset.afLink==='act'){var ca=codeOf(r.k);if(!ca)return;if(!confirm('Agir à sa place : tu vois et modifies son espace avec ses données réelles. Elle verra la date de ton intervention. Continuer ?'))return;var ka=keys()[r.k];var wa=window.open(location.origin+'/superv/#@'+ca+(ka?'~'+ka:''),'_blank');if(wa)try{wa.opener=null}catch(e){}if(!wa){AF.msg='Le navigateur a bloqué l’ouverture : autorise les fenêtres pour cette page.';afRedraw&&afRedraw()}return}
    if(b.dataset.afLink==='view'){var cv=codeOf(r.k);if(!cv)return;var kv=keys()[r.k];var w=window.open(location.origin+'/superv/#!'+cv+(kv?'~'+kv:''),'_blank');if(w)try{w.opener=null}catch(e){}if(!w){AF.msg='Le navigateur a bloqué l’ouverture : autorise les fenêtres pour cette page.';afRedraw()}return}
    var u=linkOf(r.k);if(!u)return;var pr=String(r.nom||'').trim().split(/\s+/)[0]||'';
    if(b.dataset.afLink==='mail'){var bd='Bonjour '+pr+',\n\nVoici de nouveau ton lien personnel : '+u+'\n\nC\'est le même lien qu\'avant : tes données sont toujours là. Garde ce mail précieusement et ne le transfère à personne.\n\nDarius, Mental Win\ndarius@mentalwin.fr';location.href='mailto:'+encodeURIComponent(r.mail||'').replace(/%40/g,'@')+'?subject='+encodeURIComponent('Ton lien Mental Win')+'&body='+encodeURIComponent(bd);return}
    try{navigator.clipboard.writeText(u).then(function(){AF.msg='Lien copié.';afRedraw()},function(){prompt('Copie ce lien :',u)})}catch(x){prompt('Copie ce lien :',u)}
  });
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-ad]');if(!b||AD.busy)return;
    var a=b.dataset.ad,r=afAccess();if(!r||AD.k!==r.k)return;
    if(a==='mode'){AD.mode=AD.mode===b.dataset.m?'':b.dataset.m;AF.msg='';afRedraw();return}
    if(a==='vsync'){var vs=document.getElementById('ad-vsec'),vp=document.getElementById('ad-vpw'),sv=vs?String(vs.value||'').trim():'',pv=vp?String(vp.value||''):'';
      if(sv)lss(SK,sv);
      if(!sec()){AD.err='Saisis ton secret administrateur.';afRedraw();return}
      if(!pv){AD.err='Saisis le mot de passe de synchronisation.';afRedraw();return}
      AD.err='';AF.msg='Synchronisation…';note='';afRedraw();
      vsync(pv).then(function(){if(keys()[r.k]){AD.k='';AF.msg='Éléments retrouvés sur cet appareil.'}else{AF.msg='';AD.err=note||'Rien retrouvé pour cette personne : vérifie le secret administrateur et le mot de passe, ou crée un nouveau lien depuis « Gérer l’accès ».'}afRedraw()});return}
    if(a==='file'){adFile(r);return}
    if(a==='write'){var t=String((document.getElementById('ad-wt')||{}).value||'').trim(),x=String((document.getElementById('ad-wx')||{}).value||'').trim(),kd=(document.getElementById('ad-wk')||{}).value||'bilan';
      if(!t||!x){AF.msg='Donne un titre et écris le texte.';afRedraw();return}adPut(r,{titre:t.slice(0,120),kind:kd,f:'html',html:adWriteHtml(t,x,kd)});return}
    if(a==='cr'&&window.scCrGet){var lab=b.dataset.label||'Compte rendu de séance';window.scCrGet(b.dataset.id).then(function(h){if(!h){AF.msg='Compte rendu introuvable sur cet appareil.';afRedraw();return}adPut(r,{titre:('Compte rendu · '+lab.replace(/ · .*$/,'')).slice(0,120),kind:'cr',f:'html',html:String(h)})});return}
    if(a==='open'){adOpen(r,b.dataset.s);return}
    if(a==='del'){if(!confirm('Supprimer ce document de son espace ? Il ne pourra plus le lire ni le télécharger.'))return;AD.busy=true;afRedraw();api({act:'ddel',k:r.k,s:b.dataset.s}).then(function(){AF.msg='Document supprimé.';adLoad(r)},function(e){AD.busy=false;AF.msg=e.message||'Suppression impossible.';afRedraw()});return}
  });
  document.addEventListener('change',function(ev){var t=ev.target;if(!t||!t.dataset||t.dataset.afFreq==null||AF.busy)return;var r=afAccess();if(!r)return;
    var af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.map(function(x){return Object.assign({},x)})};var e=af.x.filter(function(x){return x.k+':'+x.id===t.dataset.afFreq})[0];if(!e)return;
    var g=parseInt(t.value,10);if(g>=1&&g<=6)e.g=g;else delete e.g;afSave(r,af,'Enregistrement…','Fréquence enregistrée.')});
  /* 5.12.175 : exercices quotidiens sans retour depuis n jours (accès athlète actif, exercice envoyé depuis au moins n jours, fréquence « chaque jour »). Sert à relancer, rien n'est envoyé. */
  window.supExoStale=function(n){
    try{if(!items||!items.length)return [];n=n||3;var lim=Date.now()-n*864e5,P=(DB.peek&&DB.peek().players)||{},out=[];
      items.forEach(function(r){if(r.offre!=='athlete'||r.par||r.actif===false||(r.exp&&Date.now()>r.exp))return;
        var xs=((r.af&&r.af.x)||[]).filter(function(x){return x&&!(x.g>=1&&x.g<=6)&&(x.at||0)<lim});if(!xs.length)return;
        var pid=findDossier(r.nom,true),p=pid&&P[pid];if(!p||p.deleted||!p.data)return;var R=(p.data.__recus||[]).filter(function(y){return y&&!y.deleted&&y.kind==='fait'});
        var late=xs.filter(function(x){var key=x.k+':'+x.id,last=x.at;R.forEach(function(y){if(y.xid===key){var t=Date.parse(y.at)||0;if(t>last)last=t}});return last<lim});
        if(late.length){var l0=late.reduce(function(m,x){var key=x.k+':'+x.id,last=x.at;R.forEach(function(y){if(y.xid===key){var t=Date.parse(y.at)||0;if(t>last)last=t}});return Math.max(m,last)},0);out.push({pid:pid,name:r.nom,last:l0,days:Math.floor((Date.now()-l0)/864e5),n:late.length,t:late[0].t})}});
      return out}catch(e){return []}};
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-af]');if(!b||AF.busy)return;
    var a=b.dataset.af,r=afAccess();if(!r)return;
    var af=afData(r),id=b.dataset.id||'';af={t:af.t,c:af.c.slice(),x:af.x.slice()};
    if(a==='cwon'||a==='cwoff'){var cw=a==='cwon'?cwNew(r):null;afRun(api({act:'set',k:r.k,af:grBody(r,{w:cw},afSport())}),a==='cwon'?'Activation…':'Arrêt…',a==='cwon'?'Carte de la semaine activée : la première apparaît à sa prochaine ouverture.':'Carte de la semaine arrêtée (les cartes qu’il a gardées restent chez lui).');return}
    if(a==='add'){AF.add=AF.add===b.dataset.what?'':b.dataset.what;AF.msg='';afRedraw();return}
    if(a==='close'){AF.add='';afRedraw();return}
    if(a==='pick'&&AF.add==='test'){if(af.t&&!confirm('Remplacer le test en cours par « '+tname(id)+' » ? Les réponses déjà reçues restent dans le dossier.'))return;af.t={id:id};
      afSave(r,af,'Envoi du test…','Test envoyé : '+tname(id)+'. Il apparaît dans l’espace de '+(v('f-sport')==='cabinet'?'ton client':'ton athlète')+' à sa prochaine ouverture.').then(function(ok){if(ok){AF.add='';afRedraw()}});return}
    if(a==='pick'&&AF.add==='carnet'){if(af.c.length>=8)return;af.c.push({id:id});afSave(r,af,'Envoi du carnet…','Carnet envoyé.');return}
    if(a==='pick'&&AF.add==='exo'){if(af.x.length>=10)return;var e=afExoAll().filter(function(x){return x.k+':'+x.id===id})[0];if(!e)return;af.x.push(e);afSave(r,af,'Envoi de l’exercice…','Exercice envoyé : '+e.t+'.');return}
    if(a==='rmt'){if(!confirm('Retirer ce test de son espace ? Les réponses déjà reçues restent dans le dossier.'))return;af.t=null;afSave(r,af,'Retrait…','Test retiré.');return}
    if(a==='rmc'){af.c=af.c.filter(function(c){return c.id!==id});afSave(r,af,'Retrait…','Carnet retiré. Les notes déjà reçues restent dans le dossier.');return}
    if(a==='rmx'){af.x=af.x.filter(function(x){return x.k+':'+x.id!==id});afSave(r,af,'Retrait…','Exercice retiré.');return}
    if(a==='cpnew'){var dv=(document.getElementById('cp-date')||{}).value||'',wv=+((document.getElementById('cp-w')||{}).value||4);if(!/^\d{4}-\d{2}-\d{2}$/.test(dv)){AF.msg='Choisis la date de la compétition.';afRedraw();return}
      var nv=+((document.getElementById('cp-n')||{}).value||1);store.__compet={date:dv,w:wv===6?6:4,n:CP_MID[v('f-sport')||'']?Math.max(1,Math.min(4,nv||1)):1,st:{},cx:[],cc:[],at:new Date().toISOString(),upd:new Date().toISOString()};saveStore();AF.msg='Programme de compétition créé : envoie la première étape quand tu es prêt.';afRedraw();return}
    if(a==='cpsend'){cpSend(r,b.dataset.id);return}
    if(a==='cpskip'){var c0=cpData();if(!c0)return;c0.st=c0.st||{};c0.st[b.dataset.id]={s:'skip',at:new Date().toISOString()};c0.upd=new Date().toISOString();saveStore();afRedraw();return}
    if(a==='cpundo'){var c1=cpData();if(!c1||!c1.st)return;delete c1.st[b.dataset.id];c1.upd=new Date().toISOString();saveStore();afRedraw();return}
    if(a==='cptest'){var tid=b.dataset.id,aa=afData(r);aa={t:aa.t,c:aa.c.slice(),x:aa.x.slice()};
      if(aa.t&&aa.t.id!==tid&&!confirm('Remplacer le test en cours « '+tname(aa.t.id)+' » par « '+tname(tid)+' » ? Les réponses déjà reçues restent dans le dossier.'))return;
      aa.t={id:tid};afSave(r,aa,'Envoi du test…','Test envoyé : '+tname(tid)+'. Elle le remplit chez elle ; vous le relisez ensemble en séance.');return}
    if(a==='cptool'){var ns=tmCreate(b.dataset.id);ns.sport=v('f-sport')||ns.sport;saveStore();location.hash='#/t/'+b.dataset.id+'/'+ns.id;return}
    if(a==='cpdel'){if(!confirm('Supprimer ce programme de compétition ? Ce qui est déjà dans son espace y reste ; retire-le à la main si besoin.'))return;store.__compet={deleted:true,upd:new Date().toISOString()};saveStore();var a1=afData(r);afSave(r,{t:a1.t,c:a1.c.slice(),x:a1.x.slice()},'Mise à jour de son espace…','Programme supprimé ; le compte à rebours a disparu de son espace.');return}
    if(a==='plopen'){if(window.planOpen)window.planOpen();return}
    if(a==='pldep'){AF.busy=true;AF.msg='Dépôt du planning…';afRedraw();window.afPlanDeposit().then(function(m){AF.busy=false;AF.msg=m;afRedraw()});return}
    if(a==='plrm'){if(!confirm('Retirer le planning de son espace ?'))return;AF.busy=true;afRedraw();api({act:'ddel',k:r.k,s:'plan'}).then(function(){delete store.__plandep;saveStore();AF.busy=false;AF.msg='Planning retiré de son espace.';afRedraw()},function(e){AF.busy=false;AF.msg=e.message||'Retrait impossible.';afRedraw()});return}
    if(a==='seec'){if(window.carnetsOpen)window.carnetsOpen({only:[id]});return}
    if(a==='save'){var bv=(document.getElementById('af-bil')||{}).value||'',bh=bv?((document.getElementById('af-bilh')||{}).value||''):'',tl=(document.getElementById('af-tele')||{}).value||'',nv=String((document.getElementById('af-not')||{}).value||'').trim();
      afRun(api({act:'set',k:r.k,bilan:bv||null,bilanH:bh||null,tele:tl||null,note:nv||null}),'Enregistrement du suivi…','Suivi enregistré pour l’athlète.').then(function(ok){if(ok&&follow[r.k]){delete follow[r.k];followSave()}});return}
  });
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-sd]');if(!b)return;
    var a=b.dataset.sd,pid=DB.current(),rid=b.dataset.rid,tx='',redraw=function(){var bx=document.getElementById('v-tests');if(!bx)return;if(location.hash==='#/tests/dossier'&&typeof tmViewDossier==='function')tmViewDossier(bx);else if(typeof tmViewList==='function')tmViewList(bx)};
    if(a==='acces'){var nm=String(store['f-nom']||'').trim().toLowerCase(),rr=(items||[]).filter(function(x){return String(x.nom||'').trim().toLowerCase()===nm})[0];if(rr)openK=rr.k;else wantName=nm;location.hash='#/supervises';return}
    if(a==='comp'||a==='mark'||a==='unmark'){
      var tr=null;recvPatch(pid,rid,function(r){r.seen=true;tr=Object.assign({},r)});if(!tr)return;
      if(a==='comp'){var nm=v('f-nom');fichesLivrees(tr.txt||'',nm).then(function(fl){
        if(!lastAnalyse()&&!fl.liv.length){alert((fl.ok?'':'Les fiches déposées n\'ont pas pu être lues (ouvre d\'abord la page « Accès et abonnements », connecté). ')+'Rien n\'indique ce qui a déjà été livré : ni analyse enregistrée, ni fiche déposée qui corresponde à une problématique de la trame. Dépose les fiches dans « Documents du coach accompagné » ou clique sur « Marquer comme analysée ».');return}
        var cm=consigneComplement(tr,nm,fl.liv,fl.ex);try{navigator.clipboard.writeText(cm).then(function(){var m=document.getElementById('toolMsg');if(m)m.textContent='Complément copié : colle-le dans Claude ou Gemini (tes skills).';redraw()},function(){prompt('Copie ce texte :',cm)})}catch(x){prompt('Copie ce texte :',cm)}});return}
      if(a==='mark'){
        if(!confirm('Enregistrer que cette trame est analysée et que les documents sont livrés ? Les compléments ne porteront ensuite que sur ce qui change.'))return;
        var sn=trSnap(tr.txt||''),la=lastAnalyse(),now=new Date().toISOString();
        store.__analyses=store.__analyses||[];store.__analyses.push({id:'an'+Date.now().toString(36),v:(la&&la.v||0)+1,at:now,upd:now,rid:rid,probs:sn.probs,etapes:sn.etapes});saveStore();redraw();return}
      var la2=lastAnalyse();if(la2&&confirm('Annuler l\'enregistrement de l\'analyse n°'+(la2.v||1)+' ?')){la2.deleted=true;la2.upd=new Date().toISOString();saveStore();redraw()}
      return;
    }
    if(a==='proto'){if(typeof window.protoStart==='function')window.protoStart(b.dataset.pr);return}
    if(a==='autotoggle'){window.adnAutoTrame.set(!autoOn());redraw();return}
    if(a==='auto'){var rr0=null;recvPatch(pid,rid,function(r){r.drv='';rr0=r});if(!rr0)return;var mm=document.getElementById('toolMsg');if(mm)mm.textContent='Dépôt dans le Drive…';
      AQ.push({pid:pid,id:rid,nom:v('f-nom')});autoRun().then(function(n){if(mm)mm.textContent=n?'Déposée dans le Drive (« ADN Win trames à analyser ») : la tâche programmée de Claude l’analysera.':(note||'Dépôt impossible.');redraw()});return}
    if(a==='env'){store.__trameEnv=new Date().toISOString();saveStore();redraw();return}
    if(a==='unenv'){delete store.__trameEnv;saveStore();redraw();return}
    if(a==='read'){openD=openD===rid?null:rid;recvPatch(pid,rid,function(r){r.seen=true});redraw();return}
    if(a==='open'){recvPatch(pid,rid,function(r){r.seen=true});location.hash='#/t/'+b.dataset.tid+'/'+b.dataset.sid+'/resultat';return}
    if(a==='copy'||a==='ana'||a==='ia2'){
      var rr=null;recvPatch(pid,rid,function(r){r.seen=true;rr=Object.assign({},r)});if(!rr)return;
      if(a==='ana'&&rr.kind==='probleme'){
        var nm2=v('f-nom'),k2=null;(items||[]).forEach(function(x){if(!k2&&normT(x.nom)===normT(nm2))k2=x.key||x.k});
        (k2&&keys()[k2]?trameDeposee(k2):Promise.resolve('')).then(function(ex){
          var cm2=consigneClaude(rr,nm2)+(ex?'\n\nEXTRAITS DU SQUELETTE DÉJÀ LIVRÉ (à reprendre à l\'identique) :\n\n'+ex:'');
          try{navigator.clipboard.writeText(cm2).then(function(){var m=document.getElementById('toolMsg');if(m)m.textContent='Texte copié avec la consigne : colle-le dans Claude ou Gemini (tes skills).';redraw()},function(){prompt('Copie ce texte :',cm2)})}catch(x){prompt('Copie ce texte :',cm2)}});
        return}
      var msg=a==='copy'?(rr.txt||''):(a==='ana'?consigneClaude(rr,v('f-nom')):consigneIA(rr,v('f-nom')));
      var ok=a==='copy'?'Texte copié.':(a==='ana'?'Texte copié avec la consigne : colle-le dans Claude ou Gemini (tes skills).':'Consigne copiée : colle-la dans l\'IA de ton choix (ChatGPT, Gemini…).');
      try{navigator.clipboard.writeText(msg).then(function(){var m=document.getElementById('toolMsg');if(m)m.textContent=ok;redraw()},function(){prompt('Copie ce texte :',msg)})}catch(x){prompt('Copie ce texte :',msg)}
    }
  });
  /* Fiches du moment (même identifiants que supFicheId dans le contrôleur des coachs accompagnés) : à tenir à jour avec CS_MOIS. */
  function ficheId(o,t){return 'f-'+(o||'cs')+'-'+String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)}
  var FICHES=[['',"Le premier mot après un match"],['',"Le bilan de mi-saison en 10 minutes"],['',"Une règle de groupe que tout le monde connaît"],['super',"Le cadre de la première séance"],['super',"Ce que je ne dis pas"],['super',"Mon rituel de clôture"],['ath',"Ma phrase de reprise"],['ath',"Mon rituel avant de commencer"],['ath',"Mes trois victoires de la semaine"]].map(function(x){return {o:x[0],id:ficheId(x[0],x[1]),titre:x[1]}});
  function fichesFor(off){var o=off==='super'?'super':off==='athlete'?'ath':'';return FICHES.filter(function(f){return f.o===o})}
  var CSIDS=['emotionssport','savoiretresport','autonomiesport','presencesport','efficacitesport','groupesport','chargesport','cadresport','parentssport','departsport','pressionsport','engagementsport','debutsport','debriefsport','expresssport','poulsgroupe','entretien','relationcoach','cohesion','smart','precompet','postcompet','anxetat','sommeil','bilansport'];
  /* liste fermée de l'offre « athlète suivi » : la même est dans functions/api/sup/[op].js (ATH_IDS), à modifier aux deux endroits */
  var ATH_IDS=['izof','routine','poulsathlete','expressathlete','trameathlete','visioathlete','checkup','forcementale','habiletes','habiletesbase','confiance','precompet','postcompet','anxetat','flow','resilience','perfectionnisme','motivation','sommeil','fatigue','equilibre','blessure','arretblessure','apresblessure','poids','smart','identite','personnalite','moteurs','workaholisme','epuisement','mtq10','bmss','apsq','procrastination','organisation','estime','parent','parentvecu','ecolediff','ecolediffparent','etudesdiff','activite','habitude','anxcab','deuil','couple','transition','douleur','obsessions','pleineconscience','phq9','gad7','isi','who5','swls','audit','fagerstrom','cast','pcl5'];
  function csOutils(){return typeof TM_CSOUTILS!=='undefined'?TM_CSOUTILS:[]}
  function cands(off,csp){
    if(off==='coachsport')return CSIDS.filter(function(id){return TM.tests[id]}).concat(csOutils().map(function(x){return 'outil'+x.id})).concat(['outilsuivi']);
    if(off==='athlete')return TM.order.filter(function(id){return ATH_IDS.indexOf(id)>-1});
    return TM.order.filter(function(id){var t=TM.tests[id],o=t.only;if(o&&o.length&&o.indexOf('cabinet')>-1&&o.indexOf('coach')<0)return false;if(!csp&&CSIDS.indexOf(id)>-1)return false;return true}).concat(csOutils().filter(function(x){return !x.cs}).map(function(x){return 'outil'+x.id})).concat(['outilsuivi'])}
  function tname(id){if(id==='outilsuivi')return 'Carnet « Suivi de la semaine » (envoi aux athlètes)';if(/^outil/.test(id)){var o=csOutils().filter(function(x){return 'outil'+x.id===id})[0];if(o)return 'Boîte à outils : '+o.titre}try{return TM.resolve(TM.tests[id],null,'autre').title}catch(e){return id}}


  function todoFold(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
  function todoList(r){return cands(r.offre||'super',true).filter(function(id){return !/^outil/.test(id)&&id!=='outilsuivi'}).map(function(id){return {id:id,label:tname(id),l:todoFold(tname(id))}})}
  function todoGroups(r){if(r.offre==='athlete')return [];var q=todoFold((todoDraft[r.k]||{}).q),L=todoList(r);if(q&&L.some(function(x){return x.l===q}))return [];var used={},out=[];function add(title,ids){var t=ids.filter(function(id){return !used[id]}).map(function(id){return L.filter(function(x){return x.id===id})[0]}).filter(function(x){return x&&(!q||x.l.indexOf(q)>-1)});t.forEach(function(x){used[x.id]=1});if(t.length)out.push({title:title,tools:t.map(function(x){return {id:x.id,label:x.label}})})}TM_THEMES.forEach(function(g){add(g.label,g.tests.filter(function(id){return L.some(function(x){return x.id===id})}))});add('Autres tests',L.map(function(x){return x.id}));return out}
  function followSave(){try{localStorage.setItem('adnwin_suividrafts',JSON.stringify(follow));return true}catch(e){return false}}
  function hasFollow(){return Object.keys(follow).length>0}
  var followStatus='',todoDraft={};
  function rememberFollow(r){
    var b=document.getElementById('ac-bil-'+r.k.slice(0,8)),n=document.getElementById('ac-not-'+r.k.slice(0,8));if(!b||!n)return;
    if((r.bilan||'')===b.value&&(r.note||'')===n.value)delete follow[r.k];else follow[r.k]={bilan:b.value,note:n.value};var kept=followSave();
    followStatus=!kept?'Brouillon non enregistré sur cet appareil : garde cet écran ouvert.':follow[r.k]?'Brouillon conservé sur cet appareil · non enregistré pour la personne.':'Suivi enregistré pour la personne.';
  }
  function captureForm(){['nom','mail','off','niv','tst','jours','pub'].forEach(function(k){var e=document.getElementById('ac-'+k);if(e)draft[k]=e.value})}



    function render(){
    var groups=[];
    if(pick){var candidates=cands(pick.off,pick.csp),used={};function group(title,ids){if(!ids.length)return;ids.forEach(function(id){used[id]=1});groups.push({title:title,tools:ids.map(function(id){return {id:id,label:tname(id),selected:!!pick.sel[id]}})})}
      if(pick.off==='coachsport'){group('Questionnaires du parcours',candidates.filter(function(id){return !/^outil/.test(id)}));group('Boîte à outils',candidates.filter(function(id){return /^outil/.test(id)}))}else TM_THEMES.forEach(function(g){group(g.label,g.tests.filter(function(id){return candidates.indexOf(id)>-1&&!used[id]}))});group('Autres tests',candidates.filter(function(id){return !used[id]}));
    }
    var ST={note:note,vault:VST,fresh:fresh?{name:fresh.nom,url:fresh.pay||link(fresh.code,fresh.key),payment:!!fresh.pay,mailable:!fresh.pay&&!!fresh.mail,resend:!!fresh.resend}:null,returns:recvAll().map(function(x){var r=x.r;return {pid:x.pid,id:r.id,name:x.nom,label:r.label||'Retour',who:r.who||'',date:fd(Date.parse(r.at)),seen:!!r.seen,direct:!!(r.tid&&r.sid&&r.off!=='super'),tid:r.tid||'',sid:r.sid||'',analyzable:peutAnalyser(r),text:r.txt||''}}),returnOpen:openR||'',docs:{ouvrir:openK?ouvView(openK):null,tdb:openK?tdbInfo(openK):null,ready:!!openK&&DOCS.k===openK,busy:DOCS.busy,err:DOCS.err,items:DOCS.k===openK?DOCS.items.map(function(d){return {s:d.s,title:d.title,date:fd(d.at)}}):[]},items:items?items.map(function(r){
      var tsup=r.offre!=='coachsport'&&r.offre!=='athlete',tpid=tsup?findDossier(r.nom,false):null,tdat=tpid&&DB.peek().players[tpid]?DB.peek().players[tpid].data:null,tetat=tsup?trameEtat(tdat||{}).t:'';
        var sub=(tetat?tetat+' · ':'')+(r.offre==='coachsport'?'Parcours coach sportif · ':(r.offre==='athlete'?(r.mineur?'Athlète suivi (mineur) · ':'Athlète suivi · '):''))+(r.niveau==='complet'?'Complet':'Fiche')+(r.abo&&r.abo.st==='impayé'?' · PAIEMENT REFUSÉ':'')+(r.hors?' · payé hors appli':'')+(r.offre==='athlete'&&!afSent(r)?' · lien pas encore envoyé':'')+' · '+(Array.isArray(r.tests)?(r.tests.length?r.tests.length+(r.tests.length>1?' tests':' test'):'aucun test'):'tous les tests')+' · dernière ouverture : '+(fd(r.last)||'jamais')+' · '+(r.essai?(r.essai>Date.now()?'essai complet jusqu\'au '+fd(r.essai):'essai terminé le '+fd(r.essai)):'aucun essai')+' · e-mail : '+(r.mail?r.mail:'non renseigné')+' · abonnement : '+(r.abo?r.abo.st+(r.abo.paid?' (dernier paiement le '+fd(r.abo.paid)+')':''):'aucun')+' · conditions : '+(r.cgu?'acceptées le '+fd(r.cgu.at)+(r.cgu.maj?' (majorité confirmée)':''):'pas encore acceptées');
      return {todoGroups:todoGroups(r),todoQ:(todoDraft[r.k]||{}).q,todoM:(todoDraft[r.k]||{}).m,todo:r.todo||null,todoOpts:(r.offre==='athlete'?[]:cands(r.offre||'super',true).filter(function(id){return !/^outil/.test(id)&&id!=='outilsuivi'}).map(function(id){return {id:id,label:tname(id)}})),hasLink:!!codeOf(r.k),toolIds:(Array.isArray(r.tests)?r.tests:cands(r.offre||'super')).slice(),minor:r.mineur===true,fiche:r.fiche||'',fiches:fichesFor(r.offre),k:r.k,nom:r.nom,photo:accessPhoto(r),offre:r.offre||'super',niveau:r.niveau,actif:r.actif,state:etat(r),subtitle:sub,encrypted:!!keys()[r.k],trial:!!(r.essai&&r.essai>Date.now()),hadTrial:!!r.essai,groups:r.groupes!==false,athl:r.athl||0,identOk:!!(r.ident&&r.ident.nom&&r.ident.mail&&r.ident.tel),certN:r.certN||0,certV:r.certV||0,certX:r.certX||0,auto:r.autonomie===true,csp:r.csp===true,oldPath:r.parc==='ancien',skSent:!!r.sk,subscriptionActive:!!(r.abo&&r.abo.st==='actif'),paymentFailed:!!(r.abo&&r.abo.st==='impayé'),toolsLabel:Array.isArray(r.tests)?(r.tests.length?r.tests.length+(r.tests.length>1?' choisis':' choisi'):'aucun'):'tous',expires:fd(r.exp),opens:r.n||0,hasExpiry:!!r.exp,mail:r.mail||'',follow:{bilan:(follow[r.k]||r).bilan||'',note:(follow[r.k]||r).note||'',dirty:!!follow[r.k]}};
    }):null,compareTools:compareTools(),open:openK||'',form:form,draft:draft,errors:fieldErrors,busy:busy,secret:sec(),picker:pick?{k:pick.k,query:pick.query||'',only:!!pick.only,groups:groups}:null,followStatus:followStatus,onInput:function(e){if(busy)return;var t=e.target;
      if(t.dataset.pk&&pick){if(t.checked)pick.sel[t.dataset.pk]=1;else delete pick.sel[t.dataset.pk]}
      else if(t.id==='ac-pquery'&&pick)pick.query=t.value;
      else if(/^ac-todom?-/.test(t.id)){var tk8=t.id.replace(/^ac-todom?-/,''),tr=(items||[]).find(function(x){return x.k.slice(0,8)===tk8});if(tr){var dd=todoDraft[tr.k]||(todoDraft[tr.k]={});dd[/^ac-todom-/.test(t.id)?'m':'q']=t.value}}
      else if(/^ac-fiche-/.test(t.id)){var rf=(items||[]).find(function(x){return x.k.slice(0,8)===t.id.slice(9)});if(rf)run(api({act:'set',k:rf.k,fiche:t.value}),'Mise à jour…','Fiche du moment mise à jour.')}
      else if(/^ac-(nom|mail|off|niv|tst|jours|pub)$/.test(t.id)){draft[t.id.slice(3)]=t.value;delete fieldErrors[t.id.slice(3)]}
      else if(openK&&/^ac-(bil|not)-/.test(t.id)){var r=(items||[]).find(function(x){return x.k===openK});if(r)rememberFollow(r)}
      render();
    }};
    window.ADNReact.accessManagement(card,{state:Object.assign({},ST,{returns:[],returnOpen:''})});
    var fh=document.getElementById('tm-access-follow');
    if(fh&&FK&&fh.isConnected&&window.ADNReact.accessFollow&&(items||[]).some(function(x){return x.k===FK})){bindHost(fh);fh.hidden=false;window.ADNReact.accessFollow(fh,{state:Object.assign({},ST,{followK:FK})})}
  }

  /* Comparaison des accès : union des outils ouverts, rangés par thème ; le tableau (AccessManagement.tsx) marque ce que chaque accès peut ouvrir. */
  function compareTools(){
    var seen={},out=[];
    (items||[]).forEach(function(r){(Array.isArray(r.tests)?r.tests:cands(r.offre||'super',r.csp===true)).forEach(function(id){if(seen[id])return;seen[id]=1;
      var th='Autres tests';if(/^outil/.test(id))th='Boîte à outils';else TM_THEMES.forEach(function(g){if(th==='Autres tests'&&g.tests.indexOf(id)>-1)th=g.label});
      out.push({id:id,label:tname(id),theme:th})})});
    return out;
  }
  function run(p,msg,success){busy=true;note=msg||'Enregistrement…';render();return p.then(function(){return api({act:'list'})}).then(function(j){items=j.items||[];note=success||'Modifications enregistrées.';return true}).catch(function(e){note=e.message;return false}).then(function(ok){busy=false;render();return ok})}
  var dragS=null;
  function dropRow(e){var r=e.target.closest&&e.target.closest('[data-dslot]');return r&&dragS&&r.dataset.dslot!==dragS?r:null}
  /* écouteurs des actions data-ac : sur la page Accès et abonnements et sur le bloc Suivi à distance d'un dossier de coach (5.12.76) */
  function bindHost(host){if(!host||host._acb)return;host._acb=1;
  host.addEventListener('dragstart',function(e){var r=e.target.closest&&e.target.closest('[data-dslot]');if(!r||busy||!openK){return}dragS=r.dataset.dslot;try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragS)}catch(x){}r.style.opacity='.5'});
  host.addEventListener('dragend',function(e){dragS=null;host.querySelectorAll('[data-dslot]').forEach(function(r){r.style.opacity='';r.style.boxShadow=''})});
  host.addEventListener('dragover',function(e){var r=dropRow(e);if(!r)return;e.preventDefault();var b=r.getBoundingClientRect(),after=e.clientY>b.top+b.height/2;host.querySelectorAll('[data-dslot]').forEach(function(x){x.style.boxShadow=''});r.style.boxShadow=after?'0 3px 0 var(--accent,#2563eb)':'0 -3px 0 var(--accent,#2563eb)'});
  host.addEventListener('drop',function(e){var r=dropRow(e);if(!r)return;e.preventDefault();var b=r.getBoundingClientRect(),after=e.clientY>b.top+b.height/2,from=dragS;dragS=null;if(openK&&!busy)docsDrop(openK,from,r.dataset.dslot,after)});
  host.addEventListener('change',function(e){var t=e.target;if(t&&t.dataset&&t.dataset.tdbf!=null&&openK&&!busy){var tf=t.files&&t.files[0];t.value='';if(tf)tdbPut(openK,tf);return}if(!t||!t.dataset||!t.dataset.docf||!openK||busy)return;var f=t.files&&t.files[0];t.value='';if(f)docsPut(openK,t.dataset.docf,f)});
  host.addEventListener('click',function(e){
    var b=e.target.closest('[data-ac]');if(!b||busy)return;var a=b.dataset.ac,k=b.dataset.k,r=(items||[]).filter(function(x){return x.k===k})[0];
    if(a==='ouvread'){var ta=document.getElementById('ac-ouvtxt'),tv=ta?ta.value:'';if(!ouvSet(openK,tv,'liste collée')){DOCS.err='Aucune liste d’outils reconnue : colle la ligne « ADNWIN-OUTILS : … » du tableau de bord.';render();return}DOCS.err='';render();return}
    if(a==='ouvclose'){OUV=null;render();return}
    if(a==='ouvgo'&&OUV&&OUV.k===openK){var ro=(items||[]).filter(function(x){return x.k===openK})[0];if(!ro)return;var add=OUV.list.filter(function(x){return x.st==='todo'}).map(function(x){return x.id});if(!add.length)return;
      var cur=Array.isArray(ro.tests)?ro.tests.slice():null;if(!cur){OUV.done=true;render();return}
      add.forEach(function(id){if(cur.indexOf(id)<0)cur.push(id)});
      run(api({act:'set',k:openK,tests:cur}),'Ouverture des outils…',add.length+' outil'+(add.length>1?'s ouverts':' ouvert')+' : '+add.map(tname).join(', ')+'.').then(function(ok){if(ok&&OUV){OUV.list.forEach(function(x){if(x.st==='todo')x.st='ouvert'});OUV.done=true;render()}});return}
    if(a==='tpick'){var ti=host.querySelector('input[data-tdbf]');if(ti)ti.click();return}
    if(a==='topen'){tdbOpen(openK);return}
    if(a==='tdel'){if(!confirm('Supprimer ce tableau de bord de son dossier ?'))return;var td=tdbData(openK);if(td){delete td.__tdbSup;DB.touch();render()}return}
    if(a==='dopen'){docsOpen(openK,b.dataset.s);return}
    if(a==='dpick'){var fi=host.querySelector('input[data-docf="'+b.dataset.s+'"]');if(fi)fi.click();return}
    if(a==='ddel'){if(!confirm('Supprimer ce document ? Le coach accompagné ne pourra plus le consulter.'))return;docsApply(k,api({act:'ddel',k:k,s:b.dataset.s}));return}
    if(a==='rnow'){busy=true;note='Relève…';render();window.supInbox(true).then(function(n){busy=false;note=n?'':'Rien de nouveau.';render()});return}
    if(a==='rread'){var rid0=b.dataset.rid;openR=openR===rid0?null:rid0;recvPatch(b.dataset.pid,rid0,function(r){r.seen=true});render();try{window.scrollTo(0,0)}catch(e){}return}
    if(a==='rana'||a==='ria2'){var rr=null,nm2='';recvPatch(b.dataset.pid,b.dataset.rid,function(r){r.seen=true;rr=Object.assign({},r)});
      recvAll().forEach(function(y){if(y.pid===b.dataset.pid)nm2=y.nom});
      if(!rr)return;var msg=a==='rana'?consigneClaude(rr,nm2):consigneIA(rr,nm2);
      try{navigator.clipboard.writeText(msg).then(function(){note=a==='rana'?'Texte copié avec la consigne : colle-le dans Claude ou Gemini (tes skills).':'Consigne copiée : colle-la dans l\'IA de ton choix (ChatGPT, Gemini…).';render()},function(){prompt('Copie ce texte :',msg)})}catch(x){prompt('Copie ce texte :',msg)}return}
    if(a==='rcopy'){var tx='';recvPatch(b.dataset.pid,b.dataset.rid,function(r){r.seen=true;tx=r.txt||''});try{navigator.clipboard.writeText(tx).then(function(){note='Texte copié.';render()},function(){prompt('Copie ce texte :',tx)})}catch(x){prompt('Copie ce texte :',tx)}return}
    if(a==='rdel2'){if(!confirm('Supprimer ce retour de la liste ? La passation éventuellement rangée dans le dossier est conservée.'))return;recvPatch(b.dataset.pid,b.dataset.rid,function(r){r.deleted=true;r.txt='';r.at=new Date().toISOString()});render();return}
    if(a==='rop'){recvPatch(b.dataset.pid,b.dataset.rid,function(r){r.seen=true});DB.select(b.dataset.pid);loadPlayer();location.hash='#/t/'+b.dataset.tid+'/'+b.dataset.sid+'/resultat';return}
    if(a==='save'){var v=(document.getElementById('ac-sec').value||'').trim();setSec(v);fresh=null;load();return}
    if(a==='forget'){setSec('');items=null;fresh=null;note='';render();return}
    if(a==='pickdos'){if(form)captureForm();window.adnFind({title:'Créer l’accès de…',pick:function(id){var p=DB.peek().players[id];if(!p||!p.data)return;if(p.data.__role==='parent'){alert('Un parent n’a pas d’accès en ligne.');return}prefillFrom(p.data);form=true;render()}});return}
    if(a==='newf'){if(form)captureForm();form=!form;fieldErrors={};render();if(form){var first=document.getElementById('ac-nom');if(first)first.focus()}return}
    if(a==='open'){followStatus='';openK=openK===k?null:k;pick=null;render();if(openK&&keys()[openK])docsLoad(openK);else if(openK){DOCS={k:openK,busy:false,items:[],err:''};render()}try{window.scrollTo(0,0)}catch(e){}return}
    if(a==='vgo'){vgo();return}
    if(a==='closefresh'){fresh=null;render();return}
    if(a==='relink'&&r){var c0=codeOf(k);if(!c0)return;fresh={nom:r.nom,code:c0,key:keys()[k],mail:r.mail?'resend':'',to:r.mail||'',resend:true};render();try{window.scrollTo(0,0)}catch(x){}return}
    if(a==='savelink'&&r){saveLink(r);return}
    if(a==='share'&&fresh){var u=fresh.pay||link(fresh.code,fresh.key);try{navigator.share({title:fresh.pay?'Paiement':'Ton accès Mental Win',text:fresh.pay?'Lien de paiement :':'Voici ton lien d’accès :',url:u}).catch(function(){})}catch(x){}return}
    if((a==='copymail'||a==='sendmail')&&fresh&&fresh.mail){var u2=link(fresh.code,fresh.key),pr=String(fresh.nom||'').trim().split(/\s+/)[0]||'',ren=fresh.mail==='renew',rs=fresh.mail==='resend',sub=rs?'Ton lien Mental Win':ren?'Ton nouveau lien Mentorat Mental Win':'Ton espace Mentorat Mental Win',
      bd=rs?'Bonjour '+pr+',\n\nVoici de nouveau ton lien personnel : '+u2+'\n\nC\'est le même lien qu\'avant : tes données sont toujours là. Garde ce mail précieusement et ne le transfère à personne.\n\nDarius, Mental Win\ndarius@mentalwin.fr':ren?'Bonjour '+pr+',\n\nVoici ton nouveau lien : '+u2+'. L\'ancien ne fonctionne plus.\n\nOuvre-le d\'abord sur l\'appareil que tu utilises d\'habitude : tes données y seront reprises automatiquement. Sur un autre appareil, il te faut ta sauvegarde en fichier. Garde ce mail précieusement.\n\nDarius, Mental Win':'Bonjour '+pr+',\n\nComme convenu, voici ton lien personnel pour ouvrir ton espace Mentorat : '+u2+'\n\nIl fonctionne dans ton navigateur, sans compte ni mot de passe. Garde ce mail : ce lien est ton seul accès, et il te permet de retrouver tes données si tu changes d\'appareil. Ne le transfère à personne.\n\nÀ ta première ouverture, tu liras et accepteras les conditions d\'utilisation. Si le lien ne s\'ouvre pas, réponds-moi directement ou appelle-moi.\n\nDarius, Mental Win\ndarius@mentalwin.fr';
      if(a==='sendmail'){location.href='mailto:'+encodeURIComponent(fresh.to||'').replace(/%40/g,'@')+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(bd);return}
      var tx2='Objet : '+sub+'\n\n'+bd;try{navigator.clipboard.writeText(tx2).then(function(){note='Mail copié, avec le lien.';render()},function(){prompt('Copie ce mail :',tx2)})}catch(x){prompt('Copie ce mail :',tx2)}return}
    if(a==='copy'&&fresh){var t=fresh.pay||link(fresh.code,fresh.key);try{navigator.clipboard.writeText(t).then(function(){note='Lien copié.';render()},function(){prompt('Copie ce lien :',t)})}catch(x){prompt('Copie ce lien :',t)}return}
    if(a==='create'){
      captureForm();fieldErrors={};var nom=(draft.nom||'').trim(),mail=(draft.mail||'').trim(),niv=draft.niv||'complet',off=draft.off||'super',jr=Number(draft.jours);
      if(!nom)fieldErrors.nom='Renseigne le nom de la personne.';
      if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail))fieldErrors.mail='Renseigne un e-mail valide.';
      if(draft.jours&&(!Number.isInteger(jr)||jr<1||jr>3650))fieldErrors.jours='Choisis une durée entre 1 et 3 650 jours.';
      if(Object.keys(fieldErrors).length){render();var er=document.getElementById('ac-'+Object.keys(fieldErrors)[0]);if(er){er.focus();er.scrollIntoView({block:'center'})}return}
      var body={act:'create',nom:nom,mail:mail,niveau:niv==='essai'?'fiche':niv};if(niv==='essai')body.essaiJours=7;if(off!=='super')body.offre=off;if(off==='athlete'&&draft.pub==='mineur')body.mineur=true;if(jr>0)body.jours=jr;
      var tsel=draft.tst!=='tous';if(tsel)body.tests=[];busy=true;note='Création…';render();var kc=newKey();
      api(body).then(function(j){var km=keys();km[j.k]=kc;km['L:'+j.k]=j.code;setKeys(km);fresh={nom:nom,code:j.code,key:kc,mail:'new',to:mail};form=false;draft={};return api({act:'list'})}).then(function(j){items=j.items||[];ensureDossiers(items);note=tsel?'Accès créé. Choisis ses outils depuis son dossier (« Ouvrir son dossier »).':'Accès créé.'}).catch(function(x){note=x.message}).then(function(){busy=false;render()});return}
    if(a==='pcancel'){pick=null;render();return}
    if(a==='psel'&&pick){pick.only=!pick.only;render();return}
    if(a==='pall'||a==='pnone'){if(pick){pick.sel={};if(a==='pall')cands(pick.off,pick.csp).forEach(function(id){pick.sel[id]=1});render()}return}
    if(!r)return;
    if(a==='tests'){var c0=cands(r.offre,r.csp===true),sel={};(Array.isArray(r.tests)?r.tests:c0).forEach(function(id){sel[id]=1});pick={k:k,sel:sel,off:r.offre,csp:r.csp===true};render();return}
    if(a==='psave'&&pick){
      var ch=cands(r.offre,r.csp===true).filter(function(id){return pick.sel[id]});
      if(!ch.length&&r.offre!=='coachsport'&&r.offre!=='athlete'){note='Coche au moins un test (ou suspends l\'accès).';render();return}
      var all=ch.length===cands(r.offre,r.csp===true).length;
      run(api({act:'set',k:k,tests:all?null:ch}),'Enregistrement des outils…','Outils autorisés enregistrés.').then(function(ok){if(ok){pick=null;render()}});return}
    if(a==='discardfollow'){if(confirm('Supprimer le brouillon local du suivi ? Le suivi enregistré sera conservé.')){delete follow[k];followStatus='';followSave();render()}return}
    if(a==='suivi'){rememberFollow(r);var sf=r.k.slice(0,8),bv=document.getElementById('ac-bil-'+sf).value||'',nv=(document.getElementById('ac-not-'+sf).value||'').trim();run(api({act:'set',k:k,bilan:bv||null,note:nv||null}),'Enregistrement du suivi…','Suivi enregistré pour la personne.').then(function(ok){if(ok){delete follow[k];followStatus='';followSave();render()}});return}
    if(a==='mail'){var m1=prompt('E-mail de '+r.nom+' :',r.mail||'');if(m1===null)return;m1=m1.trim();if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(m1)){note='E-mail non valide.';render();return}run(api({act:'set',k:k,mail:m1}),'Mise à jour…');return}
    if(a==='pay'){busy=true;note='Création du lien de paiement…';render();
      api({act:'pay',k:k}).then(function(j){busy=false;note='';fresh={nom:r.nom,pay:j.url};render()}).catch(function(x){busy=false;note=x.message;render()});return}
    if(a==='toggle'){run(api({act:'set',k:k,actif:!r.actif}),'Mise à jour…');return}
    if(a==='niv'){run(api({act:'set',k:k,niveau:r.niveau==='complet'?'fiche':'complet'}),'Mise à jour…');return}
    if(a==='essai'){run(api({act:'set',k:k,essaiJours:7}),'Mise à jour…');return}
    if(a==='min'){if(!confirm(r.mineur?'Passer cet accès en adulte ? La personne devra accepter de nouveau les conditions des adultes.':'Passer cet accès en mineur ? Le parent devra accepter les conditions pour son enfant (le lien reste le même).'))return;run(api({act:'set',k:k,mineur:!r.mineur}),'Mise à jour…');return}
    if(a==='offre'){var to=r.offre==='coachsport'?'super':'coachsport';if(!confirm(to==='super'?'Passer ce coach en coach accompagné : il garde son lien, et reçoit le suivi complet (athlètes, espace en ligne, messages, groupes). Son parcours de coach sportif n’est plus proposé. Continuer ?':'Passer ce coach en coach sportif : son parcours sportif remplace le suivi de ses athlètes en ligne. Continuer ?'))return;run(api({act:'set',k:k,offre:to}),'Mise à jour…');return}
    if(a.indexOf('todopick:')===0){var pid=a.slice(9),pt=todoList(r).filter(function(x){return x.id===pid})[0];if(pt){(todoDraft[r.k]||(todoDraft[r.k]={})).q=pt.label;render()}return}
    if(a==='todo'){var tf=r.k.slice(0,8),ts=document.getElementById('ac-todo-'+tf),tm=document.getElementById('ac-todom-'+tf);var tl=todoList(r),qv=todoFold(ts&&ts.value),hit=tl.filter(function(x){return x.l===qv})[0]||(qv&&tl.filter(function(x){return x.l.indexOf(qv)>-1}).length===1?tl.filter(function(x){return x.l.indexOf(qv)>-1})[0]:null);if(!hit){note=qv?'Aucun test ne correspond, ou plusieurs : choisis-en un dans la liste qui s’ouvre en tapant.':'Choisis d’abord un test.';render();return}run(api({act:'set',k:k,todo:{id:hit.id,m:(tm&&tm.value||'').trim()}}),'Envoi de la demande…','Test demandé : il apparaît en tête de son espace.').then(function(ok){if(ok){delete todoDraft[k];render()}});return}
    if(a==='todoclr'){run(api({act:'set',k:k,todo:null}),'Mise à jour…');return}
    if(a==='csp'){run(api({act:'set',k:k,csp:!r.csp}),'Mise à jour…');return}
    if(a==='aut'){run(api({act:'set',k:k,autonomie:!r.autonomie}),'Mise à jour…');return}
    if(a==='dos'){var dp=r.par?findParent(r.nom):findDossier(r.nom,(r.offre||'super')==='athlete');if(!dp){note='Dossier introuvable : recharge la page.';render();return}DB.select(dp);loadPlayer();location.hash='#/tests/suivi';return}
    if(a==='parc'){run(api({act:'set',k:k,parc:r.parc==='ancien'?'nouveau':'ancien'}),'Mise à jour…');return}
    if(a==='skreset'){if(!confirm('Autoriser '+r.nom+' à envoyer de nouveau sa trame de départ ? Elle ne pourra être envoyée qu\'une fois de plus.'))return;run(api({act:'set',k:k,skReset:true}),'Mise à jour…');return}
    if(a==='certs'){certOpen(r);return}
    if(a==='ident'){var id0=r.ident||{},F=[['nom','Nom du coach (ou de son entreprise) :'],['mail','E-mail du coach :'],['tel','Téléphone du coach (pour que tu puisses le joindre ; jamais montré à ses athlètes) :']],o={};
      for(var i=0;i<F.length;i++){var x=prompt(F[i][1],id0[F[i][0]]||'');if(x===null)return;x=x.trim();if(!x){alert('Ce champ est obligatoire pour ouvrir son espace.');return}o[F[i][0]]=x.slice(0,300)}
      if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(o.mail)){alert('E-mail non valide.');return}
      if(!/^[+0-9 ().-]{6,30}$/.test(o.tel)){alert('Téléphone non valide.');return}run(api({act:'set',k:k,ident:o}),'Mise à jour…');return}
    if(a==='athl'){var an=prompt('Nombre d’athlètes que ce coach peut suivre dans son espace (0 pour retirer) :',String(r.athl||10));if(an===null)return;var anv=parseInt(an,10);if(!(anv>=0&&anv<=200)){return}run(api({act:'set',k:k,athl:anv}),'Mise à jour…');return}
    if(a==='grp'){run(api({act:'set',k:k,groupes:r.groupes===false}),'Mise à jour…');return}
    if(a==='essaino'){run(api({act:'set',k:k,essaiJours:null}),'Mise à jour…');return}
    if(a==='plus'){var base=Math.max(Date.now(),r.exp||0);run(api({act:'set',k:k,exp:base+30*864e5}),'Mise à jour…');return}
    if(a==='noexp'){run(api({act:'set',k:k,exp:null}),'Mise à jour…');return}
    if(a==='renew'){if(!confirm('Créer un nouveau lien pour '+r.nom+' ? L\'ancien cessera de fonctionner. Sur l\'appareil habituel du coach, ses données sont reprises ; sur un autre appareil, il lui faut sa sauvegarde.'))return;
      busy=true;note='Renouvellement…';render();
      var km0=keys(),kr=km0[k]||newKey();api({act:'renew',k:k}).then(function(j){var km1=keys();delete km1[k];delete km1['L:'+k];km1[j.k]=kr;km1['L:'+j.k]=j.code;setKeys(km1);if(follow[k]){follow[j.k]=follow[k];delete follow[k];followSave()}if(openK===k)openK=j.k;if(pick&&pick.k===k)pick.k=j.k;fresh={nom:r.nom,code:j.code,key:kr,mail:'renew',to:r.mail||''};return api({act:'list'})}).then(function(j){items=j.items||[];note='';if(openK&&keys()[openK])setTimeout(function(){docsLoad(openK)},0)}).catch(function(x){note=x.message}).then(function(){busy=false;render()});return}
    if(a==='del'){if(!confirm('Supprimer l\'accès de '+r.nom+' ? Son lien cessera de fonctionner.'))return;run(api({act:'del',k:k}),'Suppression…').then(function(ok){if(ok){delete follow[k];followStatus='';followSave();render()}});return}
  });
  }

  /* ---------- 5.12.101 : groupes (U18 US Chartrons) ----------
     Un groupe = les athlètes suivis dont le dossier porte la même « Équipe ou groupe » (champ f-equipe). Aucun nouveau stockage : les accès sont les accès athlète suivi habituels
     (un lien personnel par membre, mineur = accord du représentant légal à la première ouverture), l'accord de départ est coché ici (d.__rl = {at}) avant la création du lien.
     Envois collectifs = la même opération répétée sur chaque accès ; le serveur n'apprend rien de plus (pas de notion de groupe côté serveur). */
  var GR={open:false,team:'',pending:[],minor:true,msg:'',busy:false,tab:''};
  function grPlayers(){var P=(DB.peek&&DB.peek().players)||{},o=[];Object.keys(P).forEach(function(pid){var p=P[pid];if(!p||p.deleted||!p.data)return;var d=p.data;if(d.__role==='parent'||d['f-sport']==='coach'||d['f-sport']==='cabinet'||!String(d['f-nom']||'').trim())return;o.push({pid:pid,d:d})});o.sort(function(a,b){return normN(a.d['f-nom'])<normN(b.d['f-nom'])?-1:1});return o}
  function grTeams(){var m={};grPlayers().forEach(function(x){var t=String(x.d['f-equipe']||'').trim();if(t)(m[t]=m[t]||[]).push(x)});GR.pending.forEach(function(t){if(!m[t])m[t]=[]});return m}
  function grAccess(d){var nm=normN(d['f-nom']);return (items||[]).filter(function(x){return x.offre==='athlete'&&normN(x.nom)===nm})[0]||null}
  function grMail(m){var t=String(m.d.__rlmail||m.d['f-mail']||'').trim();return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(t)?t:''}
  function grSport(){var T=grTeams()[GR.team]||[],s=T.length?T[0].d['f-sport']||'':'';return s&&s!=='coach'&&typeof SPORTS!=='undefined'&&SPORTS[s]?s:''}
  function grWith(fn){var o=SPO;SPO=grSport();try{return fn()}finally{SPO=o}}
  function grBody(r,patch,sp){var a=afData(r),raw=r.af||{},b={t:a.t?{id:a.t.id}:null,c:a.c.map(function(c){return {id:c.id}}),x:a.x.map(function(x){var o={k:x.k,id:x.id,t:x.t,d:x.d||'',o:x.o||'',q:x.q||'',f:x.f||'',b:Array.isArray(x.b)?x.b:[]};if(x.r){o.r=x.r;o.m=x.m||5}if(afIm(x))o.im=1;return o}),s:sp===undefined?grSport():sp};
    if(raw.m)b.m=raw.m;if(raw.e)b.e=raw.e;return Object.assign(b,patch||{})}
  function grMembers(){return grTeams()[GR.team]||[]}
  // Un reçu conserve la destination et le contenu de la dernière opération de ce groupe.
  // Il reste en mémoire : aucun nom ni document supplémentaire dans le stockage local.
  var groupReceipts=new Map(), planReceipts=new Map();
  async function grEach(list,send,options){
    options=options||{};
    var team=options.team||GR.team, receipts=options.plan?planReceipts:groupReceipts;
    var receipt={team:team,send:send,checkDelivery:options.checkDelivery,rows:list.map(function(job){
      var member=job.m||job, access=grAccess(member.d);
      return {job:job,pid:member.pid,name:member.d['f-nom'],key:access&&access.k,state:'pending'};
    })};
    receipts.set(team,receipt);
    return grAttempt(receipt,false);
  }
  async function grAttempt(receipt,retry){
    if(receipt.running)return receipt;
    receipt.running=true;
    try{
      for(var row of receipt.rows){
        if(retry&&!grCanRetry(receipt,row))continue;
        try{
          if(retry){
            var player=DB.peek().players[row.pid];
            var access=player&&grAccess(player.data);
            if(!player||player.deleted||player.data['f-equipe']!==receipt.team||
              (row.key?(!access||access.k!==row.key):!!access)){
              row.state='changed';
              continue;
            }
            if(row.state==='uncertain'&&await receipt.checkDelivery(row.job)){
              row.state='ok';
              continue;
            }
          }
          await receipt.send(row.job);
          row.state='ok';
        }catch(error){
          row.state=error.uncertain?'uncertain':'failed';
        }
      }
    }finally{
      receipt.running=false;
      receipt.ok=receipt.rows.filter(function(row){return row.state==='ok'}).length;
      receipt.ko=receipt.rows.length-receipt.ok;
      if(!receipt.ko){receipt.send=null;receipt.checkDelivery=null}
    }
    return receipt;
  }
  function grCanRetry(receipt,row){
    return row.state==='failed'||(row.state==='uncertain'&&Boolean(receipt.checkDelivery));
  }
  function grSummary(receipt){
    var parts=[receipt.ok+' sur '+receipt.rows.length+' confirmés.'];
    [['failed','Échec'],['uncertain','À vérifier'],['changed','Dossier ou accès modifié']].forEach(function(pair){
      var names=receipt.rows.filter(function(r){return r.state===pair[0]}).map(function(r){return r.name});
      if(names.length)parts.push(pair[1]+' : '+names.join(', ')+'.');
    });
    return parts.join(' ');
  }
  function grRetryLabel(receipt){
    var n=receipt.rows.filter(function(r){return grCanRetry(receipt,r)}).length;
    return n?'Réessayer pour '+n+' personne'+(n>1?'s':''):'';
  }
  function grReload(){return api({act:'list'}).then(function(j){items=j.items||[]})}
  function grDone(txt){
    GR.busy=false;
    GR.msg=txt;
    grRender();
    var status=document.querySelector('#grp:not([hidden]) [data-gr-receipt]');
    if(status){status.focus({preventScroll:true});status.scrollIntoView({block:'center'})}
  }
  function grRecu(m,r,kind,id){var af=r&&r.af;if(!af)return false;var at=0;if(kind==='test'){if(!af.t||af.t.id!==id)return false;at=af.t.at||0}return (m.d.__recus||[]).some(function(x){return x&&!x.deleted&&x.kind===kind&&x.tid===id&&(Date.parse(x.at)||0)>=at})}
  function grRender(){
    var o=document.getElementById('grp');if(!o)return;o.hidden=!GR.open;if(!GR.open)return;
    var E=adEsc,teams=grTeams(),names=Object.keys(teams).sort(),h='<div class="grp-in"><div class="grp-head"><h2>Groupes</h2><button type="button" class="sec" data-gr="close">Fermer</button></div>';
    if(!sec()){o.innerHTML=h+'<p>Connecte-toi d’abord à « Accès et abonnements » (secret administrateur) pour gérer les accès.</p></div>';return}
    if(!items){o.innerHTML=h+'<p>Chargement…</p></div>';return}
    if(GR.team&&!teams[GR.team])GR.team='';
    if(!GR.team&&names.length)GR.team=names[0];
    h+='<div class="grp-row"><label for="gr-team">Groupe</label><select id="gr-team" data-gr-sel="team"'+(GR.busy?' disabled':'')+'>'+names.map(function(n){return '<option value="'+E(n)+'"'+(n===GR.team?' selected':'')+'>'+E(n)+' ('+teams[n].length+')</option>'}).join('')+'</select><button type="button" class="sec" data-gr="newteam">Nouveau groupe</button></div>';
    if(GR.msg)h+='<p class="box" role="status">'+E(GR.msg)+'</p>';
    var receipt=groupReceipts.get(GR.team);
    if(receipt&&!GR.busy){
      h+='<p data-gr-receipt tabindex="-1" role="status">'+E(grSummary(receipt))+'</p>';
      var retryLabel=grRetryLabel(receipt);
      if(retryLabel)h+='<button class="sec" type="button" data-gr="retry">'+E(retryLabel)+'</button>';
    }
    if(!GR.team){o.innerHTML=h+'<p class="tm-mut">Aucun groupe pour l’instant. « Nouveau groupe » : donne son nom (par exemple U18 G1), puis ajoute les athlètes. Un groupe est l’ensemble des athlètes qui ont la même « Équipe ou groupe » dans leur dossier.</p></div>';return}
    var T=teams[GR.team],today=cpYmd(new Date());
    h+='<h3>Membres</h3><label class="grp-chk"><input type="checkbox" data-gr-minor'+(GR.minor?' checked':'')+'> Groupe de mineurs (le représentant légal accepte les conditions à la première ouverture)</label>';
    h+='<div class="grp-list">'+T.map(function(m){var r=grAccess(m.d),k=r?r.k:'',st=r?(r.actif?(r.last?'ouvert le '+fd(r.last):'lien pas encore ouvert'):'suspendu'):'pas d’accès',rl=m.d.__rl&&m.d.__rl.at;
      return '<div class="grp-m"><b>'+E(m.d['f-nom'])+'</b> <span class="tm-mut">· '+E(st)+(r&&r.mineur?' · mineur':'')+(r&&r.cgu&&r.cgu.rl?' · conditions acceptées':'')+'</span>'+
        '<div class="grp-sub">'+(r?'':'<label class="grp-chk"><input type="checkbox" data-gr-rl="'+m.pid+'"'+(rl?' checked':'')+'> Accord du représentant légal obtenu'+(rl?' le '+E(fd(rl)):'')+'</label> <input type="email" data-gr-mail="'+m.pid+'" placeholder="E-mail du représentant légal" value="'+E(m.d.__rlmail||m.d['f-mail']||'')+'" aria-label="E-mail du représentant légal de '+E(m.d['f-nom'])+'">')+
        ' <button type="button" class="sec tm-mini" data-gr="rm" data-p="'+m.pid+'">Retirer du groupe</button></div></div>'}).join('')+'</div>';
    h+='<div class="actions"><button type="button" class="sec" data-gr="add">Ajouter un athlète</button><button type="button" class="act" data-gr="create"'+(GR.busy?' disabled':'')+'>Créer les accès manquants</button><button type="button" class="sec" data-gr="links">Copier tous les liens</button></div>';
    var withAcc=T.filter(function(m){var r=grAccess(m.d);return r&&keys()[r.k]});
    if(!withAcc.length){o.innerHTML=h+'<p class="tm-mut">Les envois à tout le groupe apparaissent dès qu’au moins un membre a son accès.</p></div>';return}
    /* envoi d'un test à tous */
    var sp=grSport(),tc=grWith(function(){return afTestCands()}),cur=withAcc.map(function(m){var r=grAccess(m.d);return r.af&&r.af.t?r.af.t.id:''}),curId=cur.filter(Boolean)[0]||'';
    h+='<p><button type="button" class="sec" data-conseil="groupe">Conseiller : prochain envoi collectif</button></p>';
    h+='<h3>Envoyer à tout le groupe ('+withAcc.length+')</h3><div class="grp-row"><label for="gr-test">Test</label><select id="gr-test"><option value="">Choisir un test…</option>'+tc.map(function(c){return '<option value="'+E(c.id)+'">'+E(c.label)+'</option>'}).join('')+'</select><button type="button" class="act" data-gr="sendtest">Envoyer à tous</button></div>';
    if(curId){var got=withAcc.filter(function(m){return grRecu(m,grAccess(m.d),'test',curId)}).length;h+='<p class="tm-mut">En cours : « '+E(tname(curId))+' » · '+got+' réponse'+(got>1?'s':'')+' sur '+withAcc.length+'. Qui n’a pas répondu : '+(withAcc.filter(function(m){return !grRecu(m,grAccess(m.d),'test',curId)}).map(function(m){return E(m.d['f-nom'])}).join(', ')||'personne')+'.</p>'}
    h+='<div class="grp-row"><label for="gr-msg">Message du moment</label><input type="text" id="gr-msg" maxlength="500" placeholder="Affiché en haut de leur espace"><button type="button" class="act" data-gr="sendmsg">Envoyer à tous</button></div>';
    var nw=withAcc.filter(function(m){var r=grAccess(m.d);return r&&r.af&&r.af.w&&r.af.w.s==='g:'+GR.team}).length,gc=window.cartesSem?cartesSem.pick('g:'+GR.team,Math.max(0,cartesSem.week((function(){var f=withAcc.map(function(m){return grAccess(m.d)}).filter(function(x){return x&&x.af&&x.af.w&&x.af.w.s==='g:'+GR.team})[0];return f?f.af.w.d:''})()))):null;
    h+='<h3>Carte de la semaine</h3><p class="tm-mut">Une carte de la pioche de Senseï chaque lundi, la même pour tout le groupe. Activée pour '+nw+' membre'+(nw>1?'s':'')+' sur '+withAcc.length+'.'+(nw&&gc?' Cette semaine :':'')+'</p>'+(nw&&gc?(cartesSem.css(),cartesSem.html(gc)):'')+'<div class="actions"><button type="button" class="act" data-gr="cwon">'+(nw?'Activer pour les autres':'Activer pour tout le groupe')+'</button>'+(nw?'<button type="button" class="sec" data-gr="cwoff">Arrêter pour le groupe</button>':'')+'</div>';
    /* document commun */
    h+='<h3>Document pour tout le groupe</h3><div class="grp-row"><input type="file" id="gr-file" accept=".html,.htm,.pdf,text/html,application/pdf" aria-label="Fichier HTML ou PDF"><select id="gr-kind" aria-label="Type"><option value="bilan">Bilan</option><option value="cr">Compte rendu de séance</option><option value="doc">Document</option></select><input type="text" id="gr-title" maxlength="120" placeholder="Titre (facultatif)"><button type="button" class="act" data-gr="senddoc">Déposer pour tous</button></div><p class="tm-mut">500 Ko au plus. Chiffré avec la clé de chaque lien. Pour le planning : dans l’outil Planning d’un membre, « Déposer à tout le groupe ».</p>';
    /* programme de compétition */
    var c0=T.length&&T[0].d.__compet&&T[0].d.__compet.date&&!T[0].d.__compet.deleted?T[0].d.__compet:null,fam=cpFamOf(sp);
    h+='<h3>Programme de compétition du groupe</h3><div class="grp-row"><label for="gr-date">Échéance (match clé)</label><input type="date" id="gr-date" value="'+E(c0?c0.date:'')+'"><label for="gr-w">Durée</label><select id="gr-w"><option value="4"'+(!c0||c0.w!==6?' selected':'')+'>4 semaines</option><option value="6"'+(c0&&c0.w===6?' selected':'')+'>6 semaines</option></select><button type="button" class="act" data-gr="cpset">'+(c0?'Mettre à jour pour tous':'Définir pour tous')+'</button></div>';
    if(c0){var steps=grWith(function(){return cpSteps(c0,sp)});
      h+='<div class="grp-list">'+steps.map(function(x){var dd=cpYmd(cpDate(c0,x.d)),sent=withAcc.filter(function(m){var c=m.d.__compet,e=c&&c.st&&c.st[x.id];return e&&e.s==='sent'}).length,ready=dd<=today;
        return '<div class="grp-m"><b>'+(x.d<0?'J'+x.d:x.d>0?'J+'+x.d:'Jour J')+' · '+E(cpDate(c0,x.d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}))+'</b> '+E(x.t)+' <span class="tm-mut">· envoyée à '+sent+' sur '+withAcc.length+(ready?'':' · pas encore l’heure')+'</span> <button type="button" class="'+(ready&&sent<withAcc.length?'act':'sec')+' tm-mini" data-gr="cpgo" data-s="'+E(x.id)+'">Envoyer à tous</button></div>'}).join('')+'</div>'}
    o.innerHTML=h+'</div>'}
  /* 5.12.110 : lecture seule pour le Conseiller (aucun nom, aucune écriture) */
  window.grInfo=function(){var T=grMembers(),acc=T.map(function(m){return {m:m,r:grAccess(m.d)}}).filter(function(x){return x.r&&keys()[x.r.k]}),cur='',got=0;
    acc.forEach(function(x){var t=x.r.af&&x.r.af.t?x.r.af.t.id:'';if(t&&!cur)cur=t});
    if(cur)got=acc.filter(function(x){return grRecu(x.m,x.r,'test',cur)}).length;
    var c0=T.length&&T[0].d.__compet&&T[0].d.__compet.date&&!T[0].d.__compet.deleted?T[0].d.__compet:null;
    var nw=acc.filter(function(x){return x.r.af&&x.r.af.w&&x.r.af.w.s==='g:'+GR.team}).length;
    return {team:GR.team,sport:grSport(),members:T.map(function(m){return m.d}),n:acc.length,cur:cur,got:got,sansAccord:T.filter(function(m){return !grAccess(m.d)&&!(m.d.__rl&&m.d.__rl.at)}).length,carte:nw>0,compet:!!c0}};
  window.pbInfo=function(){var an=lastAnalyse(),liv=an?Object.keys(an.probs||{}):[],all=dossRecus(),got=[];
    all.filter(function(r){return r.kind==='probleme'}).forEach(function(r){(r.pb||[]).forEach(function(k){if(got.indexOf(k)<0)got.push(k)})});
    return {list:PB_PROTO.map(function(x){return {key:x[0],label:x[1],ids:[].concat(x[2])}}),livrees:liv,recues:got,derniere:(all[0]&&all[0].at)||store.__trameEnv||'',squelette:all.some(function(r){return r.kind==='trame'||r.kind==='squelette'})}};
  function grOpen(){GR.open=true;GR.msg='';var o=document.getElementById('grp');if(!o){o=document.createElement('div');o.id='grp';o.className='no-print';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);grBind(o)}
    grRender();if(sec()&&!items)grReload().catch(function(e){GR.msg=e.message}).then(grRender);else if(sec())grReload().then(grRender,function(){})}
  function grBind(o){
    o.addEventListener('change',function(ev){var t=ev.target;
      if(t.matches('[data-gr-sel=team]')){GR.team=t.value;GR.msg='';grRender();return}
      if(t.matches('[data-gr-minor]')){GR.minor=t.checked;return}
      if(t.dataset&&t.dataset.grRl){var m=grMembers().filter(function(x){return x.pid===t.dataset.grRl})[0];if(!m)return;
        var mi=o.querySelector('[data-gr-mail="'+t.dataset.grRl+'"]');if(mi&&mi.value.trim())m.d.__rlmail=mi.value.trim().slice(0,120);
        if(t.checked)m.d.__rl={at:new Date().toISOString()};else delete m.d.__rl;DB.touch();grRender();return}
      if(t.dataset&&t.dataset.grMail){var m2=grMembers().filter(function(x){return x.pid===t.dataset.grMail})[0];if(m2){m2.d.__rlmail=t.value.trim().slice(0,120);DB.touch()}}});
    o.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-gr]');if(!b||GR.busy&&b.dataset.gr!=='close')return;var a=b.dataset.gr,T=grMembers(),today=cpYmd(new Date());
      if(a==='retry'){
        var receipt=groupReceipts.get(GR.team);
        if(!receipt||!grRetryLabel(receipt))return;
        GR.busy=true;GR.msg='Vérification des destinataires…';grRender();
        grReload().then(function(){return grAttempt(receipt,true)}).then(function(){
          DB.touch();return grReload();
        }).then(function(){ensureDossiers(items);grDone('Nouvelle tentative terminée.')},function(e){grDone(e.message)});
        return;
      }
      if(a==='close'){GR.open=false;o.hidden=true;return}
      if(a==='newteam'){var n=(prompt('Nom du groupe (par exemple U18 G1) :','')||'').trim().slice(0,60);if(!n)return;if(GR.pending.indexOf(n)<0)GR.pending.push(n);GR.team=n;GR.msg='Groupe créé : ajoute maintenant les athlètes.';grRender();return}
      if(a==='add'){window.adnFind({title:'Ajouter à « '+GR.team+' »',pick:function(id){var p=DB.peek().players[id];if(!p||!p.data)return;p.data['f-equipe']=GR.team;p.updated=Date.now();DB.touch();GR.pending=GR.pending.filter(function(x){return x!==GR.team});GR.open=true;GR.msg=String(p.data['f-nom']||'Athlète')+' ajouté au groupe.';grRender()}});return}
      if(a==='rm'){var m=T.filter(function(x){return x.pid===b.dataset.p})[0];if(!m||!confirm('Retirer '+m.d['f-nom']+' du groupe ? Son dossier et son accès sont conservés.'))return;delete m.d['f-equipe'];DB.touch();GR.msg=m.d['f-nom']+' retiré du groupe.';grRender();return}
      if(a==='links'){var lines=T.map(function(m){var r=grAccess(m.d),u=r?linkOf(r.k):'';return u?m.d['f-nom']+' : '+u:''}).filter(Boolean);if(!lines.length){GR.msg='Aucun lien disponible sur cet appareil (crée les accès, ou retrouve-les avec le coffre de synchronisation).';grRender();return}
        var tx=lines.join('\n');try{navigator.clipboard.writeText(tx).then(function(){GR.msg=lines.length+' lien'+(lines.length>1?'s':'')+' copié'+(lines.length>1?'s':'')+' (un par ligne).';grRender()},function(){prompt('Copie les liens :',tx)})}catch(x){prompt('Copie les liens :',tx)}return}
      if(a==='create'){var todo=T.filter(function(m){return !grAccess(m.d)}),bad=todo.filter(function(m){return !(m.d.__rl&&m.d.__rl.at)||!grMail(m)});
        if(!todo.length){GR.msg='Tous les membres ont déjà leur accès.';grRender();return}
        if(bad.length){GR.msg='Pour créer les accès, il faut l’accord du représentant légal et son e-mail pour : '+bad.map(function(m){return m.d['f-nom']}).join(', ')+'.';grRender();return}
        if(!confirm('Créer '+todo.length+' accès ('+(GR.minor?'mineurs':'adultes')+') ?'))return;
        GR.busy=true;GR.msg='Création des accès…';grRender();
        grEach(todo,function(m){var kc=newKey(),body={act:'create',nom:String(m.d['f-nom']).trim().slice(0,80),mail:grMail(m),niveau:'complet',offre:'athlete',tests:[]};if(GR.minor)body.mineur=true;
          return api(body).then(function(j){var km=keys();km[j.k]=kc;km['L:'+j.k]=j.code;setKeys(km)})}).then(function(res){return grReload().then(function(){ensureDossiers(items);return res})}).then(function(res){grDone(res.ok+' accès créé'+(res.ok>1?'s':'')+'. « Copier tous les liens » pour les envoyer.',res)},function(e){grDone(e.message)});return}
      var withAcc=T.filter(function(m){var r=grAccess(m.d);return r&&keys()[r.k]});
      if(a==='sendtest'){var tid=(document.getElementById('gr-test')||{}).value;if(!tid){GR.msg='Choisis un test.';grRender();return}
        var diff=withAcc.filter(function(m){var r=grAccess(m.d);return r.af&&r.af.t&&r.af.t.id!==tid}).length;
        if(diff&&!confirm('Le test « '+tname(tid)+' » remplace le test en cours de '+diff+' membre'+(diff>1?'s':'')+'. Continuer ?'))return;
        GR.busy=true;GR.msg='Envoi…';grRender();
        grEach(withAcc,function(m){var r=grAccess(m.d);return api({act:'set',k:r.k,af:grBody(r,{t:{id:tid}})})},{checkDelivery:function(m){var r=grAccess(m.d);return r.af&&r.af.t&&r.af.t.id===tid}}).then(function(res){return grReload().then(function(){return res})}).then(function(res){grDone('Test « '+tname(tid)+' » envoyé à '+res.ok+' membre'+(res.ok>1?'s':'')+'.',res)},function(e){grDone(e.message)});return}
      if(a==='sendmsg'){var tx2=String((document.getElementById('gr-msg')||{}).value||'').trim();if(!tx2){GR.msg='Écris le message.';grRender();return}
        GR.busy=true;GR.msg='Envoi…';grRender();
        grEach(withAcc,function(m){var r=grAccess(m.d);return api({act:'set',k:r.k,af:grBody(r,{m:tx2.slice(0,500)})})},{checkDelivery:function(m){var r=grAccess(m.d);return r.af&&r.af.m===tx2.slice(0,500)}}).then(function(res){return grReload().then(function(){return res})}).then(function(res){grDone('Message envoyé à '+res.ok+' membre'+(res.ok>1?'s':'')+'.',res)},function(e){grDone(e.message)});return}
      if(a==='cwon'||a==='cwoff'){var gs='g:'+GR.team.slice(0,60).replace(/[^\w:.\- ]/g,'_'),mon=cartesSem.monday(),ex=withAcc.map(function(m){return grAccess(m.d)}).filter(function(x){return x&&x.af&&x.af.w&&x.af.w.s===gs})[0];if(ex)mon=ex.af.w.d;
        GR.busy=true;GR.msg=a==='cwon'?'Activation…':'Arrêt…';grRender();
        grEach(withAcc,function(m){var r=grAccess(m.d);return api({act:'set',k:r.k,af:grBody(r,{w:a==='cwon'?{s:gs,d:mon}:null})})},{checkDelivery:function(m){var r=grAccess(m.d);return a==='cwoff'?!(r.af&&r.af.w):r.af&&r.af.w&&r.af.w.s===gs&&r.af.w.d===mon}}).then(function(res){return grReload().then(function(){return res})}).then(function(res){grDone((a==='cwon'?'Carte de la semaine activée':'Carte de la semaine arrêtée')+' pour '+res.ok+' membre'+(res.ok>1?'s':'')+'.',res)},function(e){grDone(e.message)});return}
      if(a==='senddoc'){var f=document.getElementById('gr-file'),file=f&&f.files&&f.files[0];if(!file){GR.msg='Choisis un fichier (HTML ou PDF).';grRender();return}
        if(file.size>500000){GR.msg='Fichier trop lourd (500 Ko maximum).';grRender();return}
        var kind=(document.getElementById('gr-kind')||{}).value||'bilan',tt=String((document.getElementById('gr-title')||{}).value||'').trim(),pdf=/\.pdf$/i.test(file.name)||file.type==='application/pdf',fr=new FileReader();
        GR.busy=true;grRender();
        fr.onerror=function(){GR.busy=false;GR.msg='Lecture du fichier impossible.';grRender()};
        fr.onload=function(){var res=String(fr.result||''),o2;
          if(pdf){var bb=res.slice(res.indexOf(',')+1);if(atob(bb.slice(0,8)).indexOf('%PDF')!==0){GR.busy=false;GR.msg='Ce fichier n’est pas un PDF valide.';grRender();return}o2={titre:(tt||file.name.replace(/\.pdf$/i,'')).slice(0,120),kind:kind,f:'pdf',pdf:bb}}
          else{if(!/<html|<body|<!doctype/i.test(res)){GR.busy=false;GR.msg='Ce fichier n’est pas une page HTML.';grRender();return}var mm=/<title[^>]*>([^<]{1,120})<\/title>/i.exec(res);o2={titre:(tt||(mm&&mm[1].trim())||file.name.replace(/\.html?$/i,'')||'Document').slice(0,120),kind:kind,f:'html',html:res}}
          GR.busy=true;GR.msg='Chiffrement et dépôt…';grRender();
          var packets=new Map();
          async function deposit(member){
            var r=grAccess(member.d),key=keys()[r.k],packet=packets.get(member.pid);
            var docs=(await api({act:'dlist',k:r.k})).items||[];
            if(!packet){
              var slot=ASLOTS.find(function(candidate){return !docs.some(function(d){return d.s===candidate})});
              if(!slot)throw new Error('Tous les emplacements sont utilisés.');
              var meta=await encr(key,{titre:o2.titre,kind:o2.kind,f:o2.f});
              var data=await encr(key,o2);
              if(data.ct.length>900000)throw new Error('Document trop lourd.');
              packet={act:'dput',k:r.k,s:slot,m:meta,d:data};
              packets.set(member.pid,packet);
            }
            var existing=docs.find(function(d){return d.s===packet.s});
            if(existing){
              if(existing.m&&existing.m.ct===packet.m.ct)return;
              throw new Error('Emplacement occupé.');
            }
            await api(packet);
          }
          grEach(withAcc,deposit,{checkDelivery:function(){return false}}).then(function(res){grDone('Document « '+o2.titre+' » déposé pour '+res.ok+' membre'+(res.ok>1?'s':'')+'.',res)},function(e){grDone(e.message)})};
        if(pdf)fr.readAsDataURL(file);else fr.readAsText(file);return}
      if(a==='cpset'){var dt=(document.getElementById('gr-date')||{}).value,w=Number((document.getElementById('gr-w')||{}).value)===6?6:4;if(!/^\d{4}-\d{2}-\d{2}$/.test(dt)){GR.msg='Choisis la date de l’échéance.';grRender();return}
        T.forEach(function(m){var c=m.d.__compet&&!m.d.__compet.deleted?m.d.__compet:{};c.date=dt;c.w=w;c.upd=new Date().toISOString();delete c.deleted;m.d.__compet=c});DB.touch();GR.msg='Programme défini pour '+T.length+' membre'+(T.length>1?'s':'')+' : échéance du '+new Date(dt+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'})+'.';grRender();return}
      if(a==='cpgo'){var sid=b.dataset.s,sp=grSport(),jobs=[],replaced=0;
        grWith(function(){withAcc.forEach(function(m){var c=m.d.__compet;if(!c||!c.date)return;var x=cpSteps(c,sp).filter(function(y){return y.id===sid})[0];if(!x)return;var r=grAccess(m.d),af=afData(r);af={t:af.t,c:af.c.slice(),x:af.x.slice()};
          if(x.test&&af.t&&af.t.id!==x.test)replaced++;
          var prevX=c.cx||[],prevC=c.cc||[],newX=x.x.map(function(k){return cpRef(CP_R[k])}).filter(Boolean);
          af.x=af.x.filter(function(y){return prevX.indexOf(y.k+':'+y.id)<0});newX.forEach(function(e){if(!af.x.some(function(y){return y.k===e.k&&y.id===e.id})&&af.x.length<10)af.x.push(e)});
          af.c=af.c.filter(function(y){return prevC.indexOf(y.id)<0});x.c.forEach(function(k){if(!af.c.some(function(y){return y.id===k})&&af.c.length<8)af.c.push({id:k})});
          if(x.test)af.t={id:x.test};
          jobs.push({m:m,r:r,c:c,x:x,newX:newX,body:{t:af.t?{id:af.t.id}:null,c:af.c.map(function(y){return {id:y.id}}),x:af.x.map(function(y){var o={k:y.k,id:y.id,t:y.t,d:y.d||'',o:y.o||'',q:y.q||'',f:y.f||'',b:Array.isArray(y.b)?y.b:[]};if(y.r){o.r=y.r;o.m=y.m||5}if(afIm(y))o.im=1;return o}),s:sp,m:x.m,e:{d:c.date,t:'Compétition'}}})})});
        if(!jobs.length){GR.msg='Définis d’abord l’échéance du groupe.';grRender();return}
        if(replaced&&!confirm('Cette étape envoie un questionnaire qui remplace le test en cours de '+replaced+' membre'+(replaced>1?'s':'')+'. Continuer ?'))return;
        GR.busy=true;GR.msg='Envoi de l’étape…';grRender();
        function markCompetitionSent(job){
          var c=job.c,at=new Date().toISOString();
          c.st=c.st||{};c.st[sid]={s:'sent',at:at};
          c.cx=job.newX.map(function(x){return x.k+':'+x.id});
          c.cc=job.x.c.slice();c.upd=at;
        }
        grEach(jobs,async function(job){
          await api({act:'set',k:job.r.k,af:job.body});
          markCompetitionSent(job);
        },{checkDelivery:function(job){
          var latest=grAccess(job.m.d).af;
          // Les métadonnées de date sont ajoutées par le serveur.
          function matches(expected,actual){
            if(expected===null)return actual==null;
            if(Array.isArray(expected))return Array.isArray(actual)&&expected.length===actual.length&&
              expected.every(function(value,i){return matches(value,actual[i])});
            if(typeof expected==='object')return actual&&Object.keys(expected).every(function(key){
              return matches(expected[key],actual[key]);
            });
            return expected===actual;
          }
          if(!matches(job.body,latest))return false;
          markCompetitionSent(job);
          return true;
        }}).then(function(res){DB.touch();return grReload().then(function(){return res})}).then(function(res){grDone('Étape « '+jobs[0].x.t+' » envoyée à '+res.ok+' membre'+(res.ok>1?'s':'')+'.',res)},function(e){grDone(e.message)});return}
    })}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#bGroupes');if(b){ev.preventDefault();grOpen()}});
  /* planning : déposer celui du dossier ouvert à tous les membres de son groupe (bouton de l'outil Planning) */
  function grOf(d){var t=String(d['f-equipe']||'').trim();return t?grPlayers().filter(function(x){return String(x.d['f-equipe']||'').trim()===t}):[]}
  window.afPlanGroupInfo=function(){try{if(!items||!store||!String(store['f-equipe']||'').trim()||store['f-sport']==='coach'||store['f-sport']==='cabinet')return null;var n=grOf(store).filter(function(m){var r=grAccess(m.d);return r&&keys()[r.k]}).length;return n>1?{team:String(store['f-equipe']).trim(),n:n}:null}catch(e){return null}};
  window.afPlanGroupRetryLabel=function(){
    var receipt=planReceipts.get(String(store['f-equipe']||'').trim());
    return receipt&&!receipt.running?grRetryLabel(receipt):'';
  };
  window.afPlanDepositGroup=async function(retry){
    var team=String(store['f-equipe']||'').trim(),previous=planReceipts.get(team);
    if(previous&&previous.running)return 'Dépôt en cours.';
    if(retry&&!previous)return 'Aucun dépôt à reprendre pour ce groupe.';
    if(retry&&previous){
      await grAttempt(previous,true);DB.touch();return grSummary(previous);
    }
    var o=window.planPayload?window.planPayload():null;if(!o)return Promise.resolve('Rien à déposer : construis d’abord une semaine ou un programme.');
    var L=grOf(store).filter(function(m){var r=grAccess(m.d);return r&&keys()[r.k]});
    var submittedMeta=new Map();
    var receipt=await grEach(L,async function(member){
      var r=grAccess(member.d),key=keys()[r.k];
      var meta=await encr(key,{titre:'Planning',kind:'plan'}),data=await encr(key,o);
      if(data.ct.length>900000)throw new Error('Planning trop lourd.');
      submittedMeta.set(member.pid,meta.ct);
      await api({act:'dput',k:r.k,s:'plan',m:meta,d:data});
      member.d.__plandep=new Date().toISOString();
    },{plan:true,team:team,checkDelivery:async function(member){
      var r=grAccess(member.d),docs=await api({act:'dlist',k:r.k});
      var plan=docs.items.find(function(doc){return doc.s==='plan'});
      if(!plan||!plan.m||plan.m.ct!==submittedMeta.get(member.pid))return false;
      member.d.__plandep=new Date().toISOString();
      return true;
    }});
    DB.touch();
    return grSummary(receipt);
  };
  bindHost(card);
  window.addEventListener('beforeunload',function(e){if(hasFollow()){e.preventDefault();e.returnValue=''}});
  render();
  window.addEventListener('hashchange',function(){var next=location.hash;if(leaveFrom.indexOf('supervises')>=0&&next.indexOf('supervises')<0&&hasFollow()&&!confirm('Le suivi contient un brouillon non enregistré pour la personne. Quitter en le conservant sur cet appareil ?')){location.replace(leaveFrom);return}leaveFrom=next;if(next.indexOf('supervises')>=0&&sec()&&!busy)load()});
  if((location.hash||'').indexOf('supervises')>=0&&sec())load();
})();
