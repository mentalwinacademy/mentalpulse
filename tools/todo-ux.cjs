/* Recette 5.12.213 : « Test à demander » dans le dossier d'un coach accompagné (recherche, choix, envoi). Données fictives, API simulée. */
/* Recette 2.56 : largeur utile, formulaires, pieds fixes et navigation des questionnaires.
 * Données locales fictives et API administrateur simulée ; aucune écriture en production.
 */
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_SPACING_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-spacing256-'));
fs.mkdirSync(OUT,{recursive:true});let browser,server,count=0,origin;const errors=[],measurements=[];
function check(ok,label){assert.ok(ok,label);count++;console.log('OK '+label)}
async function go(p,r){await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(420)}
async function settle(p){await p.waitForTimeout(120)}
async function rect(p,s){return p.locator(s).first().evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,right:r.right}})}
async function shot(p,n){await settle(p);await p.screenshot({path:path.join(OUT,n+'.png')})}
async function fit(p,label){check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sans débordement '+label)}
async function scroll(p,s){await p.locator(s).first().evaluate(e=>e.scrollIntoView({block:'center'}));await settle(p)}
async function gap(p,a,b){return (await rect(p,b)).y-(await rect(p,a)).bottom}
const fixture={cur:'athA',players:{athA:{updated:1,data:{'f-nom':'Camille Démo','f-sport':'tennis'}}},alias:{},meta:{}};
async function context(width,scheme='light',seed=true){
 const c=await browser.newContext({viewport:{width,height:width<700?844:900},colorScheme:scheme,reducedMotion:'reduce',serviceWorkers:'block'});
 await c.addInitScript(({fixture,seed})=>{localStorage.setItem('adnwin_welcome','1');window.showSaveFilePicker=undefined;if(seed&&!localStorage.getItem('spacing256')){localStorage.setItem('spacing256','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fixture));localStorage.setItem('adnwin_supadmin','secret-factice')}},{fixture,seed});
 const rows=[{k:'a'.repeat(64),nom:'Alex Démo',mail:'alex@example.invalid',offre:'super',niveau:'complet',actif:true,tests:['checkup','forcementale'],n:1}];
 await c.route('**/api/**',async r=>{if(new URL(r.request().url()).pathname==='/api/sup/admin'){const b=r.request().postDataJSON();if(b.act==='list')return r.fulfill({json:{items:rows}});if(b.act==='inbox')return r.fulfill({json:{items:[]}});if(b.act==='set')Object.assign(rows[0],b);return r.fulfill({json:{ok:1}})}return r.fulfill({status:503,json:{e:'recette locale'}})});
 const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok&&window.scOpen);await settle(p);return {c,p};
}
(async()=>{
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
 browser=await pw.chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 const {c,p}=await context(1280,'light');
 const calls=[];p.on('request',r=>{if(r.url().includes('/api/sup/admin')){try{calls.push(r.postDataJSON())}catch(e){}}});
 await go(p,'supervises');await p.locator('[data-ac="open"]').first().click();await p.locator('[data-ac="dos"]').click();await p.waitForTimeout(600);
 const inp=p.locator('#tm-access-follow input[id^="ac-todo-"]');
 const tous=await p.locator('#tm-access-follow [data-ac^="todopick:"]').count();assert.ok(tous>=57,'sans saisie, tous les tests sont listés par thème : '+tous);

 await inp.fill('identit');await p.waitForTimeout(500);
 const hits=p.locator('#tm-access-follow [data-ac^="todopick:"]');assert.equal(await hits.count(),2,'deux tests proposés pour « identit »');
 await p.locator('#tm-access-follow [data-ac^="todopick:"]',{hasText:'Identité de coach'}).click();await p.waitForTimeout(500);assert.equal(await inp.inputValue(),'Identité de coach');assert.equal(await hits.count(),0);
 await p.locator('#tm-access-follow input[id^="ac-todom-"]').fill('avant jeudi');await p.waitForTimeout(300);
 await p.locator('#tm-access-follow [data-ac="todo"]').click();await p.waitForTimeout(900);
 const sc=calls.filter(x=>x.act==='set');assert.equal(sc.length,1);assert.deepEqual(sc[0].todo,{id:'identitecoach',m:'avant jeudi'});assert.deepEqual(errors,[]);console.log('OK test demandé : recherche, choix et envoi');
 await browser.close();server.close();
})().catch(e=>{console.error(e);process.exit(1)});
