import type { BrowserStorage } from "@/platform/data/storage";
import type { GuideWorkspaceRepository } from "../application/guide-workspace-repository";
import type { Guide } from "../domain/guide";

const DRAFTS_KEY = "m4f:guide-authoring:v1";

function parseArray<T>(value: string | null): T[] {
  if (value === null) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) throw new Error("guide_workspace_storage_corrupt");
    return parsed as T[];
  } catch {
    throw new Error("guide_workspace_storage_corrupt");
  }
}

export class BrowserGuideWorkspaceRepository implements GuideWorkspaceRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loadDrafts(): Guide[] {
    this.storage.assertAvailable?.();
    const current = this.storage.get(DRAFTS_KEY);
    if (current !== null) return parseArray<Guide>(current);
    return [];
  }

  saveDrafts(drafts: Guide[]): void {
    this.storage.set(DRAFTS_KEY, JSON.stringify(drafts));
  }

  onExternalDraftsChange(listener: (drafts: Guide[]) => void): () => void {
    if (typeof window === "undefined") return () => undefined;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== DRAFTS_KEY || event.newValue === null) return;
      try { listener(parseArray<Guide>(event.newValue)); } catch { /* keep the last valid local snapshot */ }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }

  savedGuideIds(memberId: string): string[] {
    this.storage.assertAvailable?.();
    return parseArray<string>(this.storage.get(`m4f:guides:saved:${memberId}:v1`))
      .filter(id => typeof id === "string");
  }

  saveSavedGuideIds(memberId: string, guideIds: string[]): void {
    this.storage.set(`m4f:guides:saved:${memberId}:v1`, JSON.stringify(guideIds));
  }
}
