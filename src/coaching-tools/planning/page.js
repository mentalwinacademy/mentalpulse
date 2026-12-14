/* Page autonome « Ma semaine » (5.12.72) : planning hebdomadaire de l'athlète, construit par Darius.
   Le plan est chiffré (AES-GCM) sur le serveur sous un identifiant ; la clé est dans le lien, après le « # » (jamais envoyée au serveur) : le praticien modifie le plan, le même lien affiche la nouvelle version.
   Lecture seule, aucun envoi, aucun nom. Rappels (.ics) seulement si le praticien les a activés pour ce plan. */
(function(){
  var DAYS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
  var KINDS={tw:['Travail ou études','#5b6b7c'],ph:['Entraînement physique','#c0561e'],te:['Entraînement technique','#256a9c'],me:['Exercice mental','#6a3fb5'],re:['Repos','#2f8a57'],co:['Compétition','#b3262e']};
  var root=document.getElementById('app'),P=null,sel=0;
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  /* Lien : #<identifiant>.<clé> ; le serveur ne garde que le texte chiffré, la clé reste dans le lien. Dernière version gardée sur cet appareil pour l'usage hors ligne. */
  function decode(){
    var h=location.hash.replace(/^#/,''),m=/^([A-Za-z0-9_-]{22,64})\.([A-Za-z0-9_-]{43})$/.exec(h),ck='mw-sem-'+(m?m[1]:'');
    if(!m)return Promise.reject('lien');
    function fromCache(){try{var c=localStorage.getItem(ck);if(c)return Promise.resolve(JSON.parse(c))}catch(e){}return Promise.reject('reseau')}
    return fetch('/api/box/'+m[1]+'?plan=1',{cache:'no-store'}).then(function(r){
      if(r.status===404||r.status===410){try{localStorage.removeItem(ck)}catch(e){}return Promise.reject('fin')}
      if(!r.ok)return fromCache();return r.json()}).then(function(o){
      if(o&&o.p)return o;
      return crypto.subtle.importKey('raw',b64d(m[2]),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(o.iv)},k,b64d(o.ct))}).then(function(pt){
        var d=JSON.parse(new TextDecoder().decode(pt));try{localStorage.setItem(ck,JSON.stringify(d))}catch(e){}return d});
    },function(e){return e==='fin'||e==='lien'?Promise.reject(e):fromCache()});
  }
  function today(){return (new Date().getDay()+6)%7}
  function slotHtml(s){
    var k=KINDS[s[2]]||KINDS.re;
    return '<li class="sl" style="border-left-color:'+k[1]+'"><span class="hr">'+esc(s[0])+(s[1]?' – '+esc(s[1]):'')+'</span><span class="kd" style="color:'+k[1]+'">'+esc(k[0])+'</span>'+(s[3]?'<span class="tx">'+esc(s[3])+'</span>':'')+'</li>';
  }
  function render(){
    var pl=P.p[sel],t=today(),h='<header><h1>Ma semaine</h1><p class="sub">Planning préparé avec ton préparateur mental.</p></header>';
    if(P.p.length>1){h+='<nav class="tabs">'+P.p.map(function(x,i){return '<button data-i="'+i+'" class="'+(i===sel?'on':'')+'">'+esc(x.n)+'</button>'}).join('')+'</nav>'}
    h+='<div class="legend">'+Object.keys(KINDS).map(function(k){return '<span><i style="background:'+KINDS[k][1]+'"></i>'+KINDS[k][0]+'</span>'}).join('')+'</div>';
    h+='<div class="week">'+DAYS.map(function(d,i){
      var L=(pl.d[i]||[]).slice().sort(function(a,b){return a[0]<b[0]?-1:a[0]>b[0]?1:0});
      return '<section class="day'+(i===t?' today':'')+'"><h2>'+d+(i===t?' <small>aujourd’hui</small>':'')+'</h2>'+(L.length?'<ul>'+L.map(slotHtml).join('')+'</ul>':'<p class="none">Rien de prévu</p>')+'</section>';
    }).join('')+'</div>';
    h+='<div class="acts"><button id="pr">Imprimer ou enregistrer en PDF</button>'+(pl.r?'<button id="ics">Ajouter les rappels des exercices mentaux à mon agenda</button>':'')+'</div>';
    if(pl.r)h+='<p class="note">Les rappels sont des événements « exercice mental » dans ton agenda'+(pl.k==='c'?', pour la semaine à venir seulement.':', répétés chaque semaine.')+'</p>';
    root.innerHTML=h;
  }
  function pad(n){return ('0'+n).slice(-2)}
  function ics(pl){
    var now=new Date(),t=(now.getDay()+6)%7,out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mental Win//Ma semaine//FR','CALSCALE:GREGORIAN'],n=0;
    function stamp(d){return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+pad(d.getUTCMinutes())+pad(d.getUTCSeconds())+'Z'}
    for(var i=0;i<7;i++)(pl.d[i]||[]).forEach(function(s){
      if(s[2]!=='me'||!/^\d\d:\d\d$/.test(s[0]))return;
      var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+((i-t+7)%7)),ymd=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
      var st=s[0].replace(':','')+'00',en=/^\d\d:\d\d$/.test(s[1]||'')?s[1].replace(':','')+'00':(pad((+s[0].slice(0,2)+1)%24)+s[0].slice(3,5)+'00');
      n++;out.push('BEGIN:VEVENT','UID:mw-sem-'+Date.now().toString(36)+'-'+n+'@mentalwin','DTSTAMP:'+stamp(now),'DTSTART:'+ymd+'T'+st,'DTEND:'+ymd+'T'+en,
        'SUMMARY:'+('Exercice mental'+(s[3]?' : '+s[3]:'')).replace(/[\;,]/g,' ').replace(/[\r\n]+/g,' '),pl.k==='c'?'':'RRULE:FREQ=WEEKLY','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Exercice mental','TRIGGER:-PT10M','END:VALARM','END:VEVENT');
    });
    out.push('END:VCALENDAR');if(!n)return false;
    var blob=new Blob([out.filter(Boolean).join('\r\n')],{type:'text/calendar'}),a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download='exercices-mentaux.ics';document.body.appendChild(a);a.click();a.remove();return true;
  }
  root.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.i!==undefined){sel=+b.dataset.i;render();return}
    if(b.id==='pr')window.print();
    if(b.id==='ics'&&!ics(P.p[sel]))alert('Aucun exercice mental dans cette semaine.');
  });
  function manifest(){try{var o=location.origin,m={name:'Ma semaine',short_name:'Ma semaine',start_url:location.href,scope:o+'/planning/',display:'standalone',background_color:'#f2f5f8',theme_color:'#256a9c',icons:[{src:o+'/icon-192.png',sizes:'192x192',type:'image/png'},{src:o+'/icon-512.png',sizes:'512x512',type:'image/png'}]},l=document.createElement('link');l.rel='manifest';l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}));document.head.appendChild(l)}catch(e){}}
  decode().then(function(o){if(!o||!o.p||!o.p.length)throw 0;P=o;P.p=P.p.slice(0,12);manifest();render()},function(e){root.innerHTML='<p class="err">'+(e==='fin'?'Ce planning n’est plus partagé. Demande un nouveau lien à ton préparateur mental.':e==='lien'?'Ce lien est incomplet. Demande-le de nouveau à ton préparateur mental.':'Impossible de charger ta semaine pour l’instant : réessaie avec du réseau.')+'</p>'});
})();
