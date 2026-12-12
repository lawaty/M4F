import type { GuideWorkflowRepository } from "../application/guide-workflow-repository";
import type { Guide } from "../domain/guide";

const STORAGE_KEY = "m4f:guide-workflow:v1";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";

export class BrowserGuideWorkflowRepository implements GuideWorkflowRepository {
  load(): Guide | null {
    if (typeof window === "undefined") return null;
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) return JSON.parse(current) as Guide;

      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!legacy) return null;
      const snapshot = JSON.parse(legacy) as { guide?: Guide };
      return snapshot.guide ?? null;
    } catch {
      return null;
    }
  }

  save(guide: Guide): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guide));
    } catch {
      // Browser-local demo persistence is best-effort.
    }
  }
}
