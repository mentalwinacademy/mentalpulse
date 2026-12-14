"""Compile les interfaces indépendamment du répertoire public de publication."""
import hashlib
import json
import os
import pathlib
import shutil
import subprocess


def build_frontend(root):
    root = pathlib.Path(root)
    vite = root / 'node_modules/vite/bin/vite.js'
    if not vite.exists():
        raise RuntimeError('Dépendances frontend absentes : exécuter npm ci à la racine.')
    subprocess.run(['node', str(root / 'node_modules/typescript/bin/tsc'), '--noEmit'], cwd=root, check=True)
    target = root / 'public/assets'
    target.mkdir(exist_ok=True)
    assets = {}
    for name in ('praticien', 'client', 'coach', 'administration', 'respiration'):
        subprocess.run(['node', str(vite), 'build'], cwd=root, env={**os.environ, 'ADN_UI_ENTRY': name}, check=True)
        folder = root / '.build/ui' / name
        manifest = json.loads((folder / '.vite/manifest.json').read_text())
        entry = manifest['src/entries/' + name + '.tsx']['file']
        compiled = folder / entry
        digest = hashlib.sha256(compiled.read_bytes()).hexdigest()[:16]
        filename = name + '-' + digest + '.js'
        for old in target.glob(name + '-*.js'):
            if old.name != filename:
                old.unlink()
        shutil.copyfile(compiled, target / filename)
        assets[name] = 'assets/' + filename
    return assets
