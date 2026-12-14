"use client";

import { useState } from "react";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";
import type { MockRepositories } from "./mock-repositories";
import { useModerationWorkflowPersistence } from "./use-moderation-workflow-persistence";

export function useMockModerationState(repositories: MockRepositories, hydrated: boolean) {
  const moderationRepository = repositories.moderation;
  const [reports, setReports] = useState<ContentReport[]>(() => moderationRepository.list());
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(
    () => moderationRepository.listDecisions(),
  );

  const persistence = useModerationWorkflowPersistence(
    repositories.moderationWorkflows,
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
