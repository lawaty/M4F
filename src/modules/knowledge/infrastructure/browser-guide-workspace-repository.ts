import type { BrowserStorage } from "@/platform/data/storage";
import type { GuideWorkspaceRepository } from "../application/guide-workspace-repository";
import type { Guide, GuideStatus } from "../domain/guide";

const DRAFTS_KEY = "m4f:guide-authoring:v1";
const GUIDE_STATUSES: GuideStatus[] = ["draft", "in_review", "changes_requested", "approved", "rejected", "published", "retired"];

function parseArray<T>(value: string | null, validate: (item: unknown) => item is T): T[] {
  if (value === null) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed) || !parsed.every(validate)) throw new Error();
    return parsed;
  } catch {
    throw new Error("guide_workspace_storage_corrupt");
  }
}

function isGuide(value: unknown): value is Guide {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const guide = value as Record<string, unknown>;
  return typeof guide.id === "string"
    && typeof guide.authorId === "string"
    && GUIDE_STATUSES.includes(guide.status as GuideStatus)
    && typeof guide.revision === "number"
    && Number.isInteger(guide.revision)
    && typeof guide.title === "string"
    && typeof guide.body === "string"
    && (guide.category === undefined || typeof guide.category === "string")
    && (guide.topics === undefined || (Array.isArray(guide.topics) && guide.topics.every(topic => typeof topic === "string")));
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export class BrowserGuideWorkspaceRepository implements GuideWorkspaceRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loadDrafts(): Guide[] {
    this.storage.assertAvailable?.();
    return parseArray(this.storage.get(DRAFTS_KEY), isGuide);
  }

  saveDrafts(drafts: Guide[]): void {
    if (!drafts.every(isGuide)) throw new Error("guide_workspace_snapshot_invalid");
    this.storage.set(DRAFTS_KEY, JSON.stringify(drafts));
  }

  onExternalDraftsChange(listener: (drafts: Guide[]) => void): () => void {
    if (typeof window === "undefined") return () => undefined;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== DRAFTS_KEY || event.newValue === null) return;
      try { listener(parseArray(event.newValue, isGuide)); } catch { /* ignore invalid external snapshots; retain last valid state */ }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }

  savedGuideIds(memberId: string): string[] {
    this.storage.assertAvailable?.();
    return parseArray(this.storage.get(`m4f:guides:saved:${memberId}:v1`), isString);
  }

  saveSavedGuideIds(memberId: string, guideIds: string[]): void {
    if (!guideIds.every(isString)) throw new Error("saved_guide_ids_invalid");
    this.storage.set(`m4f:guides:saved:${memberId}:v1`, JSON.stringify([...new Set(guideIds)]));
  }
}
