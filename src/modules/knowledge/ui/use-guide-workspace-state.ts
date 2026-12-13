"use client";

import { useCallback, useEffect, useState } from "react";
import type { GuideWorkspaceRepository } from "../application/guide-workspace-repository";
import type { Guide } from "../domain/guide";

export function useGuideWorkspaceState(
  repository: GuideWorkspaceRepository,
  memberId: string,
  authenticated: boolean,
  verified: boolean | undefined,
  onError: (message: string) => void,
) {
  const [drafts, setDrafts] = useState<Guide[]>([]);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loadRetry, setLoadRetry] = useState(0);
  const [externalDrafts, setExternalDrafts] = useState<Guide[] | null>(null);
  const [savedGuideIds, setSavedGuideIds] = useState<string[]>([]);
  const [savedLoadError, setSavedLoadError] = useState(false);
  const [savedRetry, setSavedRetry] = useState(0);

  useEffect(() => {
    setReady(false);
    setLoadError(false);
    try {
      setDrafts(repository.loadDrafts());
    } catch {
      setLoadError(true);
    }
    setReady(true);
  }, [repository, loadRetry]);

  useEffect(() => {
    if (!ready || loadError) return;
    try {
      repository.saveDrafts(drafts);
    } catch {
      onError("تعذر حفظ مساحة إعداد الأدلة محلياً.");
    }
  }, [drafts, ready, loadError, repository, onError]);

  useEffect(() => {
    if (!ready || loadError) return;
    return repository.onExternalDraftsChange((remote) => {
      setExternalDrafts((current) =>
        JSON.stringify(remote) === JSON.stringify(drafts) ? current : remote,
      );
    });
  }, [repository, drafts, ready, loadError]);

  useEffect(() => {
    setSavedLoadError(false);
    try {
      setSavedGuideIds(repository.savedGuideIds(memberId));
    } catch {
      setSavedLoadError(true);
    }
  }, [memberId, repository, savedRetry]);

  const toggleSavedGuide = useCallback((id: string) => {
    if (!authenticated || verified === false) return;
    if (savedLoadError) {
      onError("تعذر استعادة مكتبة الأدلة المحفوظة. أعد المحاولة قبل تعديلها.");
      return;
    }

    const next = savedGuideIds.includes(id)
      ? savedGuideIds.filter((item) => item !== id)
      : [...savedGuideIds, id];
    try {
      repository.saveSavedGuideIds(memberId, next);
      setSavedGuideIds(next);
    } catch {
      onError("تعذر حفظ مكتبة الأدلة محلياً.");
    }
  }, [authenticated, verified, savedLoadError, savedGuideIds, memberId, repository, onError]);

  return {
    drafts,
    setDrafts,
    ready,
    loadError,
    retryLoad: () => { onError(""); setLoadRetry((value) => value + 1); },
    externalDrafts,
    setExternalDrafts,
    savedGuideIds,
    savedLoadError,
    retrySaved: () => { onError(""); setSavedRetry((value) => value + 1); },
    toggleSavedGuide,
  };
}
