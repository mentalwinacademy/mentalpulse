/* 5.12.174 : lecture d'un PDF dans l'appli du praticien (showPdf, pdf.js), et copie hors ligne du lecteur par le service worker. Lancer depuis le scratchpad : node tools/pdf-praticien-ux.cjs */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),os=require('node:os');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const {chromium}=pw;const ROOT=path.resolve(__dirname,'..'),OUT=fs.mkdtempSync(path.join(os.tmpdir(),'adn-pdfp-'));let count=0,server,browser;const errors=[];
function check(ok,l){assert.ok(ok,l);count++}
async function wait(fn,l,ms=20000){const e=Date.now()+ms;while(Date.now()<e){if(await fn().catch(()=>false))return;await new Promise(r=>setTimeout(r,100))}throw new Error(l)}
(async()=>{
 const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
 server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',MIME[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),headless:true});
 const mk=await browser.newPage();await mk.setContent('<h1>Bilan</h1><p>Page un.</p><div style="page-break-after:always"></div><h1>Suite</h1><p>Page deux.</p>');const pdf=(await mk.pdf({format:'A4'})).toString('base64');await mk.close();
 const ctx=await browser.newContext({viewport:{width:820,height:900}}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto(origin+'/');await wait(()=>p.evaluate(()=>typeof window.adnShowPdf==='function'),'showPdf exposé');
 await p.evaluate(b=>window.adnShowPdf('Bilan test',b,function(){window.__dl=1}),pdf);
 await wait(async()=>(await p.locator('#adn-pdfv-pages canvas').count())===2,'deux pages dessinées');
 check(await p.evaluate(()=>{const c=document.querySelector('#adn-pdfv-pages canvas'),x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<x.length;i+=4)if(x[i]<128)n++;return n>200}),'du texte est dessiné');
 await p.getByText('Télécharger',{exact:true}).click();check(await p.evaluate(()=>window.__dl===1),'« Télécharger » appelle le téléchargement');
 await p.getByText('Fermer',{exact:true}).click();check(await p.locator('#adn-pdfv').count()===0,'« Fermer » ferme le lecteur');
 // hors ligne : service worker actif, lecteur en cache
 const ctx2=await browser.newContext({viewport:{width:820,height:900}}),q=await ctx2.newPage();q.on('pageerror',e=>errors.push(e.message));
 await q.goto(origin+'/');await q.evaluate(()=>navigator.serviceWorker.ready.then(()=>1));
 await wait(()=>q.evaluate(async()=>{const ks=await caches.keys();for(const k of ks){const c=await caches.open(k);if(await c.match('/superv/pdfjs/pdf.worker.min.mjs')||await c.match('./superv/pdfjs/pdf.worker.min.mjs'))return true}return false}),'lecteur mis en cache');
 check(true,'pdf.js est dans le cache de l\'appli');
 await q.reload();await wait(()=>q.evaluate(()=>!!navigator.serviceWorker.controller),'page contrôlée');
 await ctx2.setOffline(true);
 await q.evaluate(b=>window.adnShowPdf('Hors ligne',b),pdf);
 await wait(async()=>(await q.locator('#adn-pdfv-pages canvas').count())===2,'pages dessinées hors ligne');
 check(true,'lecture hors ligne');
 await q.screenshot({path:path.join(OUT,'offline.png')});
 check(errors.length===0,'aucune erreur JavaScript : '+errors.join(' | '));
 console.log(count+' contrôles lecture PDF praticien réussis. Captures : '+OUT);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
