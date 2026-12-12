import { describe, expect, it } from "vitest";
import { addApplicationReviewerNote, applicantApplicationView, canViewTeamApplication, decideApplication, reviseApplication, submitApplication, withdrawApplication, type TeamApplication } from "./application";
import type { Principal } from "./capabilities";
const draft: TeamApplication = { id: "a1", applicantId: "member", evidence: ["portfolio"], status: "draft" };
const reviewer: Principal = { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] };
const applicant: Principal = { memberId: "member", authenticated: true, teamMember: false, capabilities: [] };

describe("team application lifecycle [US-G02, US-G03]", () => {
  it("requires evidence before submission", () => expect(() => submitApplication({ ...draft, evidence: [] })).toThrow("application_evidence_required"));
  it("submits a draft to pending review and records the event", () => { const result=submitApplication(draft); expect(result.status).toBe("pending"); expect(result.history).toMatchObject([{action:"submitted",actorId:"member"}]); });
  it("requires an authorized reviewer and a reason", () => {
    expect(() => decideApplication({ ...draft, status: "pending" }, { ...reviewer, capabilities: [] }, "approve", "ok")).toThrow("permission_denied");
    expect(() => decideApplication({ ...draft, status: "pending" }, reviewer, "approve", " ")).toThrow("invalid_application_decision");
  });
  it("records a review decision and reviewer", () => {
    const result = decideApplication({ ...draft, status: "pending" }, reviewer, "approve", "Evidence reviewed");
    expect(result).toMatchObject({ status: "approved", reviewedBy: "reviewer", decisionReason: "Evidence reviewed", history: [{action:"approved",actorId:"reviewer",reason:"Evidence reviewed"}] });
  });
  it("keeps internal reviewer notes out of applicant projections", () => {
    const noted=addApplicationReviewerNote(submitApplication(draft),reviewer,"Internal concern","n1","2026-12-12T10:00:00.000Z");
    expect(noted.reviewerNotes).toHaveLength(1);
    expect(applicantApplicationView(noted)).not.toHaveProperty("reviewerNotes");
    expect(()=>addApplicationReviewerNote(noted,applicant,"not allowed","n2","now")).toThrow("permission_denied");
    expect(()=>addApplicationReviewerNote(noted,reviewer,"  ","n3","now")).toThrow("reviewer_note_required");
  });
  it("keeps application evidence private to applicant and authorized reviewers", () => {
    expect(canViewTeamApplication(draft, applicant)).toBe(true);
    expect(canViewTeamApplication(draft, reviewer)).toBe(true);
    expect(canViewTeamApplication(draft, { memberId: "other", authenticated: true, teamMember: false, capabilities: [] })).toBe(false);
    expect(canViewTeamApplication(draft, { memberId: "team", authenticated: true, teamMember: true, capabilities: [] })).toBe(false);
    expect(canViewTeamApplication(draft, { memberId: "member", authenticated: false, teamMember: false, capabilities: [] })).toBe(false);
  });
  it("lets the applicant revise a request for more information", () => {
    const requested = decideApplication(submitApplication(draft), reviewer, "request_information", "Add evidence");
    const revised=reviseApplication(requested, applicant, ["new portfolio"]); expect(revised.status).toBe("pending"); expect(revised.history?.map(item=>item.action)).toEqual(["submitted","request_information","revised"]);
    expect(() => reviseApplication(requested, { ...applicant, memberId: "other" }, ["x"])).toThrow("application_owner_required");
    expect(() => reviseApplication(requested, applicant, [])).toThrow("application_revision_not_allowed");
    expect(() => reviseApplication(requested, applicant, ["  "])).toThrow("application_revision_not_allowed");
  });
  it("lets the applicant withdraw an open request but not a final decision", () => {
    const pending = submitApplication(draft);
    expect(withdrawApplication(pending, applicant).status).toBe("withdrawn");
    const approved = decideApplication(pending, reviewer, "approve", "Approved");
    expect(() => withdrawApplication(approved, applicant)).toThrow("application_not_withdrawable");
  });
});
