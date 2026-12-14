/* 5.12.173 : lecture d'un PDF déposé par l'accompagnant, dans l'espace de l'athlète suivi (pdf.js, canevas). Chrome temporaire, aucun compte réel.
   Un PDF de deux pages est fabriqué par le navigateur, chiffré comme le fait l'appli de Darius (AES-GCM, clé du lien), servi par un faux serveur.
   Lancer depuis le scratchpad : node tools/pdf-ux.cjs */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm'),assert=require('node:assert/strict'),os=require('node:os'),crypto=require('node:crypto');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw;
const ROOT=path.resolve(__dirname,'..'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-pdf-'));let count=0,server,browser;const errors=[];
function check(ok,label){assert.ok(ok,label);count++}
async function wait(fn,label,ms=15000){const end=Date.now()+ms;while(Date.now()<end){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,100))}throw new Error(label)}
const loadModule=async f=>import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(f,'utf8')).toString('base64'));
const b64u=b=>Buffer.from(b).toString('base64url');
function enc(key,obj){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',Buffer.from(key,'base64url'),iv),ct=Buffer.concat([c.update(Buffer.from(JSON.stringify(obj))),c.final(),c.getAuthTag()]);return {iv:b64u(iv),ct:b64u(ct)}}
(async()=>{
 const bundle=await loadModule(path.join(ROOT,'functions/_lib/sup-bundle.js')),source=fs.readFileSync(path.join(ROOT,'functions/api/sup/[op].js'),'utf8'),sandbox={...bundle};vm.createContext(sandbox);
 vm.runInContext(source.match(/const ATH_IDS = .*;/)[0]+'\n'+source.match(/const isCsFile = .*;/)[0]+'\n'+source.match(/const isAtFile = .*;/)[0]+'\n'+source.match(/const isOutilsFile = .*;/)[0]+'\n'+source.slice(source.indexOf('function bundleFor('),source.indexOf('function testsOf('))+'\nthis.assemble=bundleFor;',sandbox);
 const CSP=(fs.readFileSync(path.join(ROOT,'public/_headers'),'utf8').match(/Content-Security-Policy:\s*(.*)/)||[])[1].trim();
 const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp'};
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');res.setHeader('Content-Security-Policy',CSP);res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),headless:true});
 // PDF de deux pages fabriqué par le navigateur
 const mk=await browser.newPage();await mk.setContent('<h1>Mon bilan</h1><p>Page un : ce qui marche.</p><div style="page-break-after:always"></div><h1>Suite</h1><p>Page deux : la suite.</p>');
 const pdf=await mk.pdf({format:'A4'});await mk.close();
 check(pdf.slice(0,4).toString()==='%PDF','PDF de test fabriqué');check(/worker-src 'self'/.test(CSP)&&/object-src 'none'/.test(CSP),'règles de sécurité réelles appliquées au test');
 const code='demo-'+crypto.randomBytes(8).toString('hex'),lk=crypto.randomBytes(32).toString('base64url'),at=Date.now()-864e5;
 const meta=enc(lk,{titre:'Bilan de décembre',kind:'bilan',f:'pdf'}),data=enc(lk,{titre:'Bilan de décembre',kind:'bilan',f:'pdf',pdf:pdf.toString('base64')});
 const af={t:null,c:[],x:[],s:'basket'};
 for(const width of [390,820]){
  const c=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',acceptDownloads:true}),p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>{errors.push(e.message);console.error('PAGEERROR',e.message)});p.on('dialog',d=>d.accept());
  await c.route('**/api/sup/**',async r=>{const op=new URL(r.request().url()).pathname.split('/').pop();
   if(op==='app')return r.fulfill({json:{ok:true,nom:'Alex Démo',niveau:'complet',offre:'athlete',tests:['poulsathlete','expressathlete','visioathlete'],exp:Date.now()+864e5*30,mois:{deb:{}},af,mineur:false,css:bundle.CSS,js:sandbox.assemble(true,['poulsathlete','expressathlete','visioathlete'],'athlete',true,false,af)}});
   if(op==='docs')return r.fulfill({json:{ok:true,items:[{s:'a01',at,m:meta}]}});
   if(op==='doc')return r.fulfill({json:{ok:true,d:data,at}});
   if(op==='sget')return r.fulfill({status:404,json:{e:'vide'}});
   return r.fulfill({json:{ok:true}})});
  await p.goto(origin+'/superv/#'+code+'~'+lk);
  await wait(()=>p.locator('#sup-cgu-ok').isVisible(),'conditions');await p.locator('#sup-cgu-ok').check();if(await p.locator('#sup-maj').count())await p.locator('#sup-maj').check();await p.locator('#sup-cgu-go').click();
  await wait(()=>p.locator('#sup-view').isVisible(),'espace ouvert');
  await p.evaluate(()=>{location.hash='#/documents'});
  await wait(()=>p.locator('[data-adoc-dl="a01"]').isVisible(),'document listé '+width);
  const row=await p.locator('#sup-view').innerText();check(row.includes('Bilan de décembre')&&row.includes('(PDF)'),'le PDF est listé '+width);
  check(await p.locator('a[href="#/documents/a01"]').count()>0,'« Lire » proposé pour un PDF '+width);
  await p.locator('a[href="#/documents/a01"]').first().click();
  await wait(async()=>(await p.locator('#sup-pdf canvas').count())===2,'deux pages dessinées '+width);
  const dims=await p.evaluate(()=>[...document.querySelectorAll('#sup-pdf canvas')].map(c=>[c.width,c.height,c.getBoundingClientRect().width,innerWidth]));
  check(dims.every(d=>d[0]>200&&d[1]>200&&d[2]<=d[3]),'pages dessinées, sans débordement '+width);
  const ink=await p.evaluate(()=>{const c=document.querySelector('#sup-pdf canvas'),x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<x.length;i+=4)if(x[i]<128)n++;return n});
  check(ink>200,'du texte est bien dessiné sur la page '+width);
  check((await p.locator('#sup-view').innerText()).includes('Télécharger'),'« Télécharger » reste proposé '+width);
  const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('[data-adoc-dl="a01"]').click()]);check(fs.readFileSync(await dl.path()).slice(0,4).toString()==='%PDF','le téléchargement donne un vrai PDF '+width);
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sans défilement horizontal '+width);
  await p.screenshot({path:path.join(OUT,'pdf-'+width+'.png'),fullPage:true});
  await c.close();
 }
 check(errors.length===0,'aucune erreur JavaScript : '+errors.join(' | '));
 console.log(count+' contrôles lecture PDF réussis. Captures : '+OUT);
})().catch(async e=>{console.error(e);console.error('Captures : '+OUT);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
