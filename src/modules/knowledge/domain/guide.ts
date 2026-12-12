import { requireCapability, type Principal } from "../../team/domain/capabilities";
export type GuideStatus = "draft" | "in_review" | "changes_requested" | "approved" | "rejected" | "published" | "retired";
export type GuideRevision = { revision: number; title: string; body: string; category?: string; topics?: string[]; hero?: string; role?: string; patchVersion?: string; submittedBy: string; submittedAt: string | null };
export type Guide = { id: string; authorId: string; status: GuideStatus; revision: number; title: string; body: string; category?: string; topics?: string[]; hero?: string; role?: string; patchVersion?: string; revisions?: GuideRevision[]; supersedesId?: string; reviewedBy?: string; reviewedAt?: string; reviewReason?: string };
export function saveGuideDraft(guide: Guide, author: Principal, title: string, body: string, metadata?: { category?: string; topics?: string[]; hero?: string; role?: string; patchVersion?: string }): Guide {
  requireCapability(author, "guide:author");
  if (author.memberId !== guide.authorId) throw new Error("guide_owner_required");
  if (guide.status !== "draft" && guide.status !== "changes_requested") throw new Error("guide_not_editable");
  return { ...guide, title: title.trim(), body, ...(metadata ? { category: metadata.category?.trim() || "General", topics: [...new Set((metadata.topics || []).map(topic => topic.trim()).filter(Boolean))], hero: metadata.hero?.trim() || undefined, role: metadata.role?.trim() || undefined, patchVersion: metadata.patchVersion?.trim() || undefined } : {}) };
}

export function createGuideRevisionDraft(guide: Guide, author: Principal, id: string): Guide {
  requireCapability(author, "guide:author");
  if (guide.status !== "published" || !id.trim()) throw new Error("published_guide_required");
  return {
    ...guide,
    id,
    authorId: author.memberId,
    status: "draft",
    supersedesId: guide.supersedesId || guide.id,
    reviewedBy: undefined,
    reviewedAt: undefined,
    reviewReason: undefined,
    revisions: [...(guide.revisions || [])],
  };
}

export function submitGuide(guide: Guide, submittedAt: string | null = null): Guide {
  if (!guide.title.trim() || !guide.body.trim()) throw new Error("guide_content_required");
  if (guide.status !== "draft" && guide.status !== "changes_requested") throw new Error("guide_not_editable");
  const revision = guide.revision + 1;
  const snapshot: GuideRevision = { revision, title: guide.title.trim(), body: guide.body.trim(), category: guide.category, topics: [...(guide.topics || [])], hero: guide.hero, role: guide.role, patchVersion: guide.patchVersion, submittedBy: guide.authorId, submittedAt };
  return { ...guide, title: guide.title.trim(), body: guide.body.trim(), status: "in_review", revision, revisions: [...(guide.revisions ?? []), snapshot], reviewedBy: undefined, reviewReason: undefined };
}
export function reviewGuide(guide: Guide, reviewer: Principal, decision: "approve" | "request_changes" | "reject", reason: string, reviewedAt = new Date().toISOString()): Guide {
  requireCapability(reviewer, "guide:review");
  if (reviewer.memberId === guide.authorId) throw new Error("self_review_not_allowed");
  if (guide.status !== "in_review" || !reason.trim()) throw new Error("invalid_review");
  return { ...guide, status: decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "changes_requested", reviewedBy: reviewer.memberId, reviewedAt, reviewReason: reason.trim() };
}
export function publishGuide(guide: Guide, publisher: Principal): Guide {
  requireCapability(publisher, "guide:publish");
  if (guide.status !== "approved") throw new Error("guide_approval_required");
  return { ...guide, status: "published" };
}
export function retireGuide(guide: Guide, publisher: Principal): Guide {
  requireCapability(publisher, "guide:publish");
  if (guide.status !== "published") throw new Error("guide_not_published");
  return { ...guide, status: "retired" };
}
