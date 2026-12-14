/* Parcours du praticien, avec stockage et destinataires fictifs isolés. */
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const path = require('node:path');

module.exports = async function verifyJourneys(browser, origin) {
  origin = new URL(origin).origin;
  const output = process.env.ADN_JOURNEY_CAPTURES;
  async function capture(page, name) {
    if (output) await page.screenshot({ path: path.join(output, name + '.png'), animations:'disabled' });
  }
  for (const [kind, sport] of [['athlete', ''], ['cab', 'cabinet'], ['coach', 'coach']]) {
    const context = await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
    const page = await context.newPage();
    const name = 'Camille Démo';
    await page.goto(origin);
    await page.locator('#welcomeCreate').click();
    await page.locator('#welcome-kind').selectOption(kind);
    await page.getByLabel('Nom de la personne').fill('   ');
    assert.equal(await page.locator('#welcome-name').evaluate(input => input.checkValidity()), false);
    await page.getByLabel('Nom de la personne').fill(name);
    if (kind === 'cab') await capture(page, 'premier-dossier');
    await page.getByRole('button', {name:'Créer le dossier',exact:true}).click();
    await page.waitForURL(kind === 'athlete' ? '**/#/joueur' : '**/#/tests');
    async function savedDossier() {
      const raw = await window.ADNIDB?.get('db');
      return raw ? JSON.parse(raw) : null;
    }
    await page.waitForFunction(async name => {
      const raw = await window.ADNIDB?.get('db');
      if (!raw) return false;
      const db = JSON.parse(raw);
      return db.players[db.cur]?.data['f-nom'] === name;
    }, name);
    await page.reload();
    await page.waitForFunction(() => window.ADNIDB?.ok);
    const saved = await page.evaluate(savedDossier);
    assert.equal(saved.players[saved.cur].data['f-nom'], name);
    assert.equal(saved.players[saved.cur].data['f-sport'] || '', sport);
    assert.equal(Object.values(saved.players).filter(p => p.data?.['f-nom'] === name).length, 1);
    if (kind === 'athlete') {
      await page.locator('#f-sport').selectOption('basket');
      await page.goto(origin+'/#/tests');
      await page.getByLabel('Je connais le test').waitFor();
      await capture(page, 'catalogue');
      await page.getByLabel('Je connais le test').fill('check');
      assert.match(await page.locator('#tm-search-status').innerText(), /test|résultat/i);
      await page.getByLabel('Je connais le test').fill('');
      await page.getByRole('button',{name:'Je pars d’une difficulté'}).click();
      await page.getByRole('dialog',{name:'Chercher une problématique'}).waitFor();
      await page.keyboard.press('Escape');
      await page.goto(origin+'/#/p/rapport');
      const nav=page.getByRole('navigation',{name:'Choisir un document'});
      await nav.getByText('Voir la fiche athlète').click();
      await page.locator('#p-fiche #fiche').waitFor();
      await capture(page, 'documents');
      await page.locator('#p-fiche').getByText('Lire la synthèse').click();
      await page.waitForURL('**/#/p/synthese');
    }
    await context.close();
  }

  const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  const names=['Alex Démo','Camille Démo','Sam Démo'];
  const members=names.map((nom,i)=>({nom,k:String(i+1).repeat(64),offre:'athlete',actif:true,af:{},niveau:'complet'}));
  const keys=Object.fromEntries(members.map(m=>[m.k,crypto.randomBytes(32).toString('base64url')]));
  await context.addInitScript(({members,keys})=>{
    localStorage.setItem('adnwin_supadmin','test-local');
    localStorage.setItem('adnwin_supkeys',JSON.stringify(keys));
    localStorage.setItem('adnwin_welcome','1');
    localStorage.setItem('adnwin_db_v2',JSON.stringify({cur:'p0',alias:{},meta:{},players:Object.fromEntries(
      members.map((m,i)=>['p'+i,{updated:Date.now(),data:{'f-nom':m.nom,'f-sport':'basket','f-equipe':'Équipe Démo',__planning:[{id:'semaine',n:'Semaine test',k:'n',at:'2026-11-28',d:[[],[],[],[],[],[],[]]}]}}]))}));
  },{members,keys});
  const attempts=[], writes=[], docs=new Map();
  await context.route('**/api/sup/admin',async route=>{
    const body=route.request().postDataJSON();
    if(body.act==='list')return route.fulfill({json:{items:members}});
    if(body.act==='set'){
      attempts.push(body.k);
      if(body.k===members[1].k && attempts.filter(k=>k===body.k).length===1)
        return route.fulfill({status:429,json:{e:'limite'}});
      members.find(m=>m.k===body.k).af=body.af;
      if(body.k===members[2].k)return route.abort();
    }
    if(body.act==='dlist')return route.fulfill({json:{items:docs.get(body.k)||[]}});
    if(body.act==='dput'){
      writes.push(body.k);
      docs.set(body.k,[{s:body.s,m:body.m}]);
      if(body.k===members[1].k)return route.abort();
    }
    return route.fulfill({json:{ok:1}});
  });
  const page=await context.newPage();
  await page.goto(origin);
  await page.locator('#v-accueil').waitFor();
  await page.goto(origin+'/#/joueurs');
  await page.locator('#bGroupes').click();
  const group=page.locator('#grp');
  await group.locator('#gr-msg').fill('Rendez-vous samedi');
  await group.locator('[data-gr="sendmsg"]').click();
  await group.getByText(/2 personnes/, {exact:false}).waitFor();
  const receipt=group.getByText(/1 sur 3 confirmés/);
  assert.match(await receipt.innerText(),/Échec\s*: Camille Démo/);
  assert.match(await receipt.innerText(),/À vérifier\s*: Sam Démo/);
  await capture(page,'envoi-partiel');
  await group.getByRole('button',{name:'Réessayer pour 2 personnes'}).click();
  await group.getByText('3 sur 3 confirmés.').waitFor();
  assert.deepEqual(attempts,[...members.map(m=>m.k),members[1].k]);
  await group.locator('#gr-file').setInputFiles({name:'test.html',mimeType:'text/html',buffer:Buffer.from('<html><title>Test</title></html>')});
  await group.locator('[data-gr="senddoc"]').click();
  await group.getByRole('button',{name:'Réessayer pour 1 personne'}).click();
  await group.getByText('3 sur 3 confirmés.').waitFor();
  assert.deepEqual(writes,members.map(m=>m.k),'un dépôt déjà confirmé sur le serveur ne doit pas être répété');
  await group.locator('#gr-date').fill('2026-12-19');
  await group.locator('[data-gr="cpset"]').click();
  await group.locator('[data-gr="cpgo"]').first().click();
  await group.getByRole('button',{name:'Réessayer pour 1 personne'}).click();
  await group.getByText('3 sur 3 confirmés.').waitFor();
  assert.deepEqual(attempts.slice(4),members.map(m=>m.k),'la reprise de l’étape doit reconnaître le programme déjà enregistré');
  await group.getByRole('button',{name:'Fermer'}).click();
  await page.evaluate(()=>window.planOpen());
  await page.locator('[data-pl="depg"]').click();
  await page.locator('[data-pl="retrygroup"]').click();
  await page.locator('.pl-msg').getByText('3 sur 3 confirmés.').waitFor();
  assert.deepEqual(writes.slice(3),members.map(m=>m.k),'un planning présent après une réponse perdue est reconnu');
  await context.close();
  console.log('OK création des trois profils, catalogue, documents, reprise sélective et accusé de dépôt perdu');
};
