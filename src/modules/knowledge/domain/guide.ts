import { requireCapability, type Principal } from "../../team/domain/capabilities";
export type GuideStatus = "draft" | "in_review" | "changes_requested" | "approved" | "published" | "retired";
export type Guide = { id: string; authorId: string; status: GuideStatus; revision: number; title: string; body: string; reviewedBy?: string; reviewReason?: string };
export function submitGuide(guide: Guide): Guide {
  if (!guide.title.trim() || !guide.body.trim()) throw new Error("guide_content_required");
  if (guide.status !== "draft" && guide.status !== "changes_requested") throw new Error("guide_not_editable");
  return { ...guide, status: "in_review", revision: guide.revision + 1, reviewedBy: undefined, reviewReason: undefined };
}
export function reviewGuide(guide: Guide, reviewer: Principal, decision: "approve" | "request_changes", reason: string): Guide {
  requireCapability(reviewer, "guide:review");
  if (reviewer.memberId === guide.authorId) throw new Error("self_review_not_allowed");
  if (guide.status !== "in_review" || !reason.trim()) throw new Error("invalid_review");
  return { ...guide, status: decision === "approve" ? "approved" : "changes_requested", reviewedBy: reviewer.memberId, reviewReason: reason.trim() };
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
