/* Régressions des parcours de récupération, de relève et de saisie. */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const chrome = process.env.CHROMIUM;
const fixture = {
  cur: 'ath1',
  players: {
    ath1: { updated: Date.now(), data: { 'f-nom': 'Camille Démo', 'f-sport': 'basket', __envois: ['test-box', 'ok-box'].map(id => ({ id, rt: 'token', k: 'key', t: 'checkup', at: '2026-11-12', exp: Date.now() + 86400000, st: 'attente' })) } },
    ath2: { updated: Date.now(), data: { 'f-nom': 'Alex Démo', 'f-sport': 'tennis' } }
  }, alias: {}, meta: {}
};

(async () => {
  const server = http.createServer((req, res) => {
    let file = path.join(root, 'public', new URL(req.url, 'http://localhost').pathname);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
    const ext = path.extname(file);
    res.setHeader('Content-Type', ext === '.js' ? 'application/javascript' : ext === '.css' ? 'text/css' : ext === '.webp' ? 'image/webp' : 'text/html');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ headless: true, executablePath: chrome || undefined });
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await ctx.addInitScript(db => { localStorage.setItem('adnwin_welcome', '1'); localStorage.setItem('adnwin_db_v2', JSON.stringify(db)); localStorage.setItem('adnwin_usage', JSON.stringify({ 'test : checkup': { n: 9, last: '2026-01-01' }, 'test : stai': { n: 1, last: '2026-11-12' } })); }, fixture);
    await ctx.route('**/api/box/**', route => route.fulfill({ status: 503, body: '{}' }));
    const page = await ctx.newPage();
    page.on('dialog', dialog => dialog.accept());
    await page.goto(origin);
    await page.waitForFunction(() => window.ADNIDB?.ok && typeof window.inboxOpen === 'function');
    await page.evaluate(() => window.inboxOpen());
    await page.locator('#ib-poll').click();
    await page.getByText('Vérification impossible', { exact: false }).waitFor();
    console.log('OK relève HTTP 503 signalée');
    await ctx.route('**/api/box/**', route => route.request().url().includes('ok-box') ? route.fulfill({ status: 200, contentType: 'application/json', body: '{"s":"attente"}' }) : route.fulfill({ status: 503, body: '{}' }));
    await page.locator('#ib-poll').click();
    await page.getByText('Vérification partielle', { exact: false }).waitFor();
    console.log('OK relève partielle signalée');
    await page.locator('#ib-close').click();

    await page.evaluate(() => location.hash = '#/tests'); await page.waitForTimeout(450);
    await page.locator('#tm-q').fill('anxiete');
    assert.match(await page.locator('#tm-search-status').innerText(), /^[1-9]\d* tests? trouv/);
    console.log('OK recherche sans accents');
    await page.locator('#tm-q').fill('');
    assert.equal(await page.locator('.card').filter({ hasText: 'Favoris et tests récents' }).locator('[data-new]').first().getAttribute('data-new'), 'stai');
    console.log('OK tests récents classés avant les plus fréquents');
    await page.locator('#tm-q').fill('check-up');
    await page.locator('[data-new="checkup"]:visible').first().click();
    await page.waitForTimeout(250);
    /* 5.12.54 : une passation vide est retirée à l'affichage de la liste ; il faut une réponse pour qu'elle reste */
    await page.locator('textarea[data-text]').first().fill('Réponse de test');
    await page.waitForTimeout(400);
    const sid = await page.evaluate(async () => JSON.parse(await ADNIDB.get('db')).players.ath1.data.__tests.checkup.at(-1).id);
    await page.evaluate(() => location.hash = '#/tests'); await page.waitForTimeout(450);
    /* 5.12.143 : les passations sont rangées dans la carte repliée de leur test (thèmes repliables) : on déplie la carte avant de supprimer */
    await page.locator('[data-del^="checkup|"]').first().evaluate(b => { for (let p = b; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true; });
    await page.locator('[data-del^="checkup|"]').first().click();
    await page.reload();
    await page.locator('#tmDeleteUndo button').waitFor({ state: 'visible' });
    await page.locator('#tmDeleteUndo button').click();
    await page.waitForTimeout(250);
    assert(await page.evaluate(async id => JSON.parse(await ADNIDB.get('db')).players.ath1.data.__tests.checkup.some(s => s.id === id && !s.deleted), sid));
    console.log('OK passation restaurée après rechargement');

    await page.evaluate(() => location.hash = '#/joueurs'); await page.waitForTimeout(450);
    await page.locator('.person-actions summary').first().click();
    await page.locator('.person-actions[open] button[data-del]').first().click();
    await page.reload();
    await page.locator('#deletedUndoButton').waitFor({ state: 'visible' });
    await page.locator('#deletedUndoButton').click();
    await page.getByText('Dossier restauré.').waitFor();
    console.log('OK dossier restauré après rechargement');

    await page.waitForTimeout(250);
    const before = await page.evaluate(() => ADNIDB.get('db'));
    await page.evaluate(() => { window.adnAuto.apply({ app: 'ADN Win', version: 2, type: 'joueur', data: { 'f-nom': 'Camille Démo', 'f-sport': 'basket' } }); });
    await page.getByRole('button', { name: 'Annuler l’import' }).click();
    assert.equal(await page.evaluate(() => ADNIDB.get('db')), before);
    console.log('OK import annulé sans mutation');
    await page.locator('.person-actions summary').first().click();
    await page.locator('.person-actions[open] button[data-del]').first().click();
    await page.waitForTimeout(250);
    const removed = await page.evaluate(async () => JSON.parse(await ADNIDB.get('db')).meta.deletedUndo);
    assert(removed);
    await page.evaluate(item => {
      window.adnAuto.apply({ app: 'ADN Win', version: 2, type: 'complet', db: { players: { [item.id]: { deleted: true, updated: item.at + 1000 } }, alias: {}, meta: {} } });
    }, removed);
    await page.getByRole('button', { name: 'Fusionner' }).click();
    await page.waitForTimeout(300);
    await page.reload();
    assert.equal(await page.locator('#deletedUndoButton:visible').count(), 0);
    assert((await page.evaluate(async id => JSON.parse(await ADNIDB.get('db')).players[id].deleted, removed.id)));
    console.log('OK une suppression plus récente reçue par fusion reste supprimée');
    await ctx.close();
    const single = await browser.newContext({ serviceWorkers: 'block' });
    await single.addInitScript(db => { localStorage.setItem('adnwin_welcome', '1'); localStorage.setItem('adnwin_db_v2', JSON.stringify(db)); }, {
      cur: 'only', players: { only: { updated: Date.now(), data: { 'f-nom': 'Seul dossier', 'f-sport': 'tennis' } } }, alias: {}, meta: {}
    });
    const one = await single.newPage();
    one.on('dialog', dialog => dialog.accept());
    await one.goto(origin);
    await one.waitForFunction(() => window.ADNIDB?.ok);
    await one.evaluate(() => location.hash = '#/joueurs');
    await one.locator('#v-joueurs').waitFor({ state: 'visible' });
    await one.locator('.person-actions summary').first().click();
    await one.locator('.person-actions[open] button[data-del]').first().click();
    await one.locator('#deletedUndoButton').click();
    await one.waitForTimeout(250);
    const restored = await one.evaluate(async () => JSON.parse(await ADNIDB.get('db')).players);
    assert.equal(Object.values(restored).filter(p => !p.deleted).length, 1);
    console.log('OK dernier dossier restauré sans dossier vide ajouté');
    await single.close();
    await require('./user-journeys.cjs')(browser, origin);
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
