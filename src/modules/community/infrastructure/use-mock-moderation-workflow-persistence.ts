"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import type { ModerationWorkflowRepository } from "@/modules/community/application/moderation-workflow-repository";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";

interface ModerationStateStore {
  restore(reports: ContentReport[], decisions: ModerationDecision[]): void;
  list(): ContentReport[];
  listDecisions(): ModerationDecision[];
}

export function useMockModerationWorkflowPersistence(
  repository: ModerationWorkflowRepository,
  stateStore: ModerationStateStore,
  reports: ContentReport[],
  setReports: Dispatch<SetStateAction<ContentReport[]>>,
  decisions: ModerationDecision[],
  setDecisions: Dispatch<SetStateAction<ModerationDecision[]>>,
  hydrated: boolean,
) {
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setReady(false);
    setLoadError(false);
    try {
      const saved = repository.load();
      if (saved) {
        stateStore.restore(saved.reports, saved.decisions);
        setReports(stateStore.list());
        setDecisions(stateStore.listDecisions());
      }
    } catch {
      setLoadError(true);
    }
    setReady(true);
  }, [repository, stateStore, setDecisions, setReports, retryCount]);

  useEffect(() => {
    if (!hydrated || !ready || loadError) return;
    try {
      repository.save({ reports, decisions });
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [decisions, hydrated, reports, repository, ready, loadError]);

  return {
    loadError,
    saveError,
    retry: () => {
      setReady(false);
      setLoadError(false);
      setSaveError(false);
      setRetryCount((value) => value + 1);
    },
  };
}
