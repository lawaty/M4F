"use client";

import type { Dispatch, SetStateAction } from "react";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import { can, type Principal } from "@/modules/team/domain/capabilities";
import {
  createGuideRevisionDraft,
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
  category: string;
  topics: string;
  hero: string;
  role: string;
  patchVersion: string;
  reason: string;
  setReason: Dispatch<SetStateAction<string>>;
  setDrafts: Dispatch<SetStateAction<Guide[]>>;
  setSelectedDraftId: Dispatch<SetStateAction<string | null>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setBody: Dispatch<SetStateAction<string>>;
  setCategory: Dispatch<SetStateAction<string>>;
  setTopics: Dispatch<SetStateAction<string>>;
  setHero: Dispatch<SetStateAction<string>>;
  setRole: Dispatch<SetStateAction<string>>;
  setPatchVersion: Dispatch<SetStateAction<string>>;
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
  category,
  topics,
  hero,
  role,
  patchVersion,
  reason,
  setReason,
  setDrafts,
  setSelectedDraftId,
  setTitle,
  setBody,
  setCategory,
  setTopics,
  setHero,
  setRole,
  setPatchVersion,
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
      category: "General",
      topics: [],
      hero: "",
      role: "",
      patchVersion: "",
      status: "draft",
      revision: 0,
      revisions: [],
    };
    setDrafts(current => [draft, ...current]);
    setSelectedDraftId(draft.id);
    setTitle("");
    setBody("");
    setCategory("General");
    setTopics("");
    setHero("");
    setRole("");
    setPatchVersion("");
    onMessage("تم إنشاء مسودة جديدة.");
  }

  function createRevisionDraft(): void {
    if (hasConflict || !canAuthor() || !selectedDraft || selectedDraft.status !== "published") return;
    if (isDraftDirty && !window.confirm("لديك تعديلات غير محفوظة. هل تريد تجاهلها وإنشاء إصدار جديد؟")) return;
    try {
      const draft = createGuideRevisionDraft(selectedDraft, principal, crypto.randomUUID());
      setDrafts(current => [draft, ...current]);
      setSelectedDraftId(draft.id);
      setTitle(draft.title);
      setBody(draft.body);
      setCategory(draft.category || "General");
      setTopics((draft.topics || []).join(", "));
      setHero(draft.hero || "");
      setRole(draft.role || "");
      setPatchVersion(draft.patchVersion || "");
      setReason("");
      onMessage("تم إنشاء مسودة إصدار جديد. ستظل النسخة المنشورة الحالية متاحة حتى اعتماد الإصدار الجديد ونشره.");
    } catch {
      onMessage("تعذر إنشاء إصدار جديد لهذا الدليل.");
    }
  }

  function saveDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const updated = saveGuideDraft(selectedDraft, principal, title, body, { category, topics: topics.split(","), hero, role, patchVersion });
      replaceDraft(updated);
      setTitle(updated.title);
      setBody(updated.body);
      setCategory(updated.category || "General");
      setTopics((updated.topics || []).join(", "));
      setHero(updated.hero || "");
      setRole(updated.role || "");
      setPatchVersion(updated.patchVersion || "");
      onMessage("تم حفظ المسودة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر حفظ المسودة.");
    }
  }

  function submitDraft(): void {
    if (hasConflict || !selectedDraft) return;
    try {
      const prepared = saveGuideDraft(selectedDraft, principal, title, body, { category, topics: topics.split(","), hero, role, patchVersion });
      const updated = submitGuide(prepared, new Date().toISOString());
      replaceDraft(updated);
      setTitle(updated.title);
      setBody(updated.body);
      setCategory(updated.category || "General");
      setTopics((updated.topics || []).join(", "));
      setHero(updated.hero || "");
      setRole(updated.role || "");
      setPatchVersion(updated.patchVersion || "");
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

  return { createDraft, createRevisionDraft, saveDraft, submitDraft, reviewDraft, publishDraft, retireDraft };
}
