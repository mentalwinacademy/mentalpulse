#!/bin/sh
# Régénère le catalogue des outils ADN Win (un fichier Markdown par outil + 00-index.md) depuis le code de l'appli.
# Usage : sh tools/catalogue/run.sh <dossier de sortie> [dossier du catalogue précédent]
# Le dossier de sortie est vidé puis rempli ; copier ensuite les fichiers dans le Drive (« L pour Skills / skills »)
# en remplaçant les fichiers existants (mêmes noms : les identifiants Drive ne changent pas).
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=${1:?dossier de sortie}
PREV=${2:-}
VER=$(sed -n "s/^VERSION = '\(.*\)'/\1/p" "$HERE/../../src/build.py")
WORK=$(mktemp -d)
python3 "$HERE/prep.py" "$WORK"
CATALOGUE_CHUNKS="$WORK" node "$HERE/gen.cjs" "$OUT" "$VER" "$PREV"
rm -rf "$WORK"
