  /* ---------- Usage local et copies automatiques ----------
     Compteur d'usage (écrans et tests ouverts) : sur l'appareil seulement, jamais envoyé, remise à zéro possible dans Réglages.
     Copie automatique : au plus une par jour, trois copies tournantes dans IndexedDB (protège d'une erreur d'import ou d'une corruption ;
     ne remplace PAS l'export chiffré, qui seul protège de la perte de l'appareil). */
  var USG_KEY='adnwin_usage';
  function usgGet(){try{return JSON.parse(localStorage.getItem(USG_KEY)||'{}')||{}}catch(e){return {}}}
  function usgBump(k){if(!k)return;var u=usgGet(),x=u[k]||{n:0};x.n++;x.last=new Date().toISOString().slice(0,10);u[k]=x;try{localStorage.setItem(USG_KEY,JSON.stringify(u))}catch(e){}}
  function usgKey(){
    var h=(location.hash||'').replace(/^#\/?/,'').split('/');if(!h[0]||h[0]==='r')return '';
    if(h[0]==='t'&&h[1])return 'test : '+h[1];
    if(h[0]==='p'&&h[1])return 'page : '+h[1];
    return 'écran : '+h[0];
  }
  var usgLast='';
  function usgRoute(){var k=usgKey();if(k&&k!==usgLast){usgLast=k;usgBump(k)}}
  window.addEventListener('hashchange',usgRoute);usgRoute();
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#goEnt,#bSeance,#bEmdr,[data-emdr],[data-img]');if(b)usgBump('outil : '+(b.id||(b.dataset&&b.dataset.img?'imagerie':'emdr')))},true);
  var usgCard=document.createElement('div');usgCard.className='card';usgCard.id='usage-card';
  (function(){var a=$('#lock-card')||$('#v-reglages .card');if(a)a.parentNode.insertBefore(usgCard,a.nextElementSibling)})();
    function usgRender(){var u=usgGet(),ks=Object.keys(u).sort(function(a,b){return u[b].n-u[a].n});window.ADNReact.usageSettings(usgCard,{rows:ks.slice(0,25).map(function(k){return {label:k,count:u[k].n,last:u[k].last||''}}),total:ks.length,onReset:function(){try{localStorage.removeItem(USG_KEY)}catch(e){}usgRender()}})}

  window.addEventListener('hashchange',function(){if((location.hash||'').indexOf('reglages')>=0)usgRender()});usgRender();
  function autoSnap(){
    try{
      if(!window.ADNIDB||!ADNIDB.ok||!ADNIDB.put||!DB.list().some(function(p){return !p.empty}))return;
      var last=+(localStorage.getItem('adnwin_snap_at')||0);if(Date.now()-last<864e5)return;
      var n=(+(localStorage.getItem('adnwin_snap_n')||0)+1)%3;
      ADNIDB.put('auto-'+n,JSON.stringify({at:Date.now(),db:(DB.peek?DB.peek():DB.all()),loc:locExp()})).then(function(){try{localStorage.setItem('adnwin_snap_at',String(Date.now()));localStorage.setItem('adnwin_snap_n',String(n))}catch(e){}}).catch(function(){});
    }catch(e){}
  }
  setTimeout(autoSnap,4000);
