  /* ---------- Apparence : Auto / Clair / Sombre ----------
     Auto suit le système. Sombre forcé : les blocs @media (prefers-color-scheme:dark) sont activés
     en réécrivant leur condition ; Clair forcé : data-theme="light" (déjà géré par les règles). */
  var THEME_KEY='adnwin_theme';
  function thGet(){try{var v=localStorage.getItem(THEME_KEY);return v==='light'||v==='dark'?v:'auto'}catch(e){return 'auto'}}
  function thRules(list,fn){
    for(var i=0;i<list.length;i++){var r=list[i];
      if(r.media&&r.cssRules&&/prefers-color-scheme:\s*dark/.test(r.media.mediaText||r._o||'')){fn(r)}
      else if(r.cssRules&&r.constructor&&r.constructor.name==='CSSMediaRule'){thRules(r.cssRules,fn)}}
  }
  function thApply(){
    var m=thGet(),root=document.documentElement;
    if(m==='auto')root.removeAttribute('data-theme');else root.setAttribute('data-theme',m);
    root.style.colorScheme=m==='auto'?'':m;
    var sheets=document.styleSheets;
    for(var i=0;i<sheets.length;i++){var rules;try{rules=sheets[i].cssRules}catch(e){continue}
      if(!rules)continue;
      for(var j=0;j<rules.length;j++){var r=rules[j];
        if(!r.media)continue;
        if(r._o===undefined){if(!/prefers-color-scheme:\s*dark/.test(r.media.mediaText))continue;r._o=r.media.mediaText}
        try{r.media.mediaText=m==='dark'?'all':r._o}catch(e){}}}
  }
  thApply();
  try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.tagName==='STYLE'||n.tagName==='LINK'){setTimeout(thApply,0);return}}}).observe(document.head,{childList:true})}catch(e){}
  (function(){
    var card=document.createElement('div');card.className='card';card.id='theme-card';
    var h=document.createElement('h3');h.textContent='Apparence';
    var p=document.createElement('p');p.style.fontSize='14px';p.textContent='Automatique suit le mode clair ou sombre de ton appareil. Le choix est mémorisé sur cet appareil.';
    var sel=document.createElement('select');sel.id='theme-sel';sel.setAttribute('aria-label','Apparence');sel.style.cssText='width:100%;margin:4px 0 0';
    [['auto','Automatique (selon l’appareil)'],['light','Clair'],['dark','Sombre']].forEach(function(o){var op=document.createElement('option');op.value=o[0];op.textContent=o[1];sel.appendChild(op)});
    sel.value=thGet();
    sel.onchange=function(){try{if(this.value==='auto')localStorage.removeItem(THEME_KEY);else localStorage.setItem(THEME_KEY,this.value)}catch(e){}thApply()};
    card.appendChild(h);card.appendChild(p);card.appendChild(sel);
    var a=document.querySelector('#v-reglages .card');if(a)a.parentNode.insertBefore(card,a.nextElementSibling);
  })();
