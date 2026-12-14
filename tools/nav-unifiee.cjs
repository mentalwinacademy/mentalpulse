/* 5.12.32 : navigation unifiée (téléphone, tablette, PC) : onglets, rail, groupes de Plus, recherche d’outil. Lancer depuis un dossier de travail (crée des captures). */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=require('path').resolve(__dirname,'..','public');
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}const t={'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'}[path.extname(f)]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)})}).listen(0);
(async()=>{const port=srv.address().port,browser=await chromium.launch();const errs=[];
for(const [name,w,h] of [['tel',390,844],['tab',820,1000],['pc',1440,900]]){
 const ctx=await browser.newContext({viewport:{width:w,height:h}}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(name+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(name+' console '+m.text())});
 await p.goto(`http://127.0.0.1:${port}/#/accueil`);await p.waitForTimeout(1500);
 await p.evaluate(()=>{try{localStorage.setItem('adnwin_welcome','1')}catch(e){}});
 const bt=await p.locator('#bTools').count(),brl=await p.locator('#bRail').count(),bs=await p.locator('#bSeance').count();
 await p.goto(`http://127.0.0.1:${port}/#/joueurs`);await p.waitForTimeout(800);
 await p.evaluate(()=>{location.hash='#/joueur'});await p.waitForTimeout(800);
 const tab=await p.locator('#tabbar').isVisible(),rail=await p.locator('#rail').isVisible();
 const tabs=await p.locator('#tabbar a').allInnerTexts();
 const railTxt=rail?(await p.locator('#rail').innerText()).replace(/\n+/g,' | '):'';
 await p.screenshot({path:name+'-dossier.png'});
 await p.evaluate(()=>{location.hash='#/plus'});await p.waitForTimeout(700);
 const heads=await p.locator('#v-plus h2.sect:visible').allInnerTexts();
 await p.fill('#plusSearch','carnet');await p.waitForTimeout(200);
 const rows=await p.locator('#v-plus .tool-row:visible').allInnerTexts();const heads2=await p.locator('#v-plus h2.sect:visible').allInnerTexts();
 await p.screenshot({path:name+'-plus.png'});
 const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
 console.log(name,w,'| bTools',bt,'bRail',brl,'bSeance',bs,'| tabbar',tab,JSON.stringify(tabs),'rail',rail,'\n  rail:',railTxt.slice(0,420),'\n  Plus groupes:',JSON.stringify(heads),'| recherche carnet ->',JSON.stringify(rows.map(r=>r.split('\n')[0])),JSON.stringify(heads2),'| défilement horizontal:',overflow);
 await ctx.close()}
console.log('erreurs:',errs);await browser.close();srv.close()})();
