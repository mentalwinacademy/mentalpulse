/* 5.12.199 : fil de messages (texte seul) entre l'accompagnant, l'athlète et, si Darius l'a rattaché, son parent.
   Module commun à Darius (practitioner-access.js), au coach et à l'espace de l'athlète ou du parent (controller du coach accompagné).
   Les messages sont chiffrés ici (AES-GCM, clé du fil) : le serveur ne lit rien et fixe seulement l'auteur d'après l'accès.
   opts : { get(since) -> Promise<{items:[{id,at,f,d}],me?}>, put(d) -> Promise, del(id) -> Promise, key() -> Promise<string base64url|null>,
            me: 'o'|'a'|'p', all: true si peut tout supprimer, names: {o,a,p}, seen: clé localStorage de la dernière lecture, notice: texte d'avertissement } */
(function(){
  if(window.MWThread)return;
  var MAXC=1000,POLL=25000;
  function unb64u(s){s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  function b64u(u){var s='';for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function newKey(){return b64u(crypto.getRandomValues(new Uint8Array(32)))}
  function enc(key,obj){var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.importKey('raw',unb64u(key),'AES-GCM',false,['encrypt']).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(obj)))}).then(function(ct){return {iv:b64u(iv),ct:b64u(new Uint8Array(ct))}})}
  function dec(key,d){return crypto.subtle.importKey('raw',unb64u(key),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64u(d.iv)},k,unb64u(d.ct))}).then(function(pt){return JSON.parse(new TextDecoder().decode(pt))})}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function when(at){var d=new Date(at),n=new Date(),same=d.toDateString()===n.toDateString(),h=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);return same?h:d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' · '+h}
  function seenGet(k){try{return Number(localStorage.getItem(k))||0}catch(e){return 0}}
  function seenSet(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
  var live=null;
  function mount(host,o){
    if(live&&live.stop)live.stop();
    host.textContent='';
    var wrap=el('section','card mw-thread');wrap.style.margin='0 0 12px';
    wrap.appendChild(el('h3',null,o.title||'Messages'));
    var note=el('p','tm-mut',o.notice||'');note.style.margin='0 0 8px';wrap.appendChild(note);
    var warn=el('p','tm-mut','Ce fil n’est pas fait pour les urgences : en cas de danger, appelle le 15, le 112 ou le 3114 (souffrance psychique). Pour un enfant en danger : 119.');warn.style.cssText='margin:0 0 8px;font-size:.9em';wrap.appendChild(warn);
    var list=el('div','mw-list');list.setAttribute('role','log');list.setAttribute('aria-live','polite');list.style.cssText='display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow:auto;margin:8px 0;padding:2px';wrap.appendChild(list);
    var st=el('p','tm-hint','');st.setAttribute('role','status');wrap.appendChild(st);
    var ta=el('textarea');ta.id='mw-in';ta.rows=3;ta.maxLength=MAXC;ta.setAttribute('aria-label','Ton message');ta.placeholder='Ton message (texte seulement)';ta.style.cssText='width:100%;box-sizing:border-box';
    var cnt=el('div','tm-mut','0 / '+MAXC);cnt.style.cssText='text-align:right;font-size:.85em';
    var bar=el('div','actions');bar.style.marginTop='6px';var send=el('button','act','Envoyer');send.type='button';bar.appendChild(send);
    wrap.appendChild(ta);wrap.appendChild(cnt);wrap.appendChild(bar);host.appendChild(wrap);
    var msgs=[],last=0,busy=false,stopped=false,timer=0,K=null;
    function name(f){return (o.names&&o.names[f])||({o:'Accompagnant',a:'Athlète',p:'Parent'}[f])||''}
    function draw(){
      list.textContent='';
      if(!msgs.length){list.appendChild(el('p','tm-mut','Aucun message pour l’instant.'));return}
      msgs.forEach(function(m){
        var mine=m.f===o.me,b=el('div','mw-msg');b.style.cssText='max-width:86%;padding:8px 10px;border-radius:10px;border:1px solid var(--line,#dde);align-self:'+(mine?'flex-end':'flex-start')+';background:'+(mine?'var(--soft,#eef3fb)':'var(--card,#fff)');
        var h=el('div','tm-mut',name(m.f)+' · '+when(m.at));h.style.cssText='font-size:.8em;margin-bottom:2px';
        var t=el('div',null,m.t);t.style.whiteSpace='pre-wrap';t.style.overflowWrap='anywhere';
        b.appendChild(h);b.appendChild(t);
        if(mine||o.all){var x=el('button','sec','Supprimer');x.type='button';x.style.cssText='margin-top:4px;font-size:.8em';x.setAttribute('data-mw-del',m.id);x.setAttribute('aria-label','Supprimer ce message');b.appendChild(x)}
        list.appendChild(b);
      });
      list.scrollTop=list.scrollHeight;
    }
    function load(full){
      if(busy||stopped)return Promise.resolve();busy=true;
      return o.key().then(function(k){K=k;if(!k){st.textContent=o.noKey||'Le fil n’est pas encore ouvert.';return}
        return o.get(full?0:last).then(function(j){var it=(j&&j.items)||[];
          return Promise.all(it.map(function(m){return dec(k,m.d).then(function(p){return {id:m.id,at:m.at,f:m.f,t:String(p&&p.t||'')}},function(){return {id:m.id,at:m.at,f:m.f,t:'(message illisible sur cet appareil)'}})})).then(function(n){
            if(full)msgs=n;else n.forEach(function(m){if(!msgs.some(function(x){return x.id===m.id}))msgs.push(m)});
            msgs.sort(function(a,b){return a.at-b.at});if(msgs.length)last=msgs[msgs.length-1].at;
            if(full&&j&&j.items&&!j.items.length)last=0;
            draw();st.textContent='';
            var mx=msgs.length?msgs[msgs.length-1].at:0;if(!document.hidden){seenSet(o.seen,Math.max(seenGet(o.seen),mx));if(o.onSeen)o.onSeen()}
          })})}).catch(function(){st.textContent='Messages indisponibles pour le moment (connexion ?).'}).then(function(){busy=false});
    }
    function refresh(){load(true)}
    function poll(){if(stopped)return;if(!document.hidden&&navigator.onLine!==false)load(true);timer=setTimeout(poll,POLL)}
    ta.addEventListener('input',function(){cnt.textContent=ta.value.length+' / '+MAXC});
    send.addEventListener('click',function(){
      var t=ta.value.replace(/\r/g,'').trim();if(!t||send.disabled)return;if(t.length>MAXC)t=t.slice(0,MAXC);
      send.disabled=true;st.textContent='Envoi…';
      (K?Promise.resolve(K):o.key(true)).then(function(k){if(!k)throw new Error('cle');K=k;return enc(k,{t:t})}).then(function(d){return o.put(d)})
        .then(function(){ta.value='';cnt.textContent='0 / '+MAXC;st.textContent='';return load(true)},function(e){st.textContent=e&&e.message==='cle'?(o.noKey||'Le fil n’est pas encore ouvert.'):'Envoi impossible pour le moment. Réessaie.'}).then(function(){send.disabled=false});
    });
    list.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-mw-del]');if(!b)return;if(!confirm('Supprimer ce message pour tout le monde ?'))return;
      o.del(b.getAttribute('data-mw-del')).then(refresh,function(){st.textContent='Suppression impossible pour le moment.'})});
    function vis(){if(!document.hidden)refresh()}
    document.addEventListener('visibilitychange',vis);
    live={stop:function(){stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',vis)}};
    refresh();timer=setTimeout(poll,POLL);
    return live;
  }
  /* Nombre de messages non lus : messages des autres écrits après la dernière lecture. */
  function unread(items,me,seenKey){var s=seenGet(seenKey);return items.filter(function(m){return m.f!==me&&m.at>s}).length}
  window.MWThread={mount:mount,newKey:newKey,enc:enc,dec:dec,unread:unread,seenGet:seenGet,seenSet:seenSet,stop:function(){if(live&&live.stop)live.stop();live=null}};
})();
