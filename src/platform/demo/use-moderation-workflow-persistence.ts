"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";

import type { ModerationWorkflowRepository } from "@/modules/community/application/moderation-workflow-repository";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";

interface ModerationStateStore {
  restore(reports: ContentReport[], decisions: ModerationDecision[]): void;
  list(): ContentReport[];
  listDecisions(): ModerationDecision[];
}

export function useModerationWorkflowPersistence(
  repository: ModerationWorkflowRepository,
  stateStore: ModerationStateStore,
  reports: ContentReport[],
  setReports: Dispatch<SetStateAction<ContentReport[]>>,
  decisions: ModerationDecision[],
  setDecisions: Dispatch<SetStateAction<ModerationDecision[]>>,
  hydrated: boolean,
): void {
  useEffect(() => {
    const saved = repository.load();
    if (!saved) return;

    stateStore.restore(saved.reports, saved.decisions);
    setReports(stateStore.list());
    setDecisions(stateStore.listDecisions());
  }, [repository, stateStore, setDecisions, setReports]);

  useEffect(() => {
    if (hydrated) repository.save({ reports, decisions });
  }, [decisions, hydrated, reports, repository]);
}
