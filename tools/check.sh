#!/bin/sh
# Contrôle avant mise en ligne : build, dérive des fichiers générés, syntaxe, version, tests de cotation, fumée Playwright.
# Usage : sh tools/check.sh [full]
#   Sans argument : le contrôle rapide (Playwright lancé si installé).
#   full         : tous les écrans (mobile / sombre / bureau) et tous les tests, durée variable selon la machine.
#   CI=1         : la dérive de public/ et de functions/_lib/sup-bundle.js devient une erreur (utilisé par GitHub Actions).
set -e
cd "$(dirname "$0")/.."
python3 src/build.py
node node_modules/tsx/dist/cli.mjs --test tools/architecture.test.ts tools/access-api.test.ts tools/questionnaire-packages.test.ts

for f in src/*.js functions/api/*.js functions/api/*/*.js functions/_lib/*.js; do
  node --input-type=module --check < "$f" >/dev/null 2>&1 || node --check "$f"
done

python3 - <<'PY'
import glob, re, subprocess, sys
# Python des outils et du build
for f in glob.glob('src/*.py') + glob.glob('tools/*.py'):
    compile(open(f, encoding='utf-8').read(), f, 'exec')
# Les modules déplacés dans les espaces/portails restent inclus dans le contrôle.
for f in glob.glob('src/**/*.js', recursive=True):
    subprocess.run(['node', '--input-type=module', '--check'], input=open(f, encoding='utf-8').read(), text=True, check=True)
# construit le script assemblé et vérifie qu'il est syntaxiquement valide
for page in ('public/index.html', 'public/repondre/index.html', 'public/superv/index.html', 'public/admin/index.html'):
    h = open(page, encoding='utf-8').read()
    js = '\n'.join(re.findall(r'<script[^>]*>(.*?)</script>', h, re.S))
    open('/tmp/_adn_check.js', 'w', encoding='utf-8').write(js)
    subprocess.check_call(['node', '--check', '/tmp/_adn_check.js'])
subprocess.check_call(['node', '--check', 'public/repondre/sw.js'])
# une seule source de version, reportée dans sw.js et dans la page
v = re.search(r"VERSION = '([^']+)'", open('src/build.py', encoding='utf-8').read()).group(1)
for f in ('public/sw.js', 'public/index.html', 'public/repondre/index.html'):
    assert v in open(f, encoding='utf-8').read(), 'VERSION %s absente de %s' % (v, f)
assert '<meta name="application-version" content="'+v+'"/>' in open('public/index.html', encoding='utf-8').read(), 'Version du document praticien absente'
print('version', v)
PY

# Les fichiers générés sont publiés tels quels : ils doivent être commités à jour.
if [ -n "$CI" ]; then
  git diff --exit-code -- public functions/_lib/sup-bundle.js >/dev/null 2>&1 || {
    echo "ECHEC : public/ ou functions/_lib/sup-bundle.js diffère des sources. Lance le build et commit les fichiers générés." >&2
    git diff --stat -- public functions/_lib/sup-bundle.js >&2
    exit 1
  }
else
  git diff --quiet -- public functions/_lib/sup-bundle.js || echo "Attention : public/ ou sup-bundle.js a changé par rapport au dernier commit (normal avant commit)."
fi

node tools/scoring.test.js
node tools/backup.test.js
node tools/box.test.js
node tools/consistency.test.js
node --test tools/stripe.test.js
node --test tools/pdj-signals.test.js

if python3 -c "import playwright" >/dev/null 2>&1; then
  python3 tools/smoke.py
  if [ "$1" = "full" ]; then
    node tools/tablet-289.cjs
    node tools/guided-288.cjs
    node tools/tablet-288.cjs
    node tools/tablet-271.cjs
    node tools/studio-design.cjs
    node tools/tablet-ux.cjs
    node tools/native-parity.cjs
    node tools/migration-ux.cjs
    node tools/recipient-ux.cjs
    node tools/ux-qol.cjs
    node tools/pdj-ux.cjs
    node tools/pdj-coach-ux.cjs
    node tools/coach-nav-ux.cjs
    node tools/praticien-nav-ux.cjs
    node tools/layout-rhythm.cjs
    node tools/production-ui.cjs
    node tools/vault-ux.cjs
    node tools/practitioner-ux.cjs
    node tools/header-ux.cjs
    node tools/spacing-ux.cjs
    node tools/todo-ux.cjs
    node tools/enterprise-space.cjs
    node tools/enterprise-ux.cjs
    node tools/enterprise-reliability.cjs
    node tools/enterprise-continuity.cjs
    python3 tools/ux.py
    python3 tools/screens.py mobile
    python3 tools/screens.py dark
    python3 tools/screens.py desktop
    python3 tools/alltests.py
  fi
else
  echo "Playwright absent : fumée et écrans non lancés (pip install -r tools/requirements.txt && python3 -m playwright install chromium)."
fi

echo "Contrôle terminé."
