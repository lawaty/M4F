import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { OfficialGuide } from "@/platform/data/contracts";
import { GuideLibrary } from "./guide-library";

const guide: OfficialGuide = {
  id: "guide-jungle",
  title: "Jungle rotation fundamentals",
  summary: "Track lanes before contesting objectives.",
  body: "Article body",
  author: "Guide Author",
  reviewedBy: "Guide Reviewer",
  revision: 3,
  patchVersion: "2.1.0",
  topics: ["Jungle", "Macro"],
  hero: "Ling",
  role: "Jungle",
  reviewedAt: "2026-12-10",
  isOutdated: true,
  category: "Gameplay",
  readingMinutes: 6,
  status: "published",
};

describe("published guide library", () => {
  it("[US-F01] exposes article metadata and reader entry for published guides", () => {
    const html = renderToStaticMarkup(createElement(GuideLibrary, {
      items: [guide],
      savedGuideIds: [],
      canSave: true,
      saveHref: "/login?next=%2Fguides",
      onOpen: vi.fn(),
      onToggleSaved: vi.fn(),
    }));

    expect(html).toContain("Jungle rotation fundamentals");
    expect(html).toContain("Track lanes before contesting objectives.");
    expect(html).toContain("2.1.0");
    expect(html).toContain("البطل: Ling");
    expect(html).toContain("المركز: Jungle");
    expect(html).toContain("يحتاج مراجعة");
    expect(html).toContain("عرض التفاصيل");
    expect(html).toContain("حفظ الدليل");
  });

  it("[US-E03] gates saving for visitors", () => {
    const html = renderToStaticMarkup(createElement(GuideLibrary, {
      items: [guide],
      savedGuideIds: [guide.id],
      canSave: false,
      saveHref: "/login?next=%2Fguides",
      onOpen: vi.fn(),
      onToggleSaved: vi.fn(),
    }));

    expect(html).toContain("/login?next=%2Fguides");
    expect(html).toContain("تسجيل الدخول أو تأكيد الحساب للحفظ");
    expect(html).not.toContain("إزالة من المحفوظات");
  });

  it("[US-E03] shows the remove action for an eligible member who already saved the guide", () => {
    const html = renderToStaticMarkup(createElement(GuideLibrary, {
      items: [guide],
      savedGuideIds: [guide.id],
      canSave: true,
      saveHref: "/login",
      onOpen: vi.fn(),
      onToggleSaved: vi.fn(),
    }));

    expect(html).toContain("إزالة من المحفوظات");
    expect(html).not.toContain("تسجيل الدخول أو تأكيد الحساب للحفظ");
  });
});
