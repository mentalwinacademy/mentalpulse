/* En-tête 2.63 : priorité tablette, menus tactiles, navigation et conservation des données.
 * Fixtures locales uniquement ; le contrôle hors ligne utilise le vrai service worker. */
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_HEADER_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-header263-'));
const VERSION=fs.readFileSync(path.join(ROOT,'src/build.py'),'utf8').match(/VERSION = '([^']+)'/)[1];
fs.mkdirSync(OUT,{recursive:true});let server,browser,origin,count=0;const errors=[],measurements=[];
function check(ok,label){assert.ok(ok,label);count++;console.log('OK '+label)}
async function go(p,r){await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(100)}
async function shot(p,n){await p.screenshot({path:path.join(OUT,n+'.png')})}
async function fit(p,label){check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sans débordement '+label)}
async function targets(p,sel,label){check(await p.locator(sel).evaluateAll(es=>es.filter(e=>e.checkVisibility()).every(e=>{const r=e.getBoundingClientRect();return r.width>=43.9&&r.height>=43.9})),'cibles 44 px '+label)}
async function visibleText(p,sel,label){check(await p.locator(sel).evaluate(e=>{const box=e.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(e);const style=getComputedStyle(e);if(e.id==='viewTitle'&&style.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)return style.whiteSpace==='nowrap'&&e.title===e.textContent.trim()&&box.width>0;return e.scrollWidth<=e.clientWidth+1&&[...range.getClientRects()].every(r=>r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1)}),'texte lisible et nom complet accessible '+label)}
async function noOverlap(p,sel,label){check(await p.locator(sel).evaluateAll(es=>{const rs=es.filter(e=>e.checkVisibility()).map(e=>e.getBoundingClientRect());return rs.every((r,i)=>rs.slice(i+1).every(s=>r.right<=s.left+.5||s.right<=r.left+.5||r.bottom<=s.top+.5||s.bottom<=r.top+.5))}),'commandes distinctes '+label)}
async function fullRows(p,label){check(await p.locator('#headerToolActions>button').evaluateAll(es=>es.every(e=>e.getBoundingClientRect().width>=e.parentNode.getBoundingClientRect().width-1)),'commandes sur toute la largeur '+label)}
async function spacesAnchor(p,selector,label){
 check(await p.locator('#headerPanel .hp-card').evaluate((e,selector)=>{const r=e.getBoundingClientRect(),b=document.querySelector(selector).getBoundingClientRect();return Math.abs(r.top-b.bottom-8)<=1&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.left<=b.right&&r.right>=b.left&&(b.left+360>innerWidth-16||Math.abs(r.left-b.left)<=1)},selector),'menu sous son bouton '+label);
}
async function tool(p,id){if(id==='bResp')await p.evaluate(()=>document.querySelector('[data-resp]').click());else await p.locator('#'+id).click()}
const fixture={cur:'ath',players:{ath:{updated:1,data:{'f-nom':'Camille Martin-Dupont','f-sport':'basket','p-notes':'Note de démonstration à conserver'}},coach:{updated:1,data:{'f-nom':'Alex Coach Démo','f-sport':'coach'}},cab:{updated:1,data:{'f-nom':'Morgan Cabinet Démo','f-sport':'cabinet'}}},alias:{},meta:{}};
async function start(width,height,theme='light',opt={}){
 const c=await browser.newContext({viewport:{width,height},deviceScaleFactor:opt.scale||1,colorScheme:theme,hasTouch:width<1400,serviceWorkers:opt.offline?'allow':'block',reducedMotion:'reduce'});
 await c.addInitScript(({fixture,long})=>{localStorage.setItem('adnwin_welcome','1');if(!localStorage.getItem('headerSeed')){localStorage.setItem('headerSeed','1');if(long)fixture.players.ath.data['f-nom']='Alexandrine de Saint-Exupéry Martin-Dupont-Lefebvre-Delacroix';localStorage.setItem('adnwin_db_v2',JSON.stringify(fixture))}},{fixture,long:opt.long});
 const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok&&window.scOpen&&document.querySelector('#bSeance')?.dataset.st);return {c,p};
}
(async()=>{
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
 browser=await pw.chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 // Portrait et paysage des tablettes prioritaires ; petits écrans et bureau en complément.
 for(const [w,h,theme] of [[768,1024,'light'],[810,1080,'light'],[820,1180,'light'],[1024,768,'light'],[1180,820,'light'],[768,1024,'dark'],[1024,768,'dark'],[320,740,'light'],[390,844,'light'],[1440,900,'light']]){
  const tag=w+'x'+h+'-'+theme,{c,p}=await start(w,h,theme);
  await targets(p,'.appbar>button,.appbar>a','accueil '+tag);await noOverlap(p,'.appbar>button,.appbar>a','accueil '+tag);check(await p.locator('#bHeaderSettings').isVisible(),'réglages directs accueil '+tag);
  await p.locator('#bHeaderSettings').click();await p.waitForURL('**/#/reglages');check(p.url().endsWith('#/reglages'),'accès réglages '+tag);await p.locator('#bBack').click();await p.waitForURL('**/#/accueil');check(p.url().endsWith('#/accueil'),'retour accueil '+tag);
  await p.locator('#bSpace').click();await spacesAnchor(p,'#bSpace','accueil '+tag);await p.keyboard.press('Escape');
  await go(p,'joueur');await visibleText(p,'#viewTitle','nom '+tag);await targets(p,'.appbar>button,.appbar>a','dossier '+tag);await noOverlap(p,'.appbar>button,.appbar>a,.appbar>.ttl','dossier '+tag);await fit(p,'dossier '+tag);
  check(/athlètes|page précédente/.test(await p.locator('#bBack').getAttribute('aria-label')),'retour contextualisé (page précédente depuis 5.12.166) '+tag);check(!await p.locator('#bHeaderSettings').isVisible(),'réglages secondaires dossier '+tag);
  if(w>=600){check(await p.locator('#bSpace').isVisible(),'espace visible tablette '+tag);check(await p.locator('#bSeance').isVisible(),'séance visible tablette '+tag);check(await p.locator('#bTools').count()===0&&await p.locator('#bRail').count()===0,'plus de bouton Outils ni de rail replié '+tag)}
  const m=await p.locator('.appbar').evaluate(e=>({headerHeight:e.getBoundingClientRect().height,titleWidth:document.querySelector('.ttl').getBoundingClientRect().width}));measurements.push({width:w,height:h,theme,...m});await shot(p,tag+'-dossier');
  await p.locator('#bFind').click();await p.waitForFunction(()=>document.activeElement===document.getElementById('foQ'));check(await p.locator('#foQ').evaluate(e=>document.activeElement===e),'recherche directement accessible '+tag);await p.keyboard.press('Escape');check(await p.locator('#bFind').evaluate(e=>document.activeElement===e),'focus recherche restauré '+tag);
  check(await p.locator('#bSeance').isVisible(),'séance explicite '+tag);await targets(p,'.appbar>button,.appbar>a','en-tête '+tag);
  await tool(p,'bResp');check(await p.locator('#resp').isVisible()&&!await p.locator('#headerPanel').isVisible(),'respiration ouverte seule '+tag);await p.keyboard.press('Escape');check(!await p.locator('#resp').isVisible(),'respiration refermée '+tag);
  await tool(p,'bSeance');check(await p.locator('#seance').innerText().then(t=>t.includes('Camille Martin-Dupont')),'séance dans le bon dossier '+tag);await p.locator('#seance [data-act="close"]').click();
  // Depuis le dossier, la sélection ne crée ni ne remplace la personne en cours.
  if(w>=600)await p.locator('#bSpace').click();else{await p.evaluate(()=>{location.hash='#/accueil'});await p.waitForTimeout(300);await p.locator('#bSpace').click()}
  await spacesAnchor(p,'#bSpace','dossier '+tag);await shot(p,tag+'-espaces');await p.locator('[data-header-go="cjoueurs"]').click();await p.waitForURL('**/#/cjoueurs');await p.waitForFunction(t=>document.querySelector('#headerSpaceLabel').textContent===t,'Cabinet');check(p.url().endsWith('#/cjoueurs')&&await p.locator('#headerSpaceLabel').innerText()==='Cabinet','changement Cabinet '+tag);
  if(w>=600)await p.locator('#bSpace').click();else{await p.evaluate(()=>{location.hash='#/accueil'});await p.waitForTimeout(300);await p.locator('#bSpace').click()}
  await p.locator('[data-header-go="sjoueurs"]').click();await p.waitForURL('**/#/sjoueurs');await p.waitForFunction(t=>document.querySelector('#headerSpaceLabel').textContent===t,'Mentorat');check(p.url().endsWith('#/sjoueurs')&&await p.locator('#headerSpaceLabel').innerText()==='Mentorat','changement Mentorat '+tag);
  if(w>=600)await p.locator('#bSpace').click();else{await p.evaluate(()=>{location.hash='#/accueil'});await p.waitForTimeout(300);await p.locator('#bSpace').click()}
  await p.locator('[data-header-go="entreprise"]').click();check(await p.locator('#ent').isVisible(),'changement Entreprise '+tag);await targets(p,'#ent .en-bar button','entreprise '+tag);await noOverlap(p,'#ent .en-bar>button','entreprise '+tag);
  await p.locator('#ent [data-act="exit"]').click();check(await p.locator('#ent .en-ex').isVisible(),'aide incident accessible '+tag);await p.locator('#ent [data-act="exitx"]').click();await shot(p,tag+'-entreprise');
  await p.locator('#ent [data-act="headerspaces"]').click();check(await p.locator('#ent #headerPanel').isVisible(),'sélecteur commun dans Entreprise '+tag);await spacesAnchor(p,'#ent [data-act="headerspaces"]','Entreprise '+tag);await p.keyboard.press('Escape');check(await p.locator('#ent').isVisible()&&!await p.locator('#headerPanel').isVisible(),'Échap ferme uniquement le sélecteur '+tag);check(await p.locator('#ent [data-act="headerspaces"]').evaluate(e=>document.activeElement===e),'focus Entreprise restauré '+tag);
  await p.locator('#ent [data-act="new"]').click();check((await p.locator('#ent .en-bar [data-v]').getAttribute('aria-label')).includes('accompagnements'),'retour entreprise contextualisé '+tag);await p.locator('#en-org').fill('Entreprise Démo');await p.locator('#ent .en-bar [data-v="home"]').click();check(await p.locator('#ent [data-act="new"]').isVisible(),'retour liste entreprise '+tag);
  await p.locator('#ent [data-act="headerspaces"]').click();await p.locator('[data-header-go="joueurs"]').click();await p.waitForURL('**/#/joueurs');check(!await p.locator('#ent').isVisible()&&p.url().endsWith('#/joueurs'),'sortie vers Athlètes '+tag);
  await go(p,'joueur');check(await p.locator('#viewTitle').innerText()==='Camille Martin-Dupont','personne conservée '+tag);check(await p.evaluate(async()=>JSON.parse(await ADNIDB.get('db')).players.ath.data['p-notes'])==='Note de démonstration à conserver','données dossier conservées '+tag);
  await go(p,'tests');check(await p.locator('#viewTitle').innerText()==='Tests'&&(await p.locator('#viewSub').innerText()).includes('Camille Martin-Dupont'),'hiérarchie page et personne '+tag);await fit(p,'tests '+tag);await shot(p,tag+'-tests');
  await c.close();
 }
 // Nom long, texte à 200 %, repli du header et position du rail lors du défilement.
 for(const [w,h,zoom] of [[320,740,1],[768,1024,1],[1024,768,1],[1024,768,2]]){
  const {c,p}=await start(w/zoom,h/zoom,'light',{long:true,scale:zoom});await go(p,'joueur');await visibleText(p,'#viewTitle','nom long '+w+' zoom '+zoom);await fit(p,'nom long '+w+' zoom '+zoom);await noOverlap(p,'.appbar>button,.appbar>a,.appbar>.ttl','nom long '+w+' zoom '+zoom);
  await p.evaluate(()=>scrollTo(0,500));check(await p.locator('.appbar').evaluate(e=>Math.abs(e.getBoundingClientRect().top)<=1),'header fixé après défilement '+w+' zoom '+zoom);
  if(w===1024&&zoom===1){check(await p.evaluate(()=>document.querySelector('.rail').getBoundingClientRect().top>=document.querySelector('.appbar').getBoundingClientRect().bottom-1),'rail sous le header variable');}
  check(await p.locator('#bSeance').isVisible(),'séance visible nom long '+w+' zoom '+zoom);await shot(p,'nom-long-'+w+'-zoom-'+zoom);await c.close();
 }
 // Rotation d’une tablette avec le menu ouvert ; ancrage sur le vrai header Entreprise.
 {
  const {c,p}=await start(810,1080,'light',{long:true});await go(p,'joueur');
  for(const [width,height] of [[1080,810],[810,1080]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(100);
   check(await p.locator('#bSeance').isVisible(),'commandes conservées après rotation '+width);
  }
  await p.locator('#bSpace').click();
  for(const [width,height] of [[1080,810],[810,1080]]){await p.setViewportSize({width,height});await p.waitForTimeout(100);await spacesAnchor(p,'#bSpace','rotation '+width)}
  await p.locator('[data-header-go="entreprise"]').click();await p.locator('#ent [data-act="new"]').click();await p.setViewportSize({width:320,height:740});await p.locator('#ent [data-act="headerspaces"]').click();
  await spacesAnchor(p,'#ent [data-act="headerspaces"]','Entreprise petit écran');
  await shot(p,'entreprise-menu-petit-ecran');await p.keyboard.press('Escape');await c.close();
 }
 // Une séance active reste signalée, peut être reprise et ne perd pas ses notes.
 {
  const {c,p}=await start(820,1180);await go(p,'joueur');await tool(p,'bSeance');await p.locator('#seance [data-act="start"]').click();await p.locator('#seance [data-act="close"]').click();await p.waitForFunction(()=>document.querySelector('#bSeance').classList.contains('live'));
  check((await p.locator('#bSeance').getAttribute('aria-label')).includes('en cours'),'séance active signalée et nommée');await shot(p,'tablette-seance-active');await tool(p,'bSeance');check(await p.locator('#seance [data-act="close"]').innerText()==='Réduire','vraie reprise de la séance active');await p.locator('#seance [data-act="close"]').click();await c.close();
 }
 // Le vrai cache permet de retrouver les menus et de changer d’espace sans réseau.
 {
  const {c,p}=await start(810,1080,'light',{offline:true});await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>navigator.serviceWorker.controller);await c.setOffline(true);await p.reload();await p.waitForFunction(()=>window.adnSpaces&&window.entOpen&&window.scOpen);await go(p,'joueur');await tool(p,'bResp');check(await p.locator('#resp').isVisible(),'respiration depuis Plus hors ligne');await p.keyboard.press('Escape');await p.locator('#bSpace').click();await p.locator('[data-header-go="entreprise"]').click();check(await p.locator('#ent').isVisible(),'sélecteur et Entreprise hors ligne');await p.locator('#ent [data-act="close"]').click();await p.waitForURL('**/#/accueil');check(p.url().endsWith('#/accueil'),'sortie explicite vers accueil hors ligne');check((await p.evaluate(()=>caches.keys())).some(k=>new RegExp('^adnwin-'+VERSION.replace(/\./g,'\\.')+'-[a-f0-9]{16}$').test(k)),'cache version '+VERSION);await c.close();
 }
 check(errors.length===0,'aucune erreur JavaScript '+JSON.stringify(errors));fs.writeFileSync(path.join(OUT,'resultats.json'),JSON.stringify({version:VERSION,count,errors,measurements},null,2));console.log(count+' contrôles header réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);if(browser)for(const c of browser.contexts())for(const p of c.pages())try{await shot(p,'echec');console.error((await p.locator('body').innerText()).slice(-1600))}catch(_){}console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
