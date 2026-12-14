import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { ReputationDecision } from "../domain/reputation";
import { TeamReputationPanel } from "./team-reputation-panel";

const decision: ReputationDecision = {
  id: "decision-1",
  memberId: "member-2",
  reviewerId: "reviewer-1",
  evidence: ["Reviewed report"],
  reason: "Repeated harmful behavior",
  createdAt: "2026-12-14T10:00:00.000Z",
};

describe("Team reputation panel [US-H01, US-H04]", () => {
  it("requires a member, evidence, and reason before issuing a decision", () => {
    const html = renderToStaticMarkup(createElement(TeamReputationPanel, {
      memberId: "",
      onMemberIdChange: vi.fn(),
      evidence: "",
      onEvidenceChange: vi.fn(),
      reason: "",
      onReasonChange: vi.fn(),
      decisions: [],
      reversalReasons: {},
      onReversalReasonChange: vi.fn(),
      onIssue: vi.fn(),
      onReverse: vi.fn(),
    }));
    expect(html).toContain("قرار سمعة بمراجعة بشرية");
    expect(html).toContain('disabled=""');
  });

  it("renders reviewer attribution and reasoned reversal controls", () => {
    const html = renderToStaticMarkup(createElement(TeamReputationPanel, {
      memberId: "member-2",
      onMemberIdChange: vi.fn(),
      evidence: "Reviewed report",
      onEvidenceChange: vi.fn(),
      reason: "Repeated harmful behavior",
      onReasonChange: vi.fn(),
      decisions: [decision],
      reversalReasons: { "decision-1": "Original evidence was incomplete" },
      onReversalReasonChange: vi.fn(),
      onIssue: vi.fn(),
      onReverse: vi.fn(),
    }));
    expect(html).toContain("reviewer-1");
    expect(html).toContain("Repeated harmful behavior");
    expect(html).toContain("Original evidence was incomplete");
    expect(html).toContain("عكس القرار");
  });
});
