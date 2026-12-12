import { describe, expect, it } from "vitest";

import type { OfficialGuide } from "@/platform/data/contracts";
import type { Guide } from "../domain/guide";
import { projectPublishedGuides } from "./published-guide-projection";

const base: OfficialGuide = {
  id: "guide-1",
  title: "Original guide",
  summary: "Original summary",
  body: "Original body",
  author: "author-1",
  category: "Jungle",
  readingMinutes: 3,
  status: "published",
};

const revision = (overrides: Partial<Guide>): Guide => ({
  id: "guide-revision-2",
  authorId: "author-2",
  status: "draft",
  revision: 1,
  title: "Updated guide",
  body: "Updated body with enough words to estimate reading time.",
  category: "Gameplay",
  supersedesId: "guide-1",
  ...overrides,
});

describe("published guide projection [US-F01, US-F04]", () => {
  it("keeps the current public version while a replacement is still a draft", () => {
    expect(projectPublishedGuides([base], [revision({})])).toEqual([base]);
  });

  it("replaces the public lineage only after the new revision is published", () => {
    const projected = projectPublishedGuides([base], [
      revision({
        status: "published",
        revision: 2,
        reviewedBy: "reviewer",
        reviewedAt: "2026-12-13T10:00:00Z",
        hero: "Ling",
        role: "Jungle",
        patchVersion: "2.1",
        topics: ["Rotation"],
      }),
    ]);

    expect(projected).toHaveLength(1);
    expect(projected[0]).toMatchObject({
      id: "guide-1",
      title: "Updated guide",
      revision: 2,
      reviewedBy: "reviewer",
      reviewedAt: "2026-12-13T10:00:00Z",
      hero: "Ling",
      role: "Jungle",
      patchVersion: "2.1",
      topics: ["Rotation"],
    });
  });

  it("removes a retired current revision from the public library", () => {
    expect(projectPublishedGuides([base], [
      revision({ status: "published", revision: 2 }),
      revision({ id: "guide-revision-3", status: "retired", revision: 3 }),
    ])).toEqual([]);
  });
});
