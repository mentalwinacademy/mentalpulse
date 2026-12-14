"""Tous les tests, dans les trois espaces (athlète basket, cabinet, coach) : crée une passation, remplit au hasard, ouvre le résultat et le compte rendu.
Échoue sur une erreur console ou un débordement à 390 px. Usage : python3 tools/alltests.py [basket cabinet coach] ; ONLY=checkup,stai pour filtrer. Environ 4 min."""
import subprocess, sys, time, os, json, random, tempfile
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
PORT='8794'
srv=subprocess.Popen([sys.executable,'-m','http.server',PORT,'--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
B='http://localhost:'+PORT+'/'
OUTDIR=tempfile.mkdtemp(prefix='adn_')
random.seed(11)
import os
EXE=os.environ.get('CHROMIUM') or ('/opt/pw-browsers/chromium' if os.path.exists('/opt/pw-browsers/chromium') else None)
CTX=[('basket','#/tjoueurs','athlete'),('cabinet','#/cjoueurs','cabinet'),('coach','#/sjoueurs','coach'),('parent','#/pjoueurs','parent')]
if len(sys.argv)>1: CTX=[c for c in CTX if c[0] in sys.argv[1:]]
FILL="""()=>{let c=0;const seen=new Set();
[...document.querySelectorAll('button[data-score]')].forEach(b=>{const k=b.dataset.score;if(seen.has(k))return;seen.add(k);const sib=[...b.parentNode.querySelectorAll('button[data-score]')];if(sib.some(x=>x.classList.contains('on')))return;const pick=sib[Math.min(sib.length-1,Math.floor(Math.random()*sib.length*0.8)+Math.floor(sib.length*0.2))];pick.click();c++});
document.querySelectorAll('.tm-split').forEach(g=>{const ins=[...g.querySelectorAll('input')];if(ins.length==3&&!ins[0].value){[30,50,20].forEach((v,i)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(ins[i],String(v));ins[i].dispatchEvent(new Event('input',{bubbles:true}))});c++}});
document.querySelectorAll('select[data-choice],select#tm-choice').forEach(s=>{if(s.selectedIndex<1&&s.options.length>1){s.selectedIndex=1;s.dispatchEvent(new Event('change',{bubbles:true}));c++}});
document.querySelectorAll('textarea').forEach(t=>{if(!t.value&&t.offsetParent&&t.dataset.text!==undefined){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(t,'Réponse de test, je me sens plutôt bien en général.');t.dispatchEvent(new Event('input',{bubbles:true}));c++}});
return c}"""
NEXT="""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(Suivant|Section suivante|Bloc suivant)/i.test(x.innerText.trim())&&x.offsetParent&&!x.disabled);if(b){b.click();return true}return false}"""
def fill(pg):
    for _ in range(60):
        n=pg.evaluate(FILL); nx=pg.evaluate(NEXT); pg.wait_for_timeout(90)
        if n==0 and not nx: break
METR="""()=>{const d=document;const syn=d.querySelector('[data-pane=syn]');const lab=[...d.querySelectorAll('.tm-rk-t span, .tm-vcols li')].map(x=>x.innerText.trim());
return {h:d.documentElement.scrollHeight,verd:!!d.querySelector('.tm-verd'),vcols:!!d.querySelector('.tm-vcols'),rk:d.querySelectorAll('.tm-rk').length,rad:!!d.querySelector('.tm-rdw'),w:d.documentElement.scrollWidth>innerWidth,
maxlab:Math.max(0,...lab.map(x=>x.length)),labs:lab.slice(0,6),warn:[...d.querySelectorAll('#tm-doc .box.warn')].map(x=>x.innerText.slice(0,80)),alerts:d.querySelectorAll('#tm-doc [role=alert]').length,
syn:(syn?syn.innerText.slice(0,160):''),title:(d.querySelector('#tm-doc h2')||{}).innerText,crlink:!![...d.querySelectorAll('a')].find(a=>/Compte rendu pour/.test(a.innerText))}}"""
out={}
with sync_playwright() as p:
    b=p.chromium.launch(**({'executable_path':EXE} if EXE else {}))
    for sp,hash_,kind in CTX:
        pg=b.new_page(viewport={'width':390,'height':844}); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.goto(B); pg.wait_for_timeout(900)
        pg.evaluate("h=>location.hash=h",hash_); pg.wait_for_timeout(300)
        pg.evaluate("document.querySelector('#bNew').click()"); pg.wait_for_timeout(400)
        pg.evaluate("location.hash='#/tests'"); pg.wait_for_timeout(600)
        pg.evaluate("""(sp)=>{const s=document.querySelector('#tm-sport');if(s&&(sp=='basket'||sp=='parent')){s.value='basket';s.dispatchEvent(new Event('change',{bubbles:true}))}}""",sp); pg.wait_for_timeout(200)
        pg.evaluate("""()=>{const e0=document.querySelector('#tm-enfant');if(e0){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e0,'Enfant Test');e0.dispatchEvent(new Event('input',{bubbles:true}));e0.dispatchEvent(new Event('change',{bubbles:true}))}const n=document.querySelector('#tm-nom');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(n,'Test Un');n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}));const m=document.querySelector('#tm-majeur');if(m){m.value='1';m.dispatchEvent(new Event('change',{bubbles:true}))}const c=document.querySelector('#tm-consent');if(c&&!c.checked)c.click()}""")
        pg.wait_for_timeout(300)
        pg.evaluate("location.hash='#/tests'"); pg.wait_for_timeout(600)
        ids=pg.evaluate("[...new Set([...document.querySelectorAll('[data-new]')].map(x=>x.dataset.new))]")
        print(sp,len(ids),flush=True)
        import os
        only=os.environ.get('ONLY');
        if only: ids=[i for i in ids if i in only.split(',')]
        for tid in ids:
            key=sp+'_'+tid
            try:
                n0=len(errs)
                pg.evaluate("location.hash='#/tests'"); pg.wait_for_timeout(350)
                pg.evaluate("t=>{const x=document.querySelector('[data-new=\\''+t+'\\']');if(x)x.click()}",tid); pg.wait_for_timeout(600)
                if '/t/'+tid+'/' not in pg.url: out[key]={'err':'pas ouvert '+pg.url}; continue
                sid=pg.url.split('/')[-1]
                fill(pg)
                pg.evaluate("([t,s])=>location.hash='#/t/'+t+'/'+s+'/resultat'",[tid,sid]); pg.wait_for_timeout(600)
                m=pg.evaluate(METR)
                pg.screenshot(path=os.path.join(OUTDIR,'%s_res.png'%key),full_page=True)
                if m['crlink']:
                    pg.evaluate("([t,s])=>location.hash='#/t/'+t+'/'+s+'/compterendu'",[tid,sid]); pg.wait_for_timeout(600)
                    m['crh']=pg.evaluate("document.documentElement.scrollHeight")
                    m['crw']=pg.evaluate("document.documentElement.scrollWidth>innerWidth")
                    pg.screenshot(path=os.path.join(OUTDIR,'%s_cr.png'%key),full_page=True)
                m['errs']=errs[n0:][:3]
                out[key]=m
                print(key,m['h'],m.get('crh'),'V' if m['verd'] else '-', m['rk'],'R' if m['rad'] else '-',m['errs'],flush=True)
            except Exception as e:
                out[key]={'err':str(e)[:200]}; print(key,'ERR',str(e)[:120],flush=True)
        pg.close()
    b.close()
srv.terminate()
bad={k:m for k,m in out.items() if m.get('err') or m.get('errs') or m.get('w') or m.get('crw')}
print(len(out),'passations ; captures :',OUTDIR)
if bad:
    print('ECHEC :',json.dumps(bad,ensure_ascii=False)[:3000]);sys.exit(1)
print('Tous les tests OK')
