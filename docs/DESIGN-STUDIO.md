# Studio précis — ADN Win 2.89

Les évolutions du chantier UX271 sont publiées en 2.87 après intégration de la 2.86.

Direction choisie : proposition 1 de l’exploration du 24 octobre 2026. Application existante React/TypeScript/Vite ; priorité tablette, sans dépendance réseau pour la présentation.

## Principes

- Une surface de travail claire, des titres bleu nuit et une navigation ardoise légère.
- Un accent d’action par espace : bleu Athlètes, violet Supervision, rose Cabinet, vert canard Entreprise. Succès, alerte et erreur conservent leur sens propre.
- Groupement par espacement et séparateurs. Les listes de personnes, d’outils et de missions utilisent une surface commune plutôt qu’une succession de cartes.
- Contrôles principaux de 48 px, en-tête compact de 44 px minimum, texte de saisie de 16 px. Les titres s’adaptent à la largeur.
- Sidebar d’accueil à partir de 1000 px ; menu Espaces en portrait. La navigation des dossiers reste repliable. Entreprise conserve son tiroir portrait, sa sidebar paysage, ses adresses et son historique.
- Les images existantes restent affectées aux espaces. Les écrans d’exercice conservent leur surface sombre et leurs stimuli ; la nouvelle présentation porte sur leur typographie et leurs commandes.

## Sources de vérité

- `src/ui/styles/studio-tokens.css` : couleurs sémantiques, modes clair/sombre, police système, rayons et largeur de navigation.
- `src/ui/styles/studio.css` : composants transversaux, accueil, dossiers, Entreprise, portails et outils guidés.
- `src/build.py` injecte ce même socle dans les entrées praticien, destinataire, supervisé, administration, respiration et pages légales. Les paquets supervisés reçoivent le style commun après le contrôle d’accès serveur.
- Les règles de présentation sont limitées à `@media screen`. Les styles de documents imprimés restent indépendants.
- Les styles hérités des outils sont injectés à l’ouverture. Les sélecteurs de l’espace (par exemple `#ent#ent`) donnent au nouveau socle une priorité explicite sans dépendre de cet ordre d’injection ni appliquer `!important` aux contrôles fonctionnels.
- Pas de police distante, de nouvelle bibliothèque UI ou de changement de stockage. Les bundles et caches sont régénérés par le build.

## Composants adaptés

`HomeNavigation` est une navigation de liens native, présente seulement à l’accueil en paysage. Elle n’utilise ni écouteur global ni copie de l’état du routeur.

Les missions Entreprise présentent identité, progression accessible (`role=progressbar`), prochaine étape et commandes. Le regroupement des lignes ne change pas leurs identifiants, leurs événements, leur filtrage ou leur persistance. Les actions secondaires restent disponibles.

Les portails externes reprennent les mêmes couleurs, champs et espacements. Ils conservent leurs accès séparés et ne chargent aucune navigation praticien.

## Entretien

1. Employer un token sémantique au lieu d’une couleur propre à un écran.
2. Tester le composant en 768 × 1024 et 1024 × 768 avant le grand bureau.
3. Vérifier également 320 px, mode sombre et clavier. Les grilles de notation utilisent des colonnes automatiques d’au moins 44 px.
4. Un accordéon fermé ne reçoit pas le padding d’une carte ouverte.
5. Garder les alertes, états de sauvegarde et actions de reprise explicites.
6. Relancer `sh tools/check.sh full` après une modification transversale. `tools/studio-design.cjs` couvre la composition, les contrastes, la navigation et la conservation des données.

## Évolution 2.71

`src/ui/styles/tablet-271.css` complète les tokens avec les accents et les dispositions tablette. Le routeur porte `data-workspace` sur la racine ; les écrans transversaux prennent `neutral`, Entreprise prend `entreprise`. Les portails résolvent uniquement le contexte explicite de leur questionnaire ou le type supervisé autorisé ; sinon ils gardent la couleur neutre. Les couleurs de stimuli guidés restent indépendantes.

Le fond de bouton, le lien, la surface sélectionnée et le focus sont quatre usages distincts : ne pas employer le fond d’action comme couleur des petits textes sur un fond sombre. Les variantes sont testées en mode système et en thème explicite clair/sombre.

Le tiroir des pages réutilise le gestionnaire commun de dialogues ; la couche comprend le voile et la navigation. Au passage en paysage, son rôle modal est retiré et le contenu redevient accessible. Espaces et Dossier restent deux commandes distinctes.

L’accueil paysage garde deux colonnes dont la largeur minimale assure des cartes de 220 px. La zone Gérer est compacte. Les missions Entreprise gardent leur grande image. Les étapes du bilan nomment séparément inclusion dans le plan, état de remplissage et page de reprise.

La notice réorganise uniquement la présentation de l’index : l’index historique de chaque rubrique continue de définir son URL. Les nouvelles rubriques sont ajoutées en fin de source, puis triées dans l’interface. Les réglages ont des liens `#/reglages/<rubrique>` vers leurs formulaires existants.

## Évolution 2.88

`src/ui/styles/tablet-288.css` termine les parcours tablette : accueil paysage à quatre espaces visibles avec grande image Entreprise, listes alignées/triables, menus de résultats et consignes du bilan.

`EnterpriseResume` reçoit un instantané de séance du contrôleur Entreprise via un événement interne et se présente hors de la navigation praticien par un portail React. Aucun stockage ni droit d’accès n’est partagé avec les portails externes. L’état et la reprise utilisent le dépôt Entreprise existant, y compris hors ligne. Le mode concentration conserve une préférence séparée de celle de la sidebar.

Les nouvelles mesures d’imagerie sont absentes jusqu’à un choix explicite ; elles ne copient pas automatiquement les mesures avant vers après. Les anciennes mesures sont conservées. Un arrêt anticipé est identifié, la durée active exclut la pause et le décompte ne produit pas d’annonces vocales chaque seconde. Les textes guidés et stimuli restent ceux des protocoles existants.

Le statut du rapport se fonde sur la présence d’observations et la confirmation des sections du bilan applicables au sport, indépendamment du sous-ensemble planifié pour la séance. Il accompagne l’impression. Les nouveaux prospects demandent une offre explicite ; les références déjà acceptées gardent leurs valeurs.

Recettes : `tools/tablet-288.cjs` et `tools/guided-288.cjs`, incluses dans `sh tools/check.sh full`.

## Évolution 2.89

La reprise Entreprise est rendue dans un emplacement du shell actif, sous l’en-tête : `enterprise-resume-practitioner` ou `enterprise-resume-enterprise`. Elle ne flotte plus dans le contenu. Le shell praticien mesure la hauteur de l’en-tête et de cet emplacement pour les éléments sticky et les marges de défilement. Un dialogue modal masque l’emplacement. L’état de séance provient du contrôleur existant, sans nouveau stockage.

`tablet-289.css` porte les règles de densité et de cohérence. Les boutons désactivés gardent du texte lisible, une bordure distincte et un motif à proximité. Les indicateurs des accordéons ne ciblent que leur résumé direct. Les champs du bilan partagent la hauteur de leur rangée sans figer celle de leurs libellés.

La recherche de ressources est un état de navigation temporaire du contrôleur (query, programme et scroll), restitué au composant React au retour d’une fiche. Les résultats utilisent les mêmes identifiants de fiches et le même parcours d’impression. Les 81 fiches et leur contenu restent inchangés.

Les écrans de gestion gardent l’identité du dossier courant sans afficher sa navigation comme active ; un lien explicite retourne au dernier écran de travail. L’aide Cloudflare est secondaire, les secrets restent gérés comme auparavant.

Pour les champs sans label natif, le socle d’accessibilité associe le champ à son titre par `aria-labelledby`. Il laisse les variantes masquées hors du nom accessible, évite les chaînes tronquées et suit les changements de sport sans copier de texte.
