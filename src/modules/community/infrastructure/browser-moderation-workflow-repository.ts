import type {
  ModerationWorkflowRepository,
  ModerationWorkflowSnapshot,
} from "../application/moderation-workflow-repository";

const STORAGE_KEY = "m4f:moderation-workflow:v1";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";

export class BrowserModerationWorkflowRepository implements ModerationWorkflowRepository {
  load(): ModerationWorkflowSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) return JSON.parse(current) as ModerationWorkflowSnapshot;

      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!legacy) return null;
      const snapshot = JSON.parse(legacy) as {
        reports?: ModerationWorkflowSnapshot["reports"];
        moderationDecisions?: ModerationWorkflowSnapshot["decisions"];
      };

      if (!Array.isArray(snapshot.reports) || !Array.isArray(snapshot.moderationDecisions)) {
        return null;
      }

      return {
        reports: snapshot.reports,
        decisions: snapshot.moderationDecisions,
      };
    } catch {
      return null;
    }
  }

  save(snapshot: ModerationWorkflowSnapshot): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Browser-local demo persistence is best-effort.
    }
  }
}
