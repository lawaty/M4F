import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { TeamModerationQueue } from "./team-moderation-queue";

describe("team moderation review queue", () => {
  it("[US-H02, US-H03] keeps decisions scoped to each open report", () => {
    const html = renderToStaticMarkup(createElement(TeamModerationQueue, {
      reports: [
        { id: "report-a", reporterId: "member-a", targetId: "post-a", authorId: "author-a", reason: "Spam", status: "open" },
        { id: "report-b", reporterId: "member-b", targetId: "post-b", authorId: "author-b", reason: "Harassment", status: "open" },
        { id: "report-c", reporterId: "member-c", targetId: "post-c", authorId: "author-c", reason: "Resolved report", status: "actioned" },
      ],
      decisions: [{ reportId: "report-c", reviewerId: "moderator", action: "remove", reason: "Confirmed", createdAt: "2026-12-13T10:00:00.000Z" }],
      reasons: { "report-a": "Evidence A", "report-b": "Evidence B" },
      onReasonChange: vi.fn(),
      onDecision: vi.fn(),
    }));

    expect(html).toContain('id="moderation-reason-report-a"');
    expect(html).toContain('id="moderation-reason-report-b"');
    expect(html).toContain("Evidence A");
    expect(html).toContain("Evidence B");
    expect(html).toContain("Confirmed");
    expect(html).not.toContain('id="moderation-reason-report-c"');
    expect(html.match(/إزالة المحتوى/g)).toHaveLength(2);
  });

  it("[US-H02, US-H03] explains an empty moderation queue without offering actions", () => {
    const html = renderToStaticMarkup(createElement(TeamModerationQueue, {
      reports: [],
      decisions: [],
      reasons: {},
      onReasonChange: vi.fn(),
      onDecision: vi.fn(),
    }));
    expect(html).toContain("لا توجد بلاغات حالياً.");
    expect(html).not.toContain("إزالة المحتوى");
  });
});
