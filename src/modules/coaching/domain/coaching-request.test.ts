import { describe, expect, it } from "vitest";
import { createCoachingRequest, transitionCoachingRequest } from "./coaching-request";
describe("coaching request lifecycle [US-I02, US-I03]", () => {
  const request = createCoachingRequest({ id: "c", memberId: "m", goal: "Improve macro", role: "Jungle", heroes: ["Ling"], availability: "Weekends" });
  it("validates required request context", () => expect(() => createCoachingRequest({ ...request, goal: " " })).toThrow("coaching_request_fields_required"));
  it("requires provider transitions and member cancellation", () => {
    expect(() => transitionCoachingRequest(request, "accepted", "member")).toThrow("permission_denied");
    expect(transitionCoachingRequest(request, "accepted", "provider").status).toBe("accepted");
    expect(transitionCoachingRequest(request, "cancelled", "member").status).toBe("cancelled");
  });
  it("rejects terminal-state transitions", () => expect(() => transitionCoachingRequest({ ...request, status: "completed" }, "scheduled", "provider")).toThrow("invalid_coaching_transition"));
});
