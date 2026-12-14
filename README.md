# ADN Win

Appli personnelle de Darius (Mental Win) : profilage d'athlètes, tests mentaux, cabinet, supervision de coachs, animation entreprise. PWA hors ligne, données en local sur l'appareil.

- Sources dans `src/` ; `python3 src/build.py` génère `public/index.html` (ne jamais l'éditer à la main), `public/sw.js` (version), les pages légales, la page de respiration et le paquet des supervisés `functions/_lib/sup-bundle.js`.
- `functions/api/box/[id].js` + `wrangler.jsonc` : boîte aux lettres chiffrée (Cloudflare Pages, KV `BOX`).
- `public/_headers` : en-têtes de sécurité (CSP, Referrer-Policy).
- Publication : un push sur `main` met en ligne (Cloudflare Pages, projet adn-win, dossier `public`, aucune commande de build).

## Contrôler avant de pousser

```sh
npm ci                       # installation reproductible des dépendances frontend
python3 src/build.py          # obligatoire après toute modification de src/
node tools/scoring.test.js    # cotation du moteur, sans navigateur
node tools/backup.test.js     # sauvegarde, import et hors-ligne, sans navigateur
npm run test:stripe           # webhooks signés et API Stripe simulée, sans accès à un compte réel
sh tools/check.sh             # build, dérive, syntaxe, version, cotation, fumée Playwright
sh tools/check.sh full        # + tous les écrans (mobile / sombre / bureau) et tous les tests (durée variable selon la machine)
```

`sh tools/check.sh` exige Node ≥ 22.12, Python 3 et Playwright. React 19, TypeScript strict et Vite compilent cinq entrées indépendantes (praticien, administration, client, coach supervisé et respiration) ; Python assemble ensuite les pages et les paquets serveur. `npm run serve` sert le résultat sur http://127.0.0.1:4173 (les API Cloudflare ne sont pas simulées par ce serveur). Installation des outils de test :

```sh
pip install -r tools/requirements.txt
python3 -m playwright install chromium
```

Le service worker, le hors-ligne, l'export / import et l'IA se vérifient aussi à la main (voir `CLAUDE.md`). `CHROMIUM=/chemin/vers/chromium` permet d'imposer un navigateur aux harnais.

La date de dernière sauvegarde est actualisée après confirmation de l'enregistrement ou du partage. Pour un téléchargement classique, le navigateur ne confirme pas l'écriture sur disque : l'application annonce « Téléchargement lancé » et conserve la date précédente. Vérifier le fichier dans les téléchargements.

## Intégration continue et retour arrière

- `.github/workflows/check.yml` lance le contrôle sur chaque pull request et sur `main`, et le contrôle complet sur un pull request étiqueté `controle-complet` ou manuellement. En CI, `public/` et `functions/_lib/sup-bundle.js` doivent être commités à jour (la dérive fait échouer le contrôle).
- En cas de problème après une mise en ligne : Cloudflare Pages, projet adn-win, onglet des déploiements, puis « Rollback » vers le déploiement précédent ; corriger sur une branche et pousser. Le dépôt n'utilise pas de tags de version : le numéro `VERSION` de `src/build.py` fait foi.

Consignes détaillées et journal des versions : `CLAUDE.md` et `docs/JOURNAL.md`.

Le webhook Stripe relit l'abonnement courant avec la variable serveur existante `STRIPE_KEY` : un événement de paiement reçu en retard ne réactive pas un abonnement résilié. Aucun nouveau service ni binding n'est ajouté. Une clé restreinte doit permettre la lecture des abonnements ; une erreur de lecture renvoie `502` sans modifier les droits, afin que Stripe puisse réessayer. L'ordre de `event.created` ne sert pas à départager les événements, qui peuvent partager la même seconde ([documentation Stripe](https://docs.stripe.com/webhooks#event-ordering)).

Plan d'évolution validant React, TypeScript et Vite : [plan de migration](docs/PLAN-MIGRATION-REACT.md). Il détaille les espaces métier, les interfaces administrateur/praticien, client et coach supervisé, les outils de coaching partagés, la matrice des droits, les lots et les vérifications ; un **pull Git est obligatoire avant toute modification de structure**. Le pull a été effectué avant les changements. Les cinq entrées et les interfaces métier, y compris le commercial Entreprise, sont migrées en React ; les moteurs métier JavaScript validés restent isolés derrière leurs adaptateurs. Voir [architecture et état réel](docs/ARCHITECTURE-REACT.md) et [recette](docs/RECETTE-MIGRATION-REACT.md).

Le contrôle complet des parcours destinataires utilise aussi Playwright côté Node : `npm install --prefix tools`, puis `npx --prefix tools playwright install chromium` (ou fournir `CHROMIUM`). `sh tools/check.sh full` exécute ces parcours avec un serveur local et un KV en mémoire ; aucune donnée n’est déposée en production.

Les trois harnais entreprise (`enterprise-ux.cjs`, `enterprise-reliability.cjs`, `enterprise-continuity.cjs`) sont inclus dans le contrôle complet. La recette 2.59 détaille les références commerciales, la conversion en groupes, le planning et la protection du partage individuel : `docs/RECETTE-2.59.md`.

Le contrôle complet inclut aussi `tools/header-ux.cjs` : navigation entre les espaces, menus tactiles et clavier, noms longs, séance active et accès hors ligne. La matrice privilégie les tablettes en portrait et paysage ; les détails sont dans `docs/RECETTE-2.63.md`.

## Où modifier le code

- `src/entries/` : assemblages praticien, client, coach supervisé, administration et respiration.
- `src/portals/` : interfaces propres à chaque public ; `legacy/` isole leurs adaptateurs existants.
- `src/spaces/` : Athlètes, Cabinet, Supervision et Entreprise. Les composants React d’Entreprise séparent missions, préparation, animation, restitution et commercial.
- `src/coaching-tools/questionnaires/` : contenus des questionnaires, guides et exercices, avec leurs identifiants inchangés. `src/core/questionnaires/legacy/engine.js` est leur moteur commun.
- `src/coaching-tools/` : catalogue et outils de respiration, de séance et EMDR.
- `src/core/` : droits, contrats de stockage, cotation, documents, échanges et IA.
- `src/ui/` et `src/app/header/` : composants réutilisables, montage React et éléments du header.
- `src/sources.py` : correspondance entre les identifiants historiques de build et les nouveaux chemins. `src/app/navigation/controller.js` adapte la navigation praticien.

La publication reste statique sur Cloudflare Pages, avec les mêmes Functions et le même KV. Le déploiement doit inclure `public/assets/` et `public/admin/`. Aucun secret administrateur n’entre dans les bundles Vite.

Architecture et état de la migration : [ARCHITECTURE-REACT.md](docs/ARCHITECTURE-REACT.md). Résultats détaillés : [RECETTE-MIGRATION-REACT.md](docs/RECETTE-MIGRATION-REACT.md).
