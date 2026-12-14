/* Tablette 2.69 : interactions réelles, stockage local, aucun service externe. */
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), os = require('node:os'), assert = require('node:assert/strict');
let pw; try { pw = require('playwright'); } catch { pw = require(path.join(path.dirname(process.execPath), '../node_modules/playwright')); }
const ROOT = path.resolve(__dirname, '..'), OUT = process.env.ADN_TABLET_OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'adn-tablet269-'));
fs.mkdirSync(OUT, { recursive: true });
let server, browser, count = 0; const errors = [];
const fixture = { cur: 'demo', players: { demo: { updated: 1, data: { 'f-nom': 'Camille Démonstration', 'f-sport': 'golf', 'p-notes': 'Note antérieure conservée', __imagerie: [{ id: 'existing', at: '2026-10-23', intention: 'Routine à conserver' }] } } }, alias: {}, meta: {} };
function check(value, label) { assert.ok(value, label); count++; console.log('OK ' + label); }
async function enterpriseNav(p,v){if(!await p.locator('#en-navigation').isVisible())await p.locator('#en-nav-toggle').click();await p.locator('#en-navigation [data-en-nav="'+v+'"]').first().click();}
async function go(p, route) { await p.evaluate(r => location.hash = '#/' + r, route); await p.waitForTimeout(450); }
async function shot(p, name) { await p.waitForTimeout(250); await p.screenshot({ path: path.join(OUT, name + '.png') }); }
async function tap(p, selector) { const el = p.locator(selector).filter({ visible: true }).first(); await el.scrollIntoViewIfNeeded(); await el.click(); }
async function fit(p, label) { check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll('#ent .en-body')].every(e => e.scrollWidth <= e.clientWidth + 1)), 'sans débordement ' + label); }
async function saved(p) { await p.waitForFunction(() => [...document.querySelectorAll('.local-save')].some(e => e.checkVisibility() && e.dataset.saveState === 'saved')); }
(async () => {
  server = http.createServer((req, res) => {
    let f = path.join(ROOT, 'public', new URL(req.url, 'http://localhost').pathname);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.setHeader('Content-Type', f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'text/javascript' : f.endsWith('.webp') ? 'image/webp' : 'application/octet-stream'); res.end(fs.readFileSync(f));
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await pw.chromium.launch({ headless: true, ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}) });
  for (const [width, height] of [[768, 1024], [1024, 768], [1180, 820], [600, 960]]) {
    const tag = width + 'x' + height;
    const c = await browser.newContext({ viewport: { width, height }, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await c.addInitScript(f => { if (!localStorage.getItem('tablet269-seed')) { localStorage.setItem('tablet269-seed', '1'); localStorage.setItem('adnwin_db_v2', JSON.stringify(f)); } }, fixture);
    const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errors.push(e.message)); p.on('dialog', d => d.accept());
    await p.route('**/api/**', r => r.fulfill({ status: 503, body: '{}' }));
    await p.goto(origin); await p.waitForFunction(() => window.entOpen && window.imgOpen && window.emdrOpen && window.ADNIDB?.ok);
    check(await p.locator('.home-cards #goEnt').count() === 1, 'Entreprise est un espace ' + tag);
    check(await p.locator('#goEnt').evaluate(e => e.getBoundingClientRect().height >= 200), 'grande image Entreprise conservée ' + tag);
    await shot(p, tag + '-accueil');
    await go(p, 'p/lat');
    if (width >= 1000) {
      /* 5.12.32 : le menu ne se replie plus (plus de bouton #bRail), il reste visible sur tablette paysage et PC */
      check(await p.locator('#rail').isVisible() && await p.locator('#bRail').count() === 0, 'menu toujours visible ' + tag);
      check(!await p.locator('#rail .rail-dossier').first().isVisible(), 'pas de navigation Dossier en double ' + tag);
      check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'pas de défilement horizontal avec le menu ' + tag);
    }
    check(await p.locator('#p-lat .lat-instructions details').first().evaluate(e => e.getBoundingClientRect().height < e.querySelector('summary').getBoundingClientRect().height + 5), 'accordéon fermé sans étirement ' + tag);
    check(await p.locator('#eye-grid .segc').evaluateAll(es => es.every(e => /essai [123]/.test(e.getAttribute('aria-label')))), 'essais nommés ' + tag);
    check(await p.locator('#eye-grid .segc button').evaluateAll(es => es.every(e => ['Droite', 'Gauche', 'Hésitation'].includes(e.getAttribute('aria-label')) && e.getBoundingClientRect().height >= 44 && e.getBoundingClientRect().width >= 44)), 'réponses accessibles et tactiles ' + tag);
    await tap(p, '#t-dolman-1 + .segc [data-v=D]'); await saved(p); await fit(p, 'bilan ' + tag); await p.evaluate(() => scrollTo(0, 0)); await shot(p, tag + '-bilan');
    await go(p, 'p/r10'); await p.locator('#r10-add').click();
    check(await p.locator('#r10-clubs .r10-fields').first().locator('input').count() === 6, 'six mesures essentielles ' + tag);
    check(!await p.locator('#r10-clubs [data-k=path]').isVisible(), 'mesures avancées repliées ' + tag);
    check(await p.locator('#r10-clubs [data-k=n]').getAttribute('inputmode') === 'numeric', 'clavier entier pour les coups ' + tag);
    await p.locator('#r10-clubs [data-k=carry]').fill('142,5'); await tap(p, '.r10-advanced > summary');
    await p.locator('#r10-clubs [data-k=path]').fill('-2,5'); await p.locator('#r10-clubs [data-k=face]').fill('0'); await saved(p);
    check(await p.locator('#r10-clubs [data-k=path]').getAttribute('inputmode') === null, 'valeurs signées gardent un clavier permettant le moins ' + tag);
    await p.reload(); await p.locator('.r10-advanced > summary').waitFor(); await tap(p, '.r10-advanced > summary');
    check(await p.locator('#r10-clubs [data-k=path]').inputValue() === '-2,5' && await p.locator('#r10-clubs [data-k=face]').inputValue() === '0', 'valeurs négatives et zéro conservés ' + tag);
    check(await p.locator('[data-r10del]').evaluate(e => e.getBoundingClientRect().height >= 44), 'retrait club tactile ' + tag);
    await fit(p, 'R10 ' + tag); await shot(p, tag + '-r10');
    await go(p, 'tests');
    check(await p.locator('#tm-q').evaluate(e => e.getBoundingClientRect().bottom <= innerHeight - 64), 'recherche visible dès arrivée ' + tag);
    await shot(p, tag + '-catalogue'); await p.locator('#tm-q').fill('inexistant-269');
    check((await p.locator('#tm-search-status').innerText()).includes('Aucun test'), 'recherche sans résultat explicite ' + tag);
    await p.locator('#tm-q').fill('check-up'); await tap(p, '[data-new=checkup]'); await p.locator('[data-text]').first().waitFor();
    const answer = p.locator('[data-text]').first(), long = 'Objectif fictif : garder une routine confortable et relire mes progrès. '.repeat(9);
    await answer.fill(long); await saved(p);
    check(await answer.evaluate(e => e.scrollHeight <= e.clientHeight + 1), 'réponse longue entièrement lisible ' + tag);
    check(await answer.evaluate(e => document.getElementById(e.getAttribute('aria-labelledby'))?.textContent.includes('objectifs')), 'champ associé à la question complète ' + tag);
    await answer.press('End'); await answer.pressSequentially(' Suite');
    check(await answer.evaluate(e => e === document.activeElement && e.selectionStart === e.value.length), 'frappe conserve focus et curseur ' + tag);
    await saved(p); await p.reload(); await p.locator('[data-text]').first().waitFor();
    check(await p.locator('[data-text]').first().inputValue() === long + ' Suite', 'réponse conservée après recharge ' + tag);
    await p.locator('[data-text]').first().evaluate(e => e.scrollIntoView({ block: 'center' })); await shot(p, tag + '-reponse');
    await p.locator('[data-text]').first().fill(long.repeat(5)); await p.locator('.answer-expand').first().click();
    check(await p.locator('[data-text]').first().evaluate(e => e.scrollHeight <= e.clientHeight + 1), 'développement explicite d’une très longue réponse ' + tag);
    await p.locator('.answer-expand').first().click(); await p.locator('[data-text]').first().fill(long); await saved(p);
    if (width === 1024) {
      await p.evaluate(() => {
        window.slowPut269 = ADNIDB.put;
        let held = false;
        ADNIDB.put = (key, value) => key === 'db' && !held ? (held = true, new Promise((resolve, reject) => { window.releasePut269 = () => window.slowPut269(key, value).then(resolve, reject); })) : window.slowPut269(key, value);
      });
      await p.locator('[data-text]').first().fill('Première écriture en attente');
      await p.waitForFunction(() => !!window.releasePut269);
      await p.locator('[data-text]').first().fill('Deuxième écriture encore en cours');
      await p.evaluate(() => window.releasePut269());
      await p.waitForTimeout(60);
      check(await p.locator('.tm-prog .local-save').getAttribute('data-save-state') === 'saving', 'une écriture antérieure ne confirme pas la nouvelle saisie');
      await saved(p);
      check(await p.evaluate(async () => (await ADNIDB.get('db')).includes('Deuxième écriture encore en cours')), 'dernière saisie enregistrée après la transaction précédente');
      await p.evaluate(() => { ADNIDB.put = window.slowPut269; });
      await p.evaluate(() => { window.realPut269 = ADNIDB.put; ADNIDB.put = (key, value) => key === 'db' ? Promise.reject(new Error('Quota simulé')) : window.realPut269(key, value); });
      await p.locator('[data-text]').first().fill('Brouillon à récupérer après échec de stockage.');
      await p.waitForFunction(() => document.querySelector('.tm-prog .local-save')?.dataset.saveState === 'error');
      check(await p.locator('.tm-prog .local-save button').isVisible(), 'échec réel signalé avec réessai sans faux succès');
      await p.waitForTimeout(1400); check(await p.locator('.tm-prog .local-save').getAttribute('data-save-state') === 'error', 'erreur conservée jusqu’à réussite');
      await p.evaluate(() => { ADNIDB.put = window.realPut269; }); await p.locator('.tm-prog .local-save button').click(); await saved(p); await p.reload(); await p.locator('[data-text]').first().waitFor();
      check(await p.locator('[data-text]').first().inputValue() === 'Brouillon à récupérer après échec de stockage.', 'réessai récupère le brouillon');
    }
    await go(p, 'accueil'); await p.locator('#goEnt').click();
    check(await p.locator('[data-empty-missions]').count() === 1 && !(await p.locator('#en-mission-list').innerText()).includes('Aucune mission ne correspond'), 'un seul état vide sans filtre ' + tag);
    check(!await p.locator('#en-mission-query').count(), 'pas de filtres sur une première installation ' + tag);
    await tap(p, '#ent [data-act=new]');
    await p.locator('#en-parc').selectOption('manager');
    await p.locator('#en-org').fill('Entreprise fictive 2.69'); await p.locator('#en-n').fill('8'); await p.locator('#en-date').fill('2026-11-20');
    await p.setViewportSize({ width: height, height: width });
    check(await p.locator('#en-org').inputValue() === 'Entreprise fictive 2.69' && await p.locator('#en-n').inputValue() === '8', 'rotation conserve le brouillon mission ' + tag);
    await p.setViewportSize({ width, height }); await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))); await fit(p, 'création Entreprise ' + tag); await shot(p, tag + '-mission'); await tap(p, '#ent [data-act=create]');
    check((await p.locator('#ent').innerText()).includes('Entreprise fictive 2.69'), 'mission créée ' + tag);
    await p.locator('#ent .en-bar [data-v=home]').click();
    await p.locator('#en-mission-query').fill('sans résultat');
    check((await p.locator('#en-mission-list').innerText()).includes('Aucune mission ne correspond') && !await p.locator('[data-empty-missions]').count(), 'état de recherche distinct ' + tag);
    await tap(p, '[data-act=missionclear]');
    await enterpriseNav(p,'crm'); await tap(p, '#ent [data-act=crmnew]');
    await p.locator('[data-crm=org]').fill('Entreprise fictive 2.69'); await p.locator('[data-act=crmpane][data-p=prop]').click(); await p.locator('[data-crm=off]').selectOption('man');
    check(await p.locator('#ent').evaluate(e => e.querySelector('.en-offer-fields').compareDocumentPosition(e.querySelector('#en-offer-reference')) & Node.DOCUMENT_POSITION_FOLLOWING), 'paramètres avant acceptation ' + tag);
    check(await p.locator('#ent [data-act=crmquote]:visible').count() === 1 && await p.locator('#ent [data-act=crmdevis]:visible').count() === 0, 'une seule action devis dans la proposition ' + tag);
    check(!await p.locator('[data-message]').first().isVisible(), 'messages repliés ' + tag);
    await p.locator('.en-message > summary').first().click(); await p.locator('[data-message]').first().fill('Message fictif modifié et conservé.');
    await p.locator('[data-crm=q]').fill('2'); await p.waitForTimeout(350);
    check((await p.locator('#en-crm-amount').innerText()).includes('9 400'), 'montant actualisé');
    check(await p.locator('[data-message]').first().inputValue() === 'Message fictif modifié et conservé.', 'brouillon commercial conservé');
    await p.locator('.en-message > summary').first().click(); await p.locator('#ent .en-body').evaluate(e => e.scrollTop = 0); await fit(p, 'offre ' + tag); await shot(p, tag + '-commercial');
    check(await p.evaluate(async () => JSON.parse(await ADNIDB.get('db')).players.demo.data.__imagerie[0].intention) === 'Routine à conserver', 'données Imagerie antérieures conservées ' + tag);
    await c.close();
  }
  // Fresh installation, file import and native input failure states.
  {
    const c = await browser.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errors.push(e.message)); p.on('dialog', d => d.accept());
    await p.goto(origin); await p.waitForFunction(() => window.ADNIDB?.ok && window.imgOpen);
    await p.locator('#welcomeOk').waitFor();
    check(await p.locator('#welcomeOk').evaluate(e => e.getBoundingClientRect().height >= 44), 'première installation : Compris tactile');
    await p.locator('#welcomeOk').click(); await go(p, 'joueurs'); await p.locator('#bNew').click(); await p.locator('#f-nom').fill('Test import local'); await p.locator('#f-sport').selectOption('golf'); await go(p, 'p/r10');
    await p.locator('#r10-file').setInputFiles({ name: 'garmin-demo.csv', mimeType: 'text/csv', buffer: Buffer.from('Club,Carry,Club Path,Smash Factor\nFer 7,142.5,-2.5,1.3\n') });
    await p.locator('.r10-advanced').waitFor(); await tap(p, '.r10-advanced > summary');
    check(await p.locator('[data-k=carry]').first().inputValue() === '142,5' && await p.locator('[data-k=path]').first().inputValue() === '-2,5', 'CSV : décimales et mesure signée conservées');
    await p.locator('[data-k=carry]').first().fill(''); await saved(p); await p.reload(); await p.locator('[data-k=carry]').first().waitFor();
    check(await p.locator('[data-k=carry]').first().inputValue() === '', 'effacer une mesure ne la transforme pas en zéro');
    await go(p, 'tests'); await p.locator('#tm-q').fill('check-up'); await tap(p, '[data-new=checkup]'); await p.locator('[data-text]').first().waitFor(); await p.locator('[data-text]').first().fill('Texte au clavier'); await saved(p);
    await p.evaluate(() => { Object.defineProperty(visualViewport, 'height', { configurable: true, value: innerHeight - 350 }); visualViewport.dispatchEvent(new Event('resize')); });
    await p.waitForFunction(() => document.body.classList.contains('keyboard-open'));
    check(!await p.locator('#tabbar').isVisible() && await p.locator('.tm-prog').evaluate(e => getComputedStyle(e).position === 'static'), 'viewport réduit simulé : saisie libérée des barres persistantes');
    await p.evaluate(() => { delete visualViewport.height; visualViewport.dispatchEvent(new Event('resize')); });
    await p.waitForFunction(() => !document.body.classList.contains('keyboard-open'));
    check(await p.locator('#tabbar').isVisible(), 'viewport restauré : navigation rétablie');
    // IDB is optional: the localStorage fallback must report a real failure and recover.
    await p.evaluate(() => { ADNIDB.ok = false; window.realSet269 = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v) { if (k === 'adnwin_db_v2') throw new Error('Quota local simulé'); return window.realSet269.call(this, k, v); }; });
    await p.locator('[data-text]').first().fill('Brouillon du stockage de secours');
    await p.waitForFunction(() => document.querySelector('.tm-prog .local-save')?.dataset.saveState === 'error');
    check(true, 'échec localStorage signalé');
    await p.evaluate(() => { Storage.prototype.setItem = window.realSet269; }); await p.locator('.tm-prog .local-save button').click(); await saved(p);
    check(await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('adnwin_db_v2'))).includes('Brouillon du stockage de secours')), 'réessai localStorage conserve les réponses');
    await c.close();
  }
  check(errors.length === 0, 'aucune erreur JavaScript ' + JSON.stringify(errors));
  fs.writeFileSync(path.join(OUT, 'resultats.json'), JSON.stringify({ checks: count, errors }, null, 2));
  console.log(count + ' contrôles tablette réussis. Captures : ' + OUT);
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => { await browser?.close(); server?.close(); });
