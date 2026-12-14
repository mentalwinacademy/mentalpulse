  /* ---------- Page des coachs accompagnés : éléments minimaux dont le moteur des tests a besoin ----------
     Le moteur (tests.js) et les tests sont ceux de l'appli ; ici, pas de dossier, pas d'IA, pas d'envoi par lien.
     Les passations restent dans localStorage `adnwin_sup_store` de l'appareil du coach accompagné, transmises seulement selon les règles de l’offre. */
  var ATH=false,SUP_STORE='adnwin_sup_store'+(window.__SUP&&window.__SUP.scope?':'+window.__SUP.scope:'');
  function athPatch(){}function athSend(){}
  function iaHas(){return false}function redacProvider(){return null}
  function pseudo(t){return String(t==null?'':t)}
  function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function v(id){var x=store[id];return x==null?'':String(x)}
  function real(id,val){store[id]=val;saveStore()}
  function saveStore(){try{localStorage.setItem(SUP_STORE,JSON.stringify(store))}catch(e){}}
  function loadStore(){try{var o=JSON.parse(localStorage.getItem(SUP_STORE)||'{}');store=(o&&typeof o==='object')?o:{}}catch(e){store={}}}
