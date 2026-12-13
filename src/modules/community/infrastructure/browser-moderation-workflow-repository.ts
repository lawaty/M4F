import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { ModerationWorkflowRepository, ModerationWorkflowSnapshot } from "../application/moderation-workflow-repository";

const STORAGE_KEY = "m4f:moderation-workflow:v1";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";

function parseSnapshot(raw: string): ModerationWorkflowSnapshot {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("moderation_storage_corrupt");
    const snapshot = parsed as Partial<ModerationWorkflowSnapshot>;
    if (!Array.isArray(snapshot.reports) || !Array.isArray(snapshot.decisions)) throw new Error("moderation_storage_corrupt");
    return { reports: snapshot.reports, decisions: snapshot.decisions };
  } catch {
    throw new Error("moderation_storage_corrupt");
  }
}

export class BrowserModerationWorkflowRepository implements ModerationWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): ModerationWorkflowSnapshot | null {
    this.storage.assertAvailable?.();
    const current = this.storage.get(STORAGE_KEY);
    if (current !== null) return parseSnapshot(current);
    const legacy = this.storage.get(LEGACY_STORAGE_KEY);
    if (legacy === null) return null;
    try {
      const parsed: unknown = JSON.parse(legacy);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("moderation_storage_corrupt");
      const snapshot = parsed as { reports?: ModerationWorkflowSnapshot["reports"]; moderationDecisions?: ModerationWorkflowSnapshot["decisions"] };
      if (!Array.isArray(snapshot.reports) || !Array.isArray(snapshot.moderationDecisions)) throw new Error("moderation_storage_corrupt");
      return { reports: snapshot.reports, decisions: snapshot.moderationDecisions };
    } catch {
      throw new Error("moderation_storage_corrupt");
    }
  }

  save(snapshot: ModerationWorkflowSnapshot): void {
    this.storage.set(STORAGE_KEY, JSON.stringify(snapshot));
  }
}
