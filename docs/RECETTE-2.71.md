# Recette du chantier 2.71 — confort tablette et accents par espace

Publication finale en **2.87**, après intégration des changements distants 2.71–2.86 et accord de l’utilisateur. Voir `docs/RECETTE-2.87.md`.

Les 13 améliorations de `docs/AUDIT-2.71.md` sont développées et validées localement. Pull initial `git pull --ff-only` : déjà à jour, base 2.70 `af7ceda`. Aucun commit, push ou déploiement effectué pour cette demande.

## Couverture des 13 améliorations

- **UX271-01 — Navigation : terminé.** Espaces et pages du dossier distincts ; nom de la personne dans le volet, tiroir portrait et volet repliable paysage.
- **UX271-02 — Accueil : terminé.** Cartes d’au moins 220 px en paysage, commandes Gérer compactes et grande image Entreprise conservée.
- **UX271-03 — Dossier : terminé.** Identité et sauvegarde regroupées, documents rassemblés ; deux premières étapes visibles à 1024 × 768.
- **UX271-04 — Catalogue : terminé.** Résultats après les filtres, outils secondaires après les résultats ; bouton de passation visible à 1024 × 768.
- **UX271-05 — Passation : terminé.** Consignes disponibles dans un accordéon, contexte regroupé avec date et majorité affichées ; première réponse visible en paysage.
- **UX271-06 — États du bilan : terminé.** Inclusion dans le plan, page en cours et état de remplissage distingués ; reprise actualisée au retour.
- **UX271-07 — Contrastes : terminé.** Liens distincts des fonds de boutons, contrôlés dans les variantes système et explicites clair/sombre.
- **UX271-08 — Tactile : terminé.** Modifier et commandes secondaires de 44 px minimum ; barre de progression compacte de 71 px à 320 px.
- **UX271-09 — Premier atelier : terminé.** État vide dédié avec une seule action principale ; filtres seulement lorsqu’il existe des missions.
- **UX271-10 — Choix du parcours : terminé.** Aucune sélection implicite ; public, durée et séances visibles dans l’aperçu avant les données de mission.
- **UX271-11 — Réglages : terminé.** Accès directs aux cinq rubriques et rappel de sauvegarde toujours disponible en tête.
- **UX271-12 — Notice : terminé.** Aide par usage, recherche dans le contenu complet, résumés complets, versions triées et anciens liens conservés.
- **UX271-13 — Accents : terminé.** Bleu Athlètes, violet Supervision, rose Cabinet, vert canard Entreprise ; écrans transversaux neutres.

## Validation

| Suite | Résultat |
|---|---:|
| Architecture et accès | 21 réussis |
| Cotations | 3737 réussis |
| Sauvegardes et imports | 55 réussis |
| Boîtes chiffrées | 21 réussis |
| UX271 : parcours, accents, thèmes, conservation | 383 réussis |
| Studio : composition et portails | 235 réussis |
| Confort tablette | 157 réussis |
| En-tête, focus et hors ligne | 479 réussis |
| Espacements et texte agrandi | 247 réussis |
| Espace Entreprise | 206 réussis |
| UX Entreprise | 220 réussis |
| Fiabilité Entreprise | 143 réussis |
| Continuité Entreprise | 129 réussis |
| Destinataires et supervisés | 158 réussis |
| Praticien et administration | 131 réussis |
| Parité native | 25 réussis |
| Migration et caches | 26 réussis |
| Parcours généraux | 51 réussis |
| Écrans mobile, sombre, bureau | 201 réussis |
| Passations des questionnaires | 130 réussis |

Build, TypeScript, syntaxe, fumée et `git diff --check` : réussis. Les suites ont été exécutées par groupes indépendants, avec les mêmes fixtures locales et Chrome temporaire. `tools/check.sh full` les regroupe et inclut la nouvelle recette `tools/tablet-271.cjs`. Les scénarios historiques ont été adaptés au choix explicite du parcours et à l’absence de filtres avant la première mission ; les assertions de conservation et de validation métier restent présentes.

## Résultats observés

- Recherche check-up : bas du bouton de nouvelle passation à 664 px en 1024×768, contre une position de départ de 1040 px pour ce bouton pendant l’audit 2.70.
- Deux étapes de bilan visibles à 1024×768 avec le nom long de la fixture.
- Liens de navigation et boutons contrôlés à un ratio d’au moins 4,5:1 dans les thèmes inspectés.
- Barre de progression compacte de 71 px à 320 px ; navigation par blocs, première réponse manquante et texte agrandi testés.
- Anciennes URLs de notice et brouillons conservés, accès aux réglages par liens profonds et données antérieures vérifiés.
- Tiroir portrait : boucle de focus, Échap et retour au déclencheur ; navigation existante, imports, impressions et hors ligne vérifiés.

## Régression corrigée pendant la recette

- Actualiser le repère de reprise du bilan en revenant sur le dossier.
- Exclure le voile décoratif du parcours clavier et libérer le rôle modal lors du repli ou de la rotation.
- Garder un libellé Dossier lisible en portrait et une icône nommée sur petit écran.
- Éviter une barre de progression à deux lignes à 320 px et garder ses cibles de 44 px.
- Réserver la couleur active d’une rubrique de notice à une rubrique réellement filtrée ; une recherche transversale ne sélectionne aucune rubrique.

## Essai et preuves

- Démonstration locale isolée : http://127.0.0.1:4175/demo.
- Rapport illustré : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.71/validation-visuelle.html`.
- Résultats et logs : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.71/verification.json` et `logs/`.
- Comparaison dossier 2.70/2.71 : même viewport 1024×768, même dossier fictif et thème clair.

Limites : tablette émulée dans Chrome, pas de validation physique iPad/Safari/VoiceOver. Les services distants de la démonstration sont désactivés ; les suites de services utilisent des fixtures locales et un KV en mémoire. Aucun paiement, appel IA ou Drive réel. Aucun accès supervisé actif réel utilisé. Version non publiée.
