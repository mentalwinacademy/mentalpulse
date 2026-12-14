/* Générateur du catalogue des outils ADN Win (dossier Drive « L pour Skills / skills »).
   Lit le code de l'appli (moteur des tests, tests, guides, exercices, fiches, protocoles, carnets, parcours, outils de séance)
   dans un contexte factice et écrit un fichier Markdown par outil + 00-index.md.
   Usage : sh tools/catalogue/run.sh <dossier de sortie> [dossier du catalogue précédent]
   Le catalogue précédent sert à reprendre les « Repères » et les sections « À compléter par Darius » déjà remplies. */
const fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'out',VER=process.argv[3]||'?',OLD=process.argv[4]||'';
const L=require('./load2.cjs');const {run}=L;
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const T=run('TM.tests'),ORDER=run('TM.order'),THEMES=run('TM_THEMES'),COACH_OK=run('TM_COACH_OK'),SPORTS=run('SPORTS');
const GUIDES=run('TM_GUIDES'),EXO=run('TM_EXO_DEF'),OUTILS=run('TM_CSOUTILS'),PARC=run('TM_PARCOURS');
const P=run('window.__P'),C=run('window.__C'),R=run('window.__R'),E=run('window.__E'),I=run('window.__I');
const TODAY=new Date().toISOString().slice(0,10);
const ROOT=path.join(__dirname,'..','..');
const OPSRC=fs.readFileSync(path.join(ROOT,'functions','api','sup','[op].js'),'utf8');
const ATH_IDS=(OPSRC.match(/const ATH_IDS = \[([^\]]*)\]/)||['',''])[1].split(',').map(x=>x.trim().replace(/'/g,'')).filter(Boolean);
const ENGSRC=fs.readFileSync(path.join(ROOT,'src','core','questionnaires','legacy','engine.js'),'utf8');
const WATCH=((ENGSRC.match(/var TM_WATCH=\/(.*)\/i;/)||['',''])[1]);
function offresOf(id){const f=L.fileOf[id]||'';if(f.startsWith('test-coachsport-'))return ['coach sportif (offre coachsport)'];const o=['coach mental accompagné (offre super)'];if(ATH_IDS.includes(id))o.push('athlète suivi (offre athlete)');return o}
const files={};
const VOC=run('TM_VOC');
function detok(txt){return txt.split(/(```[\s\S]*?```)/).map((part,k)=>k%2?part:part.replace(/\{\{(\w+)\}\}/g,(m0,k0)=>{for(const v of ['base','coach','cabinet']){if(VOC[v]&&typeof VOC[v][k0]==='string'&&VOC[v][k0])return VOC[v][k0]}return '['+k0+']'})).join('')}
const put=(name,txt)=>{const keep=oldFilled(name.replace(/\.md$/,''));if(keep)txt=txt.replace(/## À compléter par Darius\n[\s\S]*$/,'## À compléter par Darius\n'+keep);files[name]=detok(txt.replace(/\{\{\.\.\.\}\}/g,'[jetons]')).replace(/\n{3,}/g,'\n\n').trimEnd()+'\n'};
const cell=s=>String(s==null?'':s).replace(/\r?\n+/g,' ').replace(/\|/g,'/').trim();
const one=s=>String(s==null?'':s).replace(/\s*\r?\n\s*/g,' ').trim();
const lst=a=>(a||[]).filter(x=>x!=null&&x!=='').map(x=>'- '+one(Array.isArray(x)?x.join(' : '):x)).join('\n');
const bv=v=>v&&typeof v==='object'&&!Array.isArray(v)?(v.base!=null?v.base:Object.values(v)[0]):v;
const fnSrc=f=>{let s=String(f);const lines=s.split('\n');const ind=Math.min(...lines.slice(1).filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length));return lines.map((l,i)=>i?l.slice(Math.min(ind,l.match(/^ */)[0].length)):l).join('\n')};
const ATH=Object.keys(SPORTS).filter(s=>s!=='cabinet'&&s!=='coach');
const label=s=>SPORTS[s]?(SPORTS[s].label||s):s;
const themeOf={};THEMES.forEach(th=>th.tests.forEach(t=>{if(!themeOf[t])themeOf[t]=th.label}));
/* ---------- disponibilité (même règle que la liste des tests, moteur ligne « tests=TM.order.filter ») */
function visible(t,s,coach){const o=t.only,n=t.not;return (!o||o.indexOf(s)>-1)&&!(n&&n.indexOf(s)>-1)&&(!coach||(o&&o.indexOf('coach')>-1)||COACH_OK.indexOf(t.id)>-1)}
function spaces(t){
  const ath=ATH.filter(s=>visible(t,s,false)),cab=visible(t,'cabinet',false),co=visible(t,'coach',true);
  const out=[];
  if(t.respondent==='parent')out.push('Parents (section Parents de l\'espace athlètes ; rempli par le parent)');
  else if(ath.length===ATH.length)out.push('athlètes (tous les sports)');
  else if(ath.length)out.push('athlètes : '+ath.map(label).join(', '));
  if(cab)out.push('cabinet');if(co)out.push('coach (mentorat de coachs)');
  return {txt:out.length?out.join(' ; '):'aucun espace (outil interne)',ath,cab,co};
}
function refSport(t){if(t.only&&t.only.length)return t.only[0];return 'autre'}
/* ---------- résolution des textes : sport de référence, puis tous les sports pour les items filtrés */
function resolved(t,s){const mode=t.modes?(t.modes.find(m=>/compl/.test(m.id))||t.modes[t.modes.length-1]).id:undefined;try{return run('TM').resolve(t,{majeur:true,mode:mode},s)}catch(e){return null}}
function itemMap(r){const m={};if(!r)return m;r.sections.forEach(sec=>sec.items.forEach(i=>{m[i.id]={prompt:i.prompt,label:i.label,hint:i.hint,low:i.low,high:i.high,sec:sec.title}}));return m}
/* ---------- utilisations dans les parcours et protocoles */
const usedIn={};
const use=(id,txt)=>{(usedIn[id]=usedIn[id]||[]).push(txt)};
PARC.forEach(p=>p.etapes.forEach((e,k)=>(e.tests||[]).forEach(tid=>use(tid,'Parcours « '+p.titre+' » ('+p.id+'), étape '+(k+1)+' « '+e.titre+' »'+(e.only?' ['+e.only.join(', ')+']':'')))));
P.PROTOS.filter(p=>!p.hidden).forEach(p=>p.phases.forEach((f,k)=>(f.tests||[]).forEach(tid=>use(tid,'Protocole « '+p.titre+' » (proto-'+p.id+'), séance '+(k+1)+' « '+f.titre+' »'))));
/* ---------- repères v4.23 de l'ancien catalogue */
function oldFilled(name){if(!OLD)return '';const f=path.join(OLD,name+'.md');if(!fs.existsSync(f))return '';const s=fs.readFileSync(f,'utf8').replace(/\\([_*#<>\-])/g,'$1');const m=s.match(/## À compléter par Darius\n([\s\S]*?)(?=\n## |$)/);if(!m)return '';return m[1].split('\n').some(l=>/:\s*\S/.test(l))?m[1].trim():''}
function oldReperes(id){if(!OLD)return '';const f=path.join(OLD,id+'.md');if(!fs.existsSync(f))return '';const s=fs.readFileSync(f,'utf8').replace(/\\([_*#<>\-])/g,'$1');const m=s.match(/## Repères du skill d'analyse[^\n]*\n([\s\S]*?)(?=\n## |$)/);return m?m[1].trim():''}
/* ---------- source d'une propriété d'un test dans son fichier (quand le moteur enveloppe la règle) */
const FILEPAIRS=JSON.parse(fs.readFileSync(path.join(process.env.CATALOGUE_CHUNKS||path.join(__dirname,'chunks'),'files.json'),'utf8'));
const SRCS=FILEPAIRS.map(x=>x[1]).concat([require('./load2.cjs').extra['test-licences.js']]);
function srcOf(id){const f=L.fileOf[id];const p=f&&FILEPAIRS.find(x=>x[0]===f);if(p)return p[1];if(f==='test-licences.js')return require('./load2.cjs').extra['test-licences.js'];return SRCS.find(c=>new RegExp("id\\s*:\\s*['\"]"+id+"['\"]").test(c))||''}
function scanEnd(code,i,open,close){let d=0,q=null;for(let k=i;k<code.length;k++){const c=code[k];if(q){if(c==='\\'){k++;continue}if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if(c===open)d++;else if(c===close){d--;if(!d)return k}}return -1}
function propSrc(id,prop){for(const code of [srcOf(id)].concat(SRCS)){const re=new RegExp("id\\s*:\\s*['\"]"+id+"['\"]");const m=re.exec(code);if(!m)continue;let st=code.lastIndexOf('{',m.index);const en=scanEnd(code,st,'{','}');if(en<0)continue;const obj=code.slice(st,en+1);const p=obj.search(new RegExp('[,{\\s]'+prop+'\\s*:'));if(p<0)return null;let v=obj.indexOf(':',p)+1;while(/\s/.test(obj[v]))v++;
  let d=0,q=null,k=v;for(;k<obj.length;k++){const c=obj[k];if(q){if(c==='\\'){k++;continue}if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(!d)break;d--}else if(c===','&&!d)break}
  return obj.slice(v,k).trim()}return null}
const levelTxt=th=>'point fort à partir de '+th.strong+'/10 ; axe de progression sous '+(th.weak+1)+'/10 ; à consolider entre les deux (règle du code : note >= '+th.strong+' = point fort, note < '+th.weak+' + 1 = axe de progression)';
/* =====================================================================  TESTS */
const LIC={bdi:1,bai:1,asrs:1};
const index={tests:[],fiches:[],protos:[],carnets:[],seance:[]};
ORDER.forEach(id=>{
  const t=T[id];if(!t)return;
  const sp=spaces(t),rs=refSport(t),r=resolved(t,rs);
  const map=itemMap(r);
  [...ATH,'cabinet','coach'].forEach(s=>{const m=itemMap(resolved(t,s));Object.keys(m).forEach(k=>{if(!map[k])map[k]=m[k]})});
  const th=Object.assign({strong:7,weak:4},t.thresholds||{});
  const sc=Object.assign({min:0,max:10},t.scale||{});
  const title=r?r.title:bv(t.title);
  const items=[];t.sections.forEach(sec=>sec.items.forEach(i=>items.push(Object.assign({__sec:sec},i))));
  const scored=items.filter(i=>!i.unscored&&!i.noScale);
  const L=[];
  L.push('# '+title+' (`'+id+'`)','');
  L.push('## Fiche');
  L.push('- Identifiant : `'+id+'` | Thème de l\'appli : '+(themeOf[id]||'Autres tests'));
  L.push('- Espaces : '+sp.txt);
  const alt=[];['cabinet','coach'].forEach(s=>{if((s==='cabinet'?sp.cab:sp.co)){const rr=resolved(t,s);if(rr&&rr.title!==title)alt.push(s+' : « '+rr.title+' »')}});
  if(alt.length)L.push('- Titres selon l\'espace : '+alt.join(' ; '));
  L.push('- Durée : '+one(bv(t.duration)||'non indiquée'));
  if(t.subtitle)L.push('- Sous-titre : '+one(r?r.subtitle:bv(t.subtitle)));
  if(t.modes)L.push('- Versions : '+t.modes.map(m=>m.label+' : '+(m.desc?one(m.desc):(m.items||[]).length+' items')).join(' ; ')+' (par défaut : '+(t.defaultMode||'standard')+'). Le catalogue décrit la version la plus complète.');
  if(t.modes)t.modes.forEach(m=>{if(m.items&&m.items.length){const codes=m.items.map(x=>{const it=t.sections.flatMap(s=>s.items).find(i=>i.id===x);return it?it.code:x});L.push('  - Items de la version '+m.label+' : '+codes.join(', '))}});
  L.push('- Envoi par lien : '+(t.noSend?'non (noSend)':'oui'));
  L.push('- Portail des accès (si Darius l\'ouvre dans « Choisir les tests ») : '+offresOf(id).join(' ; ')+'. Règle de Darius : jamais un outil clinique ni un outil réservé au cabinet à un coach accompagné.');
  if(LIC[id])L.push('- Test sous licence : les énoncés ne sont pas dans le code ; Darius les saisit sur son appareil (écran « Tests sous licence »). Le catalogue donne la structure, la cotation et les alertes, jamais les énoncés.');
  L.push('');
  L.push('## Fonction');
  if(t.description)L.push(one(r?r.description:bv(t.description)),'');
  if(t.instructions)L.push('Consigne donnée à la personne : '+one(r?r.instructions:bv(t.instructions)),'');
  if(t.aiContext)L.push('Contexte transmis à l\'analyse IA : '+one(bv(t.aiContext)),'');
  L.push('## Cotation');
  if(t.textOnly)L.push('- Fiche à réponses écrites, sans note : complétion = questions répondues, pas de radar, pas de score, pas de niveau. Ne jamais fabriquer de chiffre.');
  else{
    L.push('- Échelle : '+sc.min+' à '+sc.max+(sc.raw?' (déjà sur 10, sans recalage)':' ; chaque réponse est ramenée sur 10 : (réponse - '+sc.min+') / ('+sc.max+' - '+sc.min+') x 10'));
    const other=[...new Set(items.filter(i=>i.scale).map(i=>JSON.stringify(Object.assign({},sc,i.scale))))];
    if(other.length)L.push('- Échelles propres à certains items : '+items.filter(i=>i.scale).map(i=>i.code+' = '+i.scale.min+' à '+i.scale.max).join(', '));
    L.push('- Seuils de l\'appli : '+levelTxt(th));
    L.push('- Score global : '+(t.noGlobal?'non (lecture par dimension ou par bloc)':'oui ('+(t.dimensions?'moyenne des dimensions notées':'moyenne des items notés')+')'));
    L.push('- Dimension ou bloc de 3 items ou plus : noté seulement si au moins 60 % de ses items sont répondus (2 au minimum), sinon « Non renseigné » ; moins de 3 items : une réponse suffit.');
    const inv=items.filter(i=>i.inverted).length;
    L.push('- Items inversés : '+(inv?inv+' (note retenue = '+sc.min+' + '+sc.max+' - réponse ; la note brute de l\'export est avant inversion)':'aucun'));
    if(items.some(i=>i.split))L.push('- Réponse en trois pourcentages (pas assez / confiant / trop confiant, total 100) : la note est la part « confiant », comptée seulement si le total fait 100.');
    if(items.some(i=>i.mult))L.push('- Items comptés plusieurs fois dans le total : '+items.filter(i=>i.mult).map(i=>i.code+' x'+i.mult).join(', '));
    if(t.thermometer)L.push('- Thermomètre global : « '+one(bv(t.thermometer.label))+' » ('+t.thermometer.min+' à '+t.thermometer.max+') ; à comparer à la moyenne des blocs.');
    if(t.choice)L.push('- Choix avant les questions : '+one(t.choice.label)+' ('+t.choice.options.map(o=>o[1]).join(' / ')+'), lu par les lectures automatiques.');
  }
  if(t.scoreNote)L.push('- Sens de lecture : '+one(bv(t.scoreNote)));
  L.push('');
  if(t.dimensions){
    L.push('## Dimensions notées');
    t.dimensions.forEach(d=>{const its=items.filter(i=>i.dim===d.id);L.push('- '+one(bv(d.title))+' (`'+d.id+'`) : items '+its.map(i=>i.code).join(', ')+(its.some(i=>i.inverted)?' (dont inversés : '+its.filter(i=>i.inverted).map(i=>i.code).join(', ')+')':''))});
    L.push('');
  }
  L.push('## Blocs d\'affichage');
  const allR=[...ATH,'cabinet','coach'].map(s=>resolved(t,s)).filter(Boolean);
  t.sections.forEach(sec=>{const rt=r&&r.sections.find(x=>x.id===sec.id);const main=one(rt?rt.title:bv(sec.title));const alts=[...new Set(allR.map(x=>{const z=x.sections.find(y=>y.id===sec.id);return z?one(z.title):''}).filter(x=>x&&x!==main))];L.push('- '+main+(alts.length?' (selon le sport ou l\'espace : '+alts.map(a=>'« '+a+' »').join(', ')+')':'')+' : items '+sec.items.map(i=>i.code).join(', ')+(sec.only?' [seulement : '+sec.only.join(', ')+']':'')+(sec.noCR?' [hors compte rendu de la personne]':''))});
  L.push('');
  L.push('## Items');
  L.push('Légende : INV = formulé à l\'envers (note recodée pour que 10 = bien) ; non noté = réponse écrite ou contexte ; texte = réponse écrite demandée ; noAI = jamais envoyé à l\'IA ; majeurs = réservé aux adultes. Énoncé donné dans la formulation de référence ('+(rs==='autre'?'générique, tous sports':label(rs))+') ; les codes sont stables d\'une formulation à l\'autre.','');
  const hasDim=!!t.dimensions;
  const QF={};{const src0=srcOf(id);const mq=src0.match(/var Q=(\[[^\n]*\]);/);if(mq&&/"(crit|sui)"\s*:/.test(mq[1])){try{JSON.parse(mq[1]).forEach(q=>{QF[q.id]=q})}catch(e){}}}
  L.push(hasDim?'| Code | Id | Dimension | Énoncé | Ancres | Marques |':'| Code | Id | Énoncé | Ancres | Marques |',hasDim?'|---|---|---|---|---|---|':'|---|---|---|---|---|');
  items.forEach(i=>{const m=map[i.id]||{};const mk=[];
    if(i.inverted)mk.push('INV');if(i.unscored||i.noScale)mk.push('non noté');if(i.hasText||i.textOptional)mk.push(i.textOptional?'texte facultatif':'texte');if(i.noAI)mk.push('noAI');if(i.adultOnly)mk.push('majeurs');if(i.split)mk.push('3 pourcentages');if(i.mult)mk.push('x'+i.mult);if(i.optional)mk.push('facultatif');if(i.onlyFor)mk.push('seulement : '+i.onlyFor.join(', '));if(QF[i.id]&&QF[i.id].crit)mk.push('ALERTE si coté 2 ou plus');if(QF[i.id]&&QF[i.id].sui)mk.push('ALERTE dès 1 (idées suicidaires)');if(i.notFor)mk.push('pas pour : '+i.notFor.join(', '));
    const txt=LIC[id]?'(énoncé sous licence, saisi sur l\'appareil)':(m.prompt||bv(i.prompt)||m.label||bv(i.label));
    const anc=(m.low||m.high)?cell(m.low)+' → '+cell(m.high):'';
    L.push('| '+[i.code,i.id].concat(hasDim?[i.dim||'']:[]).concat([cell(txt)+(m.hint?' — aide : '+cell(m.hint):''),anc,mk.join(', ')]).join(' | ')+' |')});
  L.push('');
  /* variantes cabinet / coach */
  if(!LIC[id]){const vs=[],blk={};['cabinet','coach'].forEach(s=>{if(s===rs||!(s==='cabinet'?sp.cab:sp.co))return;const m=itemMap(resolved(t,s));const d=items.filter(i=>m[i.id]&&map[i.id]&&m[i.id].prompt!==map[i.id].prompt);if(d.length)blk[s]=d.map(i=>'- '+i.code+' : '+one(m[i.id].prompt)).join('\n')});
    if(blk.cabinet&&blk.coach&&blk.cabinet===blk.coach)vs.push('### Formulation cabinet et coach (identiques)\n'+blk.cabinet);else Object.keys(blk).forEach(k=>vs.push('### Formulation '+k+'\n'+blk[k]));
    if(vs.length)L.push('## Variantes de formulation','',vs.join('\n\n'),'');}
  const wrap=(f,prop)=>{const s0=fnSrc(f);if(/\bd\.(readings|alerts)\(/.test(s0)){const p=propSrc(id,prop);if(p)return fnSrc(p)}return s0};
  if(t.alerts){L.push('## Alertes réservées au praticien (règle exacte du code)','Jamais dans le compte rendu de la personne ni dans l\'envoi à l\'IA.','```js',wrap(t.alerts,'alerts'),'```','')}
  if(t.readings){L.push('## Lectures croisées automatiques (règle exacte du code)','```js',wrap(t.readings,'readings'),'```','')}
  {const src=(t.alerts?wrap(t.alerts,'alerts'):'')+(t.readings?wrap(t.readings,'readings'):'');const names=[...new Set((src.match(/\b[A-Z][A-Z0-9_]+\b/g)||[]).filter(n=>!['TM','JSON','NaN'].includes(n)))];
    const file=srcOf(id);
    const ls=[];names.forEach(n=>{const m=file.match(new RegExp('(?:var|const|let)\\s+'+n+'\\s*=[^\\n]*'));if(m&&m[0].length<6000)ls.push(m[0].trim())});
    const dp=[...new Set((src.match(/\bd\.([a-zA-Z_]+)/g)||[]).map(x=>x.slice(2)).filter(x=>!['length','id','readings','alerts'].includes(x)))];
    dp.forEach(p=>{const v=propSrc(id,p);if(v)ls.push('d.'+p+' = '+v.replace(/\s*\n\s*/g,' '))});
    if(ls.length)L.push('## Constantes utilisées par les règles ci-dessus (extraites du code)',LIC[id]?'Chaque palier : [total maximal du palier, ton, libellé, commentaire]. BD2 = BDI-II, BD1 = BDI d\'origine (version choisie à la saisie des énoncés).':'Telles qu\'écrites dans le fichier du test.','```js',ls.join('\n'),'```','')}
  if(t.insights){L.push('## Lectures croisées automatiques (règles du code)');if(Array.isArray(t.insights))t.insights.forEach(x=>{const c=(x.all||x.any||[]).map(k=>k.item+' '+k.op+' '+k.v).join(x.all?' et ':' ou ');L.push('- Si '+c+' ['+(x.tone||'')+'] : '+one(bv(x.text)))});else L.push('```js',fnSrc(t.insights),'```');L.push('')}
  if(t.aiSystem){L.push('## Consigne IA propre au test (utilisée à la place de la consigne générale)',one(t.aiSystem),'')}
  const g=GUIDES[id];
  if(g){L.push('## Lecture et orientation (guide de l\'appli)');
    if(g.mesure)L.push('- Ce que mesure le test : '+one(g.mesure));if(g.lire)L.push('- Comment lire : '+one(g.lire));
    if(g.dims){L.push('- Par dimension, quand le score est bas :');Object.keys(g.dims).forEach(k=>{const d=g.dims[k];L.push('  - '+k+' : '+one(d.bas||'')+(d.question?' Question à poser : « '+one(d.question)+' »':'')+(d.piste?' Piste : '+one(d.piste):''))})}
    if(g.qs){L.push('- Questions repères :');g.qs.forEach(q=>L.push('  - '+q.map(one).join(' — ')))}
    if(g.croise)L.push('- Croisements : '+g.croise.map(one).join(' ; '));if(g.signaux)L.push('- Signaux d\'orientation : '+one(g.signaux));if(g.suivi)L.push('- Suivi : '+one(g.suivi));
    Object.keys(g).filter(k=>!['mesure','lire','dims','qs','croise','signaux','suivi'].includes(k)).forEach(k=>L.push('- '+k+' : '+one(typeof g[k]==='string'?g[k]:JSON.stringify(g[k]))));
    L.push('')}
  const ex=EXO[id];
  if(ex){L.push('## Exercices de la bibliothèque associés (compte rendu de la personne)');Object.keys(ex).forEach(k=>(ex[k]||[]).forEach(e=>L.push('- ['+k+'] '+one(e.titre)+' ('+one(e.duree)+', niveau '+e.niveau+(e.only?', seulement : '+e.only.join(', '):'')+') : '+one(e.objectif)+' Consigne : '+one(e.consigne))));L.push('')}
  if(usedIn[id]){L.push('## Où l\'outil est proposé dans l\'appli',lst(usedIn[id]),'')}
  const old=oldReperes(id);if(old)L.push('## Repères du skill d\'analyse (repris du catalogue v4.23) — à relire par Darius',old,'');
  L.push('## À compléter par Darius','- Cas d\'usage préférés, quand proposer ce test, quand ne pas le proposer :','- Corrections de la grille de lecture :');
  put(id+'.md',L.join('\n'));
  index.tests.push([id,title,themeOf[id]||'Autres tests',sp.txt,one(bv(t.duration)||''),t.textOnly?'sans note':(t.noGlobal?'sans global':'global')]);
});
/* =====================================================================  FICHES DE MÉTHODE */
OUTILS.forEach(o=>{const L=['# '+o.titre+' (`outil'+o.id+'`)','','## Fiche','- Fiche de méthode de la boîte à outils, sans questions ni notes','- Durée : '+one(o.duree)+' | Niveau de preuve : '+o.niveau,'- Offre : '+(o.cs?'coach sportif (entraîneurs)':'coachs mentaux accompagnés'),'','## But',one(o.but),''];
  [['eq','Version équipe'],['ind','Version individuelle']].forEach(([k,t])=>{const v=o[k];if(!v)return;L.push('## '+t);if(v.quand)L.push('- Quand : '+one(v.quand));['etapes','phrases','eviter'].forEach((f,j)=>{if(v[f])L.push('- '+['Étapes','Phrases utiles','À éviter'][j]+' :\n'+v[f].map(x=>'  - '+one(x)).join('\n'))});Object.keys(v).filter(f=>!['quand','etapes','phrases','eviter'].includes(f)).forEach(f=>L.push('- '+f+' : '+one(JSON.stringify(v[f]))));L.push('')});
  L.push('## À compléter par Darius','- Quand proposer, quand ne pas proposer :');
  put('outil'+o.id+'.md',L.join('\n'));index.fiches.push(['outil'+o.id,o.titre,o.cs?'coach sportif':'coachs mentaux',one(o.duree)]);
});
/* =====================================================================  CARNETS */
const carnUse={};P.PROTOS.filter(p=>!p.hidden).forEach(p=>{(P.CARN_BY[p.id]||[]).forEach(c=>(carnUse[c]=carnUse[c]||[]).push('proto-'+p.id+' (« '+p.titre+' »)'))});
const FT={d:'date',x:'texte',r:'note',n:'nombre',s:'choix',c:'case à cocher',t:'heure',m:'choix multiple'};
(C.ORD||Object.keys(C.CARN)).forEach(k=>{const c=C.CARN[k];if(!c)return;const L=['# Carnet « '+c.t+' » (`carnet-'+k+'`)','','## Fiche','- Identifiant interne : `'+k+'` | Outil « Carnets de suivi » (tous espaces)','- Envoi par lien : '+(k==='tcci'?'non (jamais envoyé)':'oui (le client remplit sur son appareil, les entrées reviennent chiffrées dans la boîte de réception)'),''];
  if(c.intro)L.push('## But et consigne',one(c.intro),'');
  L.push('## Champs','| Id | Libellé | Type | Détail |','|---|---|---|---|');
  (c.f||[]).forEach(f=>L.push('| '+[f[0],cell(f[1]),FT[f[2]]||f[2],cell(f[2]==='r'?'0 à '+f[3]+(f[4]?' ; '+f[4]:''):f.slice(3).map(x=>Array.isArray(x)?x.join(' / '):x).join(' ; '))].join(' | ')+' |'));L.push('');
  if(c.line)L.push('## Résumé d\'une entrée (règle du code)','```js',fnSrc(c.line),'```','');
  if(c.stat)L.push('## Statistiques affichées (règle du code)','```js',fnSrc(c.stat),'```','');
  if(carnUse[k])L.push('## Protocoles qui l\'utilisent',lst(carnUse[k]),'');
  L.push('## À compléter par Darius','- Quand proposer, quand ne pas proposer :');
  put('carnet-'+k+'.md',L.join('\n'));index.carnets.push(['carnet-'+k,c.t,(carnUse[k]||[]).map(x=>x.split(' ')[0]).join(', ')]);
});
/* =====================================================================  PROTOCOLES */
const tname=id=>T[id]?(resolved(T[id],refSport(T[id]))||{}).title||id:(id.startsWith('outil')?id:id);
P.PROTOS.forEach(p=>{const L=['# '+p.titre+' (`proto-'+p.id+'`)','','## Fiche','- Identifiant interne : `'+p.id+'` | Thème : '+(p.theme||'')+(p.hidden?' | ANCIEN protocole masqué (gardé pour les suivis commencés, absent de la liste)':''),'- Séances minimum : '+p.min+' | Séances prévues : '+p.phases.length+' (dont facultatives : '+p.phases.filter(f=>f.opt).length+')','- Écart entre séances : '+(P.ECART_HORS[p.id]?'propre au protocole (exception à la règle des 14 jours)':'au moins 14 jours entre deux séances obligatoires (règle de l\'appli), plus si besoin'),'- Statut : trame de départ de l\'appli, niveau « À tester », à valider par Darius. L\'appli propose, ne bloque jamais.',''];
  if(p.but)L.push('## But',one(p.but),'');
  if(p.ecartsHab&&p.ecartsHab.length)L.push('## Écarts avec les habitudes du praticien',lst(p.ecartsHab),'');
  if(p.vigilance&&p.vigilance.length)L.push('## Vigilance',lst(p.vigilance),'');
  if(p.siFume&&p.siFume.length)L.push('## Si écart ou rechute',lst(p.siFume),'');
  if(P.CARN_BY[p.id])L.push('## Carnets proposés',P.CARN_BY[p.id].map(c=>'- carnet-'+c+' (« '+(C.CARN[c]?C.CARN[c].t:c)+' »)').join('\n'),'');
  L.push('## Séances');
  p.phases.forEach((f,k)=>{L.push('','### Séance '+(k+1)+' : '+one(f.titre)+(f.opt?' (facultative)':''));
    const meta=[];if(f.ecart!=null)meta.push('écart conseillé : '+f.ecart+' j');if(f.duree)meta.push('durée : '+one(f.duree));if(meta.length)L.push('- '+meta.join(' | '));
    if(f.objectif)L.push('- Objectif : '+one(f.objectif));
    if(f.reprise&&f.reprise.length)L.push('- Reprise de la séance précédente :\n'+f.reprise.map(x=>'  - '+one(x)).join('\n'));
    if(f.obtenir&&f.obtenir.length)L.push('- À obtenir :\n'+f.obtenir.map(x=>'  - '+one(x)).join('\n'));
    if(f.observer&&f.observer.length)L.push('- À observer :\n'+f.observer.map(x=>'  - '+one(x)).join('\n'));
    if(f.deroule&&f.deroule.length)L.push('- Déroulé :\n'+f.deroule.map(x=>'  - '+(Array.isArray(x)?one(x[0])+' : '+one(x.slice(1).join(' ')):one(x))).join('\n'));
    if(f.tests&&f.tests.length)L.push('- Tests : '+f.tests.map(x=>'`'+x+'` ('+tname(x)+')').join(', ')+(f.testsNote?'\n  - Ordre d\'envoi : '+one(f.testsNote):''));
    if(f.outils&&f.outils.length)L.push('- Outils de séance : '+f.outils.map(x=>P.TOOLS[x]?P.TOOLS[x][0]:x).join(', '));
    if(f.carn&&f.carn.length)L.push('- Carnets de cette séance : '+f.carn.map(c=>'carnet-'+c).join(', '));
    if(f.entre)L.push('- Entre les séances : '+one(f.entre));
    if(f.prat)L.push('- Pour le praticien : '+one(f.prat));
    if(f.bascule)L.push('- Bascule / orientation : '+one(Array.isArray(f.bascule)?f.bascule.join(' ; '):f.bascule));
    if(f.criteres&&f.criteres.length)L.push('- Critères pour passer à la suite :\n'+f.criteres.map(x=>'  - '+one(x)).join('\n'));
  });
  L.push('');
  if(p.sources&&p.sources.length)L.push('## Sources et niveaux',p.sources.map(s=>'- '+one(s[0])+' ['+s[1]+']').join('\n'),'');
  L.push('## À compléter par Darius','- Cas d\'usage, adaptations habituelles :');
  put('proto-'+p.id+'.md',L.join('\n'));if(!p.hidden)index.protos.push(['proto-'+p.id,p.titre,p.theme||'',p.min+' min / '+p.phases.length+' prévues']);
});
/* =====================================================================  PARCOURS */
{const L=['# Parcours de tests (`parcours`)','','Suites d\'étapes faites de tests existants, affichées en tête de la liste des tests (athlètes et coachs ; rien au cabinet ni pour les parents). Une étape peut être réservée à une famille de sports. Les parcours restent des suites de tests ; les protocoles sont des suites de séances.',''];
  PARC.forEach(p=>{L.push('## '+p.titre+' (`'+p.id+'`)','- Public : '+({ath:'athlètes',coach:'coachs',coachsport:'coach sportif'}[p.pub]||p.pub)+(p.phase?' | Phase : '+p.phase:''),'- But : '+one(p.but));p.etapes.forEach((e,k)=>L.push('  '+(k+1)+'. '+one(e.titre)+' : '+(e.tests||[]).map(x=>'`'+x+'`').join(', ')+(e.only?' [seulement : '+e.only.join(', ')+']':'')+(e.not?' [pas pour : '+e.not.join(', ')+']':'')));L.push('')});
  put('parcours.md',L.join('\n'));index.seance.push(['parcours','Parcours de tests ('+PARC.length+')','suites de tests']);}
/* 5.12.146 : fiches courtes envoyables à un athlète suivi, un client ou un parent (« À faire maintenant », exercices) */
const ATF=(()=>{try{return require('vm').runInNewContext(L.extra['at-outils.js']+';AT_OUTILS')}catch(e){console.log('X fiches courtes',e.message);return []}})();
index.fichesAt=[];
ATF.forEach(f=>{const L2=['# '+f.titre+' (`fiche:'+f.id+'`)','','## Fiche courte','- Fiche courte à envoyer dans « À faire maintenant » (espace de suivi), sans questions ni notes : la personne clique « Je l’ai fait ».','- Identifiant pour l’étiquette `adnwin-outils` : `'+f.id+'`','- Durée : '+one(f.duree)+(f.fam?' | Famille de sport : '+f.fam:''),'- Quand : '+one(f.quand),'','## Étapes',...f.etapes.map((e,k)=>(k+1)+'. '+e),'','## Phrase à garder','« '+f.phrase+' »',''];
  put('fiche-'+f.id+'.md',L2.join('\n'));index.fichesAt.push(['fiche-'+f.id,f.titre,f.fam||'tous',one(f.duree)])});
/* =====================================================================  OUTILS DE SÉANCE */
const KM={lvl:'Niveau',ev:'Niveau',intro:'But',steps:'Étapes',stim:'Réglages de stimulation',m:'Mesure ou rythme associé',ms:'Mesures',vig:'Vigilance',th:'Thème',d:'Description',p:'Phases en secondes (inspiration, pause, expiration, pause)',n:'Note',ret:'Avec rétention du souffle',caut:'Précautions affichées',dbl:'Double inspiration',free:'Durées libres',max:'Durée maximale (min)',dur:'Durée',kind:'Démarche',theme:'Thème',persp:'Perspective',lines:'Texte',txt:'Texte',script:'Script',lead:'Introduction',src:'Source',cat:'Catégorie',when:'Quand',t:'Titre'};
const kl=k=>KM[k]||k;
function headerComment(code){const m=code.match(/\/\*[\s\S]*?\*\//);return m?m[0].replace(/^\/\*\s*[=-]*|[=-]*\s*\*\/$/g,'').replace(/-{4,}/g,'').split('\n').map(l=>l.trim()).filter(l=>l&&!/^=+$/.test(l)).join(' '):''}
const L0=L;
function hc(f){return one(headerComment(L0.extra[f]))}
{const L=['# Respiration guidée (`seance-respiration`)','','## Fonction',hc('respiration.js'),'','## Rythmes disponibles','| Id | Nom | Détail |','|---|---|---|'];
  R.RH.forEach(h=>L.push('| '+[h.k||h.id||h[0],cell(h.t||h.label||h.n||h[1]||''),cell(Object.keys(h).filter(k=>!['k','t','id'].includes(k)).map(k=>kl(k)+' : '+(typeof h[k]==='object'?JSON.stringify(h[k]):h[k])).join(' ; '))].join(' | ')+' |'));
  L.push('','## Thèmes',R.THEMES.map(x=>'- '+x.join(' : ')).join('\n'),'','## Exercices de la bibliothèque reliés à un rythme (id exercice → rythme, minutes)',Object.keys(R.EXR).map(k=>k+' → '+R.EXR[k].join(', ')).join(' ; '),'','## Lien partageable','Page autonome /respi/ : le rythme et la durée choisis, sans données ni écran de l\'appli.');
  put('seance-respiration.md',L.join('\n'));index.seance.push(['seance-respiration','Respiration guidée','tous espaces']);}
{const L=['# Stimulation EMDR et exercices guidés (`seance-emdr`)','','## Fonction',hc('emdr.js'),'','## Mesures avant / après',Object.keys(E.MS).map(k=>'- '+k+' : '+E.MS[k][0]+' ('+E.MS[k][1]+' à '+E.MS[k][2]+(E.MS[k][3]?' ; '+E.MS[k][3]:'')+')').join('\n'),'','## Motifs',E.PATS.map(x=>x.join(' : ')).join(' ; '),'','## Exercices guidés'];
  E.EX.forEach(x=>{L.push('### '+one(x.t||x.titre||x.id)+' (`'+x.id+'`)');L.push('- Catégorie : '+(E.CAT[x.cat]||x.cat||'')+(x.niv||x.niveau?' | Niveau : '+(x.niv||x.niveau):''));Object.keys(x).filter(k=>!['id','t','titre','cat','niv','niveau','cfg','set'].includes(k)).forEach(k=>{const v=x[k];L.push('- '+kl(k)+' : '+(Array.isArray(v)?v.map(z=>one(Array.isArray(z)?z.join(' : '):typeof z==='object'?JSON.stringify(z):z)).join(' ; '):one(typeof v==='object'?JSON.stringify(v):v)))});L.push('')});
  put('seance-emdr.md',L.join('\n'));index.seance.push(['seance-emdr','Stimulation EMDR et exercices guidés ('+E.EX.length+')','cabinet seul']);}
{const L=['# Imagerie et visualisation (`seance-imagerie`)','','## Fonction',hc('imagerie.js'),'','## Démarches',I.KINDS.map(k=>'- '+(Array.isArray(k)?k.join(' : '):k.t+' (`'+k.id+'`) : '+one(k.d))).join('\n'),'','## Perspectives',I.PERSP.map(x=>x.join(' : ')).join(' ; '),'','## Mesures',Object.keys(I.MS).map(k=>'- '+k+' : '+(Array.isArray(I.MS[k])?I.MS[k][0]+' ('+I.MS[k][1]+' à '+I.MS[k][2]+(I.MS[k][3]?' ; '+I.MS[k][3]:'')+')':one(JSON.stringify(I.MS[k])))).join('\n'),'','## Scripts'];
  I.SC.forEach(s=>{L.push('### '+one(s.t||s.titre||s.id)+' (`'+s.id+'`)');Object.keys(s).filter(k=>!['id','t','titre'].includes(k)).forEach(k=>{const v=s[k];L.push('- '+kl(k)+' : '+(Array.isArray(v)?v.map(z=>one(Array.isArray(z)?z.join(' : '):typeof z==='object'?JSON.stringify(z):z)).join(' / '):one(typeof v==='object'?JSON.stringify(v):v)))});L.push('')});
  put('seance-imagerie.md',L.join('\n'));index.seance.push(['seance-imagerie','Imagerie et visualisation ('+I.SC.length+' scripts)','tous espaces']);}
[['exposition.js','seance-exposition','Exposition (peurs)'],['arret.js','seance-arret','Arrêt et addictions']].forEach(([f,id,t])=>{put(id+'.md',['# '+t+' (`'+id+'`)','','## Fonction',hc(f),'','Outil de séance : aucune note, aucun score. Données dans le dossier de la personne, jamais envoyées à l\'IA.'].join('\n'));index.seance.push([id,t,'tous espaces'])});
/* =====================================================================  INDEX */
{const L=['# Index des outils ADN Win — v'+VER,'','Catalogue généré le '+TODAY+' depuis le code de l\'appli v'+VER+' (un fichier par outil). Les skills lisent d\'abord cet index, puis seulement les fichiers des outils présents dans l\'export, la trame ou le protocole.','',
  '## Règles communes de cotation (code du moteur)',
  '- Chaque réponse est ramenée sur 10 : (réponse - min) / (max - min) x 10, sauf échelles marquées « déjà sur 10 ». Items inversés : note retenue = min + max - réponse.',
  '- Niveaux (seuils par défaut 7 / 4) : note >= 7 = point fort ; note < 5 = axe de progression ; de 5 à moins de 7 = à consolider. Un test peut avoir ses propres seuils : ils sont donnés dans son fichier.',
  '- Dimension ou bloc de 3 items ou plus : noté seulement si au moins 60 % de ses items sont répondus (2 au minimum) ; moins de 3 items : une réponse suffit. Même règle pour le score global.',
  '- Évolution : un écart d\'au moins 1 point sur 10 entre deux passations est un changement ; en dessous, stable.',
  '- Lecture automatique « bloc le plus solide / bloc le plus fragile » : affichée seulement si l\'écart entre ces deux blocs atteint 1,5 point.',
  '- Thermomètre global (tests qui en ont un) : ramené sur 10 et comparé à la moyenne ; 2 points ou plus au-dessus = possible minimisation ou difficulté ciblée ; 2 points ou plus en dessous = quelque chose pèse peut-être hors du questionnaire.',
  '- Tests sans dimensions : moyenne globale de 8,5 ou plus sur au moins 5 items = message « scores très élevés partout » (vérifier la cohérence avec les réponses écrites).',
  '- Réponses écrites : l\'appli signale au praticien les mots de détresse suivants (repérage par mots, peut se tromper, toujours relire) : '+(function(){const out=[];let d=0,cur='';for(const ch of WATCH){if(ch==='(')d++;if(ch===')')d--;if(ch==='|'&&!d){out.push(cur);cur=''}else cur+=ch}out.push(cur);return out.map(w=>w.replace(/\\b/g,'').replace(/\(([^)]*)\)\??/g,(m,a)=>'('+a.split('|').join(', ')+')').replace(/\?/g,'').replace(/\[[^\]]*\]/g,'')).join(' ; ')})()+'.',
  '',
  '## Lire la colonne « Espaces » et la rubrique « Portail des accès »',
  '- Espaces = où Darius fait passer l\'outil dans son appli : athlètes (par sport), parents, cabinet, coach (ce que le coach remplit lui-même dans l\'espace Mentorat).',
  '- Portail des accès = ce que Darius peut ouvrir dans le lien d\'un coach accompagné (offre super, pour ses sportifs), d\'un coach sportif (offre coachsport) ou d\'un athlète suivi (offre athlete). Rien n\'est ouvert d\'office : Darius choisit les tests de chaque accès.',
  '- Règle de Darius : jamais un outil clinique (PHQ-9, GAD-7, ISI, WHO-5, SWLS, AUDIT, Fagerström, PCL-5, CAST, BDI, BAI, ASRS) ni un outil réservé au cabinet proposé à un coach accompagné.',
  '- Correction par rapport au catalogue v4.23 : celui-ci écrivait « axe de progression sous 4/10 », c\'était une erreur ; la règle du code est « sous 5 » (seuil 4 + 1).','',
  '## Préfixes des fichiers','- `<id>.md` : test ou questionnaire','- `outil<id>.md` : fiche de méthode (boîte à outils des coachs)','- `fiche-<id>.md` : fiche courte envoyable dans l’espace de suivi (athlète, client, parent)','- `proto-<id>.md` : protocole (suite de séances)','- `carnet-<id>.md` : carnet de suivi','- `seance-<outil>.md` : outil de séance (respiration, EMDR, imagerie, exposition, arrêt, Senseï) ; `parcours.md` : parcours de tests','',
  '## Tests et questionnaires ('+index.tests.length+')','','| Id | Titre | Thème | Espaces | Durée | Notation |','|---|---|---|---|---|---|',...index.tests.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Fiches courtes pour l’espace de suivi ('+index.fichesAt.length+')','','Identifiant à mettre dans l’étiquette `adnwin-outils` : ce qui suit `fiche-`.','','| Fichier | Titre | Sport | Durée |','|---|---|---|---|',...index.fichesAt.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Fiches de méthode ('+index.fiches.length+')','','| Fichier | Titre | Offre | Durée |','|---|---|---|---|',...index.fiches.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Protocoles ('+index.protos.length+')','','| Fichier | Titre | Thème | Séances |','|---|---|---|---|',...index.protos.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Carnets de suivi ('+index.carnets.length+')','','| Fichier | Titre | Protocoles |','|---|---|---|',...index.carnets.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Outils de séance et parcours','','| Fichier | Titre | Espaces |','|---|---|---|',...index.seance.map(r=>'| `'+r[0]+'` | '+r.slice(1).map(cell).join(' | ')+' |'),'',
  '## Tenir à jour','Régénérer le catalogue à chaque version qui touche un test, une fiche, un protocole ou un carnet. Les sections « À compléter par Darius » ne sont pas reprises automatiquement d\'une génération à l\'autre si elles ont été remplies : les reporter.'];
  put('00-index.md',L.join('\n'));}
Object.keys(files).forEach(f=>fs.writeFileSync(path.join(OUT,f),files[f]));
const tot=Object.values(files).reduce((a,s)=>a+Buffer.byteLength(s),0);
console.log('fichiers',Object.keys(files).length,'tests',index.tests.length,'fiches',index.fiches.length,'protos',index.protos.length,'carnets',index.carnets.length,'seance',index.seance.length,'octets',tot);
