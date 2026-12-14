/* Contrat de disponibilité et de dépôt : vrai handler Cloudflare, KV en mémoire. */
const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const code=fs.readFileSync('functions/api/box/[id].js','utf8');const {onRequest}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
 const values=new Map(),BOX={get:async(k,type)=>{let x=values.get(k);return x==null?null:type==='json'?JSON.parse(x):x},put:async(k,v)=>values.set(k,v),delete:async k=>values.delete(k),list:async({prefix})=>({keys:[...values.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name})),list_complete:true})};
 let checks=0;const id='a'.repeat(24),x='b'.repeat(22),rt='read-test',h=require('node:crypto').createHash('sha256').update(rt).digest('hex');
 async function call(method,q='',body,headers={}){return onRequest({request:new Request('https://test.local/api/box/'+id+q,{method,headers:{Origin:'https://test.local','Content-Type':'application/json',...headers},body:body?JSON.stringify(body):undefined}),params:{id},env:{BOX}})}
 function check(ok,label){assert.ok(ok,label);checks++}
 check((await call('GET','?status=1')).status===404,'lien absent avant saisie');
 check((await call('POST','',{h})).status===201,'création');
 let r=await call('GET','?status=1'),s=await r.json();check(s.state==='open'&&s.exp>Date.now(),'lien ouvert et échéance');check(r.headers.get('Cache-Control')==='no-store','statut jamais caché');check(Object.keys(s).length===2,'aucune donnée ni empreinte dans le statut');
 check((await call('GET')).status===403,'lecture sans jeton toujours refusée');check((await call('GET','?status=1',null,{'X-Read':'bad'})).status===200,'statut indépendant de la lecture');
 check((await call('PUT','',{iv:'a'.repeat(16),ct:'encrypted'})).status===200,'dépôt');check((await (await call('GET','?status=1')).json()).state==='submitted','déjà déposé sans révéler le contenu');
 check((await call('PUT','',{iv:'a'.repeat(16),ct:'encrypted'})).status===409,'doublon refusé');check((await call('GET','',null,{'X-Read':rt})).status===200,'relève autorisée');check((await call('DELETE','',null,{'X-Read':rt})).status===200,'effacement');check((await call('GET','?status=1')).status===404,'lien fermé');
 await call('POST','',{h,n:2});check((await (await call('GET','?status=1&x='+x)).json()).state==='open','équipe ouverte');await call('PUT','?x='+x,{iv:'a'.repeat(16),ct:'encrypted'});check((await (await call('GET','?status=1&x='+x)).json()).state==='submitted','équipe : accusé du dépôt individuel');check((await (await call('GET','?status=1&x='+'c'.repeat(22))).json()).state==='open','équipe : autre athlète encore possible');await call('PUT','?x='+'c'.repeat(22),{iv:'a'.repeat(16),ct:'encrypted'});check((await (await call('GET','?status=1&x='+'d'.repeat(22))).json()).state==='full','équipe complète');check((await (await call('GET','?status=1&x='+x)).json()).state==='submitted','reprise après équipe complète : dépôt reconnu');
 check((await call('GET','?status=1&x=bad')).status===400,'identifiant de dépôt invalide refusé');values.set('m:'+id,JSON.stringify({h,c:Date.now()-31*864e5}));check((await call('GET','?status=1')).status===410,'expiration explicite');
 {const pid='p'.repeat(24),pr=(m,q='',b,hd={})=>onRequest({request:new Request('https://test.local/api/box/'+pid+q,{method:m,headers:{Origin:'https://test.local','Content-Type':'application/json',...hd},body:b?JSON.stringify(b):undefined}),env:{BOX},params:{id:pid}});
 check((await pr('POST','',{h,pl:1})).status===201,'boîte de planning créée');check((await pr('GET','?plan=1')).status===404,'planning absent avant publication');
 check((await pr('PUT','?plan=1',{iv:'a'.repeat(16),ct:'v1'},{'X-Read':'bad'})).status===403,'publication sans jeton refusée');
 check((await pr('PUT','?plan=1',{iv:'a'.repeat(16),ct:'v1'},{'X-Read':rt})).status===200,'publication');check((await (await pr('GET','?plan=1')).json()).ct==='v1','lecture par l\'athlète');
 check((await pr('PUT','?plan=1',{iv:'a'.repeat(16),ct:'v2'},{'X-Read':rt})).status===200,'remplacement');check((await (await pr('GET','?plan=1')).json()).ct==='v2','même lien, nouveau contenu');
 check((await pr('DELETE','',null,{'X-Read':rt})).status===200&&(await pr('GET','?plan=1')).status===404,'arrêt du partage');}
 {const jid='j'.repeat(24),jr=(m,q='',b,hd={})=>onRequest({request:new Request('https://test.local/api/box/'+jid+q,{method:m,headers:{Origin:'https://test.local','Content-Type':'application/json',...hd},...(b?{body:JSON.stringify(b)}:{})}),env:{BOX},params:{id:jid}});
  check((await jr('POST','',{h,pj:1})).status===201,'point du jour : boîte durable créée');check((await (await jr('GET','?status=1')).json()).state==='open','point du jour : ouvert');
  for(const k of ['c'.repeat(22),'d'.repeat(22)])check((await jr('PUT','?x='+k,{iv:'a'.repeat(16),ct:'p'+k})).status===200,'point du jour : dépôt');
  check((await jr('GET')).status===403,'point du jour : lecture sans jeton refusée');
  const old=JSON.parse(values.get('m:'+jid));old.c=Date.now()-45*864e5;values.set('m:'+jid,JSON.stringify(old));
  check((await jr('PUT','?x='+'e'.repeat(22),{iv:'a'.repeat(16),ct:'late'})).status===200,'point du jour : encore ouvert après 45 jours (au-delà des 30 jours des autres liens)');
  const g=await (await jr('GET','',null,{'X-Read':rt})).json();check(g.items.length===3,'point du jour : relève de tous les dépôts');
  check(JSON.parse(values.get('m:'+jid)).c>Date.now()-6e4,'point du jour : la relève renouvelle la boîte');
  check((await jr('DELETE','?x='+'c'.repeat(22),null,{'X-Read':rt})).status===200,'point du jour : dépôt effacé après relève');
  const o2=JSON.parse(values.get('m:'+jid));o2.c=Date.now()-61*864e5;values.set('m:'+jid,JSON.stringify(o2));check((await jr('PUT','?x='+'f'.repeat(22),{iv:'a'.repeat(16),ct:'x'})).status===410,'point du jour : fermé 60 jours sans relève');
  check((await jr('DELETE','',null,{'X-Read':rt})).status===200&&(await jr('GET','?status=1')).status===404,'point du jour : arrêt du lien');}
 check((await call('PUT','',{iv:'x',ct:'x'},{Origin:'https://elsewhere.local'})).status===403,'origine tierce refusée');console.log(checks+' contrôles boîte et disponibilité réussis.');
})().catch(e=>{console.error(e);process.exit(1)});
