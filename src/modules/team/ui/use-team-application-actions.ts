"use client";

import { useState } from "react";
import type { ApplicationDecision } from "../domain/application";

interface UseTeamApplicationActionsInput {
  evidence: string;
  submit(evidence: string[]): void;
  resubmit(evidence: string[]): void;
  withdraw(): void;
  addReviewerNote(id: string, body: string): void;
  reviewApplication(id: string, action: ApplicationDecision, reason: string): void;
  onMessage(message: string): void;
}

export function useTeamApplicationActions({
  evidence,
  submit,
  resubmit,
  withdraw,
  addReviewerNote,
  reviewApplication,
  onMessage,
}: UseTeamApplicationActionsInput) {
  const [reviewerNoteDrafts, setReviewerNoteDrafts] = useState<Record<string, string>>({});
  const [reviewReasons, setReviewReasons] = useState<Record<string, string>>({});

  function submitEvidence(revise: boolean): void {
    try {
      const cleanEvidence = evidence.split("\n").map(item => item.trim()).filter(Boolean);
      if (revise) {
        resubmit(cleanEvidence);
        onMessage("تم تحديث الطلب وإعادته للمراجعة.");
      } else {
        submit(cleanEvidence);
        onMessage("تم حفظ طلبك في مساحة التشغيل المحلية وإرساله إلى قائمة المراجعة.");
      }
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر إرسال الطلب.");
    }
  }

  function withdrawApplication(): void {
    try {
      withdraw();
      onMessage("تم سحب الطلب.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر سحب الطلب.");
    }
  }

  function addNote(applicationId: string, body: string): void {
    try {
      addReviewerNote(applicationId, body);
      setReviewerNoteDrafts(current => ({ ...current, [applicationId]: "" }));
      onMessage("تم حفظ الملاحظة الداخلية للمراجعين.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر حفظ الملاحظة.");
    }
  }

  function decide(applicationId: string, action: ApplicationDecision, reason: string): void {
    try {
      reviewApplication(applicationId, action, reason);
      setReviewReasons(current => ({ ...current, [applicationId]: "" }));
      onMessage("تم تسجيل القرار وإشعار صاحب الطلب.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تسجيل القرار.");
    }
  }

  return {
    reviewerNoteDrafts,
    setReviewerNoteDraft: (id: string, value: string) => setReviewerNoteDrafts(current => ({ ...current, [id]: value })),
    reviewReasons,
    setReviewReason: (id: string, value: string) => setReviewReasons(current => ({ ...current, [id]: value })),
    submitEvidence,
    withdrawApplication,
    addNote,
    decide,
  };
}
