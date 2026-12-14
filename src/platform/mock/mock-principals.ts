import type { Principal } from "@/modules/team/domain/capabilities";

/**
 * The only identities selected by the running application composition:
 * a signed-out visitor or the single account created/used through the
 * ordinary identity journeys. Alternate principals belong in tests.
 */
export type MockIdentityState = "visitor" | "member";

export const mockPrincipals: Record<MockIdentityState, Principal> = {
  visitor: {
    memberId: "visitor",
    authenticated: false,
    teamMember: false,
    capabilities: [],
  },
  member: {
    memberId: "mock-member",
    authenticated: true,
    teamMember: false,
    capabilities: [],
  },
};
