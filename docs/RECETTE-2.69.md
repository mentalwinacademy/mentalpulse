# Recette 2.69 — confort tablette après migration React

Travail du 24 octobre 2026, réalisé à partir des 12 propositions de [l’audit UX 2.65](AUDIT-UX-2.65.md). Le dépôt a été actualisé avant modification par un pull en avance rapide jusqu’à `cfe5737` (2.68). La version **2.69** a été explicitement choisie par l’utilisateur, la 2.65 étant déjà utilisée par l’imagerie. Les ajouts Imagerie et EMDR des versions 2.65 à 2.68 sont conservés.

## Les 12 améliorations réalisées

| Nº | Changement livré | Vérification principale |
|---|---|---|
| 01 | Navigation latérale repliable avec bouton « Pages », préférence mémorisée et suppression du doublon Bilan / Tests / Documents dans le rail. | 980 px de zone de travail à 1024 px ; clavier, Échap et rotation. |
| 02 | Cibles tactiles de 44 px minimum sur les commandes ciblées ; import natif et checklist Entreprise de 48 px. | Mesures des zones cliquables, première installation, import CSV et absence de débordement. |
| 03 | Accordéons fermés à leur hauteur naturelle, notices de latéralité sur deux colonnes tablette. | Combinaisons ouvertes / fermées, hauteur du résumé et de la carte. |
| 04 | Groupes d’essais nommés et réponses « Droite / Gauche / Hésitation » ; champs écrits associés à la question complète et à son aide. | Noms accessibles et associations DOM contrôlés. |
| 05 | R10 : six mesures essentielles, sept mesures avancées repliables, champs plus larges et claviers adaptés. | Virgule, valeur négative, zéro, effacement, CSV, calculs et conservation. |
| 06 | Recherche et catégories remontées sous le titre du catalogue ; parcours conseillé repliable. | Recherche dans le premier écran paysage, filtres, absence de résultat et retour au catalogue. |
| 07 | Champs écrits à hauteur automatique, extension explicite des très longues réponses et adaptation des barres à la hauteur disponible. | Collage, frappe, curseur, rechargement, rotation et viewport réduit simulant le clavier. |
| 08 | Statut local relié à la fin réelle des écritures, attente pendant la frappe, erreur et réessai ; annonce accessible temporisée après stabilisation. | Échec IndexedDB, échec localStorage, récupération et écriture antérieure terminée pendant une nouvelle saisie. |
| 09 | États Entreprise exclusifs : premier accompagnement, filtre sans résultat, missions terminées. | Quatre tests de rendu et parcours navigateur ; aucune action « Créer » dupliquée. |
| 10 | Création Entreprise compacte, date et effectif côte à côte, aperçu réduit, bouton de création accessible. | Formulaire complet visible à 768 × 1024 ; brouillon conservé après rotation et création effective. |
| 11 | Commercial : paramètres puis montant et devis, avant l’acceptation ; messages repliables. | Ordre visuel, action devis unique dans la proposition, modèles éditables et historique conservé. |
| 12 | Animation en entreprise rejoint les espaces de l’accueil ; grande image conservée ; rappel de sauvegarde unique. | Position, image, entrée vers les missions et accueil sans débordement. |

## Vérifications

Tests sur Chrome local dans des profils temporaires, avec données fictives et API de test lorsque nécessaires. Les parcours navigateur ciblent 768 × 1024, 1024 × 768, 1180 × 820 et 600 × 960 ; les suites de non-régression ajoutent les petits écrans, le bureau, le mode sombre, le texte agrandi et l’impression.

| Suite | Résultat |
|---|---|
| TypeScript, build Vite/Python, syntaxe et fumée | Réussis ; version générée 2.69 |
| Architecture, permissions, API et paquets | 21 tests réussis |
| Cotations | 3 737 contrôles réussis |
| Sauvegarde / import | 55 contrôles réussis |
| Boîtes et disponibilité | 21 contrôles réussis |
| Parité native tablette | 25 contrôles réussis |
| Tablette 2.69 | 153 contrôles réussis |
| Praticien | 131 contrôles réussis |
| Header | 479 contrôles réussis (dont ancrage du menu Espaces) |
| Espacements | 247 contrôles réussis |
| Entreprise | 492 contrôles réussis : 220 UX, 143 fiabilité, 129 continuité |
| UX transversale | 51 contrôles réussis |
| Écrans mobile, sombre et bureau | 201 écrans réussis |
| Destinataires / supervisés | 158 contrôles réussis |
| Migration et PWA | 26 contrôles réussis, dont mise à jour depuis la 2.63 et utilisation hors ligne |
| Passations complètes | 130 parcours réussis, résultat et compte rendu lorsqu’il existe |

Les tests historiques ont été adaptés aux changements attendus : recherche avant parcours conseillé, ouverture explicite du rail et des messages repliés. Les seuils de non-régression sont conservés, notamment la barre de progression compacte à 74 px maximum sur petit écran. La suite tablette est intégrée à `sh tools/check.sh full`.

Reproduction : installer les dépendances du projet et Playwright, puis exécuter `node node_modules/typescript/bin/tsc --noEmit` et `sh tools/check.sh full`. Dans l’environnement Codex utilisé, Node est fourni par le runtime intégré et Chrome est indiqué via `CHROMIUM`.

## Captures et limites

Rapport visuel local : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.69/validation-visuelle.html`. Les captures retenues ont été inspectées : accueil, latéralité, R10, catalogue, réponse longue, création Entreprise et proposition commerciale.

Cette recette ne remplace pas une vérification sur **iPad physique / Safari, clavier logiciel et VoiceOver**. Les noms accessibles et la réaction à un viewport réduit sont vérifiés automatiquement ; les gestes et annonces sur l’appareil réel ne le sont pas. Les paiements, Drive et appels IA réels ne sont pas exécutés. Aucun lien supervisé actif de test n’est disponible : les accès autorisés sont testés localement avec données et services simulés.

Les fichiers de publication sont reconstruits. La publication 2.69 regroupe le confort tablette, le menu Espaces et le nouvel espace Entreprise. Les résultats de vérification du déploiement sont conservés dans le rapport local `/Users/mazzana/.codex/visualizations/2026/10/24/production-2.69/verification.html`.

## Correctif complémentaire — menu Espaces

Le menu partagé était aligné à droite comme le panneau Outils. Il est maintenant ancré sous le bouton Espaces (ou le sélecteur Entreprise), avec 8 px d’écart et un ajustement horizontal aux limites de l’écran. L’ancrage est recalculé à la rotation ; sur petit écran, l’entrée depuis Outils reste accessible. Le positionnement est nettoyé à la fermeture.

Build réussi et 479 contrôles header réussis : accueil, dossier, Entreprise, portrait / paysage, mobile, bureau, mode sombre, clavier, conservation des données et hors ligne. Aucune erreur JavaScript. Captures inspectées à 768 × 1024 et 1024 × 768.

## Complément — Entreprise devient un espace avec sidebar

- Cadre de page dédié, sans rôle de dialogue ni sortie sur Échap ; seul le tiroir mobile est modal.
- Six rubriques permanentes : Accompagnements, Suivi commercial (avec les éléments à traiter), Tarifs, Ressources, Preuves et Sauvegarde.
- Navigation visible et repliable dès 1 000 px, préférence mémorisée ; tiroir en portrait, fermeture au clavier ou par clic extérieur et retour du focus au bouton.
- Accès contextuel à l’accompagnement sélectionné et à sa restitution.
- Pages avec URL `#/entreprise/…`, rechargement direct, historique précédent/suivant, contrôle des références absentes et des indices invalides.
- Conservation des saisies et des chronos lors du changement de rubrique ; garde de sauvegarde sur retour navigateur.
- Liste des accompagnements allégée : commercial, ressources et brouillons ont leurs pages propres. Impression et projection masquent la navigation.

Les 206 contrôles dédiés passent sur tablette portrait / paysage, mobile, petit écran et thème sombre : navigation, focus, redimensionnement, routes directes, historique, récupération d’une erreur de stockage, chrono et hors ligne. Les captures sélectionnées ont été inspectées. Build, types, cotations, sauvegardes, 479 contrôles header et 26 contrôles migration/PWA réussis. Les 492 contrôles métier Entreprise réussissent également (220 UX, 143 fiabilité, 129 continuité). Les assertions historiques ont été conservées ; les tests passent par la sidebar et retrouvent directement la page au rechargement.

Rapport complémentaire : `/Users/mazzana/.codex/visualizations/2026/10/24/entreprise-sidebar-2.69/validation.html`.
