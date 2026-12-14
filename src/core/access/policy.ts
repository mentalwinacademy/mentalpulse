/** These decisions drive interfaces. Remote operations also require server verification. */
export type Portal =
  "praticien" | "administration" | "client" | "coach-supervise";
export type Space = "athletes" | "cabinet" | "supervision" | "entreprise";
export type Capability =
  | "access.manage"
  | "tools.catalog.edit"
  | "tools.use"
  | "questionnaires.answer"
  | "results.readShared"
  | "records.readPrivate"
  | "enterprise.manage"
  | "backup.export"
  | "returns.send";
export type Offer = "super" | "coachsport" | "athlete";
export interface AccessContext {
  portal: Portal;
  scope: string;
  capabilities: readonly Capability[];
  active: boolean;
  expiresAt?: number | null;
  allowedTools?: readonly string[] | null;
  level?: "fiche" | "complet";
  offer?: Offer;
}
export interface Resource {
  scope: string;
  toolId?: string;
  shared?: boolean;
}
const forbidden: Record<Portal, readonly Capability[]> = {
  praticien: [],
  administration: [
    "records.readPrivate",
    "enterprise.manage",
    "questionnaires.answer",
    "backup.export",
    "returns.send",
  ],
  client: [
    "access.manage",
    "tools.catalog.edit",
    "records.readPrivate",
    "enterprise.manage",
    "backup.export",
  ],
  "coach-supervise": [
    "access.manage",
    "tools.catalog.edit",
    "records.readPrivate",
    "enterprise.manage",
    "backup.export",
  ],
};
export function can(
  context: AccessContext,
  action: Capability,
  resource: Resource,
  now = Date.now(),
): boolean {
  if (!context.active || !context.scope || context.scope !== resource.scope)
    return false;
  if (
    context.expiresAt != null &&
    (!Number.isFinite(context.expiresAt) || now >= context.expiresAt)
  )
    return false;
  if (
    !context.capabilities.includes(action) ||
    forbidden[context.portal].includes(action)
  )
    return false;
  if (action === "results.readShared" && !resource.shared) return false;
  if (
    resource.toolId &&
    Array.isArray(context.allowedTools) &&
    !context.allowedTools.includes(resource.toolId)
  )
    return false;
  if (
    context.level === "fiche" &&
    ["questionnaires.answer", "returns.send", "results.readShared"].includes(
      action,
    )
  )
    return false;
  return true;
}
export function spaceForPerson(sport: string, role?: string): Space {
  if (role === "parent") return "athletes";
  return sport === "coach"
    ? "supervision"
    : sport === "cabinet"
      ? "cabinet"
      : "athletes";
}
export const practitionerContext: AccessContext = {
  portal: "praticien",
  scope: "local-practitioner",
  active: true,
  capabilities: [
    "tools.use",
    "questionnaires.answer",
    "records.readPrivate",
    "enterprise.manage",
    "backup.export",
    "results.readShared",
  ],
};
