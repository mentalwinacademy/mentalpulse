/* ADN Win - service worker : l'appli fonctionne hors ligne.
   À chaque mise en ligne d'une nouvelle version, changer VERSION. */
const VERSION = '5.12.215';
const UI_REVISION = '2aaf4c17503dc0f3';
const CACHE = 'adnwin-' + VERSION + '-' + UI_REVISION;
const ASSETS = ["./", "./respi/", "./planning/", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./logo-mental-win.png", "./silhouettes.webp", "./assise.webp", "./superv/pdfjs/pdf.min.mjs", "./superv/pdfjs/pdf.worker.min.mjs", "./images/basket-team-mental-coaching.webp", "./images/business-talk.webp", "./images/combat-mental-coaching.webp", "./images/executive-coaching.webp", "./images/golf-mental-coaching-v2.webp", "./images/leadership-mental-coaching-v2.webp", "./images/sport-mental-coaching.webp", "./images/team-workshop.webp", "./images/tennis-mental-coaching.webp", "./assets/praticien-23587b6a5657fe82.js", "./assets/respiration-e4da8f3e0a345a06.js"];

// Une réponse issue d'une redirection (ex. /index.html -> / sur Cloudflare Pages)
// ne peut pas servir une page : on en garde une copie propre.
async function clean(res) {
  if (!res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', e => {
  // Une installation incomplète doit échouer : le worker et le cache précédents restent utilisables.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(async u => {
    const r = await clean(await fetch(u, { cache: 'reload' }));
    if (!r.ok) throw new Error('Fichier hors ligne indisponible : ' + u);
    await c.put(u, r);
  }))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('adnwin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.startsWith('/api/')) return; // boîte aux lettres : jamais en cache
  if (new URL(req.url).pathname.startsWith('/admin/')) return;
  if (/^\/assets\/(administration|coach|client)-/.test(new URL(req.url).pathname)) return;
  if (new URL(req.url).pathname.startsWith('/repondre/')) return; // formulaire destinataire : son propre cache, aucun écran praticien
  if (new URL(req.url).pathname.startsWith('/superv/pdfjs/')) { e.respondWith(caches.match(req).then(r => r || fetch(req))); return; } // lecteur PDF : copie hors ligne
  if (new URL(req.url).pathname.startsWith('/superv/')) return; // page des supervisés : jamais en cache, l'accès est contrôlé à chaque ouverture
  if (req.mode === 'navigate' && new URL(req.url).pathname !== new URL('./', self.registration.scope).pathname) {
    // Autre page que l'appli (ex. /respi/, guide de respiration autonome) : copie propre sous sa propre adresse, jamais sous './'.
    const key = new URL(req.url).origin + new URL(req.url).pathname;
    e.respondWith(fetch(req).then(async res => {
      const r = await clean(res);
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(key, cp)); }
      return r;
    }).catch(() => caches.match(key).then(r => r || new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))));
    return;
  }
  if (req.mode === 'navigate') {
    // La page et ses fichiers compilés basculent ensemble, après installation complète.
    e.respondWith(caches.open(CACHE).then(async c => {
      const cached = await c.match('./');
      if (cached) return cached;
      try { return await clean(await fetch(req)); }
      catch (_) { return new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
    }));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(async res => {
    const c2 = await clean(res);
    if (c2.ok) { const cp = c2.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return c2;
  })));
});
