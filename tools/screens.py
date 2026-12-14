"""Tous les écrans et fenêtres (profilage et ses pages, tests, cabinet, accompagnement, parents, Séance, Respiration, Entreprise, EMDR).
Usage : python3 tools/screens.py [mobile|dark|desktop|tablet|narrow]. Échoue sur une erreur console ou un débordement horizontal.
Accessibilité : si tools/node_modules/axe-core existe (cd tools && npm i axe-core), le rapport axe est ajouté. Environ 1 min."""
import subprocess, sys, time, os, json, random, tempfile
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
PORT='8794'
srv=subprocess.Popen([sys.executable,'-m','http.server',PORT,'--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
B='http://localhost:'+PORT+'/'
OUTDIR=os.environ.get('ADN_SCREENS_OUT') or tempfile.mkdtemp(prefix='adn_')
os.makedirs(OUTDIR,exist_ok=True)
AXEF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'node_modules','axe-core','axe.min.js')
AXE=open(AXEF).read() if os.path.exists(AXEF) else ''
MODE=sys.argv[1] if len(sys.argv)>1 else 'mobile'
VP={'mobile':{'width':390,'height':844},'dark':{'width':390,'height':844},'desktop':{'width':1280,'height':800},'narrow':{'width':320,'height':740},'tablet':{'width':768,'height':1024}}[MODE]
RUNAXE=bool(AXE) and MODE in('mobile','dark')
EXE=os.environ.get('CHROMIUM') or ('/opt/pw-browsers/chromium' if os.path.exists('/opt/pw-browsers/chromium') else None)
PAGES=['plan','accueil','lat','visu','posture','motricite','ecran','ecran2','ecran3','ressenti','focus','endurance','tempo','video','r10','mental','restit','rapport','fiche','terrain','synthese','bilans','exos','suivi','scope','preuve','sources','toe']
res=[]
CHK="""()=>{const d=document,W=innerWidth;
const vis=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&r.bottom>0&&r.top<innerHeight*6};
const tg=[...d.querySelectorAll('button,a[href],select,input[type=checkbox],input[type=radio],summary,[role=button],[role=tab]')].filter(vis).filter(e=>!(e.tagName=='A'&&e.closest('p,li')&&!e.classList.length));
const small=tg.filter(e=>{const r=e.getBoundingClientRect();let w=r.width,h=r.height;if(e.type=='checkbox'||e.type=='radio'){const l=e.closest('label');if(l){const q=l.getBoundingClientRect();w=q.width;h=q.height}}return h<24||w<24});
const ids={};d.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);
const over=[...d.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>W+1&&r.width>0&&getComputedStyle(e).position!=='fixed'&&!e.closest('[style*=overflow],.tw,.tm-tabs,pre,table')}).slice(0,3).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+'#'+e.id);
return {sw:d.documentElement.scrollWidth>W,over:over,small:small.length,smallEx:small.slice(0,4).map(e=>(e.innerText||e.getAttribute('aria-label')||e.id||e.tagName).trim().slice(0,25)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)),
dup:Object.keys(ids).filter(k=>ids[k]>1).slice(0,8),h:d.documentElement.scrollHeight,h1:d.querySelectorAll('h1').length,
title:(d.querySelector('#seance .sc-bar b,#ent h2,#resp h2,h1')||{}).innerText||''}}"""
with sync_playwright() as p:
    b=p.chromium.launch(**({'executable_path':EXE} if EXE else {}))
    ctx=b.new_context(viewport=VP,color_scheme='dark' if MODE=='dark' else 'light')
    pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:160]))
    pg.on('console',lambda m: errs.append(m.text[:160]) if m.type=='error' else None)
    t0=time.time(); pg.goto(B); pg.wait_for_load_state('load'); tl=time.time()-t0; pg.wait_for_timeout(900)
    perf=pg.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0];return {dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),size:n.transferSize||n.encodedBodySize,heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):null,nodes:document.getElementsByTagName('*').length}})()")
    def snap(name,shot=True):
        pg.wait_for_timeout(250)
        n0=0
        m=pg.evaluate(CHK); m['name']=name
        m['fallback']=pg.locator('[data-interface-error]:visible').count()
        if RUNAXE:
            pg.evaluate(AXE) if not pg.evaluate("!!window.axe") else None
            v=pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']},resultTypes:['violations']});return r.violations.map(x=>({id:x.id,impact:x.impact,n:x.nodes.length,ex:x.nodes.slice(0,2).map(n=>n.target.join(' ')+' :: '+(n.failureSummary||'').split('\\n')[1]?.slice(0,90))}))}")
            m['axe']=v
        m['errs']=errs[n0:]
        if shot or os.environ.get('ADN_ALL_CAPTURES'): pg.screenshot(path=os.path.join(OUTDIR,'%s_%s.png'%(MODE,name)))
        res.append(m); print(name,'ERR' if m['errs'] else '','OVER' if m['sw'] else '',m['small'],[ (x['id'],x['n']) for x in m.get('axe',[])],flush=True)
    def go(h): pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(450)
    def ev(js,arg=None): 
        try: return pg.evaluate(js,arg) if arg is not None else pg.evaluate(js)
        except Exception as e: errs.append('EVAL '+str(e)[:120])
    snap('accueil')
    # profilage
    go('#/joueurs'); snap('joueurs_vide')
    ev("document.querySelector('#bNew').click()"); pg.wait_for_timeout(400)
    ev("""()=>{const n=document.querySelector('#f-nom');if(n){n.value='Audit Profil';n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))}const s=document.querySelector('#f-sport');if(s){s.value='basket';s.dispatchEvent(new Event('change',{bubbles:true}))}}""")
    pg.wait_for_timeout(400); snap('nouveau_athlete')
    go('#/joueur'); snap('joueur')
    go('#/seance'); snap('bilan')
    for pid in PAGES:
        go('#/p/'+pid); snap('p_'+pid, shot=pid in('plan','accueil','mental','rapport','fiche','synthese','sources','terrain','ecran','video'))
    go('#/plus'); snap('plus'); go('#/reglages'); snap('reglages'); go('#/notice'); snap('notice')
    go('#/joueurs'); snap('joueurs')
    # tests
    go('#/tjoueurs'); snap('tjoueurs')
    go('#/tests'); snap('tests_liste')
    ev("document.querySelector('[data-new=checkup]').click()"); pg.wait_for_timeout(600); snap('test_passation')
    sid=pg.url.split('/')[-1]
    for _ in range(30):
        ev("""()=>{const seen=new Set();[...document.querySelectorAll('button[data-score]')].forEach(b=>{const k=b.dataset.score;if(seen.has(k))return;seen.add(k);const sib=[...b.parentNode.querySelectorAll('button[data-score]')];if(!sib.some(x=>x.classList.contains('on')))sib[Math.floor(Math.random()*sib.length)].click()});document.querySelectorAll('textarea[data-text]').forEach(t=>{if(!t.value){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(t,'Réponse.');t.dispatchEvent(new Event('input',{bubbles:true}))}})}""")
        nx=ev("()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(Suivant|Section suivante|Bloc suivant)/i.test(x.innerText.trim())&&x.offsetParent&&!x.disabled);if(b){b.click();return true}return false}")
        pg.wait_for_timeout(80)
        if not nx: break
    go('#/t/checkup/%s/resultat'%sid); snap('test_resultat')
    for t in ['lec','prat','ia']:
        ev("t=>{const b=document.querySelector('[data-rtab='+t+']');if(b)b.click()}",t); snap('test_res_'+t,shot=False)
    ev("()=>{const b=document.querySelector('[data-rtab=syn]');if(b)b.click()}")
    go('#/t/checkup/%s/compterendu'%sid); snap('test_cr')
    go('#/t/checkup/exercices'); snap('test_exos')
    go('#/t/checkup/equipe'); snap('test_equipe')
    go('#/pjoueurs'); snap('pjoueurs')
    # cabinet
    go('#/cjoueurs'); snap('cjoueurs')
    ev("document.querySelector('#bNew').click()"); pg.wait_for_timeout(400)
    ev("""()=>{const n=document.querySelector('#tm-nom');if(n){n.value='Audit Client';n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))}const c=document.querySelector('#tm-consent');if(c&&!c.checked)c.click()}""")
    go('#/tests'); snap('cab_tests')
    go('#/cjoueurs'); ev("document.querySelector('#bEmdr')&&document.querySelector('#bEmdr').click()"); pg.wait_for_timeout(500); snap('emdr')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    ev("()=>{const x=document.querySelector('#emdr');if(x&&window.getComputedStyle(x).display!='none'){const c=[...x.querySelectorAll('button')].find(b=>/Fermer|Quitter/.test(b.innerText));c&&c.click()}}")
    go('#/sjoueurs'); snap('sjoueurs')
    # overlays
    go('#/accueil')
    for v in ['hub','avant','agenda','factu','jour','hist']:
        ev("v=>window.scOpen(v)",v); snap('seance_'+v)
    ev("window.scOpen('hub')"); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    ev("window.respOpen()"); snap('respiration')
    ev("()=>{const b=document.querySelector('#resp .rs-t[data-k]');b&&b.click()}"); snap('respiration_exo')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    for v in ['home','new','quest','crm','preuves','tarif','grille']:
        ev("v=>window.entOpen(v)",v); snap('ent_'+v)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    b.close()
srv.terminate()
bad=[m for m in res if m['errs'] or m['sw'] or m['fallback']]
print(len(res),'écrans ; captures :',OUTDIR,'; chargement',perf)
ax={}
for m in res:
    for v in m.get('axe',[]): ax.setdefault(v['id'],[]).append(m['name'])
if ax: print('Accessibilité (axe) :',json.dumps(ax,ensure_ascii=False)[:1500])
if bad:
    print('ECHEC :',json.dumps(bad,ensure_ascii=False)[:3000]);sys.exit(1)
print('Écrans OK')
