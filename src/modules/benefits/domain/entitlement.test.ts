import { describe, expect, it } from "vitest";
import { resolveEntitlement } from "./entitlement";
describe("benefits engine policy [US-I01, US-H01]", () => {
  it("does not invent an entitlement when policy is unconfigured", () => expect(resolveEntitlement({ configured: false, eligible: true, expired: false, engagementLevel: 3, teamMember: false, maximumLevel: 5 }).state).toBe("not_configured"));
  it("caps team benefits at the configured maximum", () => expect(resolveEntitlement({ configured: true, eligible: true, expired: false, engagementLevel: 9, teamMember: true, maximumLevel: 5 })).toMatchObject({ state: "available", level: 5, source: "team" }));
  it("does not grant benefits to an ineligible member", () => expect(resolveEntitlement({ configured: true, eligible: false, expired: false, engagementLevel: 1, teamMember: false, maximumLevel: 5 }).state).toBe("locked"));
});
