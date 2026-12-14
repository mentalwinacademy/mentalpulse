/* Généré par src/build.py : cache du formulaire seul, jamais des réponses API. */
const CACHE='adn-recipient-5.12.215-668ffe2b21896114';
const ASSETS=['./','/assets/client-2173653b2ed18a5e.js'];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers})}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{for(const asset of ASSETS){const r=await clean(await fetch(asset,{cache:'reload'}));if(!r.ok)throw new Error('Formulaire indisponible');await c.put(asset,r)}await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('adn-recipient-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const page=u.pathname===new URL('./',self.registration.scope).pathname&&e.request.mode==='navigate',asset=ASSETS.includes(u.pathname);if(e.request.method!=='GET'||u.origin!==location.origin||(!page&&!asset))return;const key=page?'./':u.pathname;e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(key);if(hit)return hit;return clean(await fetch(e.request))}))});
