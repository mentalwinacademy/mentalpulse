/* 5.12.155 : point du jour des athlètes d’un coach accompagné, de bout en bout (vraie boîte en mémoire, vrai paquet superv).
   paquets supervisés assemblés par le serveur réel, accès/dépôts supervisés simulés.
   Aucun compte réel ni dépôt en production. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm'),assert=require('node:assert/strict'),os=require('node:os'),crypto=require('node:crypto');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw;
function expect(loc){async function poll(fn,label){const end=Date.now()+7000;while(Date.now()<end){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,70))}throw new Error(label+' : '+loc)}return {toBeVisible:()=>poll(()=>loc.isVisible(),'élément visible attendu'),toBeDisabled:()=>poll(()=>loc.isDisabled(),'bouton désactivé attendu'),toBeFocused:()=>poll(()=>loc.evaluate(e=>document.activeElement===e),'focus attendu'),toHaveValue:v=>poll(async()=>await loc.inputValue()===v,'valeur '+v+' attendue'),toContainText:t=>poll(async()=>(await loc.textContent()).includes(t),'texte '+t+' attendu')}}
const ROOT=path.resolve(__dirname,'..'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-coachnav-'));let count=0,server,browser;
let LAST='';function check(ok,label){assert.ok(ok,label);LAST=label;count++}
const loadModule=async f=>import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(f,'utf8')).toString('base64'));
(async()=>{
 const {onRequest}=await loadModule(path.join(ROOT,'functions/api/box/[id].js'));
 const values=new Map(),BOX={get:async(k,type)=>{const x=values.get(k);return x==null?null:type==='json'?JSON.parse(x):x},put:async(k,v)=>values.set(k,v),delete:async k=>values.delete(k),list:async({prefix})=>({keys:[...values.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name})),list_complete:true})};
 const bundle=await loadModule(path.join(ROOT,'functions/_lib/sup-bundle.js')),source=fs.readFileSync(path.join(ROOT,'functions/api/sup/[op].js'),'utf8'),sandbox={...bundle};vm.createContext(sandbox);vm.runInContext(source.match(/const ATH_IDS = .*;/)[0]+'\n'+source.match(/const isCsFile = .*;/)[0]+'\n'+source.match(/const isAtFile = .*;/)[0]+'\n'+source.match(/const isOutilsFile = .*;/)[0]+'\n'+source.slice(source.indexOf('function bundleFor('),source.indexOf('function testsOf('))+'\nthis.assemble=bundleFor;',sandbox);
 server=http.createServer(async(req,res)=>{try{let url=new URL(req.url,'http://localhost'),chunks=[];for await(const c of req)chunks.push(c);if(url.pathname.startsWith('/api/box/')){const request=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Buffer.concat(chunks)})});const out=await onRequest({request,params:{id:url.pathname.split('/').pop()},env:{BOX}});res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()));return}let f=path.join(ROOT,'public',decodeURIComponent(url.pathname));if(!f.startsWith(path.join(ROOT,'public')+path.sep)&&f!==path.join(ROOT,'public')){res.writeHead(403);res.end();return}if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'application/octet-stream');res.end(fs.readFileSync(f))}catch(e){res.writeHead(500);res.end(String(e))}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),headless:true});const errors=[];
 async function context(width=390,scheme='light'){const c=await browser.newContext({viewport:{width,height:844},colorScheme:scheme,serviceWorkers:'block',acceptDownloads:true});await c.addInitScript(()=>{window.showSaveFilePicker=undefined});c.on('page',p=>{p.setDefaultTimeout(7000);p.on('pageerror',e=>errors.push('['+LAST+'] '+e.message+' ('+new URL(p.url()).pathname+') '+String(e.stack||'').split('\n').slice(1,4).join(' | ')));p.on('dialog',d=>d.accept())});return c}
 const STATS=[];
 const CO=[];let COST={};let INBOX=[];let DOCS=[];let SGET=null;let CERTS=[];
 const MSGT=crypto.randomBytes(32).toString('base64url'),MSGS=[];
 async function sup({af=undefined,offre='super',niveau='complet',tests=null,width=390,scheme='light',key=true,fail=false,sk=null,sync=null,link=null,athl=0,identOk=false,fil=false,par=false,csp=false,todo=null}={}){
  const c=await context(width,scheme),p=await c.newPage(),deposits=[],k=crypto.randomBytes(32);let depFail=false,bootFail=fail;
  await c.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop();if(op==='app'){if(bootFail){await r.abort();return}await r.fulfill({json:{ok:true,sk,nom:'Alex Démo',niveau,offre,tests,athl,identOk,...(fil?{fil:true}:{}),...(csp?{csp:true}:{}),...(todo?{todo}:{}),exp:Date.now()+864e5*30,mois:{deb:{checkup:new Date().toISOString()}},af:af!==undefined?af:offre==='athlete'&&Array.isArray(tests)&&tests.includes('checkup')?{t:{id:'checkup',at:Date.now()-6e4},c:[],x:[]}:null,css:bundle.CSS,js:sandbox.assemble(niveau==='complet',tests,offre,undefined,undefined,undefined,offre==='super'&&athl>0,csp)}})}else if(op==='sget'&&sync){if(sync.v)await r.fulfill({json:{ok:true,at:sync.v.at,d:sync.v.d}});else await r.fulfill({status:404,json:{e:'vide'}})}else if(op==='sget'){await r.fulfill(SGET?{json:{ok:true,at:Date.now(),d:SGET}}:{status:404,json:{e:'vide'}})}else if(op==='sput'&&sync){const b=r.request().postDataJSON();if(sync.v&&(b.base||0)<sync.v.at){await r.fulfill({status:409,json:{e:'conflit',at:sync.v.at}});return}sync.v={at:(sync.v?sync.v.at:Date.now())+1,d:b.d};sync.puts=(sync.puts||0)+1;await r.fulfill({json:{ok:true,at:sync.v.at}})}else if(op==='doc'&&r.request().postDataJSON().s==='fil'){const iv=crypto.randomBytes(12),ci=crypto.createCipheriv('aes-256-gcm',k,iv),ct=Buffer.concat([ci.update(JSON.stringify({t:MSGT}),'utf8'),ci.final(),ci.getAuthTag()]);await r.fulfill({json:{ok:true,s:'fil',at:Date.now(),d:{iv:iv.toString('base64url'),ct:ct.toString('base64url')}}})}else if(op==='msg'){const b=r.request().postDataJSON();if(b.act==='put'){MSGS.push({id:(Date.now()+MSGS.length).toString(36)+'-'+(par?'p':'a')+'-abcd',at:Date.now()+MSGS.length,f:par?'p':'a',d:b.d});await r.fulfill({json:{ok:true}})}else if(b.act==='del'){const i=MSGS.findIndex(m=>m.id===b.id);if(i>-1)MSGS.splice(i,1);await r.fulfill({json:{ok:true}})}else await r.fulfill({json:{ok:true,items:MSGS.filter(m=>m.at>(b.since||0)),me:par?'p':'a'}})}else if(op==='stat'){STATS.push(r.request().postDataJSON());await r.fulfill({json:{ok:true}})}else if(op==='dep'){if(depFail){await r.abort();return}deposits.push(r.request().postDataJSON());await r.fulfill({json:{ok:true}})}else if(op==='coach'){const b=r.request().postDataJSON();CO.push(b);if(b.act==='create')await r.fulfill({status:201,json:{ok:true,k:'a'.repeat(64),code:'B'.repeat(40)}});else if(b.act==='list')await r.fulfill({json:{ok:true,items:[Object.assign({k:'a'.repeat(64),nom:'ZK',actif:true,envoi:CO.some(x=>x.act==='set'&&x.envoi===true),cgu:null},COST)],catalogue:[{id:'checkup',title:'Check-up de l’athlète',offres:['super','athlete']},{id:'poulsathlete',title:'Pouls',offres:['super','athlete']},{id:'trameathlete',title:'Trame',offres:['super']}]}});else if(b.act==='dlist')await r.fulfill({json:{ok:1,items:DOCS.map(x=>({s:x.s,at:x.at,m:x.m}))}});else if(b.act==='dput'){DOCS=DOCS.filter(x=>x.s!==b.s).concat([{s:b.s,at:Date.now(),m:b.m,d:b.d}]);await r.fulfill({json:{ok:1}})}else if(b.act==='dget'){const x=DOCS.find(y=>y.s===b.s);await r.fulfill(x?{json:{ok:1,d:x.d}}:{status:404,json:{e:'absent'}})}else if(b.act==='ddel'){DOCS=DOCS.filter(x=>x.s!==b.s);await r.fulfill({json:{ok:1}})}else if(b.act==='glist')await r.fulfill({json:{ok:1,items:CERTS.map(x=>({n:x.n,t:x.t,o:x.o,d:x.d,mime:x.mime,at:Date.now(),vu:x.vu||0,st:x.st||0}))}});else if(b.act==='gput'){CERTS=CERTS.filter(x=>x.n!==b.n).concat([{n:b.n,t:b.t,o:b.o,d:b.d,mime:b.mime,f:b.f}]);await r.fulfill({json:{ok:1,items:CERTS.map(x=>({n:x.n,t:x.t,o:x.o,d:x.d,mime:x.mime,at:Date.now(),vu:x.vu||0,st:x.st||0}))}})}else if(b.act==='gdel'){CERTS=CERTS.filter(x=>x.n!==b.n);await r.fulfill({json:{ok:1,items:CERTS}})}else if(b.act==='inbox')await r.fulfill({json:{ok:1,items:INBOX.slice()}});else if(b.act==='rdel'){INBOX=INBOX.filter(x=>x.id!==b.id);await r.fulfill({json:{ok:1}})}else if(b.act==='set'){if(b.af!==undefined)COST.af=b.af&&Object.assign({},COST.af&&COST.af.pj?{pj:COST.af.pj}:{},b.af,{t:b.af.t&&{id:b.af.t.id,at:Date.now()},x:(b.af.x||[]).map(x=>Object.assign({at:Date.now()},x))});for(const f of ['bilan','bilanH','tele','note'])if(b[f]!==undefined)COST[f]=b[f];await r.fulfill({json:{ok:true}})}else await r.fulfill({json:{ok:true}})}else await r.fulfill({json:{ok:true}})});
  const url=link||origin+'/superv/#demo-'+crypto.randomBytes(6).toString('hex')+(key?'~'+k.toString('base64url'):'');await p.goto(url);
  return {c,p,deposits,k,url,setFail:v=>depFail=v,setBoot:v=>bootFail=v};
 }
 async function accept(p){await expect(p.locator('#sup-cgu-ok')).toBeVisible();const next=p.locator('#sup-cgu-go');check(await next.isDisabled(),'consentement : Continuer désactivé avant accord');check(await next.evaluate(e=>{const r=e.getBoundingClientRect();return r.height>=44&&r.width>=44&&parseFloat(getComputedStyle(e).fontSize)>=14}),'consentement : cible tactile et texte lisibles');check(!(await p.locator('details').first().getAttribute('open')),'conditions complètes repliées et accessibles');await p.locator('#sup-cgu-ok').check();if(await p.locator('#sup-maj').count()){await expect(p.locator('#sup-cgu-go')).toBeDisabled();await p.locator('#sup-maj').check();check(true,'majorité toujours requise')}check(await next.isEnabled(),'consentement : Continuer activé après les accords requis');await p.keyboard.press('Tab');await next.focus();check(await next.evaluate(e=>{const s=getComputedStyle(e);return document.activeElement===e&&s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2}),'consentement : focus clavier visible');await next.press('Enter')}
 async function go(p,r){await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(180)}
 /* 5.12.159 : menus de l'espace des coachs (ordinateur, tablette, téléphone, sombre, niveau fiche, parcours coach sportif, athlète suivi inchangé) */
 const noOverflow=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
 // téléphone, complet
 let s=await sup({offre:'super',niveau:'complet'});await accept(s.p);await s.p.waitForTimeout(400);
 await expect(s.p.locator('.sup-tabs')).toBeVisible();check(await s.p.locator('.sup-tabs .st-i').count()===5,'téléphone : quatre onglets et « Plus »');
 check(!(await s.p.locator('.sn-items').isVisible()),'téléphone : menus du haut masqués');
 check(await s.p.locator('[data-view="home"] h2').innerText()==='Tableau de bord','tableau de bord à l’ouverture');
 check(await s.p.locator('.sup-tabs .st-i.on').innerText()==='Tableau de bord','onglet actif marqué');
 check(await s.p.locator('#sup-pj').count()===0&&await s.p.locator('#sup-car').count()===0,'tableau de bord : pas de cartes du terrain');
 check(await noOverflow(s.p),'téléphone : sans débordement');await s.p.screenshot({path:path.join(OUT,'tel-tableau.png'),fullPage:true});
 await s.p.locator('.sup-tabs [data-nav="athletes"]').click();await expect(s.p.locator('[data-view="athletes"]')).toBeVisible();
 await s.p.locator('.sup-ath-add').click().catch(()=>{});const rep=s.p.locator('.sup-ath input[type=text]').first();await rep.fill('AB');await s.p.locator('.sup-ath select').first().selectOption({index:1});await s.p.locator('.sup-ath button.act').first().click();await s.p.waitForTimeout(300);
 await expect(s.p.locator('.sup-ath-go')).toBeVisible();check(true,'mes athlètes : athlète ajouté, accès à ses tests');
 await s.p.locator('.sup-ath-go a[href="#/tests"]').click();await expect(s.p.locator('.sup-who')).toContainText('AB');check(await s.p.locator('[data-react-portal="catalogue"]').count()===1,'tests : athlète en cours et catalogue');
 await s.p.locator('.sup-tabs [data-nav="terrain"]').click();await expect(s.p.locator('#sup-car')).toBeVisible();await expect(s.p.locator('#sup-pj')).toBeVisible();check(true,'le terrain : carnets et point du jour');
 check(await noOverflow(s.p),'terrain : sans débordement');await s.p.screenshot({path:path.join(OUT,'tel-terrain.png'),fullPage:true});
 await s.p.locator('.sup-tabs [data-nav="plus"]').click();await expect(s.p.locator('#sup-more')).toBeVisible();const more=await s.p.locator('#sup-more').innerText();
 check(more.includes('Groupes')&&more.includes('Outils')&&more.includes('Mon suivi'),'« Plus » : groupes, outils, mon suivi');await s.p.screenshot({path:path.join(OUT,'tel-plus.png')});
 await s.p.keyboard.press('Escape');check(await s.p.locator('#sup-more').count()===0,'« Plus » se ferme avec Échap');
 await s.p.locator('.sup-tabs [data-nav="plus"]').click();await s.p.locator('#sup-more [data-nav="suivi"]').click();await expect(s.p.locator('[data-view="suivi"]')).toBeVisible();
 check(await s.p.locator('[data-view="suivi"] a[href="#/trame"]').count()>=1&&await s.p.locator('[data-view="suivi"] a[href="#/documents"]').count()===1,'mon suivi : trame et documents');
 check(await s.p.locator('.sup-tabs [data-nav="plus"]').evaluate(e=>e.classList.contains('on')),'« Plus » marqué quand un de ses menus est ouvert');
 await s.p.locator('[data-view="suivi"] a[href="#/documents"]').click();await s.p.waitForTimeout(250);check(await s.p.locator('a.sec[href="#/suivi"]').count()>=1,'retour vers mon suivi');
 await go(s.p,'boite');check((await s.p.locator('[data-view="boite"]').innerText()).includes('Respiration guidée'),'outils : respiration guidée');
 await go(s.p,'t/checkup/x');await s.p.waitForTimeout(200);const tn=await s.p.locator('.sup-tabs .st-i.on').innerText().catch(()=>'');check(tn==='Tests'||(await s.p.locator('.sup-tabs').count())===1,'un test garde la barre');
 await s.c.close();
 // 5.12.197 : choix « Vie quotidienne » pour un coach (jamais pour un groupe d'équipe), sans test réservé au cabinet
 s=await sup({offre:'super',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 await go(s.p,'athletes');await s.p.waitForTimeout(300);await s.p.locator('button:has-text("+ Nouvel athlète")').first().click().catch(()=>{});await s.p.waitForTimeout(300);const spo=await s.p.evaluate(()=>[...document.querySelectorAll('select')].flatMap(x=>[...x.options].map(o=>o.textContent)));
 check(spo.includes('Vie quotidienne')&&!spo.includes('Cabinet (hors sport)'),'coach : sport « Vie quotidienne » proposé ('+spo.length+' options)');
 // 5.12.203 : changer le sport d'un athlète déjà créé
 await s.p.locator('#sp-crep').fill('ZZ');await s.p.locator('#sp-csport').selectOption({index:1});await s.p.locator('button:has-text("Ajouter l’athlète")').click();await s.p.waitForTimeout(400);
 const first=await s.p.locator('#sp-cchg').inputValue();await s.p.locator('#sp-cchg').selectOption({label:'Vie quotidienne'});await s.p.waitForTimeout(400);
 const after=await s.p.locator('#sp-cchg').inputValue();check(first!==after&&after==='cabinet','coach : changer le sport d\'un athlète (passage en « Vie quotidienne »)');
 check((await s.p.locator('.sup-coach.on span').first().innerText()).includes('Vie quotidienne'),'coach : l\'étiquette de l\'athlète suit le nouveau sport');
 for(const tid of ['phq9','activite','pleineconscience']){await go(s.p,'t/'+tid+'/x');await s.p.waitForTimeout(300);const tx=await s.p.locator('#sup-view, #app').first().innerText().catch(()=>'');check(!/PHQ|activité physique|pleine conscience/i.test(tx),'coach : test réservé au cabinet fermé par adresse directe ('+tid+')')}
 await s.p.evaluate(()=>{location.hash='#/groupes'});await s.p.waitForTimeout(300);
 await s.c.close();
 // 5.12.204 : « Vie quotidienne » pour un coach sportif (groupe d'une personne seule, jamais une équipe anonyme)
 {s=await sup({offre:'coachsport',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
  await go(s.p,'groupes');await s.p.waitForTimeout(300);await s.p.evaluate(()=>{const b=document.querySelector('[data-gg="new"]');if(b)b.click()});await s.p.waitForTimeout(300);
  const so=await s.p.evaluate(()=>[...document.querySelectorAll('#gp-sp option')].map(o=>o.textContent));check(so.includes('Vie quotidienne'),'coach sportif : « Vie quotidienne » proposée pour un groupe');
  await s.p.locator('#gp-kind').selectOption('anon');await s.p.locator('#gp-sp').selectOption({label:'Vie quotidienne'});await s.p.waitForTimeout(100);
  check((await s.p.locator('#gp-kind').inputValue())==='solo'&&await s.p.locator('#gp-kind option[value="anon"]').isDisabled(),'vie quotidienne : pas d\'équipe anonyme');
  await s.c.close();}
 // 5.12.206 : parcours coach sportif ouvert à un coach accompagné
 for(const on of [false,true]){s=await sup({offre:'super',niveau:'complet',width:1280,csp:on});await accept(s.p);await s.p.waitForTimeout(400);
  await go(s.p,'portrait');await s.p.waitForTimeout(400);const nb=await s.p.locator('[data-new="emotionssport"]').count();
  check(on?nb>=1:nb===0,'coach accompagné : tests du parcours coach sportif '+(on?'proposés avec l\'interrupteur':'absents sans l\'interrupteur'));await s.c.close()}
 // 5.12.209 : test demandé par l'accompagnateur
 {const s2=await sup({offre:'super',niveau:'complet',width:1280,todo:{id:'identitecoach',m:'avant jeudi',at:Date.now()}});await accept(s2.p);await s2.p.waitForTimeout(500);
  check(await s2.p.locator('#sup-todo').count()===1,'coach accompagné : carte « À faire maintenant » affichée');
  check((await s2.p.locator('#sup-todo').innerText()).includes('avant jeudi'),'coach accompagné : le mot de l\'accompagnateur est affiché');
  await s2.p.locator('#sup-todo-go').click();await s2.p.waitForTimeout(500);check(/#\/t\/identitecoach\//.test(s2.p.url()),'coach accompagné : « Faire ce test » ouvre le test demandé');await s2.c.close();
  const s3=await sup({offre:'super',niveau:'complet',width:1280,todo:{id:'identitecoach',m:'',at:Date.now(),done:Date.now()}});await accept(s3.p);await s3.p.waitForTimeout(400);check(await s3.p.locator('#sup-todo').count()===0,'coach accompagné : carte absente une fois le test fait');await s3.c.close()}
 // 5.12.207 : espace en ligne ouvert sur le serveur mais rattaché à aucun athlète d'ici : visible et supprimable
 {s=await sup({offre:'super',niveau:'complet',width:1280,athl:5,identOk:true});await accept(s.p);await s.p.waitForTimeout(400);
  await go(s.p,'athletes');await s.p.waitForTimeout(300);
  await s.p.locator('#sp-crep').fill('YY');await s.p.locator('#sp-csport').selectOption({index:1});await s.p.locator('button:has-text("Ajouter l’athlète")').click();await s.p.waitForTimeout(900);
  check((await s.p.locator('#sup-online').innerText()).includes('ne correspond à aucun de tes athlètes'),'coach : un espace sans athlète est signalé (il compte dans la limite)');
  const before=CO.length;await s.p.locator('[data-onl="orph"]').first().click();await s.p.waitForTimeout(500);
  check(CO.slice(before).some(b=>b.act==='del'),'coach : suppression d\'un espace sans athlète');await s.c.close();}
 // 5.12.199 : fil de messages de l'athlète (texte seul, chiffré, suppression de ses propres messages)
 {s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],width:1280,fil:true});await accept(s.p);await s.p.waitForTimeout(500);
  check(await s.p.locator('.sup-nav a[href="#/messages"], a[href="#/messages"]').count()>=1,'athlète : menu Messages présent quand le fil existe');
  await go(s.p,'messages');await s.p.waitForTimeout(600);
  await expect(s.p.locator('.mw-thread')).toContainText('Mon fil de messages');check((await s.p.locator('.mw-thread').innerText()).includes('urgences'),'messages : rappel « pas pour les urgences »');
  await s.p.locator('#mw-in').fill('Bonjour <b>coach</b>');await s.p.locator('.mw-thread button.act').click();await s.p.waitForTimeout(700);
  const mt=await s.p.locator('.mw-list').innerText();check(mt.includes('Bonjour <b>coach</b>'),'messages : texte affiché tel quel (jamais interprété)');check(await s.p.locator('.mw-list b').count()===0,'messages : aucun balisage injecté');
  check((await s.p.locator('#mw-in').inputValue())==='','messages : zone vidée après envoi');
  await s.p.locator('[data-mw-del]').first().click().catch(()=>{});await s.p.waitForTimeout(100);
  await s.c.close()}
 {s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],width:390,fil:false});await accept(s.p);await s.p.waitForTimeout(500);check(await s.p.locator('a[href="#/messages"]').count()===0,'athlète : pas de menu Messages sans fil ouvert');await s.c.close()}
 // 5.12.166 : « ‹ Retour » = page précédente, sinon le menu qui contient la page
 s=await sup({offre:'super',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 await go(s.p,'boite');await go(s.p,'photo');await s.p.locator('a[data-back]').click();await s.p.waitForTimeout(300);check(await s.p.evaluate(()=>location.hash)==='#/boite','retour coach : page précédente');
 await s.p.goto(s.url.split('#')[0]+'#/photo');await s.p.reload();await s.p.waitForTimeout(1200);await s.p.locator('a[data-back]').click();await s.p.waitForTimeout(300);check(await s.p.evaluate(()=>location.hash)==='#/suivi','retour coach sans page précédente : Mon suivi');
 await s.c.close();
 // 5.12.167 : « Fermer » de l'aperçu (« Voir son espace ») : ferme l'onglet ouvert par l'appli ; sinon explique comment revenir
 {const pre='/superv/#!demo-'+crypto.randomBytes(6).toString('hex');
  s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],width:820,link:origin+pre});await s.p.waitForTimeout(1500);
  await expect(s.p.locator('#ap-close')).toBeVisible();const bb=await s.p.locator('#ap-close').boundingBox();check(await s.p.evaluate(o=>{const e=document.elementFromPoint(o.x+o.width/2,o.y+o.height/2);return !!e&&e.id==='ap-close'},bb),'aperçu tablette : Fermer n’est pas recouvert');
  await s.p.setViewportSize({width:390,height:844});await s.p.waitForTimeout(300);check(await s.p.evaluate(()=>{const t=document.querySelector('.sup-tabs'),b=document.getElementById('ap-bar');if(!t||!b)return false;return t.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+1}),'aperçu téléphone : onglets au-dessus du bandeau');await s.p.setViewportSize({width:820,height:1180});await s.p.waitForTimeout(300);
  check(await s.p.evaluate(()=>{const n=document.querySelector('.sup-nav'),b=document.getElementById('ap-bar');return n.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+1}),'aperçu tablette : barre latérale au-dessus du bandeau');
  await s.p.evaluate(()=>{window.close=function(){}});/* refus du navigateur, comme sur iPad */
  await s.p.locator('#ap-close').click();await s.p.waitForTimeout(700);check(!s.p.isClosed()&&/Ferme-le toi-même/.test(await s.p.locator('#ap-txt').innerText())&&!(await s.p.locator('#ap-close').isVisible()),'aperçu ouvert sans l’appli : le navigateur refuse, consigne affichée');
  const opener=await s.c.newPage();await opener.goto(origin+'/superv/');const [pop]=await Promise.all([s.c.waitForEvent('page'),opener.evaluate(u=>{window.open(u,'_blank')},origin+'/superv/#!demo-'+crypto.randomBytes(6).toString('hex'))]);
  await pop.waitForLoadState();await pop.waitForTimeout(1500);await pop.locator('#ap-close').click({noWaitAfter:true}).catch(()=>{});await new Promise(r=>setTimeout(r,700));check(pop.isClosed(),'aperçu ouvert par l’appli : Fermer ferme l’onglet');
  await s.c.close()}
 // recherche
 s=await sup({offre:'super',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 await go(s.p,'athletes');await s.p.locator('#sp-crep').fill('ZK');await s.p.locator('#sp-csport').selectOption('golf');await s.p.getByRole('button',{name:/Ajouter l.athlète/}).click();await s.p.waitForTimeout(250);
 await go(s.p,'athletes');await s.p.locator('.sup-ath-add').click();await s.p.locator('#sp-crep').fill('MB');await s.p.locator('#sp-csport').selectOption('basket');await s.p.getByRole('button',{name:/Ajouter l.athlète/}).click();await s.p.waitForTimeout(250);
 await s.p.locator('.sn-search').click();await expect(s.p.locator('#sup-find-q')).toBeFocused();check(true,'recherche : champ ouvert et prêt');
 await s.p.locator('#sup-find-q').fill('zk');await expect(s.p.locator('.sup-find-res')).toContainText('Athlète');await s.p.screenshot({path:path.join(OUT,'recherche.png')});
 await s.p.keyboard.press('Enter');await s.p.waitForTimeout(400);check(await s.p.evaluate(()=>location.hash)==='#/tests'&&(await s.p.locator('.sup-who').innerText()).includes('ZK'),'recherche : athlète choisi, ses tests ouverts');
 await s.p.locator('.sn-search').click();await s.p.locator('#sup-find-q').fill('check');await expect(s.p.locator('.sup-find-res')).toContainText('Test');await s.p.locator('.sup-find-i').first().click();await s.p.waitForTimeout(400);
 check(await s.p.locator('#tm-q').inputValue()!=='','recherche : test retrouvé dans le catalogue');
 await s.p.locator('.sn-search').click();await s.p.locator('#sup-find-q').fill('xyzxyz');await expect(s.p.locator('.sup-find-res')).toContainText('Aucun résultat');await s.p.keyboard.press('Escape');check(await s.p.locator('.sup-find').count()===0,'recherche : Échap ferme');
 await s.p.locator('.sn-search').click();await s.p.locator('#sup-find-q').fill('trame');await s.p.locator('.sup-find-i').first().click();await s.p.waitForTimeout(300);check(await s.p.evaluate(()=>location.hash)==='#/trame','recherche : page de mon suivi');
 await s.c.close();
 s=await sup({offre:'super',niveau:'complet',width:390});await accept(s.p);await s.p.waitForTimeout(400);await s.p.locator('.sn-search').click();await s.p.locator('#sup-find-q').fill('respi');await expect(s.p.locator('.sup-find-res')).toContainText('Respiration');check(await noOverflow(s.p),'recherche : téléphone sans débordement');await s.p.screenshot({path:path.join(OUT,'recherche-tel.png')});await s.c.close();
 // tablette, sombre
 s=await sup({offre:'super',niveau:'complet',width:900,scheme:'dark'});await accept(s.p);await s.p.waitForTimeout(400);
 const nav=await s.p.locator('.sup-nav').boundingBox();check(nav&&nav.x===0&&nav.height>700&&nav.width<240,'tablette : barre latérale');
 check(!(await s.p.locator('.sup-tabs').isVisible()),'tablette : pas d’onglets en bas');check(await noOverflow(s.p),'tablette : sans débordement');
 await s.p.screenshot({path:path.join(OUT,'tablette-sombre.png'),fullPage:true});await s.c.close();
 // ordinateur
 s=await sup({offre:'super',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 const nb=await s.p.locator('.sup-nav').boundingBox(),items=await s.p.locator('.sn-items .sn-i').allInnerTexts();
 check(nb&&nb.width>800&&nb.height<70,'ordinateur : barre de menus en haut');
 check(JSON.stringify(items)===JSON.stringify(['Tableau de bord','Mes athlètes','Tests','Le terrain','Groupes','Outils','Mon suivi']),'ordinateur : sept menus dans l’ordre : '+items.join(', '));
 check(await s.p.locator('.sn-bell').isVisible()&&await s.p.locator('.sn-me').innerText()==='AD','cloche et compte à droite');
 await s.p.locator('.sn-i[data-nav="tests"]').click();await s.p.waitForTimeout(250);await s.p.evaluate(()=>{const d=document.createElement('div');d.style.height='3000px';document.getElementById('sup-view').appendChild(d)});await s.p.mouse.wheel(0,900);await s.p.waitForTimeout(150);
 const top=await s.p.locator('.sup-nav').boundingBox();check(top&&top.y<=1,'ordinateur : menus toujours visibles en défilant');
 await s.p.evaluate(()=>scrollTo(0,0));await s.p.screenshot({path:path.join(OUT,'ordinateur-tests.png')});
 await s.p.locator('.sn-i[data-nav="home"]').click();await s.p.waitForTimeout(200);await s.p.screenshot({path:path.join(OUT,'ordinateur-tableau.png'),fullPage:true});await s.c.close();
 // niveau fiche : menus grisés
 s=await sup({offre:'super',niveau:'fiche',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 const lk=await s.p.locator('.sn-i.locked').evaluateAll(l=>l.map(e=>e.dataset.nav));check(JSON.stringify(lk)===JSON.stringify(['athletes','terrain','groupes']),'fiche : mes athlètes, terrain et groupes grisés');
 await s.p.locator('.sn-i[data-nav="terrain"]').click();await s.p.waitForTimeout(250);await expect(s.p.locator('[data-view="abonnement"]')).toContainText('réservé à l’accès complet');check(true,'menu grisé : renvoi vers l’abonnement');
 await go(s.p,'terrain');check(await s.p.evaluate(()=>location.hash)==='#/abonnement','fiche : le terrain fermé par adresse aussi');
 await go(s.p,'tests');check(await s.p.locator('#sp-sport').count()===1,'fiche : choix du sport dans les tests');await s.p.screenshot({path:path.join(OUT,'fiche-tests.png')});await s.c.close();
 // parcours coach sportif
 s=await sup({offre:'coachsport',niveau:'complet',width:1280});await accept(s.p);await s.p.waitForTimeout(400);
 const ci=await s.p.locator('.sn-items .sn-i').evaluateAll(l=>l.map(e=>e.dataset.nav));check(ci.indexOf('athletes')<0&&ci.indexOf('tests')>0&&ci.indexOf('suivi')>0,'coach sportif : menus sans « Mes athlètes » : '+ci.join(','));
 await s.p.locator('.sn-i[data-nav="tests"]').click();await s.p.waitForTimeout(250);check(await s.p.locator('[data-react-portal="catalogue"]').count()===1,'coach sportif : catalogue dans Tests');await s.c.close();
 // 5.12.160 : athlète suivi « My Mental Training » et client du cabinet
 const PJ={q:['energie','pression','confiance','sommeil','envie','douleur'],f:'j',s:['douleur'],at:Date.now()-864e5};
 for(const [width,scheme] of [[390,'light'],[900,'dark'],[1280,'light']]){
  s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],width,scheme,af:{s:'basket',t:{id:'checkup',at:Date.now()-6e4},c:[],x:[{k:'fiche',id:'souffle',t:'Souffle carré'}],pj:PJ}});await accept(s.p);await s.p.waitForTimeout(600);
  const tag=width+'-'+scheme;
  check(await s.p.locator('.sup-head b').first().innerText()==='My Mental Training','athlète : titre My Mental Training '+tag);
  check(await s.p.locator('[data-view="today"] h2').innerText()==='Aujourd’hui','athlète : Aujourd’hui à l’ouverture '+tag);
  check(await s.p.locator('#sup-pdj .pdj-card').count()===1,'athlète : point du jour dans Aujourd’hui '+tag);
  const ids=await s.p.locator('.sn-items .sn-i').evaluateAll(l=>l.map(e=>e.dataset.nav));
  check(JSON.stringify(ids)===JSON.stringify(['today','progres','terrain','docs','programme','suivi']),'athlète : six menus '+ids.join(','));
  check(await noOverflow(s.p),'athlète : sans débordement '+tag);await s.p.screenshot({path:path.join(OUT,'athlete-'+tag+'.png'),fullPage:true});
  if(width===390){
   await s.p.locator('.sn-search').click();await s.p.locator('#sup-find-q').fill('mois');await s.p.keyboard.press('Enter');await s.p.waitForTimeout(300);check(await s.p.evaluate(()=>location.hash)==='#/programme','athlète : recherche vers Mon mois');await go(s.p,'');
   check(await s.p.locator('.sup-tabs .st-i').count()===5,'athlète téléphone : quatre onglets et Plus');
   await s.p.locator('.sup-tabs [data-nav="terrain"]').click();await s.p.waitForTimeout(250);check((await s.p.locator('#sup-view h2').innerText())==='Le terrain'&&await s.p.locator('.pdj-curve').count()+await s.p.locator('#sup-view .tm-mut').count()>0,'athlète : Le terrain = mes courbes');
   await s.p.locator('.sup-tabs [data-nav="progres"]').click();await s.p.waitForTimeout(250);check((await s.p.locator('#sup-view').innerText()).includes('Ma régularité'),'athlète : Mes progrès');
   await s.p.locator('.sup-tabs [data-nav="docs"]').click();await s.p.waitForTimeout(400);await expect(s.p.locator('[data-view="docs"]')).toBeVisible();check(true,'athlète : Mes documents');
   await s.p.locator('.sup-tabs [data-nav="plus"]').click();await s.p.locator('#sup-more [data-nav="programme"]').click();await s.p.waitForTimeout(250);check((await s.p.locator('[data-view="programme"]').innerText()).includes('Mon mois'),'athlète : Mon programme avec Mon mois');
   await s.p.locator('.sup-tabs [data-nav="plus"]').click();await s.p.locator('#sup-more [data-nav="suivi"]').click();await s.p.waitForTimeout(250);check(await s.p.locator('[data-view="suivi"] a[href="#/debriefs"]').count()===1,'athlète : Mon suivi');
   await s.p.locator('[data-view="suivi"] a[href="#/debriefs"]').click();await s.p.waitForTimeout(250);check(await s.p.locator('.sup-tabs [data-nav="plus"]').evaluate(e=>e.classList.contains('on')),'athlète : débriefs rangés sous Mon suivi');
   await go(s.p,'');await s.p.locator('[data-new="checkup"], [data-todo-test], .sup-next a, .sup-next button').first().isVisible().catch(()=>false);
  }
  await s.c.close();
 }
 s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],af:{s:'basket',t:{id:'checkup',at:Date.now()-6e4},c:[],x:[]}});await accept(s.p);await s.p.waitForTimeout(500);
 const ids2=await s.p.locator('.sup-tabs .st-i').evaluateAll(l=>l.map(e=>e.dataset.nav));check(ids2.indexOf('progres')<0&&ids2.indexOf('terrain')<0,'athlète sans point du jour : ni progrès ni terrain '+ids2.join(','));await s.c.close();
 s=await sup({offre:'athlete',niveau:'complet',tests:['checkup'],width:1280,af:{s:'cabinet',t:{id:'checkup',at:Date.now()-6e4},c:[],x:[],pj:PJ}});await accept(s.p);await s.p.waitForTimeout(500);
 check(await s.p.locator('.sup-head b').first().innerText()==='Mon espace','cabinet : titre Mon espace');
 check((await s.p.locator('.sn-items').innerText()).includes('Au quotidien')&&!(await s.p.locator('.sn-items').innerText()).includes('Le terrain'),'cabinet : Au quotidien');
 await s.p.screenshot({path:path.join(OUT,'cabinet-1280.png'),fullPage:true});await s.c.close();

 // 5.12.180 : suivi en ligne des athlètes du coach (B1)
 {for(const [athl,identOk,label] of [[0,true,'sans quota'],[3,false,'sans identité'],[3,true,'ouvert']]){
  const o=await sup({offre:'super',niveau:'complet',width:1280,athl,identOk});await accept(o.p);await o.p.waitForTimeout(300);
  await go(o.p,'athletes');await o.p.locator('#sp-crep').fill('ZK');await o.p.locator('#sp-csport').selectOption('golf');await o.p.getByRole('button',{name:/Ajouter l.athlète/}).click();await o.p.waitForTimeout(300);await go(o.p,'athletes');await o.p.waitForTimeout(300);
  const t=await o.p.locator('#sup-online').innerText().catch(()=>'' );
  if(label==='sans quota'){check(t.trim()==='','suivi en ligne : rien d’affiché sans quota ouvert par Darius')}
  else if(label==='sans identité'){check(t.includes('coordonnées')&&!t.includes('Ouvrir son espace en ligne'),'suivi en ligne : identité du coach exigée avant d’ouvrir un espace')}
  else{
   check(t.includes('Ouvrir son espace en ligne'),'suivi en ligne : bouton d’ouverture');
   await o.c.addInitScript(()=>{});await o.p.evaluate(()=>{window.__copied='';navigator.clipboard.writeText=function(v){window.__copied=v;return Promise.resolve()}});
   await o.p.locator('#onl-min').check();await o.p.locator('[data-onl="create"]').click();await expect(o.p.locator('#sup-online')).toContainText('Copier son lien');
   const cr=CO.filter(x=>x.act==='create').pop();check(cr&&cr.nom==='ZK'&&cr.mineur===true&&typeof cr.c==='string'&&!JSON.stringify(cr).includes('~'),'suivi en ligne : création avec le repère (jamais de clé envoyée), athlète mineur');
   await o.p.locator('[data-onl="copy"]').click();await o.p.waitForTimeout(300);const lk=await o.p.evaluate(()=>window.__copied);
   check(/\/superv\/#B{40}~[A-Za-z0-9_-]{43}$/.test(lk),'suivi en ligne : lien copié avec sa clé après « ~ »');check(CO.some(x=>x.act==='set'&&x.envoi===true),'suivi en ligne : le lien copié est marqué comme envoyé');
   const keep=await o.p.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('adnwin_sup_store'))||'')||'{}').__online);check(keep&&Object.values(keep)[0].key&&Object.values(keep)[0].mineur===true,'suivi en ligne : clé gardée dans la copie du coach');
   await go(o.p,'athletes');await o.p.waitForTimeout(500);check((await o.p.locator('#sup-online').innerText()).includes('Athlète mineur'),'suivi en ligne : état relu après rechargement de la page');
   /* 5.12.181 : « À faire maintenant » (B2) */
   const af=o.p.locator('#sup-af');await expect(af).toContainText('À faire maintenant');
   const ft=await af.innerText();check(/Carnets de suivi/.test(ft),'à faire maintenant (coach) : section carnets présente');
   await af.locator('[data-af="add"][data-what="test"]').click();await expect(af.locator('#af-q')).toBeVisible();
   const tl=await af.innerText();check(tl.includes('Check-up')&&!tl.includes('Pouls')&&!tl.includes('Trame'),'à faire maintenant (coach) : seuls les tests de l’offre athlète sont proposés, sans le suivi de la semaine');
   await af.locator('[data-af="pick"][data-id="checkup"]').click();await expect(af).toContainText('Test envoyé : Check-up');
   const st=CO.filter(x=>x.act==='set'&&x.af).pop();check(st&&st.af.t.id==='checkup'&&Array.isArray(st.af.c)&&st.af.c.length===0&&st.c&&!JSON.stringify(st).includes('~'),'à faire maintenant (coach) : test envoyé par le code du coach, sans clé');
   await af.locator('[data-af="add"][data-what="exo"]').click();await expect(af.locator('#af-q')).toBeVisible();const nres=await af.locator('[data-af="pick"]').count();check(nres>0,'à faire maintenant (coach) : exercices proposés ('+nres+')');
   await af.locator('[data-af="pick"]').first().click();await o.p.waitForTimeout(400);const sx=CO.filter(x=>x.act==='set'&&x.af).pop();check(sx&&sx.af.x.length===1&&sx.af.t&&sx.af.t.id==='checkup','à faire maintenant (coach) : exercice ajouté, test conservé');
   /* 5.12.184 : documents laissés à l'athlète */
   await expect(af).toContainText('Aucun document déposé');
   const dt0=await af.innerText();check(dt0.includes('Écrire un bilan')&&dt0.includes('Déposer un fichier')&&!dt0.includes('Compte rendu d’une séance'),'documents (coach) : bilan et fichier proposés, pas de compte rendu de séance');
   await af.locator('[data-ad="mode"][data-m="write"]').click();await af.locator('#ad-wt').fill('Bilan de décembre');await af.locator('#ad-wx').fill('Très belle progression sur le service.');await af.locator('[data-ad="write"]').click();
   await expect(af).toContainText('Bilan de décembre');
   check(DOCS.length===1&&!JSON.stringify(DOCS[0]).includes('Bilan de décembre')&&!JSON.stringify(DOCS[0]).includes('progression'),'documents (coach) : déposé chiffré, rien de lisible côté serveur');
   await af.locator('[data-ad="open"]').first().click();await expect(o.p.locator('iframe[title="Bilan de décembre"]')).toBeVisible();
   check((await o.p.frameLocator('iframe[title="Bilan de décembre"]').locator('body').innerText()).includes('Très belle progression'),'documents (coach) : document relu après déchiffrement');
   await o.p.getByRole('button',{name:'Fermer'}).last().click();
   await af.locator('[data-ad="del"]').first().click();await expect(af).toContainText('Aucun document déposé');check(DOCS.length===0,'documents (coach) : document supprimé');
   /* 5.12.185 : point du jour de l'athlète */
   await expect(af).toContainText('Activer le point du jour');
   await af.locator('[data-pdjp="edit"]').first().click();await expect(af.locator('#pdj-set')).toBeVisible();
   const pt=await af.locator('#pdj-set').innerText();check(!pt.includes('Mots d’alerte'),'point du jour (coach) : pas de mots d’alerte de Darius');
   await af.locator('#pdj-set [data-pdjp="save"]').click();await expect(af).toContainText('Remplissage');
   const pjs=CO.filter(x=>x.act==='set'&&x.af&&x.af.pj).pop();check(pjs&&Array.isArray(pjs.af.pj.q)&&pjs.af.pj.q.length>=1&&['j','3','h'].includes(pjs.af.pj.f),'point du jour (coach) : réglage envoyé par le code du coach');
   check(CO.filter(x=>x.act==='set'&&x.af&&x.af.pj).pop().af.t!==undefined,'point du jour (coach) : test et exercices renvoyés avec le réglage');
   const pt2=await af.innerText();check(pt2.includes('aucun point reçu'),'point du jour (coach) : lecture de ses réponses');
   const k0=await o.p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('adnwin_sup_store'))||'')||'{}').__online)[0].key);
   {const {webcrypto:wc}=require('crypto'),h=await wc.subtle.digest('SHA-256',new TextEncoder().encode(k0+'|sync')),kk=await wc.subtle.importKey('raw',h,'AES-GCM',false,['encrypt']),iv=wc.getRandomValues(new Uint8Array(12)),ymd=new Date().toISOString().slice(0,10),pl=JSON.stringify({data:{adnwin_sup_store:JSON.stringify({__pdj:[{id:'p1',d:ymd,v:{energie:7},m:'Très fatigué ce matin'}]})}}),ct=Buffer.from(await wc.subtle.encrypt({name:'AES-GCM',iv},kk,new TextEncoder().encode(pl))),b64=u=>Buffer.from(u).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');SGET={iv:b64(iv),ct:b64(ct)}}
   await af.locator('[data-pdjp="reload"]').click();await o.p.waitForTimeout(700);
   const pt3=await af.innerText();check(pt3.includes('Très fatigué ce matin')&&pt3.includes('dernier : 7'),'point du jour (coach) : réponses déchiffrées chez le coach (courbe et mot)');
   check(pt3.includes('Depuis la mise en route')&&!pt3.includes('Copier pour mes skills'),'point du jour (coach) : « depuis la mise en route » calculé chez le coach, sans bouton de skills');
   check(pt3.includes('Imprimer (PDF)')&&pt3.includes('Tableur (CSV)'),'point du jour (coach) : impression et tableur proposés (5.12.195)');
   {const [dl]=await Promise.all([o.p.waitForEvent('download',{timeout:5000}),af.locator('[data-pdjp="csv"]').click()]);check(/^point-du-jour-.*\.csv$/.test(dl.suggestedFilename()),'point du jour (coach) : le tableur se télécharge');}
   await o.p.locator('#onl-eq').fill('U15 filles');await o.p.locator('#onl-eq').press('Tab');await o.p.waitForTimeout(400);
   {const pt4=await af.textContent();check(pt4.includes('Vue d’équipe « U15 filles »')&&pt4.includes('il en faut 3 au moins'),'point du jour (coach) : vue d’équipe annoncée avec moins de 3 athlètes (5.12.195)');}
   await af.locator('[data-pdjp="stop"]').click();await expect(af).toContainText('Activer le point du jour');check(CO.filter(x=>x.act==='set'&&x.af).pop().af.pj===null,'point du jour (coach) : arrêt envoyé');
   /* 5.12.186 : aperçu de son espace */
   await expect(o.p.locator('#sup-online [data-onl="view"]')).toBeVisible();
   const [pv]=await Promise.all([o.p.context().waitForEvent('page'),o.p.locator('#sup-online [data-onl="view"]').click()]);
   const pvu=pv.url();check(/\/superv\/#!B{40}~[A-Za-z0-9_-]{43}$/.test(pvu)||/\/superv\//.test(pvu),'aperçu (coach) : son espace s’ouvre dans un nouvel onglet');
   let apb=false;for(let i=0;i<20&&!apb;i++){apb=await pv.evaluate(()=>!!document.getElementById('ap-bar')).catch(()=>false);if(!apb)await pv.waitForTimeout(400)}check(apb,'aperçu (coach) : bandeau « lecture seule » présent');
   await pv.close();
   /* 5.12.189 : certificats du coach */
   await o.p.evaluate(()=>{location.hash='#/abonnement'});await expect(o.p.locator('#sup-certs')).toContainText('Mes certificats');
   await o.p.locator('#crt-t').fill('Coach professionnel RNCP');await o.p.locator('#crt-o').fill('École Test');await o.p.locator('#crt-d').fill('2025-06-30');
   await o.p.locator('#crt-f').setInputFiles({name:'cert.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4 test')});
   await o.p.locator('#sup-certs [data-crt="add"]').click();await expect(o.p.locator('#sup-certs')).toContainText('Certificat déposé');
   const gp=CO.filter(x=>x.act==='gput').pop();check(gp&&gp.n===1&&gp.mime==='application/pdf'&&gp.f===Buffer.from('%PDF-1.4 test').toString('base64'),'certificats (coach) : dépôt envoyé (fichier en base64, emplacement 1)');
   check((await o.p.locator('#sup-certs').innerText()).includes('En attente de vérification'),'certificats (coach) : statut « en attente » affiché');
   await o.p.locator('#crt-f').setInputFiles({name:'x.html',mimeType:'text/html',buffer:Buffer.from('<b>x</b>')}).catch(()=>{});
   await o.p.locator('#sup-certs [data-crt="del"]').click();await expect(o.p.locator('#sup-certs')).toContainText('Certificat supprimé');check(CERTS.length===0,'certificats (coach) : suppression envoyée');
   await o.p.evaluate(()=>{location.hash='#/athletes'});
   /* 5.12.183 : carnets (sélection sportive) et fiches courtes */
   await af.locator('[data-af="add"][data-what="carnet"]').click();await expect(af.locator('#af-q')).toBeVisible();
   const cl=await af.innerText();check(cl.includes('Confiance')&&!cl.includes('Deuil')&&!cl.includes('Douleur')&&!cl.includes('Consommation')&&!cl.includes('Envies de fumer'),'carnets (coach) : sélection sportive, carnets cliniques absents');
   await af.locator('[data-af="pick"][data-id="confiance"]').click();await expect(af).toContainText('Carnet envoyé');
   check(CO.filter(x=>x.act==='set'&&x.af).pop().af.c.some(c=>c.id==='confiance'),'carnets (coach) : carnet envoyé dans af.c');
   await af.locator('[data-af="add"][data-what="exo"]').click();await af.locator('#af-q').fill('respirer avant');
   check(await af.locator('[data-af="pick"]').count()>0,'fiches courtes (coach) : « Respirer avant l’effort » proposée');
   await af.locator('#af-q').fill('plan de retour');check(await af.locator('[data-af="pick"]').count()===0,'fiches courtes (coach) : fiches d’école non proposées');
   await af.locator('[data-af="add"][data-what="exo"]').click();
   /* 5.12.195 : planning de l'athlète (éditeur servi aux coachs avec le niveau complet, plans rangés par athlète) */
   check((await af.innerText()).includes('Planning (vu par'),'planning (coach) : bloc proposé dans le suivi de l’athlète');
   await af.locator('[data-af="plopen"]').click();await expect(o.p.locator('#planning')).toBeVisible();
   check((await o.p.locator('#planning').innerText()).includes('Planning de la semaine'),'planning (coach) : éditeur ouvert dans l’espace du coach');
   check(await o.p.evaluate(()=>{const st=JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('adnwin_sup_store'))));return !('__planning' in st)}),'planning (coach) : rien rangé hors du dossier de l’athlète');
   await o.p.locator('#planning [data-pl="quit"]').click();await o.p.waitForTimeout(200);check(await o.p.locator('#planning').count()===0,'planning (coach) : fermeture');
   /* 5.12.182 (B3) : relève des retours (bouton en secours ; la relève automatique est la même fonction) */
   const dep=await o.p.evaluate(async()=>{const st=JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('adnwin_sup_store'))));const key=Object.values(st.__online)[0].key,b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return Uint8Array.from(atob(t),c=>c.charCodeAt(0))};
    const x=(await (async()=>{const l=document.querySelector('#sup-af [data-af-freq]');return l.dataset.afFreq})());
    const k=await crypto.subtle.importKey('raw',un(key),'AES-GCM',false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
    const enc=async o=>({iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(o))))});
    return {xid:x,car:await enc({v:1,kind:'carnet',ck:'confiance',ents:[{id:'car00001',k:'confiance',date:new Date().toISOString().slice(0,10),reu:'Un bon service',conf:7}]}),a:await enc({v:1,kind:'fait',xid:x,titre:'Respirer',label:'Exercice fait',im:{n:6,c:7}}),m:await enc({v:1,kind:'mot',sub:'mot',txt:'Merci pour la séance.'})}});
   const hh='a'.repeat(64);INBOX=[{h:hh,id:'r'+'1'.repeat(15),at:Date.now(),d:dep.a},{h:hh,id:'r'+'2'.repeat(15),at:Date.now(),d:dep.m},{h:hh,id:'r'+'3'.repeat(15),at:Date.now()+1000,d:dep.car}];
   await o.p.locator('[data-onl="poll"]').click();await expect(af).toContainText('fait 1 fois');
   check((await af.innerText()).includes('Merci pour la séance.')&&INBOX.length===0&&CO.filter(x=>x.act==='rdel').length===3,'relève : retours déchiffrés, mot affiché, dépôts effacés du serveur après rangement');
   check((await af.innerText()).includes('netteté 6'),'relève : image (netteté et contrôle) lue');
   await o.p.locator('#sup-af [data-af="seec"]').first().click();await expect(o.p.locator('[role=dialog]')).toContainText('Un bon service');check((await o.p.locator('[role=dialog]').innerText()).includes('7 / 10'),'relève : notes du carnet lisibles, rangées pour cet athlète');await o.p.locator('[data-afc-close]').click();
   await o.p.locator('#sup-af [data-af-freq]').first().selectOption('3');await o.p.waitForTimeout(400);check(CO.filter(x=>x.act==='set'&&x.af).pop().af.x[0].g===3,'à faire maintenant (coach) : fréquence enregistrée');
   await o.p.locator('#af-not').fill('Bon courage pour le mois.');await o.p.locator('#sup-af [data-af="save"]').click();await o.p.waitForTimeout(400);check(CO.some(x=>x.act==='set'&&x.note==='Bon courage pour le mois.'),'à faire maintenant (coach) : message du mois enregistré');
   await o.p.locator('#sup-af [data-af="rmx"]').first().click();await o.p.waitForTimeout(400);check(CO.filter(x=>x.act==='set'&&x.af).pop().af.x.length===0,'à faire maintenant (coach) : exercice retiré');
   await o.p.locator('#sup-af [data-af="rmt"]').click();await o.p.waitForTimeout(400);check(CO.filter(x=>x.act==='set'&&x.af).pop().af.t===null,'à faire maintenant (coach) : test retiré');
   await o.p.locator('[data-onl="del"]').click();await expect(o.p.locator('#sup-online')).toContainText('Ouvrir son espace en ligne');check(CO.some(x=>x.act==='del'),'suivi en ligne : espace supprimé, bouton d’ouverture de retour');
  }
  await o.c.close()}}
 {const real=errors.filter(e=>!/serviceWorker.*sandboxed/.test(e));check(real.length===0,'aucune erreur JavaScript : '+real.join(' | '))}
 console.log(count+' contrôles des menus de l’espace des coachs réussis. Captures : '+OUT);await browser.close();server.close();
})().catch(async e=>{console.error(e);try{await browser.close()}catch(x){}try{server.close()}catch(x){}process.exit(1)});
