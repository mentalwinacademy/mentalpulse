/* Split server-delivered groups by registration, keeping each registration's lexical
   helpers. This runs at build time; browsers never receive excluded registrations. */
const acorn=require('acorn');
function walk(node,visit,parent,key){if(!node||typeof node!=='object')return;if(node.type)visit(node,parent,key);for(const [k,v] of Object.entries(node)){if(Array.isArray(v))v.forEach(x=>walk(x,visit,node,k));else if(v&&typeof v==='object')walk(v,visit,node,k)}}
function split(code,run){
 const ast=acorn.parse(code,{ecmaVersion:'latest'});
 const wrapper=ast.body.find(s=>s.type==='ExpressionStatement'&&s.expression.type==='CallExpression'&&s.expression.callee.type==='FunctionExpression');
 if(!wrapper)throw new Error('Questionnaire group needs an explicit function scope');
 const statements=wrapper.expression.callee.body.body;
 const pieces=[];
 for(const statement of statements){
  if(statement.type==='VariableDeclaration')for(const decl of statement.declarations){if(decl.id.type!=='Identifier')throw new Error('Unsupported binding');pieces.push({code:`${statement.kind} ${code.slice(decl.start,decl.end)};`,node:decl,binding:decl.id.name})}
  else pieces.push({code:code.slice(statement.start,statement.end),node:statement,binding:statement.type==='FunctionDeclaration'?statement.id.name:null});
 }
 const registrations=run('(function(){'+pieces.map((p,i)=>`__chunkIndex=${i};\n${p.code}`).join('\n')+'\n})();');
 const bindings=new Map(pieces.map((p,i)=>[p.binding,i]).filter(([key])=>key));
 const deps=p=>{const found=new Set();walk(p.node,(n,parent,key)=>{if(n.type!=='Identifier')return;if(parent?.type==='MemberExpression'&&key==='property'&&!parent.computed)return;if(parent?.type==='Property'&&key==='key'&&!parent.computed&&!parent.shorthand)return;if(bindings.has(n.name))found.add(bindings.get(n.name))});return found};
 return registrations.map(({id,index})=>{
  const included=new Set([index]);const visit=i=>{for(const dep of deps(pieces[i]))if(!included.has(dep)){included.add(dep);visit(dep)}};visit(index);
  const selected=[...included].sort((a,b)=>a-b).map(i=>pieces[i].code).join('\n');
  return {id,code:'(function(){\n'+selected+'\n})();\n'};
 });
}
module.exports={split};
