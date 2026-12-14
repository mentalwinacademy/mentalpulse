  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* @storage */
  /* =====================================================================
     DONNÉES : SPORTS ET FAMILLES
     ===================================================================== */
  /* @sports */
  /* @assessment-data */
  /* =====================================================================
     CONSTRUCTION DES ÉLÉMENTS
     ===================================================================== */
  window.ADNReact.sportsOptions($('#f-sport'),{families:Object.keys(FAMILIES).map(function(id){return {id:id,label:FAMILIES[id].label}}),sports:Object.keys(SPORTS).map(function(id){return {id:id,label:SPORTS[id].label,fam:SPORTS[id].fam}})});

  var TESTS=[['dolman','1. Carte trouée'],['miles','2. Triangle des mains'],['pointage','3. Pointage, cache paume'],['longue','4. Longue-vue']];
  window.ADNReact.eyeTrials($('#eye-grid'),{tests:TESTS});
  var EHI=[['e1','Écrire'],['e2','Dessiner'],['e3','Lancer un objet'],['e4','Utiliser des ciseaux'],['e5','Se brosser les dents'],['e6','Tenir un couteau (sans la fourchette)'],['e7','Tenir une cuillère'],['e8','Tenir le balai (main du haut)'],['e9','Craquer une allumette'],['e10','Ouvrir une boîte (couvercle)']];
  window.ADNReact.handedness($('#ehi-grid'),{items:EHI});
  window.ADNReact.physicalScreen($('#screen-grid'),{items:SCREEN,prefix:'sc-'});
  window.ADNReact.physicalScreen($('#screen2-grid'),{items:SCREEN2,prefix:'sc2-'});
  function badgeData(markup){var match=String(markup||'').match(/^<span class="([^"]+)">([^<]+)<\/span>$/);return match?{className:match[1],label:match[2]}:undefined}
  window.ADNReact.physicalTests($('#t3-list'),{items:TESTS3.map(function(t){return Object.assign({},t,{badge:badgeData(t.lvl)})})});
  window.ADNReact.feelQuestions($('#feel-list'),{items:FEEL});
  window.ADNReact.enduranceBlocks($('#end-grid'));
  window.ADNReact.physicalExercises($('#exlist'),{items:EX.map(function(e){return Object.assign({},e,{badge:badgeData(e.ev)})})});
  var curCat='Tous';
  function renderFilters(){
    var s=sport(),cats=['Tous'];EX.forEach(function(e){if(forSport(e,s)&&cats.indexOf(e.cat)<0)cats.push(e.cat)});
    if(cats.indexOf(curCat)<0)curCat='Tous';
    window.ADNReact.filterButtons($('#filters'),{items:cats,active:curCat,onSelect:function(c){curCat=c;renderFilters();filterEx()}});
  }
  function filterEx(){var s=sport();$$('#exlist .ex').forEach(function(d){var e=exById[d.dataset.ex];d.hidden=!(forSport(e,s)&&(curCat==='Tous'||e.cat===curCat))})}

  window.ADNReact.weeklyTracking($('#track'));
  window.ADNReact.assessmentPlan($('#plan-grid'),{pages:PAGES.filter(function(p){return p.cat==='seance'})});

  /* =====================================================================
     VISIBILITÉ, SÉLECTION, JOUEURS
     ===================================================================== */
  function applyPreset(pr){
    var s=sport();
    PAGES.filter(function(p){return p.cat==='seance'&&forSport(p,s)}).forEach(function(p){var o=pr.pages==='*'?true:pr.pages.indexOf(p.id)>-1;store['sel-'+p.id]=o;$('#sel-'+p.id).checked=o});
    saveStore();refresh();
  }
  function renderPresets(){var presets=presetsFor(sport());window.ADNReact.filterButtons($('#presets'),{items:presets.map(function(pr){return pr.t}),active:'',onSelect:function(title){var selected=presets.filter(function(pr){return pr.t===title})[0];if(selected)applyPreset(selected)}})}
  function ensureSelection(){
    var any=PAGES.some(function(p){return p.cat==='seance'&&store['sel-'+p.id]!==undefined});
    if(!any){PAGES.forEach(function(p){if(p.cat==='seance'){store['sel-'+p.id]=true;$('#sel-'+p.id).checked=true}});saveStore()}
  }
  function tagFor(list){return 'Spécifique '+list.map(function(k){return SPORTS[k]?SPORTS[k].label:(FAMILIES[k]?FAMILIES[k].label.toLowerCase():k)}).join(', ')}
  /* @practitioner-modules */
  /* ---------- Sauvegarde des champs ---------- */
  function restore(){
    $$('[data-save]').forEach(function(el){
      var val=store[el.id];
      if(val===undefined){if(el.type==='checkbox')el.checked=false;else if(el.id!=='ch-plafond')el.value='';return}
      if(el.type==='checkbox')el.checked=!!val;else el.value=val;
    });
    if(store['ch-plafond']===undefined)$('#ch-plafond').value='90';
    syncSegs();
  }
  function bindSave(){
    $$('[data-save]').forEach(function(el){
      if(el._b)return;el._b=true;
      var h=function(){
        store[el.id]=(el.type==='checkbox')?el.checked:el.value;saveStore();
        if(el.id==='f-sport'||el.hasAttribute('data-sel'))refresh();else render();
        if(el.id==='f-nom'||el.id==='f-sport')renderPlayers();
      };
      el.addEventListener('input',h);el.addEventListener('change',h);
    });
  }

  /* ---------- Utilitaires ---------- */
  function v(id){var el=document.getElementById(id);return el?el.value:''}
  function on(id){var el=document.getElementById(id);return !!(el&&el.checked)}
  function num(id){var x=parseFloat(v(id));return isNaN(x)?null:x}
  function optText(id){var el=document.getElementById(id);return (el&&el.value)?el.options[el.selectedIndex].text:''}
  function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/\n/g,'<br>')}
  function lab(x){return x==='D'?'Droit':(x==='G'?'Gauche':(x==='Q'?'Non tranché':'-'))}
  function labF(x){return x==='D'?'Droite':(x==='G'?'Gauche':(x==='A'?'Ambidextre / mixte':'-'))}
  function fmt(d){return d?new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}):''}
  var RES={ok:'Réussi',fail:'Échec',douleur:'Douleur'};

  /* @assessment-calculations */
  /* @assessment-results */
  /* ---------- Historique ---------- */
  function renderHist(){window.ADNReact.sessionHistory($('#hist'),{items:store.__hist||[],onDelete:function(index){store.__hist.splice(index,1);saveStore();renderHist()}})}
  $('#bHist').onclick=function(){
    var s=sport(),done=[],min=0;
    PAGES.forEach(function(p){if(p.cat==='seance'&&forSport(p,s)&&on('cf-'+p.id)){done.push(p.t);var x=num('ct-'+p.id);if(x!==null)min+=x}});
    if(!done.length){$('#toolMsg').textContent='Coche « Fait » sur les pages réalisées avant d\'enregistrer.';return}
    store.__hist=store.__hist||[];store.__hist.push({date:new Date().toLocaleDateString('fr-FR'),pages:done,min:min});
    PAGES.forEach(function(p){if(p.cat==='seance'){delete store['cf-'+p.id];delete store['ct-'+p.id]}});
    saveStore();restore();render();$('#toolMsg').textContent='Séance enregistrée.';
  };

  /* @golf-radar */
  /* ---------- Gem (golf) ---------- */
  function copy(text,msg){
    var done=function(){$('#toolMsg').textContent=msg};
    var fb=function(){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){$('#toolMsg').textContent='Copie impossible : sélectionne le texte à la main.'}document.body.removeChild(ta)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,fb);else fb();
  }
  function gemData(){
    var a=eye(),h=ehi(),main=h.cat?(h.cat==='M'?'A':h.cat):v('lat-main');
    var L=['RÉSULTATS DU BILAN DE L\'ATHLÈTE (à mettre en face de la vidéo, sans interprétation)'];
    L.push('Niveau : '+(optText('f-niveau')||'non renseigné')+(v('f-index')?', index '+v('f-index'):''));
    L.push('Défaut de swing signalé par le prof : '+(v('acc-defaut')||'non renseigné'));
    var pains=$$('[data-pain]').filter(function(c){return c.checked}).map(function(c){return c.parentElement.textContent.trim()});
    if(pains.length)L.push('Douleurs signalées : '+pains.join(', '));
    L.push('Latéralité : œil directeur '+(a.ok&&a.side?lab(a.side).toLowerCase():'non déterminé')+', main '+labF(main).toLowerCase()+', pied de frappe '+lab(v('pf-frappe')).toLowerCase()+', pied d\'appui '+lab(v('pf-appui')).toLowerCase());
    L.push('Tendance posturale : '+(optText('tend-ae')||'non testée'));
    var scr=ALLSCREEN.filter(function(x){return v(x.key)}).map(function(x){return x.s.n+' : '+RES[v(x.key)]});
    L.push('Écran physique : '+(scr.length?scr.join(' ; '):'non réalisé'));
    if(v('tempo-res'))L.push('Tempo (comptage) : '+optText('tempo-res'));
    var r10t=r10Text();if(r10t)L.push(r10t);
    var fl=FEEL.filter(function(f){return forSport(f,'golf')&&v(f.id)});
    if(fl.length){L.push('Ressenti déclaré par l\'athlète :');fl.forEach(function(f){L.push('- '+f.q+' '+optText(f.id))})}
    return L.join('\n');
  }
  $('#bGemPrompt').onclick=function(){copy($('#gem-prompt').value,'Instructions du Gem copiées.')};
  $('#bGemData').onclick=function(){var t=gemData(),ta=$('#gem-data');ta.value=t;ta.hidden=false;copy(t,'Données du bilan copiées.')};

  /* ---------- Impression ---------- */
  $$('[data-print]').forEach(function(b){b.onclick=function(){
    var sec=document.getElementById(b.dataset.print);sec.classList.add('print-target');document.body.classList.add('printing');
    window.print();setTimeout(function(){document.body.classList.remove('printing');sec.classList.remove('print-target')},300);
  }});

  /* @backup */
  function refresh(){applyVisibility();renderPresets();renderFilters();filterEx();render();route(false)}

  DB.load();
  DB.migrateParents();
  store=DB.data();
  enhanceSegs();
  stackTables();
  restore();
  ensureSelection();
  bindSave();
  refresh();
  renderPlayers();
  storageInfo();
  try{if(!sessionStorage.getItem('adnHome')){sessionStorage.setItem('adnHome','1');var h0=location.hash;if(!h0||h0==='#/joueurs'||h0==='#/joueur')location.replace('#/accueil')}}catch(e){}
  route(true);
  /* 5.10 : ouverture de l'appli directement sur la fiche d'une personne : le protocole commencé est proposé (« Reprendre » / « Plus tard »), pas ouvert d'office. */
  setTimeout(function(){if(/^#\/(joueur|tests)$/.test(location.hash)&&window.protoPropose)window.protoPropose()},500);
