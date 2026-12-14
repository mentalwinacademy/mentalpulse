const L=require('./load.cjs');const {run,extra}=L;
function patchRun(code,name,expose){const i=code.lastIndexOf('})();');if(i<0)throw new Error('no iife '+name);const c=code.slice(0,i)+';try{window.'+expose+'}catch(__e){window.__ERR_'+name.replace(/\W/g,'_')+'=String(__e)}\n'+code.slice(i);try{run(c,name)}catch(e){console.error('ERR '+name+': '+e.message)}}
run(extra['protocoles-defs.js'],'defs');run(extra['protocoles-tcc.js'],'tcc');
patchRun(extra['protocoles.js'],'protocoles.js',"__P={PROTOS:PROTOS,TOOLS:TOOLS,ADD:ADD,CARN_BY:CARN_BY,ECART_HORS:ECART_HORS,NOGLOBAL:NOGLOBAL}");
patchRun(extra['carnets.js'],'carnets.js',"__C={CARN:CARN,ORD:typeof ORD!=='undefined'?ORD:null}");
patchRun(extra['respiration.js'],'respiration.js',"__R={RH:RH,EXR:EXR,THEMES:THEMES}");
patchRun(extra['emdr.js'],'emdr.js',"__E={EX:EX,CAT:CAT,PATS:PATS,MS:MS}");
patchRun(extra['imagerie.js'],'imagerie.js',"__I={KINDS:KINDS,THEMES:THEMES,SC:SC,MS:MS,LEAD:LEAD,PERSP:PERSP}");
try{run(extra['parcours.js'],'parcours.js')}catch(e){console.error('ERR parcours '+e.message)}
module.exports=L;
