"use client";

import { useState } from "react";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { MockRepositories } from "./mock-repositories";
import { useGuideWorkflowPersistence } from "./use-guide-workflow-persistence";

export function useMockGuideState(repositories: MockRepositories, hydrated: boolean) {
  const [guide, setGuide] = useState<Guide>({
    id: "demo-guide",
    authorId: "demo-expert",
    title: "",
    body: "",
    status: "draft",
    revision: 0,
  });

  useGuideWorkflowPersistence(repositories.guideWorkflows, guide, setGuide, hydrated);

  return { guide, setGuide };
}
