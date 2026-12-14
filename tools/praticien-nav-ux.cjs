/* 5.12.162 : menus de l'appli du praticien (Accueil, Dossiers, Séance, Tests, Suivi, Outils, Entreprise, Réglages) et accueil amélioré. Lancer depuis un dossier de travail (crée des captures). */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('path').join(require('path').dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw,http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..','public'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-pnav-'));let count=0;
function check(ok,label){assert.ok(ok,label);count++}
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'application/octet-stream');r.end(d)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port,browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});const errs=[];
 const expect_=async(p,sel)=>{for(let i=0;i<40;i++){if(await p.locator(sel).isVisible())return;await p.waitForTimeout(100)}throw new Error('visible attendu : '+sel)};
 const go=async(p,h)=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(450)};
 for(const [name,w,h,scheme] of [['tel',390,844,'light'],['tel-sombre',390,844,'dark'],['tab',820,1100,'light'],['pc',1440,900,'light']]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},colorScheme:scheme,serviceWorkers:'block'}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(name+' '+e.message));p.on('dialog',d=>d.accept());
  await p.goto(`http://127.0.0.1:${port}/#/accueil`);await p.waitForTimeout(1500);
  await p.locator('#welcomeCreate').click();await p.locator('#welcome-kind').selectOption('athlete');await p.locator('#welcome-name').fill('Alex Test');await p.locator('.welcome-person button[type=submit]').click();await p.waitForTimeout(800);
  await go(p,'#/accueil');
  check(await p.locator('#goProf .hb-n').innerText()==='1 athlète','accueil : compte sur la tuile Athlètes '+name);
  check(await p.locator('#backup-banner').evaluate(e=>!!e.closest('#v-accueil')&&e.compareDocumentPosition(document.querySelector('#v-accueil .home-cols'))&Node.DOCUMENT_POSITION_PRECEDING),'accueil : données sur cet appareil en bas '+name);
  await p.locator('#hSearch').fill('check');await p.waitForTimeout(300);
  check((await p.locator('#hFoundMore').innerText()).includes('Check-up'),'recherche de l’accueil : tests trouvés '+name);
  await p.locator('#hFoundMore .hfm-r').first().click();await p.waitForTimeout(600);
  check(await p.evaluate(()=>location.hash)==='#/tests'&&(await p.locator('#tm-q').inputValue()).length>0,'recherche de l’accueil : test ouvert dans le catalogue '+name);
  await go(p,'#/accueil');await p.locator('#hSearch').fill('respi');await p.waitForTimeout(300);check((await p.locator('#hFoundMore').innerText()).includes('Respiration guidée'),'recherche de l’accueil : outils trouvés '+name);await p.locator('#hSearch').fill('');
  await p.screenshot({path:path.join(OUT,name+'-accueil.png'),fullPage:true});
  if(w<900){
   const tabs=await p.locator('#tabbar a').allInnerTexts();check(JSON.stringify(tabs.map(t=>t.trim()))===JSON.stringify(['Accueil','Dossiers','Séance','Tests','Plus']),'téléphone : cinq onglets '+tabs.join(','));
   await p.locator('#tabbar a[data-tab=dossiers]').click();await p.waitForTimeout(500);check(await p.evaluate(()=>location.hash)==='#/dossiers','Dossiers : liste unique '+name);
   check(await p.locator('#tabbar a[data-tab=dossiers]').getAttribute('aria-current')==='page','onglet Dossiers actif '+name);
   await p.locator('#tabbar a[data-tab=plus]').click();await p.waitForTimeout(500);const pm=await p.locator('#v-plus .plus-menus').innerText();check(['Suivi','Outils','Entreprise','Réglages'].every(x=>pm.includes(x)),'Plus : autres menus '+name);
   await p.screenshot({path:path.join(OUT,name+'-plus.png')});
  }else{
   const items=await p.locator('.studio-home-nav nav a').allInnerTexts();check(JSON.stringify(items)===JSON.stringify(['Accueil','Dossiers','Séance','Tests','Suivi','Outils','Entreprise','Réglages']),'barre de l’accueil : huit menus '+items.join(','));
   await go(p,'#/joueurs');const rail=await p.locator('#rail').innerText();check(rail.toLowerCase().includes('menus')&&rail.includes('Dossiers')&&rail.includes('Suivi')&&rail.includes('Entreprise'),'barre latérale : mêmes menus hors accueil '+name);
   check(await p.locator('#rail a[data-r=dossiers]').getAttribute('aria-current')==='page','barre latérale : Dossiers actif '+name);
  }
  await go(p,'#/joueurs');const seg=await p.locator('#listSeg button').allInnerTexts();check(JSON.stringify(seg)===JSON.stringify(['Tous','Athlètes','Clients','Coachs','Parents'])&&await p.locator('#listSeg').isVisible(),'Dossiers : filtre Tous et quatre types '+name);
  await p.locator('#listSeg button[data-k=cab]').click();await p.waitForTimeout(400);check(await p.evaluate(()=>location.hash)==='#/cjoueurs','filtre Clients '+name);
  await go(p,'#/dossiers');check((await p.locator('#player-list').innerText()).includes('Alex Test')&&(await p.locator('#listTitle').innerText())==='Dossiers','liste unique : tous les dossiers '+name);
  await p.locator('#bNew').click();await expect_(p,'#newKind');await p.locator('#newKind [data-newkind=cab]').click();await p.waitForTimeout(600);
  check(await p.evaluate(()=>location.hash)==='#/tests','nouveau dossier client depuis la liste unique '+name);
  await p.locator('#tm-nom').fill('Cami Client');await p.locator('#tm-nom').blur();await p.waitForTimeout(500);
  await go(p,'#/dossiers');const lt=await p.locator('#player-list').innerText();check(lt.includes('Alex Test')&&lt.includes('Cami Client')&&lt.includes('Client'),'liste unique : athlète et client ensemble '+name);await p.screenshot({path:path.join(OUT,name+'-liste.png'),fullPage:true});
  await p.locator('#player-list .pcard',{hasText:'Alex Test'}).click();await p.waitForTimeout(500);check(await p.evaluate(()=>location.hash)==='#/joueur','un athlète s’ouvre sur son bilan '+name);
  await go(p,'#/dossiers');await p.locator('#player-list .pcard',{hasText:'Cami Client'}).click();await p.waitForTimeout(500);check(await p.evaluate(()=>location.hash)==='#/tests','un client s’ouvre sur ses tests '+name);
  check(await p.locator('#bBack').getAttribute('aria-label')==='Retour à la page précédente','retour : vers la page précédente '+name);
  /* 5.12.164 : onglets de la fiche */
  const ctabs=await p.locator('#dosTabs a:visible').allInnerTexts();check(JSON.stringify(ctabs)===JSON.stringify(['Profil','Tests','Séances','Suivi']),'fiche d’un client : Profil, Tests, Séances, Suivi '+ctabs.join(','));
  await p.locator('#dosTabs a[data-dt=profil]').click();await p.waitForTimeout(500);check(await p.locator('#v-tests .tm-id').isVisible()&&!(await p.locator('#tm-q').isVisible().catch(()=>false)),'Profil : la fiche, sans le catalogue '+name);
  check(await p.locator('#dosTabs a[data-dt=profil]').getAttribute('aria-current')==='page','onglet Profil actif '+name);
  await p.locator('#dosTabs a[data-dt=suivi]').click();await p.waitForTimeout(500);check((await p.locator('.cat-suivi-empty').isVisible()||await p.locator('#tm-athlete-follow').isVisible())&&!(await p.locator('#v-tests .tm-id').isVisible())&&!(await p.locator('#tm-q').isVisible().catch(()=>false)),'Suivi : espace de suivi, sans la fiche ni le catalogue '+name);await p.screenshot({path:path.join(OUT,name+'-suivi-fiche.png')});
  await p.locator('#dosTabs a[data-dt=tests]').click();await p.waitForTimeout(500);check(!(await p.locator('#v-tests .catalogue-support .tm-id').isVisible())&&!(await p.locator('.tm-manage').isVisible()),'Tests : le catalogue seul '+name);
  await p.locator('#dosTabs a[data-dt=seances]').click();await p.waitForTimeout(600);check(await p.evaluate(()=>{const s=document.getElementById('seance');return !!s&&!s.hidden}),'Séances : historique des séances '+name);await p.keyboard.press('Escape');await p.waitForTimeout(300);
  await go(p,'#/dossiers');await p.locator('#player-list .pcard',{hasText:'Alex Test'}).click();await p.waitForTimeout(500);
  const atabs=await p.locator('#dosTabs a:visible').allInnerTexts();check(JSON.stringify(atabs)===JSON.stringify(['Profil','Bilan','Tests','Séances','Suivi','Documents']),'fiche d’un athlète : six onglets '+atabs.join(','));
  check(await p.locator('#dosTabs a[data-dt=bilan]').getAttribute('aria-current')==='page','athlète : Bilan actif '+name);
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'onglets sans débordement '+name);
  await p.screenshot({path:path.join(OUT,name+'-fiche.png')});
  /* 5.12.166 : « Retour » = page précédente, avec son dossier */
  await p.locator('#dosTabs a[data-dt=tests]').click();await p.waitForTimeout(450);
  check(await p.locator('#bBack').getAttribute('aria-label')==='Retour à la page précédente','retour : libellé page précédente '+name);
  await p.locator('#bBack').click();await p.waitForTimeout(450);check(await p.evaluate(()=>location.hash)==='#/joueur','retour : page précédente (bilan), pas la liste '+name);
  await go(p,'#/dossiers');await p.locator('#player-list .pcard',{hasText:'Cami Client'}).click();await p.waitForTimeout(500);
  await p.locator('#bBack').click();await p.waitForTimeout(450);check(await p.evaluate(()=>location.hash)==='#/dossiers','retour : liste '+name);
  await p.locator('#bBack').click();await p.waitForTimeout(500);check(await p.evaluate(()=>location.hash)==='#/joueur'&&(await p.locator('#v-joueur').innerText()).includes('Alex Test'),'retour : le bon dossier est rouvert '+name);
  await p.screenshot({path:path.join(OUT,name+'-dossiers.png'),fullPage:true});
  /* 5.12.165 : page Outils unique, rangée par moment d'usage */
  await go(p,'#/outils');const og=await p.locator('#v-outils .tools-group h2').allInnerTexts();check(JSON.stringify(og.map(x=>x.trim().toLowerCase()))===JSON.stringify(['pendant la séance','accompagner une problématique','entre les séances','tests','gérer']),'Outils : cinq rubriques '+og.join(','));
  const ot=await p.locator('#v-outils').innerText();check(['Respiration guidée','Stimulation EMDR','Bibliothèque','Carnets de suivi','Protocoles','Exposition (peurs)','Arrêt et addictions','Planning de la semaine','Tests sous licence'].every(x=>ot.includes(x)),'Outils : tous les outils, quel que soit l’espace '+name);
  await p.locator('#v-outils input[type=search]').fill('carnets de');await p.waitForTimeout(150);check(await p.locator('#v-outils .tool-row:visible').count()===1,'Outils : recherche '+name);
  await p.locator('#v-outils .tool-row:visible').click();await p.waitForTimeout(500);check(await p.evaluate(()=>[...document.querySelectorAll('[role=dialog],.modal,#carnets,.carnets')].some(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed'&&getComputedStyle(e).display!=='none')),'Outils : les carnets s’ouvrent '+name);
  await p.keyboard.press('Escape');await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,name+'-outils.png'),fullPage:true});
  /* 5.12.167 : chaque « Fermer » des écrans plein écran ferme bien (clic réel, rien par-dessus) */
  for(const k of ['seance','resp','lib','carnets','proto','img','expo','arret','inbox']){
   await p.evaluate(k=>{const b=document.createElement('button');b.setAttribute('data-'+k,'1');document.body.appendChild(b);b.click();b.remove()},k);await p.waitForTimeout(600);
   const fb=await p.evaluate(()=>{const L=[...document.querySelectorAll('button,a')].filter(x=>{const t=(x.textContent||'').trim();return /^(Fermer|Quitter)$/.test(t)||x.getAttribute('aria-label')==='Fermer'}).filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0});const x=L[L.length-1];if(!x)return null;const r=x.getBoundingClientRect();return {cx:r.left+r.width/2,cy:r.top+r.height/2}});
   check(!!fb,'Fermer présent : '+k+' '+name);
   check(await p.evaluate(o=>{const e=document.elementFromPoint(o.cx,o.cy);return !!e&&/^(Fermer|Quitter)$/.test((e.closest('button,a')||e).textContent.trim()||'')||!!e&&(e.closest('button,a')||e).getAttribute('aria-label')==='Fermer'},fb),'Fermer non recouvert : '+k+' '+name);
   await p.mouse.click(fb.cx,fb.cy);await p.waitForTimeout(500);
   check(await p.evaluate(()=>![...document.querySelectorAll('body *')].some(e=>{const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden')return false;const r=e.getBoundingClientRect();return r.width*r.height>innerWidth*innerHeight*0.6&&!e.matches('.rail,#rail,.studio-home-nav')})),'Fermer ferme : '+k+' '+name);
  }
  /* 5.12.168 : passer un coach en client du cabinet, et inversement, sans perdre ses passations */
  await go(p,'#/dossiers');await p.locator('#bNew').click();await expect_(p,'#newKind');await p.locator('#newKind [data-newkind=coach]').click();await p.waitForTimeout(600);
  await p.locator('#tm-nom').fill('Tom Technique');await p.locator('#tm-nom').blur();await p.waitForTimeout(400);
  await p.evaluate(()=>document.querySelector('[data-new=identitecoach]').click());await p.waitForTimeout(600);const runH=await p.evaluate(()=>location.hash);check(/^#\/t\/identitecoach\//.test(runH),'coach : passation créée '+name);
  await go(p,'#/tests/profil');await p.locator('.tm-manage summary').click();check((await p.locator('#tm-convert').innerText()).trim()==='Passer en client du cabinet','coach : bouton de conversion '+name);
  await p.locator('#tm-convert').click();await p.waitForTimeout(700);
  check(await p.evaluate(()=>location.hash==='#/tests/profil'&&document.body.classList.contains('sp-cab')),'converti : espace Cabinet '+name);
  check((await p.locator('#toolMsg').innerText()).includes('client du cabinet'),'converti : message '+name);
  await go(p,'#/tests');check(await p.locator('[data-del]').count()>0,'converti : la passation reste dans le dossier '+name);check(await p.evaluate(()=>!document.querySelector('[data-new=identitecoach]')&&document.body.textContent.includes('à relire seulement')),'converti : test de l’ancien espace en lecture seule '+name);
  await go(p,'#/cjoueurs');check((await p.locator('#player-list').innerText()).includes('Tom Technique'),'converti : dans la liste des clients '+name);
  await go(p,runH);await p.waitForTimeout(400);check((await p.locator('body').innerText()).length>200,'converti : la passation s’ouvre '+name);
  await go(p,'#/cjoueurs');await p.locator('#player-list .pcard',{hasText:'Tom Technique'}).click();await p.waitForTimeout(500);
  await go(p,'#/tests/profil');await p.locator('.tm-manage summary').click();check((await p.locator('#tm-convert').innerText()).trim()==='Passer en Mentorat','client : bouton retour en Mentorat '+name);
  await p.locator('#tm-convert').click();await p.waitForTimeout(700);
  check(await p.evaluate(()=>document.body.classList.contains('sp-super')),'reconverti : espace Mentorat '+name);
  await go(p,'#/tests');check(await p.locator('[data-del]').count()>0&&await p.locator('[data-new=identitecoach]').count()>0,'reconverti : passation conservée, test de nouveau proposé '+name);
  await go(p,'#/tests/profil');check(await p.locator('#tm-proto-resume').count()===0,'sans protocole : pas de carte de reprise '+name);
  const pid=await p.evaluate(()=>window.protoCatalog().filter(x=>x.n>1)[0].id);
  await p.evaluate(id=>window.protoStart(id),pid);await p.waitForTimeout(500);
  check(await p.locator('[data-pr=prev]').count()===0,'protocole : pas de « Phase précédente » en phase 1 '+name);
  await p.locator('[data-pr=next]').first().click();await p.waitForTimeout(400);
  check(await p.locator('[data-pr=prev]').count()===1,'protocole : « Phase précédente » en phase 2 '+name);
  check(await p.locator('#pr-enc-txt').count()===1&&(await p.locator('#pr-enc-txt').inputValue()).includes('Bravo'),'protocole : brouillon d’encouragement proposé en changeant de phase '+name);
  await p.locator('[data-pr=encsend]').click();await p.waitForTimeout(500);check((await p.locator('#pr-ban').innerText()).includes('pas d’espace en ligne')&&await p.locator('#pr-enc-txt').count()===1,'protocole : sans espace en ligne, rien n’est envoyé et le brouillon reste '+name);
  await p.locator('[data-pr=encno]').click();await p.waitForTimeout(300);check(await p.locator('#pr-enc').count()===0,'protocole : « Plus tard » ferme le brouillon '+name);
  await p.locator('[data-pr=prev]').click();await p.waitForTimeout(400);
  check((await p.locator('#pr-ban').innerText()).includes('Retour à la phase 1'),'protocole : retour à la phase 1 '+name);
  check(await p.locator('[data-pr=prev]').count()===0,'protocole : de nouveau en phase 1 '+name);
  await p.locator('[data-pr-close]').first().click();await p.waitForTimeout(300);
  await go(p,'#/tests');  await go(p,'#/tests/profil');check(await p.locator('#tm-proto-resume').isVisible()&&(await p.locator('#tm-proto-resume').innerText()).includes('Phase 1'),'carte « Protocole en cours » sur Profil '+name);
  await go(p,'#/tests/suivi');check(await p.locator('#tm-proto-resume').isVisible(),'carte « Protocole en cours » sur Suivi '+name);
  await go(p,'#/tests');check(!(await p.locator('#tm-proto-resume').isVisible()),'pas de carte sur l’onglet Tests '+name);
  await go(p,'#/tests/suivi');await p.locator('#tm-proto-resume [data-proto]').click();await p.waitForTimeout(500);
  check(await p.locator('#pr-ban,.pr-top').count()>0,'« Reprendre le protocole » rouvre le protocole '+name);
  await p.locator('[data-pr-close]').first().click();await p.waitForTimeout(300);
  await go(p,'#/suivi');check(await p.locator('#v-suivi').isVisible()&&(await p.locator('#v-suivi h1').innerText())==='Suivi','page Suivi '+name);
  check(await p.locator('#v-suivi a[href="#/supervises"]').count()===1,'Suivi : accès et abonnements '+name);
  await p.screenshot({path:path.join(OUT,name+'-suivi.png'),fullPage:true});
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sans débordement '+name);
  await go(p,'#/accueil');
  if(w<900){await p.locator('#tabbar a[data-tab=seance]').click()}else{await p.locator('.studio-home-nav a[data-seance]').click()}
  await p.waitForTimeout(600);check(await p.evaluate(()=>{const s=document.getElementById('seance');return !!s&&!s.hidden&&getComputedStyle(s).display!=='none'}),'menu Séance ouvre le centre de séance '+name);
  await ctx.close();
 }
 check(errs.length===0,'aucune erreur JavaScript : '+errs.join(' | '));
 console.log(count+' contrôles des menus du praticien réussis. Captures : '+OUT);await browser.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
