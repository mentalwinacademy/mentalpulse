import type { Space } from "../core/access/policy";
export interface SpaceDefinition {
  id: Space;
  title: string;
  listRoute: string;
  personLabel: string;
  lead: string;
  newLabel: string;
  searchLabel: string;
}
import { athletes } from "./athletes/definition";
import { cabinet } from "./cabinet/definition";
import { accompagnement } from "./supervision/definition";
export const spaces: readonly SpaceDefinition[] = [
  athletes,
  cabinet,
  accompagnement,
  {
    id: "entreprise",
    title: "Animation en entreprise",
    listRoute: "entreprise",
    personLabel: "Mission",
    lead: "Missions, animation et restitution collective.",
    newLabel: "Nouvel accompagnement",
    searchLabel: "Rechercher une mission",
  },
];
export function spaceByRoute(route: string) {
  return spaces.find((space) => space.listRoute === route);
}
