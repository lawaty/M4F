import { requireCapability, type Principal, type TeamCapability } from "./capabilities";
export type MembershipStatus = "active" | "suspended" | "revoked";
export type TeamMembership = { memberId: string; status: MembershipStatus; capabilities: TeamCapability[]; contributionHistoryRetained: true };
export type MembershipAudit = { actorId: string; targetMemberId: string; action: "suspend" | "reinstate" | "revoke" | "grant_capability" | "revoke_capability"; reason: string };
export function changeMembership(membership: TeamMembership, actor: Principal, action: "suspend" | "reinstate" | "revoke", reason: string): { membership: TeamMembership; audit: MembershipAudit } {
  requireCapability(actor, "team:manage");
  if (!reason.trim()) throw new Error("reason_required");
  const allowed: Record<MembershipStatus, typeof action[]> = { active: ["suspend", "revoke"], suspended: ["reinstate", "revoke"], revoked: [] };
  if (!allowed[membership.status].includes(action)) throw new Error("invalid_membership_transition");
  const status: MembershipStatus = action === "suspend" ? "suspended" : action === "reinstate" ? "active" : "revoked";
  return { membership: { ...membership, status, capabilities: action === "revoke" ? [] : membership.capabilities, contributionHistoryRetained: true }, audit: { actorId: actor.memberId, targetMemberId: membership.memberId, action, reason: reason.trim() } };
}
export function changeCapability(membership: TeamMembership, actor: Principal, capability: TeamCapability, action: "grant_capability" | "revoke_capability", reason: string): { membership: TeamMembership; audit: MembershipAudit } {
  requireCapability(actor, "team:manage");
  if (!reason.trim() || membership.status !== "active") throw new Error("invalid_capability_change");
  const capabilities = action === "grant_capability" ? [...new Set([...membership.capabilities, capability])] : membership.capabilities.filter(item => item !== capability);
  return { membership: { ...membership, capabilities }, audit: { actorId: actor.memberId, targetMemberId: membership.memberId, action, reason: reason.trim() } };
}
