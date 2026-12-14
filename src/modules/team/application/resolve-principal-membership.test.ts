import { describe, expect, it } from "vitest";
import type { Principal } from "../domain/capabilities";
import type { TeamMembership } from "../domain/membership";
import { resolvePrincipalMembership } from "./resolve-principal-membership";

const account: Principal = {
  memberId: "member-1",
  authenticated: true,
  teamMember: false,
  capabilities: [],
};

const activeMembership: TeamMembership = {
  memberId: "member-1",
  status: "active",
  capabilities: ["guide:author", "content:moderate"],
  contributionHistoryRetained: true,
};

describe("resolve principal membership [US-G04, US-G06]", () => {
  it("does not expose capabilities before identity and membership state hydrate", () => {
    expect(resolvePrincipalMembership(account, activeMembership, [], false)).toEqual(account);
  });

  it("adds only the capabilities explicitly assigned to an active member", () => {
    expect(resolvePrincipalMembership(account, activeMembership, [], true)).toEqual({
      ...account,
      teamMember: true,
      capabilities: ["guide:author", "content:moderate"],
    });
  });

  it("does not retain capabilities for suspended or revoked memberships", () => {
    for (const status of ["suspended", "revoked"] as const) {
      expect(resolvePrincipalMembership(
        account,
        { ...activeMembership, status },
        [],
        true,
      )).toEqual(account);
    }
  });

  it("recognizes onboarded team membership without inventing capabilities", () => {
    const other = { ...account, memberId: "member-2" };
    expect(resolvePrincipalMembership(other, activeMembership, ["member-2"], true)).toEqual({
      ...other,
      teamMember: true,
      capabilities: [],
    });
  });

  it("leaves ordinary members unchanged", () => {
    const ordinary = { ...account, memberId: "member-3" };
    expect(resolvePrincipalMembership(ordinary, activeMembership, [], true)).toEqual(ordinary);
  });
});
