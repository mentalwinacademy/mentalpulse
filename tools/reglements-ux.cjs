/* 5.12.176 : registre des règlements (privé). Fixture : un client mensuel en retard, un client à jour, un forfait, un client Stripe. Lancer depuis le scratchpad : node tools/reglements-ux.cjs */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),os=require('node:os');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw;const ROOT=path.resolve(__dirname,'..'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-reg-'));let count=0,server,browser;const errors=[];
function check(ok,l){assert.ok(ok,l);count++}
async function wait(fn,l,ms=20000){const e=Date.now()+ms;while(Date.now()<e){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,100))}throw new Error(l)}
const ymd=d=>d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
(async()=>{
 const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),headless:true});
 const now=new Date(),back=n=>{const d=new Date(now.getFullYear(),now.getMonth()-n,1,12);return ymd(d)};
 const fx={cur:'a',players:{
  a:{updated:1,data:{'f-nom':'Retard Client','f-sport':'cabinet',__reg:[{id:'plan',t:'plan',mode:'mois',montant:80,jour:1,debut:back(3),upd:'2026-01-01'},{id:'p1',t:'p',d:back(3),m:80,moy:'virement',upd:'2026-01-01'}]}},
  b:{updated:1,data:{'f-nom':'Aj Our','f-sport':'cabinet',__reg:[{id:'plan',t:'plan',mode:'mois',montant:60,jour:1,debut:back(2),upd:'2026-01-01'},{id:'p1',t:'p',d:back(2),m:60,moy:'carte',upd:'2026-01-01'},{id:'p2',t:'p',d:back(1),m:60,moy:'carte',upd:'2026-01-01'},{id:'p3',t:'p',d:ymd(now),m:60,moy:'carte',upd:'2026-01-01'}]}},
  c:{updated:1,data:{'f-nom':'Forfait Client','f-sport':'basket',__reg:[{id:'plan',t:'plan',mode:'forfait',montant:300,n:3,debut:back(1),upd:'2026-01-01'},{id:'p1',t:'p',d:back(1),m:100,moy:'cheque',upd:'2026-01-01'}]}},
  d:{updated:1,data:{'f-nom':'Stri Pe','f-sport':'basket',__reg:[{id:'plan',t:'plan',mode:'stripe',montant:0,upd:'2026-01-01'}]}},
  e:{updated:1,data:{'f-nom':'Sans Registre','f-sport':'basket'}}},alias:{},meta:{}};
 const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 await ctx.addInitScript(({fx})=>{if(location.origin==='null'||localStorage.getItem('regseed'))return;localStorage.setItem('regseed','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fx))},{fx});
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await p.waitForTimeout(300);
 await p.evaluate(()=>location.hash='#/outils');await wait(()=>p.locator('#v-outils').innerText().then(t=>t.includes('Règlements')),'outil dans la page Outils');
 const g=await p.locator('#v-outils .tools-group h2').allInnerTexts();check(g.map(x=>x.trim().toLowerCase()).includes('gérer'),'rubrique Gérer');
 await p.locator('#v-outils').getByText('Règlements',{exact:false}).first().click();
 await wait(()=>p.locator('#reg').isVisible(),'registre ouvert');
 let t=await p.locator('#reg').innerText();
 check(/Retard Client/.test(t)&&/En retard\s*:\s*240/.test(t.replace(/ | /g,' ')),'client mensuel : retard de 240 € (4 échéances de 80, 80 reçus)');
 check(/Aj Our[^]*À jour/.test(t),'client à jour');check(/Forfait Client[^]*En retard\s*:\s*100/.test(t.replace(/ | /g,' ')),'forfait : 2 échéances de 100 dues, 100 reçus');
 check(/Stri Pe[^]*Suivi dans Stripe/.test(t),'client Stripe : rien à suivre ici');check(!/Sans Registre/.test(t),'personne sans registre non listée');
 check(/Reçu ce mois-ci\s*60/.test(t.replace(/ | /g,' ')),'total du mois : 60 €');
 check(t.indexOf('Retard Client')<t.indexOf('Aj Our')&&t.indexOf('Forfait Client')<t.indexOf('Aj Our'),'les retards d’abord');
 await p.screenshot({path:path.join(OUT,'liste.png')});
 // ouvrir le client en retard, enregistrer un règlement
 await p.locator('[data-rg="open"][data-id="a"]').click();await wait(()=>p.locator('#rg-pm').isVisible(),'détail');
 await p.locator('#rg-pm').fill('240');await p.locator('#rg-pref').fill('F-2026-31');await p.locator('[data-rg="addpay"]').click();
 await wait(()=>p.locator('#reg').innerText().then(x=>x.includes('Règlement enregistré')&&/À jour/.test(x)),'retard résorbé');check(true,'après règlement : à jour');
 check((await p.locator('#reg').innerText()).includes('F-2026-31'),'n° de facture saisi affiché');
 await p.locator('[data-rg="delpay"]').first().click();await wait(()=>p.locator('#reg').innerText().then(x=>/En retard/.test(x)),'suppression');check(true,'suppression d’un règlement recalculée');
 // formule : montant vide refusé
 await p.locator('#rg-montant').fill('');await p.locator('[data-rg="saveplan"]').click();check((await p.locator('#reg').innerText()).includes('Indique un montant'),'montant vide refusé');
 await p.locator('#rg-montant').fill('90');await p.locator('[data-rg="saveplan"]').click();await wait(()=>p.locator('#reg').innerText().then(x=>x.includes('Formule enregistrée')),'formule');check(true,'formule modifiée');
 check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sans défilement horizontal');
 await p.screenshot({path:path.join(OUT,'detail.png')});
 // ajouter une personne
 await p.locator('[data-rg="back"]').click();await p.locator('[data-rg="add"]').click();await wait(()=>p.locator('#findOv').isVisible(),'recherche de personne');
 await p.locator('#foQ').fill('Sans Reg');await wait(()=>p.locator('#foR button').count().then(n=>n>0),'résultat');await p.locator('#foR button').first().click();
 await wait(()=>p.locator('#rg-montant').isVisible(),'formule d’une nouvelle personne');check(true,'ajout d’une personne par la recherche');
 await p.locator('#rg-mode').selectOption('seance');await p.locator('#rg-montant').fill('70');await p.locator('[data-rg="saveplan"]').click();
 await wait(()=>p.locator('#reg').innerText().then(x=>x.includes('Formule enregistrée')),'formule séance');
 await p.waitForTimeout(600);await p.reload();await p.waitForFunction(()=>window.ADNIDB?.ok);await p.evaluate(()=>window.regOpen());await wait(()=>p.locator('#reg').innerText().then(x=>/Sans Registre[^]*À la séance/.test(x)&&/Retard Client/.test(x)),'données gardées après rechargement');check(true,'registre gardé après rechargement');await p.locator('[data-rg="close"]').click();
 // fermer, accueil : signal de retard
 await p.evaluate(()=>location.hash='#/accueil');
 await wait(()=>p.evaluate(()=>window.regLate().length>=2),'signaux de retard');
 const late=await p.evaluate(()=>window.regLate().map(x=>x.name).sort());check(late.includes('Retard Client')&&late.includes('Forfait Client')&&!late.includes('Aj Our')&&!late.includes('Stri Pe'),'signaux : seulement les retards des plans mensuels ou forfaits');
 await wait(()=>p.locator('body').innerText().then(x=>x.includes('Règlement en retard')),'ligne à l’accueil');check(true,'ligne « Règlement en retard » à l’accueil');
 check(errors.length===0,'aucune erreur JavaScript : '+errors.join(' | '));
 console.log(count+' contrôles règlements réussis. Captures : '+OUT);
})().catch(e=>{console.error(e);console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
