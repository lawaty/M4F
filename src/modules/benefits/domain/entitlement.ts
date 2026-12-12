export type EntitlementState = "available" | "locked" | "expired" | "not_configured";
export type Entitlement = { key: string; state: EntitlementState; source: "engagement" | "team" | "manual"; level: number | null };
export function resolveEntitlement(input: { configured: boolean; eligible: boolean; expired: boolean; engagementLevel: number; teamMember: boolean; maximumLevel: number }): Entitlement {
  if (!input.configured) return { key: "benefit", state: "not_configured", source: "manual", level: null };
  if (input.expired) return { key: "benefit", state: "expired", source: input.teamMember ? "team" : "engagement", level: null };
  if (!input.eligible) return { key: "benefit", state: "locked", source: "engagement", level: null };
  return { key: "benefit", state: "available", source: input.teamMember ? "team" : "engagement", level: input.teamMember ? input.maximumLevel : Math.min(input.engagementLevel, input.maximumLevel) };
}
