/* Recette 2.57 : parcours entreprise réels sur serveur local, données fictives, aucun service externe. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_SPACE_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-enterprise-space-'));
const VERSION=fs.readFileSync(path.join(ROOT,'src/build.py'),'utf8').match(/VERSION = '([^']+)'/)[1];fs.mkdirSync(OUT,{recursive:true});let server,browser,origin,count=0;const errors=[];
function check(v,label){assert.ok(v,label);count++;console.log('OK '+label)}
async function enterpriseNav(p,v){if(!await p.locator('#en-navigation').isVisible())await p.locator('#en-nav-toggle').click();await p.locator('#en-navigation [data-en-nav="'+v+'"]').first().click();}
async function wait(fn,label){let end=Date.now()+12000;while(Date.now()<end){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,80))}throw new Error(label)}
async function text(p,s,t){await wait(async()=>(await p.locator(s).innerText()).includes(t),s+' contient '+t)}
async function act(p,a){await p.locator('#ent [data-act="'+a+'"]').filter({visible:true}).first().click();await p.waitForTimeout(60)}
async function shot(p,n){await p.waitForTimeout(160);await p.screenshot({path:path.join(OUT,n+'.png')})}
async function fit(p,n){check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#ent .en-body,#ent .en-live-tools')].every(e=>e.scrollWidth<=e.clientWidth+1)),'aucun débordement '+n)}
async function state(p){return p.evaluate(()=>JSON.parse(localStorage.getItem('adnwin_ent')||'{}'))}
async function start(width=390,scheme='light',sw='block',seed){const c=await browser.newContext({viewport:{width,height:width<700?844:900},colorScheme:scheme,serviceWorkers:sw});await c.addInitScript(seed=>{localStorage.setItem('adnwin_welcome','1');if(seed&&!localStorage.getItem('ent257seed')){localStorage.setItem('ent257seed','1');localStorage.setItem('adnwin_ent',JSON.stringify(seed))}},seed);const p=await c.newPage();p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(origin);await p.waitForFunction(()=>window.entOpen&&window.ADNIDB?.ok);await p.locator('#goEnt').click();return {c,p}}
const seed={runs:[{id:'mission',org:'Entreprise Démonstration',parc:'manager',date:'2026-11-20',n:8,st:{a1:{status:'todo',prep:{},notes:{},bilan:{}}}}],crm:[{id:'prospect',org:'Prospect Démonstration',off:'man',q:1,rem:0,st:'premier'}]};
(async()=>{
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':'application/octet-stream');res.end(fs.readFileSync(f))});await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
 browser=await pw.chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 for(const [width,height,theme] of [[768,1024,'light'],[1024,768,'light'],[1180,820,'dark'],[390,844,'light'],[320,740,'light']]){
  const {c,p}=await start(width,theme,'block',seed),tag=width+'x'+height+'-'+theme;await p.setViewportSize({width,height});
  check(p.url().includes('#/entreprise/accompagnements'),'adresse propre '+tag);
  check(await p.locator('#ent').getAttribute('role')==='region'&&!await p.locator('#ent').getAttribute('aria-modal'),'espace sans fausse boîte de dialogue '+tag);
  check(!await p.locator('#app').isVisible(),'autres espaces retirés de la vue '+tag);
  await p.keyboard.press('Escape');check(await p.locator('#ent').isVisible(),'Échap ne quitte pas une page '+tag);
  check(await p.locator('#en-navigation').isVisible()===(width>=1000),'navigation adaptée à la largeur '+tag);
  await fit(p,'espace '+tag);await shot(p,tag+'-accompagnements');
  for(const [v,slug] of [['crm','commercial'],['tarif','tarifs'],['resources','ressources'],['preuves','preuves'],['backups','sauvegarde']]){
   await enterpriseNav(p,v);check(p.url().includes('#/entreprise/'+slug),'navigation '+v+' '+tag);
   check(await p.locator('#en-navigation nav [aria-current=page]').getAttribute('data-en-nav')===v,'rubrique active '+v+' '+tag);
   await p.reload();await p.locator('#ent').waitFor();check(p.url().includes('#/entreprise/'+slug),'rechargement direct '+v+' '+tag);await fit(p,v+' '+tag);
  }
  await enterpriseNav(p,'resources');await enterpriseNav(p,'tarif');await p.goBack();await p.waitForTimeout(150);check(await p.locator('#en-resources').isVisible(),'retour navigateur '+tag);await p.goForward();await p.waitForTimeout(150);check(p.url().includes('/tarifs'),'suivant navigateur '+tag);
  if(width>=1000){await p.locator('#en-nav-toggle').click();check(!await p.locator('#en-navigation').isVisible(),'sidebar repliable '+tag);await p.reload();await p.locator('#ent').waitFor();check(!await p.locator('#en-navigation').isVisible(),'préférence conservée '+tag);await p.locator('#en-nav-toggle').click()}
  else{
   await p.locator('#en-nav-toggle').click();check(await p.locator('.en-navigation-layer').getAttribute('role')==='dialog','tiroir modal '+tag);
   await p.locator('.en-nav-close').focus();await p.keyboard.press('Shift+Tab');check(await p.locator('#en-navigation nav button').last().evaluate(e=>document.activeElement===e),'focus contenu dans le tiroir '+tag);
   await shot(p,tag+'-navigation');await p.keyboard.press('Escape');check(await p.locator('#en-nav-toggle').evaluate(e=>document.activeElement===e),'focus rendu au bouton '+tag);
   await p.locator('#en-nav-toggle').click();await p.locator('.en-nav-shade').click({position:{x:width-5,y:100}});check(!await p.locator('#en-navigation').isVisible(),'clic extérieur ferme le tiroir '+tag);
  }
  await enterpriseNav(p,'home');await act(p,'openrun');check(p.url().includes('mission=mission'),'mission dans l’adresse '+tag);await p.reload();await p.locator('#en-react-mission').waitFor();check((await p.locator('#ent .en-space').innerText()).includes('Entreprise Démonstration'),'mission retrouvée après recharge '+tag);
  await act(p,'continue');await p.locator('[data-prep]').first().check();await enterpriseNav(p,'crm');await enterpriseNav(p,'run');await act(p,'continue');check(await p.locator('[data-prep]').first().isChecked(),'préparation conservée entre rubriques '+tag);
  await act(p,'start');const started=(await state(p)).runs[0].st.a1.start;await enterpriseNav(p,'resources');await enterpriseNav(p,'home');await act(p,'quickrun');check((await state(p)).runs[0].st.a1.start===started,'chrono repris sans remise à zéro '+tag);await fit(p,'animation avec sidebar '+tag);await shot(p,tag+'-animation');
  await p.reload();await p.locator('#en-step').waitFor();check((await state(p)).runs[0].st.a1.start===started,'animation rechargée sans perte '+tag);
  await p.locator('#ent [data-act=headerspaces]').click();await p.locator('[data-header-go=cjoueurs]').click();await p.waitForURL('**/#/cjoueurs');check(!await p.locator('#ent').count()&&await p.locator('#app').isVisible(),'sortie vers Cabinet '+tag);
  await p.goBack();await p.locator('#ent').waitFor();check(p.url().includes('#/entreprise/live'),'retour navigateur dans Entreprise '+tag);
  await c.close();
 }
 {
  const {c,p}=await start(1024,'light','block',seed);await enterpriseNav(p,'resources');await p.setViewportSize({width:768,height:1024});await p.locator('#en-nav-toggle').click();await p.setViewportSize({width:1024,height:768});await p.waitForTimeout(150);check(await p.locator('#en-navigation').isVisible()&&!await p.locator('.en-navigation-layer').getAttribute('aria-modal'),'rotation du tiroir vers sidebar');check(!await p.locator('.en-workarea').evaluate(e=>e.inert),'contenu accessible après rotation');
  await p.evaluate(()=>entOpen('apres','mission'));await p.evaluate(()=>{window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='adnwin_ent')throw new DOMException('Quota simulé','QuotaExceededError');return window.originalSet.call(this,k,v)}});await p.locator('[data-b=ok]').fill('Brouillon conservé malgré la navigation');await text(p,'#en-save-recovery','Modifications non enregistrées');p.removeAllListeners('dialog');p.once('dialog',d=>d.dismiss());await p.goBack();await p.waitForTimeout(150);check(p.url().includes('/apres')&&(await p.locator('[data-b=ok]').inputValue()).includes('Brouillon conservé'),'retour navigateur annulé préserve le brouillon');await p.evaluate(()=>Storage.prototype.setItem=window.originalSet);await act(p,'saveretry');check((await state(p)).runs[0].st.a1.bilan.ok.includes('Brouillon conservé'),'brouillon récupéré après réessai');
  await p.goto(origin+'/#/entreprise/run?mission=inconnue');await p.locator('#en-react-missions').waitFor();check(p.url().includes('/accompagnements'),'mission absente ramène à la liste');
  await p.goto(origin+'/#/entreprise/planning?mission=mission&plan=999');await p.locator('[data-react-enterprise=planning]').waitFor();check(p.url().includes('plan=0'),'index de séance invalide normalisé');
  await p.goto(origin+'/#/entreprise/fiche?fiche=inconnue');await p.locator('#en-resources').waitFor();check(p.url().includes('/ressources'),'fiche absente ramène aux ressources');await c.close();
 }
 {
  const {c,p}=await start(1024,'light','allow',seed);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>navigator.serviceWorker.controller);await enterpriseNav(p,'resources');await c.setOffline(true);await p.reload();await p.locator('#en-resources').waitFor();check(p.url().includes('/ressources'),'page Entreprise rechargée hors ligne');await enterpriseNav(p,'home');check(await p.locator('[data-act=openrun]').isVisible(),'missions accessibles hors ligne');await c.close();
 }
 check(errors.length===0,'aucune erreur JavaScript '+JSON.stringify(errors));fs.writeFileSync(path.join(OUT,'resultats.json'),JSON.stringify({version:VERSION,count,errors},null,2));console.log(count+' contrôles espace Entreprise réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);if(browser)for(const c of browser.contexts())for(const p of c.pages())try{await shot(p,'echec');console.error((await p.locator('body').innerText()).slice(-1800))}catch(_){}console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
