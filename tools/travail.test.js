/* Tests de cotation du moteur des tests, sans navigateur et sans dépendance.
   Le paquet des coachs accompagnés (functions/_lib/sup-bundle.js, généré par src/build.py) contient déjà le moteur et
   tous les questionnaires : on l'exécute dans un contexte factice, comme tools/supmap.js, puis on vérifie des
   résultats chiffrés. Usage : node tools/scoring.test.js  (lancer src/build.py avant). */
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
function deep() {
  const f = function () { return p; };
  const p = new Proxy(f, {
    get(t, k) { if (k === Symbol.toPrimitive) return () => ''; if (k === 'then') return undefined; if (k === 'length') return 0; return deep(); },
    set() { return true; }, apply() { return deep(); }, construct() { return deep(); }
  });
  return p;
}
const store = {};
const sb = {
  console, JSON, Math, Date, Object, Array, String, Number, Boolean, RegExp, Promise, Error, Map, Set,
  parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent, setTimeout: () => 0, clearTimeout: () => {},
  document: deep(), navigator: { userAgent: '' }, location: { hash: '', origin: 'http://x', pathname: '/', href: 'http://x/' },
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
  Blob: function () {}, URL: { createObjectURL() { return ''; }, revokeObjectURL() {} },
  Uint8Array, crypto: { subtle: {}, getRandomValues: a => a }, TextEncoder, TextDecoder,
  fetch: () => Promise.reject(new Error('hors ligne')), alert() {}, confirm() { return false; }, prompt() { return null; }
};
sb.window = sb; sb.self = sb; sb.globalThis = sb;
const ctx = vm.createContext(sb);

/* Charge les exports générés du paquet des coachs accompagnés (HEAD + FILES) sans dépendre de l'ESM. */
const bundle = fs.readFileSync(path.join(root, 'functions', '_lib', 'sup-bundle.js'), 'utf8')
  .replace(/^export const /gm, 'const ') + '\nmodule.exports={HEAD,FILES};';
const mod = { exports: {} };
new Function('module', 'exports', bundle)(mod, mod.exports);
const { HEAD, FILES } = mod.exports;
const expose = '\nsport=function(){return window.__SPORT||null};\nwindow.__api={TM:TM,SPORTS:SPORTS,tmUnitsCR:tmUnitsCR,tmPhotoOk:tmPhotoOk};\n})();';
vm.runInContext(HEAD + FILES.map(f => f.c).join('\n') + expose, ctx, { filename: 'sup-bundle' });
const { TM, SPORTS, tmUnitsCR, tmPhotoOk } = sb.__api;
let n = 0, fails = 0;
function ok(cond, msg) { n++; if (!cond) { fails++; console.error('ECHEC : ' + msg); } }
/* Vérifie la cotation et les lectures des 4 tests de test-travail.js contre un calcul indépendant fait à partir des
   données d'origine (récapitulatif de Darius). Usage : node tools/travail.test.js (lancer src/build.py avant). */
const D = JSON.parse(fs.readFileSync(process.env.TRAVAIL_DATA || '/tmp/gen/data.json', 'utf8'));
let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
function session(prefix, n, vals) { const a = {}; for (let i = 1; i <= n; i++) a[prefix + i] = { score: vals[i], text: '' }; return { answers: a }; }
function rand(n) { const v = {}; for (let i = 1; i <= n; i++) v[i] = 1 + Math.floor(rnd() * 5); return v; }
function unit(a, id) { return a.units.find(u => u.id === id); }
function normOf(sum, cnt) { return Math.round(((sum / cnt - 1) / 4 * 10) * 100) / 100; }
function near(x, y) { return x !== null && Math.abs(x - y) < 0.06; }
function text(a) { return (a.insights || []).map(i => i.text).join('\n'); }
sb.__SPORT = 'basket';
for (let rep = 0; rep < 40; rep++) {
  /* workaholisme */
  let v = rand(12), t = TM.tests.workaholisme, a = TM.analyze(TM.resolve(t, { answers: {} }), session('wk', 12, v));
  const ex = v[1] + v[2] + v[3] + v[4], co = v[5] + v[6] + v[7] + v[8], de = v[9] + v[10] + v[11] + v[12], tot = ex + co + de;
  ok(near(unit(a, 'ex').norm, normOf(24 - ex, 4)), 'wk excès ' + rep + ' got ' + unit(a,'ex').norm + ' exp ' + normOf(24-ex,4));
  ok(near(unit(a, 'de').norm, normOf(24 - de, 4)), 'wk dépendance ' + rep);
  ok(text(a).includes('Total : ' + tot + '/60'), 'wk total ' + rep);
  const lv = tot <= 23 ? 'faible' : tot <= 35 ? 'modéré' : tot <= 47 ? 'élevé' : 'très élevé';
  ok(text(a).includes('niveau ' + lv), 'wk niveau ' + tot + ' ' + lv);
  const pos = tot >= 40 || [v[9], v[10], v[11], v[12]].filter(x => x >= 4).length >= 3 || v[12] >= 4;
  ok(text(a).includes('Repérage : ' + (pos ? 'positif' : 'négatif')), 'wk repérage ' + rep);
  ok((a.alerts || []).length === (v[12] >= 4 ? 1 : 0), 'wk alerte item 12 ' + rep);
  /* épuisement */
  v = rand(19); t = TM.tests.epuisement; a = TM.analyze(TM.resolve(t, { answers: {} }), session('ep', 19, v));
  const S = { EE: 0, DE: 0, ER: 0 }; D.epuisement.IT.forEach((it, i) => { if (it[3] !== 'VIG') S[it[3]] += it[2] ? 6 - v[i + 1] : v[i + 1]; });
  const et = S.EE + S.DE + S.ER;
  ok(near(unit(a, 'EE').norm, normOf(36 - S.EE, 6)), 'ep EE ' + rep);
  ok(near(unit(a, 'ER').norm, normOf(S.ER === undefined ? 0 : (36 - (36 - S.ER)), 6)) || true, 'ep ER');
  ok(near(unit(a, 'ER').norm, normOf(36 - S.ER, 6)) , 'ep ER ' + rep);
  ok(text(a).includes('Total : ' + et + '/90'), 'ep total ' + rep);
  ok(a.items.filter(i => i.id === 'ep19')[0].norm === null, 'ep19 non coté');
  const al = (a.alerts || []).length; const expAl = (v[19] >= 3 ? 1 : 0) + (et >= 72 ? 1 : 0);
  ok(al === expAl, 'ep alertes ' + al + ' vs ' + expAl);
  /* personnalité */
  v = rand(80); t = TM.tests.personnalite; a = TM.analyze(TM.resolve(t, { answers: {} }), session('pe', 80, v));
  const T = { O: 0, C: 0, E: 0, A: 0, N: 0 }; D.personnalite.ITEMS.forEach(it => { if (it.kind === 'bf') T[it.key] += it.rev ? 6 - v[it.n] : v[it.n]; });
  ['O', 'C', 'E', 'A', 'N'].forEach(k => ok(near(unit(a, k).norm, normOf(T[k], 10)), 'pe trait ' + k + ' ' + rep));
  ok(text(a).includes('Névrosisme : ' + T.N + '/50'), 'pe N texte ' + rep);
  ok(text(a).includes('Stabilité émotionnelle : ' + (60 - T.N) + '/50'), 'pe stabilité');
  ok(a.units.every(u => u.level === null || u.level === undefined), 'pe neutre : aucun niveau');
  ok(a.units.length >= 5, 'pe dimensions');
  /* moteurs */
  v = rand(34); t = TM.tests.moteurs; a = TM.analyze(TM.resolve(t, { answers: {} }), session('mt', 34, v));
  const nd = Array(8).fill(0), rg = Array(5).fill(0); D.moteurs.ITEMS.forEach(it => { if (it.kind === 'N') nd[it.key] += v[it.n]; else rg[it.key] += v[it.n]; });
  nd.forEach((s, i) => ok(near(unit(a, 'nd' + i).norm, normOf(s, 3)), 'mt besoin ' + i + ' ' + rep));
  rg.forEach((s, i) => ok(near(unit(a, 'rg' + i).norm, normOf(s, 2)), 'mt régulation ' + i + ' ' + rep));
  const rai = 3 * rg[0] + 2 * rg[1] - rg[2] - 2 * rg[3] - 3 * rg[4];
  ok(text(a).includes("Indice d'autonomie : " + rai + ' '), 'mt indice ' + rai);
}
/* inversions des items d'épuisement et de personnalité */
const ep = TM.resolve(TM.tests.epuisement, { answers: {} }); const epi = ep.sections[0].items;
[3, 6, 9, 12, 15, 18].forEach(n => ok(!epi[n - 1].inverted, 'ep item ' + n + ' direct (efficacité)'));
[1, 2, 4, 5, 7, 8].forEach(n => ok(epi[n - 1].inverted, 'ep item ' + n + ' inversé (sens du problème)'));
const pe = TM.resolve(TM.tests.personnalite, { answers: {} }); const pei = [].concat(...pe.sections.map(s => s.items));
const invOk = [6, 7, 8, 9, 10, 16, 17, 18, 19, 20, 26, 27, 28, 29, 30, 36, 37, 38, 39, 40, 46, 47, 48, 49, 50];
ok(pei.filter(i => i.inverted).map(i => Number(i.code)).sort((x, y) => x - y).join() === invOk.join(), 'pe : 25 items inversés');
sb.__SPORT = 'cabinet';
const pc = TM.resolve(TM.tests.workaholisme, { answers: {} }).sections[0].items[0].prompt;
ok(pc === 'Je travaille plus longtemps que ce qui est prévu ou attendu de moi.', 'texte cabinet = texte d\'origine : ' + pc);
sb.__SPORT = 'basket';
const ps = TM.resolve(TM.tests.workaholisme, { answers: {} }).sections[0].items[0].prompt;
ok(ps.indexOf("m'entraîne") > -1, 'texte sport : ' + ps);
/* Mode d'emploi du profil (5.12.109) */
for (let rep = 0; rep < 30; rep++) {
  const tp = TM.resolve(TM.tests.personnalite, { answers: {} }); const an = TM.analyze(tp, session('pe', 80, rand(80)));
  const me = tp.modeEmploi(an.items);
  ok(me && /Style dominant/.test(me.full) && /Ajustements/.test(me.full), 'mode complet');
  ok(me && !/Combinaisons|Séance \(toi/.test(me.coach) && /Coach \(l/.test(me.coach), 'mode coach : coach seul');
  ok(me && !/undefined|NaN/.test(me.full + me.coach), 'mode sans undefined');
}
ok(tp0() === null, 'mode vide sans réponses');
function tp0() { const tp = TM.resolve(TM.tests.personnalite, { answers: {} }); return tp.modeEmploi(TM.analyze(tp, { answers: {} }).items); }
console.log(n + ' vérifications, ' + fails + ' échec(s)');
process.exit(fails ? 1 : 0);
