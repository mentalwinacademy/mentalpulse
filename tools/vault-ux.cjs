/* Recette 4.79 : coffre des clés du praticien d'un appareil à l'autre (API administrateur simulée, aucun accès réel). */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(path.dirname(process.execPath),'../node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..');let count=0;
function check(ok,label){assert.ok(ok,label);count++;console.log('OK '+label)}
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
(async()=>{
 const server=http.createServer((req,res)=>{let f=path.join(ROOT,'public',new URL(req.url,'http://localhost').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.statusCode=404;return res.end()}res.setHeader('Content-Type',TYPES[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 const vault={v:null};
 async function device(answers,seedKeys){
  const c=await browser.newContext({viewport:{width:1100,height:800},serviceWorkers:'block'});
  await c.addInitScript(({k})=>{if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('adnwin_welcome','1');localStorage.setItem('adnwin_supadmin','secret-factice-test');if(k)localStorage.setItem('adnwin_supkeys',JSON.stringify(k))}},{k:seedKeys});
  await c.route('**/api/sup/admin',async r=>{const b=r.request().postDataJSON();
   if(b.act==='vget')return r.fulfill({json:vault.v?{ok:1,at:vault.v.at,d:vault.v.d}:{ok:1,none:1}});
   if(b.act==='vput'){if(vault.v&&(b.base||0)<vault.v.at)return r.fulfill({status:409,json:{e:'conflit'}});vault.v={at:(vault.v?vault.v.at:Date.now())+1,d:b.d};return r.fulfill({json:{ok:1,at:vault.v.at}})}
   return r.fulfill({json:b.act==='list'?{items:[]}:{}})});
  const p=await c.newPage();p.setDefaultTimeout(8000);const asked=[];
  p.on('dialog',d=>{asked.push(d.message());d.dismiss()});
  await p.goto(origin);await p.waitForFunction(()=>window.ADNIDB?.ok&&window.scOpen);
  await p.evaluate(()=>location.hash='#/supervises');await p.waitForTimeout(1500);
  const pw=answers.shift();
  if(pw!==undefined){const i=await p.$('#ac-vpw');if(i){await i.fill(pw);const i2=await p.$('#ac-vpw2');if(i2)await i2.fill(answers.shift()??pw);await p.click('[data-ac=vgo]');await p.waitForTimeout(1500)}}
  return {c,p,asked};
 }
 const A=await device(['mdp-sync-test','mdp-sync-test'],{h1:'CLE-ROSE'});
 check(A.asked.length===0&&!!vault.v,'appareil A : encart sur la page (aucune fenêtre), mot de passe choisi avec confirmation');
 check(!!vault.v&&!JSON.stringify(vault.v).includes('CLE-ROSE'),'le coffre est déposé et la clé n\'y figure pas en clair');
 const bad=await device(['faux-mot-de-passe'],null);
 const kBad=await bad.p.evaluate(()=>localStorage.getItem('adnwin_supkeys'));
 check(!kBad||!kBad.includes('CLE-ROSE'),'mauvais mot de passe : aucune clé reprise');
 const B=await device(['mdp-sync-test'],null);
 const kB=await B.p.evaluate(()=>localStorage.getItem('adnwin_supkeys'));
 check(!!kB&&kB.includes('CLE-ROSE'),'appareil B : les clés sont retrouvées avec le mot de passe');
 const vp=await B.p.evaluate(()=>localStorage.getItem('adnwin_supvp'));
 check(vp==='mdp-sync-test','le mot de passe est gardé sur l\'appareil : plus de question ensuite');
 await B.p.reload();await B.p.waitForFunction(()=>window.ADNIDB?.ok);await B.p.evaluate(()=>location.hash='#/supervises');await B.p.waitForTimeout(1200);
 check(!(await B.p.$('#ac-vpw')),'appareil B : aucun nouvel encart au rechargement');
 await A.c.close();await bad.c.close();await B.c.close();await browser.close();server.close();
 console.log(count+' contrôles coffre réussis');
})().catch(e=>{console.error(e);process.exit(1)});
