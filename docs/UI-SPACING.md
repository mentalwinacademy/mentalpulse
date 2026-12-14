# Espacements communs — 5.12.23

La géométrie partagée est définie dans `src/ui/styles/studio-tokens.css` et appliquée par les composants de `studio.css`. Les fichiers tablet conservent les adaptations métier, la navigation et les outils spécialisés ; ils ne définissent pas une seconde échelle globale.

| Relation | < 600 px | 600–999 px | ≥ 1000 px |
|---|---:|---:|---:|
| Gouttière | 16 | 24 | 32 |
| Haut de page | 24 | 24 | 32 |
| Carte standard | 16 | 20 | 24 |
| Section | 24 | 32 | 32 |
| Champ / libellé | 16 / 8 | 16 / 8 | 16 / 8 |
| Commande standard / compacte | 48 / 44 | 48 / 44 | 48 / 44 |

L’échelle est 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px. Contrôles, cartes et dialogues utilisent respectivement les rayons 8, 12 et 16 px. Les grilles de choix conservent un rythme compact de 12 px identique aux choix hors grille. Les composants consomment les tokens sémantiques : page-gutter, page-top, section-gap, card-padding, card-gap, field-gap, label-gap, actions-gap et control-height.

Le dossier reste replié par défaut sur tablette paysage et peut être ouvert explicitement. À état ouvert comparable, le rail d’accueil et celui du dossier partagent 268 px pour conserver les libellés longs et le même axe de contenu. Les fenêtres et portails utilisent border-box. Un ResizeObserver mesure les barres réellement présentes, y compris après masquage ou retour à la ligne : leur hauteur compose bottom-occlusion. La marge finale de lecture s’ajoute à cette mesure.

## Corrections issues de l’audit

1. Options des suivis : suppression du découpage par la liste ; hit testing des deux boutons et report réel du rappel.
2. Premier accueil : empilement des actions et libellé Espaces insécable à petite largeur.
3. Fin de page : réserve calculée selon les barres affichées, notamment dans Réglages.
4. Axes : gouttières communes et rail commun ; Entreprise, séance et outils consomment les mêmes tokens.
5. Cartes : padding responsive partagé ; accordéons Réglages alignés sur ce padding.
6. Rythme : relations titres, descriptions, sections, cartes et grilles explicites.
7. Formulaires : padding de contrôle, label, aide et actions centralisés ; bibliothèque débarrassée des espacements inline redondants.
8. Fenêtres et portails : dimensions extérieures cohérentes et dialogue défilant dans le viewport dynamique.
9. Rayons : tokens dédiés par rôle dans le système partagé.
10. Cascade : contrats regroupés dans les fichiers existants, sans nouvelle couche globale de correctifs.
11. Bibliothèque d’exercices : résolution des dimensions et sections selon le contexte avant affichage ; écran de secours stylé et détecté par le test d’écrans.

## Exceptions à préserver

La typographie dense des métadonnées, les badges, les tableaux, les cartes d’atelier et les commandes compactes gardent des variantes locales. Les dimensions de lecture sont distinctes des tableaux et outils de travail. Les styles inline de documents et les anciens styles de repli ne sont pas remplacés mécaniquement : leurs contrats d’impression doivent rester indépendants. La géométrie EMDR et les animations respiratoires restent des paramètres fonctionnels. Les zones de sécurité sont incluses dans les barres mesurées et les outils autonomes.

## Vérification

`sh tools/check.sh full` inclut `tools/layout-rhythm.cjs` et le balayage des écrans. Ce dernier échoue aussi sur un écran de secours ou une erreur console antérieure à la capture. `ADN_ALL_CAPTURES=1` conserve toutes les captures ; `ADN_SCREENS_OUT` et `ADN_LAYOUT_OUT` permettent de choisir les dossiers de preuves.

La recette d’harmonisation couvre 320, 390, 599, 600, 768, 999, 1000 et 1280 px, la première visite, les suivis, les barres présentes/absentes et les exercices basket/cabinet/coach. Les suites existantes vérifient notamment le mode sombre, les portails, les pieds fixes, les ateliers et l’impression. Les essais Chromium locaux ne remplacent pas un passage manuel Safari/iOS sur appareil.

## Finition de production — 5.12.24

Les listes usuelles découpent leurs surfaces à leur rayon. Les suivis utilisent une enveloppe distincte (`followup-list`) : chaque ligne possède une seule bordure, les surfaces internes portent leurs coins et le menu déborde librement. Le focus des lignes usuelles reste dessiné à l’intérieur de l’enveloppe.

Les options se ferment à Échap (avec retour du focus), au clic extérieur, à la sortie clavier et à la navigation. Une ouverture en ferme une autre, au clic comme au clavier. Les libellés supplémentaires traitent séparément zéro, un et plusieurs suivis.

Sous 600 px, l’en-tête Entreprise réserve une rangée aux commandes et une rangée complète au contexte. Le titre peut se répartir entre des mots, jamais entre des caractères arbitraires. L’en-tête praticien tronque ses textes avec une ellipse ; leur contenu complet reste dans le DOM et dans l’attribut title, ainsi que dans la page du dossier.

Le CTA du catalogue et sa description forment un groupe responsive : la description passe intégralement à la ligne lorsque la place manque. La recette `tools/production-ui.cjs` vérifie les six défauts de l’audit, avec captures en clair et sombre, de 320 à 1280 px.
