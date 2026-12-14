"use client";

import { useState } from "react";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { GuideWorkflowRepository } from "../application/guide-workflow-repository";
import { useMockGuideWorkflowPersistence } from "./use-mock-guide-workflow-persistence";

export function useMockGuideState(repository: GuideWorkflowRepository, hydrated: boolean) {
  const [guide, setGuide] = useState<Guide>({
    id: "mock-guide",
    authorId: "mock-expert",
    title: "",
    body: "",
    status: "draft",
    revision: 0,
  });

  useMockGuideWorkflowPersistence(repository, guide, setGuide, hydrated);

  return { guide, setGuide };
}
