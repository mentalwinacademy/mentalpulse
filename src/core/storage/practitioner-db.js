  /* =====================================================================
     STOCKAGE (seul endroit à remplacer pour une future appli)
     ===================================================================== */
  var DB=(function(){
    var KEY='adnwin_db_v2',OLD='adnwin_v1',db={cur:null,players:{},alias:{},meta:{}};
    function uid(){return 'j'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
    var idb=function(){return !!(window.ADNIDB&&ADNIDB.ok)},timer=null,chain=Promise.resolve(),dirty=false,inflight=0,lastErr=null,editing=false;
    function status(value){if(window.ADNReact&&window.ADNReact.storageState)window.ADNReact.storageState(value,function(){persist();flush()})}
    function alertBox(e){
      status('error');
      lastErr=e;var el=document.getElementById('storage-alert');if(!el)return;
      window.ADNReact.storageFailure(el);
      el.hidden=false;
    }
    function alertOff(){lastErr=null;var el=document.getElementById('storage-alert');if(el)el.hidden=true}
    /* Deux onglets ouverts : prévenir au lieu d'écraser silencieusement (le dernier écrivain gagne). */
    var TABID='tab'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),bc=null,bcSent=0,tabWarned=false;
    try{if(window.BroadcastChannel)bc=new BroadcastChannel('adnwin-db')}catch(e){}
    function tabWarn(){
      if(tabWarned||!document.body)return;tabWarned=true;
      var o=document.createElement('div');o.id='tab-warn';o.className='box warn';o.setAttribute('role','alert');
      o.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:9800;max-width:680px;margin:0 auto;box-shadow:0 6px 24px rgba(0,0,0,.25)';
      window.ADNReact.concurrentEdit(o);
      document.body.appendChild(o);
      var b=document.getElementById('tab-reload');if(b)b.onclick=function(){location.reload()};
    }
    function bcNotify(){if(!bc||Date.now()-bcSent<2500)return;bcSent=Date.now();try{bc.postMessage({tab:TABID})}catch(e){}}
    if(bc)bc.onmessage=function(e){if(e&&e.data&&e.data.tab&&e.data.tab!==TABID)tabWarn()};
    function flush(){
      if(!dirty)return chain;
      clearTimeout(timer);timer=null;dirty=false;
      var s;try{s=JSON.stringify(db)}catch(e){dirty=true;alertBox(e);return chain}
      inflight++;
      chain=chain.then(function(){return ADNIDB.put('db',s)}).then(function(){inflight--;alertOff();bcNotify();if(!dirty&&!inflight&&!editing){status('saved');try{localStorage.removeItem('adnwin_pending')}catch(e){}}}).catch(function(e){inflight--;dirty=true;alertBox(e)});
      return chain;
    }
    function lastResort(){
      if(!idb()||!(dirty||inflight))return;
      try{localStorage.setItem('adnwin_pending',JSON.stringify(db))}catch(e){}
    }
    function persist(){
      status('saving');
      if(idb()){dirty=true;if(!timer)timer=setTimeout(flush,150);return}
      try{localStorage.setItem(KEY,JSON.stringify(db));alertOff();bcNotify();status('saved')}catch(e){alertBox(e)}
    }
    if(typeof document!=='undefined'){
      document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){lastResort();flush()}});
      window.addEventListener('pagehide',function(){lastResort();flush()});
    }
    /* Un athlete supprime laisse une « pierre tombale » {deleted,updated} : la suppression se propage a la fusion. */
    function live(id){var p=db.players[id];return !!(p&&!p.deleted)}
    function liveIds(){return Object.keys(db.players).filter(live)}
    function blank(){var id=uid();db.players[id]={data:{},updated:Date.now()};return id}
    function load(){
      try{var raw=idb()?ADNIDB.raw:localStorage.getItem(KEY);if(raw)db=JSON.parse(raw)||db}catch(e){}
      if(!db.players)db.players={};if(!db.alias)db.alias={};if(!db.meta)db.meta={};
      if(db.meta.deletedUndo&&Date.now()-db.meta.deletedUndo.at>7*864e5){delete db.meta.deletedUndo;persist()}
      if(db.meta.lastTestDelete&&Date.now()-db.meta.lastTestDelete.deletedAt>7*864e5){delete db.meta.lastTestDelete;persist()}
      if(!Object.keys(db.players).length){
        var old=null;try{old=JSON.parse(localStorage.getItem(OLD)||'null')}catch(e){}
        var id=uid();db.players[id]={data:old||{},updated:Date.now()};db.cur=id;persist();
      }else if(!liveIds().length){db.cur=blank();persist()}
      if(!live(db.cur))db.cur=liveIds()[0];
    }
    /* Fusion : meme identifiant = le plus recent l'emporte ; meme nom (et meme sport s'il est connu) sous un autre
       identifiant = regroupement, on garde le dossier local ; les passations de tests (__tests) sont toujours reunies. */
    function plain(t){return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
    function sameAth(a,b){if((a.__role||'')!==(b.__role||'')||(a['f-sport']==='coach')!==(b['f-sport']==='coach')||(a['f-sport']==='cabinet')!==(b['f-sport']==='cabinet'))return false;var na=plain(a['f-nom']);if(!na||na!==plain(b['f-nom']))return false;var sa=a['f-sport'],sb=b['f-sport'];return !(sa&&sb&&sa!==sb)}
    /* 5.12.101 : un dossier est athlète, parent, coach ou client du cabinet ; on ne fusionne jamais deux types différents. */
    function kindOf(d){return d['f-sport']==='coach'?'coach':(d['f-sport']==='cabinet'?'cab':(d.__role==='parent'?'parent':'ath'))}
    function sameKind(a,b){return kindOf(a)===kindOf(b)}
    function mergeTests(a,b){
      var A=(a&&a.__tests)||{},B=(b&&b.__tests)||{},out={};
      Object.keys(A).concat(Object.keys(B)).forEach(function(tid){
        if(out[tid])return;var m={};
        (A[tid]||[]).concat(B[tid]||[]).forEach(function(x){var c=m[x.id];if(!c||(x.updatedAt||'')>(c.updatedAt||''))m[x.id]=x});
        out[tid]=Object.keys(m).map(function(k){return m[k]}).sort(function(x,y){return (x.createdAt||'')<(y.createdAt||'')?-1:1});
      });
      return out;
    }
    /* 5.12.71 : fusion de deux copies d'un même envoi. L'état le plus avancé gagne (puis le plus de dépôts), et « lu » n'est plus perdu : il reste vrai si l'une des copies l'avait lu avec au moins autant de dépôts (avant : une lecture faite sur un autre appareil ou dans une sauvegarde repassait « à lire »). */
    function mergeEnvoi(a,b,R){
      var ra=R[a.st]||0,rb=R[b.st]||0,base=(rb>ra||(rb===ra&&(b.cnt||0)>(a.cnt||0)))?b:a,other=base===a?b:a,out=JSON.parse(JSON.stringify(base));
      if(base.vu||(other.vu&&(other.cnt||0)>=(base.cnt||0)))out.vu=true;
      if(base.got||other.got){var g={};(base.got||[]).concat(other.got||[]).forEach(function(x){g[x]=1});out.got=Object.keys(g)}
      return out;
    }
    function fuse(loc,inc,keepLocal){
      var newer=(!keepLocal&&(inc.updated||0)>(loc.updated||0))?inc:loc;
      var data=JSON.parse(JSON.stringify(newer.data||{})),t=mergeTests(loc.data,inc.data);
      if(Object.keys(t).length)data.__tests=t;else delete data.__tests;
      var EV={},R={'reçu':3,'attente':2,'expiré':1};
      ((loc.data&&loc.data.__envois)||[]).concat((inc.data&&inc.data.__envois)||[]).forEach(function(e){var c=EV[e.id];EV[e.id]=c?mergeEnvoi(c,e,R):e});
      if(Object.keys(EV).length)data.__envois=Object.keys(EV).map(function(k){return EV[k]});else delete data.__envois;
      var SX={};((loc.data&&loc.data.__seances)||[]).concat((inc.data&&inc.data.__seances)||[]).forEach(function(b){var c=SX[b.id];if(!c||b.deleted||(!c.deleted&&(b.upd||b.at||'')>(c.upd||c.at||'')))SX[b.id]=b});
      if(Object.keys(SX).length)data.__seances=Object.keys(SX).map(function(k){return SX[k]}).sort(function(x,y){return (x.at||'')<(y.at||'')?-1:1});else delete data.__seances;
      ['__terrain','__bilans','__emdr','__expo','__arret','__carnets','__planning','__proto','__imagerie','__rdv','__accomp','__supp','__recus','__analyses','__conseil','__reg'].forEach(function(key){
        var M={};((loc.data&&loc.data[key])||[]).concat((inc.data&&inc.data[key])||[]).forEach(function(b){var c=M[b.id];if(!c||b.deleted||(!c.deleted&&(b.upd||'')>(c.upd||'')))M[b.id]=b});
        if(Object.keys(M).length)data[key]=Object.keys(M).map(function(k){return M[k]}).sort(function(x,y){return (x.at||'')<(y.at||'')?-1:1});else delete data[key];
      });
      /* 5.12.101 : clés qui suivaient jusque-là la copie la plus récente du dossier entier. Objets datés (`upd`) : la plus récente des deux versions gagne, quelle que soit la copie ;
         historique de séances `__hist` (sans identifiant) : réunion sans doublon ; `__mois` (dates par clé) : la plus récente par clé. */
      ['__prepa','__planprog','__compet'].forEach(function(key){
        var a=loc.data&&loc.data[key],b=inc.data&&inc.data[key];
        if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)&&a.upd&&b.upd){
          data[key]=JSON.parse(JSON.stringify((keepLocal||a.upd>=b.upd)?a:b));
        }
      });
      var HA=(loc.data&&loc.data.__hist)||[],HB=(inc.data&&inc.data.__hist)||[];
      if(Array.isArray(HA)&&Array.isArray(HB)&&(HA.length||HB.length)){
        var HS={},HO=[];HA.concat(HB).forEach(function(h){var k=JSON.stringify(h);if(!HS[k]){HS[k]=1;HO.push(h)}});
        data.__hist=HO;
      }
      var MA=loc.data&&loc.data.__mois,MB=inc.data&&inc.data.__mois;
      if(MA&&MB&&typeof MA==='object'&&typeof MB==='object'&&!Array.isArray(MA)&&!Array.isArray(MB)){
        var MM={};Object.keys(MA).concat(Object.keys(MB)).forEach(function(k){var x=MA[k],y=MB[k];MM[k]=(y===undefined||(x!==undefined&&x>=y))?x:y});
        data.__mois=MM;
      }
      return {data:data,updated:Math.max(loc.updated||0,inc.updated||0)};
    }
    return {
      load:load,
      flush:flush,
      pending:function(){editing=true;status('saving')},
      bytes:function(){try{return JSON.stringify(db).length}catch(e){return 0}},
      backend:function(){return idb()?'indexeddb':'localstorage'},
      failing:function(){return !!lastErr},
      current:function(){return db.cur},
      resolveId:function(id){var seen={};while(id&&!seen[id]){seen[id]=1;if(live(id))return id;id=db.alias[id]}return null},
      data:function(){return db.players[db.cur].data},
      save:function(data){editing=false;db.players[db.cur].data=data;db.players[db.cur].updated=Date.now();persist()},
      list:function(){return liveIds().map(function(id){var d=db.players[id].data||{};return {id:id,name:d['f-nom']||'Athlète sans nom',role:d.__role||'',enfant:d['f-enfant']||'',tel:d['f-tel']||'',photo:d['f-photo']||'',mail:d['f-mail']||'',sport:d['f-sport']||'',date:d['f-date']||'',seances:(d.__hist||[]).length,tests:Object.keys(d.__tests||{}).reduce(function(n,k){return n+((d.__tests[k]||[]).filter(function(x){return !x.deleted}).length)},0),empty:!Object.keys(d).some(function(k){return !/^(sel-|ch-|__step)/.test(k)&&d[k]!==''&&d[k]!==false&&d[k]!==null&&!(Array.isArray(d[k])&&!d[k].length)}),updated:db.players[id].updated}}).sort(function(a,b){return a.name.localeCompare(b.name,'fr')})},
      create:function(data){var id=uid();db.players[id]={data:data||{},updated:Date.now()};db.cur=id;persist();return id},
      select:function(id){if(live(id)){db.cur=id;persist()}},
      remove:function(id){
        if(!live(id))return false;
        var removedAt=Date.now();
        db.meta.deletedUndo={id:id,player:JSON.parse(JSON.stringify(db.players[id])),at:removedAt};
        db.players[id]={deleted:true,updated:removedAt};
        if(!liveIds().length)db.meta.deletedUndo.placeholder=blank();
        if(db.cur===id||!live(db.cur))db.cur=liveIds()[0];
        persist();return true;
      },
      undoInfo:function(){var item=db.meta.deletedUndo;if(!item)return null;var t=db.players[item.id];if(Date.now()-item.at>7*864e5||!t||!t.deleted||t.updated!==item.at||db.alias[item.id]){delete db.meta.deletedUndo;persist();return null}return {id:item.id,name:item.player.data['f-nom']||'Dossier'}},
      undoRemove:function(){
        var item=db.meta.deletedUndo;if(!item)return false;
        var valid=!!this.undoInfo();delete db.meta.deletedUndo;
        var tombstone=db.players[item.id];
        if(!valid||!tombstone){persist();return false}
        db.players[item.id]={data:item.player.data,updated:Math.max(Date.now(),item.at+1)};
        if(item.placeholder&&live(item.placeholder)&&this.list().some(function(p){return p.id===item.placeholder&&p.empty}))delete db.players[item.placeholder];
        db.cur=item.id;persist();return true;
      },
      /* 5.12.04 : fusion de deux dossiers (doublon) : `from` rejoint `to`. Passations, séances, envois, protocoles, carnets, etc. sont réunis par `fuse` (le dossier gardé l'emporte) ;
         les champs « f- » vides du dossier gardé sont complétés ; `from` devient une pierre tombale et `alias[from]=to` pour que les autres appareils suivent. Renvoie true si fait. */
      mergePlayers:function(from,to){
        var A=db.players[from],B=db.players[to];
        if(from===to||!A||!B||A.deleted||B.deleted)return false;
        if(!sameKind(A.data||{},B.data||{}))return false;
        var r=fuse(B,A,true),now=Date.now();
        Object.keys(A.data||{}).forEach(function(k){
          if(k.indexOf('__')===0)return;var v=r.data[k];
          if((v===undefined||v===null||v==='')&&A.data[k]!==undefined&&A.data[k]!=='')r.data[k]=A.data[k];
        });
        db.players[to]={data:r.data,updated:now};
        db.players[from]={deleted:true,updated:now};
        db.alias[from]=to;
        if(db.cur===from)db.cur=to;
        persist();return true;
      },
      meta:function(k,val){db.meta=db.meta||{};if(val!==undefined){db.meta[k]=val;persist()}return db.meta[k]},
      all:function(){return JSON.parse(JSON.stringify(db))},
      /* Lecture seule, sans copie (listes, agenda, recherche) : ne jamais modifier l'objet rendu, sauf à appeler touch() ensuite. */
      peek:function(){return db},
      touch:function(){persist()},
      /* Anciennes passations « Parent de sportif » rangées dans un dossier d'athlète : déplacées vers un dossier parent lié (même id de passation, l'original est marqué supprimé pour que la fusion ne le ressuscite pas). */
      migrateParents:function(){
        var moved=0,now=new Date().toISOString();
        liveIds().forEach(function(id){
          var d=db.players[id].data||{};
          if(d.__role==='parent'||d['f-sport']==='coach'||d['f-sport']==='cabinet'||!d.__tests||!Array.isArray(d.__tests.parent))return;
          var old=d.__tests.parent.filter(function(x){return x&&!x.deleted&&Object.keys(x.answers||{}).length});
          if(!old.length)return;
          var nm=d['f-nom']||'';
          var tgt=liveIds().filter(function(x){var q=db.players[x].data||{};return q.__role==='parent'&&plain(q['f-enfant'])===plain(nm)})[0];
          if(!tgt){tgt=uid();db.players[tgt]={data:{__role:'parent','f-nom':'Parent'+(nm?' de '+nm:''),'f-enfant':nm,'f-sport':d['f-sport']||''},updated:Date.now()}}
          var td=db.players[tgt].data;td.__tests=td.__tests||{};td.__tests.parent=td.__tests.parent||[];
          old.forEach(function(x){
            if(!td.__tests.parent.some(function(y){return y.id===x.id}))td.__tests.parent.push(JSON.parse(JSON.stringify(x)));
            x.deleted=true;x.updatedAt=now;moved++;
          });
          db.players[tgt].updated=Date.now();db.players[id].updated=Date.now();
        });
        if(moved)persist();
        return moved;
      },
      mergeTests:mergeTests,
      sameKind:sameKind,
      kindOf:kindOf,
      previewAll:function(o){
        var out=[],same=0,inc=o.players||{};
        Object.keys(inc).forEach(function(id){
          var ip=inc[id],tid=id,al=db.alias[tid]||(o.alias||{})[tid];
          if(!db.players[tid]&&al&&db.players[al])tid=al;
          var lp=db.players[tid],nm=((ip.data||{})['f-nom'])||(lp&&lp.data&&lp.data['f-nom'])||'Athlète sans nom';
          if(lp){
            if(ip.deleted||lp.deleted){
              if((ip.updated||0)>(lp.updated||0)){if(ip.deleted&&!lp.deleted)out.push([nm,'supprimé dans la sauvegarde (plus récent)']);else if(!ip.deleted&&lp.deleted)out.push([nm,'rétabli (plus récent dans la sauvegarde)']);else same++}else same++;
              return;
            }
            var f=fuse(lp,ip);
            if(JSON.stringify(f.data)===JSON.stringify(lp.data)){same++;return}
            out.push([nm,(ip.updated||0)>(lp.updated||0)?'plus récent dans la sauvegarde : mis à jour':'plus récent sur cet appareil : conservé, passations réunies']);
            return;
          }
          if(ip.deleted)return;
          var twin=liveIds().filter(function(x){return sameAth(db.players[x].data||{},ip.data||{})})[0];
          out.push([nm,twin?'déjà présent sous un autre identifiant : regroupé (le plus récent l\'emporte)':'nouveau sur cet appareil']);
        });
        return {changes:out,same:same};
      },
      mergeAll:function(o){
        var st={added:0,updated:0,regrouped:0,unchanged:0,deleted:0},inc=o.players||{};
        Object.keys(o.alias||{}).forEach(function(k){if(!db.alias[k])db.alias[k]=o.alias[k]});
        Object.keys(inc).forEach(function(id){
          var ip=inc[id],tid=id;
          if(!db.players[tid]&&db.alias[tid]&&db.players[db.alias[tid]])tid=db.alias[tid];
          var lp=db.players[tid];
          if(lp){
            if(ip.deleted||lp.deleted){
              if((ip.updated||0)>(lp.updated||0)){
                if(ip.deleted&&!lp.deleted)st.deleted++;
                if(!ip.deleted&&lp.deleted)st.added++;
                db.players[tid]=ip.deleted?{deleted:true,updated:ip.updated}:ip;
              }else st.unchanged++;
              return;
            }
            var f=fuse(lp,ip);
            if(JSON.stringify(f.data)!==JSON.stringify(lp.data)){db.players[tid]=f;st.updated++}else st.unchanged++;
            return;
          }
          if(ip.deleted){db.players[id]={deleted:true,updated:ip.updated||Date.now()};return}
          var twin=liveIds().filter(function(x){return sameAth(db.players[x].data||{},ip.data||{})})[0];
          if(twin){db.alias[id]=twin;db.players[twin]=fuse(db.players[twin],ip,false);st.regrouped++;return}
          db.players[id]=ip;st.added++;
        });
        if(!live(db.cur))db.cur=liveIds()[0]||blank();
        persist();return st;
      }
    };
  })();
  var store={};
  function saveStore(){DB.save(store)}
