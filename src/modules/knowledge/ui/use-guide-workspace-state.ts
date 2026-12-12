"use client";

import { useCallback, useEffect, useState } from "react";
import type { GuideWorkspaceRepository } from "../application/guide-workspace-repository";
import type { Guide } from "../domain/guide";

export function useGuideWorkspaceState(
  repository: GuideWorkspaceRepository,
  memberId: string,
  authenticated: boolean,
  verified: boolean | undefined,
  onError(message: string): void,
) {
  const [drafts, setDrafts] = useState<Guide[]>([]);
  const [ready, setReady] = useState(false);
  const [externalDrafts, setExternalDrafts] = useState<Guide[] | null>(null);
  const [savedGuideIds, setSavedGuideIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      setDrafts(repository.loadDrafts());
    } catch {
      setDrafts([]);
    }
    setReady(true);
  }, [repository]);

  useEffect(() => {
    if (!ready) return;
    try {
      repository.saveDrafts(drafts);
    } catch {
      onError("تعذر حفظ مساحة إعداد الأدلة محلياً.");
    }
  }, [drafts, ready, repository, onError]);

  useEffect(
    () => repository.onExternalDraftsChange(remote => {
      setExternalDrafts(current =>
        JSON.stringify(remote) === JSON.stringify(drafts) ? current : remote,
      );
    }),
    [repository, drafts],
  );

  useEffect(() => {
    try {
      setSavedGuideIds(repository.savedGuideIds(memberId));
    } catch {
      setSavedGuideIds([]);
    }
  }, [memberId, repository]);

  const toggleSavedGuide = useCallback((id: string) => {
    if (!authenticated || verified === false) return;
    setSavedGuideIds(current => {
      const next = current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id];
      try {
        repository.saveSavedGuideIds(memberId, next);
      } catch {
        onError("تعذر حفظ مكتبة الأدلة محلياً.");
      }
      return next;
    });
  }, [authenticated, verified, memberId, repository, onError]);

  return {
    drafts,
    setDrafts,
    ready,
    externalDrafts,
    setExternalDrafts,
    savedGuideIds,
    toggleSavedGuide,
  };
}
