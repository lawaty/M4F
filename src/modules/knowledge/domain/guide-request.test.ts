import { describe, expect, it } from "vitest";
import { cancelGuideRequest, completeGuideRequest, createGuideRequest, hasDuplicateGuideRequest, reviewGuideRequest } from "./guide-request";
import type { Principal } from "@/modules/team/domain/capabilities";

const request = createGuideRequest({ id: "gr1", requesterId: "member", title: "Draft strategy", description: "Help me understand draft decisions", category: "Draft", createdAt: "now" });
const reviewer: Principal = { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: ["guide:review"] };

describe("official guide requests [US-F05]", () => {
  it("requires a complete request", () => expect(() => createGuideRequest({ ...request, title: " " })).toThrow("guide_request_fields_required"));
  it("allows only an authorized reviewer to accept or decline with a reason", () => {
    expect(() => reviewGuideRequest(request, { ...reviewer, capabilities: [] }, "accept", "ok")).toThrow("permission_denied");
    expect(() => reviewGuideRequest(request, reviewer, "accept", " ")).toThrow("invalid_guide_request_review");
    expect(reviewGuideRequest(request, reviewer, "accept", "Assigned for drafting")).toMatchObject({ status: "accepted", assignedTo: "reviewer" });
  });
  it("requires an accepted request before completion", () => {
    expect(() => completeGuideRequest(request, reviewer, "Published")).toThrow("invalid_guide_request_completion");
    const accepted = reviewGuideRequest(request, reviewer, "accept", "Assigned");
    expect(completeGuideRequest(accepted, reviewer, "Guide published").status).toBe("completed");
  });
  it("allows only the requester to cancel an unreviewed request", () => {
    expect(() => cancelGuideRequest(request, { ...reviewer, memberId: "other" })).toThrow("guide_request_owner_required");
    expect(cancelGuideRequest(request, { memberId: "member", authenticated: true, teamMember: false, capabilities: [] }).status).toBe("cancelled");
  });
  it("detects duplicate active requests from the same member", () => {
    expect(hasDuplicateGuideRequest([request], { requesterId: "member", title: " draft strategy ", category: " draft " })).toBe(true);
    expect(hasDuplicateGuideRequest([request], { requesterId: "other", title: "Draft strategy", category: "Draft" })).toBe(false);
  });
});
