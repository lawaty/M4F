import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { GuideReaderDialog } from "./guide-reader-dialog";
import type { OfficialGuide } from "@/platform/data/contracts";

const guide: OfficialGuide = {
  id: "guide-1",
  title: "Jungle rotation fundamentals",
  summary: "A practical guide to objective timing.",
  body: "## Early game\n\nTrack lanes before contesting the first objective.",
  author: "Guide Author",
  reviewedBy: "Guide Reviewer",
  revision: 2,
  patchVersion: "2.1.0",
  topics: ["Jungle", "Macro"],
  hero: "Ling",
  role: "Jungle",
  reviewedAt: "2026-12-01",
  isOutdated: true,
  category: "Gameplay",
  readingMinutes: 6,
  status: "published",
};

describe("official guide reader", () => {
  it("[US-F01] renders the article, provenance, freshness warning, and visitor save gate", () => {
    const html = renderToStaticMarkup(createElement(GuideReaderDialog, {
      guide,
      isSaved: false,
      canSave: false,
      saveHref: "/login?next=%2Fguides",
      onToggleSaved: vi.fn(),
      onClose: vi.fn(),
    }));

    expect(html).toContain('role="dialog"');
    expect(html).toContain("Jungle rotation fundamentals");
    expect(html).toContain("Track lanes before contesting the first objective.");
    expect(html).toContain("Guide Author");
    expect(html).toContain("Guide Reviewer");
    expect(html).toContain("2.1.0");
    expect(html).toContain("قد يحتاج هذا الدليل إلى مراجعة");
    expect(html).toContain("/login?next=%2Fguides");
    expect(html).not.toContain("إزالة من المحفوظات");
  });

  it("[US-F01, US-E03] exposes the save action only to eligible members", () => {
    const html = renderToStaticMarkup(createElement(GuideReaderDialog, {
      guide,
      isSaved: true,
      canSave: true,
      saveHref: "/login",
      onToggleSaved: vi.fn(),
      onClose: vi.fn(),
    }));

    expect(html).toContain("إزالة من المحفوظات");
    expect(html).not.toContain("تسجيل الدخول أو تأكيد الحساب للحفظ");
  });
});
