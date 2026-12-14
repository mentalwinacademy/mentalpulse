/* Gestion du focus des fenêtres, y compris la recherche et les confirmations imbriquées. */
(function(){
  if(window.adnDialogs)return;
  var stack=[],saved=new Map(),last=document.activeElement,previous=null,scheduled=false;
  function visible(e){return e.isConnected&&!e.hidden&&e.getClientRects().length&&!e.closest('[hidden]')}
  function top(){return stack.length?stack[stack.length-1]:null}
  function controls(root){return Array.from(root.querySelectorAll('button,input,select,textarea,a[href],summary,[tabindex="0"]')).filter(function(e){return !e.disabled&&visible(e)&&!e.closest('[inert]')})}
  function signature(e){
    if(!e||!e.matches)return '';
    if(e.id)return '#'+CSS.escape(e.id);
    for(var k of ['data-act','data-mode','data-v','data-f','data-k'])if(e.hasAttribute(k))return '['+k+'="'+CSS.escape(e.getAttribute(k))+'"]';
    return '';
  }
  function focus(entry){
    if(!entry)return;
    var root=entry.root,e=entry.selector&&root.querySelector(entry.selector);
    if(!e||!visible(e)||e.disabled)e=controls(root)[0];
    if(!e){root.tabIndex=-1;e=root}
    try{e.focus({preventScroll:true})}catch(x){e.focus()}
  }
  function inert(root){
    saved.forEach(function(v,e){e.inert=v});saved.clear();
    if(!root)return;
    for(var branch=root;branch&&branch!==document.body;branch=branch.parentElement){
      Array.from(branch.parentElement.children).forEach(function(e){if(e===branch||/SCRIPT|STYLE|LINK/.test(e.tagName))return;saved.set(e,e.inert);e.inert=true});
    }
  }
  function sync(){
    scheduled=false;
    var old=top(),closed=stack.filter(function(x){return (!visible(x.root)||x.root.getAttribute('role')!=='dialog')});
    stack=stack.filter(function(x){return visible(x.root)&&x.root.getAttribute('role')==='dialog'});
    document.querySelectorAll('[role="dialog"]').forEach(function(root){
      if(!visible(root)||stack.some(function(x){return x.root===root}))return;
      var active=document.activeElement;
      stack.push({root:root,back:root.contains(active)?previous:active,selector:''});
      root.setAttribute('aria-modal','true');
    });
    var current=top();
    if(current!==old||closed.length)inert(current&&current.root);
    if(current){if(!current.root.contains(document.activeElement))focus(current)}
    else if(closed.length){var back=closed[0].back;if(back&&visible(back)&&!back.closest('[inert]'))back.focus()}
  }
  document.addEventListener('focusin',function(e){
    previous=last;last=e.target;var entry=top();
    if(entry&&visible(entry.root)&&entry.root.contains(e.target))entry.selector=signature(e.target);
  },true);
  document.addEventListener('keydown',function(e){
    var entry=top();if(e.key!=='Tab'||!entry||!visible(entry.root))return;
    var list=controls(entry.root),first=list[0],end=list[list.length-1],active=document.activeElement;
    if(!first){e.preventDefault();focus(entry);return}
    if(!entry.root.contains(active)||(e.shiftKey&&active===first)||(!e.shiftKey&&active===end)){
      e.preventDefault();e.stopPropagation();(e.shiftKey?end:first).focus();
    }
  },true);
  new MutationObserver(function(){if(!scheduled){scheduled=true;queueMicrotask(sync)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','role']});
  window.adnDialogs={sync:sync};
})();
