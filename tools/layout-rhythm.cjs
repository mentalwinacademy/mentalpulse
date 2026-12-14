/* Spacing regressions: fresh install, real hit testing of open menus, hidden bars,
   responsive geometry and contextual exercise labels. Local synthetic data only. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_LAYOUT_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-layout-'));
fs.mkdirSync(OUT,{recursive:true});let checks=0;
function check(value,label){assert.ok(value,label);checks++}
(async()=>{
 const server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'text/html');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try {for(const width of [320,390,599,600,768,999,1000,1280]){
  let c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});await c.route('**/api/**',r=>r.fulfill({status:503,body:'{}'}));
  let p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ADN Win'))errors.push(m.text())});
  p.setDefaultTimeout(8000);
  async function go(route){await p.evaluate(r=>location.hash='#/'+r,route);await p.waitForTimeout(420);check(await p.locator('[data-interface-error]:visible').count()===0,'rendu '+route+' '+width)}
  async function shot(name){await p.screenshot({path:path.join(OUT,width+'-'+name+'.png')})}
  await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await p.waitForTimeout(250);
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'premier accueil sans débordement '+width);
  for(const id of ['welcomeCreate','welcomeOk'])check(await p.locator('#'+id).evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height>=44}),'commande bienvenue visible '+id+' '+width);
  await shot('bienvenue');
  await c.close();c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});await c.route('**/api/**',r=>r.fulfill({status:503,body:'{}'}));await c.addInitScript(()=>{localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify({cur:'demo',players:{demo:{updated:1,data:{'f-nom':'Camille Démonstration','f-sport':'basket',__tests:{checkup:[{id:'draft',date:'2026-11-12',answers:{}}]}}}},alias:{},meta:{}}))});p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ADN Win'))errors.push(m.text())});await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await p.waitForTimeout(250);
  const homeAxis=await p.locator('#app main').evaluate(e=>e.getBoundingClientRect().x+parseFloat(getComputedStyle(e).paddingLeft));
  await p.waitForTimeout(450);await p.locator('.home-followup-options>summary').first().click();
  for(const mode of ['later','hide'])check(await p.locator('[data-follow-quiet][data-mode='+mode+']').first().evaluate(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e}),'menu ciblable '+mode+' '+width);
  await shot('suivis');await p.locator('[data-follow-quiet][data-mode=later]').first().click();check(await p.locator('#homeFollowups').isVisible()===false,'report du rappel '+width);
  await go('reglages');const bottom=await p.locator('#app main').evaluate(e=>parseFloat(getComputedStyle(e).paddingBottom));check(bottom>=24&&bottom<=32,'pas de réserve pour barres absentes '+width);await shot('reglages');
  await go('p/accueil');if(width>=1000&&!await p.locator('#rail').isVisible()){await p.locator('#bRail').click();await p.waitForTimeout(150)}check(await p.locator('#app main').evaluate(e=>parseFloat(getComputedStyle(e).paddingLeft))===(width<600?16:width<1000?24:32),'gouttière praticien '+width);check(await p.locator('#app main').evaluate(e=>e.getBoundingClientRect().x+parseFloat(getComputedStyle(e).paddingLeft))===homeAxis,'axe accueil et dossier commun '+width);check(await p.locator('#p-accueil .card').first().evaluate(e=>parseFloat(getComputedStyle(e).paddingLeft))===(width<600?16:width<1000?20:24),'densité carte commune '+width);check(await p.locator('#stepbar').isVisible(),'barre bilan visible '+width);check(await p.locator('#app main').evaluate(e=>{const n=document.getElementById('tabbar'),b=document.getElementById('stepbar');return parseFloat(getComputedStyle(e).paddingBottom)>=n.getBoundingClientRect().height+b.getBoundingClientRect().height}),'réserve réelle bilan '+width);await shot('bilan');
  for(const sport of ['basket','cabinet','coach']){await c.close();c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});await c.route('**/api/**',r=>r.fulfill({status:503,body:'{}'}));await c.addInitScript(s=>{localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify({cur:'demo',players:{demo:{updated:1,data:{'f-nom':'Camille Démonstration','f-sport':s}}},alias:{},meta:{}}))},sport);p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ADN Win'))errors.push(m.text())});await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await go('t/checkup/exercices');check(await p.locator('#ex-dim option').count()>0,'dimensions rendues '+sport+' '+width);check(!(await p.locator('#ex-dim').innerText()).includes('[object Object]'),'libellés résolus '+sport+' '+width);await p.locator('#ex-dim').selectOption({index:1});check(await p.locator('#ex-t0').count()>0,'changement de dimension '+sport+' '+width);await shot('exercices-'+sport)}await shot('exercices');
  await go('accueil');await p.locator('#goEnt').click();await p.locator('#ent [data-act=new]').click();check(await p.locator('#ent .en-body').evaluate(e=>parseFloat(getComputedStyle(e).paddingLeft))===(width<600?16:width<1000?24:32),'gouttière entreprise '+width);await shot('entreprise');
  check(errors.length===0,'aucune erreur de rendu '+JSON.stringify(errors));await c.close();
 }
 console.log(checks+' contrôles harmonisation réussis. Captures : '+OUT);
 }finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
