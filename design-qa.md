# Design QA — Studio précis, 2.70

## Cible et environnement

- Référence choisie : `/Users/mazzana/.codex/generated_images/01a16319-eaf3-7960-a494-bf2e20c35f44/exec-ee0f3f65-9d16-4169-8caa-2958b87beb4f.png` (proposition 1).
- Référence : 1505 × 1045 pixels ; normalisation visuelle dans un cadre CSS de 1180 × 820, `object-fit:contain`, sans étirement.
- Implémentation : `http://127.0.0.1:4174/demo`, app React existante compilée, viewport 1180 × 820, deviceScaleFactor 1.
- État de comparaison : Entreprise / Accompagnements, clair, deux missions fictives, progrès 2/5 et 1/5. Les libellés d’ateliers sont ceux des vrais programmes ; les dates et organisations sont fictives.
- Capture implémentation : `/Users/mazzana/.codex/visualizations/2026/10/24/studio-2.70/demo-entreprise.png`.
- Comparaison simultanée complète (2360 × 820) : `/Users/mazzana/.codex/visualizations/2026/10/24/studio-2.70/comparaison-entreprise-finale.png`.
- Comparaison focalisée des lignes/actions (2360 × 380) : `/Users/mazzana/.codex/visualizations/2026/10/24/studio-2.70/comparaison-detail.png`.

## Historique et corrections

1. Première implémentation : liste regroupée et palette conformes, mais trois commandes verticales rendaient chaque ligne trop haute. Correction : action principale puis ligne de commandes secondaires sur tablette large. Comparaison après correction conservée dans les deux fichiers ci-dessus.
2. Espacement partagé : le padding des cartes augmentait aussi les accordéons fermés et créait une réserve de bas de page à l’accueil. Correction : padding spécifique aux cartes ouvertes ; bas de page accueil de 32 px. Recette d’espacements : 247 contrôles réussis.
3. Petits écrans : les notes du portail destinataire dépassaient à 320 px. Correction : grille automatique à colonnes de 44 px minimum. Passations destinataires et supervisés : 158 contrôles réussis.
4. Mode sombre : les états sélectionnés utilisent le bleu d’action à texte blanc et non le bleu clair des liens. Contraste mesuré sur les réponses sélectionnées en clair et sombre par `tools/studio-design.cjs`.
5. Illustration de l’accueil : restauration du fond translucide de l’icône Entreprise après harmonisation des listes, afin de préserver le contraste de l’icône blanche. Capture finale : `1180x820-light-accueil.png` dans le dossier de recette.

## Revue visuelle

- Typographie : police système disponible hors ligne, hiérarchie titre/nom de mission/texte secondaire, texte de saisie de 16 px. Pas de dépendance au chargement d’une police distante.
- Rythme : sidebar de 224 px, marges principales de 32 px, liste de missions regroupée, séparateurs fins, rayons de 8 à 12 px. Portrait : commandes sur une ligne distincte sous le contenu ; mobile : progression puis prochaine étape.
- Couleurs : canvas blanc, navigation ardoise claire, texte bleu nuit, action bleue ; équivalents sombres et alertes sémantiques.
- Images : réemploi des images locales des espaces ; proportions et cadrage conservés. Aucun nouvel asset raster nécessaire à la référence sélectionnée.
- Contenu : maintien du vocabulaire de l’application et des programmes réels. L’avatar de compte et les données inventées par la maquette ne deviennent pas de nouvelles fonctions produit.
- Adaptations intentionnelles : accès à l’aide incident, retour Accueil et commandes secondaires de chaque mission conservés. Le sélecteur Espaces reste dans l’en-tête pour garder son fonctionnement et son ancrage sur tablette.
- Pas de P0/P1/P2 visuel restant dans les états inspectés. La maquette sert de langage visuel ; la déclinaison préserve les fonctions du produit existant.

## Vérification du rendu et des interactions

Chrome réel via Playwright, profils temporaires ; 1180×820, 1024×768, 768×1024, 390×844, 320×740, modes clair et sombre. Navigation par lien et clavier, recherche/filtrage des missions, préparation, progression accessible, accès administration protégé, portail sans lien, respiration autonome, absence de débordement et conservation des données.

235 contrôles de design réussis ; aucune erreur de rendu JavaScript. Les suites fonctionnelles complémentaires sont détaillées dans `docs/RECETTE-2.70.md`.

Limites : pas de validation physique iPad/Safari/VoiceOver. Les tests des services utilisent des fixtures locales, jamais de paiement réel ni de compte supervisé réel.

final result: passed


## Recette d’évolution 2.71

La direction Studio précis est conservée. Les 13 recommandations approuvées sont suivies dans `docs/RECETTE-2.71.md`. Comparaison du dossier 2.70/2.71 à 1024×768, même thème clair et dossier fictif : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.71/comparaison-dossier.png`.

Captures actuelles inspectées en 768×1024, 1024×768, 1180×820 et 390×844, clair/sombre. Accents et liens vérifiés en thème système et explicite. La grille de l’accueil conserve des cartes d’au moins 220 px ; le catalogue et le bilan rendent leurs actions plus haut. La première version du tiroir et les cibles secondaires ont été corrigées après les tests clavier et la revue à 320 px. Captures stabilisées, réduction du mouvement respectée.

Les surfaces restent neutres ; les accents de Supervision, Cabinet et Entreprise constituent la variation demandée. Images existantes et grande carte Entreprise conservées. Les exercices guidés gardent leurs stimuli. Résultat : validation locale réussie, avec les limites matérielles listées dans la recette.

## Recette 2.88 — Continuité et finitions tablette

- Même direction Studio précis et accents par espace. Pas de nouveau kit UI ou dépendance.
- Contraste du tableau d’imagerie corrigé et vérifié en thèmes système/explicites clair et sombre ; détail des notes absentes conservé.
- Menu résultat : bordure continue, priorité à Continuer sur une passation partielle, fermeture par Échap sans course entre le toggle natif et l’état React.
- Vue paysage : grande image Entreprise conservée, quatre espaces visibles avec reprise ; sidebar repliée pendant l’animation si le mode concentration est actif.
- Recette nouvelle : 333 contrôles tablette, 127 contrôles des protocoles/rapports et hors ligne. Captures et rapport dans `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.88/validation-visuelle.html`.
- Limites de support : Chrome aux formats tablette émulés ; iPad/Safari physique, clavier virtuel iPad et VoiceOver non validés. Enregistrement vocal vérifié dans son interface, sans prise micro physique.

## Recette 2.89 — cohérence des composants tablette

- Direction Studio précis et accents conservés. Douze améliorations approuvées, sans nouvelle dépendance.
- Reprise sous l’en-tête ; focus et fermeture des menus/du sommaire ; recherche des ressources et retour sans perte de position.
- Rendu vérifié en paysage, portrait, clair et sombre, jusqu’à 320 px ; noms longs et textes de labels sur deux lignes.
- Recette dédiée `tools/tablet-289.cjs`, complétée par les suites historiques. Rapport local : `/Users/mazzana/.codex/visualizations/2026/10/24/recette-2.89/validation-visuelle.html`.
- Limites : Chrome avec formats tablette émulés ; aucun iPad/Safari, clavier virtuel ou VoiceOver physique. Les services externes sont simulés ; aucun envoi réel ni accès supervisé actif réel.
