"use client";

import { useState } from "react";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";
import type { ModerationRepository } from "../application/moderation-repository";
import type { ModerationWorkflowRepository } from "../application/moderation-workflow-repository";
import { useMockModerationWorkflowPersistence } from "./use-mock-moderation-workflow-persistence";

export function useMockModerationState(
  moderationRepository: ModerationRepository,
  workflowRepository: ModerationWorkflowRepository,
  hydrated: boolean,
) {
  const [reports, setReports] = useState<ContentReport[]>(() => moderationRepository.list());
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(
    () => moderationRepository.listDecisions(),
  );

  const persistence = useMockModerationWorkflowPersistence(
    workflowRepository,
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    hydrated,
  );

  return {
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    ...persistence,
  };
}
