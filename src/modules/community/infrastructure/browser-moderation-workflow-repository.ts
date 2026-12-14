import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { ModerationWorkflowRepository, ModerationWorkflowSnapshot } from "../application/moderation-workflow-repository";

const STORAGE_KEY = "m4f:moderation-workflow:v1";
const REPORT_STATUSES = ["open", "dismissed", "actioned"];
const DECISION_ACTIONS = ["dismiss", "remove", "warn"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function parseSnapshot(raw: string): ModerationWorkflowSnapshot {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || !Array.isArray(parsed.reports) || !Array.isArray(parsed.decisions)) throw new Error();
    const reportsValid = parsed.reports.every(report => isRecord(report)
      && typeof report.id === "string"
      && typeof report.reporterId === "string"
      && typeof report.targetId === "string"
      && typeof report.reason === "string"
      && REPORT_STATUSES.includes(String(report.status)));
    const decisionsValid = parsed.decisions.every(decision => isRecord(decision)
      && typeof decision.reportId === "string"
      && typeof decision.reviewerId === "string"
      && typeof decision.reason === "string"
      && typeof decision.createdAt === "string"
      && DECISION_ACTIONS.includes(String(decision.action)));
    if (!reportsValid || !decisionsValid) throw new Error();
    return { reports: parsed.reports, decisions: parsed.decisions } as ModerationWorkflowSnapshot;
  } catch {
    throw new Error("moderation_storage_corrupt");
  }
}

export class BrowserModerationWorkflowRepository implements ModerationWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): ModerationWorkflowSnapshot | null {
    this.storage.assertAvailable?.();
    const current = this.storage.get(STORAGE_KEY);
    return current === null ? null : parseSnapshot(current);
  }

  save(snapshot: ModerationWorkflowSnapshot): void {
    const serialized = JSON.stringify(snapshot);
    parseSnapshot(serialized);
    this.storage.set(STORAGE_KEY, serialized);
  }
}
