"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";

import type { GuideWorkflowRepository } from "@/modules/knowledge/application/guide-workflow-repository";
import type { Guide } from "@/modules/knowledge/domain/guide";

export function useGuideWorkflowPersistence(
  repository: GuideWorkflowRepository,
  guide: Guide,
  setGuide: Dispatch<SetStateAction<Guide>>,
  hydrated: boolean,
): void {
  useEffect(() => {
    const saved = repository.load();
    if (!saved || saved.id !== "demo-guide") return;

    setGuide(
      saved.authorId === "demo-author"
        ? { ...saved, authorId: "demo-expert" }
        : saved,
    );
  }, [repository, setGuide]);

  useEffect(() => {
    if (hydrated) repository.save(guide);
  }, [guide, hydrated, repository]);
}
