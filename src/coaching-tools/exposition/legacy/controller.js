  /* =====================================================================
     EXPOSITION (tous espaces) : hiérarchie de situations redoutées, séance d'exposition guidée, suivi entre les séances.
     Trame de départ pour le praticien, niveau « Plausible » (exposition graduée = approche de référence des phobies spécifiques ; l'accent est mis sur
     l'apprentissage « ce que je craignais ne s'est pas produit » et non sur la disparition de la peur). Aucun diagnostic, aucune promesse.
     Données dans le dossier ouvert : store.__expo = entrées { id, k:'h' situation | 's' séance | 'd' exercice à la maison, at, upd, deleted? },
     fusionnées par id, jamais envoyées à l'IA. Demandé par Darius le 2026-10-24.
     ===================================================================== */
  (function(){
    var ov=null,tab='h',ed=null,cur=null,tick=null,msg='',selH='';
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
    function nid(){return 'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function nowIso(){return new Date().toISOString()}
    function act(k){return (store.__expo||[]).filter(function(x){return !x.deleted&&x.k===k})}
    function byId(id){return (store.__expo||[]).filter(function(x){return x.id===id&&!x.deleted})[0]}
    function put(o){o.upd=nowIso();if(!o.at)o.at=o.upd;var a=(store.__expo=store.__expo||[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);saveStore()}
    function del(id){var a=store.__expo||[],i=a.findIndex(function(x){return x.id===id});if(i>=0){a[i]={id:id,deleted:true,at:nowIso(),upd:nowIso()};saveStore()}}
    function css(){
      if($x('xp-css'))return;
      var st=document.createElement('style');st.id='xp-css';
      st.textContent='#expo{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#expo .xp-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#expo .xp-top h2{margin:0;font-size:18px;flex:1}'+
      '#expo button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}'+
      '#expo button.xp-p{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}'+
      '#expo button.xp-s{min-height:36px;font-size:13px;padding:0 10px}'+
      '#expo .xp-tabs{display:flex;gap:6px;padding:8px 14px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#expo .xp-tabs button{flex:1}#expo .xp-tabs button[aria-pressed=true]{background:var(--accent,#1f6feb);color:#fff;border-color:transparent}'+
      '#expo .xp-body{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#expo .xp-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 12px;margin:8px 0}'+
      '#expo .xp-note{color:var(--muted,#5c6b7a);font-size:13px;margin:6px 0}'+
      '#expo .xp-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
      '#expo .xp-grow{flex:1;min-width:0}'+
      '#expo input[type=text],#expo textarea{width:100%;box-sizing:border-box;border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:10px;font:inherit;background:var(--surface,#fff);color:inherit}'+
      '#expo textarea{min-height:70px;resize:vertical}#expo input[type=range]{width:100%}'+
      '#expo label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}'+
      '#expo .xp-sud{display:inline-block;min-width:44px;text-align:center;border-radius:8px;padding:2px 6px;font-weight:700;font-size:13px;background:var(--line,#e3e8ee)}'+
      '#expo .xp-chrono{font-size:44px;font-weight:700;text-align:center;margin:10px 0;font-variant-numeric:tabular-nums}'+
      '#expo .xp-ok{color:#1b7a3a;font-size:13px}#expo h3{font-size:14px;margin:16px 0 4px}';
      document.head.appendChild(st);
    }
    function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
    function dstr(x){try{return new Date(x).toLocaleDateString('fr-FR')}catch(e){return ''}}
    function slider(id,val,lab){return '<label for="'+id+'">'+lab+' : <span class="xp-sud" id="'+id+'v">'+val+'</span></label><input type="range" id="'+id+'" min="0" max="100" step="5" value="'+val+'" data-xp-rng="'+id+'">'+
      '<div class="xp-note">0 = aucune peur, 100 = la pire peur imaginable</div>'}
    function head(){
      var d=dossier();
      return (d?'':'<p class="xp-note">Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.</p>')+(msg?'<p class="xp-ok" role="status">'+esc(msg)+'</p>':'');
    }
    /* ---------- Hiérarchie ---------- */
    function viewH(){
      var L=act('h').sort(function(a,b){return (a.sud||0)-(b.sud||0)}),h='<p class="xp-note">Liste des situations redoutées, de la moins difficile à la plus difficile (peur attendue de 0 à 100). On commence par le milieu bas de l’échelle et on monte par paliers. Trame de départ, niveau Plausible : à adapter par le praticien.</p>';
      var e=ed&&ed!=='new'?byId(ed):null;
      if(ed){
        h+='<div class="xp-card"><label for="xp-t">Situation (précise : où, avec quoi, combien de temps)</label><input type="text" id="xp-t" maxlength="200" value="'+esc(e?e.txt:'')+'" placeholder="Ex. rester 5 minutes à la fenêtre du 3e étage">'+
          slider('xp-sd',e?e.sud:50,'Peur attendue')+
          '<div class="xp-row" style="margin-top:10px"><button type="button" class="xp-p" data-xp="hsave">Enregistrer</button><button type="button" data-xp="hcancel">Annuler</button></div></div>';
      }else h+='<button type="button" class="xp-p" data-xp="hnew">Ajouter une situation</button>';
      if(!L.length)h+='<p class="xp-note">Aucune situation pour l’instant. Une dizaine, étalées de 10 à 100, suffisent.</p>';
      L.forEach(function(x,i){
        var n=act('s').filter(function(s){return s.h===x.id}).length;
        h+='<div class="xp-card xp-row"><span class="xp-sud">'+(x.sud||0)+'</span><span class="xp-grow"><b>'+esc(x.txt)+'</b><br><span class="xp-note">'+(n?n+' séance'+(n>1?'s':''):'Pas encore faite')+'</span></span>'+
          '<button type="button" class="xp-s" data-xp="hgo" data-id="'+esc(x.id)+'">Séance</button><button type="button" class="xp-s" data-xp="hed" data-id="'+esc(x.id)+'">Modifier</button><button type="button" class="xp-s" data-xp="hdel" data-id="'+esc(x.id)+'">Supprimer</button></div>';
      });
      return h;
    }
    /* ---------- Séance ---------- */
    function viewS(){
      var L=act('h').sort(function(a,b){return (a.sud||0)-(b.sud||0)});
      if(!cur){
        if(!L.length)return '<p class="xp-note">Construis d’abord la hiérarchie (onglet Hiérarchie).</p>';
        var h='<p class="xp-note">Séance d’exposition : on reste dans la situation, sans fuir ni se rassurer, jusqu’à ce que la prédiction soit vraiment mise à l’épreuve. L’objectif est d’apprendre, pas de ne plus avoir peur.</p>'+
          '<label for="xp-h">Situation</label><select id="xp-h" style="width:100%;min-height:44px;border-radius:10px;border:1px solid var(--line2,#d2dae3);padding:0 8px;font:inherit">'+
          L.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===selH?' selected':'')+'>'+x.sud+' · '+esc(x.txt)+'</option>'}).join('')+'</select>'+
          '<label for="xp-pr">Ce que je crains qu’il arrive (prédiction)</label><textarea id="xp-pr" maxlength="400" placeholder="Ex. je vais perdre le contrôle, je vais m’évanouir, tout le monde va me regarder"></textarea>'+
          slider('xp-cf',70,'Certitude que cela arrivera (%)').replace('0 = aucune peur, 100 = la pire peur imaginable','0 = pas du tout sûr, 100 = certain')+
          slider('xp-s0',40,'Peur maintenant')+
          '<div style="margin-top:12px"><button type="button" class="xp-p" data-xp="start">Démarrer</button></div>';
        return h;
      }
      if(cur.phase==='run'){
        return '<div class="xp-card"><b>'+esc(cur.htxt)+'</b><div class="xp-note">Prédiction : '+esc(cur.pred||'–')+' ('+cur.conf+' %)</div></div>'+
          '<div class="xp-chrono" id="xp-ch">'+fmt((Date.now()-cur.t0)/1000)+'</div>'+
          '<p class="xp-note">Reste dans la situation. Pas d’évitement, pas de comportement de sécurité (objet, personne, vérification). Note la peur toutes les 2 minutes environ.</p>'+
          slider('xp-pt',cur.pts.length?cur.pts[cur.pts.length-1][1]:cur.sud0,'Peur à cet instant')+
          '<div class="xp-row"><button type="button" data-xp="pt">Noter</button><button type="button" class="xp-p" data-xp="stop">Terminer l’exposition</button></div>'+
          '<div class="xp-note" id="xp-pts">'+ptsTxt()+'</div>';
      }
      var mx=cur.pts.reduce(function(m,p){return Math.max(m,p[1])},cur.sud0);
      return '<div class="xp-card"><b>'+esc(cur.htxt)+'</b><div class="xp-note">Durée '+fmt(cur.dur)+' · peur de départ '+cur.sud0+' · maximum noté '+mx+'</div></div>'+
        slider('xp-sf',cur.pts.length?cur.pts[cur.pts.length-1][1]:cur.sud0,'Peur à la fin')+
        '<label for="xp-re">Ce qui s’est réellement passé</label><textarea id="xp-re" maxlength="500"></textarea>'+
        '<label for="xp-le">Ce que j’apprends (écart avec ma prédiction)</label><textarea id="xp-le" maxlength="500" placeholder="Ex. la peur est montée puis redescendue, je n’ai pas perdu le contrôle"></textarea>'+
        '<label for="xp-no">Note du praticien (facultatif)</label><textarea id="xp-no" maxlength="500"></textarea>'+
        '<div class="xp-row" style="margin-top:12px"><button type="button" class="xp-p" data-xp="ssave">Enregistrer la séance</button><button type="button" data-xp="sdrop">Abandonner</button></div>';
    }
    function ptsTxt(){return cur&&cur.pts.length?'Relevés : '+cur.pts.map(function(p){return fmt(p[0])+' → '+p[1]}).join(' · '):''}
    /* ---------- Suivi ---------- */
    function spark(vals){
      if(vals.length<2)return '';
      var w=120,hh=28,n=vals.length,pts=vals.map(function(y,i){return (i*(w-6)/(n-1)+3).toFixed(1)+','+(hh-3-(y/100)*(hh-6)).toFixed(1)}).join(' ');
      return '<svg width="'+w+'" height="'+hh+'" viewBox="0 0 '+w+' '+hh+'" role="img" aria-label="Évolution du maximum de peur"><polyline fill="none" stroke="currentColor" stroke-width="2" points="'+pts+'"/></svg>';
    }
    function viewD(){
      var H=act('h').sort(function(a,b){return (a.sud||0)-(b.sud||0)}),S=act('s'),D=act('d'),h='';
      if(!H.length)return '<p class="xp-note">Rien à suivre pour l’instant.</p>';
      H.forEach(function(x){
        var ss=S.filter(function(s){return s.h===x.id}).sort(function(a,b){return a.at<b.at?-1:1});
        h+='<div class="xp-card"><div class="xp-row"><span class="xp-sud">'+x.sud+'</span><b class="xp-grow">'+esc(x.txt)+'</b>'+spark(ss.map(function(s){return s.max}))+'</div>';
        if(!ss.length)h+='<div class="xp-note">Pas encore de séance.</div>';
        ss.forEach(function(s){
          h+='<div class="xp-note"><b>'+dstr(s.at)+'</b> · '+fmt(s.dur||0)+' · peur '+s.sud0+' → max '+s.max+' → fin '+s.end+' · prédiction '+s.conf+' %'+(s.learn?'<br>Appris : '+esc(s.learn):'')+
            ' <button type="button" class="xp-s" data-xp="sdel" data-id="'+esc(s.id)+'">Supprimer</button></div>';
        });
        D.filter(function(d){return d.h===x.id}).forEach(function(d){
          h+='<div class="xp-row"><label style="margin:0;display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" data-xp-chk="'+esc(d.id)+'"'+(d.done?' checked':'')+'> '+esc(d.txt)+'</label><button type="button" class="xp-s" data-xp="ddel" data-id="'+esc(d.id)+'">Supprimer</button></div>';
        });
        h+='<div class="xp-row" style="margin-top:6px"><input type="text" class="xp-grow" id="xp-d-'+esc(x.id)+'" maxlength="200" placeholder="Exercice à la maison (ex. 3 fois cette semaine, 10 minutes)" aria-label="Exercice à la maison"><button type="button" class="xp-s" data-xp="dadd" data-id="'+esc(x.id)+'">Ajouter</button></div></div>';
      });
      h+='<button type="button" data-xp="copy">Copier un résumé</button>';
      return h;
    }
    function summary(){
      var L=['Exposition · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')];
      act('h').sort(function(a,b){return (a.sud||0)-(b.sud||0)}).forEach(function(x){
        L.push('- '+x.txt+' (attendu '+x.sud+')');
        act('s').filter(function(s){return s.h===x.id}).sort(function(a,b){return a.at<b.at?-1:1}).forEach(function(s){L.push('  · '+dstr(s.at)+' : '+s.sud0+' → max '+s.max+' → fin '+s.end+(s.learn?' ; appris : '+s.learn:''))});
        act('d').filter(function(d){return d.h===x.id}).forEach(function(d){L.push('  · maison : '+d.txt+(d.done?' (fait)':''))});
      });
      return L.join('\n');
    }
    /* ---------- Rendu ---------- */
    function render(){
      var b=$x('xp-body');if(!b)return;
      var tabs=[['h','Hiérarchie'],['s','Séance'],['d','Suivi']];
      $x('xp-tabs').innerHTML=tabs.map(function(t){return '<button type="button" data-xp-tab="'+t[0]+'" aria-pressed="'+(tab===t[0])+'">'+t[1]+'</button>'}).join('');
      b.innerHTML=head()+(tab==='h'?viewH():tab==='s'?viewS():viewD())+'<p class="xp-note">Pour la phobie du sang, des piqûres ou des blessures, une baisse brutale de tension est possible : la tension appliquée (script dans Imagerie) est prévue pour cela. Outil de travail du praticien, il ne remplace ni un avis médical ni un diagnostic. Données gardées dans le dossier, jamais envoyées à l’IA.</p>';
      msg='';
    }
    function val(id){var e=$x(id);return e?e.value:''}
    function num(id,d){var n=parseInt(val(id),10);return isNaN(n)?d:Math.max(0,Math.min(100,n))}
    function needDossier(){if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant d’enregistrer.';render();return true}return false}
    function stopTick(){if(tick){clearInterval(tick);tick=null}}
    function onClick(e){
      var t=e.target.closest&&e.target.closest('button,[data-xp-chk]');if(!t||!ov||!ov.contains(t))return;
      if(t.dataset.xpClose){stopTick();if(cur&&cur.phase==='run'&&!confirm('Une exposition est en cours. Fermer quand même ?'))return;close();return}
      if(t.dataset.xpTab){tab=t.dataset.xpTab;render();return}
      if(t.dataset.xpChk){var d=byId(t.dataset.xpChk);if(d){d.done=!!t.checked;put(d)}return}
      var a=t.dataset.xp,id=t.dataset.id;if(!a)return;
      if(a==='hnew'){ed='new';render();return}
      if(a==='hcancel'){ed=null;render();return}
      if(a==='hed'){ed=id;render();return}
      if(a==='hdel'){if(!confirm('Supprimer cette situation ?'))return;del(id);render();return}
      if(a==='hsave'){var tx=val('xp-t').trim();if(!tx){msg='Décris la situation.';render();return}if(needDossier())return;
        var o=ed&&ed!=='new'?byId(ed):{id:nid(),k:'h'};o.txt=tx;o.sud=num('xp-sd',50);put(o);ed=null;render();return}
      if(a==='hgo'){selH=id;cur=null;tab='s';render();return}
      if(a==='start'){var hid=val('xp-h'),hx=byId(hid);if(!hx)return;selH=hid;
        cur={h:hid,htxt:hx.txt,pred:val('xp-pr').trim(),conf:num('xp-cf',70),sud0:num('xp-s0',40),pts:[],t0:Date.now(),phase:'run'};
        stopTick();tick=setInterval(function(){var c=$x('xp-ch');if(c&&cur)c.textContent=fmt((Date.now()-cur.t0)/1000)},1000);render();return}
      if(a==='pt'){if(!cur)return;cur.pts.push([(Date.now()-cur.t0)/1000,num('xp-pt',0)]);var p=$x('xp-pts');if(p)p.textContent=ptsTxt();return}
      if(a==='stop'){if(!cur)return;stopTick();var last=num('xp-pt',-1);if(last>=0&&(!cur.pts.length||cur.pts[cur.pts.length-1][1]!==last))cur.pts.push([(Date.now()-cur.t0)/1000,last]);cur.dur=(Date.now()-cur.t0)/1000;cur.phase='after';render();return}
      if(a==='sdrop'){if(!confirm('Abandonner cette séance sans l’enregistrer ?'))return;cur=null;render();return}
      if(a==='ssave'){if(!cur||needDossier())return;
        var mx=cur.pts.reduce(function(m,p){return Math.max(m,p[1])},cur.sud0);
        put({id:nid(),k:'s',h:cur.h,htxt:cur.htxt,pred:cur.pred,conf:cur.conf,sud0:cur.sud0,pts:cur.pts,max:mx,end:num('xp-sf',0),dur:Math.round(cur.dur),real:val('xp-re').trim(),learn:val('xp-le').trim(),note:val('xp-no').trim()});
        cur=null;tab='d';msg='Séance enregistrée.';render();return}
      if(a==='sdel'){if(!confirm('Supprimer cette séance ?'))return;del(id);render();return}
      if(a==='dadd'){var i=$x('xp-d-'+id),tx2=i?i.value.trim():'';if(!tx2||needDossier())return;put({id:nid(),k:'d',h:id,txt:tx2,done:false});render();return}
      if(a==='ddel'){if(!confirm('Supprimer cet exercice ?'))return;del(id);render();return}
      if(a==='copy'){var s=summary();try{navigator.clipboard.writeText(s).then(function(){msg='Résumé copié.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}return}
    }
    function onInput(e){var t=e.target;if(t.dataset&&t.dataset.xpRng){var o=$x(t.dataset.xpRng+'v');if(o)o.textContent=t.value}}
    function onKey(e){if(e.key==='Escape'&&!(cur&&cur.phase==='run')){close()}}
    function close(){stopTick();if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
    function open(){
      if(ov)return;css();tab='h';ed=null;cur=null;msg='';
      ov=document.createElement('div');ov.id='expo';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Exposition');
      ov.innerHTML='<div class="xp-top"><h2>Exposition'+(dossier()?' · '+esc(dossier()):'')+'</h2><button type="button" data-xp-close="1">Fermer</button></div><div class="xp-tabs" id="xp-tabs"></div><div class="xp-body" id="xp-body"></div>';
      document.body.appendChild(ov);document.addEventListener('keydown',onKey);
      ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);ov.addEventListener('change',function(e){if(e.target.dataset&&e.target.dataset.xpChk)onClick(e)});
      render();
    }
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-expo]');if(b){e.preventDefault();open()}});
    window.expoOpen=open;
  })();
