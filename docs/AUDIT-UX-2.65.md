# Audit UX 2.65 — priorité tablette

Audit du 24 octobre 2026 sur https://adn-win.pages.dev, version 2.64. Référence locale : `464478a02e88b604da6f23b9546f42eab8e38135`.

**Recommandation : consacrer la 2.65 au confort de saisie, à la place disponible et à la cohérence des composants.** La migration React ne résout pas à elle seule les règles de mise en page et les styles hérités. Aucun blocage n’a été rencontré dans les parcours inspectés ; plusieurs frictions sont reproductibles.

Ce document décrit le travail proposé. Aucune modification du fonctionnement de l’application n’est incluse dans cet audit.

## Méthode et périmètre

Captures nouvelles de la production, Chrome dans un contexte temporaire avec capacité tactile : 768 × 1024 (portrait), 1024 × 768 (paysage), et contrôle complémentaire du questionnaire à 600 × 960 (fenêtre étroite). Personnes, mission et prospect fictifs, conservés seulement dans le stockage de ce contexte. Aucun envoi de questionnaire, paiement ou appel IA volontaire.

Les captures et les mesures DOM se trouvent dans `/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.65/`. Le rapport illustré est `rapport.html`. Les numéros de capture ci-dessous correspondent aux préfixes des fichiers. Les captures 17 et 24 sont remplacées par 18 et 25 : image encore en chargement pour la première, cadrage insuffisant pour la seconde. Elles ne fondent aucun constat.

Limites : cet audit ne remplace pas une recette Safari sur iPad physique, avec clavier logiciel, VoiceOver et gestes réels. Pas de lien supervisé actif disponible ; les portails authentifiés client, coach supervisé et administration ne sont pas réaudités ici. Service workers désactivés dans ce contexte : pas de nouvelle validation hors ligne. Ni intégrations Drive/IA, ni paiement testés.

## Parcours et état de santé

| Étape | Parcours inspecté | État UX | Preuves |
|---|---|---|---|
| 1 | Accueil et choix d’espace | À clarifier : Entreprise classée parmi les outils | 01 |
| 2 | Liste vide et création d’athlète | Satisfaisant sur le scénario inspecté : vide explicite, actions conditionnées à l’identité | 02–03 |
| 3 | Bilan et latéralité | À améliorer en priorité : largeur utile, hauteur des cartes, saisie tactile | 04–07 |
| 4 | Saisie Garmin R10 | À améliorer : densité et commandes hétérogènes | 08–09 |
| 5 | Catalogue et questionnaire | À améliorer : accès à la recherche, réponses longues et retour de sauvegarde | 10–13, 25–26 |
| 6 | Outils et centre de séance | Satisfaisant sur l’ouverture : actions principales lisibles et regroupées | 14–15 |
| 7 | Entreprise : liste, création et préparation | À corriger : double état vide ; création à alléger | 16, 18–20 |
| 8 | Commercial : prospect et proposition | À simplifier : ordre des actions et lecture de l’offre | 21–23 |

Les pages capturées ne débordent pas horizontalement aux dimensions testées. Le questionnaire conserve la réponse après rechargement. Sa progression reste accessible pendant le défilement. Le panneau Entreprise isole correctement l’application sous-jacente avec `inert` et `aria-modal`. Ces acquis sont à préserver.

## Les 12 améliorations proposées

P1 : premier lot de la 2.65, gêne fréquente ou défaut confirmé. P2 : amélioration de confort et de cohérence. Les tailles 44–48 px ci-dessous constituent une cible de confort tactile, pas une déclaration de conformité WCAG.

### 01 — P1 — Rendre de la place au contenu en paysage

**Constat.** À 1024 px, le volet latéral occupe 268 px, soit environ 26 % de la largeur. Bilan / Tests / Documents sont présents dans ce volet et dans les onglets du contenu. Captures 05, 10, 12.

**Changement.** Prévoir un volet repliable pour les tablettes en paysage, avec état mémorisé. Conserver une seule navigation principale du dossier et un accès explicite aux pages du bilan. Maintenir l’identité de la personne et le retour visibles. Éviter de remplacer les textes par des icônes ambiguës.

**Validation.** 768 × 1024, 1024 × 768 et 1180 × 820 ; ouverture et fermeture au doigt et au clavier ; changement d’orientation sans perte de saisie ; absence de recouvrement par les barres fixes. À 1024 px, viser au moins 840 px de zone de travail quand le volet est replié.

**Code concerné.** `src/app/layout/PractitionerShell.tsx`, `src/app/navigation/controller.js`, `src/ui/styles/application.css`.

### 02 — P1 — Unifier les zones tactiles des commandes

**Constat.** « Compris » mesure 32 px de haut ; les choix D/G/? environ 40 × 42 px ; « Retirer » dans R10 est un bouton natif d’environ 56 × 21 px. Les contrôles d’import et certaines cases de préparation restent visuellement distincts des boutons récents. Captures 01, 07–09, 20.

**Changement.** Appliquer des composants et styles communs : cible interactive minimale de 44 × 44 px, 48 px pour les actions fréquentes, espacement suffisant entre actions. Rendre toute la ligne de checklist cliquable. Habiller le déclencheur d’import en conservant son fonctionnement natif et son nom accessible.

**Validation.** Mesurer la zone réellement cliquable, pas seulement le pictogramme ; vérifier qu’agrandir les cibles ne fait pas déborder les grilles ; actions adjacentes utilisables sans déclenchement involontaire. Préserver la confirmation de suppression lorsqu’elle existe.

**Code concerné.** `src/ui/styles/application.css`, `src/spaces/athletes/ui/GolfRadar.tsx`, `src/spaces/athletes/pages/R10.tsx`, `src/spaces/entreprise/styles.js`, composants de préparation Entreprise.

### 03 — P1 — Supprimer les espaces vides des accordéons

**Constat.** En latéralité, la carte fermée « Test 1 » mesure 189,5 px de haut alors que son résumé ne mesure que 47,25 px. Elle est étirée à la hauteur du test voisin ouvert. Captures 06–07 ; mesure DOM confirmée.

**Changement.** Aligner les cartes au début de leur ligne et conserver une hauteur naturelle pour les accordéons fermés. Vérifier les autres grilles de notices et de tests utilisant les mêmes styles.

**Validation.** Ouvrir et fermer chaque combinaison de cartes, dans les deux orientations ; aucun grand blanc sous une carte fermée ; ordre de lecture et position des contrôles stables.

**Code concerné.** `src/spaces/athletes/pages/Lat.tsx`, règles `.grid`, `.g2` et `details` dans `src/ui/styles/application.css`. Éviter une modification globale non vérifiée des grilles de KPI.

### 04 — P1 — Donner un contexte accessible aux réponses

**Constat.** Les groupes d’essais de latéralité portent `role="group"` sans nom ; les boutons annoncent seulement D, G et ?. Les champs du check-up sont nommés « Réponse Q1 », sans reprendre la question. Le contexte reste visuellement compréhensible, mais son association programmatique est incomplète. Captures 07, 12 ; DOM enregistré dans `groupe-lateralite.html`.

**Changement.** Nommer chaque groupe par le test et l’essai, et les réponses « Droite », « Gauche », « Hésitation ». Relier les champs aux intitulés complets et aux aides avec des identifiants stables. Conserver les libellés visuels courts si nécessaire.

**Validation.** Contrôle automatisé des noms accessibles ; parcours clavier sans piège ; contrôle VoiceOver sur iPad avant publication. Ne pas généraliser ce constat aux échelles du questionnaire, qui ont déjà un nom de groupe.

**Code concerné.** `src/ui/SegmentedChoice.tsx`, montage des essais dans `src/app/practitioner-controller.js` et composants associés, `src/coaching-tools/questionnaires/ui/QuestionnaireRun.tsx`.

### 05 — P2 — Alléger la saisie R10

**Constat.** Treize mesures sont présentées d’emblée ; en paysage, les champs forment quatre colonnes d’environ 146 px, avec de petits libellés et unités. Captures 08–09.

**Changement.** Regrouper les mesures essentielles et les paramètres avancés. Définir le nombre de colonnes selon la largeur réelle du formulaire, généralement deux ou trois sur tablette. Conserver les unités près du champ ; distinguer le nombre entier de coups des mesures décimales.

**Validation.** Saisir, modifier et relire un club complet ; vérifier virgule, zéro, vide, nombres négatifs, import CSV et calculs. Ne pas imposer aveuglément `inputmode="decimal"` aux champs signés : leur clavier doit toujours permettre le signe moins sur iPad.

**Code concerné.** `src/spaces/athletes/ui/GolfRadar.tsx`, `src/spaces/athletes/pages/R10.tsx`, styles de formulaire partagés.

### 06 — P2 — Faire remonter la recherche de tests

**Constat.** À 1024 × 768, le champ de recherche commence sous le bas de l’écran : identité, actions, fiche, parcours conseillé et filtres le précèdent. Capture 10. Le champ existe et fonctionne ; sa découverte demande un défilement.

**Changement.** Placer la recherche immédiatement sous le titre, puis les catégories. Réduire la hauteur du rappel d’identité et proposer le parcours conseillé dans un bloc secondaire repliable. Préserver les catégories et le parcours guidé pour les nouveaux utilisateurs.

**Validation.** Recherche visible dès l’arrivée en paysage ; recherche d’un test, absence de résultat, effacement, catégorie et retour depuis une passation ; conservation raisonnable du filtre et du défilement.

**Code concerné.** `src/portals/praticien/QuestionnaireCatalogue.tsx`, `src/ui/styles/application.css`.

### 07 — P1 — Adapter la hauteur des réponses écrites

**Constat.** Une réponse fictive de 513 caractères, bien conservée après rechargement, possède une hauteur intérieure de 54 px pour 144 px de contenu. La relecture impose un défilement dans le champ à l’intérieur d’une page déjà défilante. Captures 25–26.

**Changement.** Faire grandir les champs avec leur contenu, avec une hauteur maximale raisonnable et une action explicite pour développer davantage. Préserver la sélection et le focus pendant la frappe. Adapter les barres fixes à l’espace réellement disponible lorsque le clavier s’ouvre.

**Validation.** Texte court, long, collage, suppression, rotation et rechargement ; aucun saut de focus ; relecture complète. Validation spécifique sur iPad réel avec clavier ouvert : le champ actif, sa question et l’action suivante doivent rester atteignables. Le comportement du clavier iPad n’a pas été testé pendant cet audit.

**Code concerné.** `src/coaching-tools/questionnaires/ui/QuestionnaireRun.tsx`, `src/ui/styles/application.css`, composant de saisie partagé à créer si pertinent.

### 08 — P2 — Rendre l’enregistrement local perceptible

**Constat.** Le questionnaire annonce l’enregistrement automatique dans son introduction ; pendant la saisie, la barre persistante expose surtout la progression des notes. Le commercial présente, lui, « Enregistré sur cet appareil ». La réponse testée persiste correctement : il s’agit d’un retour d’état à harmoniser, pas d’une perte constatée. Captures 12, 22, 25.

**Changement.** Réutiliser un état discret et commun : « Enregistrement… », « Enregistré sur cet appareil », puis erreur explicite si l’écriture échoue. Le relier à une écriture réussie ; ne pas afficher un succès sur simple temporisation. Éviter une notification intrusive à chaque caractère.

**Validation.** Sauvegarde après saisie, changement de page et rechargement ; échec de stockage simulé ; annonce accessible non répétitive ; aucun message suggérant une synchronisation cloud inexistante.

**Code concerné.** `src/core/storage/`, `src/core/questionnaires/legacy/engine.js`, adaptateur de questionnaire, composant de statut partagé et interfaces consommatrices.

### 09 — P1 — Corriger les états vides Entreprise

**Constat.** Avec zéro mission et aucun filtre, la liste affiche simultanément « Aucun accompagnement en cours » et « Aucune mission ne correspond », avec un second bouton « Effacer les filtres ». Capture 16. Les conditions sont confirmées dans `MissionList.tsx`.

**Changement.** Distinguer trois cas exclusifs : aucune mission créée ; aucune mission correspondant aux filtres ; toutes les missions terminées. Fournir une action adaptée : créer, effacer les filtres ou consulter les archives.

**Validation.** Zéro mission ; une mission active ; seulement des missions terminées ; recherche sans résultat ; filtre sans résultat puis réinitialisation. Un seul message de situation cohérent à la fois.

**Code concerné.** `src/spaces/entreprise/missions/MissionList.tsx`.

### 10 — P2 — Raccourcir la création d’accompagnement

**Constat.** En portrait, les filtres et la présentation du parcours occupent presque toute la première hauteur d’écran. La date est vers le bas ; le nombre de participants et « Créer » se trouvent plus loin. L’image est correctement chargée dans la capture stable 18.

**Changement.** Regrouper les paramètres courts — date et effectif — lorsque la largeur le permet. Rendre l’aperçu du parcours plus compact, en conservant l’image, le public et la durée ; laisser les détails dans l’accordéon existant. En paysage, envisager paramètres et aperçu côte à côte. Garder une action de création visible ou aisément atteignable sans masquer la saisie.

**Validation.** Sélection et recherche de parcours, nom d’entreprise long, effectif vide/invalide, date, rotation, clavier ouvert ; aucune création accidentelle ni perte de brouillon. Ne pas raccourcir les textes nécessaires au choix éclairé du parcours.

**Code concerné.** `src/spaces/entreprise/preparation/NewMission.tsx`, `src/spaces/entreprise/styles.js`.

### 11 — P2 — Ordonner la proposition commerciale selon la tâche

**Constat.** L’action « Enregistrer cette version comme acceptée » apparaît avant les paramètres de l’offre ; « Devis imprimable » et « Ouvrir le devis » occupent deux positions proches. Le montant est plus bas, suivi de trois blocs de messages. Capture 23 et lecture du contenu.

**Changement.** Présenter d’abord les paramètres de l’offre et un récapitulatif montant/quantité/remise, puis l’aperçu du devis. Regrouper les messages dans des sections repliables. Positionner l’acceptation comme étape explicite après la relecture, sans affaiblir les contrôles métier existants.

**Validation.** Devis vierge/incomplet, modification de quantité et remise, version acceptée, nouvelle version, copie des brouillons et impression. Montant et action principale lisibles sur tablette ; états et historique commercial conservés.

**Code concerné.** `src/spaces/entreprise/commercial/Commercial.tsx`, `src/spaces/entreprise/styles.js`, contrôleur commercial pour la continuité des actions.

### 12 — P2 — Aligner l’accueil sur les espaces de l’application

**Constat.** Animation en entreprise est rangée sous « Outils », alors que le sélecteur du header la traite comme un espace. L’accueil répète aussi le rappel de sauvegarde dans le message de bienvenue et le sous-titre. Capture 01 ; structure confirmée dans `Accueil.tsx`.

**Changement.** Donner à Entreprise sa place parmi les espaces, conserver Respiration et les outils transversaux dans une section distincte, et fusionner les rappels de sauvegarde. Conserver la grande carte illustrée Entreprise et sa lisibilité, conformément à la préférence déjà exprimée ; ne pas la réduire pour faire tenir artificiellement tout l’accueil.

**Validation.** Accueil neuf et avec dossiers, recherche de personne, accès aux quatre espaces, reprise de séance et sauvegarde. Même vocabulaire dans les cartes et le sélecteur. Aucune modification des droits d’accès ou des portails dans ce chantier de présentation.

**Code concerné.** `src/portals/praticien/pages/Accueil.tsx`, `src/app/header/HeaderContext.tsx`, `src/ui/styles/application.css`.

## Ordre de réalisation conseillé

1. Corriger l’état vide (09), les cartes étirées (03) et les noms accessibles (04) : périmètres ciblés et vérifiables.
2. Installer les règles partagées de tablette (01–02), puis les champs extensibles (07).
3. Appliquer ces fondations à R10 (05), au catalogue (06), au statut d’enregistrement (08), à la création Entreprise (10), au commercial (11) et à l’accueil (12).

Ne pas changer les schémas des dossiers, les clés de stockage ou les règles d’accès pour ces ajustements visuels. Si une adaptation de données s’avère nécessaire pendant l’implémentation, documenter séparément sa compatibilité avec les dossiers existants.

## Recette à effectuer pendant le développement de la 2.65

- Exécuter les contrôles TypeScript, architecture, construction et suites de régression du dépôt adaptées aux composants modifiés.
- Ajouter des tests de comportement pour les états vides exclusifs, les noms de groupes, la conservation des réponses et le retour d’erreur de sauvegarde ; éviter les tests qui reproduisent seulement le CSS.
- Reprendre les huit parcours ci-dessus avec des dossiers existants et des données fictives, aux deux orientations tablette ; vérifier une fenêtre étroite et une largeur de bureau.
- Mesurer les cibles tactiles et rechercher débordements, recouvrements, pertes de focus, changements de défilement et régressions d’impression.
- Faire la recette finale sur iPad/Safari : clavier français, saisies négatives et décimales, rotation pendant la saisie, sélection et collage, fichiers, VoiceOver et reprise après mise en arrière-plan.

Cette liste décrit les vérifications futures de l’implémentation. Les tests de développement n’ont pas été relancés pour ce document d’audit seul.
