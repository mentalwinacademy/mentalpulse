"""Régressions des parcours : création, reprises, résultats incomplets et sauvegarde.
Usage : python3 tools/ux.py (CHROMIUM peut désigner Chrome). Profils temporaires uniquement.
"""
import json, os, re, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright, expect
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=tempfile.mkdtemp(prefix='adn_ux_')
EXE=os.environ.get('CHROMIUM')
server=subprocess.Popen([sys.executable,'-m','http.server','8795','--directory',os.path.join(ROOT,'public')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(.5)
checks=0

def check(ok, label):
    global checks
    assert ok, label
    checks+=1

def go(pg, route):
    pg.evaluate('(r)=>{location.hash="#/"+r}', route)
    pg.wait_for_timeout(450)

def fill_test(pg):
    pg.evaluate('''()=>{
      document.querySelectorAll('textarea[data-text]').forEach(t=>{Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(t,'Réponse de démonstration.');t.dispatchEvent(new Event('input',{bubbles:true}))});
      const seen=new Set();document.querySelectorAll('button[data-score]').forEach(b=>{if(seen.has(b.dataset.score))return;seen.add(b.dataset.score);const buttons=[...b.parentNode.querySelectorAll('button[data-score]')];if(!buttons.some(x=>x.classList.contains('on')))buttons[Math.floor(buttons.length/2)].click()});
      const th=document.querySelector('[data-thermo-v="6"]');if(th&&!th.classList.contains('on'))th.click();
    }''')

try:
    with sync_playwright() as p:
        browser=p.chromium.launch(**({'executable_path':EXE} if EXE else {}))
        for mode, width, scheme in [('mobile',390,'light'),('dark',320,'dark'),('desktop',1280,'light')]:
            ctx=browser.new_context(viewport={'width':width,'height':844},color_scheme=scheme,service_workers='block',permissions=['clipboard-read','clipboard-write'])
            pg=ctx.new_page(); errors=[]
            pg.on('pageerror',lambda e:errors.append(str(e)))
            pg.goto('http://localhost:8795/');pg.wait_for_function('()=>window.ADNIDB?.ok');pg.wait_for_timeout(350)
            check(pg.locator('#merge-box').count()==0, 'pas de rappel de fusion périodique')
            go(pg,'joueurs');pg.locator('#bNew').click()
            expect(pg.locator('#dashId')).to_have_attribute('open','')
            check(not pg.locator('#dashBilan').is_visible(), 'bilan masqué avant identité')
            check(pg.locator('#dashId .id-extra').get_attribute('open') is None, 'détails facultatifs repliés')
            check(pg.get_by_role('button',name='Choisir un test',exact=True).is_disabled(), 'choix attend le nom et le sport')
            pg.locator('#f-nom').fill('Camille Démo');pg.locator('#f-sport').select_option('basket')
            pg.get_by_role('button',name='Choisir un test',exact=True).click()
            expect(pg.locator('#tm-q')).to_be_visible()
            pg.wait_for_timeout(450)
            check(pg.evaluate('()=>!!(document.querySelector("#tm-q").compareDocumentPosition(document.querySelector(".tm-course-entry"))&4)'), 'recherche avant parcours conseillé')
            pg.locator('#tm-q').fill('introuvablexyz')
            expect(pg.locator('#tm-search-status')).to_contain_text('Aucun test trouvé')
            pg.locator('#tm-q').fill('check')
            expect(pg.locator('#tm-search-status')).to_contain_text('1 test trouvé')
            pg.locator('.tm-theme button.act[data-new="checkup"]').click()
            sid=pg.url.split('/')[-1]
            pg.get_by_role('link',name='Voir la synthèse',exact=True).click()
            expect(pg.locator('.tm-entry-notice')).to_contain_text('Questionnaire non renseigné')
            check(pg.locator('#tm-adel').count()==0 and pg.locator('a[href$="/compterendu"]').count()==0, 'aucune analyse ni compte rendu vide')
            go(pg,'t/checkup/'+sid+'/compterendu')
            expect(pg.locator('.tm-entry-notice')).to_contain_text('Questionnaire non renseigné')
            pg.get_by_role('link',name='Continuer le questionnaire',exact=True).click()
            expect(pg.locator('textarea[data-text="q1"]')).to_be_focused()
            pg.locator('textarea[data-text="q1"]').fill('Objectif de démonstration.')
            pg.locator('button[data-score="q1"][data-v="6"]').click()
            pg.locator('#tm-first-missing').click()
            expect(pg.locator('textarea[data-text="q2"]')).to_be_focused()
            check(pg.evaluate('()=>document.querySelector(".tm-prog").getBoundingClientRect().top>=document.querySelector(".appbar").getBoundingClientRect().bottom-1'), 'progression visible en défilement')
            pg.get_by_role('link',name='Voir la synthèse',exact=True).click()
            expect(pg.locator('.tm-entry-notice')).to_contain_text('Résultat provisoire')
            check(pg.locator('details.tm-exp').filter(has=pg.locator('summary',has_text='Analyser')).locator('#tm-adel').count()==0, 'suppression hors Analyser')
            pg.wait_for_timeout(450)
            pg.locator('details.tm-exp').filter(has=pg.locator('summary',has_text='Exporter')).locator('summary').click()
            with pg.expect_download() as dl:
                pg.locator('#tm-dos').click()
            check('résultat provisoire' in open(dl.value.path(),encoding='utf-8').read().lower(), 'statut provisoire dans le dossier complet')
            go(pg,'t/checkup/'+sid+'/compterendu')
            pg.locator('#cr-md').click()
            check('compte rendu provisoire' in pg.evaluate('()=>navigator.clipboard.readText()').lower(), 'statut provisoire copié avec le compte rendu')
            go(pg,'accueil')
            expect(pg.locator('#homeFollowups')).to_contain_text('Camille Démo')
            pg.locator('#homeFollowups [data-follow]').first.click()
            expect(pg.locator('textarea[data-text="q2"]')).to_be_focused()
            fill_test(pg)
            pg.get_by_role('link',name='Voir la synthèse',exact=True).click()
            check(pg.locator('.tm-entry-notice').count()==0, 'résultat complet sans avertissement')
            go(pg,'tests');pg.locator('#tm-q').fill('check')
            pg.evaluate('()=>document.querySelectorAll(".tm-theme").forEach(d=>{d.open=true})');pg.locator('[data-fold="checkup"]').click()
            check(pg.locator('.tm-theme a',has_text='Modifier les réponses').count()==1, 'test terminé : modifier et consulter')
            go(pg,'joueurs');pg.locator('#bNew').click()
            pg.locator('#f-nom').fill('Julien Démo');pg.locator('#f-sport').select_option('tennis')
            pg.locator('#dashId .id-extra summary').click()
            pg.locator('#f-date').fill(pg.evaluate('()=>new Date(Date.now()-49*864e5).toISOString().slice(0,10)'))
            pg.get_by_role('button',name='Choisir un test',exact=True).click()
            pg.locator('#tm-q').fill('check');pg.wait_for_timeout(450);pg.evaluate('()=>document.querySelectorAll(".tm-theme").forEach(d=>{d.open=true})');pg.locator('.tm-theme button.act[data-new="checkup"]').click()
            pg.locator('textarea[data-text="q1"]').fill('Première réponse de Julien.')
            go(pg,'joueurs');pg.locator('.pcard',has_text='Camille Démo').click()
            go(pg,'accueil')
            expect(pg.locator('#homeFollowups')).to_contain_text('Julien Démo')
            check(pg.locator('#homeFollowups [data-route="p/suivi"]').count()==1, 'retest d’un autre dossier visible')
            if not pg.locator('#homeFollowups [data-route="p/suivi"]').is_visible():
                pg.locator('#homeFollowups summary').filter(has_text=re.compile(r'^Voir ')).click()
            pg.locator('#homeFollowups [data-route="p/suivi"]').click()
            expect(pg.locator('#viewSub')).to_contain_text('Julien Démo')
            go(pg,'accueil')
            check(pg.locator('#homeFollowups [data-follow]').first.get_attribute('data-route')=='p/suivi', 'retest en retard prioritaire')
            draft=pg.locator('#homeFollowups [data-follow]').filter(has_text='Check-up')
            if not draft.is_visible(): pg.locator('#homeFollowups summary').filter(has_text=re.compile(r'^Voir ')).click()
            draft.click()
            expect(pg.locator('button[data-score="q1"][data-v="0"]')).to_be_focused()
            go(pg,'joueurs');pg.locator('.pcard',has_text='Camille Démo').click()
            go(pg,'reglages/donnees')
            expect(pg.locator('#bExport')).to_contain_text('Camille Démo')
            check(pg.locator('input[name="bk-mode"][value="encrypted"]').is_checked(), 'chiffrement proposé par défaut')
            pg.locator('#bExportAll').click()
            expect(pg.locator('#bk-pass')).to_be_focused()
            pg.locator('#bk-pass').fill('phrase-de-demonstration');pg.locator('#bk-pass2').fill('phrase-de-demonstration')
            pg.evaluate('''()=>{window.__file=null;window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async b=>{window.__file=JSON.parse(await b.text())},close:async()=>{}})})}''')
            pg.locator('#bExportAll').click()
            pg.wait_for_function('()=>window.__file?.type==="chiffre"')
            # Le second clic simule une annulation système et ne doit pas avancer la date.
            before=pg.locator('#lastBackup').inner_text()
            pg.evaluate('()=>{window.showSaveFilePicker=async()=>{throw new DOMException("annulé","AbortError")}}')
            pg.locator('#bk-pass').fill('phrase-de-demonstration');pg.locator('#bk-pass2').fill('phrase-de-demonstration');pg.locator('#bExportAll').click()
            expect(pg.locator('#toolMsg')).to_contain_text('Export annulé')
            check(pg.locator('#lastBackup').inner_text()==before, 'annulation ne date pas la sauvegarde')
            pg.locator('#bImport').focus()
            pg.locator('#fImport').set_input_files({'name':'demo-chiffree.json','mimeType':'application/json','buffer':json.dumps(pg.evaluate('()=>window.__file')).encode()})
            expect(pg.locator('#pm-in')).to_be_focused()
            pg.keyboard.press('Shift+Tab');expect(pg.locator('#pm-no')).to_be_focused()
            pg.keyboard.press('Escape');expect(pg.locator('#bImport')).to_be_focused()
            pg.locator('input[name="bk-mode"][value="plain"]').check()
            pg.locator('#bExportAll').click()
            expect(pg.get_by_role('dialog')).to_be_visible()
            expect(pg.locator('#cm-no')).to_be_focused()
            pg.keyboard.press('Tab');expect(pg.locator('#cm-ok')).to_be_focused()
            pg.keyboard.press('Shift+Tab');expect(pg.locator('#cm-no')).to_be_focused()
            pg.keyboard.press('Escape');expect(pg.locator('#bExportAll')).to_be_focused()
            pg.locator('#bFind').click();expect(pg.locator('#foQ')).to_be_focused()
            pg.locator('#findOv button').last.focus();pg.keyboard.press('Tab')
            expect(pg.locator('#findOv [data-fox]')).to_be_focused()
            pg.keyboard.press('Escape');expect(pg.locator('#bFind')).to_be_focused()
            pg.screenshot(path=os.path.join(OUT,mode+'-sauvegarde.png'))
            check(pg.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'), mode+' sans débordement')
            check(not errors, mode+' sans erreur : '+str(errors))
            ctx.close()
        browser.close()
finally:
    server.terminate()
print('UX OK :',checks,'vérifications ; captures :',OUT)
