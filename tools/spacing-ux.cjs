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
 for(const [width,scheme] of [[320,'light'],[390,'light'],[768,'light'],[1280,'light'],[1440,'light'],[390,'dark']]){
  const {c,p}=await context(width,scheme),name=width+'-'+scheme,m={name};
  // F09 : contenu ouvert dans le même axe que l'en-tête, sans réserve de barre absente.
  const home=await p.locator('.home-data').evaluate(e=>({pad:parseFloat(getComputedStyle(e.querySelector('summary')).paddingLeft),bottom:parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom)-(getComputedStyle(document.getElementById('tabbar')).display!=='none'?document.getElementById('tabbar').getBoundingClientRect().height:0)}));/* 5.12.162 : la barre des onglets reste visible sur l'accueil */
  check(home.pad>=12&&home.bottom<40,'F09 marges accueil '+name);await p.locator('.home-data>summary').click();await fit(p,'accueil ouvert '+name);await shot(p,name+'-accueil');
  // F03/F08 : champs lisibles et rythme identique avec/sans grille.
  await go(p,'p/accueil');m.field=(await rect(p,'#acc-defaut')).w;
  if(width===320)check(m.field>=252,'F03 largeur champ bilan '+m.field);
  await p.locator('#acc-defaut').fill('Observation de démonstration conservée.');
  const spaces=await p.evaluate(()=>{const list=s=>[...document.querySelectorAll(s)].filter(e=>e.checkVisibility()),a=list('#p-accueil .grid>.chk'),b=list('#p-accueil label.chk').filter(e=>!e.parentNode.matches('.grid'));const g=x=>{const first=x[0].getBoundingClientRect(),next=x.map(e=>e.getBoundingClientRect()).find(r=>r.top>first.top+1);return next.top-first.bottom};return [g(a),g(b)]});
  check(spaces.every(v=>v>=8&&v<=16)&&Math.abs(spaces[0]-spaces[1])<2,'F08 rythme des cases '+name);await fit(p,'bilan '+name);await shot(p,name+'-bilan');
  // F04 : lecture mobile élargie et marges papier indépendantes.
  await go(p,'p/rapport');m.report=await p.locator('#rapport').evaluate(e=>e.clientWidth-parseFloat(getComputedStyle(e).paddingLeft)-parseFloat(getComputedStyle(e).paddingRight));
  if(width===320)check(m.report>=248,'F04 largeur texte rapport '+m.report);await fit(p,'rapport '+name);await shot(p,name+'-rapport');
  if(width===320){await p.emulateMedia({media:'print'});check(await p.locator('#rapport').evaluate(e=>parseFloat(getComputedStyle(e).paddingLeft))===0,'F04 présentation impression conservée');await p.pdf({path:path.join(OUT,'rapport-A4.pdf'),format:'A4',printBackground:true});await p.emulateMedia({media:'screen'})}
  // F12/F11 : métadonnées lisibles et vraies navigations par blocs/manquants.
  await go(p,'tests');check(await p.locator('.tm-parcours>summary span').first().evaluate(e=>e.scrollWidth<=e.clientWidth+1),'F12 précision parcours lisible '+name);await shot(p,name+'-catalogue');
  await p.locator('#tm-q').fill('check');await p.getByRole('button',{name:'Nouvelle passation',exact:true}).click();await settle(p);
  check(!await p.locator('.tm-prog').evaluate(e=>e.classList.contains('compact')),'F11 progression détaillée au début '+name);
  await p.evaluate(()=>scrollTo(0,650));await p.waitForFunction(()=>document.querySelector('.tm-prog')?.classList.contains('compact'));
  m.progress=(await rect(p,'.tm-prog')).h;check(m.progress<=74,'F11 progression compacte '+m.progress+' '+name);
  await p.getByRole('group',{name:'Confiance dans tes objectifs à court terme',exact:true}).getByRole('button',{name:'6',exact:true}).click();
  await p.locator('.tm-block-nav>summary').click();await p.locator('[data-block="1"]').click();await settle(p);
  check(await p.locator('#tm-block-1').evaluate(e=>document.activeElement===e),'F11 focus bloc choisi '+name);
  check((await rect(p,'#tm-block-1')).y>=(await rect(p,'.tm-prog')).bottom-1,'F11 bloc sous progression '+name);
  await p.locator('#tm-first-missing').click();await settle(p);check(await p.locator('[data-text="q1"]').evaluate(e=>document.activeElement===e),'F11 accès écrit manquant '+name);
  check((await rect(p,'[data-question="q1"]')).y>=(await rect(p,'.tm-prog')).bottom-1,'F11 question non masquée '+name);
  await shot(p,name+'-progression');await p.evaluate(()=>scrollTo(0,0));await p.waitForFunction(()=>!document.querySelector('.tm-prog').classList.contains('compact'));check(true,'F11 retour détaillé '+name);
  await p.evaluate(()=>{const a=document.querySelector('.tm-prog-anchor'),pr=document.querySelector('.tm-prog');scrollTo(0,a.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(pr).top)||0)+3)});await p.waitForTimeout(250);const edge=[];for(let i=0;i<3;i++){edge.push(await p.locator('.tm-prog').evaluate(e=>({compact:e.classList.contains('compact'),y:scrollY})));await p.waitForTimeout(100)}check(edge.every(e=>e.compact)&&Math.abs(edge[0].y-edge[2].y)<2,'F11 stabilité au seuil '+name);
  await go(p,'p/accueil');check(await p.locator('#acc-defaut').inputValue()==='Observation de démonstration conservée.','données bilan conservées '+name);
  // F01 : champs, erreurs, brouillon et changement d'offre restent associés.
  await go(p,'supervises');await p.locator('[data-ac="newf"]').click();
  check(await gap(p,'.ac-field:nth-child(1)','.ac-field:nth-child(2)')>=12,'F01 groupes séparés '+name);
  await p.locator('#ac-nom').fill('Accès de démonstration');await p.locator('#ac-mail').fill('incorrect');await p.locator('[data-ac="create"]').click();await settle(p);
  check(await p.locator('#ac-mail').getAttribute('aria-invalid')==='true','F01 erreur sur son champ '+name);check(await p.locator('#ac-nom').inputValue()==='Accès de démonstration','F01 brouillon conservé '+name);
  for(const offer of ['coachsport','athlete','super']){await p.locator('#ac-off').selectOption(offer);check((await p.locator('#ac-off-help').innerText()).length>20,'F01 aide offre '+offer+' '+name)}
  await scroll(p,'#ac-nom');await shot(p,name+'-formulaire-acces');await fit(p,'accès '+name);await p.locator('[data-ac="newf"]').click();
  // F05/F06 : largeur utile, état conservé et options finales au-dessus des commandes.
  await p.locator('[data-ac="open"]').first().click();/* 5.12.76 : les outils se choisissent dans le dossier du coach */await p.locator('[data-ac="dos"]').click();await p.locator('#tm-access-follow [data-ac="tests"]').click();
  m.picker=(await rect(p,'#ac-pquery')).w;if(width===320)check(m.picker>=248,'F05 largeur choix outils '+m.picker);
  await p.locator('#ac-pquery').fill('check');await settle(p);check(await p.locator('[data-pk="checkup"]').isChecked(),'F05 recherche conserve sélection '+name);await p.locator('#ac-pquery').fill('');
  await p.locator('.ac-pick-row').last().evaluate(e=>e.scrollIntoView({block:'center'}));await settle(p);
  m.footer=(await rect(p,'.ac-pick-footer')).h;check(m.footer<=112,'F06 pied compact '+m.footer+' '+name);
  const last=await p.locator('.ac-pick-row').last().boundingBox(),foot=await rect(p,'.ac-pick-footer');check(last.y+last.height<=foot.y+1,'F06 dernière option accessible '+name);
  for(const sel of ['[data-ac="psave"]','[data-ac="pcancel"]'])check((await rect(p,sel)).h>=44,'F06 cible tactile '+sel+' '+name);
  await p.locator('.ac-pick-row input').last().focus();await p.keyboard.press('Tab');check(await p.locator('[data-ac="psave"]').evaluate(e=>document.activeElement===e),'F06 accès clavier à Enregistrer '+name);check((await rect(p,'[data-ac="psave"]')).bottom<=(width<700?780:900),'F06 focus commande visible '+name);await shot(p,name+'-choix-tests');await fit(p,'choix outils '+name);await p.locator('[data-ac="pcancel"]').click();
  // F07 : en-têtes compacts, contenus et notes conservés après ouverture/fermeture.
  await p.locator('#bSeance').click();m.accordion=(await rect(p,'#seance .sc-det')).h;check(m.accordion>=44&&m.accordion<=64,'F07 rubrique séance '+m.accordion+' '+name);
  await p.locator('#seance .sc-det>summary').click();check(await p.locator('#seance [data-cf="keep"]').isVisible(),'F07 options ouvertes '+name);await p.locator('#seance .sc-det>summary').click();
  await shot(p,name+'-seance');await p.locator('#seance [data-act="close"]').click();await go(p,'reglages');await settle(p);
  const headings=p.locator('#v-reglages>.fold.shut>h3');check((await headings.first().boundingBox()).height>=44,'F07 cible réglages '+name);check((await rect(p,'#v-reglages>.fold.shut')).h<=64,'F07 rubrique réglages compacte '+name);await scroll(p,'#v-reglages>.fold.shut');await shot(p,name+'-reglages');
  // F02/F10 : formulaire et corps/pied partagent leurs axes.
  await go(p,'accueil');await p.locator('#goEnt').click();await p.locator('#ent [data-act="new"]').click();
  check(await p.locator('#ent .en-bar b').evaluate(e=>{const box=e.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(e);return [...range.getClientRects()].every(r=>r.left>=box.left-1&&r.right<=box.right+1)}),'F02 titre long sans chevauchement '+name);const choice=await rect(p,'#en-parc'),preview=await rect(p,'#en-parc-preview');check(preview.y>=choice.bottom+8||preview.x>=choice.right+8,'F02 aperçu distinct du choix entreprise '+name);
  await p.locator('#en-parc').selectOption('manager');await p.locator('#en-org').fill('Organisation de démonstration');await p.locator('#en-n').fill('8');await shot(p,name+'-entreprise-formulaire');await p.locator('#ent [data-act="create"]').click();await p.locator('#ent [data-act="start"][data-i="0"]').click();await settle(p);
  const body=await rect(p,'#ent .en-body'),footer=await rect(p,'#ent .en-footer-in'),next=await rect(p,'#ent .en-next');m.footerAlign=Math.abs(footer.x-body.x-14);
  check(m.footerAlign<2&&Math.abs(next.x-body.x)<2,'F10 alignement contenu commandes '+name);check((await rect(p,'#ent [data-act="next"]')).bottom<=(width<700?844:900),'F10 commandes visibles '+name);
  await p.locator('#ent [data-act="next"]').click();check((await p.locator('#ent').innerText()).includes('Étape 2'),'F10 étape suivante fonctionne '+name);await shot(p,name+'-atelier');await p.locator('#ent [data-act="close"]').click();
  measurements.push(m);await c.close();
 }
 // Très petite hauteur et texte agrandi : la fermeture, les options et les boutons restent atteignables.
 const {c,p}=await context(320);await p.setViewportSize({width:320,height:568});await go(p,'supervises');await p.locator('[data-ac="open"]').first().click();/* 5.12.76 : les outils se choisissent dans le dossier du coach */await p.locator('[data-ac="dos"]').click();await p.locator('#tm-access-follow [data-ac="tests"]').click();
 await p.addStyleTag({content:'.ac-pick-row,.ac-pick-footer p{font-size:200%;line-height:1.5}.ac-pick-footer button{font-size:20px}.ac-picker h3{font-size:26px}'});
 await p.locator('.ac-pick-row').last().evaluate(e=>e.scrollIntoView({block:'start'}));await settle(p);await fit(p,'texte agrandi choix outils');await shot(p,'320-texte-agrandi');
 check((await rect(p,'[data-ac="psave"]')).h>=44,'texte agrandi : commande extensible');check(await p.locator('[data-ac="psave"]').evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);return r.getClientRects().length===1}),'texte agrandi : libellé Enregistrer sans coupure');await p.locator('[data-ac="pcancel"]').click();
 await go(p,'tests');await p.locator('#tm-q').fill('check');await p.getByRole('button',{name:'Nouvelle passation',exact:true}).click();await p.locator('.tm-prog').waitFor({state:'visible'});await settle(p);
 await p.addStyleTag({content:'.tm-prog b,.tm-prog button,.tm-prog summary{font-size:24px!important;line-height:1.5!important}'});await settle(p);await p.evaluate(()=>scrollTo(0,650));await p.waitForFunction(()=>document.querySelector('.tm-prog')?.classList.contains('compact'));await settle(p);await shot(p,'320-progression-texte-agrandi');
 check((await rect(p,'#tm-ptxt')).w>=60,'F11 texte agrandi : compteur lisible');check((await rect(p,'.tm-prog')).h<400,'F11 texte agrandi : questionnaire encore accessible');await fit(p,'progression texte agrandi');await c.close();
 // La carte Entreprise est plus haute depuis 2.61 : l’illustration du pied peut défiler,
 // mais aucune commande ne doit être repoussée sous l’écran ni réserver une barre masquée.
 const empty=await context(1280,'light',false);await shot(empty.p,'1280-accueil-vierge');check(await empty.p.locator('#bHeaderSettings').evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight),'F09 accès aux réglages visible dans l’en-tête');check(await empty.p.evaluate(()=>getComputedStyle(document.querySelector('.tabbar')).display==='none'&&parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom)<=32),'F09 accueil sans réserve de barre masquée');await empty.c.close();
 check(errors.length===0,'aucune erreur JavaScript '+JSON.stringify(errors));fs.writeFileSync(path.join(OUT,'mesures.json'),JSON.stringify(measurements,null,2));
 console.log(count+' contrôles espacements réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);if(browser)for(const c of browser.contexts())for(const p of c.pages())await p.screenshot({path:path.join(OUT,'echec.png')}).catch(()=>{});console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
