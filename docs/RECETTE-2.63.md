# Recette 2.63 — En-tête et accès entreprise

L’utilisation sur tablette est prioritaire. Les huit améliorations du header et la carte entreprise agrandie font partie de cette version.

## Modifications

1. Centre de séance et Respiration guidée regroupés dans Outils, avec leurs noms complets. Le bouton Outils indique qu’une séance est en cours ; son temps est visible sur tablette et disponible dans son nom accessible sur téléphone.
2. Titre de la page et personne concernée hiérarchisés ; noms longs autorisés sur plusieurs lignes. Le rail et les progressions fixes utilisent la hauteur réelle du header.
3. Retour nommé selon sa destination. Dans Entreprise, retour à la mission/liste, sortie vers l’accueil et réduction d’une animation active sont distingués.
4. Sélecteur commun Athlètes, Supervision, Cabinet et Animation en entreprise. Il reste visible sur tablette et se retrouve dans Outils sur téléphone ; il fonctionne aussi depuis Entreprise.
5. Commandes du header et des menus d’au moins 44 px, espacement de 8 px et marges latérales de 16 px. Menus défilables si la hauteur disponible est faible.
6. Signature Mental Win et lien externe dans À propos, dans les réglages. Le nom du dossier est moins répété dans le rail et le fil d’Ariane. Réglages directement accessibles à l’accueil.
7. Mode tablette avec espace et Outils nommés ; recherche en icône jusqu’à 1 100 px pour protéger le contexte. Marque complète réintroduite à partir de 1 200 px.
8. Incident explicitement nommé sur téléphone ; Aide incident reste visible sur tablette et ordinateur.

La carte Animation entreprise conserve l’agrandissement demandé : minimum 200 px sur téléphone, 220 px sur tablette et ordinateur ; texte dans un bandeau sombre et image de groupe dégagée.

## Contrôle automatique

Exécuter `sh tools/check.sh full` avec les dépendances décrites dans le README. Aucun test ne dépose de données en production.

`tools/header-ux.cjs` utilise des dossiers fictifs, teste les vraies commandes de séance et de respiration et utilise le vrai service worker pour le hors-ligne. Il vérifie :

- tablettes tactiles : 768 × 1 024, 810 × 1 080, 820 × 1 180 en portrait ; 1 024 × 768 et 1 180 × 820 en paysage ; deux de ces formats en thème sombre ;
- téléphones 320 × 740 et 390 × 844, et ordinateur 1 440 × 900 ;
- dimensions tactiles, absence de chevauchement et de débordement, titre complet, recherche directe, bonne personne dans la séance et données conservées après changement d’espace ;
- confinement du clavier, Échap, restauration du focus, fermeture de la seule fenêtre active et absence d’erreur JavaScript ;
- rotation portrait/paysage avec le menu ouvert et positionnement sous le header Entreprise multiligne ;
- nom long, équivalent de zoom à 200 % (largeur CSS divisée par deux, densité doublée), défilement du header et position du rail ;
- signalement et reprise d’une séance active ; respiration et changement d’espace après rechargement réellement hors ligne.

Les parcours existants couvrent également les destinataires, les accès supervisés simulés, les séances, les sauvegardes, les espacements et les ateliers entreprise. Les harnais d’espacement et entreprise ouvrent désormais les commandes selon la nouvelle navigation.

## Limites

La matrice tactile est exécutée dans Chrome/Playwright. Elle ne remplace pas un essai sur un iPad physique avec Safari et VoiceOver. Le contrôle de zoom ne simule pas toutes les options de taille de texte du système.

## Résultat de la recette

Le contrôle complet est réussi : 3 739 cotations, 55 contrôles sauvegarde/import/hors ligne, 21 contrôles de boîte, 158 destinataires/supervisés, 131 praticien, 447 du header, 247 d’espacement, 492 entreprise, 51 parcours UX, 201 écrans et 130 passations. La carte entreprise passe aussi cinq configurations. Aucune erreur JavaScript détectée dans ces parcours.

Le test du header couvre également la superposition au-dessus de la navigation inférieure, l’accès à la dernière commande du menu et la pleine largeur des boutons, y compris au zoom. Le contrôle d’accueil conserve sa vérification des commandes visibles et de l’absence de réserve pour une barre masquée ; le pied illustré peut défiler avec la carte entreprise agrandie.
