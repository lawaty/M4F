"use client";

import { useCallback, useMemo, type Dispatch, type SetStateAction } from "react";

import {
  publishGuide,
  retireGuide,
  reviewGuide,
  saveGuideDraft,
  submitGuide,
  type Guide,
} from "@/modules/knowledge/domain/guide";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import { requireCapability, type Principal } from "@/modules/team/domain/capabilities";

type GuideSetter = Dispatch<SetStateAction<Guide>>;

export function useGuideWorkflowActions(
  principal: Principal,
  guide: Guide,
  setGuide: GuideSetter,
  notifications: NotificationRepository,
) {
  const saveDraft = useCallback((title: string, body: string) => {
    setGuide(saveGuideDraft(guide, principal, title, body));
  }, [guide, principal, setGuide]);

  const submitDraft = useCallback((title: string, body: string) => {
    requireCapability(principal, "guide:author");
    if (principal.memberId !== guide.authorId) {
      throw new Error("guide_owner_required");
    }
    setGuide(submitGuide({ ...guide, title, body }, new Date().toISOString()));
  }, [guide, principal, setGuide]);

  const reviewDraft = useCallback((
    decision: "approve" | "request_changes",
    reason: string,
  ) => {
    const updated = reviewGuide(guide, principal, decision, reason);
    setGuide(updated);
    void notifications.add({
      id: crypto.randomUUID(),
      memberId: guide.authorId,
      kind: "guide_update",
      title: decision === "approve" ? "تم اعتماد دليلك" : "تحتاج مسودتك إلى تعديلات",
      body: updated.reviewReason || "",
      createdAt: new Date().toISOString(),
      readAt: null,
    });
  }, [guide, notifications, principal, setGuide]);

  const publishApprovedGuide = useCallback(() => {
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
  }, [guide, notifications, principal, setGuide]);

  const retirePublishedGuide = useCallback(() => {
    setGuide(retireGuide(guide, principal));
  }, [guide, principal, setGuide]);

  return useMemo(() => ({
    saveGuideDraft: saveDraft,
    submitGuideDraft: submitDraft,
    reviewGuideDraft: reviewDraft,
    publishApprovedGuide,
    retirePublishedGuide,
  }), [
    saveDraft,
    submitDraft,
    reviewDraft,
    publishApprovedGuide,
    retirePublishedGuide,
  ]);
}
