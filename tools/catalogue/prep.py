"""Extrait du code de l'appli les sources des tests et outils pour le générateur du catalogue (tools/catalogue/gen.cjs).
Usage : python3 tools/catalogue/prep.py <dossier de travail>"""
import ast,sys,os,json,re
HERE=os.path.dirname(os.path.abspath(__file__))
SRC=os.path.join(HERE,'..','..','src');sys.path.insert(0,SRC)
CH=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'chunks')
from sources import source
import legal as LG
tree=ast.parse(open(os.path.join(SRC,'build.py'),encoding='utf-8').read())
import html as _html
ns={'source':source,'LG':LG,'re':re,'json':json,'os':os,'_html':_html}
for n in tree.body:
    if isinstance(n,ast.FunctionDef) and n.name in('sup_parts','legal_html'): exec(compile(ast.Module([n],[]),'b','exec'),ns)
    if isinstance(n,ast.Assign) and getattr(n.targets[0],'id','')=='TEST_FILES': exec(compile(ast.Module([n],[]),'b','exec'),ns)
head,files,tail=ns['sup_parts']()
os.makedirs(CH,exist_ok=True)
open(os.path.join(CH,'head.js'),'w').write(head)
json.dump(files,open(os.path.join(CH,'files.json'),'w'),ensure_ascii=False)
open(os.path.join(CH,'guides.js'),'w').write(source('test-guides.js'))
open(os.path.join(CH,'exo.js'),'w').write(source('test-exercices.js'))
extra={}
for f in ['test-licences.js','test-cliniques.js','carnets.js','protocoles-defs.js','protocoles-tcc.js','protocoles.js','respiration.js','emdr.js','imagerie.js','exposition.js','arret.js','recherche.js','parcours.js']:
    try: extra[f]=source(f)
    except Exception as e: print('X',f,e)
# 5.12.146 : fiches courtes envoyables aux athlètes suivis (AT_OUTILS de l'appli praticien)
pa=open(os.path.join(SRC,'portals','administration','legacy','practitioner-access.js'),encoding='utf-8').read()
i=pa.index('var AT_OUTILS=[');j=pa.index('\n  ];',i)
extra['at-outils.js']='var AT_OUTILS='+pa[i+len('var AT_OUTILS='):j]+'\n];'
json.dump(extra,open(os.path.join(CH,'extra.json'),'w'),ensure_ascii=False)
print('sources extraites :',len(files),'fichiers de tests,',len(extra),'outils')
