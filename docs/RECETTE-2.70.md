# Recette 2.70 — Studio précis

Demande : décliner la proposition visuelle 1 dans toute l’application, priorité tablette, et fournir une version locale à essayer.

Le dépôt a été synchronisé par `git pull --ff-only` avant modification : déjà à jour, base `8ea944e` (2.69). Version 2.70. Publication sur `main` demandée après validation locale ; les preuves de déploiement seront conservées dans le rapport local `production-2.70/verification.html`.

## Couverture fonctionnelle

| Suite | Résultat |
|---|---:|
| Architecture, accès et paquets | 21 réussis |
| Cotations | 3 737 réussis |
| Sauvegardes | 55 réussis |
| Boîtes chiffrées | 21 réussis |
| Studio : composition, contrastes, navigation et données | 235 réussis |
| Tablette : saisie, rotation, sauvegarde | 153 réussis |
| Header : menus, focus, rotation, hors ligne | 479 réussis |
| Espacements, accordéons et impression | 247 réussis |
| Espace Entreprise : routes, sidebar, persistance | 206 réussis |
| UX Entreprise | 220 réussis |
| Fiabilité Entreprise | 143 réussis |
| Continuité Entreprise | 129 réussis |
| Destinataires et supervisés | 158 réussis |
| Parcours praticien et administration | 131 réussis |
| Parité native | 25 réussis |
| Migration / cache PWA | 26 réussis |
| Parcours UX généraux | 51 réussis |
| Écrans mobile, sombre, bureau | 201 réussis |
| Passations de tous les questionnaires | 130 réussies |

Build, TypeScript, syntaxe et fumée : réussis. Les suites ont été exécutées individuellement avec le même environnement Chrome ; `tools/check.sh full` les regroupe désormais avec Studio.

Corrections issues de la recette : grille de notes mobile, contraste des réponses sélectionnées en sombre, padding des accordéons fermés, réserve de bas d’accueil, contraste de l’icône Entreprise. La suite praticien a été adaptée à la sidebar commerciale introduite en 2.69 ; ses assertions métier sont conservées.

## Essai et preuves

- Application locale : `http://127.0.0.1:4173/`.
- Démonstration locale isolée avec données fictives : `http://127.0.0.1:4174/demo`.
- Rapport et captures : `/Users/mazzana/.codex/visualizations/2026/10/24/studio-2.70/validation.html`.
- Contrôle visuel comparé : `design-qa.md`.
- Règles du design : `docs/DESIGN-STUDIO.md`.

La démonstration est servie par un script hors dépôt. Elle n’insère les données fictives que sur une origine locale vide ; elle ne réinitialise pas une base existante. Les API distantes ne sont pas disponibles dans ce serveur d’essai. Les tests destinataires exécutent les vrais handlers sur un stockage KV en mémoire ; les accès supervisés et administration sont simulés.

Limites : tablette émulée dans Chrome ; iPad/Safari et VoiceOver physiques non testés. Aucun paiement, appel IA, Drive ou accès supervisé réel utilisé. Les résultats ci-dessus proviennent de la recette locale avant publication ; le rapport de production documente les contrôles sur Cloudflare.
