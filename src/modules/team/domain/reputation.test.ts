import { describe, expect, it } from "vitest";
import { issueReputationPenalty, reverseReputationPenalty } from "./reputation";
describe("manual reputation decisions [US-H04]", () => {
  const reviewer = { authenticated: true, memberId: "reviewer", capabilities: ["reputation:review"] };
  it("requires evidence and a reason", () => expect(() => issueReputationPenalty({ memberId: "member", reviewer, evidence: [], reason: "bad", points: 1, id: "d", createdAt: "now" })).toThrow("evidence_and_reason_required"));
  it("rejects unauthorized reviewers", () => expect(() => issueReputationPenalty({ memberId: "member", reviewer: { ...reviewer, capabilities: [] }, evidence: ["report"], reason: "confirmed", points: 1, id: "d", createdAt: "now" })).toThrow("permission_denied"));
  it("records reviewer and supports audited reversal", () => {
    const decision = issueReputationPenalty({ memberId: "member", reviewer, evidence: ["reviewed report"], reason: "Confirmed repeated abuse", points: 1, id: "d", createdAt: "now" });
    expect(reverseReputationPenalty(decision, reviewer, "later").reversedAt).toBe("later");
  });
});
