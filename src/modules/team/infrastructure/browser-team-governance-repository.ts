import type { BrowserStorage } from "@/platform/data/storage";
import type { TeamGovernanceRepository, TeamRosterSnapshot } from "../application/team-governance-repository";
import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

const ROSTER_KEY = "m4f:team-roster:v1";
const REPUTATION_KEY = "m4f:team-reputation:v1";
const LEGACY_GOVERNANCE_KEY = "m4f:team-governance:v1";

function readJson<T>(storage: BrowserStorage, key: string, fallback: T): T {
  try {
    const raw = storage.get(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

export class BrowserTeamGovernanceRepository implements TeamGovernanceRepository {
  constructor(private readonly storage: BrowserStorage) {}

  roster(fallback: TeamMembership): TeamRosterSnapshot {
    const saved = readJson<{ members?: TeamMembership[]; audits?: MembershipAudit[] } | null>(
      this.storage,
      ROSTER_KEY,
      null,
    );
    return {
      members: saved?.members?.length ? saved.members : [fallback],
      audits: saved?.audits ?? [],
      persisted: Boolean(saved?.members?.length),
    };
  }

  saveRoster(members: TeamMembership[], audits: MembershipAudit[]): void {
    this.storage.set(ROSTER_KEY, JSON.stringify({ members, audits }));
  }

  reputationDecisions(): ReputationDecision[] {
    const current = readJson<unknown>(this.storage, REPUTATION_KEY, null);
    const legacy = current === null
      ? readJson<{
          reputationDecisions?: ReputationDecision[];
          reputationDecision?: ReputationDecision | null;
        } | null>(this.storage, LEGACY_GOVERNANCE_KEY, null)
      : null;
    const value = current ?? legacy?.reputationDecisions ??
      (legacy?.reputationDecision ? [legacy.reputationDecision] : []);
    return Array.isArray(value) ? value as ReputationDecision[] : [];
  }

  saveReputationDecisions(decisions: ReputationDecision[]): void {
    this.storage.set(REPUTATION_KEY, JSON.stringify(decisions));
  }
}
