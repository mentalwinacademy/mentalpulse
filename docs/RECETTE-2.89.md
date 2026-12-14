# Recette 2.89 — Navigation et finitions tablette

Les 12 améliorations de `docs/AUDIT-2.89.md` sont développées et validées localement. Base 2.88 : `24c8d68cac7912f6df0f056a6a008d2743d6f228`. Fetch initial : HEAD et origin/main identiques (0/0). Publication en 2.89 autorisée après la recette locale ; la vérification en production est consignée séparément.

## Couverture des 12 améliorations

- **UX289-01 — Repositionner la barre de reprise sans couvrir la lecture : terminé.** Reprise intégrée sous l’en-tête, dans le flux. Les fenêtres et tiroirs la masquent ; le temps, la pause et l’étape restent conservés.
- **UX289-02 — Terminer le comportement des menus Actions des dossiers : terminé.** Un seul menu Actions ouvert. Échap, clic extérieur et changement de page le ferment, avec retour du focus et confirmation de suppression conservée.
- **UX289-03 — Distinguer visuellement les commandes désactivées dans Entreprise : terminé.** Boutons Entreprise indisponibles avec un style distinct et un motif explicite pour le devis et la création d’accompagnement.
- **UX289-04 — Clarifier l’entrée Supervisés et sa connexion : terminé.** Connexion au suivi, gestion des accès et aide technique distinguées ; nouvel onglet et conservation du secret expliqués sans modifier les droits.
- **UX289-05 — Afficher le sommaire d’atelier à l’endroit où l’on agit : terminé.** Sommaire dans un dialogue lisible : huit étapes, focus contenu, fermeture par Échap/clic extérieur et saut sans réinitialiser le chrono.
- **UX289-06 — Harmoniser Supervisés entre les navigations : terminé.** Supervisés dans le sélecteur, contexte Gestion et lien de retour vers le dernier écran de travail, y compris la bonne rubrique Entreprise.
- **UX289-07 — Corriger les indicateurs des accordéons imbriqués : terminé.** Indicateurs +/− appliqués au résumé direct de chaque accordéon, indépendamment de son parent.
- **UX289-08 — Rechercher directement une fiche Entreprise : terminé.** Recherche des 81 fiches, titres prioritaires, filtre de parcours, compteur, remise à zéro et conservation de la position au retour.
- **UX289-09 — Aligner les champs malgré les libellés sur plusieurs lignes : terminé.** Champs du bilan et de mission alignés malgré des libellés sur deux lignes ; champs d’identité élargis sans hauteur de texte figée.
- **UX289-10 — Rétablir un espace régulier entre les groupes d’outils : terminé.** Marges communes entre les groupes Dossier, Outils et Gérer, conservant toutes les commandes.
- **UX289-11 — Compacter les indications de préparation du rapport : terminé.** Rapport compact : nombre de rubriques restantes, prochaine action et liste complète dépliable. Statut et contenu imprimé conservés.
- **UX289-12 — Faire correspondre le libellé accessible au sport affiché : terminé.** Noms accessibles associés aux titres visibles et actualisés avec le sport, sans chaînes concaténées ou tronquées ; réponses conservées.

## Validation

| Suite | Résultat |
|---|---:|
| Architecture et accès | 21 réussis |
| Cotations | 4054 réussis |
| Sauvegarde/import | 55 réussis |
| Boîtes chiffrées | 21 réussis |
| Tablette UX289 | 514 réussis |
| 22 protocoles, rapports et hors ligne | 127 réussis |
| Continuité UX288 | 333 réussis |
| Tablette et accents UX271 | 405 réussis |
| Design Studio | 235 réussis |
| Confort tablette | 157 réussis |
| En-tête et focus | 479 réussis |
| Espacements et texte agrandi | 247 réussis |
| Parité native | 25 réussis |
| Migration et caches | 26 réussis |
| Destinataires et supervisés | 158 réussis |
| Praticien et administration | 131 réussis |
| Espace Entreprise | 206 réussis |
| UX Entreprise | 220 réussis |
| Fiabilité Entreprise | 143 réussis |
| Continuité Entreprise | 129 réussis |
| Parcours généraux | 51 réussis |
| Écrans mobile | 67 réussis |
| Écrans sombres | 67 réussis |
| Écrans bureau | 67 réussis |
| Passations de questionnaires | 148 réussis |

Build, TypeScript, syntaxe, version et fumée : réussis. Suites exécutées par groupes indépendants. `sh tools/check.sh full` intègre maintenant la recette dédiée `tools/tablet-289.cjs` ainsi que les suites précédentes.

La recette dédiée couvre 1024×768 et 768×1024 en clair/sombre, 1180×820, 390×844 et 320×740 en clair. Elle vérifie les douze changements, les dialogues et le clavier, les trois libellés de sport (Tennis, Golf, Basket), les réponses conservées, les 81 fiches, la recherche et le retour à sa position, les offres indisponibles/valides, les alignements et le rechargement d’atelier.

La recette guidée parcourt les 22 protocoles, une fin naturelle, les valeurs explicites, les rapports préparés/provisoires et une véritable reprise après rechargement hors ligne. Les suites praticien et destinataire couvrent les droits et le suivi avec des API simulées. Les tests Entreprise vérifient aussi les fenêtres de projection, les données privées exclues et les erreurs de stockage.

## Implémentation et conservation

- Emplacement du dock dans le shell actif, mesure de l’en-tête praticien et de la reprise pour les éléments sticky ; aucune nouvelle clé de stockage de séance.
- Nettoyage des écouteurs et minuteries React. Le sommaire utilise le gestionnaire commun des dialogues pour le focus et l’inertie, un titre natif et une liste de boutons tactiles.
- Les filtres/positions des ressources sont un état temporaire de navigation. Les fiches et leurs identifiants restent ceux du catalogue existant.
- Les noms accessibles pointent vers le titre par `aria-labelledby`, dont les variantes visibles suivent le sport. Les identifiants générés sont uniques, sans modifier les réponses.
- Authentification, droits, secrets et durées de conservation inchangés. Les fonctions historiques de suivi, paiement, attribution et réception restent disponibles.
- Questions, textes de protocoles, cotations, références commerciales acceptées, sauvegardes et liens préservés. Aucun ajout de dépendance.
- Styles d’évolution dans `src/ui/styles/tablet-289.css`, version et sorties générées en 2.89 ; notice ajoutée en fin de source pour préserver ses anciennes URL.

## Ajustements de recette

- Les scénarios de rapport déplient la liste complète et distinguent le lien de prochaine action de celui de la liste.
- Les scénarios Entreprise rouvrent le sommaire après un saut, puisqu’il se ferme désormais après navigation. Les assertions de temps, pause et notes restent inchangées.
- Le contrôle de rotation attend la stabilisation de la mise en page avant de mesurer les débordements. La recette dédiée vérifie également le scroll interne d’Entreprise.
- Un test supplémentaire a révélé la perte du contexte de retour après une navigation interne Entreprise : le sélecteur mémorise maintenant son adresse exacte. Le test attend la fin du changement de route puis vérifie le retour.
- Le sommaire a été revu avec un titre natif et un bouton de fermeture distinct, sans arrêt du chrono pendant la consultation.

## Essai et preuves

- Application locale : http://127.0.0.1:4176/.
- Rapport illustré : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.89/validation-visuelle.html`.
- Résultats agrégés : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.89/verification.json`.
- Captures, résultats et journaux finaux : `tablette/`, `protocoles/` et `logs/` dans ce dossier.

## Limites

Chrome aux formats tablette émulés, aucun iPad/Safari physique. Clavier virtuel iPad, VoiceOver et microphone physiques non validés. Aucun accès supervisé actif réel ; les services distants sont simulés, sans paiement, appel IA, écriture Drive ou envoi distant réel.

## Publication

Publication sur `main` en version 2.89. Preuve du commit, des contrôles GitHub/Cloudflare et des parcours rejoués en ligne : `/Users/mazzana/.codex/visualizations/2026/10/24/production-2.89/verification.html`. Ce rapport est produit après le push ; les résultats ci-dessus décrivent la recette locale.
