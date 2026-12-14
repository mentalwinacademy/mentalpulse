/* Cohérence ATH_IDS (serveur / appli) et fusion de dossiers (fuse, mergePlayers). node tools/consistency.test.js */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
let checks = 0; const check = (ok, m) => { assert.ok(ok, m); checks++; };
const grab = (file, re) => { const m = fs.readFileSync(file, 'utf8').match(re); assert.ok(m, 'ATH_IDS introuvable dans ' + file); return vm.runInNewContext('(' + m[1] + ')'); };
const A = grab('functions/api/sup/[op].js', /const ATH_IDS = (\[[^\]]*\])/), B = grab('src/portals/administration/legacy/practitioner-access.js', /var ATH_IDS=(\[[^\]]*\])/);
check(JSON.stringify(A) === JSON.stringify(B), 'ATH_IDS identiques côté serveur et côté appli');

const src = fs.readFileSync('src/core/storage/practitioner-db.js', 'utf8');
const ctx = { window: { }, document: { addEventListener() {}, getElementById: () => null, visibilityState: 'visible' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, console, setTimeout: () => 0, clearTimeout() {}, Promise, JSON, Date, Math, Object, Array, String };
ctx.addEventListener = () => {}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(src.slice(0, src.indexOf('  var store={};')) + '\nthis.DB=DB;', ctx);
const DB = ctx.DB; DB.load();
const mk = (d) => DB.create(d);
// type : athlète / client cabinet ne se fusionnent pas
const ath = mk({ 'f-nom': 'Alex', 'f-sport': 'basket' }), cab = mk({ 'f-nom': 'Alex', 'f-sport': 'cabinet' }), par = mk({ 'f-nom': 'Parent d\'Alex', __role: 'parent' }), ath2 = mk({ 'f-nom': 'Alex bis', 'f-sport': 'basket' });
check(DB.mergePlayers(cab, ath) === false, 'cabinet vers athlète refusé');
check(DB.mergePlayers(par, ath) === false, 'parent vers athlète refusé');
check(DB.mergePlayers(ath2, ath) === true, 'deux athlètes se fusionnent');
// fuse : objets datés, historique, mois
const all = (o) => DB.mergeAll({ players: { x1: { updated: 2, data: { 'f-nom': 'Zoe', 'f-sport': 'golf', __compet: { date: 'A', upd: '2026-11-01' }, __hist: [{ date: '1', min: 5 }], __mois: { a: 1 } } } } });
all(); const id = DB.list().filter(p => p.name === 'Zoe')[0].id;
DB.select(id);
const r = DB.mergeAll({ players: { [id]: { updated: 1, data: { 'f-nom': 'Zoe', 'f-sport': 'golf', __compet: { date: 'B', upd: '2026-12-01' }, __hist: [{ date: '1', min: 5 }, { date: '2', min: 7 }], __mois: { a: 5, b: 2 } } } } });
const d = DB.peek().players[id].data;
check(d.__compet.date === 'B', 'objet daté le plus récent gagne même si le dossier entrant est plus ancien');
check(d.__hist.length === 2, 'historique réuni sans doublon');
check(d.__mois.a === 5 && d.__mois.b === 2, 'mois : plus récent par clé');
console.log('consistency.test.js : ' + checks + ' contrôles OK');
