# Illustrations de l’application — 2.63

Les neuf fichiers WebP fournis dans `public/images/` servent de repères d’orientation. Les boutons de l’accueil utilisent les images en arrière-plan, sous un voile sombre et du texte blanc. Depuis la 2.63, Animation entreprise utilise une carte plus haute (200 px sur téléphone, 220 px sur tablette et ordinateur) avec un bandeau de texte sombre et une image davantage dégagée. Les trois autres espaces gardent leur format compact. Les dossiers et les aperçus de parcours conservent des illustrations séparées du texte. Les illustrations sont décoratives (`alt=""`), sans remplacer le nom d’un espace ou d’un sport.

| Fichier | Emplacement | Intention |
| --- | --- | --- |
| `sport-mental-coaching.webp` | Accueil, carte Athlètes | Identifier la préparation mentale sportive. |
| `leadership-mental-coaching-v2.webp` | Accueil, carte Supervision ; aperçu du parcours Dirigeants | Évoquer la réflexion et la prise de recul. |
| `executive-coaching.webp` | Accueil, carte Cabinet | Évoquer l’accompagnement individuel hors sport. |
| `team-workshop.webp` | Accueil, entrée Animation entreprise ; aperçu des parcours collectifs | Identifier le travail de groupe. |
| `basket-team-mental-coaching.webp` | En-tête d’un dossier basket renseigné | Situer le dossier dans sa discipline. |
| `golf-mental-coaching-v2.webp` | En-tête d’un dossier golf renseigné | Situer le dossier dans sa discipline. |
| `tennis-mental-coaching.webp` | En-tête d’un dossier tennis renseigné | Situer le dossier dans sa discipline. |
| `combat-mental-coaching.webp` | En-tête d’un dossier combat renseigné | Situer le dossier dans sa discipline. |
| `business-talk.webp` | Aperçu du parcours Atelier ponctuel | Évoquer une intervention devant un groupe. |

Les dossiers en création et les autres disciplines gardent leur en-tête habituel. Les images ne sont pas ajoutées aux questionnaires, aux résultats ou aux documents exportés ; les illustrations d’interface sont masquées à l’impression.

Les dimensions sont réservées pour éviter les déplacements de contenu au chargement. L’accueil et les aperçus utilisent le chargement différé. Les fichiers fournis restent inchangés (environ 1 Mo au total). Le build ajoute les WebP au cache d’installation : après installation complète de la nouvelle version, tous sont disponibles hors ligne, même avant la première visite de leur écran.

Sources : `src/shell.html`, `src/newnav.js`, `src/entreprise.js`, `src/build.py`. Construire avec `python3 src/build.py` ; ne pas modifier les pages générées.

## Vérification initiale 2.60

- Largeurs 320, 390, 768 et 1440 px, modes clair et sombre ; navigation au clavier et premier accès hors ligne aux illustrations.
- Les boutons Athlètes et Supervision passent de 132 à 112 px sur téléphone ; Cabinet reste à 84 px et Animation entreprise à 82 px. Sur ordinateur, les trois espaces mesurent 112 px au lieu de 132 px. Aucun bouton illustré n’est plus haut qu’en 2.59 aux quatre largeurs contrôlées.
- Texte blanc et voile sombre dont l’opacité minimale est de 66 % : contraste minimal théorique de 5,88:1 même au-dessus d’un pixel blanc. Le fond de repli reste sombre si l’image est indisponible.
- Contrôle complet réussi, puis contrôle rapide et 246 contrôles d’espacement rejoués après le passage des images en fond. Recette dédiée : 109 vérifications, plus 22 avec un nom long. Aucune erreur JavaScript ni débordement détecté.

## Ajustement 2.63

- Carte Animation entreprise : 200 px sur mobile, 220 px sur tablette et ordinateur ; image visible au-dessus du bandeau de texte.
- Vérifié à 320, 390, 768 et 1440 px et en sombre à 390 px : image chargée, au moins 100 px de scène dégagée, aucun débordement ; clic dans la zone d’image et ouverture au clavier opérationnels. Aucune erreur JavaScript ou console. Contrôle rapide réussi.
