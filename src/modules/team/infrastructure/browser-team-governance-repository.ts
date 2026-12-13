import type { BrowserStorage } from "@/platform/data/storage";
import type { TeamGovernanceRepository } from "../application/team-governance-repository";
import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

const ROSTER_KEY = "m4f:team-roster:v1";
const REPUTATION_KEY = "m4f:team-reputation:v1";
const LEGACY_GOVERNANCE_KEY = "m4f:team-governance:v1";

function readJson<T>(storage: BrowserStorage, key: string, fallback: T): T {
  storage.assertAvailable?.();
  const raw = storage.get(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error("team_governance_storage_corrupt");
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
    if (!saved) return { members: [fallback], audits: [], persisted: false };
    if (!Array.isArray(saved.members) || !Array.isArray(saved.audits ?? [])) {
      throw new Error("team_governance_storage_corrupt");
    }
    return {
      members: saved.members,
      audits: saved.audits ?? [],
      persisted: saved.members.length > 0,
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
    if (!Array.isArray(value)) throw new Error("team_governance_storage_corrupt");
    return value as ReputationDecision[];
  }

  saveReputationDecisions(decisions: ReputationDecision[]): void {
    this.storage.set(REPUTATION_KEY, JSON.stringify(decisions));
  }
}

export type TeamRosterSnapshot = {
  members: TeamMembership[];
  audits: MembershipAudit[];
  persisted: boolean;
};
