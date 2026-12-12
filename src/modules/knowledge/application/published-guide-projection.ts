import type { OfficialGuide } from "@/platform/data/contracts";
import type { Guide } from "../domain/guide";

export function projectPublishedGuides(
  baseGuides: OfficialGuide[],
  workspaceGuides: Guide[],
): OfficialGuide[] {
  const merged = new Map<string, OfficialGuide>(
    baseGuides.map((guide) => [guide.id, guide] as const),
  );

  [...workspaceGuides]
    .sort((left, right) => left.revision - right.revision)
    .forEach((guide) => {
      const lineageId = guide.supersedesId || guide.id;
      if (guide.status === "retired") {
        merged.delete(lineageId);
        return;
      }
      if (guide.status !== "published") return;

      merged.set(lineageId, {
        id: lineageId,
        title: guide.title,
        summary: guide.body.replace(/[#*_>`]/g, "").slice(0, 220),
        body: guide.body,
        author: guide.authorId,
        reviewedBy: guide.reviewedBy,
        reviewedAt: guide.reviewedAt,
        revision: guide.revision,
        category: guide.category || "General",
        topics: guide.topics || [],
        hero: guide.hero,
        role: guide.role,
        patchVersion: guide.patchVersion,
        readingMinutes: Math.max(1, Math.ceil(guide.body.trim().split(/\s+/).length / 200)),
        status: "published",
      });
    });

  return [...merged.values()];
}
