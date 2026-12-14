/* Régressions sauvegarde / import / hors-ligne, sans dépendance. node tools/backup.test.js */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const root = path.join(__dirname, '..');
const base = fs.readFileSync(path.join(root, 'src/core/backup/runtime/controller.js'), 'utf8');
function section(start, end) { return base.slice(base.indexOf(start), base.indexOf(end, base.indexOf(start))); }
function context(extra = {}) { const c = { Promise, console, document: { querySelector: () => null }, crypto: webcrypto, Uint8Array, ...extra }; c.window = c; return vm.createContext(c); }
let checks = 0;
function check(value, message) { assert.ok(value, message); checks++; }
function deferred() { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; }

async function exportsTest() {
  for (const encrypted of [false, true]) {
    for (const result of ['ok', 'annule', 'dl', 'erreur']) {
      const pending = deferred(), fields = { '#bk-pass': { value: encrypted ? 'phrase-de-test' : '' }, '#bk-pass2': { value: encrypted ? 'phrase-de-test' : '' } };
      let saved = 0, message = '', started = false;
      const c = context({ $: s => fields[s], askConfirm: async () => true, stripEnvoiKeys: x => x,
        download: () => { started = true; return pending.promise; }, toolMsg: t => { message = t; },
        cryptoOk: () => true, encryptJSON: async o => ({ chiffre: o }) });
      vm.runInContext(section('  function exportFile(', '  /* Documents HTML de séance'), c);
      const done = c.exportFile({ app: 'ADN Win' }, 'test.json', 'Sauvegarde réussie.', () => saved++);
      for (let i = 0; i < 8 && !started; i++) await Promise.resolve();
      check(started && saved === 0, 'aucune confirmation avant la fin de l’enregistrement');
      if (result === 'erreur') pending.reject(new Error('disque plein')); else pending.resolve(result);
      await done;
      check(saved === (result === 'ok' ? 1 : 0), 'seul un enregistrement confirmé actualise la sauvegarde');
      check(result === 'ok' ? /réussie/.test(message) : result === 'annule' ? /annulé/.test(message) : result === 'dl' ? /Téléchargement lancé/.test(message) : /impossible/.test(message), 'message fidèle au résultat');
      if (encrypted && result !== 'ok') check(fields['#bk-pass'].value === 'phrase-de-test', 'phrase conservée pour réessayer');
    }
  }
  for (const mode of ['encrypted', 'plain']) {
    let saved = false, focused = false;
    const fields = { '#bk-pass': { value: mode === 'plain' ? 'ancienne-phrase' : '', focus: () => { focused = true; } }, '#bk-pass2': { value: 'ancienne-phrase' } };
    const c = context({ $: s => fields[s], document: { querySelector: () => ({ value: mode }) },
      askConfirm: async () => true, stripEnvoiKeys: x => x, download: async () => { saved = true; return 'ok'; }, toolMsg: () => {} });
    vm.runInContext(section('  function exportFile(', '  /* Documents HTML de séance'), c);
    await c.exportFile({ app: 'ADN Win' }, 'test.json', 'Exporté.');
    check(mode === 'encrypted' ? focused && !saved : saved, 'choix de protection respecté même avec une ancienne phrase saisie');
  }
  let exported = false, message = '';
  const c = context({ ADNIDB: { docsFor: async () => { throw new Error('document absent'); } }, toolMsg: t => { message = t; } });
  vm.runInContext(section('  function withDocs(', "  $('#bExport').onclick"), c);
  await c.withDocs([{}], () => { exported = true; });
  check(!exported && /interrompu/.test(message), 'pas d’export partiel si un document est illisible');
}

async function importTest() {
  const calls = [], msg = { textContent: '' };
  let confirmImport = false, failCopy = false, failDocs = false, failFlush = false;
  const c = context({
    $: () => msg, toolMsg: t => { msg.textContent = t; },
    ADNIDB: { docsIn: async () => { calls.push('docs'); if (failDocs) throw new Error('quota'); } },
    safetyCopy: async () => { calls.push('copie'); if (failCopy) throw new Error('quota'); },
    DB: { previewAll: () => ({ changes: [], same: 0 }), meta: () => 0,
      flush: async () => { calls.push('flush'); }, failing: () => failFlush },
    askConfirm: async () => confirmImport, impDataSafe: () => true,
    applyDb: () => { calls.push('fusion'); msg.textContent = 'Sauvegarde fusionnée'; }, esc: x => x
  });
  vm.runInContext(section('  function commitImport(', '  /* Un fichier de sauvegarde'), c);
  vm.runInContext("var IMP_ID=/^[A-Za-z0-9_-]{1,64}$/;\n" + section('  function applyImport(', '  function openEncrypted('), c);
  const fixture = () => ({ app: 'ADN Win', db: { players: { j1: { data: {} } } }, docs: {} });
  await c.applyImport(fixture());
  check(calls.length === 0, 'annuler la fusion ne fait aucune écriture');
  confirmImport = true;
  await c.applyImport(fixture());
  check(calls.join(',') === 'copie,docs,fusion,flush', 'copie et documents terminés avant fusion');
  calls.length = 0; failCopy = true;
  await c.applyImport(fixture());
  check(calls.join(',') === 'copie' && /interrompu/.test(msg.textContent), 'échec de la copie bloque l’import');
  calls.length = 0; failCopy = false; failDocs = true;
  await c.applyImport(fixture());
  check(calls.join(',') === 'copie,docs' && /interrompu/.test(msg.textContent), 'échec des documents bloque la fusion');
  calls.length = 0; failDocs = false; failFlush = true;
  await c.applyImport(fixture());
  check(/interrompu/.test(msg.textContent), 'échec final de stockage ne confirme pas la fusion');
}

/* Petit stockage transactionnel pour injecter des erreurs de lecture et d’écriture. */
function storage() {
  const data = new Map();
  const state = { data, failRead: false, failWrite: false };
  state.transaction = () => {
    const writes = [], tx = { error: null }, st = {
      get(key) {
        const q = {};
        queueMicrotask(() => { if (state.failRead) { q.error = new Error('lecture'); q.onerror(); } else { q.result = data.get(key); q.onsuccess(); } });
        return q;
      },
      add(value, key) { writes.push([key, value]); }
    };
    let aborted = false;
    tx.objectStore = () => st;
    tx.abort = () => { aborted = true; queueMicrotask(() => tx.onabort && tx.onabort()); };
    setImmediate(() => {
      if (aborted) return;
      if (state.failWrite || writes.some(([k]) => data.has(k))) { tx.error = new Error('écriture'); if (tx.onabort) tx.onabort(); return; }
      writes.forEach(([k, v]) => data.set(k, v));
      if (tx.oncomplete) tx.oncomplete();
    });
    return tx;
  };
  return state;
}

async function documentsTest() {
  const c = context();
  vm.runInContext(fs.readFileSync(path.join(root, 'src/core/storage/indexed-db.js'), 'utf8'), c);
  const a = c.ADNIDB, db = storage(); a.db = db;
  const fixture = () => ({ __prepa: { doc: { id: 'old', name: 'préparation' } }, __seances: [{ crDoc: { id: 'cr', name: 'compte rendu' } }] });
  db.data.set('doc-old', 'version locale'); db.data.set('doc-cr', 'compte rendu local');
  const docs = await a.docsFor([fixture()]);
  check(docs.old === 'version locale' && docs.cr === 'compte rendu local', 'tous les documents sont exportés');
  db.failRead = true;
  await assert.rejects(a.docsFor([fixture()])); checks++;
  db.failRead = false; db.data.delete('doc-cr');
  await assert.rejects(a.docsFor([fixture()]), /manquant/); checks++;
  let incoming = fixture();
  await assert.rejects(a.docsIn({ old: 'nouvelle version' }, [incoming]), /manquant/); checks++;
  check(db.data.size === 1 && incoming.__prepa.doc.id === 'old', 'document manquant : aucune écriture ou nouvelle référence');
  db.failWrite = true;
  await assert.rejects(a.docsIn({ old: 'nouvelle version', cr: 'nouveau CR' }, [incoming])); checks++;
  check(db.data.size === 1 && incoming.__prepa.doc.id === 'old', 'échec de transaction : aucune référence modifiée');
  db.failWrite = false;
  check(await a.docsIn({ old: 'nouvelle version', cr: 'nouveau CR' }, [incoming]) === 2, 'les deux documents sont importés');
  check(incoming.__prepa.doc.id !== 'old' && db.data.get('doc-old') === 'version locale', 'la version locale est préservée');
  check(db.data.get('doc-' + incoming.__prepa.doc.id) === 'nouvelle version', 'la nouvelle référence ouvre la version importée');
  a.db = null;
  await assert.rejects(a.docsFor([fixture()]), /indisponible/); checks++;
  incoming = fixture();
  await a.docsIn({ old: '', cr: 'nouveau CR' }, [incoming]);
  check(!incoming.__prepa.doc && incoming.__prepa.html === '' && incoming.__seances[0].crHtml === 'nouveau CR', 'repli localStorage complet, même pour un document vide');
}

async function workerTest() {
  for (const failure of ['réseau', 'http', 'cache', null]) {
    const events = {}, deleted = [], written = [];
    const c = context({ self: { addEventListener: (n, cb) => { events[n] = cb; }, clients: { claim: async () => {} } },
      caches: { open: async () => ({ put: async u => { if (failure === 'cache') throw new Error('quota'); written.push(u); } }), keys: async () => ['adnwin-old'], delete: async k => { deleted.push(k); } },
      fetch: async () => { if (failure === 'réseau') throw new Error('hors ligne'); return { ok: failure !== 'http', redirected: false }; }
    });
    vm.runInContext(fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8'), c);
    let install;
    events.install({ waitUntil: p => { install = p; } });
    if (failure) {
      await assert.rejects(install); checks++;
      check(deleted.length === 0, 'installation échouée : ancien cache conservé');
    } else {
      await install;
      check(written.includes('./') && written.includes('./respi/'), 'pages essentielles mises en cache');
      let activate; events.activate({ waitUntil: p => { activate = p; } }); await activate;
      check(deleted.includes('adnwin-old'), 'nettoyage après installation réussie');
    }
  }
}

(async () => {
  await exportsTest(); await importTest(); await documentsTest(); await workerTest();
  console.log('OK : ' + checks + ' vérifications sauvegarde / import / hors-ligne.');
})().catch(e => { console.error(e); process.exitCode = 1; });
