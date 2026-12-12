import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { TeamWorkflowRepository, TeamWorkflowSnapshot } from "../application/team-workflow-repository";

const STORAGE_KEY = "m4f:team-workflow:v2";
const LEGACY_STORAGE_KEY = "m4f:team-workflows:v1";
const LEGACY_GOVERNANCE_KEY = "m4f:team-governance:v1";

function read<T>(storage: BrowserStorage, key: string): T | null {
  try { const raw = storage.get(key); return raw ? JSON.parse(raw) as T : null; }
  catch { return null; }
}

export class BrowserTeamWorkflowRepository implements TeamWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): TeamWorkflowSnapshot | null {
    const current = read<TeamWorkflowSnapshot>(this.storage, STORAGE_KEY);
    if (current) return current;
    const legacy = read<TeamWorkflowSnapshot>(this.storage, LEGACY_STORAGE_KEY) ?? {};
    const governance = read<{ membership?: TeamWorkflowSnapshot["membership"]; membershipAudits?: TeamWorkflowSnapshot["membershipAudits"]; membershipAudit?: NonNullable<TeamWorkflowSnapshot["membershipAudits"]>[number] | null }>(this.storage, LEGACY_GOVERNANCE_KEY);
    return {
      application: legacy.application,
      applications: legacy.applications,
      membership: legacy.membership ?? (governance?.membership?.memberId === "demo-expert" ? governance.membership : undefined),
      membershipAudits: legacy.membershipAudits ?? governance?.membershipAudits ?? (governance?.membershipAudit ? [governance.membershipAudit] : undefined),
      teamOnboardedMemberIds: legacy.teamOnboardedMemberIds,
    };
  }

  save(snapshot: TeamWorkflowSnapshot): void {
    try { this.storage.set(STORAGE_KEY, JSON.stringify(snapshot)); }
    catch { /* Browser-local demo persistence is best-effort. */ }
  }
}
