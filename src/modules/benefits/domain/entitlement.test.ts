import { describe, expect, it } from "vitest";
import { resolveEntitlement } from "./entitlement";
describe("benefits engine policy [US-I01, US-H01]", () => {
  it("does not invent an entitlement when policy is unconfigured", () => expect(resolveEntitlement({ configured: false, eligible: true, expired: false, teamMember: false }).state).toBe("not_configured"));
  it("identifies team entitlements without inventing a numeric threshold", () => expect(resolveEntitlement({ configured: true, eligible: true, expired: false, teamMember: true })).toMatchObject({ state: "available", source: "team" }));
  it("does not grant benefits to an ineligible member", () => expect(resolveEntitlement({ configured: true, eligible: false, expired: false, teamMember: false }).state).toBe("locked"));
});
