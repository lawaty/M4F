import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { TeamApplication } from "../domain/application";
import { TeamApplicationReviewQueue } from "./team-application-review-queue";

const applications: TeamApplication[] = [
  { id: "app-1", applicantId: "member-1", evidence: ["Guide portfolio"], status: "pending", history: [] },
  { id: "app-2", applicantId: "member-2", evidence: ["Tournament experience"], status: "pending", history: [] },
];

describe("team application review queue [US-G02]", () => {
  it("keeps review reasons and internal notes isolated per application", () => {
    const html = renderToStaticMarkup(createElement(TeamApplicationReviewQueue, {
      applications,
      reviewReasons: { "app-1": "Evidence is incomplete.", "app-2": "Please clarify the role." },
      onReviewReasonChange: vi.fn(),
      reviewerNoteDrafts: { "app-1": "Need a second reviewer.", "app-2": "Potential conflict to verify." },
      onReviewerNoteDraftChange: vi.fn(),
      onAddReviewerNote: vi.fn(),
      onReview: vi.fn(),
    }));

    expect(html).toContain(">Evidence is incomplete.</textarea>");
    expect(html).toContain(">Please clarify the role.</textarea>");
    expect(html).toContain("Need a second reviewer.");
    expect(html).toContain("Potential conflict to verify.");
  });
});
