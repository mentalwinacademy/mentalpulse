# Audit UX et design 2.88 — après la 2.87

Audit de la production `https://adn-win.pages.dev/`, version 2.87 observée le 24 octobre 2026. Captures nouvelles du présent passage, priorité tablette : 768 × 1024, 1024 × 768 et 1180 × 820. Thèmes clair/sombre ; navigation tactile émulée et contrôle clavier ciblé. Données fictives dans un profil Chrome temporaire ; API bloquées.

## Recommandation

Garder la direction Studio précis et les accents par espace. La 2.88 devrait finir les parcours de séance, leur lisibilité et la préparation des documents. Cinq priorités P1 à traiter en premier, puis sept améliorations P2. P1 désigne ici l’ordre de traitement recommandé, pas une déclaration de panne générale.

## Points solides à préserver

- Menu Espaces correctement ancré ; séparation Espaces / Dossier explicite.
- Accents Cabinet/Supervision et thèmes sombres lisibles sur les états visités.
- Premier accès Entreprise simple, choix explicite d’un parcours avant création.
- Synthèse incomplète clairement provisoire ; devis brouillon et liens de complétion utiles.
- Préparation Entreprise avec action de lancement fixe ; reprise existante dans la liste des missions.
- Parcours clavier vérifié dans Imagerie : Tab du dernier bouton revient à Quitter ; arrière-plan et séance sous-jacente inertes.

## Parcours capturés

1. Premier accueil et entrée Séance sans dossier (captures 01–02).
2. Liste réaliste, dossier, documents et bilan latéralité (03–05, 14–16, 39–40).
3. Catalogue, avant/après, lecture, pause et résumé Jacobson (06–13, 36).
4. Questionnaire Check-up partiel, synthèse et menu Exporter (17–21).
5. Entreprise : navigation, premier prospect, devis, offre et atelier (22–30).
6. Réduction et reprise de l’atelier, réglages sombres (31–35).
7. Cabinet, Supervision et accueil tablette large (37–38, 41).

## 12 améliorations proposées

### UX288-01 · P1 · Rendre les résumés d’exercice lisibles

**Constat.** Le résumé Jacobson affiche les données en rgb(237,242,255) sur un tableau blanc en thème système clair. Contraste calculé : 1,12:1. Les mesures deviennent presque invisibles.

**À faire.** Appliquer des couleurs de texte et de surface cohérentes au tableau dans l’outil sombre, y compris quand l’application utilise le thème clair. Vérifier les autres tableaux intégrés aux outils.

**Bénéfice.** Lire immédiatement ce qui sera enregistré ou copié.

**Recette.** Texte courant à au moins 4,5:1 ; même résultat en thèmes système et explicite clair/sombre ; les valeurs et les exports restent identiques.

**Périmètre indicatif.** `src/coaching-tools/imagerie/ui/Imagery.tsx`, `src/ui/styles/studio.css`. Taille relative : S (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [12-jacobson-retour-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/12-jacobson-retour-paysage.png), [13-jacobson-enregistre.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/13-jacobson-enregistre.png).

### UX288-02 · P1 · Garder un atelier actif visible après réduction

**Constat.** « Réduire » ramène à l’accueil général. Aucun repère de l’atelier n’y apparaît alors que son chrono continue. Il faut rouvrir Entreprise pour voir « chrono actif » et retrouver la reprise.

**À faire.** Afficher une petite barre persistante : atelier, entreprise, état actif/en pause, temps et « Revenir à l’atelier ». Donner un accès Pause sans devoir retrouver la mission. Un seul indicateur pour une même séance.

**Bénéfice.** Éviter d’oublier un chrono et reprendre en un geste.

**Recette.** Lancer → réduire → changer d’espace → revenir : temps et étape conservés, état exact, aucune remise à zéro ; pas de bannière après clôture ; aucun recouvrement du clavier ou de la navigation basse.

**Périmètre indicatif.** `src/spaces/entreprise/legacy/controller.js`, `src/app/layout/PractitionerShell.tsx`, `src/spaces/entreprise/animation/LiveSession.tsx`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [34-chrono-reduit-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/34-chrono-reduit-portrait.png), [35-chrono-retrouve-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/35-chrono-retrouve-portrait.png).

### UX288-03 · P1 · Choisir explicitement l’offre d’un nouveau prospect

**Constat.** Un prospect créé sans choix d’offre possède déjà le programme Managers à 4 700 € HT. Un devis brouillon le reprend. La création d’accompagnement, elle, demande bien un programme explicite.

**À faire.** Ajouter « Choisir une offre… » pour les nouveaux prospects, puis un aperçu du public, des unités et du montant. Le devis reste à préparer avant ce choix. Conserver les offres des prospects existants et les références acceptées.

**Bénéfice.** Préparer une proposition adaptée sans embarquer une offre involontaire.

**Recette.** Un nouveau prospect ne porte aucun montant présenté comme choisi ; sélectionner une offre permet le devis ; ancienne offre et historique acceptés inchangés ; champs et contexte conservés au retour.

**Périmètre indicatif.** `src/spaces/entreprise/commercial/Commercial.tsx`, `src/spaces/entreprise/legacy/controller.js`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [25-commercial-fiche-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/25-commercial-fiche-portrait.png), [27-commercial-proposition-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/27-commercial-proposition-portrait.png), [26-devis-vide-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/26-devis-vide-portrait.png).

### UX288-04 · P1 · Distinguer une note choisie d’une valeur préremplie

**Constat.** Les échelles avant et après Jacobson affichent 5/10 sans action de l’utilisateur. Après un arrêt précoce, le résumé montre 5 → 5 bien qu’aucune évaluation n’ait été saisie.

**À faire.** Présenter « À renseigner » tant que la valeur n’a pas été choisie ou validée. Autoriser explicitement « Non renseigné » et ne calculer une évolution que sur deux mesures confirmées. Ne pas réinterpréter les anciennes données.

**Bénéfice.** Éviter de confondre une valeur d’interface et un ressenti exprimé.

**Recette.** Un parcours sans toucher les mesures ne produit pas une comparaison 5 → 5 ; une note réellement choisie à 5 reste valide ; l’absence est explicite dans le résumé et la copie ; anciennes séances conservées.

**Périmètre indicatif.** `src/coaching-tools/imagerie/ui/Imagery.tsx`, `src/coaching-tools/imagerie/legacy/controller.js`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [08-jacobson-preparation-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/08-jacobson-preparation-paysage.png), [11-jacobson-fin-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/11-jacobson-fin-paysage.png), [12-jacobson-retour-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/12-jacobson-retour-paysage.png).

### UX288-05 · P1 · Indiquer la complétude des rapports avant export

**Constat.** Le rapport sportif annonce « Prêt à imprimer ou exporter en PDF » alors que l’objectif, la latéralité, le physique et d’autres rubriques ne sont pas renseignés. La synthèse de questionnaire et le devis montrent déjà un état provisoire plus clair.

**À faire.** Ajouter un bandeau « Rapport provisoire » avec les rubriques à compléter et des liens directs. Nommer l’action « Exporter le rapport provisoire » ; conserver la possibilité d’un export utile à ce stade.

**Bénéfice.** Partager le document en comprenant son niveau de préparation.

**Recette.** Dossier vide : état provisoire visible avant l’action ; lien de chaque manque vers la bonne page ; après saisie, mise à jour de l’état ; PDF et impression cohérents avec cet état.

**Périmètre indicatif.** `src/spaces/athletes/pages/Rapport.tsx`, `src/spaces/athletes/domain/assessment.js`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [14-documents-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/14-documents-paysage.png), [19-resultat-partiel-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/19-resultat-partiel-portrait.png), [26-devis-vide-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/26-devis-vide-portrait.png).

### UX288-06 · P2 · Donner plus de place aux réponses dans les bilans

**Constat.** En 1024 × 768 avec sidebar ouverte, les consignes de latéralité, les onglets et les explications prennent presque toute la hauteur. Le tableau des essais commence derrière la zone inférieure ; aucune réponse n’est visible dans la capture initiale.

**À faire.** Distinguer une consigne essentielle courte et les détails ouvrables. Sur cette page, proposer un accès direct au mode express déjà décrit et au tableau des essais. Harmoniser les marges et garder les boutons de réponse de taille tactile.

**Bénéfice.** Observer et saisir pendant le bilan avec moins de défilement.

**Recette.** Au moins un groupe de réponses entièrement visible en paysage, sidebar ouverte ; protocole complet toujours accessible ; aucune modification des questions, cotations ou précautions ; pas de réponse masquée par la barre de bas de page.

**Périmètre indicatif.** `src/spaces/athletes/pages`, `src/ui/styles/tablet-271.css`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [16-bilan-sidebar-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/16-bilan-sidebar-paysage.png), [15-navigation-dossier-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/15-navigation-dossier-paysage.png).

### UX288-07 · P2 · Rendre les protocoles faciles à retrouver et comparer

**Constat.** Relaxation et états contient 16 protocoles. En paysage, les quatre premières variantes occupent toute la hauteur ; les autres familles sont loin sous le pli. Les versions courtes/longues et les boutons « Enregistrer ma voix » se répètent.

**À faire.** Ajouter recherche, filtre de famille et durée, avec un compteur. Regrouper les variantes courte/longue d’une même technique. Mettre nom, durée et objectif en premier, description et enregistrement vocal en second.

**Bénéfice.** Choisir un exercice pendant une séance sans parcourir une longue liste.

**Recette.** Chaque protocole reste accessible ; recherche sans résultat réversible ; filtres et position conservés au retour ; enregistrement vocal associé à la bonne variante ; commandes d’au moins 44 px comme objectif produit.

**Périmètre indicatif.** `src/coaching-tools/imagerie/ui/Imagery.tsx`, `src/coaching-tools/imagerie/legacy/controller.js`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [07-relaxation-catalogue-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/07-relaxation-catalogue-paysage.png), [06-imagerie-catalogue-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/06-imagerie-catalogue-paysage.png).

### UX288-08 · P2 · Clarifier la lecture, la pause et l’arrêt anticipé

**Constat.** La lecture montre « Étape 1 sur 33 » et une barre ; après Pause, seul le bouton devient « Reprendre ». Le nom du protocole et le temps restant ne sont pas visibles. « Terminer » conduit à un écran Après portant à nouveau « Terminer ».

**À faire.** Ajouter un état « En pause », le nom court du protocole et un repère de temps estimé. Distinguer « Arrêter l’exercice », « Voir le bilan » et « Enregistrer ». Identifier un exercice interrompu, avec l’étape atteinte, sans empêcher son arrêt immédiat.

**Bénéfice.** Savoir où l’on en est et ce que fera le prochain bouton.

**Recette.** État de pause lisible indépendamment de la couleur ; étapes et durée cohérentes au changement de rythme ; arrêt anticipé identifiable dans le résumé ; aucun changement de texte guidé ni de stimuli ; pas de confirmation bloquant l’arrêt.

**Périmètre indicatif.** `src/coaching-tools/imagerie/ui/Imagery.tsx`, `src/coaching-tools/imagerie/legacy/controller.js`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [09-jacobson-lecture-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/09-jacobson-lecture-paysage.png), [10-jacobson-pause-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/10-jacobson-pause-paysage.png), [11-jacobson-fin-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/11-jacobson-fin-paysage.png).

### UX288-09 · P2 · Stabiliser l’alignement et le tri des dossiers

**Constat.** Les noms longs donnent des cartes de hauteurs différentes dans une même ligne : environ 102 px et 82 px dans le cas capturé. Chaque carte montre une corbeille. Le seul ordre présenté est alphabétique malgré les dates de modification.

**À faire.** Étirer les éléments d’une même ligne, réserver deux lignes au nom et aligner les métadonnées. Proposer « Nom / Récemment modifiés ». Ranger la suppression dans une action secondaire nommée, en conservant sa confirmation.

**Bénéfice.** Balayer la liste plus vite et distinguer l’ouverture de la suppression.

**Recette.** Alignement stable avec noms courts/longs et photos ; nom complet disponible ; tri et recherche compatibles ; suppression toujours accessible au clavier et au toucher ; aucune modification des identifiants ou dossiers.

**Périmètre indicatif.** `src/ui/PeopleList.tsx`, `src/portals/praticien/pages/Joueurs.tsx`, `src/ui/styles/studio.css`. Taille relative : S–M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [39-liste-athletes-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/39-liste-athletes-paysage.png), [40-liste-athletes-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/40-liste-athletes-portrait.png).

### UX288-10 · P2 · Finir les menus d’action des résultats

**Constat.** Les coins et contours de « Exporter », « Analyser » et « Gérer la passation » paraissent découpés. En portrait, le dernier menu part seul sur une seconde ligne. Le menu ouvert fonctionne et reste dans l’écran.

**À faire.** Créer une présentation commune des boutons à menu : bordure continue, chevron aligné, même hauteur, état ouvert et focus cohérents. Donner la priorité à Continuer lorsque le résultat est provisoire ; organiser les autres actions sur une rangée/tablette ou dans un menu secondaire.

**Bénéfice.** Rendre les actions plus nettes et la prochaine étape plus évidente.

**Recette.** Contours sans découpe en clair/sombre ; aucun menu hors écran ; fermeture par Échap et retour de focus ; commandes de 44 px minimum comme objectif produit ; toutes les fonctions d’export et d’analyse conservées.

**Périmètre indicatif.** `src/coaching-tools/questionnaires/ui/QuestionnaireResult.tsx`, `src/ui/styles/studio.css`. Taille relative : S (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [19-resultat-partiel-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/19-resultat-partiel-portrait.png), [20-export-menu-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/20-export-menu-portrait.png).

### UX288-11 · P2 · Proposer un mode concentration pendant l’animation

**Constat.** En paysage, la navigation Entreprise garde environ 224 px pendant l’animation. Suivi commercial, tarifs et sauvegarde restent exposés alors que le contenu à lire au groupe et les commandes de séance sont la tâche en cours.

**À faire.** Proposer un mode concentration qui replie la sidebar au lancement et la restaure au retour. Garder visibles chrono, Pause, étapes et aide incident. Le praticien peut toujours rouvrir la navigation ; retenir sa préférence.

**Bénéfice.** Donner de la place au script et limiter les sorties involontaires.

**Recette.** Entrer/sortir du mode ne change ni chrono ni étape ; aide incident immédiatement accessible ; aucune note interne projetée au groupe ; passage portrait/paysage stable ; préférence respectée sans fermeture imposée.

**Périmètre indicatif.** `src/spaces/entreprise/EnterpriseShell.tsx`, `src/spaces/entreprise/animation/LiveSession.tsx`. Taille relative : S–M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [30-animation-atelier-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/30-animation-atelier-paysage.png), [29-preparation-atelier-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/29-preparation-atelier-paysage.png).

### UX288-12 · P2 · Rééquilibrer l’accueil paysage et ses espacements

**Constat.** Avec un suivi à reprendre, la carte Entreprise débute vers y=792 et son libellé se trouve sous l’écran en 1180 × 820. La colonne Gérer répète des liens déjà dans la sidebar. La navigation latérale permet toutefois déjà d’accéder à Entreprise.

**À faire.** En paysage, donner davantage de largeur au contenu utile et répartir les quatre espaces de façon équilibrée. Compacter les rappels secondaires et réduire les doublons de Gérer. Conserver la grande image Entreprise demandée et l’accès direct Séance.

**Bénéfice.** Mieux percevoir les espaces et la reprise sans accumuler les blocs.

**Recette.** Libellés des quatre espaces et reprise principale visibles dans la composition paysage cible ; image Entreprise conservée à une taille utile ; rappels de sauvegarde accessibles ; pas de textes coupés à 768, 1024 et 1180 px ; ordre portrait cohérent.

**Périmètre indicatif.** `src/portals/praticien/pages/Accueil.tsx`, `src/app/layout/HomeNavigation.tsx`, `src/ui/styles/tablet-271.css`. Taille relative : M (S : localisé ; M : plusieurs états ou données à prendre en compte).

**Preuves.** [41-accueil-tablette-large.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/41-accueil-tablette-large.png), [01-premier-accueil-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/01-premier-accueil-paysage.png), [34-chrono-reduit-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/34-chrono-reduit-portrait.png).

## Ordre de développement conseillé

1. UX288-01, 04 et 08 ensemble : résumés, choix des mesures et lecture guidée, sans modifier les textes de protocole.
2. UX288-02 et 11 : continuité Entreprise et espace utile pendant l’animation.
3. UX288-03 et 05 : cohérence des documents et choix commerciaux.
4. UX288-06, 07, 09, 10 et 12 : densité des formulaires, catalogues, composants et accueil.

## Recette à prévoir après développement

- Deux orientations et trois tailles tablette, thèmes système et explicites, rotation avec brouillon.
- Anciennes sauvegardes et prospects acceptés : valeurs, historiques et identifiants préservés.
- Atelier actif ou en pause, réduction, changement d’espace, rechargement et hors ligne.
- Exercice non noté, note volontairement à 5, arrêt anticipé, séance terminée, résumé et copie.
- Rapport vide, partiel et complet ; devis sans offre puis choix explicite ; impression/PDF.
- Recherche, tri, menus, focus, noms longs et cibles tactiles.
- Compléter la recette sur iPad/Safari réel, clavier virtuel et VoiceOver avant de déclarer la couverture de ces usages.

## Limites

- Chrome, dimensions tablette et tactile émulés ; aucun iPad/Safari physique.
- API bloquées dans le profil de test : aucune écriture distante, aucune donnée réelle.
- Audit praticien, outils et Entreprise ; aucun accès supervisé actif ni parcours destinataire actif réaudité dans ce passage.
- Pas de validation VoiceOver, clavier virtuel iPad, micro réel ou projection physique ; pas d’audit de conformité complet.
- Les captures montrent des données fictives. Les priorités sont une appréciation UX, sans mesure de fréquence en usage réel.

## Repères d’accessibilité

Le contraste courant vise 4,5:1 ([W3C, SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). L’objectif produit pour les commandes tablette reste 44 × 44 px, cohérent avec le critère renforcé [SC 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html). Le minimum AA [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) est de 24 × 24 px avec exceptions ; ne pas confondre cet objectif produit avec un verdict de conformité.

Rapport illustré : [audit-2.88/rapport.html](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.88/rapport.html). Les captures et mesures détaillées sont conservées dans ce dossier.
