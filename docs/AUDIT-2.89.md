# Audit UX et design 2.89 — après la 2.88

Audit réalisé le 24 octobre 2026 sur `https://adn-win.pages.dev/`, version 2.88 confirmée dans la page servie. Captures nouvelles de ce passage : 1024×768 clair, 768×1024 sombre et 1180×820 clair. Chrome en profil temporaire, tactile émulé et contrôles clavier ciblés. Données fictives stockées dans ce profil ; appels API bloqués pour ne pas modifier les données distantes.

## Recommandation

Garder la direction Studio précis, les accents et les grandes cartes. Prévoir 12 améliorations, dont quatre priorités P1 : continuité sans recouvrement, menus Actions, états indisponibles et entrée Supervisés. P1 signifie l’ordre de traitement recommandé pour le lot, pas une panne générale. P2 regroupe cohérence, lisibilité et rapidité d’accès. S/M sont des tailles relatives de chantier, sans engagement de durée.

## Points solides constatés

- Accueil allégé, quatre grandes entrées conservées et Supervisés placé sous Cabinet.
- Notice présente dans les réglages et rubriques d’aide lisibles en thème sombre.
- Cartes de dossiers alignées et tri proposé ; création qui ouvre l’identité et focalise la saisie.
- Première réponse du bilan visible en paysage ; consignes complètes conservées.
- Recherche de questionnaires efficace et résultat partiel explicitement provisoire, avec Continuer en priorité.
- Choix d’offre et de parcours explicites, mode concentration, pause visible et indicateur de reprise réellement conservé entre écrans.
- Aucun événement d’erreur JavaScript de l’application observé dans ce passage ; cela ne constitue pas une recette fonctionnelle complète.

## Parcours observés

1. **Accueil et orientation.** Bon socle ; accès transversal Supervisés à harmoniser. Captures : 01, 06, 40.
2. **Liste et création de dossier.** Création guidée et cartes alignées ; menus Actions à terminer. Captures : 02, 03, 04, 05, 09, 10.
3. **Bilan et rapport sportif.** Première saisie visible ; densité du statut et noms accessibles à améliorer. Captures : 07, 08, 37.
4. **Questionnaire et résultat.** Recherche et reprise claires ; résultat partiel explicite, menus harmonisés. Captures : 11, 12, 13, 14, 15.
5. **Cabinet et outils.** Accent et outils distincts ; espacements entre groupes à corriger. Captures : 16, 17.
6. **Création et préparation Entreprise.** Choix de parcours explicite ; alignement des champs à reprendre. Captures : 18, 19, 20, 21, 22.
7. **Animation, pause et reprise.** Concentration et pause lisibles ; sommaire et barre de reprise à repositionner. Captures : 23, 24, 25, 32, 41, 42.
8. **Commercial et tarifs.** Offre volontaire et montant clair ; boutons indisponibles trompeurs visuellement. Captures : 26, 27, 28, 29, 30, 31.
9. **Ressources Entreprise.** Catégories utiles ; recherche et signes des accordéons à compléter. Captures : 33, 34, 36.
10. **Supervisés, administration et aide.** Notice accessible depuis les réglages ; connexion Supervisés trop technique. Accès actif non audité. Captures : 35, 38, 39, 43.

## 12 améliorations proposées

### UX289-01 · P1 · Repositionner la barre de reprise sans couvrir la lecture

**Constat.** En paysage, la barre reste à 82 px du bas alors que la navigation basse est absente. Elle traverse des cartes de l’accueil et des champs. En portrait, elle se dessine au-dessus du tiroir et de son voile, tout en étant inerte : son bouton paraît utilisable alors que le voile intercepte le clic.

**À faire.** Prévoir un emplacement qui réserve réellement sa hauteur dans la zone utile, adapter son ancrage à la navigation visible et la masquer ou la placer sous le voile pendant une modale. Conserver le chrono, la pause et le retour direct.

**Bénéfice.** Garder le repère de séance sans cacher les commandes de la page courante.

**Recette.**

- Atelier réduit actif/en pause : aucune commande ou ligne en cours de saisie sous la barre aux formats 768×1024, 1024×768 et 1180×820.
- Aucun espace de 82 px réservé à une tabbar absente ; contrôler le clavier virtuel sur iPad réel.
- Ouvrir un tiroir ou dialogue : pas de commande extérieure paraissant disponible au-dessus de son voile.
- Retour, changement d’espace, rotation et rechargement : même étape, même temps et même pause.

**Périmètre indicatif.** `src/spaces/entreprise/EnterpriseResume.tsx`, `src/ui/styles/tablet-288.css`. Taille relative : M.

**Preuves.** [25-atelier-reduit.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/25-atelier-reduit.png), [32-navigation-entreprise-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/32-navigation-entreprise-portrait.png), [40-accueil-large-avec-reprise.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/40-accueil-large-avec-reprise.png).

### UX289-02 · P1 · Terminer le comportement des menus Actions des dossiers

**Constat.** Deux menus Actions restent ouverts simultanément. Échap et un clic sur le titre de la liste ne les ferment pas. Les commandes Supprimer persistent au-dessus des cartes.

**À faire.** Un seul menu ouvert ; fermeture par Échap, clic extérieur, ouverture d’un autre menu et changement de page. Rendre le focus à son déclencheur et conserver la confirmation de suppression.

**Bénéfice.** Éviter les commandes destructives laissées ouvertes et rendre leur usage prévisible au clavier comme au toucher.

**Recette.**

- Ouvrir A puis B : A est fermé.
- Échap ferme B et rend le focus à Actions de B ; le clic extérieur ferme sans suppression.
- Entrer dans un dossier puis revenir : aucun ancien menu ouvert.
- Nom complet, tri, recherche et annulation de suppression préservés.

**Périmètre indicatif.** `src/ui/PeopleList.tsx`, `src/ui/styles/tablet-288.css`. Taille relative : S.

**Preuves.** [03-actions-dossier.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/03-actions-dossier.png), [04-actions-multiples.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/04-actions-multiples.png).

### UX289-03 · P1 · Distinguer visuellement les commandes désactivées dans Entreprise

**Constat.** Le bouton Devis imprimable d’un prospect sans offre est bien disabled, mais il garde une couleur pleine, une opacité de 1 et un curseur pointer. Le bouton Créer sans parcours présente aussi une apparence pleine. L’état est moins clair que celui des commandes désactivées du nouveau dossier.

**À faire.** Appliquer un état indisponible commun aux boutons Entreprise, avec motif lisible à proximité (choisir une offre, un parcours ou renseigner les champs). Garder la validation métier actuelle.

**Bénéfice.** Comprendre avant de toucher pourquoi une action ne répondra pas.

**Recette.**

- Sans offre : Devis imprimable et Ouvrir le devis paraissent indisponibles et le motif est visible.
- Sans parcours ou champs requis : Créer montre le même état.
- Après saisie valide : apparence et activation se mettent à jour ensemble.
- État distinct en clair/sombre, sans dépendre uniquement d’une couleur.

**Périmètre indicatif.** `src/spaces/entreprise/styles.js`, `src/spaces/entreprise/commercial/Commercial.tsx`. Taille relative : S.

**Preuves.** [19-creation-accompagnement.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/19-creation-accompagnement.png), [28-devis-desactive.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/28-devis-desactive.png), [29-offre-choisie.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/29-offre-choisie.png).

### UX289-04 · P1 · Clarifier l’entrée Supervisés et sa connexion

**Constat.** La page Supervisés montre une connexion intitulée « à faire une première fois » ouverte sur des instructions de configuration Cloudflare et un champ de secret. Elle propose aussi Ouvrir l’administration des accès dans un autre onglet. Cette seconde interface présente une connexion plus courte et une autre durée de conservation annoncée du secret.

**À faire.** Distinguer la connexion habituelle de l’aide de configuration. Mettre les explications Cloudflare dans une aide secondaire, nommer clairement la gestion des accès et le suivi des retours, annoncer l’ouverture dans un autre onglet et expliquer où dure la connexion. Garder les protections et les fonctions de suivi existantes.

**Bénéfice.** Permettre au praticien de choisir la bonne action sans croire qu’il doit reconfigurer le déploiement.

**Recette.**

- Profil sans secret : action de connexion explicite et aide technique repliée, sans affirmer que le serveur est mal configuré.
- Gestion des accès et suivi des personnes/retours ont des libellés distincts.
- Nouvel onglet et conservation du secret expliqués conformément au comportement réel.
- Aucun accès sans autorisation ; préserver suivi mensuel, paiements et retours existants.

**Périmètre indicatif.** `src/portals/praticien/pages/Supervises.tsx`, `src/portals/administration/legacy/practitioner-access.js`. Taille relative : M.

**Preuves.** [35-supervises-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/35-supervises-portrait.png), [43-administration-entree.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/43-administration-entree.png).

### UX289-05 · P2 · Afficher le sommaire d’atelier à l’endroit où l’on agit

**Constat.** Le bouton Étapes ouvre un sommaire dans le bas du contenu. En 1024×768, la première ligne commence vers y=667 et la barre fixe des étapes la recouvre en partie ; les sept autres nécessitent un défilement. Le focus reste sur le bouton du haut.

**À faire.** Présenter la liste dans un volet ou une zone immédiatement visible, ou faire défiler et placer le focus sur le sommaire ouvert. Préserver le repère de l’étape actuelle et les temps déjà accumulés.

**Bénéfice.** Rejoindre une étape pendant l’animation sans chercher ce que le bouton vient d’ouvrir.

**Recette.**

- Un toucher sur Étapes rend le sommaire clairement visible avec une cible entière.
- Les huit étapes sont accessibles avec un défilement explicite dans la bonne zone.
- Échap/fermeture rend le focus à Étapes ; étape courante identifiée.
- Sauter et revenir ne réinitialise ni le temps ni les notes, et ne valide pas les étapes sautées.

**Périmètre indicatif.** `src/spaces/entreprise/animation/LiveSession.tsx`, `src/spaces/entreprise/legacy/controller.js`. Taille relative : M.

**Preuves.** [24-etapes-atelier.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/24-etapes-atelier.png), [42-sommaire-ouvert-en-pause.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/42-sommaire-ouvert-en-pause.png).

### UX289-06 · P2 · Harmoniser Supervisés entre les navigations

**Constat.** La sidebar d’accueil propose Supervisés entre Cabinet et Animation en entreprise. Le sélecteur d’espace ne le propose pas. Sur la page Supervisés après Cabinet, le bouton d’espace et les onglets bas continuent de présenter le contexte Cabinet.

**À faire.** Ajouter un accès de gestion Supervisés cohérent dans le sélecteur, tout en gardant sa distinction avec l’espace Supervision. Identifier les écrans de gestion comme transversaux et conserver une commande claire pour revenir au dernier espace.

**Bénéfice.** Retrouver l’accès depuis un dossier ou une tablette portrait sans repasser par l’accueil.

**Recette.**

- Depuis Athlètes, Cabinet, Supervision et Entreprise, accès Supervisés identifiable sans retour imposé à l’accueil.
- Supervision et Supervisés restent nommés différemment.
- Page de gestion : contexte transversal explicite ; retour au dossier précédent conservé.
- Menu ancré, Échap et navigation au clavier restent fonctionnels.

**Périmètre indicatif.** `src/app/layout/HomeNavigation.tsx`, `src/app/navigation/controller.js`, `src/portals/praticien/Navigation.tsx`. Taille relative : S.

**Preuves.** [06-selecteur-espaces.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/06-selecteur-espaces.png), [35-supervises-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/35-supervises-portrait.png).

### UX289-07 · P2 · Corriger les indicateurs des accordéons imbriqués

**Constat.** Après ouverture de Programmes complets, Fiches à imprimer (19) est fermé dans le DOM mais affiche déjà « − ». Le même signe est présent après ouverture réelle. La règle CSS de l’ancêtre ouvert atteint aussi les résumés descendants.

**À faire.** Limiter les styles ouvert/fermé au résumé direct de chaque accordéon. Conserver un état propre aux groupes et aux fiches ; vérifier la même imbrication dans les autres rubriques Entreprise.

**Bénéfice.** Voir immédiatement ce qui peut être déplié et ce qui est déjà ouvert.

**Recette.**

- Parent ouvert/enfant fermé : parent « − », enfant « + ».
- Enfant ouvert : son signe devient « − », indépendamment des frères.
- État natif, indication visible et lecture clavier concordent en clair/sombre.

**Périmètre indicatif.** `src/spaces/entreprise/styles.js`, `src/spaces/entreprise/Resources.tsx`. Taille relative : S.

**Preuves.** [34-ressources-programmes.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/34-ressources-programmes.png), [36-ressources-fiches-ouvertes.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/36-ressources-fiches-ouvertes.png).

### UX289-08 · P2 · Rechercher directement une fiche Entreprise

**Constat.** Les ressources sont classées en catégories, mais la catégorie Programmes complets contient 63 fiches, sous quatre parcours et plusieurs accordéons. Aucun champ de recherche n’est présenté ; les titres ne sont visibles qu’après ouverture des bons niveaux.

**À faire.** Ajouter une recherche par titre/mot-clé et un filtre par parcours ou usage. Afficher des résultats nommés avec leur parcours, un compteur et une remise à zéro. Conserver la navigation actuelle quand la recherche est vide.

**Bénéfice.** Retrouver une fiche à imprimer pendant un atelier sans parcourir une longue liste.

**Recette.**

- Une recherche comme « sommeil » retrouve les fiches correspondantes sans ouverture manuelle des parents.
- Titre, parcours d’origine et action d’ouverture/impression restent distincts.
- Zéro résultat offre une remise à zéro ; aucun résultat ne déclenche une création de parcours.
- Les 81 fiches annoncées par les quatre catégories restent accessibles ; filtre et position conservés au retour.

**Périmètre indicatif.** `src/spaces/entreprise/Resources.tsx`, `src/spaces/entreprise/legacy/controller.js`. Taille relative : M.

**Preuves.** [33-ressources-portrait-sombre.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/33-ressources-portrait-sombre.png), [36-ressources-fiches-ouvertes.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/36-ressources-fiches-ouvertes.png).

### UX289-09 · P2 · Aligner les champs malgré les libellés sur plusieurs lignes

**Constat.** Dans le nouveau parcours, le champ Entreprise ou service est plus haut que Date de début et Nombre de participants prévus, dont le libellé occupe deux lignes. Le bilan Tennis montre aussi deux zones de réponse décalées lorsque la question de droite revient à la ligne.

**À faire.** Aligner les zones de saisie par ligne de grille en réservant une hauteur de libellé commune ou en faisant partager les rangées. Éviter les hauteurs figées qui coupent les textes ; utiliser la largeur disponible pour les champs d’identité.

**Bénéfice.** Balayer un formulaire plus facilement et garder des espacements réguliers en portrait/paysage.

**Recette.**

- Création de parcours et bilan Tennis : bords supérieurs des saisies de la même rangée alignés.
- Aucun libellé coupé avec texte agrandi et noms longs.
- En portrait/mobile, empilement lisible et cibles confortables ; aucun changement des questions.

**Périmètre indicatif.** `src/spaces/entreprise/preparation/NewMission.tsx`, `src/spaces/athletes/pages/Accueil.tsx`, `src/ui/styles/application.css`. Taille relative : M.

**Preuves.** [20-parcours-selectionne.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/20-parcours-selectionne.png), [37-bilan-tennis-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/37-bilan-tennis-portrait.png), [10-identite-nouveau-dossier.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/10-identite-nouveau-dossier.png).

### UX289-10 · P2 · Rétablir un espace régulier entre les groupes d’outils

**Constat.** Dans Plus, les titres Outils et Gérer sont pratiquement accolés au bord inférieur du groupe précédent. Les cartes ont de bons espacements internes mais la séparation entre sections manque d’air.

**À faire.** Définir un espacement commun entre fin d’un groupe, titre de section et première carte, puis l’appliquer à Plus et aux listes de gestion comparables.

**Bénéfice.** Lire les groupes Dossier, Outils et Gérer sans les confondre.

**Recette.**

- Chaque titre de groupe est clairement séparé du bloc précédent aux formats 768×1024 et 1024×768.
- Même règle dans Athlètes, Supervision et Cabinet ; pas de marges cumulées aux accordéons fermés.
- Aucun déplacement des raccourcis hors de leur groupe ni suppression d’action.

**Périmètre indicatif.** `src/portals/praticien/pages/Plus.tsx`, `src/ui/styles/studio.css`. Taille relative : S.

**Preuves.** [17-outils-cabinet.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/17-outils-cabinet.png).

### UX289-11 · P2 · Compacter les indications de préparation du rapport

**Constat.** Le statut provisoire est désormais clair. Sur un bilan peu rempli en paysage, ses huit liens occupent toutefois environ 314 px ; le début du document n’apparaît qu’au bas de l’écran.

**À faire.** Présenter un résumé chiffré et une prochaine rubrique conseillée, avec la liste complète dépliable. Garder le statut visible, l’export provisoire disponible et les liens vers toutes les rubriques.

**Bénéfice.** Comprendre le niveau de préparation tout en voyant rapidement le document à relire.

**Recette.**

- Rapport vide/partiel : statut et prochaine action visibles sans une longue liste imposée.
- Toutes les rubriques manquantes restent accessibles au toucher et au clavier.
- Le document imprimé garde son statut ; aucune modification du calcul de préparation ou des données.
- Préparé : sections confirmées et relecture demandée, sans prétendre remplir tous les champs facultatifs.

**Périmètre indicatif.** `src/ui/ReportReadiness.tsx`, `src/spaces/athletes/pages/Rapport.tsx`. Taille relative : M.

**Preuves.** [08-rapport-provisoire-paysage.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/08-rapport-provisoire-paysage.png).

### UX289-12 · P2 · Faire correspondre le libellé accessible au sport affiché

**Constat.** Sur Tennis, le champ visible « Point technique repéré par le prof » porte un aria-label concaténant trois variantes : « Défaut de swing repéré par le profPoint technique repéré par le profPoint technique signal ». La chaîne est également tronquée.

**À faire.** Associer les champs à un libellé visible stable ou recalculer leur nom accessible uniquement à partir de la variante active. Vérifier les autres champs dont le texte varie par sport.

**Bénéfice.** Éviter qu’un lecteur d’écran ou une commande vocale rencontre un nom différent de celui affiché.

**Recette.**

- Golf, Tennis et autre sport : un seul nom accessible complet, cohérent avec le libellé visible.
- Changer de sport met aussi à jour le nom accessible sans perdre la réponse.
- Vérification DOM/arbre d’accessibilité puis contrôle VoiceOver réel ; texte métier inchangé.

**Périmètre indicatif.** `src/app/lock.js`, `src/spaces/athletes/pages/Accueil.tsx`. Taille relative : S.

**Preuves.** [07-seance-entree.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/07-seance-entree.png), [37-bilan-tennis-portrait.png](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/37-bilan-tennis-portrait.png).

## Ordre de réalisation conseillé

1. UX289-01 à 04 : finir les composants transversaux et l’entrée de gestion avant de retoucher les densités.
2. UX289-05 à 08 : navigation pendant l’animation et accès aux ressources.
3. UX289-09 à 12 : champs, espacements, rapport et libellés accessibles.

Préserver les données antérieures, les confirmations de suppression, les accès séparés, les textes des questions/protocoles, les cotations et les références commerciales acceptées. Ce lot ne demande pas de changer la stack ou la direction visuelle.

## Recette à prévoir pour le développement

- Tablette portrait et paysage, trois formats, clair/sombre, texte agrandi et noms longs.
- Tiroirs/menus au toucher et au clavier : ouverture exclusive, Échap, clic extérieur, retour du focus et contexte actif.
- Atelier en cours/en pause avec bannière, changement de page, rotation, reprise et hors ligne ; ne jamais réinitialiser le chrono par un changement de présentation.
- Offres et formulaires incomplets/valides ; état disabled visible et motif compréhensible.
- Accordéons imbriqués : toutes les combinaisons ouvert/fermé et recherche de fiches sans perte de contexte.
- Rapports vide/partiel/préparé, export provisoire et impression ; pas de changement des règles de préparation.
- Noms accessibles par sport avec une réponse existante, puis iPad/Safari et VoiceOver physiques.

## Risques d’accessibilité et limites

Les menus Actions, les signes d’accordéon et les noms accessibles ont fait l’objet de contrôles DOM/clavier ciblés. Les captures montrent la densité et les recouvrements ; elles ne prouvent pas une conformité d’accessibilité complète. L’indicateur de reprise dessiné au-dessus du tiroir est inerte : aucun contournement des protections du tiroir n’est constaté, mais l’apparence peut induire en erreur.

Aucun iPad/Safari, clavier virtuel, VoiceOver, micro ou écran de projection physiques. Aucun accès supervisé actif réel ni connexion administrateur : seules les entrées publiques de connexion sont observées. Paiements, IA, Drive et envois distants non exercés dans cet audit. Les services simulés ne permettent pas de juger leur disponibilité en production. La reprise hors ligne et les envois ont été vérifiés lors de la publication précédente, mais ne sont pas des preuves de ce nouvel audit.

Aucun code applicatif modifié, aucun commit/push pour cet audit. Le dossier contient 43 captures actuelles ; les notes détaillées et mesures sont dans `session.json` et `ameliorations.json`.

Rapport illustré : [audit-2.89/rapport.html](/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.89/rapport.html).
