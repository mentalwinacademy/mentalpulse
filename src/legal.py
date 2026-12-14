# -*- coding: utf-8 -*-
"""Textes juridiques d'ADN Win : source unique.
- CGU : acceptees par les supervises (ecran superv.js, injecte par build.py) et publiees sur /cgu/
- CONF : politique de confidentialite, publiee sur /confidentialite/
Syntaxe : un paragraphe par chaine ; une chaine commencant par '- ' est un element de liste ; **gras**.
Changer VERSION a chaque modification du texte des CGU : les supervises doivent alors les accepter de nouveau.
Textes redigés avec Darius et son epouse (avocate) ; points a confirmer : voir docs/JOURNAL.md (2.06)."""

VERSION = '2026-12-08-cgu8'
DATE = '15 octobre 2026'

CGU = [
 ('Article 1 : Éditeur', [
  "Les présentes conditions (les « Conditions ») régissent l'accès et l'utilisation de l'application web ADN Win par les coachs et préparateurs mentaux que l'éditeur accompagne (le « Coach accompagné »). L'application est éditée par :",
  "- **Nicaise KUDU** (connu sous le nom de Darius KUDU), entrepreneur individuel, exerçant sous la marque **Mental Win**",
  "- Adresse professionnelle : 37 rue Jean Claudeville, 33520 Bruges, France",
  "- SIRET : 438 705 659 00029",
  "- Contact : darius@mentalwin.fr",
  "- Régime fiscal : franchise en base de TVA, « TVA non applicable, art. 293 B du CGI »",
  "- Hébergeur : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis",
 ]),
 ('Article 2 : Objet et statut professionnel', [
  "ADN Win met à disposition du Coach accompagné, par un lien personnel, des questionnaires de repérage (les « tests »), leurs fiches et leurs outils de lecture, pour l'aider dans son activité d'accompagnement.",
  "Le service est exclusivement réservé aux professionnels agissant dans le cadre de leur activité libérale, indépendante ou salariée (coachs, préparateurs mentaux, éducateurs sportifs). Le Coach accompagné déclare agir à titre professionnel et reconnaît ne pas avoir la qualité de consommateur. En conséquence, aucun droit de rétractation de quatorze jours ne s'applique.",
 ]),
 ('Article 3 : Accès personnel et usages interdits', [
  "L'accès est personnel : un lien, un Coach accompagné. Le lien ne peut être ni prêté, ni partagé, ni revendu. Le Coach accompagné garde son lien confidentiel et prévient l'éditeur sans délai en cas de perte, de divulgation ou d'utilisation par un tiers, afin que l'accès soit révoqué.",
  "Sont interdits : copier, extraire ou republier le contenu de l'application, le revendre ou le sous-licencier, l'intégrer à un autre outil, contourner les restrictions d'accès. Les fiches vierges imprimées peuvent être remises aux personnes que le Coach accompagné accompagne, dans le cadre de cet accompagnement.",
  "L'éditeur peut suspendre ou retirer l'accès en cas de manquement aux Conditions, de partage du lien ou d'usage contraire à la loi.",
 ]),
 ('Article 4 : Essai gratuit et abonnement', [
  "- **Niveau gratuit** : le niveau « fiche » est gratuit.",
  "- **Essai** : le Coach accompagné peut bénéficier d'un essai gratuit de sept (7) jours du niveau complet, sans saisie de carte bancaire, limité à une fois par personne. À son terme, l'accès revient automatiquement au niveau « fiche », sauf souscription à l'abonnement.",
  "- **Prix** : dès l'ouverture de l'abonnement payant, annoncée au Coach accompagné par courrier électronique, le niveau complet est facturé 14,99 euros par mois, TVA non applicable (art. 293 B du CGI), avec reconduction mensuelle tacite.",
  "- **Paiement** : par carte bancaire, par l'intermédiaire d'un prestataire de paiement tiers (Stripe). Les conditions de ce prestataire s'appliquent à l'opération de paiement.",
  "- **Résiliation** : le Coach accompagné peut résilier à tout moment, par demande écrite à l'éditeur ou par le moyen indiqué lors de la souscription. La résiliation prend effet à la fin de la période mensuelle déjà payée, pendant laquelle l'accès reste ouvert. Aucun remboursement au prorata n'est accordé pour le mois entamé.",
  "- **Défaut de paiement** : l'accès au niveau complet est suspendu.",
 ]),
 ('Article 5 : Fonctionnement technique et données locales', [
  "L'application fonctionne dans le navigateur du Coach accompagné. Les données qu'il saisit (passations, brouillons, trame) sont enregistrées dans le navigateur de l'appareil utilisé. Pour que ces données le suivent d'un appareil à l'autre, une copie en est envoyée automatiquement au serveur de l'éditeur. Cette copie est chiffrée dans l'appareil du Coach accompagné avec une clé dérivée de celle que contient son lien personnel et que le serveur ne connaît pas : l'éditeur ne peut pas la lire. Elle est remplacée à chaque envoi et supprimée avec l'accès du Coach accompagné. L'éditeur ne reçoit en clair que ce que le Coach accompagné lui envoie volontairement : la trame d'accompagnement, par un bouton « Envoyer », et, pour l'offre « parcours coach sportif », les passations terminées du Coach accompagné, envoyées automatiquement. Chaque envoi est chiffré dans l'appareil du Coach accompagné avec une clé que contient son lien personnel et que le serveur ne connaît pas ; il est conservé au plus 60 jours, puis relevé et déchiffré par l'éditeur sur son appareil et effacé du serveur. Le Coach accompagné qui envoie les réponses d'un coaché s'assure que le repère ne contient aucun nom et que le coaché en est informé.",
  "Il appartient au Coach accompagné de conserver ce dont il a besoin : chaque résultat peut être imprimé ou enregistré en PDF, et certains outils peuvent être copiés en texte. Il lui appartient aussi de conserver son lien personnel : sans lui, la copie chiffrée ne peut pas être rouverte. La sauvegarde en fichier reste disponible. L'effacement des données du navigateur ou le changement d'appareil n'entraînent pas de perte tant que le lien est conservé ; en cas de perte du lien, la responsabilité de l'éditeur ne peut pas être engagée.",
  "**Point du jour des athlètes.** Lorsque le Coach accompagné propose un point du jour à ses athlètes, leurs réponses lui parviennent chiffrées et sont lues sur son seul appareil ; l'éditeur n'y a pas accès. Pour permettre l'accompagnement du Coach accompagné, son application transmet à l'éditeur quatre chiffres d'usage, sans aucun contenu ni repère d'athlète : le nombre d'athlètes ayant un point du jour actif, le taux de remplissage sur 28 jours, le nombre de signaux en attente et le nombre de signaux traités sur 28 jours.",
 ]),
 ('Article 6 : Nature des outils', [
  "Les tests sont des outils de repérage propres à l'application. Beaucoup ne sont pas des outils psychométriques validés. Leurs résultats sont des hypothèses de travail à explorer avec la personne : jamais un diagnostic, jamais un avis médical, psychiatrique ou psychothérapeutique. Le Coach accompagné reste seul responsable de sa lecture des résultats, de ses décisions et de ses échanges avec les personnes qu'il accompagne. Si une personne exprime une détresse, une douleur ou un danger, il l'oriente vers un professionnel de santé ou vers les services d'urgence adaptés.",
 ]),
 ('Article 7 : Données personnelles des personnes accompagnées', [
  "Pour les données des personnes qu'il accompagne, le Coach accompagné agit en qualité de responsable de traitement indépendant. Il s'engage à :",
  "- informer ces personnes et recueillir leur accord préalable avant toute passation, ainsi que celui de leur représentant légal lorsqu'elles sont mineures (moins de 18 ans) ;",
  "- n'enregistrer les personnes dans l'application que sous un repère (initiales ou numéro), jamais sous un nom en clair ;",
  "- limiter la durée de conservation de ces données et sécuriser son appareil.",
 ]),
 ('Article 8 : Intelligence artificielle', [
  "L'application n'envoie aucune donnée du Coach accompagné à un service d'intelligence artificielle. Le bouton « Copier pour mon IA » prépare un texte qui ne contient que le repère saisi par le Coach accompagné, sans nom, que le Coach accompagné choisit ou non de coller dans l'outil de son choix. Il vérifie que ce texte ne contient aucune information permettant d'identifier la personne, l'informe de l'usage d'un outil d'intelligence artificielle et respecte les conditions du fournisseur. L'éditeur n'a aucun contrôle sur cet outil tiers. L'IA peut se tromper : sa lecture n'est qu'un point de comparaison, la lecture du Coach accompagné et sa responsabilité priment.",
 ]),
 ('Article 9 : Propriété intellectuelle', [
  "Le Coach accompagné reçoit un droit d'usage personnel, non exclusif, non transmissible et limité à la durée de son accès, sur les tests, guides et exercices. Les contenus, textes et la marque Mental Win restent la propriété de l'éditeur. Certains tests reprennent des échelles ou des travaux de tiers : leurs droits restent à leurs titulaires.",
 ]),
 ('Article 10 : Responsabilité', [
  "L'application est fournie « en l'état ». L'éditeur ne garantit pas l'absence d'interruption ou d'erreur et décline toute responsabilité en cas d'inadéquation du service aux besoins du Coach accompagné, d'interruption liée aux réseaux ou à l'infrastructure, ou de perte des données enregistrées dans le navigateur.",
  "Dans toute la mesure permise par le droit applicable, la responsabilité totale de l'éditeur envers le Coach accompagné, pour tout dommage direct résultant de l'utilisation de l'application, est plafonnée au montant total des sommes effectivement versées par le Coach accompagné au cours des six (6) derniers mois. Cette limite ne s'applique pas en cas de faute lourde ou dolosive de l'éditeur.",
 ]),
 ('Article 11 : Modification, droit applicable et dispositions générales', [
  "- L'éditeur peut modifier les Conditions moyennant un préavis de trente (30) jours par courrier électronique ; le Coach accompagné qui les refuse peut résilier avant leur entrée en vigueur. Il les accepte de nouveau à sa première ouverture suivant la modification.",
  "- Les Conditions sont soumises au droit français. Tout différend fait l'objet d'une tentative de résolution amiable ; à défaut d'accord sous trente (30) jours, les tribunaux de Bordeaux sont compétents.",
  "- Si une clause est déclarée nulle, les autres restent applicables. Le fait de ne pas exercer un droit n'emporte pas renonciation. Les Conditions forment l'intégralité de l'accord. Les articles 9 et 10 et le droit applicable survivent à la fin de l'accès.",
 ]),
]

# Offre « athlète suivi » : l'abonné est un CONSOMMATEUR majeur (droit de rétractation, médiation de la consommation) ; texte distinct des CGU professionnelles ci-dessus.
# VALIDÉES par Darius le 27/10/2026 (version 2026-10-27-ath6, article 2 bis inclus) ; article 8 modifié et validé par Darius le 07/12/2026 (version 2026-12-07-ath7 : analyse automatique des suivis), relecture juridique à faire ; toute modification nouvelle = à refaire valider et changer VERSION_ATH. Médiateur : CM2C (convention du 15/10/2026, à retenir aussi dans les conditions de vente du coaching).
VERSION_ATH = '2026-12-07-ath7'
CGU_ATH = [
 ('Article 1 : Éditeur', [
  "Les présentes conditions (les « Conditions ») régissent l'accès et l'utilisation de l'application web ADN Win, offre « athlète suivi » (le « Service »), par toute personne majeure agissant à titre personnel (l'« Utilisateur »). L'application est éditée par :",
  "- **Nicaise KUDU** (connu sous le nom de Darius KUDU), entrepreneur individuel, exerçant sous la marque **Mental Win**",
  "- Adresse professionnelle : 37 rue Jean Claudeville, 33520 Bruges, France",
  "- SIRET : 438 705 659 00029",
  "- Contact : darius@mentalwin.fr",
  "- Régime fiscal : franchise en base de TVA, « TVA non applicable, art. 293 B du CGI »",
  "- Hébergeur : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis",
 ]),
 ('Article 2 : Objet, majorité et usage personnel', [
  "Le Service met à disposition de l'Utilisateur, par un lien personnel, des questionnaires de repérage propres à l'application, des parcours, des comptes rendus et des exercices, pour mieux se connaître et travailler sa préparation mentale. Les outils sont ouverts progressivement par l'éditeur, selon le suivi convenu avec l'Utilisateur, et un point (bilan et guidage) est fait avec lui environ une fois par mois. L'Utilisateur peut y apporter ses résultats s'il le souhaite.",
  "Le Service est **réservé aux personnes âgées de 18 ans ou plus**. L'Utilisateur confirme sa majorité avant la première utilisation. Une personne mineure ne peut pas utiliser le Service seule : elle est accompagnée par l'éditeur dans un cadre distinct, avec l'accord de son représentant légal.",
  "L'Utilisateur agit à titre personnel et a la qualité de consommateur.",
 ]),
 ('Article 2 bis : Contenu du forfait', [
  "Le forfait mensuel comprend : (a) l'accès à l'application, dans la limite des outils ouverts par l'éditeur ; (b) **une visioconférence d'une heure par mois** avec l'éditeur, ou deux visioconférences de trente minutes, à fixer d'un commun accord ; (c) la lecture, par l'éditeur, des réponses transmises entre deux séances, pour préparer la visioconférence.",
  "Toute visioconférence supplémentaire est facturée à part, au tarif de séance communiqué par l'éditeur avant d'être planifiée, et n'est jamais déclenchée sans l'accord de l'Utilisateur.",
  "Une visioconférence se décale ou s'annule en prévenant l'éditeur au moins 24 heures à l'avance. Passé ce délai, ou en cas d'absence, la visioconférence du mois est considérée comme réalisée. Les visioconférences non utilisées dans le mois ne sont pas reportées sur le mois suivant.",
  "L'éditeur ne s'engage pas sur un résultat sportif ou personnel : il s'agit d'un accompagnement, dont l'efficacité dépend aussi de l'implication de l'Utilisateur.",
 ]),
 ('Article 3 : Accès personnel', [
  "L'accès est personnel : un lien, un Utilisateur. Le lien ne peut être ni prêté, ni partagé, ni revendu. L'Utilisateur le garde confidentiel et prévient l'éditeur sans délai en cas de perte ou d'utilisation par un tiers, afin que l'accès soit révoqué. Sont interdits : copier, extraire ou republier le contenu, le revendre, contourner les restrictions d'accès.",
 ]),
 ('Article 4 : Prix, paiement, durée et résiliation', [
  "- **Prix** : le prix de l'abonnement, toutes taxes comprises (TVA non applicable, art. 293 B du CGI), est affiché sur la page de paiement avant toute validation.",
  "- **Paiement** : par carte bancaire, par l'intermédiaire d'un prestataire de paiement tiers (Stripe), dont les conditions s'appliquent à l'opération de paiement.",
  "- **Durée** : l'abonnement est mensuel et se renouvelle tacitement chaque mois.",
  "- **Résiliation** : l'Utilisateur peut résilier à tout moment, par demande écrite à l'éditeur. La résiliation prend effet à la fin de la période mensuelle déjà payée, pendant laquelle l'accès reste ouvert.",
  "- **Défaut de paiement** : l'accès est suspendu.",
 ]),
 ('Article 5 : Droit de rétractation', [
  "L'Utilisateur dispose d'un délai de quatorze (14) jours à compter de la souscription pour se rétracter, sans avoir à justifier de motif, en écrivant à darius@mentalwin.fr.",
  "Si l'Utilisateur demande l'accès immédiat au Service pendant ce délai, il reconnaît que, s'il se rétracte, il reste redevable d'un montant proportionnel à la période déjà utilisée jusqu'à la communication de sa décision de se rétracter. Le reste lui est remboursé dans les quatorze (14) jours suivant la rétractation.",
 ]),
 ('Article 6 : Nature des outils et santé', [
  "Les questionnaires sont des outils de repérage propres à l'application. Beaucoup ne sont pas des outils psychométriques validés. Leurs résultats décrivent la perception du moment : jamais un diagnostic, jamais un avis médical, psychologique ou psychothérapeutique, et ils ne remplacent pas un professionnel de santé.",
  "Les exercices et repères (sommeil, récupération, poids, alimentation, hydratation) sont généraux. Ils ne constituent ni un régime ni un plan individuel, et ne remplacent pas l'avis d'un médecin ou d'un diététicien du sport. En cas de douleur, de blessure ou de doute, consultez un médecin.",
  "En cas de détresse, d'idées suicidaires ou de danger, appelez le **3114** (numéro national de prévention du suicide, 24 h sur 24) ou, en urgence, le **15** ou le **112**.",
 ]),
 ('Article 7 : Données personnelles', [
  "Les réponses de l'Utilisateur sont enregistrées dans le navigateur de son appareil. Pour permettre le suivi convenu avec l'éditeur, chaque passation terminée lui est transmise automatiquement : elle est chiffrée dans l'appareil de l'Utilisateur avec une clé contenue dans son lien personnel, que le serveur ne connaît pas, conservée au plus 60 jours sur le serveur, puis relevée et déchiffrée par l'éditeur seul, sur son appareil, avant d'être effacée du serveur. L'éditeur s'en sert pour accompagner l'Utilisateur (bilan et guidage mensuels) et pour rien d'autre. L'effacement des données du navigateur, la perte ou le changement d'appareil font perdre les passations enregistrées : l'Utilisateur peut imprimer ou enregistrer en PDF ses résultats.",
  "L'éditeur conserve seulement les données nécessaires à l'accès et à l'abonnement (prénom ou nom saisi, adresse électronique, état de l'abonnement, acceptation des Conditions). Voir la politique de confidentialité : /confidentialite/. L'Utilisateur dispose des droits d'accès, de rectification, d'effacement et d'opposition, à exercer auprès de darius@mentalwin.fr.",
 ]),
 ('Article 8 : Intelligence artificielle', [
  "Les lectures et comptes rendus affichés par le Service sont construits par des règles, sur l'appareil.",
  "Si l'Utilisateur y consent par écrit, ses réponses, sans son nom (un repère les remplace), sont déposées dans l'espace de travail de l'éditeur (Google Drive) et analysées par un outil d'intelligence artificielle (Claude, Anthropic) pour préparer le suivi. L'éditeur relit tout avant de le lui remettre. L'Utilisateur peut retirer son accord à tout moment auprès de darius@mentalwin.fr.",
 ]),
 ('Article 9 : Propriété intellectuelle', [
  "L'Utilisateur reçoit un droit d'usage personnel, non exclusif, non transmissible et limité à la durée de son accès. Les contenus, textes et la marque Mental Win restent la propriété de l'éditeur.",
 ]),
 ('Article 10 : Responsabilité', [
  "Le Service est fourni dans le cadre d'une obligation de moyens. Rien dans les présentes Conditions n'exclut ni ne limite les droits légaux de l'Utilisateur en tant que consommateur, notamment la garantie de conformité des contenus et services numériques.",
 ]),
 ('Article 11 : Médiation, droit applicable', [
  "En cas de litige, l'Utilisateur peut d'abord écrire à darius@mentalwin.fr. À défaut de solution amiable, il peut recourir gratuitement à un médiateur de la consommation : le Centre de la Médiation de la Consommation de Conciliateurs de Justice (CM2C), 49 rue de Ponthieu, 75008 Paris, site : https://cm2c.net (saisine en ligne).",
  "Les Conditions sont soumises au droit français. L'Utilisateur consommateur peut saisir le tribunal de son lieu de résidence. Si une clause est déclarée nulle, les autres restent applicables. L'éditeur peut modifier les Conditions moyennant un préavis de trente (30) jours par courrier électronique ; l'Utilisateur qui les refuse peut résilier avant leur entrée en vigueur.",
 ]),
]

CONF = [
 ('1. Responsable du traitement', [
  "Nicaise KUDU (connu sous le nom de Darius KUDU), entrepreneur individuel (Mental Win), 37 rue Jean Claudeville, 33520 Bruges, darius@mentalwin.fr.",
 ]),
 ('2. Données traitées, finalités et bases légales', [
  "- **Coachs accompagnés.** Données : nom saisi par l'éditeur, adresse e-mail, niveau d'accès, tests autorisés, dates de création, d'expiration et de dernière ouverture, nombre d'ouvertures, empreinte cryptographique (SHA-256) du code du lien, version et date d'acceptation des Conditions. Le code du lien n'est jamais conservé en clair par le serveur. Dès l'ouverture de l'abonnement payant, les données de paiement sont traitées par Stripe, l'éditeur ne recevant que l'état de la transaction. Finalités : gestion de l'accès, facturation, sécurité. Bases légales : exécution du contrat (art. 6.1.b RGPD) ; intérêt légitime pour la sécurité de l'accès (art. 6.1.f).",
  "- **Retours des Coachs accompagnés et des athlètes suivis (dépôt chiffré).** La trame d'accompagnement envoyée par le Coach accompagné, ses passations terminées (offre « parcours coach sportif ») et celles de l'athlète suivi sont chiffrées (AES-256) dans l'appareil de la personne avant d'être déposées sur le serveur. La clé figure uniquement dans le lien personnel, après le « ~ », et n'est jamais transmise au serveur, qui ne peut donc pas lire le contenu. Le dépôt est conservé au plus 60 jours, relevé et déchiffré par l'éditeur sur son appareil, puis effacé du serveur. Finalité : permettre l'accompagnement et le suivi convenus. Base légale : exécution du contrat (art. 6.1.b RGPD) et, pour les réponses d'un coaché envoyées par un Coach accompagné, la responsabilité de ce dernier, qui en informe le coaché. Les autres passations restent dans le navigateur de la personne.",
  "- **Copie de synchronisation des Coachs accompagnés.** Les données saisies par le Coach accompagné (passations, brouillons, trame) sont conservées sous forme chiffrée (AES-256, une copie par accès, remplacée à chaque envoi) pour qu'elles le suivent d'un appareil à l'autre. La clé est dérivée de celle du lien personnel et n'est jamais transmise au serveur, qui ne peut pas lire le contenu. Conservation : jusqu'à la fin ou au renouvellement de l'accès, puis suppression. Base légale : exécution du contrat (art. 6.1.b).",
  "- **Athlètes et clients (boîte aux lettres éphémère).** Lorsque le praticien envoie un test par lien, les réponses sont chiffrées (AES-256) sur l'appareil de la personne avant d'être déposées sur le serveur. La clé de déchiffrement figure uniquement dans le lien, après le « # », et n'est jamais transmise au serveur. Finalité : acheminer les réponses vers le praticien, qui les relève et les déchiffre sur son appareil. Base légale : consentement (art. 6.1.a), recueilli avant la création du lien, ou auprès du représentant légal pour un mineur. La personne peut retirer son consentement avant la relève en demandant l'effacement du dépôt.",
  "- **Navigation.** Aucun cookie publicitaire, aucun traceur statistique, aucun outil d'analyse tiers. L'application enregistre dans le navigateur uniquement ce qui est nécessaire à son fonctionnement (code du lien, acceptation des Conditions, passations, brouillons). Cloudflare traite techniquement l'adresse IP des visiteurs pour distribuer et protéger le service.",
 ]),
 ('3. Durées de conservation', [
  "- **Coachs accompagnés** : pendant la durée de l'accès, puis 3 ans à compter de la fin de l'accès, puis suppression. Pièces comptables : 10 ans.",
  "- **Boîte aux lettres** : effacée lors de la relève par le praticien, ou au plus tard au bout de 30 jours en l'absence de relève. Un dépôt n'est relevé qu'une fois.",
 ]),
 ('4. Destinataires et sous-traitants', [
  "Les données ne sont ni cédées, ni vendues. Intervenants :",
  "- Cloudflare, Inc. : hébergement et distribution du service, stockage de la boîte aux lettres chiffrée.",
  "- Stripe Payments Europe, Ltd. : paiements, à l'ouverture de l'abonnement payant.",
  "- Google (Gemini) et Anthropic (Claude) : seulement lorsque le praticien choisit une analyse par intelligence artificielle, avec l'accord de la personne et sans son nom.",
  "- Google (Google Drive) et Anthropic (Claude) : seulement si la personne a donné son accord écrit à l'analyse automatique de ses retours ; ses réponses, sans son nom (un repère les remplace), sont déposées dans l'espace de travail du praticien puis analysées, et le praticien relit tout avant de lui remettre quoi que ce soit.",
 ]),
 ('5. Transferts hors Union européenne', [
  "Cloudflare, Inc. est établie aux États-Unis. Elle est certifiée au cadre de protection des données UE-États-Unis, et son contrat de traitement reprend les clauses contractuelles types de la Commission européenne, qui encadrent ces transferts. Les réponses déposées dans la boîte aux lettres sont, de plus, chiffrées avant leur dépôt.",
 ]),
 ('6. Sécurité', [
  "Chiffrement des réponses avant dépôt, clé hors serveur, hachage du code du lien, communications en HTTPS, aucun suivi.",
 ]),
 ('7. Mineurs', [
  "Pour une personne mineure, l'accord du représentant légal est recueilli avant toute passation.",
 ]),
 ('8. Vos droits', [
  "Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, d'opposition, de portabilité et du droit de retirer votre consentement à tout moment, par demande écrite à darius@mentalwin.fr. En cas de désaccord persistant, vous pouvez saisir la CNIL (3 Place de Fontenoy, 75007 Paris, cnil.fr).",
 ]),
 ('9. Modifications', [
  "Cette politique peut évoluer ; la date de la version en vigueur figure en tête de page.",
 ]),
]

# ---- Offre athlète suivi pour un MINEUR (28/10/2026, demandé par Darius : contrat entre les parents et lui, au profit de l'enfant). Le représentant légal est le Souscripteur (consommateur) ; le mineur est l'Utilisateur.
# VALIDÉES par Darius le 27/10/2026 (version 2026-10-28-min1) ; toute modification = à refaire valider et changer VERSION_MIN. Le contrat parents-praticien reste conclu en dehors de l'appli.
VERSION_MIN = '2026-10-28-min1'
def _sub(ps): return [p.replace("L'Utilisateur","Le Souscripteur").replace("l'Utilisateur","le Souscripteur") for p in ps]
def _build_min():
    by={t:ps for t,ps in CGU_ATH}
    out=[]
    for t,ps in CGU_ATH:
        if t.startswith('Article 1 :'): out.append((t,ps))
        elif t.startswith('Article 2 :'):
            out.append(('Article 2 : Objet, mineur et représentant légal',[
              "Le Service met à disposition de l'enfant mineur (l'« Utilisateur »), par un lien personnel, des questionnaires de repérage propres à l'application, des parcours, des comptes rendus et des exercices, pour travailler sa préparation mentale, dans le cadre d'un accompagnement convenu entre l'éditeur et son représentant légal (le « Souscripteur »).",
              "**Le Souscripteur est une personne majeure titulaire de l'autorité parentale** (ou le représentant légal de l'Utilisateur). Il accepte seul les présentes Conditions, souscrit l'abonnement et exerce les droits de l'Utilisateur. L'Utilisateur mineur utilise le Service avec l'accord et sous la responsabilité du Souscripteur, qui prend connaissance des réponses transmises à l'éditeur dans les conditions convenues entre eux.",
              "Un contrat d'accompagnement distinct est conclu entre l'éditeur et le Souscripteur, au profit de l'enfant ; les présentes Conditions ne portent que sur l'application. Le Souscripteur agit à titre personnel et a la qualité de consommateur.",
            ]))
        elif t.startswith('Article 2 bis'): out.append((t,_sub(ps)))
        elif t.startswith('Article 3 :'): out.append((t,ps+["Le Souscripteur veille à ce que l'enfant n'utilise l'application que dans le cadre de l'accompagnement convenu, et il garde le lien confidentiel."]))
        elif t.startswith('Article 4 :') or t.startswith('Article 5 :') or t.startswith('Article 10 :') or t.startswith('Article 11 :'): out.append((t,_sub(ps)))
        elif t.startswith('Article 6 :'):
            out.append((t,ps[:2]+["En cas de détresse ou de danger pour l'enfant, le Souscripteur et l'enfant peuvent appeler le **3114** (24 h sur 24), le **119** (Enfance en danger, gratuit, 24 h sur 24) ou, en urgence, le **15** ou le **112**. L'enfant est invité à parler à un adulte de confiance de ce qui le préoccupe."]))
        elif t.startswith('Article 7 :'):
            out.append((t,[
              "Les réponses de l'Utilisateur sont enregistrées dans le navigateur de son appareil. Pour permettre l'accompagnement convenu, chaque passation terminée est transmise automatiquement à l'éditeur : elle est chiffrée dans l'appareil avec une clé contenue dans le lien personnel, que le serveur ne connaît pas, conservée au plus 60 jours sur le serveur, puis relevée et déchiffrée par l'éditeur seul, sur son appareil, avant d'être effacée du serveur. L'éditeur s'en sert pour accompagner l'Utilisateur et pour rien d'autre.",
              "Le Souscripteur consent à ce traitement au nom de l'Utilisateur mineur et peut à tout moment demander l'accès, la rectification, l'effacement des données de l'enfant ou s'opposer à leur traitement, auprès de darius@mentalwin.fr. L'éditeur conserve seulement les données nécessaires à l'accès et à l'abonnement (nom saisi, adresse électronique du Souscripteur, état de l'abonnement, acceptation des Conditions). Voir la politique de confidentialité : /confidentialite/.",
              "L'éditeur n'accorde à l'enfant aucune confidentialité à l'égard des informations graves pour sa sécurité : si l'enfant paraît en danger, l'éditeur peut prévenir le Souscripteur et, si nécessaire, les services compétents.",
            ]))
        elif t.startswith('Article 8 :'):
            out.append((t,["Le Service n'envoie aucune donnée de l'Utilisateur à un service d'intelligence artificielle. Aucune analyse par intelligence artificielle n'est faite sur les réponses d'un mineur sans l'accord écrit préalable du Souscripteur."]))
        else: out.append((t,ps))
    return out
CGU_MIN=_build_min()

# Espace parent (5.12.142, demande de Darius du 07/12/2026) : espace sans frais du parent ou du représentant légal d'un athlète accompagné.
# TEXTE À FAIRE VALIDER (Darius et relecture juridique) ; toute modification = changer VERSION_PAR.
VERSION_PAR = '2026-12-07-par1'
CGU_PAR = [
 ('Article 1 : Éditeur', ["L'application web ADN Win, espace parent, est éditée par :"]+CGU_ATH[0][1][1:]),
 ('Article 2 : Objet', [
  "Les présentes conditions (les « Conditions ») régissent l'« espace parent » de l'application web ADN Win (le « Service »), mis à la disposition du parent ou du représentant légal (l'« Utilisateur ») d'un athlète accompagné par l'éditeur. L'Utilisateur y reçoit les documents et questionnaires que l'éditeur choisit de lui adresser, et peut y tenir un carnet de ses observations.",
  "L'espace parent ne constitue pas un accompagnement de l'Utilisateur. Il est fourni sans frais, pendant la durée de l'accompagnement de l'athlète, et peut être fermé par l'éditeur à tout moment.",
 ]),
 ('Article 3 : Accès personnel et code', [
  "L'accès se fait par un lien personnel, envoyé à l'adresse électronique de l'Utilisateur, et par un code que l'Utilisateur choisit à la première ouverture. Ce code est demandé à chaque visite. L'Utilisateur garde le lien et le code pour lui seul : il ne les communique à personne, **y compris à l'athlète**.",
  "Aucun document ni aucune réponse n'est conservé sur l'appareil après la fermeture de la page. En cas d'oubli du code, l'éditeur peut le réinitialiser sur demande à darius@mentalwin.fr. Après plusieurs codes erronés, l'accès est bloqué jusqu'à cette réinitialisation.",
 ]),
 ('Article 4 : Confidentialité de l’athlète', [
  "L'espace parent ne donne accès ni aux réponses, ni aux résultats, ni aux notes, ni aux propos de l'athlète. L'éditeur reste tenu au secret professionnel : ce qu'il choisit de transmettre à l'Utilisateur relève de son appréciation, dans l'intérêt de l'athlète.",
  "Lorsque l'athlète est majeur, rien de ce qui le concerne n'est communiqué à l'Utilisateur sans son accord.",
 ]),
 ('Article 5 : Données personnelles', [
  "Les réponses et notes de l'Utilisateur sont chiffrées sur son appareil avec une clé contenue dans son lien, que le serveur ne connaît pas, puis relevées et déchiffrées par l'éditeur seul, sur son appareil, avant d'être effacées du serveur. Elles servent à l'accompagnement de l'athlète et à rien d'autre ; elles ne sont jamais montrées à l'athlète.",
  "L'éditeur conserve seulement les données nécessaires à l'accès (nom, adresse électronique, empreinte du code). Voir la politique de confidentialité : /confidentialite/. L'Utilisateur dispose des droits d'accès, de rectification, d'effacement et d'opposition, à exercer auprès de darius@mentalwin.fr.",
 ]),
 ('Article 6 : Intelligence artificielle', [
  "Si l'Utilisateur y consent par écrit, ses réponses, sans son nom (un repère les remplace), sont déposées dans l'espace de travail de l'éditeur (Google Drive) et analysées par un outil d'intelligence artificielle (Claude, Anthropic) pour préparer le suivi. L'éditeur relit tout. L'Utilisateur peut retirer son accord à tout moment auprès de darius@mentalwin.fr.",
 ]),
 ('Article 7 : Nature des outils et santé', [
  "Les questionnaires et le carnet décrivent la perception de l'Utilisateur à un moment donné : jamais un diagnostic ni un avis médical ou psychologique.",
  "En cas de détresse ou de danger pour l'athlète, appelez le **3114** (prévention du suicide, 24 h sur 24), le **119** (Enfance en danger, gratuit, 24 h sur 24) ou, en urgence, le **15** ou le **112**. L'espace parent n'est pas un moyen de contact en urgence.",
 ]),
 ('Article 8 : Droit applicable', [
  "Les présentes Conditions sont soumises au droit français. Pour toute question : darius@mentalwin.fr.",
 ]),
]

# ---- Athlète d'un coach (13/12/2026, demandé par Darius) : le coach est responsable du traitement, Darius (l'Éditeur) son sous-traitant technique.
# Texte VALIDÉ par Darius le 13/12/2026 après relecture juridique de son épouse (« elle valide tout », version 2026-12-13-co1) ; toute modification = à refaire valider et changer VERSION_COACH.
# Jetons remplacés à l'affichage par l'identité du coach (champ `ident` de son accès, réglé par Darius) : {{COACH_NOM}} {{COACH_ADR}} {{COACH_SIRET}} {{COACH_MAIL}} {{COACH_MED}}.
VERSION_COACH = '2026-12-13-co1'
EDITEUR = "- **L'Éditeur** : Nicaise KUDU (connu sous le nom de Darius KUDU), entrepreneur individuel, marque Mental Win, 37 rue Jean Claudeville, 33520 Bruges, France, SIRET 438 705 659 00029, darius@mentalwin.fr, franchise en base de TVA (art. 293 B du CGI). Il édite l'application et la met à disposition du Coach. Il agit pour le compte du Coach comme sous-traitant technique."
COACH_ID = "- **Le Coach** : {{COACH_NOM}}, {{COACH_ADR}}, SIRET {{COACH_SIRET}}, contact : {{COACH_MAIL}}. Il suit l'Utilisateur, choisit ce qui lui est envoyé dans le Service et est responsable de ses données au sens du RGPD."
HEBERGEUR = "- **Hébergeur** : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis."
ART5 = [
  "Les questionnaires sont des outils de repérage propres à l'application. Beaucoup ne sont pas des outils psychométriques validés. Leurs résultats décrivent la perception du moment : jamais un diagnostic, jamais un avis médical, psychologique ou psychothérapeutique, et ils ne remplacent pas un professionnel de santé. Le Service n'est pas un dispositif médical.",
  "Les exercices et repères (sommeil, récupération, alimentation, hydratation) sont généraux. Ils ne remplacent pas l'avis d'un médecin. En cas de douleur, de blessure ou de doute, consultez un médecin.",
  "En cas de détresse, d'idées suicidaires ou de danger, appelez le **3114** (numéro national de prévention du suicide, 24 h sur 24) ou, en urgence, le **15** ou le **112**. Le Service n'est pas surveillé en temps réel : ne l'utilisez pas pour signaler une urgence.",
]
CGU_COACH = [
 ('Article 1 : Les parties', [
  "Les présentes conditions (les « Conditions ») régissent l'utilisation de l'application web ADN Win, espace de suivi proposé par un coach (le « Service »), par toute personne majeure agissant à titre personnel (l'« Utilisateur »).",
  COACH_ID, EDITEUR, HEBERGEUR,
 ]),
 ('Article 2 : Objet, majorité et usage personnel', [
  "Le Service met à disposition de l'Utilisateur, par un lien personnel, des questionnaires de repérage propres à l'application, des exercices, des carnets et des documents, que le Coach lui ouvre au fil de leur suivi.",
  "Le Service est réservé aux personnes âgées de 18 ans ou plus. L'Utilisateur confirme sa majorité avant la première utilisation. L'Utilisateur agit à titre personnel.",
 ]),
 ('Article 3 : Accès personnel', [
  "L'accès est personnel : un lien, un Utilisateur. Le lien ne peut être ni prêté, ni partagé, ni revendu. L'Utilisateur le garde confidentiel et prévient le Coach sans délai en cas de perte ou d'utilisation par un tiers, afin que l'accès soit remplacé. Sont interdits : copier, extraire ou republier le contenu, le revendre, contourner les restrictions d'accès.",
 ]),
 ('Article 4 : Prix, durée et résiliation', [
  "Le Service est fourni à l'Utilisateur par le Coach dans le cadre de leur suivi. L'Éditeur ne perçoit aucun paiement de l'Utilisateur et n'intervient pas dans le prix, la durée, la rétractation ni la résiliation du suivi : ces points relèvent du contrat conclu entre le Coach et l'Utilisateur, en dehors de l'application.",
  "L'accès au Service prend fin quand le suivi prend fin (article 9).",
 ]),
 ('Article 5 : Nature des outils et santé', ART5),
 ('Article 6 : Le rôle du Coach', [
  "Le Coach décide seul de ce qu'il ouvre à l'Utilisateur, de la lecture qu'il fait de ses réponses et de la suite donnée. L'Éditeur ne lit pas les réponses de l'Utilisateur, n'intervient pas dans le suivi et ne contrôle pas la qualité de l'accompagnement du Coach. Le Coach ne remplace pas un professionnel de santé.",
 ]),
 ('Article 7 : Données personnelles', [
  "Les réponses de l'Utilisateur sont enregistrées dans le navigateur de son appareil. Pour permettre le suivi, chaque passation terminée est transmise automatiquement au Coach : elle est chiffrée dans l'appareil de l'Utilisateur avec une clé contenue dans son lien personnel, que le serveur ne connaît pas, conservée au plus 60 jours sur le serveur, puis relevée et déchiffrée par le Coach seul, sur son appareil, avant d'être effacée du serveur. La perte ou le changement d'appareil font perdre les passations enregistrées : l'Utilisateur peut imprimer ou enregistrer ses résultats en PDF.",
  "Le responsable du traitement est le Coach. Il utilise ces données pour suivre l'Utilisateur et pour rien d'autre. L'Éditeur est son sous-traitant technique : il conserve seulement ce qui est nécessaire à l'accès (le prénom ou le repère saisi par le Coach, l'état de l'accès, l'acceptation des Conditions) et des copies chiffrées qu'il ne peut pas lire. Voir la politique de confidentialité : /confidentialite/.",
  "L'Utilisateur dispose des droits d'accès, de rectification, d'effacement et d'opposition, à exercer auprès du Coach, ou de l'Éditeur à darius@mentalwin.fr qui transmet la demande au Coach. Il peut aussi saisir la CNIL.",
 ]),
 ('Article 8 : Intelligence artificielle', [
  "Les lectures et comptes rendus affichés par le Service sont construits par des règles, sur l'appareil. L'Éditeur n'envoie aucune réponse de l'Utilisateur à un outil d'intelligence artificielle.",
 ]),
 ('Article 9 : Fin de l\'accès', [
  "L'accès prend fin quand le Coach y met fin, ou quand l'accès du Coach au Service prend fin. L'Utilisateur en est prévenu dans l'application. Il dispose ensuite de trente (30) jours pour enregistrer ses résultats en PDF. Passé ce délai, l'accès est fermé et les données du serveur liées à l'Utilisateur sont effacées. Le Coach décide de ce qu'il conserve de son côté, selon ses propres obligations.",
 ]),
 ('Article 10 : Propriété intellectuelle et responsabilité', [
  "L'Utilisateur reçoit un droit d'usage personnel, non exclusif, non transmissible et limité à la durée de son accès. Les contenus, textes et la marque Mental Win restent la propriété de l'Éditeur.",
  "Le Service est fourni dans le cadre d'une obligation de moyens. Rien dans les présentes Conditions n'exclut ni ne limite les droits légaux de l'Utilisateur en tant que consommateur, notamment la garantie de conformité des contenus et services numériques. Le Coach répond de son accompagnement, l'Éditeur de l'application.",
 ]),
 ('Article 11 : Médiation et droit applicable', [
  "En cas de litige, l'Utilisateur écrit d'abord au Coach, ou à l'Éditeur à darius@mentalwin.fr pour ce qui concerne l'application. À défaut de solution amiable, il peut recourir gratuitement à un médiateur de la consommation : pour un litige avec l'Éditeur, le Centre de la Médiation de la Consommation de Conciliateurs de Justice (CM2C), 49 rue de Ponthieu, 75008 Paris, https://cm2c.net ; pour un litige avec le Coach, le médiateur {{COACH_MED}}.",
  "Les Conditions sont soumises au droit français. L'Utilisateur consommateur peut saisir le tribunal de son lieu de résidence. Si une clause est déclarée nulle, les autres restent applicables. L'Éditeur peut modifier les Conditions moyennant un préavis de trente (30) jours par courrier électronique ; l'Utilisateur qui les refuse peut mettre fin à son accès avant leur entrée en vigueur.",
 ]),
]
def _build_coach_min():
    out=[]
    for t,ps in CGU_COACH:
        n=t.split(' :')[0]
        if n in ('Article 4','Article 6','Article 9','Article 10'): out.append((t,_sub(ps)))
        elif n=='Article 1':
            out.append((t,["Les présentes conditions (les « Conditions ») régissent l'utilisation de l'application web ADN Win, espace de suivi proposé par un coach (le « Service »), par un enfant mineur (l'« Utilisateur »), sous la responsabilité de son représentant légal (le « Souscripteur »).",
              COACH_ID, EDITEUR, HEBERGEUR, "Le Coach adresse le lien d'accès au Souscripteur."]))
        elif n=='Article 2':
            out.append(('Article 2 : Objet, mineur et représentant légal',[
              "Le Service met à disposition de l'enfant mineur (l'« Utilisateur »), par un lien personnel, des questionnaires de repérage propres à l'application, des exercices, des carnets et des documents, dans le cadre d'un suivi convenu entre le Coach et le représentant légal de l'enfant (le « Souscripteur »).",
              "**Le Souscripteur est une personne majeure titulaire de l'autorité parentale** (ou le représentant légal de l'Utilisateur). Il accepte seul les présentes Conditions et exerce les droits de l'Utilisateur. L'Utilisateur mineur utilise le Service avec l'accord et sous la responsabilité du Souscripteur.",
              "Un contrat de suivi distinct est conclu entre le Coach et le Souscripteur, au profit de l'enfant : les présentes Conditions ne portent que sur l'application.",
            ]))
        elif n=='Article 3':
            out.append((t,ps+["Le Souscripteur veille à ce que l'enfant n'utilise l'application que dans le cadre du suivi convenu, et garde le lien confidentiel."]))
        elif n=='Article 5':
            out.append((t,ART5+["En cas de détresse ou de danger pour l'enfant, le Souscripteur et l'enfant peuvent appeler le **3114** (24 h sur 24), le **119** (Enfance en danger, gratuit, 24 h sur 24) ou, en urgence, le **15** ou le **112**. L'enfant est invité à parler à un adulte de confiance de ce qui le préoccupe."]))
        elif n=='Article 7':
            out.append((t,[CGU_COACH[6][1][0],
              "Le Souscripteur consent à ce traitement au nom de l'Utilisateur mineur et peut demander à tout moment l'accès, la rectification, l'effacement ou l'opposition, auprès du Coach, ou de l'Éditeur à darius@mentalwin.fr. Le Coach est responsable du traitement, l'Éditeur son sous-traitant technique. L'Éditeur conserve seulement les données nécessaires à l'accès (prénom ou repère, adresse électronique du Souscripteur, acceptation des Conditions).",
              "L'enfant n'a pas de confidentialité à l'égard des informations graves pour sa sécurité : s'il paraît en danger, le Coach peut prévenir le Souscripteur et, si nécessaire, les services compétents.",
            ]))
        elif n=='Article 8':
            out.append((t,["Aucune donnée de l'Utilisateur n'est envoyée à un outil d'intelligence artificielle par l'Éditeur."]))
        elif n=='Article 11':
            out.append((t,_sub(ps)))
        else: out.append((t,ps))
    return out
CGU_COACH_MIN=_build_coach_min()
VERSION_COACH_MIN = VERSION_COACH + '-min'
