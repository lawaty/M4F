"use client";

import type { Dispatch, SetStateAction } from "react";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import { can, type Principal } from "@/modules/team/domain/capabilities";
import {
  publishGuide,
  retireGuide,
  reviewGuide,
  saveGuideDraft,
  submitGuide,
  type Guide,
} from "../domain/guide";

interface UseGuideAuthoringActionsInput {
  principal: Principal;
  selectedDraft: Guide | null;
  title: string;
  body: string;
  reason: string;
  setReason: Dispatch<SetStateAction<string>>;
  setDrafts: Dispatch<SetStateAction<Guide[]>>;
  setSelectedDraftId: Dispatch<SetStateAction<string | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setBody: Dispatch<SetStateAction<string>>;
  hasConflict: boolean;
  isDraftDirty: boolean;
  onMessage(message: string): void;
  notifications: NotificationRepository;
}

export function useGuideAuthoringActions({
  principal,
  selectedDraft,
  title,
  body,
  reason,
  setReason,
  setDrafts,
  setSelectedDraftId,
  setTitle,
  setBody,
  hasConflict,
  isDraftDirty,
  onMessage,
  notifications,
}: UseGuideAuthoringActionsInput) {
  function createDraft(): void {
    if (hasConflict || !canAuthor()) return;
    if (isDraftDirty && !window.confirm("لديك تعديلات غير محفوظة. هل تريد تجاهلها وإنشاء مسودة جديدة؟")) return;

    const draft: Guide = {
      id: crypto.randomUUID(),
      authorId: principal.memberId,
      title: "",
      body: "",
      status: "draft",
      revision: 0,
      revisions: [],
    };
    setDrafts(current => [draft, ...current]);
    setSelectedDraftId(draft.id);
    setTitle("");
    setBody("");
    onMessage("تم إنشاء مسودة جديدة.");
  }

  function saveDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const updated = saveGuideDraft(selectedDraft, principal, title, body);
      replaceDraft(updated);
      onMessage("تم حفظ المسودة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر حفظ المسودة.");
    }
  }

  function submitDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const prepared = saveGuideDraft(selectedDraft, principal, title, body);
      const updated = submitGuide(prepared, new Date().toISOString());
      replaceDraft(updated);
      onMessage("تم إرسال الإصدار للمراجعة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر إرسال الدليل.");
    }
  }

  function reviewDraft(decision: "approve" | "request_changes" | "reject"): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const updated = reviewGuide(selectedDraft, principal, decision, reason);
      replaceDraft(updated);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: updated.authorId,
        kind: "guide_update",
        title: decision === "approve" ? "تم اعتماد دليلك" : decision === "reject" ? "تم رفض دليلك" : "تحتاج مسودتك إلى تعديلات",
        body: updated.reviewReason || "",
        createdAt: new Date().toISOString(),
        readAt: null,
      });
      setReason("");
      onMessage("تم تسجيل قرار المراجعة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذرت مراجعة الدليل.");
    }
  }

  function publishDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const updated = publishGuide(selectedDraft, principal);
      replaceDraft(updated);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: updated.authorId,
        kind: "guide_update",
        title: "تم نشر دليلك الرسمي",
        body: updated.title,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
      onMessage("تم نشر النسخة المعتمدة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر نشر الدليل.");
    }
  }

  function retireDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const updated = retireGuide(selectedDraft, principal);
      replaceDraft(updated);
      onMessage("تمت إحالة الدليل للتقاعد.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر إحالة الدليل للتقاعد.");
    }
  }

  function replaceDraft(updated: Guide): void {
    setDrafts(current => current.map(item => item.id === updated.id ? updated : item));
  }

  function canAuthor(): boolean {
    return can(principal, "guide:author");
  }

  return { createDraft, saveDraft, submitDraft, reviewDraft, publishDraft, retireDraft };
}
