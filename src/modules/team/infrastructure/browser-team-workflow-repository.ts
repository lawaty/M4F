import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { TeamWorkflowRepository, TeamWorkflowSnapshot } from "../application/team-workflow-repository";

const STORAGE_KEY = "m4f:team-workflow:v2";
const APPLICATION_STATUSES = ["draft", "pending", "more_information", "approved", "rejected", "withdrawn"];
const MEMBERSHIP_STATUSES = ["active", "suspended", "revoked"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isApplication(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return typeof value.id === "string"
    && typeof value.applicantId === "string"
    && Array.isArray(value.evidence)
    && value.evidence.every(item => typeof item === "string")
    && APPLICATION_STATUSES.includes(String(value.status))
    && (value.history === undefined || Array.isArray(value.history))
    && (value.reviewerNotes === undefined || Array.isArray(value.reviewerNotes));
}

function isMembership(value: unknown): boolean {
  return isRecord(value)
    && typeof value.memberId === "string"
    && MEMBERSHIP_STATUSES.includes(String(value.status))
    && Array.isArray(value.capabilities)
    && value.capabilities.every(item => typeof item === "string")
    && value.contributionHistoryRetained === true;
}

function parseSnapshot(raw: string): TeamWorkflowSnapshot {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) throw new Error();
    if (parsed.application !== undefined && !isApplication(parsed.application)) throw new Error();
    if (parsed.applications !== undefined && (!Array.isArray(parsed.applications) || !parsed.applications.every(isApplication))) throw new Error();
    if (parsed.membership !== undefined && !isMembership(parsed.membership)) throw new Error();
    if (parsed.membershipAudits !== undefined && !Array.isArray(parsed.membershipAudits)) throw new Error();
    if (parsed.teamOnboardedMemberIds !== undefined && (!Array.isArray(parsed.teamOnboardedMemberIds) || !parsed.teamOnboardedMemberIds.every(item => typeof item === "string"))) throw new Error();
    return parsed as TeamWorkflowSnapshot;
  } catch {
    throw new Error("team_workflow_storage_corrupt");
  }
}

export class BrowserTeamWorkflowRepository implements TeamWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): TeamWorkflowSnapshot | null {
    this.storage.assertAvailable?.();
    const raw = this.storage.get(STORAGE_KEY);
    return raw === null ? null : parseSnapshot(raw);
  }

  save(snapshot: TeamWorkflowSnapshot): void {
    const serialized = JSON.stringify(snapshot);
    parseSnapshot(serialized);
    this.storage.set(STORAGE_KEY, serialized);
  }
}
