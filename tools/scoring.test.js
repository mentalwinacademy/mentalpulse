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
function eq(a, b, msg) { ok(a === b, msg + ' (attendu ' + JSON.stringify(b) + ', obtenu ' + JSON.stringify(a) + ')'); }
function resolve(id, sp) { return TM.resolve(TM.tests[id], { majeur: true }, sp); }
function answerAll(test, valueOf) {
  const answers = {};
  TM.items(test).forEach(i => { answers[i.id] = { score: typeof valueOf === 'function' ? valueOf(i) : valueOf }; });
  return { answers, majeur: true };
}
function analyze(id, sp, valueOf) {
  const t = resolve(id, sp);
  return { t, a: TM.analyze(t, answerAll(t, valueOf)) };
}
function cardOf(a) { const x = a.insights.filter(i => i.card)[0]; return x ? x.card : null; }

/* ---- Le chargement ---- */
ok(TM.order.length >= 70, 'au moins 70 questionnaires chargés (obtenu ' + TM.order.length + ')');
ok(Object.keys(TM.tests).length === TM.order.length, 'TM.tests et TM.order sont cohérents');
ok(typeof tmUnitsCR === 'function', 'helpers du résultat et du compte rendu exposés');

/* ---- Alertes praticien : présentes et visibles, masquées pour l\'athlète suivi ---- */
{
  const { t, a } = analyze('phq9', 'cabinet', 3);
  eq(cardOf(a) && cardOf(a).value, 27, 'PHQ-9 : total 27 sur 27 avec toutes les notes à 3');
  ok(a.alerts.length >= 2, 'PHQ-9 : alerte item 9 + alerte de score élevé');
  // Le rendu natif et la confidentialité des alertes sont vérifiés dans architecture.test.ts.
  const zero = analyze('phq9', 'cabinet', 0).a;
  eq(zero.alerts.length, 0, 'PHQ-9 : aucune alerte quand tout est à 0');
}

/* ---- Scores à total et transformations ---- */
{
  const { a } = analyze('who5', 'cabinet', 5);
  eq(cardOf(a) && cardOf(a).value, 100, 'WHO-5 : total ×4 = 100');
  const audit = resolve('audit', 'cabinet');
  const answers = {};
  TM.items(audit).forEach(i => { answers[i.id] = { score: 0 }; });
  answers.u9 = { score: 2 }; answers.u10 = { score: 2 };
  const aa = TM.analyze(audit, { answers, majeur: true });
  eq(cardOf(aa) && cardOf(aa).value, 8, 'AUDIT : items 9 et 10 comptés ×2 (total 8)');
}

/* ---- Items inversés : la note sur 10 est retournée ---- */
{
  let done = false;
  for (const tid of TM.order) {
    const t = resolve(tid, 'basket');
    const inv = TM.items(t).filter(i => i.inverted && !i.unscored)[0];
    if (!inv) continue;
    const answers = {}; TM.items(t).forEach(i => { answers[i.id] = { score: TM.scaleOf(t, i).min }; });
    const a = TM.analyze(t, { answers, majeur: true });
    const it = a.byId[inv.id];
    eq(it.norm, 10, 'item inversé ' + tid + '/' + inv.id + ' : note minimale = 10/10');
    done = true;
    break;
  }
  ok(done, 'au moins un questionnaire avec un item inversé');
}

/* ---- Répartition en 3 parts (confiance) ---- */
{
  const t = resolve('confiance', 'basket');
  const answers = {}; TM.items(t).forEach(i => { answers[i.id] = { score: 50, parts: [30, 50, 20] }; });
  const a = TM.analyze(t, { answers, majeur: true });
  eq(TM.items(t).filter(i => i.split).every(i => a.byId[i.id].norm === 5), true, 'confiance : 50 % = 5/10');
  const bad = {}; TM.items(t).forEach(i => { bad[i.id] = { score: null, parts: [30, 50, 19] }; });
  const b = TM.analyze(t, { answers: bad, majeur: true });
  eq(TM.items(t).filter(i => i.split).every(i => b.byId[i.id].norm === null), true, 'confiance : total 99 % = pas de note');
}

/* ---- Dimensions : moyenne globale et notes par dimension ---- */
{
  const t = resolve('habiletes', 'basket');
  const a = TM.analyze(t, answerAll(t, i => TM.scaleOf(t, i).max));
  ok(a.sections.length >= 6, 'habiletes : dimensions calculées');
  ok(a.sections.every(s => s.mean !== null), 'habiletes : chaque dimension a une note quand tout est répondu');
}

/* ---- Réponses partielles : pas de moyenne globale trompeuse ---- */
{
  const t = resolve('checkup', 'basket');
  const one = {}; one[TM.items(t)[0].id] = { score: 10 };
  eq(TM.analyze(t, { answers: one, majeur: true }).globalMean, null, 'checkup : une seule réponse ne donne pas de moyenne globale');
  const all = analyze('checkup', 'basket', 10).a;
  ok(all.globalMean !== null, 'checkup : passation complète = moyenne globale calculée');
}

/* ---- Sections noCR exclues du compte rendu remis à la personne ---- */
{
  const { t, a } = analyze('projet', 'basket', 10);
  ok(tmUnitsCR(t, a).some(u => u.id === 'famille') === false, 'projet : la section famille (noCR) est exclue du compte rendu');
  ok(TM.items(t).length > 0 && tmUnitsCR(t, a).length === a.sections.filter(s => s.mean != null).length - 1, 'projet : toutes les autres sections restent');
}

/* ---- Variante par sport : résolution avec le sport de l\'athlète ---- */
{
  const foot = TM.items(TM.resolve(TM.tests.blessure, {}, 'foot'));
  const tennis = TM.items(TM.resolve(TM.tests.blessure, {}, 'tennis'));
  ok(foot.length !== tennis.length, 'blessure : le nombre d\'items dépend du sport résolu');
}

/* ---- Linter des questionnaires (typos silencieuses) ---- */
{
  const ids = new Set();
  TM.order.forEach(tid => {
    const t = TM.tests[tid];
    ok(!ids.has(tid), 'identifiant de test unique : ' + tid); ids.add(tid);
    const items = t.sections.reduce((a, s) => a.concat(s.items), []);
    const testScale = t.scale || { min: 0, max: 10 };
    ok(testScale.min < testScale.max, tid + ' : échelle du test incohérente');
    const seen = new Set();
    items.forEach(it => {
      ok(!seen.has(it.id), tid + ' : item en double ' + it.id); seen.add(it.id);
      if (it.scale) ok(it.scale.min < it.scale.max, tid + '/' + it.id + ' : échelle incohérente');
      if (t.dimensions && it.dim) ok(t.dimensions.some(d => d.id === it.dim), tid + '/' + it.id + ' : dimension inconnue ' + it.dim);
      if (it.split && it.split.length !== 3) ok(false, tid + '/' + it.id + ' : split doit avoir 3 parts');
    });
    if (t.dimensions) t.dimensions.forEach(d => ok(typeof d.id === 'string' && d.id, tid + ' : dimension sans id'));
    if (t.modes) t.modes.forEach(m => m.items.forEach(id => ok(seen.has(id), tid + ' : version ' + m.id + ' référence un item inconnu ' + id)));
    [...(t.only || []), ...(t.not || [])].forEach(k => ok(!!SPORTS[k] || ['cabinet', 'coach', 'retire'].includes(k) || Object.keys(SPORTS).some(s => SPORTS[s].fam === k), tid + ' : sport/famille inconnu ' + k));
    [...(t.only || []), ...(t.not || [])].forEach(k => ok(!!SPORTS[k] || ['cabinet', 'coach', 'retire'].includes(k) || Object.keys(SPORTS).some(s => SPORTS[s].fam === k), tid + ' : sport/famille inconnu ' + k));
  });
}

/* ---- Coach sportif : alertes praticien des questionnaires récents (réponse sensible à 5, le reste neutre à 3) ---- */
{
  const cas = [['parentssport', 'pp13'], ['cadresport', 'sk9'], ['autonomiesport', 'au23'], ['groupesport', 'g2']];
  for (const [tid, code] of cas) {
    const t = resolve(tid, 'coach');
    const neutre = {}; TM.items(t).forEach(i => { neutre[i.id] = { score: TM.scaleOf(t, i).min }; });
    const base = TM.analyze(t, { answers: neutre, majeur: true }).alerts.length;
    const it = TM.items(t).filter(i => i.id === code || i.code === code)[0];
    ok(!!it, tid + ' : item ' + code + ' présent');
    if (!it) continue;
    const forte = Object.assign({}, neutre); forte[it.id] = { score: TM.scaleOf(t, it).max };
    const av = TM.analyze(t, { answers: forte, majeur: true }).alerts.length;
    ok(av > base, tid + ' : l\'item ' + code + ' à son maximum déclenche une alerte (' + base + ' -> ' + av + ')');
  }
}

/* ---- Validation d\'une photo de fiche ---- */
ok(tmPhotoOk('data:image/jpeg;base64,AAAA') === true, 'photo JPEG data-URL acceptée');
ok(tmPhotoOk('data:image/jpeg;base64," onerror="alert(1)') === false, 'photo avec attribut injecté refusée');

console.log((fails ? 'ECHEC' : 'OK') + ' : ' + (n - fails) + ' / ' + n + ' vérifications de cotation.');
if (fails) process.exit(1);
