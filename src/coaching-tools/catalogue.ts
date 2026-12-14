import { can } from "../core/access/policy";
import type { AccessContext, Capability, Space } from "../core/access/policy";

export interface CoachingTool {
  id: string;
  title: string;
  description: string;
  capability: Capability;
  spaces: readonly Space[];
  action: string;
  /* 5.12.165 : rubrique de la page Outils */
  group?: string;
}
const all: readonly Space[] = [
  "athletes",
  "cabinet",
  "supervision",
  "entreprise",
];
/** Tool descriptions only; questionnaire contents remain in their authorized entry. */
export const catalogue: readonly CoachingTool[] = [
  {
    id: "questionnaires",
    group: "Tests",
    title: "Questionnaires",
    description: "Choisir un questionnaire pour le dossier actuel.",
    capability: "questionnaires.answer",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "tests",
  },
  {
    id: "respiration",
    group: "Pendant la séance",
    title: "Respiration guidée",
    description: "Un exercice visuel et sonore, à pratiquer ou à partager.",
    capability: "tools.use",
    spaces: all,
    action: "respiration",
  },
  {
    id: "seance",
    group: "Pendant la séance",
    title: "Centre de séance",
    description: "Préparer, conduire et clôturer une séance.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "seance",
  },
  {
    id: "exercices",
    group: "Entre les séances",
    title: "Exercices",
    description: "Exercices et pistes pour accompagner un athlète.",
    capability: "records.readPrivate",
    spaces: ["athletes"],
    action: "p/exos",
  },
  {
    id: "imagerie",
    group: "Pendant la séance",
    title: "Imagerie et visualisation",
    description:
      "Se voir atteindre un objectif, ou revivre une scène avec tous les sens.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "imagerie",
  },
  {
    id: "protocoles",
    group: "Accompagner une problématique",
    title: "Protocoles",
    description:
      "Suites de phases guidées, dont l'accompagnement d'un coach et les problématiques de sa trame.",
    capability: "records.readPrivate",
    spaces: ["supervision", "cabinet"],
    action: "protocoles",
  },
  {
    id: "planning",
    group: "Entre les séances",
    title: "Planning de la semaine",
    description:
      "La semaine normale et les semaines de compétition d'un athlète, à lui envoyer par lien.",
    capability: "records.readPrivate",
    spaces: ["athletes"],
    action: "planning",
  },
  {
    id: "recherche",
    group: "Accompagner une problématique",
    title: "Chercher une problématique",
    description: "Écris une problématique : l'appli propose des protocoles, parcours, tests et carnets.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "recherche",
  },
  {
    id: "licences",
    group: "Tests",
    title: "Tests sous licence",
    description:
      "BDI, BAI et ASRS : tu saisis les énoncés de tes exemplaires, ils restent sur cet appareil.",
    capability: "records.readPrivate",
    spaces: ["cabinet"],
    action: "licences",
  },
  {
    id: "emdr",
    group: "Pendant la séance",
    title: "Stimulation EMDR",
    description: "Outil réservé à la pratique du cabinet.",
    capability: "records.readPrivate",
    spaces: ["cabinet"],
    action: "emdr",
  },
  {
    id: "entreprise",
    group: "Entreprise",
    title: "Animation en entreprise",
    description: "Préparation, animation et suivi des missions.",
    capability: "enterprise.manage",
    spaces: ["entreprise"],
    action: "entreprise",
  },
  {
    id: "bibliotheque",
    group: "Accompagner une problématique",
    title: "Bibliothèque",
    description: "Fiches et exercices rangés par thème, à lire ou à remettre.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "lib",
  },
  {
    id: "exposition",
    group: "Accompagner une problématique",
    title: "Exposition (peurs)",
    description: "Hiérarchie des situations redoutées et exposition progressive.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "expo",
  },
  {
    id: "arret",
    group: "Accompagner une problématique",
    title: "Arrêt et addictions",
    description: "Arrêt du tabac et autres dépendances : étapes et suivi.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "arret",
  },
  {
    id: "reglements",
    group: "Gérer",
    title: "Règlements",
    description: "Qui a payé quoi : registre privé des paiements de tes clients, retards et totaux.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "reglements",
  },
  {
    id: "carnets",
    group: "Entre les séances",
    title: "Carnets de suivi",
    description: "Les carnets de la personne choisie, à remplir ou à envoyer par lien.",
    capability: "records.readPrivate",
    spaces: ["athletes", "cabinet", "supervision"],
    action: "carnets",
  },
];
export const TOOL_GROUPS = ["Pendant la séance", "Accompagner une problématique", "Entre les séances", "Tests", "Gérer"] as const;
/** 5.12.165 : page Outils unique : tous les outils autorisés, quel que soit l'espace (l'entreprise a son menu). */
export function allTools(context: AccessContext): readonly CoachingTool[] {
  return catalogue.filter(
    (tool) =>
      tool.id !== "entreprise" &&
      can(context, tool.capability, { scope: context.scope, toolId: tool.id }),
  );
}
export function toolsFor(
  context: AccessContext,
  space: Space,
): readonly CoachingTool[] {
  return catalogue.filter(
    (tool) =>
      tool.spaces.includes(space) &&
      can(context, tool.capability, { scope: context.scope, toolId: tool.id }),
  );
}
