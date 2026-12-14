# Recette 2.56 — espacements, largeur utile et commandes fixes

Préparation du 23 octobre 2026 sur `codex/ux-espacements-2.56`, à partir de la 2.55 (`c7d2e1f`). Les douze points F01 à F12 de l'audit sont développés. Le numéro de version, la notice et les fichiers publiables sont régénérés depuis les sources.

## Correspondance avec l'audit

| Point | Changement | Vérification ciblée |
| --- | --- | --- |
| F01 | Libellé, champ, aide et erreur réunis dans un groupe ; 16 px entre groupes du formulaire d'accès. | Erreur e-mail accessible, valeurs conservées et aides adaptées aux trois offres. |
| F02 | Les labels de formulaire entreprise contenant une saisie deviennent des groupes en colonne, avec 6 px avant le contrôle et 16 px entre groupes. Les cases, radios et échelles conservent leur disposition. Les titres longs de l’en-tête reviennent à la ligne sans chevaucher les commandes. | Création d'un accompagnement ; parcours CRM et devis existants. |
| F03 | Grilles capables de rétrécir ; suppression d'un niveau de padding des cartes du bilan sur téléphone. | Champ de 254 px à 320 px, contre 228 px dans l'audit ; texte et données conservés. |
| F04 | Marge de lecture mobile du rapport et de la fiche séparée des marges d'impression. | Texte de 262 px à 320 px, contre 212 px ; règles papier et PDF conservées. |
| F05 | Retrait des enveloppes décoratives du sélecteur de tests sur mobile. | Recherche et lignes de 254 px à 320 px, contre 196 px ; sélection conservée pendant le filtrage. |
| F06 | Pied du sélecteur plus compact ; les commandes partagent une ligne quand leurs libellés tiennent et peuvent se réorganiser avec du texte agrandi. | Pied sous 112 px en affichage normal ; dernière option atteignable, commandes d'au moins 44 px. |
| F07 | Un seul padding d'en-tête pour les rubriques de séance ; traitement distinct du contenu ouvert. Même principe pour les réglages. | Rubrique de séance de 58 px, contre 85 px ; ouverture, fermeture et options disponibles. |
| F08 | L'espacement appartient à la grille ou à la case, sans addition des deux. | 12 px entre cases comparables avec et sans grille ; zones tactiles conservées. |
| F09 | Retraits des bandeaux de sauvegarde/import et des informations facultatives ; retrait de la réserve d'onglets sur l'accueil. | En-tête et contenu ouverts avec marge ; accueil vierge à 1280 × 900 sans défilement inutile. |
| F10 | Pied de l'atelier et prochaine étape dans le même conteneur centré que le corps. | Écart d'alignement de 0 px à 1280 et 1440 px ; pause, reprise et étape suivante opérationnelles. |
| F11 | Progression détaillée au début, puis compacte au défilement ; retour à la présentation détaillée en haut. | Hauteur compacte de 72 px ; stabilité au seuil, menu des blocs, focus et première réponse manquante. |
| F12 | Titre et précision des parcours sur deux lignes en mobile. | Métadonnées intégralement lisibles à 320 et 390 px. |

## Mise en œuvre

- Les identifiants de saisie, les événements de formulaire et les contenus des questionnaires restent inchangés.
- Les espacements récurrents utilisent des variables communes dans `src/shell.html`. Les ajustements de lecture du bilan et des documents sont limités au média écran mobile.
- Le panneau de progression partagé par l'application, les destinataires et les supervisés suit un repère dans le flux. Sa hauteur réelle fournit l'espace à réserver lors des sauts. Les observateurs et écouteurs sont retirés à la sortie du questionnaire.
- Le contrôle hors ligne du praticien lit désormais la version de `src/build.py`, au lieu d'attendre une version 2.55 figée. Il vérifie aussi la notice courante.
- `tools/spacing-ux.cjs` est intégré à `sh tools/check.sh full`. Il utilise des dossiers fictifs et une API d'administration simulée.

## Exécution

```sh
python3 src/build.py
sh tools/check.sh full
```

`CHROMIUM` permet de désigner l'exécutable Chrome. Le contrôle ciblé seul :

```sh
node tools/spacing-ux.cjs
```

Ses captures, PDF et mesures vont dans un répertoire temporaire, ou dans `ADN_SPACING_OUT` lorsqu'il est défini. Le fichier `mesures.json` conserve les dimensions relevées.

## Périmètre de vérification

La recette ciblée couvre 320, 390, 768, 1280 et 1440 px en clair, 390 px en sombre, et une hauteur de 568 px avec grossissement du texte par styles dans le choix des outils et la progression. La progression conserve une présentation détaillée en haut et se réorganise sur plusieurs lignes si le texte agrandi l’exige. Les tests vérifient les effets utiles : largeur de lecture, absence de débordement, accès aux options et commandes, navigation et conservation des données. Ils ne figent pas chaque marge au pixel.

La recette complète couvre aussi les destinataires et les supervisés, les séances et leurs exports, le clavier des fenêtres imbriquées, la sauvegarde, l'import et le rechargement réel hors ligne. Les captures ciblées sont examinées visuellement en complément des assertions.

## Résultats finaux

- `sh tools/check.sh full` terminé avec succès sur les sources finales.
- 246 contrôles d'espacement réussis : six configurations principales, texte agrandi et petite hauteur, clavier et navigation.
- 131 contrôles praticien et 158 contrôles destinataires/supervisés réussis.
- 3 739 vérifications de cotation, 55 de sauvegarde/import/hors-ligne et 21 du contrat des boîtes réussies.
- 51 contrôles des parcours UX existants, 201 écrans (67 mobile, 67 sombre et 67 bureau) et 130 passations réussis.
- Aucune erreur JavaScript ni débordement horizontal détecté par ces contrôles ; PDF A4 et export praticien également ouverts après rasterisation pour vérifier leur rendu.
- Vraie reprise hors ligne et notice 2.56 vérifiées ; aucune API dans le cache. Second build identique, contrôlé par empreintes des fichiers publiables.

## Limites

Chrome utilise des profils temporaires et des données fictives. Le grossissement du texte et la petite hauteur sont des simulations ; aucun clavier de téléphone physique, iPhone/Safari réel ou lecteur d'écran n'est évalué. Aucun accès supervisé actif n'était disponible. Les paiements, l'administration et les dépôts supervisés sont simulés ; les tests de boîte utilisent le vrai code avec un KV en mémoire. Aucun paiement, envoi de message ou déploiement Cloudflare n'est déclenché par cette recette.

Les questions, barèmes, tarifs et conditions n'ont pas été modifiés.
