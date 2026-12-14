/* 5.12.151 : « Mon point du jour » de bout en bout (Chrome temporaire, aucun compte réel).
   1. Espace de suivi de l'athlète : point activé (af.pj), six cartes en un toucher, un mot, envoi ; la copie automatique chiffrée part (sput).
   2. Appli de Darius : le dossier lit cette copie (sget), la déchiffre avec la clé du lien, affiche remplissage, courbes et mots ;
      le réglage part au serveur (act set, af.pj). Lancer depuis le scratchpad : node tools/pdj-ux.cjs */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm'),assert=require('node:assert/strict'),os=require('node:os'),crypto=require('node:crypto');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw;
const ROOT=path.resolve(__dirname,'..'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-pdj-'));let count=0,server,browser;const errors=[];
function check(ok,label){assert.ok(ok,label);count++}
async function wait(fn,label,ms=8000){const end=Date.now()+ms;while(Date.now()<end){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,70))}throw new Error(label)}
const loadModule=async f=>import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(f,'utf8')).toString('base64'));
const ymd=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
(async()=>{
 const bundle=await loadModule(path.join(ROOT,'functions/_lib/sup-bundle.js')),source=fs.readFileSync(path.join(ROOT,'functions/api/sup/[op].js'),'utf8'),sandbox={...bundle};vm.createContext(sandbox);
 vm.runInContext(source.match(/const ATH_IDS = .*;/)[0]+'\n'+source.match(/const isCsFile = .*;/)[0]+'\n'+source.match(/const isAtFile = .*;/)[0]+'\n'+source.match(/const isOutilsFile = .*;/)[0]+'\n'+source.slice(source.indexOf('function bundleFor('),source.indexOf('function testsOf('))+'\nthis.assemble=bundleFor;',sandbox);
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.webp')?'image/webp':'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),headless:true});
 async function context(width=390,init){const c=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',acceptDownloads:true});if(init)await c.addInitScript(init.fn,init.arg);c.on('page',p=>{p.setDefaultTimeout(8000);p.on('pageerror',e=>{errors.push(e.message);console.error('PAGEERROR',e.message)});p.on('dialog',d=>d.accept())});return c}
 const today=ymd(new Date()),comp=ymd(new Date(Date.now()+9*864e5)),code='demo-'+crypto.randomBytes(8).toString('hex'),lk=crypto.randomBytes(32).toString('base64url'),K='d'.repeat(64);
 const af={t:null,c:[],x:[{k:'exo',id:'routine1',t:'Routine avant le match',d:'',o:'',q:'',f:'',b:['Respire','Visualise']}],s:'basket',pj:{q:['energie','pression','confiance','sommeil','envie','douleur'],f:'j',s:['douleur'],h:[{id:'h1',t:'Routine avant l’entraînement'}],w:{'exo:routine1':3},at:Date.now()-5*864e5},e:{d:comp,t:'Finale'},dc:{t:'Respiration 4-6 avant chaque match',d:ymd(new Date(Date.now()-4*864e5))}};
 const sync={v:null};
 // ---------- 1. Espace de l'athlète ----------
 for(const width of [390,320]){
  sync.v=null;
  const c=await context(width),p=await c.newPage();
  await c.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop();
   if(op==='app')return r.fulfill({json:{ok:true,nom:'Alex Démo',niveau:'complet',offre:'athlete',tests:['poulsathlete','expressathlete','visioathlete'],exp:Date.now()+864e5*30,mois:{deb:{},bilan:'2031-01-15',bilanH:'18:30',tele:'2031-01-10T09:15'},af,mineur:false,css:bundle.CSS,js:sandbox.assemble(true,['poulsathlete','expressathlete','visioathlete'],'athlete',true,false,af)}});
   if(op==='sget')return sync.v?r.fulfill({json:{ok:true,at:sync.v.at,d:sync.v.d}}):r.fulfill({status:404,json:{e:'vide'}});
   if(op==='sput'){const b=r.request().postDataJSON();sync.v={at:Date.now(),d:b.d};return r.fulfill({json:{ok:true,at:sync.v.at}})}
   return r.fulfill({json:{ok:true}})});
  await p.goto(origin+'/superv/#'+code+'~'+lk);
  await wait(()=>p.locator('#sup-cgu-ok').isVisible(),'conditions');await p.locator('#sup-cgu-ok').check();if(await p.locator('#sup-maj').count())await p.locator('#sup-maj').check();await p.locator('#sup-cgu-go').click();
  await wait(()=>p.locator('#sup-pdj .pdj-keys').isVisible(),'point du jour ouvert directement');
  check(await p.locator('#sup-pdj').innerText().then(t=>t.includes('Finale dans 9 jours')),'compte à rebours de la compétition '+width);
  check(await p.locator('#sup-pdj').innerText().then(t=>t.includes('3114')),'mention 3114 sous le point '+width);
  await p.evaluate(()=>{location.hash='#/programme'});await p.waitForTimeout(500);
  check(await p.locator('body').innerText().then(t=>t.includes('à 18h30')&&t.includes('Prochaine téléconsultation')&&t.includes('à 09h15')&&t.includes('Ajouter à mon agenda')),'prochains rendez-vous avec heure et rappel '+width);
  await p.evaluate(()=>{location.hash='#/'});await p.waitForTimeout(400);
  check(await p.locator('#sup-mot').count()===1,'« Écrire à mon accompagnant » présent '+width);
  await p.locator('#sup-mot summary').click();check((await p.locator('#sup-mot').innerText()).includes('3114'),'message : urgence 15 ou 3114 '+width);
  await p.locator('#sup-mot-go').click();check((await p.locator('#sup-mot-msg').innerText()).includes('Écris d’abord'),'message vide refusé '+width);
  check(await p.locator('#sup-pdj').innerText().then(t=>t.includes('Ce qu’on a décidé')&&t.includes('Respiration 4-6 avant chaque match')),'« Ce qu’on a décidé » en tête du point '+width);
  check(await p.locator('#sup-pdj [data-pdj="v"]').count()===11,'onze touches de 0 à 10 '+width);
  check(await p.locator('#sup-pdj [data-pdj="v"]').first().evaluate(b=>b.getBoundingClientRect().height>=44),'touches d’au moins 44 px '+width);
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'pas de débordement horizontal '+width);
  await p.screenshot({path:path.join(OUT,'athlete-carte-'+width+'.png')});
  const vals=[7,3,8,4,9,2];
  for(const v of vals){await p.locator('#sup-pdj [data-pdj="v"][data-n="'+v+'"]').click()}
  await wait(()=>p.locator('#sup-pdj [data-pdj="h"]').first().isVisible(),'carte des habitudes');check((await p.locator('#sup-pdj').innerText()).includes('Routine avant l’entraînement'),'habitude affichée '+width);await p.locator('#sup-pdj [data-pdj="h"][data-n="1"]').click();await p.locator('#sup-pdj [data-pdj="hnext"]').click();
  await wait(()=>p.locator('#pdj-mot').isVisible(),'ligne libre');
  await p.locator('#sup-pdj [data-pdj="back"]').click();check(await p.locator('#sup-pdj [data-pdj="h"][data-n="1"]').getAttribute('aria-pressed')==='true','retour : habitude gardée');await p.locator('#sup-pdj [data-pdj="back"]').click();check(await p.locator('#sup-pdj [data-pdj="v"][data-n="2"]').getAttribute('aria-pressed')==='true','retour en arrière : réponse gardée');await p.locator('#sup-pdj [data-pdj="v"][data-n="2"]').click();await p.locator('#sup-pdj [data-pdj="hnext"]').click();
  await p.locator('#pdj-mot').fill('Bonne séance, un peu stressé pour la finale');await p.screenshot({path:path.join(OUT,'athlete-mot-'+width+'.png')});
  await p.locator('#sup-pdj [data-pdj="send"]').click();
  await wait(()=>p.locator('#sup-pdj').innerText().then(t=>t.includes('Merci, c’est bien reçu.')),'accusé de réception');
  const st=await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('adnwin_sup_store'));return JSON.parse(localStorage.getItem(k)).__pdj});
  check(st.length===1&&st[0].d===today&&st[0].v.energie===7&&st[0].v.douleur===2&&st[0].m.includes('finale')&&st[0].h.h1===1,'point enregistré sur l’appareil, habitude comprise');
  check(!(await p.locator('#sup-pdj').innerText()).match(/\/10|score|moyenne/i),'aucun score ni analyse montré');
  await wait(async()=>!!sync.v,'copie chiffrée envoyée',12000);
  check(!JSON.stringify(sync.v).includes('finale'),'la copie ne contient rien en clair');
  await p.screenshot({path:path.join(OUT,'athlete-merci-'+width+'.png')});
  // Mes progrès : vrai moment, maîtrise, semaine, habitudes
  await p.locator('#sup-pdj a[href="#/progres"]').click();await wait(()=>p.locator('#sup-view').innerText().then(t=>t.includes('Maîtrise de mes outils')),'mes progrès');
  let pt=await p.locator('#sup-view').innerText();check(pt.includes('Ma régularité')&&pt.includes('Ma semaine')&&pt.includes('0 / 3')&&pt.includes('Mes habitudes')&&pt.includes('Pas encore fait'),'mes progrès : régularité, semaine, habitudes, maîtrise '+width);
  await p.locator('#sup-view [data-pdj="moment"]').click();await p.locator('#mo-s').fill('Match de samedi, avant l’entrée');await p.locator('#mo-a').selectOption('8');await p.locator('#mo-b').selectOption('4');await p.locator('#mo-ok').click();
  await wait(()=>p.locator('#sup-view').innerText().then(t=>t.includes('tension 8 → 4')),'moment noté');pt=await p.locator('#sup-view').innerText();check(pt.includes('Découvert')&&pt.includes('1 / 3'),'moment en situation réelle : outil découvert, jauge de la semaine');
  await p.locator('#sup-view [data-pdj="moment"]').click();await p.locator('#mo-s').fill('Entraînement de mardi');await p.locator('#mo-a').selectOption('7');await p.locator('#mo-b').selectOption('3');await p.locator('#mo-ok').click();
  await wait(()=>p.locator('#sup-view').innerText().then(t=>t.includes('ta tension baisse de 4 points en moyenne (2 fois)')),'outils qui marchent');check(true,'mes outils qui marchent le mieux visibles par l’athlète '+width);
  check((await p.locator('#sup-view').innerText()).includes('Ma boîte à outils'),'boîte à outils '+width);
  await p.locator('#sup-view details.card summary').first().click();await p.locator('#sup-view [data-todo-done="exo:routine1"]').click();await wait(()=>p.locator('#sup-view').innerText().then(t=>t.includes('Éprouvé')),'je l’ai fait depuis la boîte');check(true,'« Je l’ai fait » depuis la boîte : outil éprouvé '+width);
  {const t2=await p.locator('#sup-view').innerText();check(t2.includes('Mes exercices, jour par jour')&&/1\s*jour\s*sur\s*28/.test(t2)&&!/jours? d’affilée|jours? consécutifs/i.test(t2),'jours faits par exercice, sans compteur de série '+width)}
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mes progrès sans débordement '+width);await p.screenshot({path:path.join(OUT,'athlete-progres-'+width+'.png'),fullPage:true});
  // Mes courbes : sans item sensible ni ligne libre
  await p.locator('#sup-view :is(a[href="#/courbes"],a[href="#/terrain"])').click();await wait(()=>p.locator('.pdj-curve').first().isVisible(),'courbes');
  const ct=await p.locator('#sup-view').innerText();check(ct.includes('Énergie')&&!ct.includes('Douleur')&&!ct.includes('finale'),'courbes sans item sensible ni mot libre');
  check(await p.locator('.pdj-curve').count()===5,'une courbe par question non sensible');await p.screenshot({path:path.join(OUT,'athlete-courbes-'+width+'.png')});
  // Rappel : fichier .ics sans donnée
  await p.evaluate(()=>location.hash='#/');await wait(()=>p.locator('#sup-pdj').isVisible(),'retour');await p.locator('#sup-pdj summary').click();
  const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#sup-pdj [data-pdj="ics"]').click()]);const ics=fs.readFileSync(await dl.path(),'utf8');
  check(ics.includes('RRULE:FREQ=DAILY')&&ics.includes('BEGIN:VALARM')&&!/finale|Alex|stress/i.test(ics),'rappel .ics quotidien sans aucune donnée');
  // Modifier le point du jour
  await p.locator('#sup-pdj [data-pdj="edit"]').click();check(await p.locator('#sup-pdj [data-pdj="v"][data-n="7"]').getAttribute('aria-pressed')==='true','modifier : réponses reprises');await p.locator('#sup-pdj [data-pdj="cancel"]').click();
  await c.close();
 }
 // ---------- 2. Appli de Darius ----------
 const pouls={id:'tmpouls1',createdAt:Date.now()-10*864e5,updatedAt:Date.now()-10*864e5,date:ymd(new Date(Date.now()-10*864e5)),answers:{pa1:{score:4},pa2:{score:2},pa3:{score:4},pa4:{score:3},pa5:{score:5},pa6:{score:1}}};
 const fixture={cur:'athS',players:{athS:{updated:1,data:{'f-nom':'Alex Démo','f-sport':'basket',__tests:{poulsathlete:[pouls]},__seances:[{id:'sc1',date:ymd(new Date(Date.now()-4*864e5)),status:'done',decide:'Respiration 4-6 avant chaque match',upd:1}],'ia-consent':true}}},alias:{},meta:{}};
 const keys={['L:'+K]:code,[K]:lk};
 const c=await context(390,{fn:({fixture,keys})=>{if(location.origin==='null'||localStorage.getItem('pdjseed'))return;localStorage.setItem('pdjseed','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fixture));localStorage.setItem('adnwin_supadmin','secret-factice-test');localStorage.setItem('adnwin_supkeys',JSON.stringify(keys))},arg:{fixture,keys}});
 const calls=[];let row={k:K,nom:'Alex Démo',mail:'alex@example.invalid',offre:'athlete',niveau:'complet',actif:true,tests:['poulsathlete'],af,envoi:Date.now()-6*864e5,n:3,last:Date.now()};
 let sgets=0;
 await c.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop(),b=r.request().postDataJSON()||{};
  if(op==='admin'){calls.push(b);if(b.act==='set'&&b.af){row.af=Object.assign({},b.af,{dc:b.af.dc===undefined?row.af.dc:(b.af.dc||undefined),pj:b.af.pj===null?undefined:b.af.pj?Object.assign({at:row.af.pj?row.af.pj.at:Date.now()},b.af.pj):row.af.pj})}return r.fulfill({json:b.act==='list'?{items:[row]}:b.act==='inbox'?{items:[]}:{ok:true}})}
  if(op==='sget'){sgets++;check(b.c===code,'lecture avec le code de son lien');return sync.v?r.fulfill({json:{ok:true,at:sync.v.at,d:sync.v.d}}):r.fulfill({status:404,json:{e:'vide'}})}
  return r.fulfill({json:{ok:true}})});
 const p=await c.newPage();await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await p.waitForTimeout(300);
 await p.evaluate(()=>location.hash='#/tests/suivi');
 await wait(()=>p.locator('#tm-athlete-follow').innerText().then(t=>t.includes('Point du jour')),'bloc point du jour dans le dossier');
 await wait(()=>p.locator('#tm-athlete-follow').innerText().then(t=>t.includes('Remplissage')),'réponses lues');
 const ft=await p.locator('#tm-athlete-follow').evaluate(e=>e.textContent);
check(ft.includes('1 / 1')||ft.includes('1 / '),'remplissage calculé');check(ft.includes('Bonne séance, un peu stressé pour la finale'),'mot libre affiché au praticien');check(ft.includes('Douleur ou gêne')&&ft.includes('(sensible)'),'item sensible visible par le praticien');
 check(ft.includes('pouls de la semaine repris'),'historique du pouls repris dans les courbes');
 for(const w of ['Ses progrès','Routine avant le match','dont 2 en situation réelle','Match de samedi',': 1 / 1 sur 7 jours, 1 / 1 sur 28 jours'])check(ft.includes(w),'dossier, progrès : '+w);
 check(await p.locator('#tm-athlete-follow .pdj-curve').count()>=6,'courbes dans le dossier');check(sgets>=1,'copie lue sur le serveur');
 check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'dossier sans débordement');
 await p.locator('#tm-athlete-follow').screenshot({path:path.join(OUT,'praticien-dossier.png')});
 check(ft.includes('Depuis la dernière séance')&&/1 point sur [45] prévus/.test(ft),'« Depuis la dernière séance » : période et remplissage');
 check(ft.includes('Ce qu’on a décidé')&&ft.includes('Respiration 4-6'),'dernière décision de séance reprise');
 await p.evaluate(()=>{window.__copied='';navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}});await p.locator('[data-pdjp="skills"]').click();await wait(async()=>(await p.evaluate(()=>window.__copied)).length>0,'copie pour les skills');
 const sk=await p.evaluate(()=>window.__copied);check(sk.includes('| Date |')&&sk.includes('Bonne séance, un peu stressé')&&!sk.includes('Alex')&&sk.includes('Respiration 4-6'),'copie pour les skills : tableau, mots, décision, sans nom');
 await p.locator('[data-pdjp="dchide"]').click();await wait(async()=>calls.some(b=>b.act==='set'&&b.af&&b.af.dc===null),'retrait de la décision');check(true,'décision retirée de son point du jour');
 await wait(()=>p.locator('[data-pdjp="dcshow"]').isVisible(),'bouton montrer');await p.locator('[data-pdjp="dcshow"]').click();await wait(async()=>calls.some(b=>b.act==='set'&&b.af&&b.af.dc&&b.af.dc.t.includes('Respiration')),'décision montrée');check(true,'décision montrée en tête de son point du jour');
 await p.locator('[data-pdjp="edit"]').click();await wait(()=>p.locator('#pdj-set').isVisible(),'réglage');
 await p.locator('#pdj-set input[name="pdj-f"][value="3"]').check();await p.locator('#pdj-set [data-pdj-q="douleur"]').uncheck();await p.locator('#pdj-set [data-pdj-q="charge"]').check();
 await p.locator('#pdj-set').screenshot({path:path.join(OUT,'praticien-reglage.png')});
 await p.locator('[data-pdjp="save"]').click();await wait(async()=>calls.some(b=>b.act==='set'&&b.af&&b.af.pj),'réglage envoyé');
 const set=calls.filter(b=>b.act==='set'&&b.af&&b.af.pj).pop();check(set.af.pj.f==='3'&&set.af.pj.q.includes('charge')&&!set.af.pj.q.includes('douleur')&&!set.af.pj.s.includes('douleur'),'réglage : fréquence, questions et items sensibles');
 check(!JSON.stringify(calls).includes('finale'),'aucune réponse envoyée au serveur par le praticien');
 await p.locator('[data-pdjp="stop"]').click();await wait(async()=>calls.some(b=>b.act==='set'&&b.af&&b.af.pj===null),'arrêt envoyé');check(true,'arrêt du point du jour');
 await c.close();
 // ---------- 2a. Messages (5.12.199) : fil de texte chiffré dans le dossier de Darius, parent rattaché ----------
 {
  const KM='m'.repeat(64),KP='p'.repeat(64),lkm=crypto.randomBytes(32).toString('base64url'),lkp=crypto.randomBytes(32).toString('base64url');
  const fx={cur:'athM',players:{athM:{updated:1,data:{'f-nom':'Enfant Fil','f-sport':'basket'}},parM:{updated:1,data:{'f-nom':'Parent Fil','f-sport':'basket',__role:'parent','f-enfant':'Enfant Fil'}}},alias:{},meta:{}};
  const rowC={k:KM,nom:'Enfant Fil',mail:'e@example.invalid',offre:'athlete',niveau:'complet',actif:true,mineur:true,tests:[],af:{t:null,c:[],x:[]},envoi:Date.now()-864e5,n:2,last:Date.now()};
  const rowP={k:KP,nom:'Parent Fil',mail:'p@example.invalid',offre:'athlete',niveau:'complet',actif:true,par:true,tests:[],af:{t:null,c:[],x:[]},envoi:Date.now()-864e5,n:1,last:Date.now(),pin:true};
  const calls=[],msgs=[];
  const c=await context(1100,{fn:({fx,keys})=>{if(location.origin==='null'||localStorage.getItem('msgseed'))return;localStorage.setItem('msgseed','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fx));localStorage.setItem('adnwin_supadmin','secret-factice-test');localStorage.setItem('adnwin_supkeys',JSON.stringify(keys))},arg:{fx,keys:{[KM]:lkm,[KP]:lkp,['L:'+KM]:'M'.repeat(40),['L:'+KP]:'P'.repeat(40)}}});
  await c.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop(),b=r.request().postDataJSON()||{};
   if(op==='admin'){calls.push(b);
    if(b.act==='list')return r.fulfill({json:{items:[rowC,rowP]}});
    if(b.act==='inbox')return r.fulfill({json:{items:[]}});
    if(b.act==='mlist'){if(b.open&&!rowC.fil)rowC.fil='f'.repeat(32);return r.fulfill({json:{ok:true,fil:rowC.fil||null,items:msgs.filter(m=>m.at>(b.since||0))}})}
    if(b.act==='mput'){const m={id:Date.now().toString(36)+'-o-abcd',at:Date.now()+msgs.length,f:'o',d:b.d};msgs.push(m);return r.fulfill({json:{ok:true,fil:rowC.fil}})}
    if(b.act==='mlink'){if(b.off){delete rowP.fil}else rowP.fil=rowC.fil;return r.fulfill({json:{ok:true,fil:rowC.fil}})}
    return r.fulfill({json:{ok:true,items:[]}})}
   return r.fulfill({json:{ok:true}})});
  const p=await c.newPage();await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok);await p.waitForTimeout(300);
  await p.evaluate(()=>location.hash='#/tests/suivi');
  await wait(()=>p.locator('#af-msg').innerText().then(t=>t.includes('Ouvrir le fil de messages')),'messages : bouton d’ouverture du fil');
  await p.locator('#af-msg [data-msg="open"]').click();
  await wait(()=>p.locator('#af-msg-th .mw-thread').isVisible(),'messages : fil ouvert');
  check(calls.some(b=>b.act==='dput'&&b.s==='fil'&&b.k===KM),'messages : clé du fil déposée chiffrée dans l’espace de l’athlète');
  check((await p.locator('#af-msg').innerText()).includes('urgences'),'messages : rappel « pas pour les urgences »');
  await p.locator('#mw-in').fill('Bravo pour ce match <i>!</i>');await p.locator('#af-msg-th button.act').click();
  await wait(()=>p.locator('.mw-list').innerText().then(t=>t.includes('Bravo pour ce match <i>!</i>')),'messages : message affiché tel quel');
  check(!JSON.stringify(calls).includes('Bravo'),'messages : le serveur ne reçoit jamais le texte en clair');
  check(await p.locator('.mw-list i').count()===0,'messages : aucun balisage injecté');
  // rattacher un parent via la recherche de personne
  await p.locator('#af-msg [data-msg="attach"]').click();
  await wait(()=>p.locator('#findOv:not([hidden]) #foQ').isVisible(),'messages : recherche du parent');
  await p.locator('#foQ').fill('Parent');await wait(()=>p.locator('#foR button[data-pk]').first().isVisible(),'messages : parent trouvé');await p.locator('#foR button[data-pk]').first().click();await p.waitForTimeout(700);
  const ml=calls.filter(b=>b.act==='mlink').pop();
  check(!!ml&&ml.k===KM&&ml.p===KP,'messages : parent rattaché au fil de son enfant');
  check(calls.some(b=>b.act==='dput'&&b.s==='fil'&&b.k===KP),'messages : clé du fil déposée aussi dans l’espace du parent');
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'messages : dossier sans débordement');
  await c.close();
 }
 // ---------- 2b. Régularité (5.12.175) : bande des 28 jours, fréquence, signal d'accueil ----------
 {
  const day=n=>ymd(new Date(Date.now()-n*864e5)),iso=n=>new Date(Date.now()-n*864e5).toISOString();
  const recus=[0,1,2,4].map(n=>({id:'r'+n,kind:'fait',xid:'exo:qa',at:iso(n),txt:'A fait : Respiration du soir.'})).concat([{id:'w1',kind:'fait',xid:'exo:qb',at:iso(1)}]);
  const car=[0,1,3].map(n=>({id:'c'+n,k:'suivi',date:day(n),at:iso(n),upd:iso(n)}));
  const fx={cur:'athR',players:{athR:{updated:1,data:{'f-nom':'Rég Ularité','f-sport':'basket',__recus:recus,__carnets:car}},athS:{updated:1,data:{'f-nom':'Stale Personne','f-sport':'basket',__recus:[{id:'s1',kind:'fait',xid:'exo:qs',at:iso(8)}]}}},alias:{},meta:{}};
  const KR='r'.repeat(64),KS='s'.repeat(64),mkrow=(k,nom,x,c)=>({k,nom,mail:'a@example.invalid',offre:'athlete',niveau:'complet',actif:true,tests:['poulsathlete'],af:{t:null,c:c||[],x},envoi:Date.now()-20*864e5,c:Date.now()-20*864e5,n:3,last:Date.now()});
  const rows=[mkrow(KR,'Rég Ularité',[{k:'exo',id:'qa',t:'Respiration du soir',at:Date.now()-10*864e5},{k:'exo',id:'qb',t:'Marche',g:3,at:Date.now()-10*864e5}],[{id:'suivi',at:Date.now()-10*864e5}]),mkrow(KS,'Stale Personne',[{k:'exo',id:'qs',t:'Cohérence cardiaque',at:Date.now()-12*864e5}])];
  const calls2=[];const c2=await context(390,{fn:({fx})=>{if(location.origin==='null'||localStorage.getItem('regseed'))return;localStorage.setItem('regseed','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fx));localStorage.setItem('adnwin_supadmin','secret-factice-test');localStorage.setItem('adnwin_supkeys',JSON.stringify({}))},arg:{fx}});
  await c2.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop(),b=r.request().postDataJSON()||{};
   if(op==='admin'){calls2.push(b);if(b.act==='set'&&b.af){const t=rows.filter(x=>x.k===b.k)[0];if(t)t.af=Object.assign({},t.af,b.af)}return r.fulfill({json:b.act==='list'?{items:rows}:b.act==='inbox'?{items:[]}:{ok:true}})}
   return r.fulfill({status:404,json:{e:'vide'}})});
  const q=await c2.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(origin);await q.waitForFunction(()=>window.ADNIDB?.ok);await q.waitForTimeout(300);
  await q.evaluate(()=>location.hash='#/tests/suivi');
  await wait(()=>q.locator('#tm-athlete-follow').innerText().then(t=>t.includes('Respiration du soir')),'exercices dans le dossier');
  const tx=await q.locator('#tm-athlete-follow').innerText();
  check(/4 jours faits sur 28/.test(tx)&&/7 derniers jours\s*:\s*4 sur 7 attendus/.test(tx),'exercice quotidien : jours faits et 7 derniers jours');
  check(/1 jour fait sur 28/.test(tx)&&/1 sur 3 attendus/.test(tx),'exercice 3 fois par semaine : attendu 3');
  check(tx.includes('3 jours remplis sur 28'),'carnet : jours remplis sur 28');
  const bands=await q.locator('#tm-athlete-follow [role="img"][aria-label^="28 derniers jours"]').count();check(bands===3,'trois bandes (deux exercices, un carnet) : '+bands);
  const sq=await q.locator('#tm-athlete-follow [role="img"]').nth(1).locator('span[title]').evaluateAll(a=>a.map(x=>x.title));check(sq.length>=28&&sq.filter(t=>t==='prévu, pas fait').length>0,'bande : jours prévus non faits marqués');
  check(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'dossier sans débordement (bandes)');
  await q.locator('#tm-athlete-follow').screenshot({path:path.join(OUT,'regularite.png')});
  await q.locator('select[data-af-freq="exo:qa"]').selectOption('5');
  await wait(async()=>calls2.some(b=>b.act==='set'&&b.af&&b.af.x&&b.af.x.some(x=>x.id==='qa'&&x.g===5)),'fréquence envoyée au serveur');check(true,'fréquence choisie envoyée');
  await q.evaluate(()=>location.hash='#/accueil');
  await wait(()=>q.evaluate(()=>window.supExoStale&&window.supExoStale(3).length>0),'signal exercice quotidien');
  const st=await q.evaluate(()=>window.supExoStale(3));check(st.length===1&&st[0].name==='Stale Personne'&&st[0].days>=8,'signal : seul l’exercice quotidien en retard');
  await wait(()=>q.locator('body').innerText().then(t=>t.includes('Exercice quotidien')&&t.includes('Cohérence cardiaque')),'ligne à l’accueil');check(true,'signal visible à l’accueil');
  await c2.close();
 }
 // ---------- 3. « Ce matin » sur l'Accueil : deux personnes, une en signal ----------
 {
  function copy(key,list){const k=crypto.createHash('sha256').update(key+'|sync').digest(),iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',k,iv),pt=JSON.stringify({data:{adnwin_sup_store:JSON.stringify({__pdj:list})}});const ct=Buffer.concat([c.update(pt),c.final(),c.getAuthTag()]);return {iv:iv.toString('base64url'),ct:ct.toString('base64url')}}
  function series(n,mod){const L=[];for(let i=n-1;i>=0;i--){const d=ymd(new Date(Date.now()-i*864e5)),k=i%2;L.push({id:'p'+i,d,v:{energie:7+k,pression:3+k,confiance:7,sommeil:7+k,envie:8,douleur:1},m:''})}if(mod)mod(L[L.length-1]);return L}
  const A={k:'a'.repeat(64),code:'demo-a-'+crypto.randomBytes(6).toString('hex'),lk:crypto.randomBytes(32).toString('base64url'),nom:'Sam Signal'},B={k:'b'.repeat(64),code:'demo-b-'+crypto.randomBytes(6).toString('hex'),lk:crypto.randomBytes(32).toString('base64url'),nom:'Lou Calme'};
  A.d=copy(A.lk,series(20,e=>{e.v.sommeil=3;e.m='Je n’en peux plus de ce club'}));B.d=copy(B.lk,series(20));
  const C={k:'e'.repeat(64),code:'demo-c-'+crypto.randomBytes(6).toString('hex'),lk:crypto.randomBytes(32).toString('base64url'),nom:'Tom Equipe'},D={k:'f'.repeat(64),code:'demo-d-'+crypto.randomBytes(6).toString('hex'),lk:crypto.randomBytes(32).toString('base64url'),nom:'Lea Equipe'};C.d=copy(C.lk,series(20));D.d=copy(D.lk,series(20));
  const pjA={q:['energie','pression','confiance','sommeil','envie','douleur'],f:'j',s:['douleur'],at:Date.now()-21*864e5};
  const rows=[A,B,C,D].map(x=>({k:x.k,nom:x.nom,offre:'athlete',niveau:'complet',actif:true,tests:['poulsathlete'],af:{t:null,c:[],x:[],pj:pjA,e:{d:ymd(new Date(Date.now()+6*864e5)),t:'Tournoi'}},envoi:Date.now()-20*864e5,n:5}));rows.push({k:'c'.repeat(64),nom:'Coach Démo',mail:'c@example.invalid',offre:'super',niveau:'complet',actif:true,pjs:{n:4,r:40,o:3,t:5,at:Date.now()}});
  const fx={cur:'a1',players:{a1:{updated:1,data:{'f-nom':'Sam Signal','f-sport':'tennis','f-equipe':'U18'}},t1:{updated:1,data:{'f-nom':'Tom Equipe','f-sport':'tennis','f-equipe':'U18'}},t2:{updated:1,data:{'f-nom':'Lea Equipe','f-sport':'tennis','f-equipe':'U18'}},b1:{updated:1,data:{'f-nom':'Lou Calme','f-sport':'cabinet'}},c1:{updated:1,data:{'f-nom':'Coach Démo','f-sport':'coach'}}},alias:{},meta:{}};
  const ks={['L:'+A.k]:A.code,[A.k]:A.lk,['L:'+B.k]:B.code,[B.k]:B.lk,['L:'+C.k]:C.code,[C.k]:C.lk,['L:'+D.k]:D.code,[D.k]:D.lk};
  const c3=await context(390,{fn:({fx,ks})=>{if(location.origin==='null'||localStorage.getItem('pdjseed3'))return;localStorage.setItem('pdjseed3','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_db_v2',JSON.stringify(fx));localStorage.setItem('adnwin_supadmin','secret-factice-test');localStorage.setItem('adnwin_supkeys',JSON.stringify(ks))},arg:{fx,ks}});
  await c3.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop(),b=r.request().postDataJSON()||{};
   if(op==='admin')return r.fulfill({json:b.act==='list'?{items:rows}:b.act==='inbox'?{items:[]}:{ok:true}});
   if(op==='sget'){const x=[A,B,C,D].find(x=>x.code===b.c);return r.fulfill({json:{ok:true,at:Date.now(),d:x.d}})}
   return r.fulfill({json:{ok:true}})});
  const p3=await c3.newPage();await p3.goto(origin+'/#/accueil');await p3.waitForFunction(()=>window.ADNIDB?.ok);
  await wait(()=>p3.locator('#homeMatin').innerText().then(t=>t.includes('à regarder')),'carte Ce matin');
  const mt=await p3.locator('#homeMatin').innerText();
  check(mt.includes('1 personne à regarder')&&mt.includes('Sam Signal')&&!mt.includes('Lou Calme')&&!mt.includes('Tom'),'Ce matin : seule la personne en signal');
  check(mt.includes('Mot à lire')&&mt.includes('Je n’en peux plus')&&/Sommeil 3 \(d’habitude [78]/.test(mt)&&mt.includes('Tournoi dans 6 jours'),'Ce matin : raisons en clair et compte à rebours');
  check(mt.indexOf('Mot à lire')<mt.indexOf('Sommeil 3'),'mot d’alerte en tête');
  check(await p3.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Accueil sans débordement');
  await p3.locator('#homeMatin').screenshot({path:path.join(OUT,'ce-matin.png')});
  await p3.locator('#homeMatin [data-pm="seen"]').click();await p3.locator('#homeMatin [data-pm="note"][data-act="appel"]').click();
  await wait(()=>p3.locator('#homeMatin').innerText().then(t=>t.includes('Tout va bien pour 4 personnes suivies')),'signal traité');check(true,'« Vu » puis « Appel passé » : la ligne disparaît');
  await p3.reload();await wait(()=>p3.locator('#homeMatin').innerText().then(t=>t.includes('Tout va bien')),'après rechargement');check(true,'état gardé après rechargement');
  await p3.evaluate(()=>window.adnOpenPerson('a1','tests/suivi'));await wait(()=>p3.locator('#tm-athlete-follow').innerText().then(t=>t.includes('Signaux')),'signaux dans le dossier');
  check((await p3.locator('#tm-athlete-follow').innerText()).includes('Appel passé'),'dossier : suite notée affichée');
  await p3.locator('#tm-athlete-follow summary',{hasText:'Vue d’équipe'}).click();await wait(()=>p3.locator('#tm-athlete-follow').innerText().then(t=>t.includes('3 athlètes · moyenne du groupe')),'vue d’équipe');
  const tv=await p3.locator('#tm-athlete-follow').innerText();check(tv.includes('Aucun membre en signal')&&tv.includes('Énergie'),'vue d’équipe : moyennes et membres en signal');
  check(await p3.locator('#tm-athlete-follow details[open] .pdj-curve').count()>=6,'vue d’équipe : courbes du groupe');
  const [dl]=await Promise.all([p3.waitForEvent('download'),p3.locator('[data-pdjp="csv"]').click()]);const csv=fs.readFileSync(await dl.path(),'utf8');check(csv.startsWith('\ufeffDate;Énergie')&&csv.includes('Je n’en peux plus de ce club')&&csv.split('\r\n').length===21,'export tableur : 20 jours, mots, séparateur « ; »');
  const [pop]=await Promise.all([p3.waitForEvent('popup'),p3.locator('[data-pdjp="print"]').click()]);await pop.waitForLoadState();const pt=await pop.locator('body').innerText();check(pt.includes('Point du jour de Sam Signal')&&pt.includes('Courbes (28 jours)')&&pt.includes('Je n’en peux plus'),'export à imprimer : courbes, signaux, mots');await pop.close();
  await p3.evaluate(()=>window.adnOpenPerson('c1','tests'));await wait(()=>p3.locator('#pj-stats-coach').isVisible(),'chiffres du coach');const cs=await p3.locator('#pj-stats-coach').innerText();check(cs.includes('4 athlètes')&&cs.includes('40 %')&&cs.includes('À reprendre en Mentorat'),'mentor : chiffres d’usage du coach et alerte de reprise');
  await c3.close();
 }
 check(errors.length===0,'aucune erreur JavaScript : '+errors.join(' | '));
 console.log(count+' contrôles point du jour réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
