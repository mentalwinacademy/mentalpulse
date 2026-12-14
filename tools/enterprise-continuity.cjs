/* Recette 2.59 : parcours entreprise, données fictives, aucun service externe. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),OUT=process.env.ADN_ENT_CONTINUITY_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'adn-enterprise259-'));
const VERSION=fs.readFileSync(path.join(ROOT,'src/build.py'),'utf8').match(/VERSION = '([^']+)'/)[1];fs.mkdirSync(OUT,{recursive:true});let server,browser,origin,count=0;const errors=[],writes=[];
function check(v,label){assert.ok(v,label);count++;console.log('OK '+label)}
async function enterpriseNav(p,v){if(!await p.locator('#en-navigation').isVisible())await p.locator('#en-nav-toggle').click();await p.locator('#en-navigation [data-en-nav="'+v+'"]').first().click();}
async function act(p,a,extra=''){await p.locator('#ent [data-act="'+a+'"]'+extra).filter({visible:true}).first().click();await p.waitForTimeout(80)}
async function text(p,selector,expected){for(let i=0;i<100;i++){if((await p.locator(selector).innerText()).includes(expected))return;await p.waitForTimeout(80)}throw new Error(selector+' ne contient pas '+expected)}
async function state(p){await p.waitForTimeout(330);return p.evaluate(()=>JSON.parse(localStorage.getItem('adnwin_ent')||'{}'))}
async function view(p,v='run',id='mission'){await p.evaluate(({v,id})=>window.entOpen(v,id),{v,id})}
async function pane(p,k){await p.locator('[data-act="crmpane"][data-p="'+k+'"]').click()}
async function shot(p,name){await p.screenshot({path:path.join(OUT,name+'.png')})}
async function fit(p,label){check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#ent .en-body,#ent .en-installment')].every(e=>e.scrollWidth<=e.clientWidth+1)),'aucun débordement '+label)}
function seed(){return {runs:[{id:'mission',org:'Entreprise Démonstration',group:'Groupe Alpha',parc:'manager',date:'2026-10-01',n:8,created:'2026-10-01',suites:'Suite générale publique.',st:{a1:{status:'done',date:'2026-10-20',end:'2026-10-20T10:00:00Z',steps:[120],notes:{0:'NOTE INTERNE EXCLUE'},prep:{p0:true},bilan:{n:8,temp:7,ok:'ATELIER COLLECTIF AUTORISE',inc:'INCIDENT INTERNE EXCLU',themes:['Communication']}},e1:{status:'done',date:'2026-10-21',bilan:{n:1,temp:4,ok:'OBJECTIF INDIVIDUEL EXCLU',adj:'AJUSTEMENT INDIVIDUEL EXCLU',rec:'RECOMMANDATION INDIVIDUELLE EXCLUE',themes:['Tensions']}}}}],crm:[{id:'prospect',org:'Entreprise Démonstration',contact:'Contact fictif',off:'man',q:1,rem:0,opt:0,st:'signe',sign:'2026-10-15',prop:'2026-10-10',fact:[{k:0,n:'DEMO-001',date:'2026-10-15',due:'2026-11-14',amt:1410,paid:''}]}]}}
async function start(width=390,scheme='light',data=seed(),sw='block'){
 const c=await browser.newContext({viewport:{width,height:width<700?844:1000},colorScheme:scheme,serviceWorkers:sw});
 await c.addInitScript(data=>{localStorage.setItem('adnwin_welcome','1');if(!localStorage.getItem('ent259seed')){localStorage.setItem('ent259seed','1');localStorage.setItem('adnwin_ent',JSON.stringify(data))}},data);
 const p=await c.newPage();p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 await p.route('**/api/**',r=>{if(!['GET','HEAD'].includes(r.request().method()))writes.push(r.request().method()+' '+r.request().url());r.fulfill({status:503,body:'{}'})});
 await p.goto(origin);await p.waitForFunction(()=>window.entOpen&&window.ADNIDB?.ok);
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.__clip=t},configurable:true});window.__files=[];window.adnSave=async(b,n)=>window.__files.push({name:n,text:await b.text()})});
 await p.locator('#goEnt').click();return {c,p};
}
async function crm(p){await view(p,'crm');await act(p,'crmopen')}
async function clearFilters(p){await act(p,'missionclear')}
(async()=>{
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':'application/octet-stream');res.end(fs.readFileSync(f))});await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
 browser=await pw.chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 // F01/F11 : les trois sorties collectives et l'impression excluent les entretiens ; historique conservé.
 {
  const {c,p}=await start();await view(p);await act(p,'apres','[data-i="3"]');
  check((await p.locator('[data-b="ok"]').inputValue()).includes('OBJECTIF INDIVIDUEL'),'F01 ancien bilan individuel conservé');
  check(!(await p.locator('#en-restit-preview').innerText()).includes('OBJECTIF INDIVIDUEL'),'F01 aperçu individuel protégé');await shot(p,'12-bilan-individuel-interne');
  await act(p,'copy');check(!(await p.evaluate(()=>window.__clip)).includes('OBJECTIF INDIVIDUEL'),'F01 copie individuelle protégée');
  await view(p,'resto');const doc=await p.locator('#en-resto-sessions').innerText();
  check(doc.includes('ATELIER COLLECTIF AUTORISE')&&!doc.includes('INDIVIDUEL'),'F01 document collectif sans détails individuels');
  await act(p,'synth');const txt=await p.evaluate(()=>window.__clip);
  check(!txt.includes('INDIVIDUEL EXCLU')&&!txt.includes('INTERNE EXCLU')&&!txt.includes('INDIVIDUELLE EXCLUE'),'F01 synthèse sans notes ni détails individuels');
  check(txt.includes('ATELIER COLLECTIF AUTORISE')&&txt.includes('Suite générale publique.'),'F01 partage collectif et suites publiques conservés');
  check((txt.match(/Restitution collective du parcours/g)||[]).length===1,'F11 identité du document unique');
  check((await p.locator('#en-resto-sessions').innerText()).includes('Restitution collective')===false,'F11 sections sans répétition de la mention collective');
  const gap=await p.evaluate(()=>document.getElementById('en-suites-preview').getBoundingClientRect().top-document.getElementById('en-suites').getBoundingClientRect().bottom);
  check(gap<200,'F11 édition et aperçu voisins, écart '+gap);await act(p,'docanchor');
  check(await p.locator('#en-suites').evaluate(e=>e===document.activeElement),'F11 raccourci de rédaction place le focus');
  await p.locator('#en-suites').fill('SUITES PUBLIQUES ACTUALISEES');await act(p,'synth');check((await p.evaluate(()=>window.__clip)).includes('SUITES PUBLIQUES ACTUALISEES'),'F11 copie synchronisée après saisie');
  await p.emulateMedia({media:'print'});check(await p.locator('#en-suites-preview').isVisible()&&!await p.locator('#en-suites').isVisible(),'F11 impression sans éditeur, avec suites');
  check(!(await p.locator('#en-resto-sessions').innerText()).includes('INDIVIDUEL'),'F01 impression protégée');await p.pdf({path:path.join(OUT,'restitution-protegee.pdf'),format:'A4'});await p.emulateMedia({media:'screen'});
  await shot(p,'01-restitution-protegee');await p.reload();await p.waitForFunction(()=>window.entOpen);check((await state(p)).runs[0].st.e1.bilan.ok==='OBJECTIF INDIVIDUEL EXCLU','F01 aucune destruction de l’historique individuel');await c.close();
 }
 // F02 : valeurs limites et garde dans l'action, même si un bouton est ajouté au DOM.
 {
  const data=seed();data.crm[0].st='premier';const {c,p}=await start(390,'light',data);await crm(p);await pane(p,'prop');
  for(const [k,v,valid] of [['rem','200',false],['rem','-1',false],['rem','0',true],['rem','100',true],['rem','0.5',true],['q','0.5',false],['q','0',false],['q','-1',false],['q','',false],['q','2',true]]){
   await p.locator('[data-crm="'+k+'"]').fill(v);check(await p.locator('[data-crm="'+k+'"]').getAttribute('aria-invalid')===String(!valid),'F02 validation '+k+'='+v);
   check(await p.locator('[data-act="crmquote"]').isDisabled()===!valid,'F02 devis bloqué si invalide '+k+'='+v);
  }
  await p.locator('[data-crm="rem"]').fill('200');check(!(await p.locator('#en-crm-amount').innerText()).includes('−4'),'F02 aucun total négatif affiché');
  await p.evaluate(()=>{var b=document.createElement('button');b.dataset.act='facnew';b.dataset.k='1';document.querySelector('#ent').append(b);b.click()});check((await state(p)).crm[0].fact.length===1,'F02 garde de création malgré bouton injecté');
  check(await p.locator('[data-act="crmcopy"][data-k="prop"]').isDisabled(),'F02 copie proposition invalide bloquée');await p.locator('#en-crm-error-rem').scrollIntoViewIfNeeded();await shot(p,'02-erreurs-commerciales');
  await p.locator('[data-crm="rem"]').fill('0');await pane(p,'fac');check((await p.locator('.en-money').nth(1).innerText()).includes('3 760'),'F03 échéance annoncée recalculée');
  await p.locator('.en-installment').nth(1).scrollIntoViewIfNeeded();await shot(p,'09-echeance-synchronisee');await act(p,'facnew','[data-k="1"]');check((await state(p)).crm[0].fact.find(f=>f.k===1).amt===3760,'F03 montant annoncé identique au montant préparé');
  check((await state(p)).crm[0].fact[0].amt===1410,'F03 montant déjà figé conservé');await c.close();
 }
 // F04/F05/F06 : versions, dates, paiement, détails historiques figés.
 {
  const {c,p}=await start();await crm(p);await pane(p,'prop');check(await p.locator('[data-crm="q"]').isDisabled(),'F05 offre acceptée protégée');
  check((await state(p)).crm[0].accepted.amount===4700,'F05 référence historique initialisée depuis ancienne donnée');await act(p,'crmversion');await p.locator('[data-crm="q"]').fill('2');
  check((await state(p)).crm[0].accepted.amount===4700,'F05 nouveau brouillon ne remplace pas la référence');await pane(p,'fac');
  const summary=await p.locator('#en-finance-summary').innerText();check(summary.includes('4 700')&&summary.includes('9 400')&&summary.includes('7 990')&&/[-−]1[\s ]410/.test(summary),'F05 écart et montants expliqués');
  await act(p,'facpaid','[data-k="0"]');await p.locator('#en-paid-date').fill('2026-10-12');await act(p,'exit');await act(p,'exitx');check(await p.locator('#en-paid-date').inputValue()==='2026-10-12','F04 date préservée après aide');
  await pane(p,'info');await pane(p,'fac');check(await p.locator('#en-paid-date').inputValue()==='2026-10-12','F04 date préservée entre rubriques');await p.locator('#en-paid-date').scrollIntoViewIfNeeded();await shot(p,'10-paiement-conserve');check(!(await state(p)).crm[0].fact[0].paid,'F04 saisie seule sans marquage');
  await act(p,'faccancel');check(!(await state(p)).crm[0].fact[0].paid,'F04 annulation sans paiement');await act(p,'facpaid','[data-k="0"]');await p.locator('#en-paid-date').fill('2026-10-12');await act(p,'facsave');check((await state(p)).crm[0].fact[0].paid==='2026-10-12','F04 paiement confirmé à la date choisie');
  await act(p,'facdates','[data-k="0"]');await p.locator('[data-facdate="due"]').scrollIntoViewIfNeeded();await shot(p,'11-correction-dates');await p.locator('[data-facdate="due"]').fill('2026-10-01');await act(p,'facdatesave','[data-k="0"]');check((await state(p)).crm[0].fact[0].due==='2026-11-14','F06 échéance antérieure à la préparation refusée');
  await p.locator('[data-facdate="date"]').fill('2026-10-10');await p.locator('[data-facdate="due"]').fill('2026-11-25');await act(p,'exit');await act(p,'exitx');check(await p.locator('[data-facdate="due"]').inputValue()==='2026-11-25','F06 dates de correction préservées après aide');await act(p,'facdatesave','[data-k="0"]');
  const f=(await state(p)).crm[0].fact[0];check(f.date==='2026-10-10'&&f.due==='2026-11-25'&&f.paid==='2026-10-12'&&f.amt===1410&&f.n==='DEMO-001','F06 correction des dates conserve montant, numéro et paiement');await shot(p,'03-reference-et-echeancier');
  await pane(p,'prop');await act(p,'crmaccept');const after=(await state(p)).crm[0];check(after.accepted.amount===9400&&after.offerHistory[0].amount===4700,'F05 historique des références après acceptation');
  const date=after.quoteDate;await act(p,'crmquote');check((await p.locator('#ent .en-body').innerText()).includes('version 2'),'F05 version dans le devis');await p.reload();await p.waitForFunction(()=>window.entOpen);await crm(p);check((await state(p)).crm[0].quoteDate===date,'F05 date du devis stable après rechargement');await c.close();
 }
 // F05 : une révision des tarifs ne modifie jamais le devis déjà accepté.
 {
  const {c,p}=await start();await crm(p);const reference=(await state(p)).crm[0].accepted;await view(p,'tarif');await p.locator('[data-gr="jm"]').fill('2000');await crm(p);await pane(p,'prop');await text(p,'#en-crm-amount','4 700');await act(p,'crmquote');await text(p,'#ent','4 700');check((await state(p)).crm[0].accepted.amount===reference.amount,'F05 référence et devis figés malgré changement de tarif');await p.locator('#ent .en-bar [data-v="crmone"]').click();await pane(p,'prop');await act(p,'crmversion');await text(p,'#en-crm-amount','5 100');check(true,'F05 nouvelle version utilise les tarifs courants explicitement');await c.close();
 }
 // F07 : édition persistante, marqueurs, modèle distinct du message prêt.
 {
  const {c,p}=await start();await crm(p);await pane(p,'prop');check(await p.locator('#en-crm-conv').evaluate(e=>!e.readOnly),'F07 messages modifiables');check(await p.locator('[data-act="crmcopy"][data-k="conv"]').isDisabled(),'F07 modèle non rempli signalé');
  await p.locator('.en-message').filter({has:p.locator('#en-crm-conv')}).locator('summary').click();await act(p,'crmcopy-model','[data-k="conv"]');check((await p.evaluate(()=>window.__clip)).includes('[date]'),'F07 copie volontaire du modèle possible');
  await p.locator('#en-message-fields summary').click();for(const [k,v] of [['date','2026-11-05'],['time','09:30'],['place','Salle Démonstration'],['link',origin+'/repondre/#/r/lien-chiffre-fictif']])await p.locator('[data-message-field="'+k+'"]').fill(v);
  check(!await p.locator('[data-act="crmcopy"][data-k="conv"]').isDisabled(),'F07 convocation personnalisée prête');await act(p,'crmcopy','[data-k="conv"]');let txt=await p.evaluate(()=>window.__clip);check(!/\[(date|lien|salle|heure)\]/.test(txt)&&txt.includes('05/11/2026')&&txt.includes('09:30'),'F07 informations pratiques dans la copie');
  await p.locator('#en-crm-conv').fill('Bonjour, rendez-vous collectif confirmé le 5 novembre.');await pane(p,'info');await pane(p,'prop');check((await p.locator('#en-crm-conv').inputValue()).includes('rendez-vous collectif confirmé'),'F07 brouillon conservé entre rubriques');
  await p.reload();await p.waitForFunction(()=>window.entOpen);await crm(p);await pane(p,'prop');check((await p.locator('#en-crm-conv').inputValue()).includes('rendez-vous collectif confirmé'),'F07 brouillon retrouvé après rechargement');await p.locator('.en-message').filter({has:p.locator('#en-crm-conv')}).locator('summary').click();await p.locator('#en-crm-conv').scrollIntoViewIfNeeded();await shot(p,'04-messages-personnalisables');await c.close();
 }
 // F08 : recherche sans accents, états, dates, noms accessibles distincts.
 {
  const data=seed();for(let i=1;i<15;i++)data.runs.push({...structuredClone(data.runs[0]),id:'mission'+i,group:'Groupe '+i,date:'2026-11-'+String(i+1).padStart(2,'0'),st:i===14?{a1:{status:'live',pausedAt:new Date().toISOString(),start:new Date().toISOString()}}:{}});
  const {c,p}=await start(390,'light',data);check(await p.locator('#en-mission-list .en-run').count()===15,'F08 quinze missions disponibles');await p.locator('#en-mission-query').fill('groupe 12');check(await p.locator('#en-mission-list .en-run').count()===1,'F08 recherche du groupe précis');
  check((await p.locator('[data-act="openrun"]').getAttribute('aria-label')).includes('13/11/2026'),'F08 date dans le nom accessible de l’action');await clearFilters(p);await p.locator('#en-mission-query').fill('demonstration');check(await p.locator('#en-mission-list .en-run').count()===15,'F08 recherche insensible aux accents');await p.locator('#en-mission-filter').selectOption('paused');check(await p.locator('#en-mission-list .en-run').count()===1,'F08 filtre en pause');await clearFilters(p);check(await p.locator('#en-mission-list .en-run').count()===15,'F08 filtres effacés sans perte');await p.locator('#en-mission-query').fill('introuvable');check(await p.locator('#en-mission-list .en-run').count()===0,'F08 état vide explicite');await clearFilters(p);await p.locator('#en-mission-query').fill('groupe 12');await shot(p,'05-recherche-missions');await c.close();
 }
 // F09 : deux groupes indépendants, annulation, absence de doublons, choix commun explicite.
 for(const mode of ['separate','common']){
  const data=seed();data.crm[0].q=2;const {c,p}=await start(390,'light',data);await crm(p);await act(p,'crmrun');check((await state(p)).runs.length===1,'F09 ouverture de la revue ne crée rien '+mode);await p.locator('#ent .en-bar [data-v="crmone"]').click();check((await state(p)).runs.length===1,'F09 annulation sans création '+mode);await act(p,'crmrun');await p.locator('[data-convert-mode]').selectOption(mode);await act(p,'convertconfirm');check((await state(p)).runs.length===1,'F09 effectif requis avant conversion '+mode);
  const n=mode==='separate'?2:1;for(let i=0;i<n;i++){await p.locator('[data-convert="group"][data-index="'+i+'"]').fill('Groupe '+(i+1));await p.locator('[data-convert="n"][data-index="'+i+'"]').fill(String(8+i));await p.locator('[data-convert="date"][data-index="'+i+'"]').fill('2026-11-0'+(5+i))}await shot(p,'06-conversion-'+mode);await act(p,'convertconfirm');let d=await state(p);check(d.runs.length===1+n&&d.crm[0].runIds.length===n,'F09 quantité confirmée et liens créés '+mode);check(d.runs[1].date==='2026-11-05'&&d.runs[1].n===8,'F09 effectif et date choisis '+mode);if(mode==='separate')check(d.runs[1].id!==d.runs[2].id&&d.runs[2].n===9,'F09 deux états de mission indépendants');await crm(p);await act(p,'crmrun');check((await state(p)).runs.length===1+n,'F09 réouverture sans duplication '+mode);await c.close();
 }
 // F10/F12 : planning distinct du réel, calendrier, date de suivi expliquée et confirmée.
 {
  const {c,p}=await start();await view(p);const before=(await state(p)).runs[0].st;await act(p,'schedule','[data-i="1"]');await p.locator('[data-plan="date"]').fill('2026-11-10');await p.locator('[data-plan="time"]').fill('09:30');await p.locator('[data-plan="place"]').fill('Salle A, étage 2; accès démonstration');await act(p,'plansave');await act(p,'schedule','[data-i="2"]');await p.locator('[data-plan="date"]').fill('2026-11-24');await act(p,'plansave');
  const afterPlan=(await state(p)).runs[0];check(Object.entries(before).every(([id,st])=>JSON.stringify(st)===JSON.stringify(afterPlan.st[id])),'F10 planning sans modification des bilans, notes, chronos ni dates réelles');await text(p,'#ent','24/11/2026');await act(p,'planics');let files=await p.evaluate(()=>window.__files);let cal=files.at(-1).text.replace(/\r\n /g,'');check((cal.match(/BEGIN:VEVENT/g)||[]).length===2&&cal.includes('DTSTART:20261110T093000')&&cal.includes('DTSTART;VALUE=DATE:20261124'),'F10 deux événements calendaires aux dates choisies');check(cal.includes('Salle A\\, étage 2\\;'),'F10 échappement des informations pratiques ICS');await shot(p,'07-planning-mission');
  await p.locator('#en-run-docs summary').click();await act(p,'ics3');await text(p,'#ent','Date provisoire');await p.locator('[data-follow="base"]').fill('2026-11-30');check(await p.locator('[data-follow="date"]').inputValue()==='2027-02-28','F12 calcul trois mois avec fin de mois');await p.locator('[data-follow="date"]').fill('2027-03-02');await shot(p,'08-suivi-confirme');await act(p,'followics');files=await p.evaluate(()=>window.__files);cal=files.at(-1).text.replace(/\r\n /g,'');check(cal.includes('DTSTART;VALUE=DATE:20270302')&&cal.includes('Date provisoire'),'F12 rappel confirmé mentionne la date et la portée');await view(p,'resto');await text(p,'#ent','02/03/2027');check((await p.locator('#ent .en-body').innerText()).includes('30/11/2026'),'F12 document explique la base du calcul');await act(p,'synth');check((await p.evaluate(()=>window.__clip)).includes('02/03/2027'),'F12 copie et calendrier cohérents');await p.reload();await p.waitForFunction(()=>window.entOpen);await view(p,'resto');await text(p,'#ent','02/03/2027');check(true,'F10/F12 planning et suivi persistants');await c.close();
 }
 {
  const data=seed();for(const id of ['a2','a3','e2'])data.runs[0].st[id]={status:'done',date:'2026-11-30',end:'2026-11-30T10:00:00Z',bilan:{n:8,temp:7,ok:'Bilan collectif'}};const {c,p}=await start(390,'light',data);await view(p,'resto');await text(p,'#ent','28/02/2027');check(!(await p.locator('#ent .en-body').innerText()).includes('Date provisoire'),'F12 fin réelle utilisée après dernière séance');await c.close();
 }
 // Persistance hors ligne des nouveaux champs et restauration atomique des brouillons.
 {
  const data=seed();data.runs[0].planning={a2:{date:'2026-11-20',time:'09:30',place:'Salle Démonstration'}};data.runs[0].followup={base:'2026-11-30',date:'2027-03-01',context:'ancienne-base'};data.crm[0].messages={conv:'Convocation personnalisée hors ligne.'};
  const {c,p}=await start(390,'light',data,'allow');await crm(p);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>navigator.serviceWorker.controller);await c.setOffline(true);await p.reload();await p.waitForFunction(()=>window.entOpen);await view(p,'run');await text(p,'#ent','20/11/2026');check(true,'nouveau planning retrouvé réellement hors ligne');await view(p,'resto');await text(p,'#ent','01/03/2027');await text(p,'#ent','date à reconfirmer');check(true,'suivi conservé et changement de contexte signalé hors ligne');await crm(p);await pane(p,'prop');check((await p.locator('#en-crm-conv').inputValue()).includes('personnalisée hors ligne'),'message personnalisé retrouvé hors ligne');await c.setOffline(false);
  // Téléchargement réel, avec les nouvelles données, puis restauration dans la même application.
  await p.evaluate(()=>{window.__clip='';Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.__clip=t},configurable:true});window.showSaveFilePicker=undefined});await view(p,'home');await enterpriseNav(p,'backups');const dlP=p.waitForEvent('download');await act(p,'savedraft');const dl=await dlP;const saved=path.join(OUT,'brouillon-2.59.json');await dl.saveAs(saved);const exported=JSON.parse(fs.readFileSync(saved,'utf8'));check(exported.data.runs[0].planning.a2.date==='2026-11-20'&&exported.data.crm[0].accepted.amount===4700,'brouillon téléchargé contient planning et référence acceptée');
  await p.locator('[data-ent-draft]').setInputFiles(saved);await p.waitForTimeout(200);check((await state(p)).crm[0].messages.conv==='Convocation personnalisée hors ligne.','restauration du brouillon avec nouveaux champs');const restored=await state(p);await enterpriseNav(p,'backups');
  for(const [label,mutate] of [
   ['planning invalide',d=>d.runs[0].planning.a2.date='2026-02-30'],
   ['horaire invalide',d=>d.runs[0].planning.a2.time='29:00'],
   ['suivi invalide',d=>d.runs[0].followup.date='2026-01-01'],
   ['référence invalide',d=>d.crm[0].accepted.amount=-1],
   ['composition de référence invalide',d=>d.crm[0].accepted.unitPrice=-1],
   ['historique invalide',d=>d.crm[0].offerHistory=[{amount:123}]],
   ['messages invalides',d=>d.crm[0].messages={conv:123}]
  ]){let data=structuredClone(restored);mutate(data);await p.locator('[data-ent-draft]').setInputFiles({name:'invalide.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({type:'adnwin-entreprise-brouillon',version:1,data}))});await p.waitForTimeout(120);assert.deepEqual(await state(p),restored);check(true,'restauration atomique : '+label+' refusé sans écrasement')}
  await c.close();
 }

 // Présentations des nouveaux écrans, clair/sombre, petit téléphone et texte agrandi.
 for(const [width,scheme] of [[320,'light'],[390,'dark'],[768,'light'],[1440,'light']]){
  const {c,p}=await start(width,scheme);const name=width+'-'+scheme;await fit(p,'accueil '+name);await crm(p);await pane(p,'fac');await fit(p,'facturation '+name);await shot(p,name+'-facturation');await pane(p,'prop');await act(p,'crmrun');await fit(p,'conversion '+name);await shot(p,name+'-conversion');await view(p,'run');await act(p,'schedule','[data-i="1"]');await fit(p,'planning '+name);await view(p,'resto');await act(p,'docanchor');await fit(p,'restitution '+name);await shot(p,name+'-restitution');
  if(width===320){await p.setViewportSize({width,height:568});await p.addStyleTag({content:'#ent{font-size:20px}#ent button.sm{font-size:17px}'});await fit(p,'restitution texte agrandi');await act(p,'docanchor');check(await p.locator('#en-suites').evaluate(e=>{let r=e.getBoundingClientRect();return r.top>=0&&r.top<innerHeight}),'F11 rédaction accessible à petite hauteur et texte agrandi');await shot(p,'320-texte-agrandi')}
  await c.close();
 }
 check(writes.length===0,'aucun appel d’écriture à un service externe');check(errors.length===0,'aucune erreur JavaScript '+JSON.stringify(errors));fs.writeFileSync(path.join(OUT,'resultats.json'),JSON.stringify({version:VERSION,count,errors,writes},null,2));console.log(count+' contrôles de continuité entreprise réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);if(browser)for(const c of browser.contexts())for(const p of c.pages()){try{await p.screenshot({path:path.join(OUT,'echec.png')});console.error((await p.locator('#ent').innerText()).slice(-2000))}catch(_){}}console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
