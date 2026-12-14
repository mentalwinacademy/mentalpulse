/* Accès des coachs accompagnés (page /superv/, bloc 1 : comptes d'accès).
   Un coach accompagné reçoit un lien avec un code aléatoire (dans le « # », jamais dans l'adresse envoyée au serveur ailleurs que dans ce corps).
   Le serveur ne garde que l'empreinte SHA-256 du code (clé KV `sup:a:<empreinte>` dans le KV BOX, sans expiration) :
   nom, e-mail, niveau (fiche | complet), actif, expiration éventuelle, nombre d'ouvertures (au plus une par heure), dernière ouverture.
   POST /api/sup/open   {c}                       : contrôle seulement ; répond {ok,niveau,nom} ou 403 {e:'acces'|'suspendu'|'expire'}
   POST /api/sup/app    {c}                       : même contrôle, puis envoie le paquet des outils {ok,niveau,nom,exp,tests,css,js} : niveau « complet » = tests, guides, exercices ;
                                                    niveau « fiche » = tests seuls (sans guides ni exercices). Rien n'est servi sans accès actif.
   POST /api/sup/cgu    {c,v}                     : enregistre l'acceptation des conditions d'usage (version v, date du serveur) pour cet accès ; répond {ok,cgu}
   POST /api/sup/dep    {c,id,d}                  : dépôt chiffré d'un coach accompagné (trame, passation) : d = {iv,ct} chiffré dans son navigateur avec une clé que le serveur ne connaît pas
                                                    (elle est dans le lien après « ~ », jamais envoyée) ; gardé 60 jours sous `sup:r:<empreinte>:<id>` (un même id remplace le précédent, 60 dépôts au plus par accès)
   POST /api/sup/docs   {c}                       : liste les documents déposés pour ce coach accompagné (trame d'accompagnement + 20 emplacements de retours de problématique) : {ok,items:[{s,at,m}]}, m = titre chiffré
   POST /api/sup/doc    {c,s}                     : un document {ok,s,at,d} (d = {iv,ct}) ; chiffré dans le navigateur de Darius avec la clé du lien (après « ~ »), le serveur ne lit jamais le contenu ; gardé jusqu'à suppression
   POST /api/sup/admin  X-Admin: <secret>  {act}  : Darius gère les accès (secret = variable SUP_ADMIN du projet Cloudflare Pages)
     act = dlist {k} | dput {k,s,m,d} | dmeta {k,s,m} | ddel {k,s} | list | inbox | rdel {h,id} | create {nom,mail,niveau,offre?,jours?,essaiJours?,hors?} | set {k,actif?,parc?('ancien'|'nouveau'),niveau?,offre?,nom?,mail?,jours?|exp?,essaiJours?|null} | renew {k} | del {k} | pay {k} (lien de paiement Stripe, voir functions/api/stripe.js)
   Essai : `essai` (date) donne le niveau complet jusqu'à cette date puis l'accès revient au niveau enregistré (fiche) ; `essaiAt` = date de l'offre.
   Rien d'autre n'est stocké : aucune donnée de coaché, aucun nom autre que celui du coach accompagné saisi par Darius ; son e-mail sert à l'informer (abonnement, conditions) et à la facturation. */
import { HEAD, FILES, GUIDES, EXO, TAIL, CSS, CATALOGUE } from '../../_lib/sup-bundle.js';
import { stripeReady, checkout } from '../../_lib/stripe.js';
const H64 = /^[a-f0-9]{64}$/;
const TID = /^[a-z0-9]{2,30}$/;
const NIV = ['fiche', 'complet'];
const COACH_ACTS = ['list', 'inbox', 'rdel', 'create', 'dlist', 'dput', 'dmeta', 'dget', 'ddel', 'del', 'renew', 'set', 'glist', 'gput', 'gdel', 'gget', 'idset', 'mlist', 'mput', 'mdel', 'mstat'];
const COACH_DENY = ['niveau', 'essaiJours', 'offre', 'groupes', 'parc', 'autonomie', 'skReset', 'fiche', 'tests', 'hors', 'athl', 'csp', 'ident', 'par', 'abo', 'todo'];
const OFFRES = ['super', 'coachsport', 'athlete'];
/* Offre « athlète suivi » (adulte, usage personnel, niveau complet seulement) : liste fermée de tests de repérage, jamais les tests cliniques, parents, coachs ni ceux
   dont les items sont les plus sensibles (stress, estime, anxiété-trait). Liste dupliquée dans src/acces.js (cands) : la modifier aux deux endroits. */
const ATH_IDS = ['izof', 'routine', 'poulsathlete', 'expressathlete', 'trameathlete', 'visioathlete', 'checkup', 'forcementale', 'habiletes', 'habiletesbase', 'confiance', 'precompet', 'postcompet', 'anxetat', 'flow', 'resilience', 'perfectionnisme', 'motivation', 'sommeil', 'fatigue', 'equilibre', 'blessure', 'arretblessure', 'apresblessure', 'poids', 'smart', 'identite', 'personnalite', 'moteurs', 'workaholisme', 'epuisement', 'mtq10', 'bmss', 'apsq', 'procrastination', 'organisation', 'estime', 'parent', 'parentvecu', 'ecolediff', 'ecolediffparent', 'etudesdiff', 'activite', 'habitude', 'anxcab', 'deuil', 'couple', 'transition', 'douleur', 'obsessions', 'pleineconscience', 'phq9', 'gad7', 'isi', 'who5', 'swls', 'audit', 'fagerstrom', 'cast', 'pcl5'];
/* « À faire » de l'athlète suivi (5.12.80, décision de Darius) : un test à la fois, plusieurs carnets, plusieurs exercices (bibliothèque, respiration, fiches courtes).
   Contenu générique des exercices gardé en clair (comme la liste des tests), jamais de réponse ni de nom ; les réponses et les notes partent chiffrées par /api/sup/dep. */
const AF_SUIVI = ['poulsathlete', 'expressathlete', 'visioathlete'];
const AF_XK = ['exo', 'resp', 'fiche'];
/* 5.12.183 (décision de Darius) : carnets et fiches courtes qu'un coach peut envoyer à ses athlètes (sélection sportive ; les carnets cliniques et les fiches d'école restent chez Darius) */
const COACH_CARN = ['confiance', 'colere', 'attention', 'engagement', 'semaine', 'ancre', 'reperes', 'journal', 'apprentissages', 'sommeil', 'inquietude', 'rituels', 'transition', 'reprise', 'maplace', 'suivi', 'suivic', 'echanges'];
const COACH_NOFICHE = ['planretour', 'matins'];
function afOf(a, prev) {
  if (a === null) return null;
  if (!a || typeof a !== 'object' || Array.isArray(a)) return undefined;
  const p = prev && typeof prev === 'object' ? prev : {}, now = Date.now(), str = (x, n) => typeof x === 'string' ? x.slice(0, n) : '';
  const was = (list, k, id) => { const e = (Array.isArray(list) ? list : []).find(y => y && y.id === id && (k === undefined || y.k === k)); return e && Number.isFinite(e.at) ? e.at : now; };
  const o = { t: null, c: [], x: [], s: '' };
  if (a.t) {
    if (typeof a.t.id !== 'string' || !ATH_IDS.includes(a.t.id) || AF_SUIVI.includes(a.t.id)) return undefined;
    o.t = { id: a.t.id, at: p.t && p.t.id === a.t.id && Number.isFinite(p.t.at) ? p.t.at : now };
  }
  if (a.c !== undefined) {
    if (!Array.isArray(a.c) || a.c.length > 8) return undefined;
    for (const c of a.c) { if (!c || typeof c.id !== 'string' || !/^[a-z0-9]{2,20}$/.test(c.id) || c.id === 'tcci') return undefined; if (!o.c.some(y => y.id === c.id)) o.c.push({ id: c.id, at: was(p.c, undefined, c.id) }); }
  }
  if (a.x !== undefined) {
    if (!Array.isArray(a.x) || a.x.length > 10) return undefined;
    for (const x of a.x) {
      if (!x || !AF_XK.includes(x.k) || typeof x.id !== 'string' || !/^[A-Za-z0-9_.-]{1,60}$/.test(x.id) || typeof x.t !== 'string' || !x.t.trim()) return undefined;
      const e = { k: x.k, id: x.id, t: str(x.t, 120), d: str(x.d, 40), o: str(x.o, 300), q: str(x.q, 300), f: str(x.f, 200), b: Array.isArray(x.b) ? x.b.filter(y => typeof y === 'string').slice(0, 8).map(y => y.slice(0, 600)) : [], at: was(p.x, x.k, x.id) };
      if (x.r !== undefined) { if (typeof x.r !== 'string' || !/^[a-z0-9]{2,12}$/.test(x.r)) return undefined; e.r = x.r; e.m = Number.isFinite(x.m) ? Math.max(1, Math.min(20, Math.round(x.m))) : 5; }
      if (Number.isInteger(x.g) && x.g >= 1 && x.g <= 6) e.g = x.g; /* 5.12.175 : fréquence attendue, fois par semaine (absent = chaque jour) */
      if (x.im === 1 && x.k !== 'resp') e.im = 1; /* 5.12.124 : exercice d'imagerie (notes de netteté et de contrôle à « Je l'ai fait ») */
      if (x.k === 'resp' && !e.r) return undefined;
      if (!o.x.some(y => y.k === e.k && y.id === e.id)) o.x.push(e);
    }
  }
  if (typeof a.s === 'string' && /^[a-z]{2,20}$/.test(a.s) && a.s !== 'coach') o.s = a.s;
  /* 5.12.83 : programme de compétition : message du moment (m) et échéance (e = {d:'AAAA-MM-JJ', t}) affichés en tête de « À faire maintenant » */
  if (typeof a.m === 'string' && a.m.trim()) o.m = a.m.trim().slice(0, 500);
  if (a.e && typeof a.e === 'object' && typeof a.e.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(a.e.d)) o.e = { d: a.e.d, t: str(a.e.t, 60) || 'Compétition' };
  /* 5.12.102 : carte de la semaine (w = {s: graine, d: lundi de départ}) ; absente du corps = conservée, null = retirée */
  if (a.w === null) { /* retirée */ }
  else if (a.w && typeof a.w === 'object' && typeof a.w.s === 'string' && /^[\w:.\- ]{1,80}$/.test(a.w.s) && typeof a.w.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(a.w.d)) o.w = { s: a.w.s, d: a.w.d };
  else if (a.w === undefined && p.w && typeof p.w === 'object') o.w = p.w;
  else if (a.w !== undefined) return undefined;
  /* 5.12.151 : point du jour (pj = {q: questions, f: fréquence, at: activation}) ; absent du corps = conservé, null = arrêté. Le serveur ne voit jamais les réponses. */
  if (a.pj === null) { /* arrêté */ }
  else if (a.pj && typeof a.pj === 'object' && Array.isArray(a.pj.q) && a.pj.q.length >= 1 && a.pj.q.length <= 6 && a.pj.q.every(x => typeof x === 'string' && /^[a-z]{2,14}$/.test(x)) && ['j', '3', 'h'].includes(a.pj.f)) {
    const pp = p.pj && typeof p.pj === 'object' ? p.pj : null;
    o.pj = { q: Array.from(new Set(a.pj.q)), f: a.pj.f, at: pp && Number.isFinite(pp.at) ? pp.at : now };
    if (Array.isArray(a.pj.s) && a.pj.s.every(x => typeof x === 'string' && /^[a-z]{2,14}$/.test(x))) o.pj.s = a.pj.s.slice(0, 6);
    /* 5.12.154 : habitudes (h, 3 au plus, cochées dans le point) et objectifs de la semaine par exercice envoyé (w = {clé: nombre de fois}) */
    if (Array.isArray(a.pj.h)) { const h = a.pj.h.filter(x => x && typeof x.id === 'string' && /^h[0-9a-z]{1,8}$/.test(x.id) && typeof x.t === 'string' && x.t.trim()).slice(0, 3).map(x => ({ id: x.id, t: x.t.trim().slice(0, 80) })); if (h.length) o.pj.h = h; }
    if (a.pj.w && typeof a.pj.w === 'object' && !Array.isArray(a.pj.w)) { const w = {}; Object.keys(a.pj.w).slice(0, 10).forEach(k => { const n = a.pj.w[k]; if (/^[a-z]{2,6}:[A-Za-z0-9_.-]{1,60}$/.test(k) && Number.isInteger(n) && n >= 1 && n <= 14) w[k] = n; }); if (Object.keys(w).length) o.pj.w = w; }
  }
  else if (a.pj === undefined && p.pj && typeof p.pj === 'object') o.pj = p.pj;
  else if (a.pj !== undefined) return undefined;
  /* 5.12.153 : « Ce qu'on a décidé » en tête du point du jour (dc = {t, d}) ; absent = gardé, null = retiré */
  if (a.dc === null) { /* retiré */ }
  else if (a.dc && typeof a.dc === 'object' && typeof a.dc.t === 'string' && a.dc.t.trim() && (a.dc.d === undefined || (typeof a.dc.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(a.dc.d)))) o.dc = { t: a.dc.t.trim().slice(0, 400), d: a.dc.d || '' };
  else if (a.dc === undefined && p.dc && typeof p.dc === 'object') o.dc = p.dc;
  else if (a.dc !== undefined) return undefined;
  return o;
}

/* 5.12.128 : protocole en autonomie (`r.pq`, offre athlète suivi) : suite d'étapes (test, carnets, message, délai en jours, mode « auto » ou « retour »).
   Le serveur ne lit jamais les réponses : il sait seulement quel test vient d'être déposé (`tid`, en clair) et si l'appareil a repéré une alerte (`al`). */
const PQMAX = 20;
function pqOf(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.steps) || !x.steps.length || x.steps.length > PQMAX) return undefined;
  const str = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n) : '';
  const steps = [];
  for (const st of x.steps) {
    if (!st || typeof st !== 'object') return undefined;
    const t = st.t ? String(st.t) : '';
    if (t && (!ATH_IDS.includes(t) || AF_SUIVI.includes(t))) return undefined;
    const c = Array.isArray(st.c) ? st.c.filter(y => typeof y === 'string' && /^[a-z0-9]{2,20}$/.test(y) && y !== 'tcci').slice(0, 8) : [];
    const d = Number.isFinite(st.d) ? Math.max(0, Math.min(60, Math.round(st.d))) : 7;
    steps.push({ n: str(st.n, 80) || 'Étape ' + (steps.length + 1), t, c, m: str(st.m, 500), d, g: st.g === 'retour' ? 'retour' : 'auto' });
  }
  const sp = typeof x.s === 'string' && /^[a-z]{2,20}$/.test(x.s) && x.s !== 'coach' ? x.s : '';
  return { id: /^[a-z0-9_-]{1,40}$/i.test(String(x.id || '')) ? String(x.id) : 'perso', titre: str(x.titre, 120) || 'Protocole', steps, s: sp };
}
function pqApply(r, now) {
  const q = r.pq, st = q.steps[q.i], prev = r.af || {};
  const af = afOf({ t: st.t ? { id: st.t } : null, c: st.c.map(id => ({ id })), x: Array.isArray(prev.x) ? prev.x : [], m: st.m || undefined, e: prev.e, w: prev.w, s: q.s || prev.s || undefined }, prev) || { t: null, c: [], x: [], s: '' };
  const t = AF_SUIVI.concat(af.t ? [af.t.id] : []), d = Object.assign({}, r.deb || {});
  if (af.t && !(prev.t && prev.t.id === af.t.id)) d[af.t.id] = af.t.at;
  r.deb = d; r.tests = t; r.af = af; q.at = now; q.st = 'run'; delete q.next;
}
function pqAdvance(r, now) {
  const q = r.pq; if (!q) return;
  if (q.i + 1 >= q.steps.length) { q.st = 'fini'; q.fin = now; delete q.next; if (r.af) { r.af.t = null; delete r.af.m; } r.tests = AF_SUIVI.slice(); return; }
  q.i++; pqApply(r, now);
}
/* à chaque ouverture : une étape terminée dont le délai est passé, ou une étape sans test dont la durée est écoulée, laisse place à la suivante */
function pqTick(r, now) {
  const q = r.pq; if (!q || !Array.isArray(q.steps)) return false;
  let ch = false;
  for (let n = 0; n < PQMAX; n++) {
    if (q.st === 'next' && now >= (q.next || 0)) { pqAdvance(r, now); ch = true; continue; }
    const st = q.steps[q.i];
    if (q.st === 'run' && st && !st.t && now >= (q.at || 0) + st.d * 864e5) { if (st.g === 'retour') { q.st = 'wait'; q.wait = now; } else pqAdvance(r, now); ch = true; continue; }
    break;
  }
  return ch;
}
function pqView(q) {
  if (!q || !Array.isArray(q.steps)) return null;
  const st = q.steps[q.i] || {};
  return { titre: q.titre, st: q.st, i: q.i, n: q.steps.length, nom: st.n || '', g: st.g || 'auto', next: q.next || null, al: q.al ? 1 : 0, suite: (q.steps[q.i + 1] || {}).n || '' };
}
const isAtFile = f => f === 'parcours.js';
/* Parcours coach sportif : un fichier de tests à part, jamais envoyé au niveau fiche ni à l'offre « super » ; l'offre « coachsport » ne reçoit que lui. */
/* autonomie du coach mental : tests de pratique qu'il fait lui-même (ouverts par Darius, interrupteur `autonomie`) */
const SELF_IDS = ['identitecoach', 'legitimecoach', 'competencescoach', 'cadrecoach', 'usurecoach', 'stylecoach', 'reactionscoach', 'projetcoach', 'expresscoach'];
const CS_GROUP_FILES_IDS = ['relationcoach', 'cohesion', 'smart', 'poulsgroupe', 'entretien', 'precompet', 'postcompet', 'anxetat', 'sommeil'];
const CS_GROUP_FILES = ['test-relationcoach.js', 'test-cohesion.js', 'test-smart.js', 'test-coachsport-poulsgroupe.js', 'test-entretien.js', 'test-precompet.js', 'test-postcompet.js', 'test-anxetat.js', 'test-sommeil.js'];
const isCsFile = f => f.startsWith('test-coachsport-');
/* La boîte à outils (fiches) est aussi servie à l'offre « super » (niveau complet) : les fiches marquées cs:1 y sont masquées côté écran. */
const isOutilsFile = f => f.startsWith('test-coachsport-outil-');
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const LIM = { docs: [60, 600], doc: [200, 600], open: [40, 600], app: [60, 600], cgu: [20, 600], pay: [10, 600], cert: [30, 600], dep: [120, 600], sget: [120, 600], sput: [240, 600], stat: [20, 600], admin: [80, 600], coach: [80, 600] };
const HITS = new Map();
function limited(ip, op) {
  const l = LIM[op]; if (!l) return false;
  const k = op + '|' + ip, now = Date.now(), win = l[1] * 1000;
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
function newCode() {
  const a = crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/* niveau réellement servi : un essai en cours donne le niveau complet, puis l'accès revient au niveau enregistré (fiche) sans rien couper */
const PIN = /^\d{4,8}$/, PINMAX = 8;
const hexRand = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n))).map(x => x.toString(16).padStart(2, '0')).join('');
async function pinHash(salt, pin) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bits)).map(x => x.toString(16).padStart(2, '0')).join('');
}
const nivEff = (r) => (r.niveau === 'complet' || (r.essai && Date.now() < r.essai)) ? 'complet' : 'fiche';
const essaiOf = (b) => { if (b.essaiJours === undefined) return undefined; if (b.essaiJours === null) return null; const n = Number(b.essaiJours); return Number.isInteger(n) && n >= 1 && n <= 60 ? n : false; };
const mailOf = (t) => { const m = String(t || '').trim().toLowerCase(); return m.length <= 120 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(m) ? m : ''; };
const clean = (t) => String(t || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 80);
async function readBody(request, max = 3000) {
  if (!/^application\/json/i.test(request.headers.get('Content-Type') || '')) return null;
  if (Number(request.headers.get('Content-Length') || 0) > max) return null;
  return request.json().catch(() => null);
}
/* Documents déposés par Darius (trame, bilan, exemple, retours de problématique) : emplacements fixes, blob chiffré, `sup:d:<empreinte>:<emplacement>`, sans expiration. */
const DOCMAX = 900000, DOCMETA = 2000;
const SLOT = /^(fil|trame|bilan|exemple|p(0[1-9]|1[0-9]|20)|a(0[1-9]|[1-3][0-9]|40)|plan)$/; /* a01 à a40 : documents laissés à un athlète suivi (5.12.81) ; plan : son planning ou programme de semaines (5.12.82) */
/* 5.12.189 : certificats d'un coach accompagné (`sup:g:<empreinte>:<n>`, n de 1 à 2) : déposés par le coach, vérifiés par Darius auprès de France Compétences (`vu`), lus par les athlètes du coach seulement une fois vérifiés. Diplômes : pas de donnée de santé, pas de chiffrement de bout en bout. */
/* 5.12.196 : identité du coach. Obligatoires côté Darius : nom, e-mail, téléphone. Adresse, SIRET et médiateur : à titre indicatif, remplis par le coach lui-même (`idc`), à défaut ceux saisis auparavant par Darius. */
const identOf = (r) => { if (!r || !r.ident) return null; const I = r.ident, C = r.idc || {}; return { nom: I.nom || '', mail: I.mail || '', tel: I.tel || '', adr: C.adr || I.adr || '', siret: C.siret || I.siret || '', med: C.med || I.med || '' }; };
const identReady = (r) => { const I = identOf(r); return !!(I && I.nom && I.mail && I.tel); };
const CERTN = 2, CERTMAX = 700000, CERTMIME = ['application/pdf', 'image/png', 'image/jpeg'], B64STD = /^[A-Za-z0-9+/]+={0,2}$/;
const certTxt = (t) => String(t || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 120);
async function certList(env, h) {
  const pre = 'sup:g:' + h + ':', out = [];
  for (let n = 1; n <= CERTN; n++) { const v = await env.BOX.get(pre + n, 'json'); if (v) out.push({ n, t: v.t, o: v.o, d: v.d, mime: v.mime, at: v.at, vu: v.vu || 0, st: v.vu ? (v.st === 2 ? 2 : 1) : 0, rn: v.rn || '' }); }
  return out;
}
const IV = /^[A-Za-z0-9_-]{16}$/;
const docOk = (x, max) => x && typeof x === 'object' && typeof x.iv === 'string' && IV.test(x.iv) && typeof x.ct === 'string' && B64.test(x.ct) && x.ct.length <= max;
async function docList(env, h) {
  const pre = 'sup:d:' + h + ':', out = []; let cursor;
  do { const l = await env.BOX.list({ prefix: pre, cursor }); for (const key of l.keys) { const v = await env.BOX.get(key.name, 'json'); if (v) out.push({ s: key.name.slice(pre.length), at: v.at, m: v.m || null }); } cursor = l.list_complete ? null : l.cursor; } while (cursor);
  return out;
}
/* Copie chiffrée des données du coach (clé dans son lien, jamais lue par le serveur) : `sup:y:<empreinte>`, un seul blob, remplacé à chaque envoi. */
const SYNCMAX = 1500000;
const DEPMAX = 262144, DEPN = 60, DEPTTL = 60 * 864e5 / 1000;
/* 5.12.199 : fil de messages (texte seul) partagé entre l'accompagnant (Darius ou le coach), l'athlète et, s'il est rattaché par Darius, son parent. Le serveur ne garde que des blobs chiffrés (clé du fil déposée dans l'emplacement `fil` de chaque membre) ; l'auteur (`f` : o accompagnant, a athlète, p parent) est fixé par le serveur d'après l'accès. */
const MSGMAX = 6000, MSGN = 300, MSGTTL = 90 * 864e5, FIL = /^[A-Za-z0-9_-]{16,40}$/, MID = /^[a-z0-9]{6,12}-[oap]-[a-z0-9]{4}$/;
async function msgList(env, fil, since) {
  const out = []; let cursor;
  do {
    const l = await env.BOX.list({ prefix: 'sup:m:' + fil + ':', cursor, limit: 500 });
    for (const key of l.keys) { const v = await env.BOX.get(key.name, 'json'); if (v && v.at > since) out.push({ id: key.name.slice(('sup:m:' + fil + ':').length), at: v.at, f: v.f, d: v.d }); }
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor && out.length < MSGN + 50);
  return out;
}
async function msgPut(env, fil, f, d) {
  if (!d || typeof d.iv !== 'string' || typeof d.ct !== 'string' || !B64.test(d.iv) || !B64.test(d.ct) || d.iv.length !== 16 || d.ct.length > MSGMAX) return { e: 'message', st: 400 };
  const pre = 'sup:m:' + fil + ':', l = await env.BOX.list({ prefix: pre, limit: MSGN + 1 });
  if (l.keys.length >= MSGN) return { e: 'plein', st: 429 };
  const now = Date.now(), id = now.toString(36) + '-' + f + '-' + hexRand(2);
  await env.BOX.put(pre + id, JSON.stringify({ at: now, f, d: { iv: d.iv, ct: d.ct } }), { expirationTtl: Math.round(MSGTTL / 1000) });
  return { ok: 1, id, at: now };
}
const RID = /^[A-Za-z0-9_-]{4,40}$/, B64 = /^[A-Za-z0-9_-]+$/;
const KEY = (h) => 'sup:a:' + h;
/* Tests autorisés : null = tous ; sinon une liste d'identifiants (champ prévu, pas encore réglable dans l'écran de gestion). */
/* Assemble le paquet d'un coach accompagné : le moteur, seulement les fichiers des tests qui lui sont ouverts, leurs guides et exercices (niveau complet), puis les écrans.
   Un test non autorisé n'est donc jamais envoyé au navigateur (tests = null : tous). Chaque paquet est produit pour un seul questionnaire, y compris les groupes de sources partagées. */
function bundleFor(full, tests, offre, grp, auto, af, athl, csp, todoId) {
  const cs = offre === 'coachsport', at = offre === 'athlete', gcs = grp === true && full && (cs || offre === 'super'); /* gcs : groupes d'athlètes ouverts (coach sportif, ou coach mental avec l'interrupteur) */
  const ok = id => (offre === 'super' && full && (id === 'expresscoach' || (auto === true && SELF_IDS.includes(id)))) || (gcs && CS_GROUP_FILES_IDS.includes(id) && (!Array.isArray(tests) || tests.includes(id))) || ((!at || ATH_IDS.includes(id)) && (!Array.isArray(tests) || tests.includes(id)));
  const csIds = new Set(); for (const f of FILES) if (isCsFile(f.f)) f.ids.forEach(i => csIds.add(i));
  let out = HEAD;
  for (const f of FILES) {
    const isCs = isCsFile(f.f);
    if (f.f === 'respiration.js') { if (full) out += f.c; continue; } /* respiration guidée : niveau complet, toutes offres */
    if (f.f === 'carnets.js' && at) { if (full && af && Array.isArray(af.c) && af.c.length) out += f.c; continue; } /* athlète suivi : seulement quand Darius lui a envoyé un carnet */
    if (f.f === 'planning.js') { if (full && offre === 'super' && athl === true) out += f.c; continue; } /* 5.12.195 : planning, pour les coachs qui ouvrent un suivi en ligne à leurs athlètes */
    if (f.f === 'thread.js') { if (full && (at || (offre === 'super' && athl === true))) out += f.c; continue; } /* 5.12.199 : fil de messages */
    if (f.f === 'fiches.js') { if (full && offre === 'super' && athl === true) out += f.c; continue; } /* 5.12.183 : fiches courtes, pour les coachs qui ouvrent un suivi en ligne à leurs athlètes */
    if (f.f === 'carnets.js') { if (full && !at && (cs || offre === 'super') && (athl === true || !Array.isArray(tests) || tests.includes('outilsuivi'))) out += f.c; continue; } /* carnet de suivi hebdomadaire : niveau complet, coach mental ou coach sportif, outil « outilsuivi » ouvert (null = tous) */
    if (f.f === 'cartes.js') { if (at && full && af && af.w) out += f.c; continue; } /* cartes de la semaine : athlète suivi dont Darius a activé la carte */
    if (isAtFile(f.f)) { if (!(at && full)) continue; out += f.c; continue; }
    if (isCs) { if (!((offre === 'super' && full && todoId && f.ids.includes(todoId)) || ((cs || (csp === true && offre === 'super')) && full && (f.f !== 'test-coachsport-poulsgroupe.js' || gcs)) || (gcs && !cs && CS_GROUP_FILES.includes(f.f)) || (!cs && !at && full && isOutilsFile(f.f)))) continue; }
    else if (cs && f.ids.length && !(gcs && CS_GROUP_FILES.includes(f.f))) continue; /* tests remplis par les athlètes d'un groupe : servis à l'offre coach sportif, masqués de sa liste */
    else if (at && !full && f.ids.length) continue;
    if (at && f.ids.length && !f.ids.every(i => ATH_IDS.includes(i))) continue; /* un fichier qui contient aussi un test hors liste n'est jamais servi à cette offre */
    if (!f.ids.length || f.ids.some(ok)) out += f.c;
  }
  if (full) {
    out += '\nvar TM_GUIDES={};';
    for (const id of Object.keys(GUIDES)) if (!cs && !csIds.has(id) && ok(id)) out += 'TM_GUIDES[' + JSON.stringify(id) + ']=' + GUIDES[id] + ';';
    out += '\nvar TM_EXO_DEF={};';
    for (const id of Object.keys(EXO)) if (ok(id) && (cs ? csIds.has(id) : !csIds.has(id))) out += 'TM_EXO_DEF[' + JSON.stringify(id) + ']=' + EXO[id] + ';';
  }
  return out + '\n' + TAIL;
}
function testsOf(b) {
  if (b.tests === undefined || b.tests === null) return null;
  if (!Array.isArray(b.tests) || b.tests.length > 300 || !b.tests.every(x => typeof x === 'string' && TID.test(x))) return undefined;
  return b.tests;
}
function expOf(b) {
  if (b.exp === null) return null;
  if (Number.isFinite(b.jours) && b.jours > 0 && b.jours <= 3650) return Date.now() + Math.round(b.jours) * 864e5;
  if (Number.isFinite(b.exp) && b.exp > Date.now()) return Math.round(b.exp);
  return undefined;
}
export async function onRequest({ request, env, params }) {
  const op = params.op, m = request.method;
  if (!env.BOX) return J({ e: 'config' }, 503);
  if (m !== 'POST') return J({ e: 'methode' }, 405);
  if (op !== 'open' && op !== 'app' && op !== 'cgu' && op !== 'pay' && op !== 'cert' && op !== 'dep' && op !== 'docs' && op !== 'doc' && op !== 'sget' && op !== 'sput' && op !== 'stat' && op !== 'msg' && op !== 'admin' && op !== 'coach' && op !== 'pin') return J({ e: 'op' }, 404);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return J({ e: 'origine' }, 403);
  if (limited(request.headers.get('CF-Connecting-IP') || '?', op)) return J({ e: 'trop' }, 429);
  const b = await readBody(request, op === 'dep' ? DEPMAX + 1024 : op === 'sput' ? SYNCMAX + 1024 : (op === 'admin' || op === 'coach') ? DOCMAX + 8192 : 3000);
  if (!b) return J({ e: 'format' }, 400);
  if (op === 'open' || op === 'app' || op === 'cgu' || op === 'pay' || op === 'cert' || op === 'dep' || op === 'docs' || op === 'doc' || op === 'sget' || op === 'sput' || op === 'stat' || op === 'msg' || op === 'pin') {
    if (typeof b.c !== 'string' || !/^[A-Za-z0-9_-]{20,64}$/.test(b.c)) return J({ e: 'acces' }, 403);
    const k = KEY(await sha(b.c)), r = await env.BOX.get(k, 'json');
    if (!r) return J({ e: 'acces' }, 403);
    if (!r.actif) return J({ e: 'suspendu' }, 403);
    if (r.exp && Date.now() > r.exp) return J({ e: 'expire' }, 403);
    let dirty = false;
    /* 5.12.142 : espace parent (r.par) : code choisi par le parent à la première ouverture (empreinte PBKDF2 gardée ici), exigé pour toute opération ;
       8 codes faux = bloqué jusqu'à la réinitialisation par Darius (set pinReset). Aucune copie de sauvegarde (sget / sput). Aperçu de Darius : en-tête X-Admin. */
    if (op === 'pin' && !r.par) return J({ e: 'op' }, 404);
    if (r.par) {
      if (op === 'sget' || op === 'sput') return J({ e: 'op' }, 403);
      if (op === 'pin') {
        if (r.pinH) return J({ e: 'deja' }, 409);
        if (typeof b.pin !== 'string' || !PIN.test(b.pin)) return J({ e: 'pin' }, 400);
        r.pinS = hexRand(16); r.pinH = await pinHash(r.pinS, b.pin); r.pinF = 0;
        await env.BOX.put(k, JSON.stringify(r));
        return J({ ok: 1 });
      }
      const adm = b.apercu === 1 && !!env.SUP_ADMIN && (await sha(request.headers.get('X-Admin') || '')) === (await sha(env.SUP_ADMIN));
      if (!adm) {
        if (!r.pinH) return J({ e: 'pin', setup: 1, par: 1 }, 403);
        if ((r.pinF || 0) >= PINMAX) return J({ e: 'pinbloque', par: 1 }, 403);
        if (typeof b.pin !== 'string' || !PIN.test(b.pin) || (await pinHash(r.pinS, b.pin)) !== r.pinH) {
          r.pinF = (r.pinF || 0) + 1; await env.BOX.put(k, JSON.stringify(r));
          return J(r.pinF >= PINMAX ? { e: 'pinbloque', par: 1 } : { e: 'pin', setup: 0, par: 1, reste: PINMAX - r.pinF }, 403);
        }
        if (r.pinF) { r.pinF = 0; dirty = true; }
      }
    }
    if (r.offre === 'athlete' && r.pq && pqTick(r, Date.now())) dirty = true;
    /* 5.12.133 : aperçu ouvert par Darius depuis le dossier (b.apercu) : l'ouverture n'est pas comptée ; seules des lectures suivent (le navigateur bloque les envois) */
    if (b.apercu !== 1 && (!r.last || Date.now() - r.last > 36e5)) { r.n = (r.n || 0) + 1; r.last = Date.now(); dirty = true; }
    /* 5.12.202 : « Agir comme » (Darius ouvre l'appli du coach avec son code et l'en-tête X-Admin) : l'intervention est datée dans l'accès, le coach la voit */
    if (op === 'app' && b.assist === 1 && b.apercu === 1 && !r.par && r.offre !== 'athlete' && !!env.SUP_ADMIN && (await sha(request.headers.get('X-Admin') || '')) === (await sha(env.SUP_ADMIN))) { r.interv = (Array.isArray(r.interv) ? r.interv : []).concat([{ at: Date.now() }]).slice(-20); dirty = true; }
    if (dirty) await env.BOX.put(k, JSON.stringify(r));
    const base = { ok: 1, todo: r.todo || null, csp: r.csp === true, groupes: r.groupes !== false, autonomie: r.autonomie === true, mineur: r.mineur === true, fiche: r.fiche || null, ficheAt: r.ficheAt || 0, niveau: nivEff(r), nom: r.nom, offre: OFFRES.includes(r.offre) ? r.offre : 'super', exp: r.exp || null, essai: r.essai || null, tests: Array.isArray(r.tests) ? r.tests : null, cgu: r.cgu || null, parc: r.parc === 'ancien' ? 'ancien' : 'nouveau', sk: r.sk || null, impaye: !!(r.abo && r.abo.st === 'impayé'), payable: stripeReady(env) && !(r.abo && (r.abo.st === 'actif' || r.abo.st === 'impayé')), mois: r.offre === 'athlete' ? { bilan: r.bilan || null, bilanH: r.bilanH || null, tele: r.tele || null, note: r.note || '', deb: r.deb || {} } : null, af: r.offre === 'athlete' ? (r.af || null) : null, pq: r.offre === 'athlete' ? pqView(r.pq) : null, par: r.par === true };
    if (op === 'app' && Array.isArray(r.interv) && r.interv.length && !b.assist) base.interv = r.interv.slice(-5).map((x) => x.at);
    if (r.fil && r.offre === 'athlete') base.fil = true; /* 5.12.199 : un fil de messages existe pour cet accès */
    if (r.athl) { base.athl = r.athl; base.identOk = identReady(r); base.identCo = identOf(r); base.certOk = (await certList(env, await sha(b.c))).some(c => c.st); } /* coach : suivi en ligne de ses athlètes ouvert par Darius */
    if (r.own) { const ow = await env.BOX.get(KEY(r.own), 'json'); base.coach = ow && ow.ident ? Object.assign({}, identOf(ow), { tel: undefined, certs: (await certList(env, r.own)).filter(c => c.st).map(c => ({ n: c.n, t: c.t, o: c.o, d: c.d, mime: c.mime, vu: c.vu, st: c.st })) }) : { nom: '' }; } /* athlète d'un coach : ses conditions nomment le coach */
    if (op === 'cert') { /* 5.12.189 : un athlète d'un coach lit un certificat de son coach, seulement une fois traité par Darius (vérifié ou non vérifié) */
      const n = Number(b.n); if (!r.own || !Number.isInteger(n) || n < 1 || n > CERTN) return J({ e: 'absent' }, 404);
      const v = await env.BOX.get('sup:g:' + r.own + ':' + n, 'json');
      if (!v || !v.vu) return J({ e: 'absent' }, 404);
      return J({ ok: 1, n, t: v.t, o: v.o, d: v.d, mime: v.mime, vu: v.vu, st: v.st === 2 ? 2 : 1, f: v.f });
    }
    if (op === 'cgu') {
      /* preuve d'acceptation des conditions : version et date, gardées par accès (les 10 dernières) */
      if (typeof b.v !== 'string' || !/^[0-9A-Za-z._-]{1,40}$/.test(b.v)) return J({ e: 'version' }, 400);
      if (r.offre === 'athlete' && (r.mineur === true ? b.rl !== true : b.maj !== true)) return J({ e: 'majeur' }, 400);
      if (!r.cgu || r.cgu.v !== b.v) {
        r.cgu = { v: b.v, at: Date.now() };
        if (r.offre === 'athlete') { if (r.mineur === true) r.cgu.rl = true; else r.cgu.maj = true; }
        r.cguH = (Array.isArray(r.cguH) ? r.cguH : []).concat([r.cgu]).slice(-10);
        await env.BOX.put(k, JSON.stringify(r));
      }
      return J({ ok: 1, cgu: r.cgu });
    }
    if (op === 'pay') {
      /* abonnement en libre-service : session de paiement Stripe pour cet accès (le webhook active le niveau complet) */
      if (!stripeReady(env)) return J({ e: 'stripe' }, 503);
      if (r.abo && (r.abo.st === 'actif' || r.abo.st === 'impayé')) return J({ e: 'deja' }, 409);
      if (!r.cgu) return J({ e: 'cgu' }, 400);
      if (r.offre === 'athlete' && !(r.mineur === true ? r.cgu.rl : r.cgu.maj)) return J({ e: 'majeur' }, 400);
      try { const s = await checkout(env, new URL(request.url).origin, r, k.slice(6)); return J({ ok: 1, url: s.url }); }
      catch (e) { return J({ e: 'stripe' }, 502); }
    }
    if (op === 'msg') { /* fil de messages : accès athlète ou parent rattaché seulement */
      if (r.offre !== 'athlete' || !r.fil || !FIL.test(r.fil)) return J({ ok: 1, none: 1, items: [] });
      const f = r.par ? 'p' : 'a';
      if (b.act === 'put') { const x = await msgPut(env, r.fil, f, b.d); return x.e ? J({ e: x.e }, x.st) : J(x); }
      if (b.act === 'del') {
        if (typeof b.id !== 'string' || !MID.test(b.id) || b.id.split('-')[1] !== f) return J({ e: 'message' }, 400); /* chacun supprime ses propres messages */
        await env.BOX.delete('sup:m:' + r.fil + ':' + b.id); return J({ ok: 1 });
      }
      return J({ ok: 1, items: await msgList(env, r.fil, Number(b.since) || 0), me: f });
    }
    if (op === 'dep') {
      /* le serveur ne lit jamais le contenu : il garde un blob chiffré (iv + texte chiffré) jusqu'à ce que Darius le relève */
      const d = b.d;
      if (typeof b.id !== 'string' || !RID.test(b.id) || !d || typeof d.iv !== 'string' || typeof d.ct !== 'string' || !B64.test(d.iv) || !B64.test(d.ct) || d.iv.length !== 16 || d.ct.length > DEPMAX) return J({ e: 'depot' }, 400);
      const h = k.slice(6), pre = 'sup:r:' + h + ':', rk = pre + b.id;
      /* La trame de départ ne se transmet qu'une fois, quel que soit l'appareil (sauf ancien parcours, ou autorisation de Darius). */
      if (b.id === 'squelette' && r.parc !== 'ancien' && r.sk) return J({ e: 'deja', sk: r.sk }, 409);
      const ex = await env.BOX.get(rk);
      if (ex === null) { const l = await env.BOX.list({ prefix: pre, limit: DEPN + 1 }); if (l.keys.length >= DEPN) return J({ e: 'plein' }, 429); }
      await env.BOX.put(rk, JSON.stringify({ at: Date.now(), id: b.id, d: { iv: d.iv, ct: d.ct } }), { expirationTtl: Math.round(DEPTTL) });
      /* protocole en autonomie : le dépôt du test de l'étape en cours la termine (pause si l'appareil signale une alerte) */
      const q = r.offre === 'athlete' ? r.pq : null;
      if (q && q.st === 'run' && typeof b.tid === 'string' && TID.test(b.tid) && q.steps[q.i] && q.steps[q.i].t === b.tid) {
        const now = Date.now(), st = q.steps[q.i];
        if (b.al === 1) { q.st = 'pause'; q.al = 1; q.alAt = now; }
        else if (st.g === 'retour') { q.st = 'wait'; q.wait = now; }
        else { q.st = 'next'; q.next = Math.max(now, (q.at || now) + st.d * 864e5); pqTick(r, now); }
        q.lastDep = now; await env.BOX.put(k, JSON.stringify(r));
        return J({ ok: 1, pq: pqView(q) });
      }
      if (r.todo && !r.todo.done && typeof b.tid === 'string' && b.tid === r.todo.id) { r.todo.done = Date.now(); await env.BOX.put(k, JSON.stringify(r)); }
      if (b.id === 'squelette' && !r.sk) { r.sk = Date.now(); await env.BOX.put(k, JSON.stringify(r)); }
      return J({ ok: 1 });
    }
    /* 5.12.156 : chiffres d'usage du point du jour d'un coach accompagné, sans aucun contenu (CGU article 5) : n athlètes actifs, r remplissage 28 jours (%), o signaux en attente, t signaux traités sur 28 jours */
    if (op === 'stat') {
      if (r.offre === 'athlete' || r.par) return J({ e: 'op' }, 403);
      const x = b.s, ok = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
      if (!x || !ok(x.n, 50) || !ok(x.r, 100) || !ok(x.o, 1000) || !ok(x.t, 5000)) return J({ e: 'stat' }, 400);
      r.pjs = { n: x.n, r: x.r, o: x.o, t: x.t, at: Date.now() };
      await env.BOX.put(k, JSON.stringify(r));
      return J({ ok: 1 });
    }
    if (op === 'sget') {
      const v = await env.BOX.get('sup:y:' + k.slice(6), 'json');
      return v ? J({ ok: 1, at: v.at, d: v.d }) : J({ e: 'vide' }, 404);
    }
    if (op === 'sput') {
      const d = b.d, sk = 'sup:y:' + k.slice(6);
      if (!d || typeof d.iv !== 'string' || typeof d.ct !== 'string' || !B64.test(d.iv) || !B64.test(d.ct) || d.iv.length !== 16 || d.ct.length > SYNCMAX) return J({ e: 'depot' }, 400);
      const cur = await env.BOX.get(sk, 'json');
      /* b.base = date de la copie que l'appareil connaît ; si une copie plus récente existe, rien n'est écrasé. */
      if (cur && Number(b.base || 0) < cur.at) return J({ e: 'conflit', at: cur.at }, 409);
      const at = Math.max(Date.now(), (cur ? cur.at : 0) + 1);
      await env.BOX.put(sk, JSON.stringify({ at, d: { iv: d.iv, ct: d.ct } }));
      return J({ ok: 1, at });
    }
    if (op === 'docs') return J({ ok: 1, items: await docList(env, k.slice(6)) });
    if (op === 'doc') {
      if (typeof b.s !== 'string' || !SLOT.test(b.s)) return J({ e: 'emplacement' }, 400);
      const v = await env.BOX.get('sup:d:' + k.slice(6) + ':' + b.s, 'json');
      if (!v) return J({ e: 'vide' }, 404);
      return J({ ok: 1, s: b.s, at: v.at, d: v.d });
    }
    if (op === 'open') return J(base);
    return J(Object.assign(base, { css: CSS, js: bundleFor(nivEff(r) === 'complet', Array.isArray(r.tests) ? r.tests : null, r.offre, r.groupes !== false, r.autonomie === true, r.offre === 'athlete' ? r.af : null, r.offre === 'super' && r.athl > 0, r.csp === true, r.todo && !r.todo.done ? r.todo.id : null) }));
  }
  /* 5.12.177 : « même suivi pour les coachs ». Un coach accompagné dont l'accès porte `athl` (nombre d'athlètes permis, réglé par Darius) gère SES athlètes avec les mêmes actions que Darius
     (op `coach`, code personnel du coach au lieu du secret administrateur). Étanchéité : un athlète créé par un coach porte `own` = empreinte de ce coach ; toute action sur un accès sans ce `own`
     est refusée ; le coach ne voit ni les accès de Darius ni ceux d'un autre coach, et ne peut ni toucher aux niveaux, offres, tests servis ni au paiement. */
  let scope = null;
  if (op === 'coach') {
    if (typeof b.c !== 'string' || !/^[A-Za-z0-9_-]{20,64}$/.test(b.c)) return J({ e: 'acces' }, 403);
    const ch = await sha(b.c), cr = await env.BOX.get(KEY(ch), 'json');
    if (!cr || !cr.actif || (cr.exp && Date.now() > cr.exp) || !((cr.offre || 'super') === 'super' || cr.offre === 'coachsport') /* 5.12.201 : un ancien accès sans champ `offre` vaut « super » (comme à l'ouverture de l'appli) */ || nivEff(cr) !== 'complet') return J({ e: 'acces' }, 403);
    if (!(Number.isInteger(cr.athl) && cr.athl > 0) && !/^g(list|put|del|get)$/.test(b.act)) return J({ e: 'athl' }, 403); /* 5.12.189 : les certificats se déposent avant l'ouverture du suivi des athlètes */
    if (!COACH_ACTS.includes(b.act)) return J({ e: 'act' }, 403);
    scope = { h: ch, max: cr.athl || 0, ident: identReady(cr) ? identOf(cr) : null };
    for (const f of COACH_DENY) delete b[f];
    if (b.act === 'create') { b.offre = 'athlete'; b.niveau = 'complet'; b.hors = true; b.par = false; delete b.mail; }
  } else {
    if (!env.SUP_ADMIN) return J({ e: 'config' }, 503);
    const given = request.headers.get('X-Admin') || '';
    if ((await sha(given)) !== (await sha(env.SUP_ADMIN))) return J({ e: 'admin' }, 401);
  }
  /* Coffre des clés des coachs (4.79) : un blob chiffré avec un mot de passe que le serveur ne connaît pas (PBKDF2 + AES-GCM côté praticien), pour retrouver les clés d'un appareil à l'autre. */
  if (b.act === 'vget') {
    const v = await env.BOX.get('sup:v:admin', 'json');
    return v ? J({ ok: 1, at: v.at, d: v.d }) : J({ ok: 1, none: 1 });
  }
  if (b.act === 'vput') {
    const d = b.d;
    if (!d || ![d.salt, d.iv, d.ct].every((x) => typeof x === 'string' && B64.test(x)) || d.ct.length > 200000) return J({ e: 'depot' }, 400);
    const cur = await env.BOX.get('sup:v:admin', 'json');
    if (cur && Number(b.base || 0) < cur.at) return J({ e: 'conflit', at: cur.at }, 409);
    const at = Math.max(Date.now(), (cur ? cur.at : 0) + 1);
    await env.BOX.put('sup:v:admin', JSON.stringify({ at, d: { salt: d.salt, iv: d.iv, ct: d.ct } }));
    return J({ ok: 1, at });
  }
  if (b.act === 'list') {
    const out = []; let cursor;
    do {
      const r = await env.BOX.list({ prefix: 'sup:a:', cursor });
      for (const key of r.keys) { const v = await env.BOX.get(key.name, 'json'); if (v && (!scope || v.own === scope.h)) { const o = Object.assign({ k: key.name.slice(6) }, v, { pin: !!v.pinH }); delete o.own; delete o.pinH; delete o.pinS; out.push(o); } }
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor && out.length < 500);
    out.sort((x, y) => (y.c || 0) - (x.c || 0));
    if (!scope) for (const o of out) if (o.athl) { const cl = await certList(env, o.k); o.certN = cl.length; o.certV = cl.filter(c => c.st === 1).length; o.certX = cl.filter(c => c.st === 2).length; }
    const catalogue = CATALOGUE.map(item => {
      const coachSport = FILES.some(file => isCsFile(file.f) && file.ids.includes(item.id));
      const { cs, ...base } = item;
      return { ...base, offres: item.cs === 0 ? ['coachsport', 'super'] : coachSport || item.cs === 1 ? ['coachsport'] : ATH_IDS.includes(item.id) ? ['super', 'athlete'] : ['super'] };
    });
    return J({ ok: 1, items: out, catalogue });
  }
  if (b.act === 'inbox') {
    const out = []; let cursor; const noms = {};
    do {
      const r = await env.BOX.list({ prefix: 'sup:r:', cursor });
      for (const key of r.keys) {
        const v = await env.BOX.get(key.name, 'json'); if (!v) continue;
        const h = key.name.split(':')[2];
        if (!(h in noms)) { const a = await env.BOX.get(KEY(h), 'json'); noms[h] = a && (!scope || a.own === scope.h) ?  { nom: a.nom, offre: OFFRES.includes(a.offre) ? a.offre : 'super', par: a.par === true } : null; }
        if (scope && !noms[h]) continue;
        out.push({ h, id: v.id, at: v.at, d: v.d, nom: noms[h] ? noms[h].nom : null, offre: noms[h] ? noms[h].offre : null, par: noms[h] ? noms[h].par : false });
      }
      cursor = r.list_complete ? null : r.cursor;
    } while (cursor && out.length < 200);
    out.sort((x, y) => (x.at || 0) - (y.at || 0));
    return J({ ok: 1, items: out });
  }
  if (b.act === 'rdel') {
    if (!H64.test(b.h || '') || typeof b.id !== 'string' || !RID.test(b.id)) return J({ e: 'format' }, 400);
    if (scope) { const ra = await env.BOX.get(KEY(b.h), 'json'); if (!ra || ra.own !== scope.h) return J({ e: 'absent' }, 404); }
    await env.BOX.delete('sup:r:' + b.h + ':' + b.id);
    return J({ ok: 1 });
  }
  if (b.act === 'create') {
    const nom = clean(b.nom), niveau = NIV.includes(b.niveau) ? b.niveau : null;
    const mail = mailOf(b.mail);
    if (!nom || !niveau) return J({ e: 'champs' }, 400);
    /* 5.12.140 : espace de suivi préparé depuis le dossier (hors = payé hors appli, sans limite) : le mail n'est demandé qu'à l'envoi du lien */
    const hors = b.hors === true && b.offre === 'athlete';
    const par = b.par === true && b.offre === 'athlete';
    if (!mail && !hors) return J({ e: 'mail' }, 400);
    const exp = expOf(b); if (exp === undefined && b.jours !== undefined && b.jours !== null) return J({ e: 'exp' }, 400);
    const tests = testsOf(b); if (tests === undefined) return J({ e: 'tests' }, 400);
    const ej = essaiOf(b); if (ej === false) return J({ e: 'essai' }, 400);
    const code = newCode(), h = await sha(code);
    const offre = b.offre === undefined ? 'super' : (OFFRES.includes(b.offre) ? b.offre : null); if (!offre) return J({ e: 'offre' }, 400);
    if (scope) {
      let n = 0, cur; do { const l = await env.BOX.list({ prefix: 'sup:a:', cursor: cur }); for (const key of l.keys) { const v = await env.BOX.get(key.name, 'json'); if (v && v.own === scope.h) n++; } cur = l.list_complete ? null : l.cursor; } while (cur);
      if (n >= scope.max) return J({ e: 'limite', max: scope.max }, 409);
      if (!scope.ident) return J({ e: 'ident' }, 409); /* 5.12.178 : les conditions de l'athlète nomment le coach : son identité d'abord */
    }
    const rec = { nom, mail, niveau, offre, mineur: offre === 'athlete' && b.mineur === true, actif: true, exp: exp || null, tests, c: Date.now(), n: 0, last: 0 };
    if (ej) { rec.essai = Date.now() + ej * 864e5; rec.essaiAt = Date.now(); }
    if (hors) rec.hors = true;
    if (scope) rec.own = scope.h;
    /* athlète suivi : le profil de personnalité est le premier test à faire (« À faire maintenant ») et fait partie du programme du premier mois */
    if (offre === 'athlete') { const now = Date.now(); rec.af = { t: { id: 'personnalite', at: now }, c: [{ id: 'journal', at: now }], x: [], s: (typeof b.s === 'string' && /^[a-z]{2,20}$/.test(b.s) && b.s !== 'coach') ? b.s : '' }; rec.tests = AF_SUIVI.concat(['personnalite']); rec.deb = { personnalite: now }; }
    /* 5.12.142 : espace parent : rien d'office (ni test ni carnet), ni mineur */
    if (par) { rec.par = true; rec.mineur = false; rec.af = { t: null, c: [], x: [], s: rec.af ? rec.af.s : '' }; rec.tests = []; rec.deb = {}; }
    await env.BOX.put(KEY(h), JSON.stringify(rec));
    return J({ ok: 1, code, k: h }, 201);
  }
  if (b.act === 'idset') { /* 5.12.196 : le coach renseigne lui-même adresse, SIRET et médiateur (indicatifs) ; nom, e-mail et téléphone restent réglés par Darius */
    if (!scope) return J({ e: 'act' }, 403);
    const cr = await env.BOX.get(KEY(scope.h), 'json'); if (!cr) return J({ e: 'absent' }, 404);
    const str = (x) => typeof x === 'string' && x.length <= 300;
    if (![b.adr, b.siret, b.med].every(x => x === undefined || str(x))) return J({ e: 'ident' }, 400);
    cr.idc = { adr: String(b.adr !== undefined ? b.adr : (cr.idc && cr.idc.adr) || '').trim(), siret: String(b.siret !== undefined ? b.siret : (cr.idc && cr.idc.siret) || '').trim(), med: String(b.med !== undefined ? b.med : (cr.idc && cr.idc.med) || '').trim() };
    await env.BOX.put(KEY(scope.h), JSON.stringify(cr));
    return J({ ok: 1, ident: identOf(cr) });
  }
  if (b.act === 'glist' || b.act === 'gput' || b.act === 'gdel' || b.act === 'gget' || b.act === 'gvu') { /* 5.12.189 : certificats d'un coach ; le coach agit sur les siens, Darius sur ceux du coach b.k (lecture, vérification, retrait) */
    const gh = scope ? scope.h : b.k;
    if (!H64.test(gh || '')) return J({ e: 'k' }, 400);
    if (!scope && b.act === 'gput') return J({ e: 'act' }, 403);
    if (!(await env.BOX.get(KEY(gh), 'json'))) return J({ e: 'absent' }, 404);
    if (b.act === 'glist') return J({ ok: 1, items: await certList(env, gh) });
    const n = Number(b.n);
    if (!Number.isInteger(n) || n < 1 || n > CERTN) return J({ e: 'n' }, 400);
    const ck = 'sup:g:' + gh + ':' + n;
    if (b.act === 'gput') {
      const t = certTxt(b.t), o = certTxt(b.o), d = certTxt(b.d);
      if (!t || !o || !d || !CERTMIME.includes(b.mime) || typeof b.f !== 'string' || b.f.length > CERTMAX || !B64STD.test(b.f)) return J({ e: 'certificat' }, 400);
      await env.BOX.put(ck, JSON.stringify({ at: Date.now(), t, o, d, mime: b.mime, f: b.f, vu: 0 }));
      return J({ ok: 1, items: await certList(env, gh) });
    }
    const v = await env.BOX.get(ck, 'json');
    if (!v) return J({ e: 'absent' }, 404);
    if (b.act === 'gdel') { await env.BOX.delete(ck); return J({ ok: 1, items: await certList(env, gh) }); }
    if (b.act === 'gvu') { v.vu = b.vu === false ? 0 : Date.now(); v.st = b.st === 2 ? 2 : 1; v.rn = b.vu === false ? '' : certTxt(b.rn); await env.BOX.put(ck, JSON.stringify(v)); return J({ ok: 1, items: await certList(env, gh) }); }
    return J({ ok: 1, n, t: v.t, o: v.o, d: v.d, mime: v.mime, vu: v.vu || 0, f: v.f });
  }
  if (b.act === 'mstat') { /* derniers messages de fils connus du client (identifiants de fil que lui seul connaît) : sans contenu */
    const ids = Array.isArray(b.fils) ? b.fils.filter((x) => typeof x === 'string' && FIL.test(x)).slice(0, 60) : [], out = {};
    for (const fl of ids) { const l = await env.BOX.list({ prefix: 'sup:m:' + fl + ':', limit: MSGN }); const ks = l.keys.map((x) => x.name.slice(6 + fl.length + 1)).sort(); const last = ks[ks.length - 1]; out[fl] = last ? { n: ks.length, id: last, f: last.split('-')[1], at: parseInt(last.split('-')[0], 36) || 0 } : { n: 0 }; }
    return J({ ok: 1, st: out });
  }
  if (!H64.test(b.k || '')) return J({ e: 'k' }, 400);
  const r = await env.BOX.get(KEY(b.k), 'json');
  if (!r || (scope && r.own !== scope.h)) return J({ e: 'absent' }, 404);
  if (b.act === 'dlist') return J({ ok: 1, items: await docList(env, b.k) });
  if (b.act === 'mlist' || b.act === 'mput' || b.act === 'mdel' || b.act === 'mclr' || b.act === 'mlink') { /* 5.12.199 : fil de messages d'un athlète (l'accompagnant écrit sous `o`) */
    if (r.offre !== 'athlete' || r.par) return J({ e: 'fil' }, 400);
    if (b.act === 'mlink') { /* Darius seul : rattache (ou détache) l'accès d'un parent au fil de l'enfant */
      if (scope) return J({ e: 'act' }, 403);
      if (!H64.test(b.p || '')) return J({ e: 'k' }, 400);
      const pr = await env.BOX.get(KEY(b.p), 'json');
      if (!pr || !pr.par) return J({ e: 'parent' }, 404);
      if (b.off === true) { delete pr.fil; await env.BOX.put(KEY(b.p), JSON.stringify(pr)); return J({ ok: 1, fil: r.fil || null }); }
      if (!r.fil) { r.fil = hexRand(16); await env.BOX.put(KEY(b.k), JSON.stringify(r)); }
      pr.fil = r.fil; await env.BOX.put(KEY(b.p), JSON.stringify(pr));
      return J({ ok: 1, fil: r.fil });
    }
    if (b.act === 'mput') {
      if (!r.fil) { r.fil = hexRand(16); await env.BOX.put(KEY(b.k), JSON.stringify(r)); }
      const x = await msgPut(env, r.fil, 'o', b.d); return x.e ? J({ e: x.e }, x.st) : J(Object.assign({ fil: r.fil }, x));
    }
    if (!r.fil && b.open === true && b.act === 'mlist') { r.fil = hexRand(16); await env.BOX.put(KEY(b.k), JSON.stringify(r)); }
    if (!r.fil) return J({ ok: 1, items: [], fil: null });
    if (b.act === 'mdel') { if (typeof b.id !== 'string' || !MID.test(b.id)) return J({ e: 'message' }, 400); await env.BOX.delete('sup:m:' + r.fil + ':' + b.id); return J({ ok: 1 }); }
    if (b.act === 'mclr') { const l = await env.BOX.list({ prefix: 'sup:m:' + r.fil + ':' }); for (const key of l.keys) await env.BOX.delete(key.name); return J({ ok: 1 }); }
    return J({ ok: 1, items: await msgList(env, r.fil, Number(b.since) || 0), fil: r.fil });
  }
  if (b.act === 'dput') {
    if (typeof b.s !== 'string' || !SLOT.test(b.s) || !docOk(b.d, DOCMAX) || !docOk(b.m, DOCMETA)) return J({ e: 'document' }, 400);
    await env.BOX.put('sup:d:' + b.k + ':' + b.s, JSON.stringify({ at: Date.now(), m: { iv: b.m.iv, ct: b.m.ct }, d: { iv: b.d.iv, ct: b.d.ct } }));
    return J({ ok: 1, items: await docList(env, b.k) });
  }
  if (b.act === 'dmeta') {
    if (typeof b.s !== 'string' || !SLOT.test(b.s) || !docOk(b.m, DOCMETA)) return J({ e: 'document' }, 400);
    const raw = await env.BOX.get('sup:d:' + b.k + ':' + b.s);
    if (raw === null) return J({ e: 'absent' }, 404);
    let o; try { o = JSON.parse(raw); } catch (e) { return J({ e: 'absent' }, 404); }
    o.m = { iv: b.m.iv, ct: b.m.ct };
    await env.BOX.put('sup:d:' + b.k + ':' + b.s, JSON.stringify(o));
    return J({ ok: 1, items: await docList(env, b.k) });
  }
  if (b.act === 'dget') {
    if (typeof b.s !== 'string' || !SLOT.test(b.s)) return J({ e: 'document' }, 400);
    const v = await env.BOX.get('sup:d:' + b.k + ':' + b.s, 'json');
    if (!v) return J({ e: 'absent' }, 404);
    return J({ ok: 1, s: b.s, at: v.at, d: v.d });
  }
  if (b.act === 'ddel') {
    if (typeof b.s !== 'string' || !SLOT.test(b.s)) return J({ e: 'document' }, 400);
    await env.BOX.delete('sup:d:' + b.k + ':' + b.s);
    return J({ ok: 1, items: await docList(env, b.k) });
  }
  if (b.act === 'del') {
    for (const d of await docList(env, b.k)) await env.BOX.delete('sup:d:' + b.k + ':' + d.s);
    await env.BOX.delete('sup:y:' + b.k);
    for (let n = 1; n <= CERTN; n++) await env.BOX.delete('sup:g:' + b.k + ':' + n);
    if (r.fil && !r.par) { const l = await env.BOX.list({ prefix: 'sup:m:' + r.fil + ':' }); for (const key of l.keys) await env.BOX.delete(key.name); }
    await env.BOX.delete(KEY(b.k)); return J({ ok: 1 });
  }
  if (b.act === 'pay') {
    if (!stripeReady(env)) return J({ e: 'stripe' }, 503);
    if (!r.mail) return J({ e: 'mail' }, 400);
    if (r.abo && r.abo.st === 'actif') return J({ e: 'deja' }, 409);
    try { const s = await checkout(env, new URL(request.url).origin, r, b.k); return J({ ok: 1, url: s.url }); }
    catch (e) { return J({ e: 'stripe', m: String(e.message || e).slice(0, 200) }, 502); }
  }
  if (b.act === 'renew') {
    const code = newCode(), h = await sha(code);
    await env.BOX.put(KEY(h), JSON.stringify(Object.assign({}, r, { c: Date.now(), last: 0 })));
    if (r.abo && r.abo.sub) await env.BOX.put('sup:s:' + r.abo.sub, h);
    const pre0 = 'sup:r:' + b.k + ':'; let cur0;
    do { const l = await env.BOX.list({ prefix: pre0, cursor: cur0 }); for (const key of l.keys) { const v = await env.BOX.get(key.name); if (v !== null) { await env.BOX.put('sup:r:' + h + ':' + key.name.slice(pre0.length), v, { expirationTtl: Math.round(DEPTTL) }); await env.BOX.delete(key.name); } } cur0 = l.list_complete ? null : l.cursor; } while (cur0);
    for (const d of await docList(env, b.k)) { const v = await env.BOX.get('sup:d:' + b.k + ':' + d.s); if (v !== null) { await env.BOX.put('sup:d:' + h + ':' + d.s, v); await env.BOX.delete('sup:d:' + b.k + ':' + d.s); } }
    for (let n = 1; n <= CERTN; n++) { const v = await env.BOX.get('sup:g:' + b.k + ':' + n); if (v !== null) { await env.BOX.put('sup:g:' + h + ':' + n, v); await env.BOX.delete('sup:g:' + b.k + ':' + n); } }
    await env.BOX.delete('sup:y:' + b.k);
    await env.BOX.delete(KEY(b.k));
    return J({ ok: 1, code, k: h });
  }
  if (b.act === 'set') {
    if (typeof b.actif === 'boolean') r.actif = b.actif;
    if (b.niveau !== undefined) { if (!NIV.includes(b.niveau)) return J({ e: 'niveau' }, 400); r.niveau = b.niveau; }
    if (b.essaiJours !== undefined) { const ej = essaiOf(b); if (ej === false) return J({ e: 'essai' }, 400); if (ej === null) r.essai = null; else { r.essai = Date.now() + ej * 864e5; r.essaiAt = Date.now(); } }
    if (b.offre !== undefined) { if (!OFFRES.includes(b.offre)) return J({ e: 'offre' }, 400); r.offre = b.offre; }
    if (typeof b.groupes === 'boolean') r.groupes = b.groupes;
    /* 5.12.178 : identité du coach, affichée à l'athlète dans ses conditions (nom, adresse, SIRET, e-mail ; médiateur facultatif) ; réglée par Darius seul */
    if (b.ident !== undefined) {
      if (b.ident === null) { delete r.ident; delete r.idc; }
      else { const I = b.ident, str = (x) => typeof x === 'string' && x.length <= 300, ok = I && typeof I === 'object' && ['nom', 'mail', 'tel'].every(x => typeof I[x] === 'string' && I[x].trim().length > 0 && I[x].length <= 300) && ['adr', 'siret', 'med'].every(x => I[x] === undefined || str(I[x]));
        if (!ok || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(I.mail.trim()) || !/^[+0-9 ().-]{6,30}$/.test(I.tel.trim())) return J({ e: 'ident' }, 400);
        const old = r.ident || {}; r.ident = { nom: I.nom.trim(), mail: I.mail.trim(), tel: I.tel.trim(), adr: I.adr !== undefined ? I.adr.trim() : (old.adr || ''), siret: I.siret !== undefined ? I.siret.trim() : (old.siret || ''), med: I.med !== undefined ? I.med.trim() : (old.med || '') }; }
    }
    if (b.athl !== undefined) { const n = Number(b.athl); if (!Number.isInteger(n) || n < 0 || n > 200) return J({ e: 'athl' }, 400); if (n) r.athl = n; else delete r.athl; }
    if (b.parc !== undefined) { if (b.parc !== 'ancien' && b.parc !== 'nouveau') return J({ e: 'parcours' }, 400); r.parc = b.parc; }
    if (typeof b.autonomie === 'boolean') r.autonomie = b.autonomie;
    if (b.todo !== undefined) { /* 5.12.209 : test demandé à un coach accompagné (un à la fois, avec un mot) */
      if (r.offre === 'athlete' || r.par) return J({ e: 'todo' }, 400);
      if (b.todo === null) delete r.todo;
      else {
        const t = b.todo;
        if (!t || typeof t !== 'object' || typeof t.id !== 'string' || !/^[A-Za-z0-9_.-]{1,60}$/.test(t.id)) return J({ e: 'todo' }, 400);
        r.todo = { id: t.id, m: typeof t.m === 'string' ? t.m.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, 300) : '', at: Date.now() };
        if (Array.isArray(r.tests) && !r.tests.includes(t.id)) r.tests = r.tests.concat([t.id]);
      }
    }
    if (typeof b.csp === 'boolean') r.csp = b.csp; /* 5.12.206 : parcours coach sportif ouvert à un coach accompagné */
    if (b.skReset === true) r.sk = null;
    if (typeof b.mineur === 'boolean' && r.offre === 'athlete' && (r.mineur === true) !== b.mineur) { r.mineur = b.mineur; r.cgu = null; }
    if (b.fiche !== undefined) { if (typeof b.fiche !== 'string' || !/^[a-z0-9-]{0,50}$/.test(b.fiche)) return J({ e: 'fiche' }, 400); r.fiche = b.fiche || null; r.ficheAt = Date.now(); }
    if (b.tests !== undefined) {
      const t = testsOf(b); if (t === undefined) return J({ e: 'tests' }, 400);
      /* suivi mensuel : date d'ouverture de chaque test nouvellement débloqué (page « Mon mois » de l'athlète) */
      if (r.offre === 'athlete' && Array.isArray(t)) { const av = Array.isArray(r.tests) ? r.tests : [], d = Object.assign({}, r.deb || {}); t.forEach(id => { if (!av.includes(id) || !d[id]) d[id] = Date.now(); }); r.deb = d; }
      r.tests = t;
    }
    /* protocole en autonomie : pq = nouveau protocole (démarré à l'étape 1), pqAct = 'go' (étape suivante), 'pause', 'reprise', 'stop' */
    if (b.pq !== undefined) {
      if (r.offre !== 'athlete') return J({ e: 'pq' }, 400);
      if (b.pq === null) delete r.pq;
      else { const q = pqOf(b.pq); if (!q) return J({ e: 'pq' }, 400); r.pq = Object.assign(q, { i: 0, st: 'run', deb: Date.now() }); pqApply(r, Date.now()); }
    }
    if (b.pqAct !== undefined) {
      const q = r.pq, now = Date.now(); if (!q) return J({ e: 'pq' }, 400);
      if (b.pqAct === 'go') { q.al = 0; pqAdvance(r, now); }
      else if (b.pqAct === 'pause') { q.st0 = q.st; q.st = 'pause'; }
      else if (b.pqAct === 'reprise') { q.al = 0; const st = q.steps[q.i]; q.st = q.st0 && q.st0 !== 'pause' ? q.st0 : 'run'; delete q.st0; if (q.st === 'run' && st && st.t && !(r.af && r.af.t && r.af.t.id === st.t)) pqApply(r, now); pqTick(r, now); }
      else if (b.pqAct === 'stop') delete r.pq;
      else return J({ e: 'pq' }, 400);
    }
    if (b.af !== undefined) {
      if (r.offre !== 'athlete') return J({ e: 'af' }, 400);
      const af = afOf(b.af, r.af); if (af === undefined) return J({ e: 'af' }, 400);
      if (scope && af && (af.c.some(c => !COACH_CARN.includes(c.id)) || af.x.some(x => x.k === 'fiche' && COACH_NOFICHE.includes(x.id)))) return J({ e: 'af' }, 400);
      /* les tests servis découlent du « à faire » : le suivi de la semaine et le seul test en cours */
      const t = (r.par ? [] : AF_SUIVI).concat(af && af.t ? [af.t.id] : []), d = Object.assign({}, r.deb || {});
      if (af && af.t && !(r.af && r.af.t && r.af.t.id === af.t.id)) d[af.t.id] = af.t.at;
      r.deb = d; r.tests = t; if (af) r.af = af; else delete r.af;
    }
    if (b.bilan !== undefined) { if (b.bilan === null || b.bilan === '') delete r.bilan; else if (typeof b.bilan === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.bilan)) r.bilan = b.bilan; else return J({ e: 'bilan' }, 400); }
    if (b.bilanH !== undefined) { if (b.bilanH === null || b.bilanH === '') delete r.bilanH; else if (typeof b.bilanH === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(b.bilanH)) r.bilanH = b.bilanH; else return J({ e: 'bilanH' }, 400); }
    if (b.tele !== undefined) { if (b.tele === null || b.tele === '') delete r.tele; else if (typeof b.tele === 'string' && /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/.test(b.tele)) r.tele = b.tele; else return J({ e: 'tele' }, 400); }
    if (b.note !== undefined) { if (b.note === null || b.note === '') delete r.note; else if (typeof b.note === 'string' && b.note.length <= 600) r.note = b.note.trim(); else return J({ e: 'note' }, 400); }
    if (b.pinReset === true) { delete r.pinH; delete r.pinS; delete r.pinF; }
    if (typeof b.hors === 'boolean') { if (b.hors) r.hors = true; else delete r.hors; }
    if (b.envoi === true) r.envoi = Date.now(); else if (b.envoi === false) delete r.envoi;
    if (b.mail !== undefined) { const m = mailOf(b.mail); if (!m) return J({ e: 'mail' }, 400); r.mail = m; }
    if (b.nom !== undefined) { const n = clean(b.nom); if (!n) return J({ e: 'champs' }, 400); r.nom = n; }
    if (b.exp === null || b.jours !== undefined || b.exp !== undefined) { const e = expOf(b); if (e === undefined) return J({ e: 'exp' }, 400); r.exp = e; }
    await env.BOX.put(KEY(b.k), JSON.stringify(r));
    { const o = Object.assign({ k: b.k }, r, { pin: !!r.pinH }); delete o.pinH; delete o.pinS; return J({ ok: 1, item: o }); }
  }
  return J({ e: 'act' }, 400);
}
