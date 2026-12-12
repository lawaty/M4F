import { describe, expect, it } from "vitest";
import { issueReputationPenalty, reverseReputationPenalty } from "./reputation";
import type { Principal } from "./capabilities";
describe("manual reputation decisions [US-H04]", () => {
  const reviewer: Principal = { authenticated: true, verified: true, teamMember: true, memberId: "reviewer", capabilities: ["reputation:review"] };
  it("requires evidence and a reason", () => expect(() => issueReputationPenalty({ memberId: "member", reviewer, evidence: [], reason: "bad", id: "d", createdAt: "now" })).toThrow("evidence_and_reason_required"));
  it("rejects unauthorized reviewers", () => expect(() => issueReputationPenalty({ memberId: "member", reviewer: { ...reviewer, capabilities: [] }, evidence: ["report"], reason: "confirmed", id: "d", createdAt: "now" })).toThrow("permission_denied"));
  it("requires an active, verified team principal even when the capability is present", () => {
    expect(() => issueReputationPenalty({
      memberId: "member",
      reviewer: { ...reviewer, verified: false },
      evidence: ["report"],
      reason: "confirmed",
      id: "d",
      createdAt: "now",
    })).toThrow("permission_denied");
    expect(() => reverseReputationPenalty(
      { id: "d", memberId: "member", reviewerId: "reviewer", evidence: ["report"], reason: "confirmed", createdAt: "now" },
      { ...reviewer, teamMember: false },
      "later",
      "Appeal accepted",
    )).toThrow("permission_denied");
  });
  it("records reviewer and supports audited reversal", () => {
    const decision = issueReputationPenalty({ memberId: "member", reviewer, evidence: ["reviewed report"], reason: "Confirmed repeated abuse", id: "d", createdAt: "now" });
    const reversed = reverseReputationPenalty(decision, reviewer, "later", "Appeal accepted after review");
    expect(reversed).toMatchObject({ reversedAt: "later", reversedBy: "reviewer", reversalReason: "Appeal accepted after review" });
    expect(() => reverseReputationPenalty(decision, reviewer, "later", " ")).toThrow("reversal_reason_required");
    expect(() => reverseReputationPenalty(reversed, reviewer, "again", "reason")).toThrow("already_reversed");
  });
});
