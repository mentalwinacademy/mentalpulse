/* Appelé par src/build.py : exécute le moteur et les tests dans un contexte factice pour établir, par fichier de test, la liste des tests qu'il enregistre,
   et extraire les guides et bibliothèques d'exercices par test (le serveur n'envoie à un coach accompagné que les tests qui lui sont ouverts).
   Entrée : dossier de chunks (head.js, files.json = [[nom, code], ...], guides.js, exo.js). Sortie : JSON sur stdout. */
const vm=require('vm'),fs=require('fs'),path=require('path');
const dir=process.argv[2];
function deep(){const f=function(){return p};const p=new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=> '';if(k==='then')return undefined;if(k==='length')return 0;if(k==='style'||k==='dataset'||k==='classList'||k==='children')return deep();return deep()},set(){return true},apply(){return deep()},construct(){return deep()}});return p}
const store={};
const sb={console,JSON,Math,Date,Object,Array,String,Number,Boolean,RegExp,Promise,Error,Map,Set,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent,setTimeout:()=>0,clearTimeout:()=>{},
  document:deep(),navigator:{userAgent:'',clipboard:null},location:{hash:'',origin:'http://x',pathname:'/',href:'http://x/'},
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),Blob:function(){},URL:{createObjectURL(){return ''},revokeObjectURL(){}},Uint8Array,crypto:{subtle:{},getRandomValues:a=>a},
  TextEncoder,TextDecoder,fetch:()=>Promise.reject(new Error('x')),alert(){},confirm(){return false},prompt(){return null}};
sb.window=sb;sb.self=sb;sb.globalThis=sb;
const ctx=vm.createContext(sb);
const run=(code,name)=>vm.runInContext(code,ctx,{filename:name});
run(fs.readFileSync(path.join(dir,'head.js'),'utf8'),'head.js');
const out={files:{},guides:{},exo:{},chunks:{}};
const {split}=require('./questionnaire-chunks.cjs');
let seen=new Set(Object.keys(run('TM.tests')));
for(const [f,code] of JSON.parse(fs.readFileSync(path.join(dir,'files.json'),'utf8'))){
  try{run(code,f)}catch(e){console.error('ERREUR dans '+f+' : '+e.message);process.exit(2)}
  const now=Object.keys(run('TM.tests'));out.files[f]=now.filter(x=>!seen.has(x));now.forEach(x=>seen.add(x));
  if(out.files[f].length>1){
    const chunks=split(code,instrumented=>{
      sb.__chunkIndex=-1;sb.__chunkRegistrations=[];
      run('var __originalRegister=TM.register;TM.register=function(t){__chunkRegistrations.push({id:t.id,index:__chunkIndex});return __originalRegister.apply(TM,arguments)}');
      try{run(instrumented,f+'-registrations')}finally{run('TM.register=__originalRegister')}
      return sb.__chunkRegistrations;
    });
    if(chunks.length!==out.files[f].length)throw new Error('Missing registrations: '+f);
    out.chunks[f]=chunks;
  }

}
try{
  run(fs.readFileSync(path.join(dir,'guides.js'),'utf8'),'guides.js');
  const g=JSON.parse(run('JSON.stringify(TM_GUIDES)'));Object.keys(g).forEach(k=>{out.guides[k]=g[k]});
  run(fs.readFileSync(path.join(dir,'exo.js'),'utf8'),'exo.js');
  const e=JSON.parse(run('JSON.stringify(TM_EXO_DEF)'));Object.keys(e).forEach(k=>{out.exo[k]=e[k]});
}catch(e){console.error('ERREUR guides/exercices : '+e.message);process.exit(3)}
out.order=run('TM.order');
out.props=JSON.parse(run("JSON.stringify(TM.order.map(function(id){var t=TM.tests[id],its=[];try{its=(t.items||[]).concat((t.sections||[]).reduce(function(a,s){return a.concat(s.items||[])},[]))}catch(e){}return {id:id,alerts:!!t.alerts,noAI:its.some(function(i){return i&&i.noAI}),adult:its.some(function(i){return i&&i.adultOnly}),parent:t.respondent==='parent',noSend:!!t.noSend,textOnly:!!t.textOnly,only:t.only||null,not:t.not||null}}))"));
out.catalogue=JSON.parse(run("JSON.stringify(TM.order.map(function(id){var t=TM.tests[id],title=t.title;return {id:id,title:typeof title==='string'?title:(title.base||Object.values(title)[0]||id)}}))"));
out.catalogue=out.catalogue.concat(JSON.parse(run("JSON.stringify((typeof TM_CSOUTILS==='undefined'?[]:TM_CSOUTILS).map(function(tool){return {id:'outil'+tool.id,title:tool.titre,cs:tool.cs?1:0}}))")));
process.stdout.write(JSON.stringify(out));
