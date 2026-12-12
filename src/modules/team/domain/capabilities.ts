export const TEAM_CAPABILITIES = ["guide:author", "guide:review", "guide:publish", "application:review", "reputation:review", "content:moderate", "coaching:manage", "store:manage", "team:manage"] as const;
export type TeamCapability = typeof TEAM_CAPABILITIES[number];
export type Principal = { memberId: string; authenticated: boolean; verified?: boolean; teamMember: boolean; capabilities: TeamCapability[] };
export function can(principal: Principal, capability: TeamCapability): boolean {
  return principal.authenticated && principal.verified !== false && principal.teamMember && principal.capabilities.includes(capability);
}
export function requireCapability(principal: Principal, capability: TeamCapability): void {
  if (!can(principal, capability)) throw new Error("permission_denied");
}
