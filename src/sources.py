"""Identifiants de modules conservés pour les paquets et fixtures historiques.
Les chemins physiques expriment désormais leur responsabilité.
"""
from pathlib import Path
HERE = Path(__file__).resolve().parent
PATHS = {'tests.js': 'core/questionnaires/legacy/engine.js', 'superv-shim.js': 'core/questionnaires/legacy/external-context.js', 'recipient.js': 'portals/client/legacy/controller.js', 'superv.js': 'portals/coach-supervise/legacy/controller.js', 'acces.js': 'portals/administration/legacy/practitioner-access.js', 'respiration.js': 'coaching-tools/respiration/legacy/controller.js', 'emdr.js': 'coaching-tools/emdr/legacy/controller.js', 'imagerie.js': 'coaching-tools/imagerie/legacy/controller.js', 'exposition.js': 'coaching-tools/exposition/legacy/controller.js', 'arret.js': 'coaching-tools/arret/legacy/controller.js', 'carnets.js': 'coaching-tools/carnets/legacy/controller.js', 'reglements.js': 'coaching-tools/reglements/legacy/controller.js', 'planning.js': 'coaching-tools/planning/legacy/controller.js', 'protocoles.js': 'coaching-tools/protocoles/legacy/controller.js', 'protocoles-defs.js': 'coaching-tools/protocoles/legacy/definitions.js', 'protocoles-tcc.js': 'coaching-tools/protocoles/legacy/definitions-tcc.js', 'recherche.js': 'coaching-tools/recherche/legacy/controller.js', 'conseiller.js': 'coaching-tools/conseiller/legacy/controller.js', 'bibliotheque.js': 'coaching-tools/bibliotheque/legacy/controller.js', 'seance.js': 'coaching-tools/seance/legacy/controller.js', 'pdf.js': 'core/documents/legacy/pdf.js', 'envoi.js': 'core/messaging/legacy/links.js', 'ia.js': 'core/ai/legacy/assistant.js'}

PATHS.update({'newnav.js': 'app/navigation/controller.js', 'profil.js': 'spaces/athletes/runtime/profile.js', 'idb.js': 'core/storage/indexed-db.js', 'autosave.js': 'core/backup/runtime/automatic.js', 'lock.js': 'app/lock.js', 'usage.js': 'app/usage.js', 'dialog.js': 'ui/dialog.js', 'vocab.js': 'core/questionnaires/vocabulary.js', 'parcours.js': 'coaching-tools/courses.js', 'qr.js': 'core/documents/qr.js', 'cartes.js': 'coaching-tools/cartes/legacy/cartes.js', 'pointdujour.js': 'coaching-tools/suivi/pointdujour.js'})

def source_path(name):
    relative = 'coaching-tools/questionnaires/' + name if name.startswith('test-') else PATHS.get(name, name)
    return HERE / relative

def source(name):
    return source_path(name).read_text(encoding='utf-8')
