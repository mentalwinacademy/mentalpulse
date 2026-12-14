/* Charge le moteur des tests et les tests de l'appli dans un contexte factice (même principe que tools/supmap.js). Dossier de travail : variable CATALOGUE_CHUNKS. */
const vm=require('vm'),fs=require('fs'),path=require('path');
const CH=process.env.CATALOGUE_CHUNKS||path.join(__dirname,'chunks');
function deep(){const f=function(){return p};const p=new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=> '';if(k==='then')return undefined;if(k==='length')return 0;return deep()},set(){return true},apply(){return deep()},construct(){return deep()}});return p}
const store={};
const sb={console,JSON,Math,Date,Object,Array,String,Number,Boolean,RegExp,Promise,Error,Map,Set,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent,setTimeout:()=>0,clearTimeout:()=>{},setInterval:()=>0,clearInterval:()=>{},
  document:deep(),navigator:{userAgent:'',clipboard:null},location:{hash:'',origin:'http://x',pathname:'/',href:'http://x/'},
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),Blob:function(){},URL:{createObjectURL(){return ''},revokeObjectURL(){}},Uint8Array,crypto:{subtle:{},getRandomValues:a=>a},
  TextEncoder,TextDecoder,fetch:()=>Promise.reject(new Error('x')),alert(){},confirm(){return false},prompt(){return null}};
sb.window=sb;sb.self=sb;sb.globalThis=sb;
const ctx=vm.createContext(sb);
const run=(code,name)=>vm.runInContext(code,ctx,{filename:name});
run(fs.readFileSync(path.join(CH,'head.js'),'utf8'),'head.js');
const fileOf={};let seen=new Set(Object.keys(run('TM.tests')));
for(const [f,code] of JSON.parse(fs.readFileSync(path.join(CH,'files.json'),'utf8'))){try{run(code,f)}catch(e){console.error('ERR '+f+': '+e.message)}const now=Object.keys(run('TM.tests'));now.filter(x=>!seen.has(x)).forEach(x=>{fileOf[x]=f;seen.add(x)})}
run(fs.readFileSync(path.join(CH,'guides.js'),'utf8'),'guides.js');run(fs.readFileSync(path.join(CH,'exo.js'),'utf8'),'exo.js');
const extra=JSON.parse(fs.readFileSync(path.join(CH,'extra.json'),'utf8'));
store['adnwin_lic']=JSON.stringify({v:'bdi2',bdi:Array.from({length:21},(_,i)=>['g'+(i+1)+'-0','g'+(i+1)+'-1','g'+(i+1)+'-2','g'+(i+1)+'-3']),bai:Array.from({length:21},(_,i)=>'s'+(i+1)),asrs:Array.from({length:18},(_,i)=>'q'+(i+1))});
for(const f of ['test-licences.js']){try{run(extra[f],f)}catch(e){console.error('ERR '+f+': '+e.message)}const now=Object.keys(run('TM.tests'));now.filter(x=>!seen.has(x)).forEach(x=>{fileOf[x]=f;seen.add(x)})}
module.exports={run,sb,fileOf,extra};
