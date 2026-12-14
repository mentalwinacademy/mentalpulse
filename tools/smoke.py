"""Fumée : charge l'appli, visite les routes principales et les overlays, échoue à la moindre erreur console."""
import subprocess, sys, time, os
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
srv=subprocess.Popen([sys.executable,'-m','http.server','8793','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
errs=[]
try:
    with sync_playwright() as p:
        EXE=os.environ.get('CHROMIUM') or ('/opt/pw-browsers/chromium' if os.path.exists('/opt/pw-browsers/chromium') else None)
        b=p.chromium.launch(**({'executable_path':EXE} if EXE else {}))
        pg=b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.goto('http://localhost:8793/');pg.wait_for_timeout(800)
        for r in ['accueil','joueurs','tjoueurs','pjoueurs','sjoueurs','cjoueurs','tests','plus','reglages','seance']:
            pg.evaluate("h=>{location.hash=h}",'#/'+r);pg.wait_for_timeout(250)
        for v in ['home','crm','preuves','tarif']:
            pg.evaluate("v=>window.entOpen(v)",v);pg.wait_for_timeout(150)
        sw=pg.evaluate("document.documentElement.scrollWidth")
        if sw>390: errs.append('débordement horizontal : %d'%sw)
        b.close()
finally:
    srv.terminate()
if errs:
    print('ECHEC :',errs);sys.exit(1)
print('Fumée OK')
