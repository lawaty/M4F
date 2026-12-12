import type { BrowserStorage } from "@/platform/data/storage";
import type { GuideWorkspaceRepository } from "../application/guide-workspace-repository";
import type { Guide } from "../domain/guide";

const DRAFTS_KEY = "m4f:guide-authoring:v1";
const LEGACY_WORKFLOW_KEY = "m4f:team-workflows:v1";

function parseArray<T>(value: string | null): T[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed as T[] : [];
  } catch {
    return [];
  }
}

export class BrowserGuideWorkspaceRepository implements GuideWorkspaceRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loadDrafts(): Guide[] {
    const current = this.storage.get(DRAFTS_KEY);
    if (current !== null) return parseArray<Guide>(current);
    try {
      const legacy = JSON.parse(this.storage.get(LEGACY_WORKFLOW_KEY) || "{}") as { guide?: Guide };
      return legacy.guide?.id ? [legacy.guide] : [];
    } catch {
      return [];
    }
  }

  saveDrafts(drafts: Guide[]): void {
    this.storage.set(DRAFTS_KEY, JSON.stringify(drafts));
  }

  onExternalDraftsChange(listener: (drafts: Guide[]) => void): () => void {
    if (typeof window === "undefined") return () => undefined;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== DRAFTS_KEY || event.newValue === null) return;
      listener(parseArray<Guide>(event.newValue));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }

  savedGuideIds(memberId: string): string[] {
    return parseArray<string>(this.storage.get(`m4f:guides:saved:${memberId}:v1`))
      .filter(id => typeof id === "string");
  }

  saveSavedGuideIds(memberId: string, guideIds: string[]): void {
    this.storage.set(`m4f:guides:saved:${memberId}:v1`, JSON.stringify(guideIds));
  }
}
