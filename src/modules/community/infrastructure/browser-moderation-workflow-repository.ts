import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { ModerationWorkflowRepository, ModerationWorkflowSnapshot } from "../application/moderation-workflow-repository";

const STORAGE_KEY = "m4f:moderation-workflow:v1";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";

export class BrowserModerationWorkflowRepository implements ModerationWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): ModerationWorkflowSnapshot | null {
    try {
      const current = this.storage.get(STORAGE_KEY);
      if (current) return JSON.parse(current) as ModerationWorkflowSnapshot;
      const legacy = this.storage.get(LEGACY_STORAGE_KEY);
      if (!legacy) return null;
      const snapshot = JSON.parse(legacy) as {
        reports?: ModerationWorkflowSnapshot["reports"];
        moderationDecisions?: ModerationWorkflowSnapshot["decisions"];
      };
      if (!Array.isArray(snapshot.reports) || !Array.isArray(snapshot.moderationDecisions)) return null;
      return { reports: snapshot.reports, decisions: snapshot.moderationDecisions };
    } catch { return null; }
  }

  save(snapshot: ModerationWorkflowSnapshot): void {
    try { this.storage.set(STORAGE_KEY, JSON.stringify(snapshot)); }
    catch { /* Browser-local demo persistence is best-effort. */ }
  }
}
