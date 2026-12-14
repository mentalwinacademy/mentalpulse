/* Boîte aux lettres chiffrée d'ADN Win.
   Le serveur ne stocke que du texte chiffré dans l'appareil de l'athlète (AES-GCM) : la clé reste dans le lien
   (après le #, jamais envoyée au serveur) et chez le praticien. Aucun nom, aucune donnée lisible ici.
   POST  /api/box/<id>  {h}      : le praticien crée la boîte (h = empreinte SHA-256 de son jeton de lecture)
   POST  /api/box/<id>  {h,n}    : boîte d'équipe : jusqu'à n dépôts (2 à 60), un par athlète
   PUT   /api/box/<id>  {iv,ct}  : l'athlète dépose ses réponses chiffrées (une seule fois)
   PUT   /api/box/<id>?x=<dépôt> : boîte d'équipe, un dépôt par identifiant aléatoire x (déposé une seule fois)
   GET   /api/box/<id>  X-Read   : le praticien relève (jeton de lecture requis) ; équipe : {team:1,items:[{x,iv,ct}]}
   DELETE /api/box/<id> X-Read   : le praticien efface (équipe : tout) ; avec ?x=<dépôt> : efface ce dépôt seul
   PUT   /api/box/<id>?lic=1 {iv,ct} X-Read : le praticien dépose les énoncés d'un test sous licence, chiffrés avec la clé du lien (4.100)
   GET   /api/box/<id>?lic=1     : le répondant les récupère (texte chiffré seulement) ; effacés avec la boîte
   POST  /api/box/<id>  {h,pl:1}  : boîte de planning (5.12.73) : un seul contenu chiffré, remplaçable par le praticien, valable 365 jours après la dernière publication
   PUT   /api/box/<id>?plan=1 {iv,ct} X-Read : le praticien publie ou remplace le planning (chiffré avec la clé du lien, jamais lue ici)
   GET   /api/box/<id>?plan=1    : l'athlète lit le planning (texte chiffré seulement) ; DELETE X-Read : le praticien arrête le partage
   Tout expire seul après 30 jours (365 jours pour un planning).
   Protection contre les abus (sans écriture KV en plus) : POST / PUT / DELETE exigent l'en-tête Origin de l'appli elle-même
   (un navigateur l'envoie toujours ; refuse les envois depuis un autre site et les scripts naïfs), et un plafond de requêtes
   par adresse IP, gardé en mémoire de l'instance (par centre de données, approximatif mais gratuit) : au-delà, 429.
   Une règle de limitation de débit Cloudflare sur /api/box/* reste plus solide (réglage du compte). */
const ID = /^[A-Za-z0-9_-]{22,64}$/;
const DEP = /^[A-Za-z0-9_-]{16,32}$/;
const TTL = 60 * 60 * 24 * 30;
const MAX = 200000;
const PLTTL = 60 * 60 * 24 * 365;
/* 5.12.155 : point du jour par lien (pj) : boîte durable, 60 jours après la dernière relève du coach (sa lecture renouvelle la boîte), 120 dépôts en attente au plus */
const PJTTL = 60 * 60 * 24 * 60;
const life = (meta) => (meta && meta.pj ? PJTTL : TTL);
const B64 = /^[A-Za-z0-9+/_=-]+$/;
const jsonType = (rq) => /^application\/json/i.test(rq.headers.get('Content-Type') || '');
const expAt = (meta) => Math.max(Math.floor((meta.c + life(meta) * 1000) / 1000), Math.floor(Date.now() / 1000) + 61);
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
/* Plafonds par IP et par méthode : [nombre, fenêtre en secondes]. Une équipe de 60 athlètes sur le même wifi doit passer. */
const LIM = { POST: [40, 600], PUT: [90, 600], DELETE: [150, 600], GET: [180, 60] };
const HITS = new Map();
function limited(ip, m) {
  const l = LIM[m]; if (!l) return false;
  const k = m + '|' + ip, now = Date.now(), win = l[1] * 1000;
  const a = (HITS.get(k) || []).filter(t => now - t < win);
  if (a.length >= l[0]) { HITS.set(k, a); return true; }
  a.push(now); HITS.set(k, a);
  if (HITS.size > 5000) for (const [kk, v] of HITS) if (!v.length || now - v[v.length - 1] > 600000) HITS.delete(kk);
  return false;
}
async function sha(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function deposits(env, id) {
  const out = []; let cursor;
  do {
    const r = await env.BOX.list({ prefix: 'e:' + id + ':', cursor });
    r.keys.forEach(k => out.push(k.name)); cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  return out;
}
export async function onRequest({ request, env, params }) {
  const id = params.id, m = request.method, x = new URL(request.url).searchParams.get('x');
  if (!env.BOX) return J({ e: 'config' }, 503);
  if (m !== 'GET' && request.headers.get('Origin') !== new URL(request.url).origin) return J({ e: 'origine' }, 403);
  if (limited(request.headers.get('CF-Connecting-IP') || '?', m)) return new Response(JSON.stringify({ e: 'trop' }), { status: 429, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Retry-After': '120' } });
  if (!ID.test(id || '')) return J({ e: 'id' }, 400);
  if (x !== null && !DEP.test(x)) return J({ e: 'x' }, 400);
  const meta = await env.BOX.get('m:' + id, 'json');
  if (m === 'POST') {
    if (meta) return J({ e: 'existe' }, 409);
    if (!jsonType(request)) return J({ e: 'type' }, 415);
    if (Number(request.headers.get('Content-Length') || 0) > 2000) return J({ e: 'taille' }, 413);
    const b = await request.json().catch(() => null);
    if (!b || !/^[a-f0-9]{64}$/.test(b.h || '')) return J({ e: 'h' }, 400);
    const o = { h: b.h, c: Date.now() };
    if (b.pl === 1) {
      o.pl = 1;
      await env.BOX.put('m:' + id, JSON.stringify(o), { expirationTtl: PLTTL });
      return J({ ok: 1 }, 201);
    }
    if (b.pj === 1) {
      o.pj = 1; o.n = 120;
      await env.BOX.put('m:' + id, JSON.stringify(o), { expirationTtl: PJTTL });
      return J({ ok: 1 }, 201);
    }
    if (b.n !== undefined) {
      if (!Number.isInteger(b.n) || b.n < 2 || b.n > 60) return J({ e: 'n' }, 400);
      o.n = b.n;
    }
    await env.BOX.put('m:' + id, JSON.stringify(o), { expirationTtl: TTL });
    return J({ ok: 1 }, 201);
  }
  if (!meta) return J({ e: 'absent' }, 404);
  if (meta.pl) {
    const plan = new URL(request.url).searchParams.get('plan') === '1';
    if (!plan && m !== 'DELETE') return J({ e: 'type' }, 400);
    if (Date.now() >= meta.c + PLTTL * 1000) return J({ e: 'expire' }, 410);
    if (m === 'GET') {
      const l = await env.BOX.get('p:' + id);
      return l ? new Response(l, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : J({ e: 'absent' }, 404);
    }
    if ((await sha(request.headers.get('X-Read') || '')) !== meta.h) return J({ e: 'refus' }, 403);
    if (m === 'DELETE') { await env.BOX.delete('p:' + id); await env.BOX.delete('m:' + id); return J({ ok: 1 }); }
    if (m !== 'PUT') return J({ e: 'methode' }, 405);
    if (!jsonType(request)) return J({ e: 'type' }, 415);
    const t = await request.text();
    if (t.length > MAX) return J({ e: 'taille' }, 413);
    let o; try { o = JSON.parse(t); } catch (e) { return J({ e: 'json' }, 400); }
    if (!o || typeof o.iv !== 'string' || typeof o.ct !== 'string' || o.iv.length > 64 || !B64.test(o.iv) || !o.ct.length || !B64.test(o.ct)) return J({ e: 'format' }, 400);
    const now = Date.now();
    await env.BOX.put('p:' + id, JSON.stringify({ iv: o.iv, ct: o.ct }), { expirationTtl: PLTTL });
    await env.BOX.put('m:' + id, JSON.stringify({ h: meta.h, c: now, pl: 1 }), { expirationTtl: PLTTL });
    return J({ ok: 1 });
  }
  // Disponibilité seule : aucun contenu, nom, jeton de lecture ni clé de chiffrement.
  if (m === 'GET' && new URL(request.url).searchParams.get('status') === '1') {
    if (Date.now() >= meta.c + life(meta) * 1000) return J({ e: 'expire' }, 410);
    if (meta.pj) return J({ state: 'open', exp: meta.c + PJTTL * 1000 });
    const sent = await env.BOX.get(meta.n ? 'e:' + id + ':' + (x || '') : 'd:' + id);
    const full = meta.n && !sent && (await deposits(env, id)).length >= meta.n;
    return J({ state: sent ? 'submitted' : full ? 'full' : 'open', exp: meta.c + TTL * 1000 });
  }
  const lic = new URL(request.url).searchParams.get('lic') === '1';
  if (lic && m === 'GET') {
    if (Date.now() >= meta.c + TTL * 1000) return J({ e: 'expire' }, 410);
    const l = await env.BOX.get('l:' + id);
    return l ? new Response(l, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : J({ e: 'absent' }, 404);
  }
  if (lic && m === 'PUT') {
    if ((await sha(request.headers.get('X-Read') || '')) !== meta.h) return J({ e: 'refus' }, 403);
    if (!jsonType(request)) return J({ e: 'type' }, 415);
    const t = await request.text();
    if (t.length > MAX) return J({ e: 'taille' }, 413);
    let o; try { o = JSON.parse(t); } catch (e) { return J({ e: 'json' }, 400); }
    if (!o || typeof o.iv !== 'string' || typeof o.ct !== 'string' || o.iv.length > 64 || !B64.test(o.iv) || !o.ct.length || !B64.test(o.ct)) return J({ e: 'format' }, 400);
    await env.BOX.put('l:' + id, JSON.stringify({ iv: o.iv, ct: o.ct }), { expiration: expAt(meta) });
    return J({ ok: 1 });
  }
  if (m === 'PUT') {
    if (meta.pj && Date.now() >= meta.c + PJTTL * 1000) return J({ e: 'expire' }, 410);
    if (!jsonType(request)) return J({ e: 'type' }, 415);
    if (Number(request.headers.get('Content-Length') || 0) > MAX) return J({ e: 'taille' }, 413);
    const t = await request.text();
    if (t.length > MAX) return J({ e: 'taille' }, 413);
    let o; try { o = JSON.parse(t); } catch (e) { return J({ e: 'json' }, 400); }
    if (!o || typeof o.iv !== 'string' || typeof o.ct !== 'string' || o.iv.length > 64 || !B64.test(o.iv) || !o.ct.length || !B64.test(o.ct)) return J({ e: 'format' }, 400);
    if (meta.n) {
      if (!x) return J({ e: 'x' }, 400);
      if (await env.BOX.get('e:' + id + ':' + x)) return J({ e: 'deja' }, 409);
      if ((await deposits(env, id)).length >= meta.n) return J({ e: 'plein' }, 409);
      await env.BOX.put('e:' + id + ':' + x, JSON.stringify({ iv: o.iv, ct: o.ct }), { expiration: expAt(meta) });
      return J({ ok: 1 });
    }
    if (await env.BOX.get('d:' + id)) return J({ e: 'deja' }, 409);
    await env.BOX.put('d:' + id, JSON.stringify({ iv: o.iv, ct: o.ct }), { expiration: expAt(meta) });
    return J({ ok: 1 });
  }
  if (m === 'GET' || m === 'DELETE') {
    if ((await sha(request.headers.get('X-Read') || '')) !== meta.h) return J({ e: 'refus' }, 403);
    if (meta.n) {
      if (m === 'DELETE') {
        if (x) { await env.BOX.delete('e:' + id + ':' + x); return J({ ok: 1 }); }
        for (const k of await deposits(env, id)) await env.BOX.delete(k);
        await env.BOX.delete('l:' + id); await env.BOX.delete('m:' + id); return J({ ok: 1 });
      }
      if (meta.pj) { meta.c = Date.now(); await env.BOX.put('m:' + id, JSON.stringify(meta), { expirationTtl: PJTTL }); }
      const items = [];
      for (const k of await deposits(env, id)) {
        const d = await env.BOX.get(k, 'json');
        if (d) items.push({ x: k.slice(('e:' + id + ':').length), iv: d.iv, ct: d.ct });
      }
      return J({ team: 1, n: meta.n, items });
    }
    if (m === 'DELETE') { await env.BOX.delete('d:' + id); await env.BOX.delete('l:' + id); await env.BOX.delete('m:' + id); return J({ ok: 1 }); }
    const d = await env.BOX.get('d:' + id);
    return d ? new Response(d, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : J({ s: 'attente' });
  }
  return J({ e: 'methode' }, 405);
}
