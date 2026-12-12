"use client";

import { useCallback, useMemo } from "react";

import type { MemberProfileRepository } from "@/modules/identity/application/member-profile-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { ModerationRepository } from "../application/moderation-repository";
import { submitContentReport, type ContentReport, type ModerationDecision } from "../domain/moderation";

interface ModerationActionsInput {
  principal: Principal;
  repository: ModerationRepository;
  memberProfiles: MemberProfileRepository;
  notifications: NotificationRepository;
  setReports(reports: ContentReport[]): void;
  setDecisions(decisions: ModerationDecision[]): void;
}

export function useModerationWorkflowActions(input: ModerationActionsInput) {
  const {
    principal,
    repository,
    memberProfiles,
    notifications,
    setReports,
    setDecisions,
  } = input;

  const moderate = useCallback((
    reportId: string,
    action: ModerationDecision["action"],
    reason: string,
  ) => {
    const report = repository.list().find((item) => item.id === reportId);
    const result = repository.decide(
      reportId,
      principal,
      action,
      reason,
      new Date().toISOString(),
    );

    setReports(repository.list());
    setDecisions(repository.listDecisions());

    if (action === "remove" && report) {
      memberProfiles.hideContent(report.targetId);
    }

    if (report) {
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: report.reporterId,
        kind: "system",
        title: "تمت مراجعة بلاغك",
        body: result.decision.reason,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    }

    if (report?.authorId && action !== "dismiss") {
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: report.authorId,
        kind: "system",
        title: action === "remove"
          ? "تمت إزالة محتوى بعد مراجعته"
          : "تمت مراجعة محتواك",
        body: result.decision.reason,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    }
  }, [
    memberProfiles,
    notifications,
    principal,
    repository,
    setDecisions,
    setReports,
  ]);

  const submitReport = useCallback((
    targetId: string,
    authorId: string,
    reason: string,
  ) => {
    const report = submitContentReport({
      id: crypto.randomUUID(),
      reporter: principal,
      authorId,
      targetId,
      reason,
    });
    repository.add(report);
    setReports(repository.list());
  }, [principal, repository, setReports]);

  return useMemo(() => ({ moderate, submitReport }), [moderate, submitReport]);
}
