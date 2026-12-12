import { describe, expect, it } from "vitest";
import { changeCapability, changeMembership, type TeamMembership } from "./membership";
import type { Principal } from "./capabilities";
const admin: Principal = { memberId: "admin", authenticated: true, teamMember: true, capabilities: ["team:manage"] };
const membership: TeamMembership = { memberId: "expert", status: "active", capabilities: ["guide:author"], contributionHistoryRetained: true };
describe("team membership administration [US-G05]", () => {
  it("requires team management capability and a reason", () => {
    expect(() => changeMembership(membership, { ...admin, capabilities: [] }, "suspend", "reason")).toThrow("permission_denied");
    expect(() => changeMembership(membership, admin, "suspend", " ")).toThrow("reason_required");
  });
  it("revokes membership privileges without deleting contribution history", () => {
    const result = changeMembership(membership, admin, "revoke", "Membership ended");
    expect(result.membership).toMatchObject({ status: "revoked", capabilities: [], contributionHistoryRetained: true });
    expect(result.audit).toMatchObject({ actorId: "admin", action: "revoke" });
  });
  it("grants and revokes capabilities only for active members", () => {
    const granted = changeCapability({ ...membership, capabilities: [] }, admin, "guide:review", "grant_capability", "Assigned reviewer duty");
    expect(granted.membership.capabilities).toContain("guide:review");
    expect(() => changeCapability({ ...membership, status: "suspended" }, admin, "guide:review", "grant_capability", "reason")).toThrow("invalid_capability_change");
  });
  it("allows only valid suspension, reinstatement, and revocation transitions", () => {
    const suspended = changeMembership(membership, admin, "suspend", "Temporary review").membership;
    expect(suspended.status).toBe("suspended");
    expect(changeMembership(suspended, admin, "reinstate", "Review complete").membership.status).toBe("active");
    expect(() => changeMembership(suspended, admin, "suspend", "again")).toThrow("invalid_membership_transition");
    const revoked = changeMembership(membership, admin, "revoke", "Ended").membership;
    expect(() => changeMembership(revoked, admin, "reinstate", "again")).toThrow("invalid_membership_transition");
  });

});
