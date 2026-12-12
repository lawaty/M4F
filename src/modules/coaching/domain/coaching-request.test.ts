import { describe, expect, it } from "vitest";
import { createCoachingRequest, transitionCoachingRequest } from "./coaching-request";
describe("coaching request lifecycle [US-I02, US-I03]", () => {
  const request = createCoachingRequest({ id: "c", memberId: "m", goal: "Improve macro", role: "Jungle", heroes: ["Ling"], availability: "Weekends" });
  it("validates required request context", () => expect(() => createCoachingRequest({ ...request, goal: " " })).toThrow("coaching_request_fields_required"));
  it("requires provider acceptance and permits member cancellation", () => {
    expect(() => transitionCoachingRequest(request, "accepted", "member")).toThrow("permission_denied");
    expect(transitionCoachingRequest(request, "accepted", "provider").status).toBe("accepted");
    expect(transitionCoachingRequest(request, "cancelled", "member").status).toBe("cancelled");
  });
  it("rejects terminal-state transitions", () => expect(() => transitionCoachingRequest({ ...request, status: "completed" }, "scheduled", "provider")).toThrow("invalid_coaching_transition"));
  it("supports provider acceptance, scheduling, and completion", () => {
    expect(transitionCoachingRequest(request, "declined", "provider").status).toBe("declined");
    const accepted = transitionCoachingRequest(request, "accepted", "provider");
    const scheduled = transitionCoachingRequest(accepted, "scheduled", "provider", "2027-01-15T18:00:00.000Z");
    expect(scheduled.status).toBe("scheduled");
    expect(transitionCoachingRequest(scheduled, "completed", "provider").status).toBe("completed");
  });
  it("allows the provider to reschedule an already scheduled session", () => {
    const accepted = transitionCoachingRequest(request, "accepted", "provider");
    const scheduled = transitionCoachingRequest(accepted, "scheduled", "provider", "2027-01-15T18:00:00.000Z");
    const rescheduled = transitionCoachingRequest(scheduled, "scheduled", "provider", "2027-01-16T19:30:00.000Z");
    expect(rescheduled).toMatchObject({ status: "scheduled", scheduledAt: "2027-01-16T19:30:00.000Z" });
  });
  it("requires and stores an explicit schedule date", () => {
    const accepted = transitionCoachingRequest(request, "accepted", "provider");
    expect(() => transitionCoachingRequest(accepted, "scheduled", "provider")).toThrow("coaching_schedule_required");
    expect(() => transitionCoachingRequest(accepted, "scheduled", "provider", "not-a-date")).toThrow("invalid_coaching_schedule");
    expect(() => transitionCoachingRequest(accepted, "scheduled", "provider", "2020-01-01T00:00:00.000Z")).toThrow("invalid_coaching_schedule");
    expect(transitionCoachingRequest(accepted, "scheduled", "provider", "2027-01-15T18:00:00.000Z").scheduledAt).toBe("2027-01-15T18:00:00.000Z");
  });
  it("does not allow a provider to cancel or a member to complete", () => {
    const accepted = transitionCoachingRequest(request, "accepted", "provider");
    expect(() => transitionCoachingRequest(accepted, "cancelled", "provider")).toThrow("permission_denied");
    const scheduled = transitionCoachingRequest(accepted, "scheduled", "provider", "2027-01-15T18:00:00.000Z");
    expect(() => transitionCoachingRequest(scheduled, "completed", "member")).toThrow("permission_denied");
  });
});
