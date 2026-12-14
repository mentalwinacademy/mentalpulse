# Recette 2.57 — Animation en entreprise

Branche `codex/ux-entreprise-2.57`, à partir de la 2.56 (`a9abb55`). Les douze améliorations de l’audit sont développées dans les sources, puis les fichiers publiables sont régénérés avec `src/build.py`.

| Point | Changement | Contrôle utile |
| --- | --- | --- |
| 1 | Missions en cours placées avant les ressources et la gestion commerciale ; reprise directe de l’atelier. | Reprise du bon accompagnement et de la bonne étape ; missions terminées séparées. |
| 2 | Recherche par mot-clé, filtre par catégorie et aperçu complet du public, des séances, de la durée et du matériel. | Recherche avec et sans accent, filtre vide, création désactivée sans résultat, identité et date conservées. |
| 3 | Action principale selon l’état : préparer, reprendre ou consulter le bilan ; relance d’une séance terminée dans les autres actions avec confirmation. | États existants conservés, confirmation avant relance, aucun effacement du bilan et des notes. |
| 4 | Prochaine séance mise en avant ; après clôture, proposition de préparer la suite. | La séance terminée demeure consultable, la suivante devient prioritaire après rechargement. |
| 5 | Compteur de préparation, documents regroupés avec le matériel et lancement accessible dans le pied fixe. | Cases persistées, retour d’une fiche à la préparation, lancement possible même si tout n’est pas coché. |
| 6 | Bandeau permanent : étape, chrono, pause et reprise ; mention explicite de la pause près du chrono. | Chrono arrêté pendant la pause, reprise correcte et visibilité après défilement. |
| 7 | Sommaire des étapes avec accès direct et confirmation des sauts vers l’avant. | Annulation sans mutation, saut confirmé, étapes intermédiaires non marquées comme effectuées et focus sur l’étape. |
| 8 | Script et repères en deux colonnes sur grand écran ; repères repliables sur mobile. | Six configurations, petite hauteur et texte agrandi, navigation et absence de débordement. |
| 9 | Commande Écran groupe accessible dans le bandeau, aperçu public et état du second écran. | Vraie seconde fenêtre, synchronisation, pause, fermeture et absence des notes privées dans le contenu projeté. |
| 10 | Bilan organisé en informations collectives, notes internes et recommandations ; champs mobiles alignés ; enregistrement et aperçu actualisés. | Persistance immédiate à la sortie, erreur de stockage visible puis reprise, notes internes exclues de la restitution. |
| 11 | Commercial en quatre rubriques : Informations, Proposition, Organisation et Facturation. | Montants et données conservés entre rubriques, devis accessible, conversion et réouverture sans doublon. |
| 12 | Espacements des commandes, cibles tactiles de 44 px, focus visible et aide incident accessible. | En-tête à 44 px, clavier contenu dans la fenêtre, aide depuis la création, pas de débordement. |

## Vérifications

```sh
python3 src/build.py
node tools/enterprise-ux.cjs
sh tools/check.sh full
```

`CHROMIUM` peut désigner l’exécutable Chrome. `ADN_ENT_OUT` choisit le répertoire des captures et du bilan JSON. Le nouveau harnais est intégré au contrôle complet.

La recette utilise des organisations et notes fictives dans des contextes Chrome temporaires. Elle couvre 320, 390, 768, 1280 et 1440 px en clair, 390 px en sombre, une hauteur de 568 px et du texte agrandi. Un accompagnement au format 2.56 est repris avec sa préparation, ses notes et son état. Le vrai service worker est utilisé pour le rechargement hors ligne.

Le harnais praticien existant suit désormais la commande de pause dans le bandeau, et ouvre la rubrique commerciale avant son accès. Le harnais d’espacement vérifie le numéro d’étape dans l’ensemble de la fenêtre : il est maintenant dans le bandeau permanent.

## Conservation

Les catalogues des onze parcours, des 81 fiches, des scripts, des thèmes, des règles d’incident et de la grille tarifaire sont comparés à la 2.56 par exécution des deux sources dans des contextes isolés. Les contenus et les montants sont identiques. Les données utilisent les clés existantes ; aucune migration destructive n’est nécessaire. Les notes internes demeurent exclues de la restitution.

Les saisies différées sont enregistrées avant navigation et fermeture ; le message d’état reflète le succès ou l’échec réel de l’écriture. La création d’un accompagnement depuis un prospect réutilise l’accompagnement lié lorsqu’il existe déjà.

## Limites

La projection est vérifiée dans une deuxième fenêtre Chrome ; aucun projecteur physique n’est utilisé. Le texte agrandi est simulé par styles. Aucun iPhone/Safari physique ni lecteur d’écran n’est évalué. Aucun paiement, message à une personne ou service externe n’est déclenché par cette recette. La bibliothèque de contenus conserve ses textes « À tester ».

## Résultats finaux

- Contrôle complet `sh tools/check.sh full` terminé avec succès sur les fichiers finaux.
- 220 contrôles entreprise, 246 d’espacement, 131 praticien et 158 destinataires/supervisés réussis.
- 3 739 vérifications de cotation, 55 de sauvegarde/import/hors ligne, 21 de boîte et 51 des parcours UX existants réussies.
- 201 écrans (67 mobile, 67 sombre et 67 bureau) et 130 passations réussis.
- Aucun débordement horizontal ni erreur JavaScript détecté dans ces contrôles.
- Ancien accompagnement repris, vraie reprise hors ligne, notice courante, seconde fenêtre de projection, saut annulable, erreur de stockage et reprise vérifiés.
- Captures examinées visuellement, notamment les commandes à 320 px avec texte agrandi et petite hauteur.
- Build reproductible : les 19 fichiers publiables et générés sont identiques avant et après une seconde génération.

Les captures, mesures et journaux locaux sont regroupés dans l’artifact de recette 2.57 ; le dépôt conserve la procédure et le harnais reproductibles.
