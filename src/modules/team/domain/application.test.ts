import { describe, expect, it } from "vitest";
import { canViewTeamApplication, decideApplication, reviseApplication, submitApplication, withdrawApplication, type TeamApplication } from "./application";
import type { Principal } from "./capabilities";
const draft: TeamApplication = { id: "a1", applicantId: "member", evidence: ["portfolio"], status: "draft" };
const reviewer: Principal = { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] };
describe("team application lifecycle [US-G02, US-G03]", () => {
  it("requires evidence before submission", () => expect(() => submitApplication({ ...draft, evidence: [] })).toThrow("application_evidence_required"));
  it("submits a draft to pending review", () => expect(submitApplication(draft).status).toBe("pending"));
  it("requires an authorized reviewer and a reason", () => {
    expect(() => decideApplication({ ...draft, status: "pending" }, { ...reviewer, capabilities: [] }, "approve", "ok")).toThrow("permission_denied");
    expect(() => decideApplication({ ...draft, status: "pending" }, reviewer, "approve", " ")).toThrow("invalid_application_decision");
  });
  it("records a review decision and reviewer", () => {
    const result = decideApplication({ ...draft, status: "pending" }, reviewer, "approve", "Evidence reviewed");
    expect(result).toMatchObject({ status: "approved", reviewedBy: "reviewer", decisionReason: "Evidence reviewed" });
  });
  it("keeps application evidence private to the applicant and authorized reviewers [US-G02, US-G03]", () => {
    expect(canViewTeamApplication(draft, { memberId: "member", authenticated: true, teamMember: false, capabilities: [] })).toBe(true);
    expect(canViewTeamApplication(draft, reviewer)).toBe(true);
    expect(canViewTeamApplication(draft, { memberId: "other", authenticated: true, teamMember: false, capabilities: [] })).toBe(false);
    expect(canViewTeamApplication(draft, { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: [] })).toBe(false);
    expect(canViewTeamApplication(draft, { memberId: "member", authenticated: false, teamMember: false, capabilities: [] })).toBe(false);
  });

});
