# Audit UX et design 2.71 — après publication 2.70

Audit du 24/10/2026 sur https://adn-win.pages.dev, version 2.70 vérifiée dans le document. Chrome temporaire, tablette 768×1024, 1024×768 et 1180×820, clair et sombre. Captures nouvelles de cet audit uniquement.

## Conclusion

Conserver Studio précis. Priorité à la surface de travail utile, aux repères d’espace et à la lisibilité. Douze améliorations issues des parcours inspectés, plus l’accent par espace demandé pendant l’audit. Pas de refonte de framework ni de modification des données.

## Parcours observés

1. **Notice — À simplifier.** Recherche présente et lignes faciles à toucher. Aide et historique mélangés, extraits coupés.
2. **Accueil portrait et paysage — À rééquilibrer.** Images et entrée Séance claires. Les cartes se resserrent quand la sidebar et la colonne Gérer sont présentes. Les suivis à reprendre restent utiles.
3. **Liste et navigation des dossiers — Repères à stabiliser.** Navigation fonctionnelle, volet repliable. La transition de sidebar change les repères. Aucun débordement confirmé après stabilisation à 1024 px. Cadre de liste peu rempli avec un seul dossier : observation secondaire à traiter avec les composants communs.
4. **Dossier et bilan — À compacter.** Identité, actions et états présents. Empilement élevé, liserés ambigus, bouton secondaire de 36 px. Mode sombre globalement cohérent, mais contraste insuffisant du fil d’Ariane mesuré.
5. **Recherche de questionnaire — Prioritaire.** La recherche retrouve le bon test et reste mémorisée. Le résultat et son action arrivent trop bas.
6. **Ouverture et saisie du questionnaire — Entrée à alléger.** Questions et notes lisibles ; barre de progression compacte pendant le défilement. L’introduction et les métadonnées occupent la première vue.
7. **Outils et préparation de séance — Satisfaisant sur les étapes testées.** Menu lisible, commandes tactiles et préparation accessible. Un texte fictif saisi reste présent après Retour puis réouverture, sans clic sur Enregistrer. Garder cette conservation ; aucune nouvelle fonction de séance proposée ici.
8. **Entreprise : démarrer un accompagnement — À clarifier.** Sidebar claire et action Créer accessible. L’état vide peut reprendre le bon modèle du commercial ; l’aperçu du parcours doit précéder la décision. Aucun accompagnement ni prospect créé pendant cet audit.
9. **Réglages et sauvegarde — Accès aux rubriques à raccourcir.** Explications de chiffrement visibles, sauvegarde mise en avant. Les autres réglages sont repoussés sous le premier formulaire. Aucun secret ni fichier importé.

## Améliorations proposées

### UX271-01 — Stabiliser les repères de navigation (P1)

**Constat :** À 1024 px, la sidebar des espaces de l’accueil disparaît dans Athlètes, remplacée par Pages. Ce volet présente le dossier actuel sous un libellé générique, puis une longue navigation de bilan.
**Proposition :** Distinguer explicitement « Espaces » et « Pages du dossier », conserver leur emplacement, afficher le nom du dossier dans le volet. Garder un tiroir en portrait et un volet repliable en paysage.
**Recette attendue :** Accueil → Athlètes → dossier → Entreprise → retour : espace et personne identifiables à chaque étape, focus restauré après fermeture, aucun chevauchement à 768 et 1024 px.
**Sources concernées :** `src/app/layout/HomeNavigation.tsx`, `src/app/layout/PractitionerShell.tsx`, `src/app/navigation/controller.js`.
**Preuves :** 03-accueil-paysage.png, 05-navigation-pages.png.

### UX271-02 — Adapter l’accueil à la largeur disponible (P2)

**Constat :** À 1180 px, la combinaison sidebar + deux colonnes + trois cartes produit des cartes d’espace de 165,6 px. Avec un suivi à reprendre, Entreprise commence à 699,5 px et dépasse la première vue.
**Proposition :** Calculer la grille selon la largeur réelle du contenu ; viser au moins 220 px par petite carte. Mettre Gérer dans une zone compacte lorsque la sidebar est présente. Conserver la grande photo Entreprise demandée et les rappels utiles.
**Recette attendue :** Captures 768/1024/1180 px avec zéro, un et plusieurs suivis : titres lisibles, aucune carte tassée, aucun rappel supprimé ; photo Entreprise conservée.
**Sources concernées :** `src/portals/praticien/pages/Accueil.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 02-accueil-portrait.png, 03-accueil-paysage.png, 21-accueil-grand-paysage.png.

### UX271-03 — Alléger le haut des dossiers (P1)

**Constat :** À 1024 × 768, fil d’Ariane, onglets, sauvegarde, photo, avatar, nom, identité et actions repoussent la première page du bilan à environ 673 px. Le nom est déjà dans l’en-tête.
**Proposition :** Réunir identité et statut de sauvegarde dans une zone compacte ; garder une action principale et regrouper les exports. Conserver les onglets et les images sans répéter toute l’identité.
**Recette attendue :** La prochaine action et au moins deux étapes du bilan sont visibles à 1024 × 768 ; noms longs sur deux lignes possibles, champs et actions conservés.
**Sources concernées :** `src/portals/praticien/Dashboard.tsx`, `src/app/header/HeaderContext.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 06-dossier-paysage.png, 19-dossier-portrait.png.

### UX271-04 — Rendre la recherche de tests immédiatement exploitable (P1)

**Constat :** Après « check-up », le bouton Nouvelle passation se situe à y=1040,5 px en paysage. Sept filtres, les commandes globales, Modifier la fiche et le parcours conseillé précèdent le résultat. Les totaux de catégories restent affichés à côté d’un seul résultat.
**Proposition :** Placer les résultats juste après la recherche ; déplacer l’identité modifiable et le conseil dans des commandes secondaires. Compacter les catégories dans un filtre lisible et distinguer total du catalogue et résultats filtrés.
**Recette attendue :** À 1024 × 768, rechercher check-up affiche le résultat et son action dans la vue sans scroll manuel. Réinitialisation, reprise, catégories et historique restent accessibles.
**Sources concernées :** `src/portals/praticien/QuestionnaireCatalogue.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 07-tests-paysage.png, 20-tests-portrait.png.

### UX271-05 — Faire commencer la passation plus haut (P1)

**Constat :** Avant Q1, la passation affiche de nouveau navigation, titre, consignes, progression, métadonnées et thermomètre. La première zone de texte commence à y=978,7 px. En défilement, la barre compacte de 72 px fonctionne bien.
**Proposition :** Prévoir un en-tête de passation compact ; regrouper date, numéro et contexte dans un résumé modifiable. Réduire les répétitions et garder les consignes disponibles. Préserver le thermomètre et les exigences des questionnaires.
**Recette attendue :** Une première action de réponse est visible dès l’ouverture en paysage ; Q1 atteignable sans traverser plusieurs blocs de métadonnées ; reprise, clavier et rotation conservent les réponses.
**Sources concernées :** `src/coaching-tools/questionnaires/ui/QuestionnaireRun.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 08-questionnaire-paysage.png, 09-questionnaire-saisie.png.

### UX271-06 — Clarifier les états du bilan (P2)

**Constat :** Les étapes Accueil, Latéralité et Posture portent toutes le même liseré bleu de 5 px, tout en étant À faire ; le texte annonce pourtant un repère coloré pour la page en cours. La classe observée est in-seq.
**Proposition :** Distinguer « dans le plan », « en cours » et « terminé » par un libellé ou une icône, et réserver l’accent au véritable état actif. Ajuster la phrase d’aide.
**Recette attendue :** Avec étapes prévues, commencées et terminées, chaque état se comprend sans la couleur ; la page active est unique et ne se confond pas avec l’inclusion dans le plan.
**Sources concernées :** `src/portals/praticien/Dashboard.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 19-dossier-portrait.png, 22-dossier-sombre.png.

### UX271-07 — Corriger les liens en mode sombre (P1)

**Constat :** Le lien Athlètes du fil d’Ariane utilise rgb(61,102,238) sur rgb(16,24,39), soit 3,67:1 pour du texte de 12,5 px. Le token de lien clair existe, mais ce lien utilise la couleur d’action.
**Proposition :** Employer un token de lien distinct du fond de bouton. Contrôler aussi les liens de navigation et les variantes de chaque espace, en mode système et explicite.
**Recette attendue :** Ratio au moins 4,5:1 pour les petits textes des liens ; vérification des états normal, survol, focus et sélection dans les quatre espaces.
**Sources concernées :** `src/ui/styles/studio-tokens.css`, `src/ui/styles/studio.css`.
**Preuves :** 22-dossier-sombre.png.

### UX271-08 — Terminer l’harmonisation des cibles tactiles (P2)

**Constat :** Le bouton Modifier du plan mesure 74,9 × 36 px ; les commandes principales observées atteignent 44 à 48 px. Il reste donc une exception au standard tactile du projet.
**Proposition :** Porter les actions secondaires de type bouton à une zone d’au moins 44 × 44 px, sans agrandir toute leur section. Auditer les commandes analogues des documents et filtres.
**Recette attendue :** Mesure des boîtes cliquables en portrait/paysage ; pas de collision entre cibles, focus visible et aucun débordement. Objectif de confort du projet, pas une affirmation de non-conformité WCAG AA pour 36 px.
**Sources concernées :** `src/portals/praticien/Dashboard.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 19-dossier-portrait.png.

### UX271-09 — Adapter l’état vide Entreprise (P2)

**Constat :** Sans mission, recherche, état et Effacer les filtres restent affichés ; le compteur indique 0 mission(s) sur 0. Le suivi commercial a déjà un état vide plus direct, centré sur le premier prospect.
**Proposition :** Réutiliser ce principe : expliquer la première étape et placer Créer mon premier accompagnement dans l’état vide. Montrer les filtres lorsque des missions existent ; distinguer absence de données et recherche sans résultat.
**Recette attendue :** Zéro mission, zéro résultat filtré et missions terminées ont trois messages distincts ; les filtres restent réinitialisables et les données existantes conservées.
**Sources concernées :** `src/spaces/entreprise/missions/MissionList.tsx`, `src/spaces/entreprise/EnterpriseShell.tsx`.
**Preuves :** 14-entreprise-vide.png, 17-commercial.png.

### UX271-10 — Rapprocher le choix de parcours de son aperçu (P1)

**Constat :** Le formulaire propose d’abord un parcours de 7 h par défaut parmi 11 choix. Sa description et son public ne deviennent lisibles qu’après défilement, alors que Créer est déjà visible.
**Proposition :** Présenter le besoin et le choix du parcours avec un aperçu court adjacent : public, durée, séances. Rendre le choix explicite, puis compléter entreprise/date/effectif. Préserver recherche, filtres et détails du matériel.
**Recette attendue :** En paysage, l’aperçu du parcours sélectionné est visible avant validation ; aucun parcours créé par défaut par inadvertance ; brouillon conservé à la rotation et au retour.
**Sources concernées :** `src/spaces/entreprise/preparation/NewMission.tsx`, `src/spaces/entreprise/preparation/MissionForms.tsx`.
**Preuves :** 15-nouvel-accompagnement.png, 16-parcours-detail.png.

### UX271-11 — Donner un accès direct aux rubriques de réglages (P2)

**Constat :** Le bloc de sauvegarde ouvert prend quasiment toute la vue paysage. Verrouillage, préférences, IA, stockage et installation se trouvent ensuite dans une longue liste.
**Proposition :** Ajouter des accès par rubrique : Données, Sécurité, Utilisation, Intégrations, Installation. Conserver un rappel de sauvegarde visible et l’accès rapide à l’export, sans ouvrir d’emblée tout le formulaire si l’utilisateur cherche une autre rubrique.
**Recette attendue :** Chaque rubrique accessible sans parcourir les champs de sauvegarde ; recherche ou liens profonds possibles ; message et état de sauvegarde non masqués.
**Sources concernées :** `src/portals/praticien/pages/Reglages.tsx`, `src/ui/styles/studio.css`.
**Preuves :** 18-reglages.png.

### UX271-12 — Transformer la notice en aide organisée (P2)

**Constat :** 32 rubriques mélangent usages et versions, avec un historique non chronologique. Les extraits s’arrêtent au milieu des mots ; la source les coupe après 110 caractères. La page mesure environ 3236 px en portrait.
**Proposition :** Séparer Démarrer, Par espace, Sauvegarde et dépannage, puis Nouveautés. Trier les versions et créer des résumés courts complets. Conserver recherche et anciens liens de rubrique.
**Recette attendue :** Retrouver sauvegarde ou première séance en deux choix maximum ; aucun mot tronqué ; recherche transversale et compatibilité des liens historiques.
**Sources concernées :** `src/portals/praticien/pages/Notice.tsx`, `src/app/navigation/controller.js`.
**Preuves :** 01-notice-portrait.png.

### UX271-13 — Un accent identifiable pour chaque espace (P1)

**Constat :** Ajout demandé pendant l’audit. La 2.70 applique le même accent bleu aux espaces ; les tokens et le registre des espaces offrent un point de centralisation.
**Proposition :** Proposition : Athlètes bleu #164DE5, Supervision violet #6D28D9, Cabinet rose foncé #A13D68, Entreprise vert canard #0F766E. Appliquer aux actions principales, onglets et sélection ; conserver surfaces neutres, noms d’espaces et couleurs sémantiques. Accueil et réglages transversaux restent neutres.
**Recette attendue :** Vérifier 4 espaces × clair/sombre × portrait/paysage, changement sans reste de couleur précédente, boutons et liens contrastés. Les portails héritent du contexte explicitement disponible ; sinon thème neutre. Aucun stimulus de respiration/EMDR recoloré.
**Sources concernées :** `src/spaces/registry.ts`, `src/app/navigation/controller.js`, `src/ui/styles/studio-tokens.css`, `src/ui/styles/studio.css`.
**Preuves :** 03-accueil-paysage.png, 14-entreprise-vide.png.

## Ordre de réalisation

1. Socle : UX271-13 (accents), 07 (contrastes), 08 (cibles) ; adopter des tokens sémantiques plutôt que réintroduire des couleurs dispersées.
2. Parcours fréquents : 01 (navigation), 03 (dossier), 04 (catalogue), 05 (passation), 06 (états).
3. Mise en page et aide : 02 (accueil), 09 et 10 (Entreprise), 11 (réglages), 12 (notice).

P1 = à traiter en premier pour le confort, la lisibilité ou la décision ; P2 = finition utile. Ce classement ne signifie pas une panne technique ni un risque clinique.

## Validation à prévoir

- Contrôler les mêmes formats avec noms longs, premier usage, plusieurs dossiers, brouillons, zéro résultat et clavier affiché.
- Tester quatre espaces et thèmes système/clair/sombre : contrastes, focus, tactile, navigation retour et rotation.
- Préserver liens existants, données locales, imports/exports, documents imprimés, questionnaires et hors ligne. Relancer les suites existantes, compléter les cas visuels observés ici.
- Faire une recette physique iPad/Safari, clavier tactile et VoiceOver avant de déclarer la couverture tablette complète.

## Références et limites

Contraste : le critère WCAG 2.2 1.4.3 demande 4,5:1 pour les petits textes ; le lien observé est à 3,67:1. [W3C](https://www.w3.org/TR/WCAG22/#contrast-minimum). La cible de 44 px est le standard de confort du projet ; ne pas confondre avec le minimum AA de 24 px et ses exceptions ([2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)).

Audit heuristique et mesures DOM, pas une étude avec utilisateurs ni une certification WCAG. Pas de validation iPad/Safari physique, VoiceOver, zoom navigateur 200 %, paiements, IA ou Drive. Aucun lien actif de coach supervisé disponible ; ces interfaces protégées ne sont pas réauditées ici. Aucune nouvelle passation client externe envoyée. Les essais utilisent des données fictives de profil local temporaire ; aucune donnée de production modifiée.

Rapport illustré : `/Users/mazzana/.codex/visualizations/2026/10/24/audit-2.71/rapport.html`. Mesures JSON : `contraste-fil-ariane.json`, `cibles-tactiles.json`, `geometrie-volet.json`.

État : les 13 améliorations ont ensuite été développées à la demande de l’utilisateur. Recette et état de validation dans `docs/RECETTE-2.71.md`. La publication fera l’objet d’une demande distincte.

Publication du chantier en 2.87 après intégration de la 2.86 : voir `docs/RECETTE-2.87.md`.
