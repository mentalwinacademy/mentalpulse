/* 5.12.152 : calcul des signaux du point du jour (lot 2), sur 60 jours simulés. node --test tools/pdj-signals.test.js */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx={window:{},document:{getElementById:()=>null,createElement:()=>({}),head:{appendChild(){}}},console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/coaching-tools/suivi/pointdujour.js'),'utf8'),ctx);
const P=ctx.window.PDJ,pj={q:['energie','pression','confiance','sommeil','envie','douleur'],f:'j',at:new Date('2026-10-01T09:00:00').getTime()};
const add=(s,n)=>P.add(s,n);
/* 60 jours réguliers (sommeil 7 ou 8, pression 3 ou 4...), puis le cas à tester le dernier jour */
function base(n,end){const L=[];for(let i=n-1;i>=0;i--){const d=add(end,-i),k=i%2;L.push({d,v:{energie:7+k,pression:3+k,confiance:7,sommeil:7+k,envie:8,douleur:1},m:''})}return L}
const T='2026-11-30';
test('aucun signal sur une personne régulière',()=>{assert.equal(P.signals(pj,base(60,T),{today:T}).length,0)});
test('écart fort : sommeil 3 au lieu de 7, raison en clair',()=>{const L=base(60,T);L[L.length-1].v.sommeil=3;const s=P.signals(pj,L,{today:T});assert.equal(s[0].type,2);assert.equal(s[0].item,'sommeil');assert.match(s[0].text,/Sommeil 3 \(d’habitude 7/)});
test('sens défavorable : une hausse de la pression alerte, pas une baisse',()=>{let L=base(60,T);L[L.length-1].v.pression=9;assert.equal(P.signals(pj,L,{today:T})[0].item,'pression');L=base(60,T);L[L.length-1].v.pression=0;assert.equal(P.signals(pj,L,{today:T}).length,0)});
test('tendance : 3 points défavorables de suite',()=>{const L=base(60,T);for(const k of [1,2,3])L[L.length-k].v.confiance=5;const s=P.signals(pj,L,{today:T});assert.equal(s[0].type,3);assert.equal(s[0].item,'confiance')});
test('silence : quotidien, plus de 2 jours sans point',()=>{const L=base(57,add(T,-3));const s=P.signals(pj,L,{today:T});assert.equal(s.length,1);assert.equal(s[0].type,4);assert.equal(P.signals(pj,base(58,add(T,-2)),{today:T}).filter(x=>x.type===4).length,0)});
test('silence : 3 jours par semaine, 5 jours tolérés',()=>{const p3={...pj,f:'3'},L=base(55,add(T,-5));assert.equal(P.signals(p3,L,{today:T}).filter(x=>x.type===4).length,0);assert.equal(P.signals(p3,base(54,add(T,-6)),{today:T}).filter(x=>x.type===4).length,1)});
test('avant 10 points : seuils fixes seulement, et la raison le dit',()=>{const L=base(6,T);assert.equal(P.signals(pj,L,{today:T}).length,0);L[L.length-1].v.sommeil=3;const s=P.signals(pj,L,{today:T});assert.equal(s[0].type,2);assert.match(s[0].text,/référence en construction/)});
test('mot d’alerte en tête, devant un écart fort',()=>{const L=base(60,T);L[L.length-1].v.sommeil=2;L[L.length-1].m='Je n’en peux plus du club';const s=P.signals(pj,L,{today:T});assert.equal(s[0].type,1);assert.equal(s[1].type,2)});
test('mots d’alerte : expressions, accents et négations',()=>{assert.ok(P.wordHit('Je veux tout ARRÊTER'));assert.ok(P.wordHit('Je suis blessé au genou'));assert.equal(P.wordHit('J’ai réussi à arrêter de stresser'),'');assert.equal(P.wordHit('Pas de blessure, tout va bien'),'');assert.equal(P.wordHit('Bonne séance'),'')});
test('compétition à 14 jours ou moins : signal remonté et mentionné',()=>{const L=base(60,T);for(const k of [1,2,3])L[L.length-k].v.confiance=5;L[L.length-1].v.sommeil=3;const s=P.signals(pj,L,{today:T,comp:{d:add(T,9),t:'Finale'}});assert.match(s[0].text,/Finale dans 9 jours/);assert.ok(s.every(x=>x.comp))});
test('un point ancien ne déclenche plus d’écart (seulement le silence)',()=>{const L=base(57,add(T,-3));L[L.length-1].v.sommeil=2;assert.equal(JSON.stringify(P.signals(pj,L,{today:T}).map(x=>x.type)),'[4]')});
test('charge d’entraînement : jamais de signal',()=>{const p2={...pj,q:['charge','energie']},L=base(60,T).map(e=>({...e,v:{...e.v,charge:5}}));L[L.length-1].v.charge=10;assert.equal(P.signals(p2,L,{today:T}).length,0)});
test('personne très régulière : plancher de 1 point',()=>{const L=base(60,T).map(e=>({...e,v:{...e.v,sommeil:8}}));L[L.length-1].v.sommeil=7;assert.equal(P.signals(pj,L,{today:T}).length,0);L[L.length-1].v.sommeil=5;assert.equal(P.signals(pj,L,{today:T})[0].item,'sommeil')});
test('mineur : question « humeur » retirée',()=>{assert.ok(!P.items({q:['humeur','energie']},{min:true}).includes('humeur'))});
