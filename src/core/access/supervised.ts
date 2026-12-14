import { can } from "./policy";
import type { AccessContext, Offer } from "./policy";
export interface SupervisedGrant {
  scope?: string;
  niveau?: "fiche" | "complet";
  exp?: number | null;
  tests?: string[] | null;
  offre?: Offer;
}
/** Only applied after /api/sup/app succeeds. It complements, never replaces, server checks. */
export function supervisedContext(grant: SupervisedGrant): AccessContext {
  return {
    portal: grant.offre === "athlete" ? "client" : "coach-supervise",
    scope: grant.scope || "",
    active: ["fiche", "complet"].includes(grant.niveau || ""),
    expiresAt: grant.exp,
    allowedTools: grant.tests,
    offer: grant.offre || "super",
    level: grant.niveau,
    capabilities: [
      "tools.use",
      "questionnaires.answer",
      "results.readShared",
      "returns.send",
    ],
  };
}
export function supervisedAllowed(grant: SupervisedGrant, toolId?: string) {
  const context = supervisedContext(grant);
  return can(context, "tools.use", { scope: context.scope, toolId });
}
