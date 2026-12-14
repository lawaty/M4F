import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { GuideWorkflowRepository } from "../application/guide-workflow-repository";
import type { Guide } from "../domain/guide";

const STORAGE_KEY = "m4f:guide-workflow:v1";

export class BrowserGuideWorkflowRepository implements GuideWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): Guide | null {
    try {
      const current = this.storage.get(STORAGE_KEY);
      if (current) return JSON.parse(current) as Guide;
      return null;
    } catch { return null; }
  }

  save(guide: Guide): void {
    try { this.storage.set(STORAGE_KEY, JSON.stringify(guide)); }
    catch { /* Mock persistence is best-effort. */ }
  }
}
