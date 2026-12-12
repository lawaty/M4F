export type EntitlementState = "available" | "locked" | "expired" | "not_configured";
export type Entitlement = { key: string; state: EntitlementState; source: "engagement" | "team" | "manual" };
export function resolveEntitlement(input: { configured: boolean; eligible: boolean; expired: boolean; teamMember: boolean }): Entitlement {
  if (!input.configured) return { key: "benefit", state: "not_configured", source: "manual" };
  if (input.expired) return { key: "benefit", state: "expired", source: input.teamMember ? "team" : "engagement" };
  if (!input.eligible) return { key: "benefit", state: "locked", source: "engagement" };
  return { key: "benefit", state: "available", source: input.teamMember ? "team" : "engagement" };
}
