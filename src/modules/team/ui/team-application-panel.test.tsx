import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { TeamApplication } from "../domain/application";
import { TeamApplicationPanel } from "./team-application-panel";

const application: TeamApplication = {
  id: "app-1",
  applicantId: "member-1",
  evidence: ["Guide portfolio"],
  status: "more_information",
  decisionReason: "Please add a relevant work sample.",
  reviewerNotes: [{ id: "private-note", authorId: "reviewer", body: "Internal note", createdAt: "2026-12-14" }],
};

describe("team applicant application panel [US-G01, US-G02]", () => {
  it("allows the applicant to revise evidence without exposing reviewer-only notes", () => {
    const html = renderToStaticMarkup(createElement(TeamApplicationPanel, {
      application,
      isApplicant: true,
      canReview: false,
      evidence: "Guide portfolio\nCommunity analysis",
      onEvidenceChange: vi.fn(),
      onSubmitEvidence: vi.fn(),
      onWithdraw: vi.fn(),
      saveError: false,
      message: "",
    }));
    expect(html).toContain("إعادة إرسال الطلب");
    expect(html).toContain("Community analysis");
    expect(html).toContain("سبب القرار: Please add a relevant work sample.");
    expect(html).not.toContain("Internal note");
    expect(html).toContain("سحب الطلب");
  });

  it("shows a read-only application state to a non-applicant viewer", () => {
    const html = renderToStaticMarkup(createElement(TeamApplicationPanel, {
      application: { ...application, status: "pending" },
      isApplicant: false,
      canReview: false,
      evidence: "",
      onEvidenceChange: vi.fn(),
      onSubmitEvidence: vi.fn(),
      onWithdraw: vi.fn(),
      saveError: false,
      message: "",
    }));
    expect(html).toContain("قيد المراجعة");
    expect(html).not.toContain("إعادة إرسال الطلب");
    expect(html).not.toContain("سحب الطلب");
    expect(html).toContain("لا تظهر لك ملاحظات المراجعين الداخلية");
  });
});
