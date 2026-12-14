import type { Principal } from "../domain/capabilities";
import type { TeamMembership } from "../domain/membership";

/**
 * Resolve the current account's organizational membership without granting
 * capabilities merely because an account is authenticated or onboarded.
 */
export function resolvePrincipalMembership(
  principal: Principal,
  membership: TeamMembership,
  onboardedMemberIds: readonly string[],
  hydrated: boolean,
): Principal {
  if (principal.memberId === membership.memberId) {
    if (!hydrated || membership.status !== "active") {
      return { ...principal, teamMember: false, capabilities: [] };
    }
    return {
      ...principal,
      teamMember: true,
      capabilities: [...membership.capabilities],
    };
  }

  if (onboardedMemberIds.includes(principal.memberId)) {
    return { ...principal, teamMember: true, capabilities: [] };
  }

  return principal;
}
