# Recette 2.88 — Continuité de séance et finitions tablette

Les 12 améliorations de `docs/AUDIT-2.88.md` sont développées et validées localement. Base 2.87 : `2a88513dc67d162fef35b3ba905a336568c73fb6`. Vérification distante finale : HEAD et origin/main identiques (0/0). Le développement et cette recette ont précédé la demande distincte de commit et de publication.

## Couverture

- **UX288-01 — Résumés lisibles : terminé.** Le tableau conserve son contraste dans l’outil sombre, quel que soit le thème de l’application.
- **UX288-02 — Atelier toujours accessible : terminé.** Atelier, temps et pause restent disponibles après réduction, changement d’espace et rechargement.
- **UX288-03 — Offre choisie volontairement : terminé.** Un nouveau prospect commence sans offre. Le choix affiche le format et le montant avant de préparer le devis.
- **UX288-04 — Mesures explicites : terminé.** Aucune note n’est inventée. Avant et après sont indépendants ; 0 et 5 choisis restent valides.
- **UX288-05 — Rapport provisoire ou préparé : terminé.** Les manques ont un lien direct. Le statut accompagne aussi le document imprimé.
- **UX288-06 — Davantage de place pour saisir : terminé.** Consignes complètes dépliables, raccourcis express et premier groupe de réponses visible en paysage.
- **UX288-07 — Protocoles faciles à retrouver : terminé.** Recherche, famille, durée et compteur ; variantes regroupées et enregistrement vocal rattaché au bon script.
- **UX288-08 — Pause et arrêt sans ambiguïté : terminé.** Nom, temps estimé, état de pause et durée active ; arrêt anticipé distinct d’une fin naturelle.
- **UX288-09 — Dossiers alignés et triables : terminé.** Tri par nom ou modification récente ; suppression dans Actions, avec sa confirmation.
- **UX288-10 — Résultats mieux hiérarchisés : terminé.** Continuer reste prioritaire sur une passation partielle. Échap ferme les menus et restitue le focus.
- **UX288-11 — Concentration pendant l’atelier : terminé.** La navigation se replie en paysage. Elle reste réouvrable, avec préférence mémorisée et aide incident disponible.
- **UX288-12 — Accueil paysage rééquilibré : terminé.** Quatre espaces et une grande image Entreprise ; accès Séance et rappels secondaires compacts.

## Validation

| Suite | Résultat |
|---|---:|
| Architecture et accès | 21 réussis |
| Cotations | 4054 réussis |
| Sauvegarde et import | 55 réussis |
| Boîtes chiffrées | 21 réussis |
| UX tablette 2.88 | 333 réussis |
| Protocoles, rapports et hors ligne 2.88 | 127 réussis |
| Studio et portails | 235 réussis |
| Tablette et accents 2.71 | 405 réussis |
| Confort tablette | 157 réussis |
| En-tête et hors ligne | 479 réussis |
| Espacements | 247 réussis |
| Praticien et administration | 131 réussis |
| Parité native | 25 réussis |
| Migration et caches | 26 réussis |
| Destinataires et supervisés | 158 réussis |
| Espace Entreprise | 206 réussis |
| UX Entreprise | 220 réussis |
| Fiabilité Entreprise | 143 réussis |
| Continuité Entreprise | 129 réussis |
| Parcours généraux | 51 réussis |
| Écrans mobile | 67 réussis |
| Écrans sombres | 67 réussis |
| Écrans bureau | 67 réussis |
| Passations questionnaires | 148 réussis |

Build, TypeScript, syntaxe, fumée et contrôle des versions : réussis. Toutes les suites du contrôle complet ont été exécutées par groupes indépendants ; les scénarios finaux passent. `sh tools/check.sh full` inclut désormais `tools/tablet-288.cjs` et `tools/guided-288.cjs`.

La nouvelle recette tablette couvre 1024×768 et 768×1024 en clair/sombre, 1180×820 et 390×844 en clair. Les suites existantes complètent notamment la couverture à 320 px et du texte agrandi. Captures réelles dans Chrome, profils temporaires et données fictives.

La recette guidée parcourt les 22 protocoles (lancement, texte résolu, pause, arrêt, absence de mesures inventées), le script vocal long de 33 étapes, une fin naturelle pilotée par l’horloge, la stabilité de progression en pause, les notes explicites, la durée active, les rapports préparés/provisoires et un vrai rechargement hors ligne avec reprise à la même étape.

## Données et architecture

- Les anciennes mesures d’imagerie et références commerciales acceptées sont conservées. Les textes des 22 protocoles, les questions et les cotations ne changent pas.
- `EnterpriseResume` réutilise le stockage Entreprise existant ; événement interne vers un composant React, sans nouveau stockage ni mélange avec les accès externes. Les écouteurs et minuteries sont nettoyés.
- Le mode concentration a une préférence distincte de celle de la navigation. Un changement de présentation ne relance pas le chrono.
- Un rapport préparé exige un objectif et des observations dans les sections applicables confirmées, indépendamment du plan de séance. Ce statut ne signifie pas que tous les champs facultatifs sont remplis ; la relecture reste demandée.
- Les secondes du chrono ne sont pas annoncées à chaque seconde aux technologies d’assistance. Pause et reprise restent explicites.
- Aucun ajout de dépendance. Styles regroupés dans `src/ui/styles/tablet-288.css`. Version, bundles et caches reconstruits en 2.88.

## Ajustements pendant la recette

- Correction de la course entre toggle natif et état React des menus de résultats : fermeture Échap et focus désormais stables.
- Palette sombre forcée sur les détails du catalogue et le tableau des mesures, y compris avec thème système clair.
- Conservation de la progression lors d’une pause ; les notes après ne recopient plus celles d’avant.
- Les fixtures commerciales sélectionnent désormais une offre explicitement. Les scénarios historiques déplient les suivis supplémentaires avant une reprise secondaire ; leurs assertions métier restent présentes.
- Une capture de rapport prise pendant l’animation d’entrée a été refaite après stabilisation du rendu.

## Essai et preuves

- Application locale : http://127.0.0.1:4176/.
- Rapport illustré : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.88/validation-visuelle.html`.
- Résultats et logs finaux : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.88/verification.json`, `tablette/resultats.json`, `protocoles/resultats.json` et `logs/`.

## Limites

Chrome aux formats tablette émulés : aucun iPad/Safari physique utilisé. Clavier virtuel iPad, VoiceOver, micro réel et projection physique non validés. Services distants testés avec des fixtures ; aucun paiement, appel IA, écriture Drive ou accès supervisé actif réel. Les tests locaux des destinataires/supervisés passent. Publication demandée ensuite par l’utilisateur sur `main` en version 2.88.

## Ajustement demandé après la recette — accueil simplifié

- Suppression des raccourcis Réglages et sauvegarde et Notice d’utilisation de l’accueil (contenu et sidebar). La roue crantée conserve son lien direct aux réglages.
- Ajout du lien Notice d’utilisation dans la navigation des réglages, visible dès l’ouverture.
- Supervisés placé entre Cabinet et Animation en entreprise : sidebar en paysage ; lien compact dans les cartes en portrait/mobile. Les quatre grandes cartes restent intactes en paysage.
- Captures : `accueil-simplifie/paysage.png`, `portrait.png` et `reglages-mobile.png` dans le dossier de recette. Navigation roue → réglages → notice et ouverture Supervisés vérifiées à 1024×768, 768×1024 et 390×844, sans erreur JavaScript ni débordement mobile.

Contrôles après cet ajustement : build et TypeScript réussis ; 333 contrôles tablette 2.88 et 247 contrôles d’espacement réussis. Journaux `logs/accueil-tablette.log` et `logs/accueil-espacements.log`.

## Publication

Publication de la 2.88 autorisée par l’utilisateur, avec l’accueil simplifié. Avant commit : `git fetch origin`, HEAD et origin/main identiques (0/0), puis contrôle rapide réussi (build, architecture/accès, cotations, sauvegardes, boîtes et fumée).

Le dossier externe `/Users/mazzana/.codex/visualizations/2026/10/24/production-2.88/verification.html` conserve après le push le commit effectivement publié, les statuts GitHub/Cloudflare, la comparaison des fichiers servis et les résultats en ligne, afin de ne pas créer de commit récursif pour son propre identifiant.
