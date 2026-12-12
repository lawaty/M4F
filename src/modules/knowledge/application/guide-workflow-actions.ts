import {
  publishGuide,
  retireGuide,
  reviewGuide,
  saveGuideDraft,
  submitGuide,
  type Guide,
} from "../domain/guide";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import { requireCapability, type Principal } from "@/modules/team/domain/capabilities";

type GuideSetter = (value: Guide | ((current: Guide) => Guide)) => void;

export function createGuideWorkflowActions(
  principal: Principal,
  guide: Guide,
  setGuide: GuideSetter,
  notifications: NotificationRepository,
) {
  return {
    saveGuideDraft(title: string, body: string) {
      setGuide(saveGuideDraft(guide, principal, title, body));
    },

    submitGuideDraft(title: string, body: string) {
      requireCapability(principal, "guide:author");
      if (principal.memberId !== guide.authorId) {
        throw new Error("guide_owner_required");
      }
      setGuide(submitGuide({ ...guide, title, body }, new Date().toISOString()));
    },

    reviewGuideDraft(decision: "approve" | "request_changes" | "reject", reason: string) {
      const updated = reviewGuide(guide, principal, decision, reason);
      setGuide(updated);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: guide.authorId,
        kind: "guide_update",
        title: decision === "approve" ? "تم اعتماد دليلك" : decision === "reject" ? "تم رفض دليلك" : "تحتاج مسودتك إلى تعديلات",
        body: updated.reviewReason || "",
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },

    publishApprovedGuide() {
      const published = publishGuide(guide, principal);
      setGuide(published);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: guide.authorId,
        kind: "guide_update",
        title: "تم نشر دليلك الرسمي",
        body: guide.title,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },

    retirePublishedGuide() {
      setGuide(retireGuide(guide, principal));
    },
  };
}
