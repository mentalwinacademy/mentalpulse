/* Studio précis: tablet composition, contrast, navigation, rotation and portals.
   Synthetic local records only. External requests are blocked. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_STUDIO_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-studio-'));
fs.mkdirSync(OUT,{recursive:true});let server,browser,origin,count=0;const errors=[];
const fixture={cur:'demo',players:{demo:{updated:1,data:{'f-nom':'Camille Démonstration','f-sport':'golf','p-notes':'Note conservée après la refonte'}}},alias:{},meta:{}};
const missions={runs:[{id:'mission',org:'Atelier Horizon',group:'Entreprise Démonstration',parc:'manager',date:'2026-09-12',created:'2026-10-01',n:8,st:{a1:{status:'done',prep:{},notes:{},bilan:{}},a2:{status:'done',prep:{},notes:{},bilan:{}}}},{id:'mission2',org:'Leadership au quotidien',group:'Collectif Alpha',parc:'manager',date:'2026-10-03',created:'2026-09-01',n:10,st:{a1:{status:'done',prep:{},notes:{},bilan:{}}}}],crm:[]};
function check(v,label){assert.ok(v,label);count++;console.log('OK '+label)}
async function go(p,r){await p.goto(origin+'/#/'+r);await p.waitForTimeout(420)}
async function shot(p,n){await p.mouse.move(0,0);await p.screenshot({path:path.join(OUT,n+'.png')})}
async function fit(p,n){check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#ent .en-body')].filter(e=>e.checkVisibility()).every(e=>e.scrollWidth<=e.clientWidth+1)),'sans débordement '+n)}
async function contrast(p,selector){return p.locator(selector).first().evaluate(el=>{const c=getComputedStyle(el);const rgb=s=>(s.match(/[\d.]+/g)||[]).slice(0,3).map(Number);const lum=s=>rgb(s).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);let bg=c.backgroundColor,node=el;while(bg==='rgba(0, 0, 0, 0)'&&node.parentElement){node=node.parentElement;bg=getComputedStyle(node).backgroundColor}const a=lum(c.color),b=lum(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)})}
(async()=>{
 server=http.createServer((req,res)=>{const url=new URL(req.url,'http://localhost');let file=path.join(ROOT,'public',decodeURIComponent(url.pathname));if(!file.startsWith(path.join(ROOT,'public')+path.sep)&&file!==path.join(ROOT,'public')){res.writeHead(403);return res.end()}if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');if(!fs.existsSync(file)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.js')?'text/javascript':file.endsWith('.webp')?'image/webp':'application/octet-stream');res.end(fs.readFileSync(file))});await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
 browser=await pw.chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 for(const [width,height,theme] of [[1180,820,'light'],[1024,768,'light'],[768,1024,'light'],[768,1024,'dark'],[390,844,'light'],[320,740,'dark']]){
  const c=await browser.newContext({viewport:{width,height},colorScheme:theme,hasTouch:true,reducedMotion:'reduce',serviceWorkers:'block'});
  await c.route('**/api/**',r=>r.fulfill({status:503,body:'{}'}));
  await c.addInitScript(({fixture,missions})=>{if(!localStorage.getItem('studio-seeded')){localStorage.setItem('studio-seeded','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fixture));localStorage.setItem('adnwin_ent',JSON.stringify(missions))}},{fixture,missions});
  const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ADN Win — interface'))errors.push(m.text())});const tag=width+'x'+height+'-'+theme;
  await go(p,'accueil');await p.waitForFunction(()=>window.ADNIDB?.ok&&window.entOpen);
  check(await p.locator('.studio-home-nav').isVisible()===(width>=1000),'navigation accueil adaptée '+tag);
  check(await contrast(p,'#goSea')>=4.5,'contraste action accueil '+tag);
  for(const route of ['accueil','joueurs','joueur','tests','p/lat','reglages','sjoueurs','cjoueurs']){
   await go(p,route);await fit(p,route+' '+tag);check(!await p.getByText('Écran indisponible',{exact:true}).count(),'écran rendu '+route+' '+tag);
   if(['accueil','joueurs','tests','reglages'].includes(route))await shot(p,tag+'-'+route);
  }
  await go(p,'tests');await p.locator('#tm-q').fill('check-up');await p.locator('[data-new=checkup]').filter({visible:true}).first().click();await p.locator('[data-score]').first().click();
  check(await contrast(p,'.tm-scale button.on')>=4.5,'contraste réponse sélectionnée '+tag);await fit(p,'réponse sélectionnée '+tag);
  await go(p,'accueil');
  if(width>=1000){await p.locator('.studio-home-nav a[href="#/entreprise/accompagnements"]').focus();await p.keyboard.press('Enter')}
  else await p.locator('#goEnt').click();
  await p.locator('.en-run').first().waitFor();await fit(p,'entreprise '+tag);
  check(await p.locator('.en-run').count()===2,'deux missions sans perte '+tag);
  check(await p.locator('#ent [role=progressbar]').first().getAttribute('aria-valuenow')==='2','progression accessible '+tag);
  check(await contrast(p,'#ent [data-act=new]')>=4.5,'contraste action entreprise '+tag);
  check(await contrast(p,'#ent .en-page-intro')>=4.5,'contraste texte secondaire '+tag);
  check(await p.locator('#ent [data-act=new]').evaluate(e=>e.getBoundingClientRect().height>=48),'action entreprise tactile '+tag);
  await shot(p,tag+'-entreprise');
  await p.locator('#en-mission-query').fill('Horizon');check(await p.locator('.en-run').count()===1,'recherche mission '+tag);await p.locator('[data-act=missionclear]').first().click();
  check(await p.locator('.en-run').count()===2,'réinitialisation recherche '+tag);
  await p.locator('[data-act=quickrun]').first().click();check(await p.locator('[data-act=start]').isVisible(),'préparation accessible '+tag);await fit(p,'préparation '+tag);await shot(p,tag+'-preparation');
  check(await p.evaluate(()=>JSON.parse(localStorage.getItem('adnwin_ent')).runs.length)===2,'missions conservées '+tag);
  for(const [route,name] of [['/admin/','admin'],['/superv/','supervise'],['/repondre/','client'],['/respi/','respiration']]){
   await p.goto(origin+route);await p.waitForTimeout(180);await fit(p,name+' '+tag);await shot(p,tag+'-'+name);
   if(name==='admin'){check(await p.locator('input[type=password]').isVisible(),'administration protégée '+tag);check(await contrast(p,'button[type=submit]')>=4.5,'contraste administration '+tag)}
   if(name==='respiration')check(await p.locator('#resp').isVisible(),'outil autonome rendu '+tag);
  }
  await go(p,'accueil');check(await p.evaluate(async()=>JSON.parse(await ADNIDB.get('db')).players.demo.data['p-notes'])===fixture.players.demo.data['p-notes'],'dossier conservé '+tag);
  await c.close();
 }
 check(errors.length===0,'aucune erreur de rendu '+JSON.stringify(errors));fs.writeFileSync(path.join(OUT,'resultats.json'),JSON.stringify({count,errors,viewports:6},null,2));console.log(count+' contrôles Studio réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);if(browser)for(const c of browser.contexts())for(const p of c.pages())try{await shot(p,'echec');console.error('Page : '+p.url())}catch{}process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
