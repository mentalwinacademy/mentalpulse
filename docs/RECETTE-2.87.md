# Publication 2.87 — refonte tablette et intégration de la 2.86

La demande initiale de publication 2.71 a rencontré une version déjà utilisée : le distant contenait 16 nouveaux commits, jusqu’à la 2.86 (`684eb6e`). L’utilisateur a choisi explicitement de publier la refonte en **2.87**.

## Intégration

- Sauvegarde locale du travail, puis `git pull --ff-only` et réapplication des changements UX271.
- Les outils Imagerie/EMDR, les parcours, le vocabulaire et les nouveaux questionnaires restent identiques à la 2.86 ; seul le socle visuel commun s’y applique.
- Le build conserve la liste des nouveaux questionnaires du distant et ajoute le style tablette/accents. Les sorties HTML, bundles et caches sont reconstruits depuis ces sources.
- Les 13 améliorations et leurs critères initiaux sont décrits dans `docs/RECETTE-2.71.md`. Le nom de cette recette et de `tools/tablet-271.cjs` reste celui du chantier ; le numéro publié est 2.87.
- La notice de la refonte est publiée en 2.87 et les anciens liens de rubrique sont conservés.

## Validation avant publication

- Build, TypeScript, syntaxe et fumée : réussis.
- Architecture et accès : 21 contrôles réussis.
- Cotations : 4 054 réussies ; sauvegardes/imports : 55 ; boîtes chiffrées : 21.
- Refonte tablette, accents, thèmes système/explicites, navigation et conservation : 405 contrôles réussis après attente explicite du changement de personne dans la recette.
- Destinataires et supervisés : 158 contrôles réussis.
- En-tête et hors ligne : 479 ; praticien/administration : 131 ; parité native : 25 ; migration/caches : 26.
- Parcours généraux : 51 ; écrans mobile : 67.
- Outils récemment ajoutés : 30 contrôles de démarrage, pause, arrêt, absence de jetons de vocabulaire bruts et conservation du retrait DTMA.
- Passations complètes : 148 questionnaires réussis.

Une première recette intermédiaire cherchait la notice 2.86 alors que le numéro définitif était en cours de choix. Elle a été relancée avec la notice et le cache 2.87 : contrôle praticien réussi. Les suites complètes de la refonte, antérieures à l’intégration, sont détaillées dans la recette initiale ; les contrôles d’intégration ci-dessus ont été rejoués sur les sources fusionnées.

## Vérification Cloudflare

Le rapport local `production-2.87/verification.html` conserve le commit publié, le statut Cloudflare/GitHub, la comparaison des fichiers servis avec les fichiers du commit et les résultats des parcours en ligne. Les tests en ligne utilisent des profils temporaires et des données fictives ; les boîtes temporaires sont supprimées et leur suppression vérifiée.

Limites : Chrome tablette émulée, sans iPad/Safari/VoiceOver physique. Aucun accès supervisé actif réel disponible ; protections d’accès et lien inconnu vérifiés. Paiement, IA et Drive réels non exercés. Les protocoles sont vérifiés au niveau de l’interface, pas de leur efficacité.
