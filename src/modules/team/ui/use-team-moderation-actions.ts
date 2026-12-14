"use client";

import { useState } from "react";
import type { ModerationDecision } from "@/modules/community/domain/moderation";

interface UseTeamModerationActionsInput {
  moderate(reportId: string, action: ModerationDecision["action"], reason: string): void;
  onMessage(message: string): void;
}

export function useTeamModerationActions({ moderate, onMessage }: UseTeamModerationActionsInput) {
  const [reasons, setReasons] = useState<Record<string, string>>({});

  function setReason(reportId: string, value: string): void {
    setReasons(current => ({ ...current, [reportId]: value }));
  }

  function decide(reportId: string, action: ModerationDecision["action"], reason: string): void {
    try {
      moderate(reportId, action, reason);
      setReasons(current => ({ ...current, [reportId]: "" }));
      onMessage(
        action === "dismiss"
          ? "تم حفظ قرار إغلاق البلاغ."
          : action === "remove"
            ? "تم حفظ قرار الإزالة."
            : "تم حفظ قرار التنبيه.",
      );
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تنفيذ القرار.");
    }
  }

  return { reasons, setReason, decide };
}
