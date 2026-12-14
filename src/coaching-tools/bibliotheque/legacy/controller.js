/* =====================================================================
   BIBLIOTHÈQUE (5.12.54) : consulter ce que contiennent les tests, protocoles, carnets et parcours, sans dossier ouvert et sans rien créer.
   Lecture seule : ouvrir puis fermer une fiche n'enregistre aucune passation, aucun protocole, aucune note (demande de Darius, 17/11/2026).
   Sources : TM (tests), protoCatalog / protoDetail, carnetsCatalog / carnetDetail, TM_PARCOURS ; rien n'est dupliqué ici.
   ===================================================================== */
(function(){
  var ov=null,tab='t',cur='',q='',own=null;
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function norm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
  function $x(id){return document.getElementById(id)}
  var TABS=[['t','Tests'],['p','Protocoles'],['k','Carnets'],['c','Parcours']];
  function tests(){
    var out=[],seen={};
    try{TM_THEMES.forEach(function(g){var l=g.tests.filter(function(id){return TM.tests[id]});l.forEach(function(id){seen[id]=1});if(l.length)out.push({g:g.label,l:l.map(function(id){return {id:id,t:tt(id)}})})})}catch(e){}
    var rest=(TM.order||[]).filter(function(id){return TM.tests[id]&&!seen[id]});if(rest.length)out.push({g:'Autres tests',l:rest.map(function(id){return {id:id,t:tt(id)}})});
    return out;
  }
  function tt(id){try{return TM.resolve(TM.tests[id],null).title||id}catch(e){return id}}
  function protos(){var G={},o=[];(window.protoCatalog?window.protoCatalog():[]).forEach(function(p){var g=p.theme||'Autres';if(!G[g]){G[g]=[];o.push(g)}G[g].push({id:p.id,t:p.titre})});return o.sort().map(function(g){return {g:g,l:G[g]}})}
  function carnets(){return [{g:'Carnets de suivi',l:(window.carnetsCatalog?window.carnetsCatalog():[]).map(function(x){return {id:x.id,t:x.titre}})}]}
  function parcours(){try{return [{g:'Parcours',l:TM_PARCOURS.map(function(x){return {id:x.id,t:x.titre}})}]}catch(e){return []}}
  function groups(){return tab==='t'?tests():tab==='p'?protos():tab==='k'?carnets():parcours()}
  function listHtml(){
    var n=norm(q).trim(),h='<input type="search" id="lib-q" placeholder="Chercher" value="'+esc(q)+'" aria-label="Chercher dans la bibliothèque" autocomplete="off">',any=false;
    groups().forEach(function(g){var l=g.l.filter(function(x){return !n||norm(x.t+' '+g.g).indexOf(n)>-1});if(!l.length)return;any=true;
      h+='<details class="lib-g" open><summary>'+esc(g.g)+' <span class="lib-b">'+l.length+'</span></summary>'+l.map(function(x){return '<button type="button" class="lib-i" data-lib-pick="'+esc(x.id)+'" aria-pressed="'+(cur===x.id)+'">'+esc(x.t)+'</button>'}).join('')+'</details>'});
    if(!any)h+='<p class="lib-n">Rien ne correspond.</p>';
    return h;
  }
  function li(a){return a&&a.length?'<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':''}
  function sec(t,b){return b?'<h3>'+esc(t)+'</h3>'+b:''}
  function detailTest(id){
    var r;try{r=TM.resolve(TM.tests[id],null)}catch(e){return '<p class="lib-n">Fiche indisponible.</p>'}
    var it=[];try{it=TM.items(r)}catch(e){}
    var dims=(r.dimensions||[]).map(function(d){return d.title});
    var h='<h2>'+esc(r.title)+'</h2>'+(r.subtitle?'<p class="lib-sub">'+esc(r.subtitle)+'</p>':'')+
      '<div class="lib-chips">'+(r.duration?'<span>'+esc(r.duration)+'</span>':'')+'<span>'+it.length+' question'+(it.length>1?'s':'')+'</span>'+(dims.length?'<span>'+dims.length+' dimension'+(dims.length>1?'s':'')+'</span>':'')+(r.noSend?'':'<span>Envoi par lien possible</span>')+'</div>'+
      (r.description?'<p>'+esc(r.description)+'</p>':'')+sec('Consigne',r.instructions?'<p>'+esc(r.instructions)+'</p>':'')+sec('Dimensions',li(dims))+
      sec('Questions',li(it.slice(0,12).map(function(x){return String(x.prompt||x.label||x.short||'').replace(/\s+/g,' ').slice(0,200)}).filter(Boolean))+(it.length>12?'<p class="lib-n">et '+(it.length-12)+' autres</p>':''))+
      '<p class="lib-n">Lecture seule : rien n’est enregistré. Les textes varient selon le sport de la personne.</p>';
    return h;
  }
  function detailProto(id){
    var d=window.protoDetail?window.protoDetail(id):null;if(!d)return '<p class="lib-n">Fiche indisponible.</p>';
    var h='<h2>'+esc(d.titre)+'</h2><div class="lib-chips"><span>'+d.phases.length+' phases</span><span>au moins '+d.min+' séances</span>'+(d.theme?'<span>'+esc(d.theme)+'</span>':'')+'</div>'+(d.but?'<p>'+esc(d.but)+'</p>':'');
    d.phases.forEach(function(f,i){h+='<div class="lib-card"><b>'+(i+1)+'. '+esc(String(f.titre).replace(/^(Contact|Phase|Séance)\s*\d+\s*:\s*/i,''))+'</b>'+(f.duree?' <span class="lib-n">· '+esc(f.duree)+'</span>':'')+(f.objectif?'<p>'+esc(f.objectif)+'</p>':'')+(f.tests.length?'<div class="lib-n">Tests : '+f.tests.map(esc).join(' ; ')+'</div>':'')+(f.criteres.length?'<div class="lib-n">Pour passer à la suite :</div>'+li(f.criteres):'')+'</div>'});
    return h+sec('Points de vigilance',li(d.vigilance))+'<p class="lib-n">Lecture seule : le protocole se démarre depuis un dossier (Plus, Protocoles).</p>';
  }
  function detailCarnet(id){
    var d=window.carnetDetail?window.carnetDetail(id):null;if(!d)return '<p class="lib-n">Fiche indisponible.</p>';
    return '<h2>'+esc(d.t)+'</h2><div class="lib-chips"><span>'+d.f.length+' champs</span></div><p>'+d.intro+'</p>'+sec('Ce qui est noté',li(d.f))+'<p class="lib-n">Lecture seule : un carnet se remplit depuis un dossier (Plus, Carnets de suivi) ou par lien.</p>';
  }
  function detailParcours(id){
    var p=null;try{p=TM_PARCOURS.filter(function(x){return x.id===id})[0]}catch(e){}if(!p)return '<p class="lib-n">Fiche indisponible.</p>';
    return '<h2>'+esc(p.titre)+'</h2>'+(p.but?'<p>'+esc(p.but)+'</p>':'')+(p.etapes||[]).map(function(e,i){return '<div class="lib-card"><b>'+(i+1)+'. '+esc(e.titre)+'</b>'+(e.tests&&e.tests.length?'<div class="lib-n">Tests : '+e.tests.map(function(t){return esc(tt(t))}).join(' ; ')+'</div>':'')+'</div>'}).join('');
  }
  function detailHtml(){
    if(!cur)return '<p class="lib-n lib-empty">Choisis un élément dans la liste pour voir son contenu.</p>';
    return (tab==='t'?detailTest:tab==='p'?detailProto:tab==='k'?detailCarnet:detailParcours)(cur);
  }
  function css(){
    if($x('lib-css'))return;var st=document.createElement('style');st.id='lib-css';
    st.textContent='#lib{position:fixed;inset:0;z-index:9990;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
    '#lib button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}'+
    '#lib .lib-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}#lib .lib-top h1{margin:0;font-size:18px;flex:1}'+
    '#lib .lib-tabs{display:flex;gap:6px;padding:8px 14px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee);overflow:auto}#lib .lib-tabs button{flex:0 0 auto}#lib .lib-tabs button[aria-selected=true]{background:var(--accent,#1f6feb);color:#fff;border-color:transparent}'+
    '#lib .lib-wrap{flex:1;min-height:0;display:flex}#lib .lib-list{flex:0 0 320px;overflow:auto;padding:12px;background:var(--surface,#fff);border-right:1px solid var(--line,#e3e8ee)}#lib .lib-det{flex:1;overflow:auto;padding:24px 32px 48px}#lib .lib-det>div{max-width:760px;margin:0 auto}'+
    '#lib input[type=search]{width:100%;box-sizing:border-box;min-height:44px;padding:0 10px;font:inherit;margin-bottom:8px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit}'+
    '#lib .lib-g{margin:2px 0;border:0}#lib .lib-g>summary{cursor:pointer;font-size:12px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;color:var(--muted,#5c6b7a);padding:10px 4px 4px}#lib .lib-b{font-size:12px;border-radius:99px;padding:1px 8px;background:var(--line,#e3e8ee)}'+
    '#lib button.lib-i{display:block;width:100%;text-align:left;border:0;background:none;min-height:40px;font-weight:500;padding:6px 10px;border-radius:8px}#lib button.lib-i:hover{background:var(--line,#e3e8ee)}#lib button.lib-i[aria-pressed=true]{background:var(--accent,#1f6feb);color:#fff;font-weight:700}'+
    '#lib h2{font-size:24px;line-height:1.2;margin:0 0 6px}#lib h3{font-size:14px;margin:18px 0 4px}#lib p{line-height:1.5;margin:8px 0}#lib .lib-sub{color:var(--muted,#5c6b7a)}#lib .lib-n{color:var(--muted,#5c6b7a);font-size:13px}#lib ul{margin:4px 0 4px 18px;padding:0}#lib li{margin:3px 0;line-height:1.45}'+
    '#lib .lib-chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}#lib .lib-chips span{font-size:12px;border:1px solid var(--line2,#d2dae3);border-radius:99px;padding:2px 10px;color:var(--muted,#5c6b7a)}#lib .lib-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 14px;margin:8px 0}'+
    '#lib .lib-back{display:none}'+
    '@media(max-width:999px){#lib .lib-list{flex:1;border-right:0}#lib .lib-det{display:none;padding:16px}#lib.show-det .lib-list{display:none}#lib.show-det .lib-det{display:block;flex:1}#lib .lib-back{display:inline-flex;align-items:center;margin-bottom:8px}#lib .lib-empty{display:none}}';
    document.head.appendChild(st);
  }
  function drawTabs(){$x('lib-tabs').innerHTML=TABS.map(function(t){return '<button type="button" role="tab" aria-selected="'+(tab===t[0])+'" data-lib-tab="'+t[0]+'">'+t[1]+'</button>'}).join('')}
  function draw(keep){
    drawTabs();var L=$x('lib-list');L.innerHTML=listHtml();
    $x('lib-det').innerHTML='<div><button type="button" class="lib-back" data-lib-back="1">‹ Retour à la liste</button>'+detailHtml()+'</div>';
    if(keep){var i=$x('lib-q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
  }
  function onClick(e){
    var t=e.target.closest&&e.target.closest('button');if(!t||!ov||!ov.contains(t))return;
    if(t.dataset.libClose){close();return}
    if(t.dataset.libTab){tab=t.dataset.libTab;cur='';q='';ov.classList.remove('show-det');draw();return}
    if(t.dataset.libPick){cur=t.dataset.libPick;ov.classList.add('show-det');draw();var d=$x('lib-det');if(d)d.scrollTop=0;return}
    if(t.dataset.libBack){ov.classList.remove('show-det');return}
  }
  function onInput(e){if(e.target.id==='lib-q'){q=e.target.value;var L=$x('lib-list');L.innerHTML=listHtml();var i=$x('lib-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
  function onKey(e){if(e.key==='Escape')close()}
  function close(){if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
  function open(t){
    if(ov)return;css();if(t)tab=t;cur='';q='';
    ov=document.createElement('div');ov.id='lib';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Bibliothèque');
    ov.innerHTML='<div class="lib-top"><h1>Bibliothèque</h1><button type="button" data-lib-close="1">Fermer</button></div><div class="lib-tabs" id="lib-tabs" role="tablist"></div><div class="lib-wrap"><div class="lib-list" id="lib-list"></div><div class="lib-det" id="lib-det"></div></div>';
    document.body.appendChild(ov);document.addEventListener('keydown',onKey);ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);draw();
  }
  window.libOpen=open;
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lib]');if(b){e.preventDefault();open()}});
})();
