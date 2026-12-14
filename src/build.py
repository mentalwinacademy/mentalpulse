"""Construit les sorties Cloudflare depuis les composants React et les services de src/.
Usage : python3 src/build.py. VERSION est la source du numéro de publication.
Les sources sont sectorisées ; sources.py conserve les identifiants des paquets.
"""
import os,json, re, sys, hashlib
HERE=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.dirname(HERE)
VERSION = '5.12.215'
from frontend_build import build_frontend
from sources import source
STUDIO_STYLE = source('ui/styles/studio-tokens.css') + '\n' + source('ui/styles/studio.css') + '\n' + source('ui/styles/tablet-271.css') + '\n' + source('ui/styles/tablet-288.css') + '\n' + source('ui/styles/tablet-289.css')
APPLICATION_STYLE = source('ui/styles/application.css') + '\n' + STUDIO_STYLE
open(os.path.join(HERE,'app/version.ts'),'w',encoding='utf-8').write("/** Generated from src/build.py. */\nexport const APP_VERSION = '"+VERSION+"';\n")
UI_ASSETS = build_frontend(ROOT)
TEST_FILES=['pdf.js','vocab.js','tests.js','test-checkup.js','test-forcementale.js','test-habiletes.js','test-habiletesbase.js','test-activite.js','test-cohesion.js','test-entretien.js','test-blessure.js','test-arret-blessure.js','test-apres-blessure.js','test-relationcoach.js','test-relationsport.js','test-coachsport.js','test-coachsport-outils.js','test-athletesuivi.js','test-poids.js','parcours.js','test-stress.js','test-estime.js','test-stai.js','test-projet.js','test-ppi.js','test-confiance.js','test-precompet.js','test-smart.js','test-velo.js','test-questionnaire.js','test-parents.js','test-postcompet.js','test-sommeil.js','test-fatigue.js','test-anxetat.js','test-izof.js','test-routine.js','test-ancre.js','test-discours.js','test-attention.js','test-importconf.js','test-charte.js','test-autoconf.js','test-leviers.js','test-bilanleviers.js','test-decider.js','test-swot.js','test-switch.js','test-modes.js','test-observer.js','test-valeurs.js','test-succes.js','test-organisation.js','test-procrastination.js','test-phobie.js','test-habitude.js','test-situations.js','test-soutien.js','test-pressionclub.js','test-equilibre.js','test-flow.js','test-resilience.js','test-perfectionnisme.js','test-travail.js','test-colere.js','test-plancolere.js','test-apresport.js','test-identite.js','test-debutaccomp.js','test-accompagnement.js','test-legitime.js','test-motivation.js','test-pleineconscience.js','test-humeur.js','test-apsq.js','test-mtq10.js','test-bmss.js','test-notreseance.js','test-ecolediff.js','test-cliniques.js','test-licences.js','respiration.js','emdr.js','imagerie.js','exposition.js','arret.js','carnets.js','reglements.js','planning.js','protocoles-defs.js','protocoles-tcc.js','protocoles.js','recherche.js','conseiller.js','bibliotheque.js','seance.js','qr.js','entreprise.js','test-coachs.js','test-exercices.js','test-guides.js','envoi.js','cartes.js','pointdujour.js','acces.js','profil.js']
idb=source('idb.js')
modules=source('core/messaging/thread.js')+source('dialog.js')+source('newnav.js')+source('ia.js')+source('lock.js')+source('app/theme.js')+source('autosave.js')+source('usage.js')+''.join(source(f) for f in TEST_FILES)
controller=source('app/practitioner-controller.js').replace('/* @sports */',source('core/questionnaires/legacy/sports.js')).replace('/* @practitioner-modules */',modules)
controller=controller.replace('/* @storage */',source('core/storage/practitioner-db.js'))
controller=controller.replace('/* @assessment-data */',source('spaces/athletes/data/assessment.js'))
controller=controller.replace('/* @assessment-calculations */',source('spaces/athletes/domain/assessment.js'))
controller=controller.replace('/* @assessment-results */',source('spaces/athletes/runtime/results.js'))
controller=controller.replace('/* @golf-radar */',source('spaces/athletes/runtime/golf-radar.js'))
controller=controller.replace('/* @backup */',source('core/backup/runtime/controller.js'))
js='<script>\nwindow.ADNReact.mountApplication(document.getElementById("app"));\nif(/^#\/r\//.test(location.hash)){location.replace("/repondre/"+location.hash)}\n'+idb+'\nwindow.__adnMain=function(){\nif(/^#\/r\//.test(location.hash))return;\n'+controller+'};\nADNIDB.boot(window.__adnMain);\n</script>'
ui_tags='<script src="'+UI_ASSETS['praticien']+'"></script>'
out=source('app/practitioner.html').replace('%%VERSION%%',VERSION).replace('%%STYLE%%',APPLICATION_STYLE).replace('%%SCRIPT%%',ui_tags+js)
assert '%%' not in out
out_path=os.path.join(ROOT,'public','index.html')
open(out_path,'w',encoding='utf-8').write(out)
swp=os.path.join(ROOT,'public','sw.js')
sw=open(swp,encoding='utf-8').read()
sw=re.sub(r"const VERSION = '[^']*';","const VERSION = '%s';"%VERSION,sw)
_ui_revision=hashlib.sha256((out+UI_ASSETS['praticien']+UI_ASSETS['respiration']).encode()).hexdigest()[:16]
sw=re.sub(r"const UI_REVISION = '[^']*';","const UI_REVISION = '%s';"%_ui_revision,sw)
# Les illustrations fournies font partie de l'installation hors ligne, même avant leur première visite.
image_dir=os.path.join(ROOT,'public','images')
images=['./images/'+name for name in sorted(os.listdir(image_dir)) if name.endswith('.webp')]
assets=['./','./respi/','./planning/','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./logo-mental-win.png','./silhouettes.webp','./assise.webp','./superv/pdfjs/pdf.min.mjs','./superv/pdfjs/pdf.worker.min.mjs']+images+['./'+UI_ASSETS['praticien'],'./'+UI_ASSETS['respiration']]
sw=re.sub(r'const ASSETS = \[.*?\];','const ASSETS = '+json.dumps(assets)+';',sw)
open(swp,'w',encoding='utf-8').write(sw)
# ---- page autonome de respiration guidee (lien partage a la personne) : aucune donnee ni ecran de l'appli
resp=source('dialog.js')+source('respiration.js')
assert '</script' not in resp
page=('<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
 '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#0f1a24"><link rel="icon" href="../icon-192.png"><link rel="apple-touch-icon" href="../apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Respiration"><title>Respiration guid\u00e9e</title>'
 '<script>try{var o=location.origin,m={name:"Respiration guid\u00e9e",short_name:"Respiration",start_url:location.href,scope:o+"/respi/",display:"standalone",background_color:"#0f1a24",theme_color:"#0f1a24",icons:[{src:o+"/icon-192.png",sizes:"192x192",type:"image/png"},{src:o+"/icon-512.png",sizes:"512x512",type:"image/png"}]},l=document.createElement("link");l.rel="manifest";l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:"application/manifest+json"}));document.head.appendChild(l)}catch(e){}</script>'
 '<style>html,body{margin:0;background:#0f1a24;color:#e9eef2;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}</style><style>'+STUDIO_STYLE+'</style></head><body>'
 '<noscript><p style="padding:20px">Cette page demande JavaScript.</p></noscript>'
 '<script src="../'+UI_ASSETS['respiration']+'"></script><script>window.RESP_STANDALONE=1;</script><script>\n'+resp+'\n</script></body></html>\n')
os.makedirs(os.path.join(ROOT,'public','respi'),exist_ok=True)
open(os.path.join(ROOT,'public','respi','index.html'),'w',encoding='utf-8').write(page)

# ---- page autonome « Ma semaine » (5.12.72) : planning hebdomadaire dans le lien (#1z...), aucune donnee envoyee au serveur
_plan_js=source('coaching-tools/planning/page.js')
assert '</script' not in _plan_js
_plan_css=("html,body{margin:0;background:#f2f5f8;color:#12202e;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}"
 "#app{max-width:1100px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 40px}h1{margin:0;font-size:24px}.sub{margin:4px 0 14px;color:#51606f}"
 ".tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.tabs button,.acts button{min-height:44px;border:1px solid #c9d3de;border-radius:10px;background:#fff;color:inherit;font:inherit;font-weight:600;padding:0 14px;cursor:pointer}"
 ".tabs button.on{background:#256a9c;border-color:#256a9c;color:#fff}.legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;margin:0 0 14px;color:#3b4a59}.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}"
 ".week{display:grid;gap:10px;grid-template-columns:1fr}@media(min-width:900px){.week{grid-template-columns:repeat(7,1fr)}}"
 ".day{background:#fff;border:1px solid #dde4ec;border-radius:12px;padding:10px 12px}.day.today{border-color:#256a9c;box-shadow:0 0 0 2px #256a9c33}.day h2{margin:0 0 8px;font-size:16px}.day h2 small{font-weight:600;font-size:12px;color:#256a9c}"
 ".day ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.sl{border-left:4px solid;padding:2px 0 2px 8px;display:grid;gap:1px}.hr{font-weight:700;font-size:14px}.kd{font-size:12px;font-weight:700}.tx{font-size:13px;color:#2b3a49;overflow-wrap:anywhere}.none{margin:0;color:#7a8794;font-size:13px}"
 ".acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.note{font-size:13px;color:#51606f}.err{padding:20px}"
 "@media(prefers-color-scheme:dark){html,body{background:#0f1a24;color:#e9eef2}.day,.tabs button,.acts button{background:#16232f;border-color:#2c4156}.sub,.legend,.note{color:#a9b7c4}.tx{color:#cfd9e2}}"
 "@media print{html,body{background:#fff;color:#000}.acts,.note,.tabs button:not(.on){display:none}.week{grid-template-columns:repeat(4,1fr)}.day{break-inside:avoid}}")
_plan_page=('<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
 '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#256a9c"><link rel="icon" href="../icon-192.png"><link rel="apple-touch-icon" href="../apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Ma semaine"><title>Ma semaine</title>'
 '<style>'+_plan_css+'</style></head><body><noscript><p style="padding:20px">Cette page demande JavaScript.</p></noscript><div id="app"></div><script>\n'+_plan_js+'\n</script></body></html>\n')
os.makedirs(os.path.join(ROOT,'public','planning'),exist_ok=True)
open(os.path.join(ROOT,'public','planning','index.html'),'w',encoding='utf-8').write(_plan_page)

# ---- textes juridiques (src/legal.py) : ecran d'acceptation des supervises + pages publiques /cgu/ et /confidentialite/
import html as _html
sys.path.insert(0,HERE)
import legal as LG
def legal_html(paras):
    out=[];ul=False
    for p in paras:
        li=p.startswith('- ');t=_html.escape(p[2:] if li else p,quote=False)
        t=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t)
        if li and not ul: out.append('<ul style="margin:6px 0 6px 20px;padding:0">');ul=True
        if not li and ul: out.append('</ul>');ul=False
        out.append('<li>'+t+'</li>' if li else '<p style="margin:0 0 8px">'+t+'</p>')
    if ul: out.append('</ul>')
    return ''.join(out)
def legal_page(dirname,title,items,other,ver=None):
    body=''.join('<h2>'+_html.escape(t)+'</h2>'+legal_html(ps) for t,ps in items)
    page=('<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+_html.escape(title)+' - ADN Win</title>'
      '<style>:root{color-scheme:light dark;--bg:#fff;--fg:#1d2733;--mut:#5c6b7a;--ln:#d5dce4}@media(prefers-color-scheme:dark){:root{--bg:#12181f;--fg:#e6ebf0;--mut:#9aa7b5;--ln:#2a3541}}'
      'body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}main{max-width:760px;margin:0 auto;padding:24px 16px 56px}'
      'h1{font-size:1.5rem;margin:0 0 4px}h2{font-size:1.05rem;margin:24px 0 6px;padding-top:12px;border-top:1px solid var(--ln)}.mut{color:var(--mut);font-size:.9rem}a{color:inherit}</style><style>'+STUDIO_STYLE+'</style></head><body><main>'
      '<h1>'+_html.escape(title)+'</h1><p class="mut">ADN Win, Mental Win. Dernière mise à jour : '+LG.DATE+'. Version : '+(ver or LG.VERSION)+'.</p>'+body+
      '<p class="mut" style="margin-top:28px"><a href="'+other[0]+'">'+_html.escape(other[1])+'</a></p></main></body></html>')
    d=os.path.join(ROOT,'public',dirname);os.makedirs(d,exist_ok=True)
    open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(page)
legal_page('cgu',"Conditions générales d'utilisation et d'abonnement",LG.CGU,('/confidentialite/','Politique de confidentialité'))
legal_page('confidentialite','Politique de confidentialité',LG.CONF,('/cgu/',"Conditions générales d'utilisation et d'abonnement"))
legal_page('cgu-mineur',"Conditions d'utilisation et d'abonnement : offre athlète (mineur)",LG.CGU_MIN,('/confidentialite/','Politique de confidentialité'),LG.VERSION_MIN)
legal_page('cgu-athlete',"Conditions d'utilisation et d'abonnement : offre athlète",LG.CGU_ATH,('/confidentialite/','Politique de confidentialité'),LG.VERSION_ATH)
def _co_static(items):
    rep={'{{COACH_NOM}}':"le coach qui te suit (son nom)",'{{COACH_ADR}}':"son adresse",'{{COACH_SIRET}}':"son numéro SIRET",'{{COACH_MAIL}}':"son e-mail",'{{COACH_MED}}':"désigné par le coach (indiqué dans l'application)"}
    out=[]
    for t,ps in items:
        q=[]
        for p in ps:
            for k,v in rep.items(): p=p.replace(k,v)
            q.append(p)
        out.append((t,q))
    return out
legal_page('cgu-coach-athlete',"Conditions d'utilisation : espace de suivi d'un coach (athlète majeur)",_co_static(LG.CGU_COACH),('/confidentialite/','Politique de confidentialité'),LG.VERSION_COACH)
legal_page('cgu-coach-mineur',"Conditions d'utilisation : espace de suivi d'un coach (athlète mineur)",_co_static(LG.CGU_COACH_MIN),('/confidentialite/','Politique de confidentialité'),LG.VERSION_COACH_MIN)
legal_page('cgu-parent',"Conditions d'utilisation : espace parent",LG.CGU_PAR,('/confidentialite/','Politique de confidentialité'),LG.VERSION_PAR)
# ---- paquets des outils des supervises (servis par functions/api/sup, apres controle de l'acces) : moteur et tests de l'appli + ecrans de superv.js
def sup_parts():
    il=source('idb.js').split('\n')
    a0=next(k for k,l in enumerate(il) if l.startswith('window.adnSave=function'));a1=next(k for k in range(a0,len(il)) if il[k]=='};')
    head="var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};\n"
    head+="function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;').replace(/\\n/g,'<br>')}\nvar store={};\n"
    head+=source('core/questionnaires/legacy/sports.js')+'\n'+source('superv-shim.js')+'\n'+'\n'.join(il[a0:a1+1])+'\n'
    files=[]
    for f in TEST_FILES:
        code=source(f) if (f in ('pdf.js','vocab.js','tests.js','parcours.js') or f.startswith('test-')) else None
        if code is None: continue
        if f in ('pdf.js','vocab.js','tests.js'): head+='\n/* '+f+' */\n'+code
        elif f=='test-coachsport.js':
            # un fichier par questionnaire (verrou reel cote serveur) : preambule commun + un bloc « S<n> » + fermeture
            parts=re.split(r'(?m)^(?=    /\* ---------- S\d)',code);pre=parts[0]
            for k,blk in enumerate(parts[1:]):
                if k==len(parts)-2: blk=blk[:blk.rindex('  })();')]
                tid=re.search(r"coachTest\(\{id:'(\w+)'",blk).group(1)
                files.append(('test-coachsport-'+tid+'.js','\n/* test-coachsport-'+tid+'.js */\n'+pre+blk+'  })();\n'))
        elif f=='test-coachsport-outils.js':
            # une fiche par fichier : chaque morceau ajoute sa fiche a TM_CSOUTILS
            i0=code.index('var TM_CSOUTILS=[')+len('var TM_CSOUTILS=[');i1=code.rindex('  ];')
            for blk in re.split(r'(?m)^(?=    ,?\{id:\x27)',code[i0:i1])[1:]:
                oid=re.search(r"\{id:'(\w+)'",blk).group(1)
                files.append(('test-coachsport-outil-'+oid+'.js',"\nvar TM_CSOUTILS=(typeof TM_CSOUTILS!=='undefined'?TM_CSOUTILS:[]);TM_CSOUTILS.push("+blk.strip().lstrip(',').rstrip(',')+");\n"))
        elif f=='test-relationsport.js': files.append(('test-coachsport-relation.js','\n/* '+f+' */\n'+code))
        elif f not in ('test-guides.js','test-exercices.js'): files.append((f,'\n/* '+f+' */\n'+code))
    _env0=source('envoi.js')
    _helpers=_env0[_env0.index("  var ENV_API="):_env0.index('  function envLink(')]+_env0[_env0.index("  /* Filtre d'un dépôt reçu"):_env0.index('  window.envSession=envSession;')]
    tail=_helpers+'\n'+source('pointdujour.js')+'\n'+source('superv.js')+'\nsupStart();\n'
    tail=tail.replace("/*LEGAL_VER_MIN*/",LG.VERSION_MIN).replace("/*LEGAL_CGU_MIN*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU_MIN],ensure_ascii=False)).replace("/*LEGAL_VER_ATH*/",LG.VERSION_ATH).replace("/*LEGAL_CGU_ATH*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU_ATH],ensure_ascii=False))
    tail=tail.replace("/*LEGAL_VER_CO*/",LG.VERSION_COACH).replace("/*LEGAL_VER_COM*/",LG.VERSION_COACH_MIN).replace("/*LEGAL_CGU_CO*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU_COACH],ensure_ascii=False)).replace("/*LEGAL_CGU_COM*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU_COACH_MIN],ensure_ascii=False))
    tail=tail.replace("/*LEGAL_VER_PAR*/",LG.VERSION_PAR).replace("/*LEGAL_CGU_PAR*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU_PAR],ensure_ascii=False))
    tail=tail.replace("/*LEGAL_VER*/",LG.VERSION).replace("/*LEGAL_CGU*/[]",json.dumps([[t,legal_html(ps)] for t,ps in LG.CGU],ensure_ascii=False))
    return head,files,tail
def sup_map(head,files):
    import tempfile,subprocess
    d=tempfile.mkdtemp()
    open(os.path.join(d,'head.js'),'w',encoding='utf-8').write(head)
    open(os.path.join(d,'files.json'),'w',encoding='utf-8').write(json.dumps(files,ensure_ascii=False))
    open(os.path.join(d,'guides.js'),'w',encoding='utf-8').write(source('test-guides.js'))
    open(os.path.join(d,'exo.js'),'w',encoding='utf-8').write(source('test-exercices.js'))
    r=subprocess.run(['node',os.path.join(ROOT,'tools','supmap.js'),d],capture_output=True,text=True)
    assert r.returncode==0,('supmap.js : '+r.stderr[:600])
    return json.loads(r.stdout)
sup_css=APPLICATION_STYLE+'\n'+source('ui/styles/supervise-desktop.css')+'\n.ia-only{display:none!important}\n#tm-md,#tm-mds,#tm-dos,#tm-bil,#cr-html{display:none!important}\n#sup-app.sup-cs a[href$="/exercices"]{display:none!important}\n#sup-app.sup-at [data-rtab="prat"],#sup-app.sup-at [data-pane="prat"],#sup-app.sup-at [data-rtab="lec"],#sup-app.sup-at [data-pane="lec"]{display:none!important}\n#sup-app{max-width:760px;margin:0 auto;padding:16px 16px 40px}\n.sup-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}\n.sup-sub{display:block;font-size:13px;color:var(--muted)}\n.tm-art{display:none}\n.sup-foot{margin-top:24px;font-size:13px;color:var(--muted)}\n'
os.makedirs(os.path.join(ROOT,'functions','_lib'),exist_ok=True)
_h,_f,_t=sup_parts();_m=sup_map(_h,_f)
if os.environ.get('SUPPROPS'): open(os.environ['SUPPROPS'],'w').write(json.dumps(_m.get('props'),ensure_ascii=False))
# Server packages contain one questionnaire per chunk, even for shared source groups.
_server_files=[]
for _name,_code in _f:
    if _name in _m['chunks']:
        for _chunk in _m['chunks'][_name]:
            _server_files.append({'f':_name[:-3]+'-'+_chunk['id']+'.js','ids':[_chunk['id']],'c':_chunk['code']})
    else:
        _server_files.append({'f':_name,'ids':_m['files'][_name],'c':_code})
for _n,_i in list(_m['files'].items()):
    if _n.startswith('test-coachsport-outil-'):
        for _file in _server_files:
            if _file['f']==_n: _file['ids']=['outil'+_n[len('test-coachsport-outil-'):-3]]
# Respiration guidee : servie avec le niveau complet seulement (garde dans bundleFor), toutes offres.
_server_files.append({'f':'respiration.js','ids':[],'c':'\n/* respiration.js */\n'+source('respiration.js')+'\n'})
# Carnet de suivi hebdomadaire (5.12.31) : moteur des carnets, servi au niveau complet des offres coach mental et coach sportif si l'outil « outilsuivi » est ouvert (garde dans bundleFor).
_server_files.append({'f':'carnets.js','ids':[],'c':'\n/* carnets.js */\n'+source('carnets.js')+'\n'})
# Fiches courtes (5.12.183) : extraites de practitioner-access.js (source unique AT_OUTILS) et servies aux coachs qui ouvrent un suivi en ligne (garde dans bundleFor).
_pa=source('acces.js'); _a=_pa.index('  var AT_OUTILS=['); _b=_pa.index('\n  ];',_a)+5
_server_files.append({'f':'fiches.js','ids':[],'c':'\n/* fiches.js */\nwindow.AT_OUTILS='+_pa[_a+len('  var AT_OUTILS='):_b-1].rstrip().rstrip(';')+';\n'})
# Planning (5.12.195) : éditeur de plans de semaine, servi aux coachs qui ouvrent un suivi en ligne à leurs athlètes (garde dans bundleFor) ; données rangées par athlète (window.planStore).
_server_files.append({'f':'planning.js','ids':[],'c':'\n/* planning.js */\n'+source('coaching-tools/planning/legacy/controller.js')+'\n'})
# Fil de messages (5.12.199) : servi aux athlètes et parents (niveau complet) et aux coachs qui ouvrent un suivi en ligne (garde dans bundleFor).
_server_files.append({'f':'thread.js','ids':[],'c':'\n/* thread.js */\n'+source('core/messaging/thread.js')+'\n'})
# Cartes de la semaine (5.12.102) : servies a l'athlete suivi seulement quand Darius les a activees (af.w, garde dans bundleFor).
_server_files.append({'f':'cartes.js','ids':[],'c':'\n/* cartes.js */\n'+source('cartes.js')+'\n'})
assert '</script' not in _h+''.join(c for _,c in _f)+_t
open(os.path.join(ROOT,'functions','_lib','sup-bundle.js'),'w',encoding='utf-8').write(
 '/* GENERE par src/build.py (et tools/supmap.js) : ne pas modifier. Paquets des outils des supervises (voir functions/api/sup/[op].js) : le serveur assemble HEAD + les fichiers des seuls tests autorises + guides / exercices de ces tests + TAIL. */\n'
 'export const HEAD = '+json.dumps('(function(){\n'+_h,ensure_ascii=False)+';\n'
 'export const FILES = '+json.dumps(_server_files,ensure_ascii=False)+';\n'
 'export const GUIDES = '+json.dumps({k:json.dumps(v,ensure_ascii=False) for k,v in _m['guides'].items()},ensure_ascii=False)+';\n'
 'export const EXO = '+json.dumps({k:json.dumps(v,ensure_ascii=False) for k,v in _m['exo'].items()},ensure_ascii=False)+';\n'
 'export const CATALOGUE = '+json.dumps(_m['catalogue'],ensure_ascii=False)+';\n'
 'export const TAIL = '+json.dumps(_t+'})();',ensure_ascii=False)+';\n'
 'export const CSS = '+json.dumps(sup_css,ensure_ascii=False)+';\n')
print('public/index.html',len(out),'- version',VERSION)

# Page destinataire : moteur partagé, stockage séparé et aucune navigation praticien.
_env=source('envoi.js')
_crypto=_env[_env.index("  var ENV_API="):_env.index('  function envLink(')]
_anon=_env[_env.index('  var M3='):_env.index('  var envBusy=')]
_rec=source('recipient.js')
_h_rec=_h.replace('src="silhouettes.webp"','src="/silhouettes.webp"')
_rec_js=idb+'\n(function(){\n'+_h_rec+'\n'+''.join(c for f,c in _f if not f.startswith('test-coachsport-outil-'))+'\n'+_crypto+'\n'+_anon+'\n'+source('carnets.js')+'\n'+source('pointdujour.js')+'\n'+_rec+'\n})();'
assert '</script' not in _rec_js
_rec_css=sup_css+'\nbody{display:block;padding:0;margin:0}#recipient-shell{max-width:760px;margin:auto;padding:16px 16px 40px}#recipient-shell header{padding:8px 0 20px}#recipient{min-width:0}.tm-art{display:none}:root{--appbar-offset:0px}input[aria-invalid=true]{outline:2px solid var(--bad,#b3261e)}'
_rec_html='<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>Répondre — ADN Win</title><link rel="icon" href="/icon-192.png"><style>'+_rec_css+'</style></head><body><input type="hidden" id="f-sport"><main id="recipient-shell"><header><img src="/logo-mental-win.png" alt="Mental Win Academy" width="93" height="60" style="display:block;margin:0 0 10px"><b>ADN Win</b><span class="sup-sub">Ton questionnaire · Mental Win · '+VERSION+'</span></header><div id="recipient"></div><noscript>Active JavaScript pour répondre à ce questionnaire.</noscript></main><script src="/'+UI_ASSETS['client']+'"></script><script>'+_rec_js+'</script></body></html>'
os.makedirs(os.path.join(ROOT,'public','repondre'),exist_ok=True)
open(os.path.join(ROOT,'public','repondre','index.html'),'w',encoding='utf-8').write(_rec_html)
_rec_sw="""/* Généré par src/build.py : cache du formulaire seul, jamais des réponses API. */
const CACHE='adn-recipient-%%VERSION%%-%%CLIENT_REVISION%%';
const ASSETS=['./','/%%CLIENT_ASSET%%'];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers})}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{for(const asset of ASSETS){const r=await clean(await fetch(asset,{cache:'reload'}));if(!r.ok)throw new Error('Formulaire indisponible');await c.put(asset,r)}await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('adn-recipient-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const page=u.pathname===new URL('./',self.registration.scope).pathname&&e.request.mode==='navigate',asset=ASSETS.includes(u.pathname);if(e.request.method!=='GET'||u.origin!==location.origin||(!page&&!asset))return;const key=page?'./':u.pathname;e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(key);if(hit)return hit;return clean(await fetch(e.request))}))});
""".replace('%%VERSION%%',VERSION).replace('%%CLIENT_ASSET%%',UI_ASSETS['client']).replace('%%CLIENT_REVISION%%',hashlib.sha256(_rec_html.encode()).hexdigest()[:16])
open(os.path.join(ROOT,'public','repondre','sw.js'),'w',encoding='utf-8').write(_rec_sw)

# Entrées externes : aucun paquet praticien dans ces pages.
_sup_boot=source('portals/coach-supervise/boot.html').replace('%%COACH_ASSET%%',UI_ASSETS['coach']).replace('%%RESP_ASSET%%',UI_ASSETS['respiration']).replace('</head>', '<style>'+STUDIO_STYLE+'</style></head>')
open(os.path.join(ROOT,'public','superv','index.html'),'w',encoding='utf-8').write(_sup_boot)
open(os.path.join(ROOT,'public','superv','manifest.webmanifest'),'w',encoding='utf-8').write(json.dumps({"id":"/superv/","name":"Mon accompagnement - Mental Win","short_name":"Accompagnement","description":"Espace du coach accompagné : trame, tests, documents et outils.","lang":"fr","start_url":"/superv/","scope":"/superv/","display":"standalone","background_color":"#ffffff","theme_color":"#1f4a6b","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"/icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=2))
_admin=source('portals/administration/index.html').replace('%%ADMIN_ASSET%%',UI_ASSETS['administration']).replace('</head>', '<style>'+STUDIO_STYLE+'</style></head>')
os.makedirs(os.path.join(ROOT,'public','admin'),exist_ok=True)
open(os.path.join(ROOT,'public','admin','index.html'),'w',encoding='utf-8').write(_admin)
