import { describe, expect, it } from "vitest";
import { can, requireCapability, type Principal } from "./capabilities";
describe("capability authorization [US-G04, US-G06]", () => {
  const member: Principal = { memberId: "team-1", authenticated: true, teamMember: true, capabilities: ["guide:author"] };
  it("does not equate team membership with all privileged capabilities", () => {
    expect(can(member, "guide:author")).toBe(true);
    expect(can(member, "guide:publish")).toBe(false);
    expect(can(member, "team:manage")).toBe(false);
  });
  it("rejects unauthenticated principals even if a capability is present", () => {
    expect(can({ ...member, authenticated: false }, "guide:author")).toBe(false);
  });
  it("keeps coaching and store privileges scoped to their assigned operators", () => {
    expect(can({ ...member, capabilities: ["coaching:manage"] }, "coaching:manage")).toBe(true);
    expect(can({ ...member, capabilities: ["coaching:manage"] }, "store:manage")).toBe(false);
    expect(can({ ...member, capabilities: ["store:manage"] }, "store:manage")).toBe(true);
  });
  it("throws on a forbidden operation", () => expect(() => requireCapability(member, "reputation:review")).toThrow("permission_denied"));
});
