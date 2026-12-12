import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { GuideWorkflowRepository } from "../application/guide-workflow-repository";
import type { Guide } from "../domain/guide";

const STORAGE_KEY = "m4f:guide-workflow:v1";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";

export class BrowserGuideWorkflowRepository implements GuideWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): Guide | null {
    try {
      const current = this.storage.get(STORAGE_KEY);
      if (current) return JSON.parse(current) as Guide;
      const legacy = this.storage.get(LEGACY_STORAGE_KEY);
      if (!legacy) return null;
      const snapshot = JSON.parse(legacy) as { guide?: Guide };
      return snapshot.guide ?? null;
    } catch { return null; }
  }

  save(guide: Guide): void {
    try { this.storage.set(STORAGE_KEY, JSON.stringify(guide)); }
    catch { /* Browser-local demo persistence is best-effort. */ }
  }
}
