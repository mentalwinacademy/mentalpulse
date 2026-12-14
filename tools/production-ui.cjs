/* Production regressions: responsive layouts and menus. Local synthetic records only. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_PRODUCTION_UI_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-ui24-'));fs.mkdirSync(OUT,{recursive:true});
let count=0;const errors=[];function check(v,label){assert.ok(v,label);count++}
(async()=>{const server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'text/html');res.end(fs.readFileSync(f))});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=process.env.ADN_UI_ORIGIN||'http://127.0.0.1:'+server.address().port,b=await (process.env.ADN_UI_BROWSER==='webkit'?webkit:chromium).launch({executablePath:process.env.ADN_UI_BROWSER==='webkit'?undefined:process.env.CHROMIUM||undefined});
async function start(width,n=3,theme='light',height=844) {const c=await b.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:'reduce',serviceWorkers:'block'});await c.route('**/api/**',r=>r.fulfill({status:503,body:'{}'}));await c.addInitScript(({n,theme})=>{if(localStorage.getItem('ui24'))return;localStorage.setItem('ui24','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_theme',theme);localStorage.setItem('adnwin_db_v2',JSON.stringify({cur:'demo',players:{demo:{updated:1,data:{'f-nom':'Camille Démonstration','f-sport':'basket',__tests:{checkup:Array.from({length:n},(_,i)=>({id:'draft'+i,date:'2026-11-12',answers:{}}))}}}},alias:{},meta:{}}))},{n,theme});const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ADN Win'))errors.push(m.text())});await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);return {c,p}}
async function go(p,r){await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(420);check(await p.locator('[data-interface-error]:visible').count()===0,'rendu '+r)}
async function shot(p,name){await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,name+'.png')})}
try {for(const [width,theme] of [[320,'light'],[360,'light'],[390,'light'],[430,'light'],[599,'light'],[600,'light'],[768,'light'],[1024,'light'],[1280,'light'],[390,'dark']]){const {c,p}=await start(width,3,theme),tag=width+'-'+theme;
 await p.locator('#bSpace').click();
 const spaceButtons=p.locator('#headerSpacesView button');
 check((await spaceButtons.allTextContents()).every(t=>t.trim().length>0),'chaque espace possède un libellé '+tag);
 await p.getByRole('button',{name:'Mentorat — coachs et coachs sportifs',exact:true}).click();
 check(p.url().endsWith('#/sjoueurs'),'Mentorat mène à la liste des coachs '+tag);await go(p,'accueil');
 const summaries=p.locator('.home-followup-options>summary');await summaries.first().click();
 check(await p.locator('.home-followup-menu>button').first().evaluate(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e}),'menu hors découpage '+tag);await p.keyboard.press('Escape');check(await p.locator('.home-followup-options[open]').count()===0,'Échap ferme '+tag);check(await summaries.first().evaluate(e=>document.activeElement===e),'focus rendu '+tag);await shot(p,tag+'-menu-ferme');
 await summaries.first().click();await p.locator('.home-title').click();check(await p.locator('.home-followup-options[open]').count()===0,'clic extérieur ferme '+tag);
 await summaries.first().click();await p.locator('#hSearch').focus();check(await p.locator('.home-followup-options[open]').count()===0,'sortie clavier ferme '+tag);
 await p.locator('#homeFollowups summary').filter({hasText:/^Voir /}).click();await summaries.first().click();await summaries.nth(1).focus();await p.keyboard.press('Enter');await p.waitForTimeout(50);check(await p.locator('.home-followup-options[open]').count()===1,'ouverture exclusive clavier '+tag);await p.keyboard.press('Escape');check(await summaries.nth(1).evaluate(e=>document.activeElement===e),'focus dernier suivi '+tag);
 await summaries.first().click();await shot(p,tag+'-suivis');/* avant la liste des tests : elle retire les passations vides du jeu d'essai (5.12.54) */check(await p.locator('.home-followup-row').first().evaluate(e=>{const s=getComputedStyle(e),a=getComputedStyle(e.firstElementChild),z=getComputedStyle(e.querySelector('summary'));return parseFloat(s.borderTopWidth)===1&&parseFloat(a.borderTopWidth)===0&&parseFloat(a.borderTopLeftRadius)>0&&parseFloat(z.borderTopRightRadius)>0&&parseFloat(getComputedStyle(e.querySelector('details')).borderTopWidth)===0&&parseFloat(getComputedStyle(e.querySelector('details')).marginBottom)===0}),'bordure unique et coins des suivis '+tag);await go(p,'joueur');check(await p.locator('.home-followup-options[open]').count()===0,'navigation ferme '+tag);
 if(width<600){check(await p.locator('#viewTitle').evaluate(e=>getComputedStyle(e).whiteSpace==='nowrap'&&getComputedStyle(e).textOverflow==='ellipsis'&&e.title===e.textContent.trim()),'nom entier accessible sans coupure '+tag);check(await p.locator('#viewSub').evaluate(e=>getComputedStyle(e).whiteSpace==='nowrap'&&e.title===e.textContent.trim()),'contexte entier accessible '+tag)}await shot(p,tag+'-dossier');
 await go(p,'tests');check(await p.locator('.questionnaire-discovery').evaluate(e=>{const r=e.getBoundingClientRect(),button=e.querySelector('button').getBoundingClientRect(),note=e.querySelector('span').getBoundingClientRect();return note.y>=button.bottom+7||note.x>=button.right+7}),'aide du catalogue groupée '+tag);await shot(p,tag+'-catalogue');
 await go(p,'plus');check(await p.locator('.tool-list').first().evaluate(e=>getComputedStyle(e).overflow==='hidden'&&parseFloat(getComputedStyle(e).borderRadius)>0),'listes arrondies découpées '+tag);await shot(p,tag+'-plus');

 await go(p,'accueil');await p.locator('#goEnt').click();await p.locator('#ent [data-act=new]').click();check(await p.locator('#ent .en-space b').evaluate(e=>{const r=e.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(e);return [...range.getClientRects()].every(q=>q.left>=r.left-1&&q.right<=r.right+1)&&getComputedStyle(e).overflowWrap!=='anywhere'||innerWidth>=600}),'titre Entreprise sans coupure arbitraire '+tag);
 if(width<600){check(await p.locator('#ent .en-bar').evaluate(e=>e.getBoundingClientRect().height<=120),'en-tête compact '+tag);check(await p.locator('#ent .en-space b').evaluate(e=>{const range=document.createRange();range.selectNodeContents(e);return range.getClientRects().length===1}),'titre Nouvel accompagnement sur une ligne '+tag)}
 for(const s of ['#en-nav-toggle','[data-act=exit]','[data-act=close]'])check(await p.locator('#ent '+s).evaluate(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.right<=innerWidth&&r.left>=0}),'commande en-tête accessible '+s+' '+tag);await shot(p,tag+'-entreprise');await c.close();console.log('OK '+tag);
 }
 // Short viewports reproduce the landscape menu falling below the visible page.
 async function menuFits(p,tag){
  await p.waitForTimeout(150);
  const menu=p.locator('.home-followup-options[open] .home-followup-menu');
  check(await menu.evaluate(e=>{const r=e.getBoundingClientRect(),v=visualViewport,top=Math.max(v?.offsetTop||0,document.querySelector('.appbar').getBoundingClientRect().bottom),bottom=(v?.offsetTop||0)+(v?.height||innerHeight);return r.left>=0&&r.right<=innerWidth&&r.top>=top&&r.bottom<=bottom}),'options entièrement dans la zone visible '+tag);
  for(const button of await menu.locator('button').all())check(await button.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),'action accessible sans défiler '+tag);
 }
 for(const [width,height,theme]of [[320,568,'light'],[390,664,'light'],[750,342,'light'],[844,390,'light'],[750,240,'light'],[390,664,'dark']]){
  const {c,p}=await start(width,3,theme,height),tag=width+'x'+height+'-'+theme;
  await p.waitForTimeout(450);await p.locator('.home-followup-options>summary').first().click();await menuFits(p,tag);await shot(p,tag+'-options');
  await p.evaluate(()=>window.scrollBy(0,20));await menuFits(p,tag+' après défilement');
  await p.setViewportSize({width:height,height:width});await menuFits(p,tag+' après rotation');
  await p.keyboard.press('Escape');check(await p.locator('.home-followup-options[open]').count()===0,'Échap après rotation '+tag);
  await p.setViewportSize({width,height});
  await p.locator('#homeFollowups summary').filter({hasText:/^Voir /}).click();
  await p.waitForTimeout(450);await p.locator('.home-followup-options>summary').last().click();await menuFits(p,tag+' suivi développé');
  const reminders=await p.locator('.home-followup-options').count();
  await p.locator('.home-followup-options[open] [data-mode=later]').click();
  check(await p.locator('.home-followup-options').count()===reminders-1,'rappel réellement reporté '+tag);
  check(await p.locator('.home-followup-options[open]').count()===0,'report effectif depuis le menu repositionné '+tag);await c.close();
 }
 for(const n of [0,1,2,4]){const {c,p}=await start(390,n);const text=await p.locator('#homeFollowups').innerText();check(n===0?!await p.locator('#homeFollowups').isVisible():n===1?!text.includes('autre suivi'):n===2?text.includes('Voir l’autre suivi'):text.includes('Voir les 3 autres suivis'),'décompte '+n);if(n===2)await shot(p,'390-light-singulier');await c.close()}
 check(errors.length===0,'aucune erreur '+JSON.stringify(errors));console.log(count+' contrôles de finition réussis. Captures : '+OUT);
}finally{await b.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);process.exitCode=1});
