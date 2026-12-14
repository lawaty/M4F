import type { BrowserStorage } from "@/platform/data/storage";
import type { TeamGovernanceRepository, TeamRosterSnapshot } from "../application/team-governance-repository";
import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

const ROSTER_KEY = "m4f:team-roster:v1";
const REPUTATION_KEY = "m4f:team-reputation:v1";
const CAPABILITIES = ["application:review", "team:manage", "guide:author", "guide:review", "guide:publish", "content:moderate", "reputation:review", "community:manage", "store:manage", "coaching:manage"];

function readJson<T>(storage: BrowserStorage, key: string, fallback: T): T {
  storage.assertAvailable?.();
  const raw = storage.get(key);
  if (raw === null) return fallback;
  try { return JSON.parse(raw) as T; } catch { throw new Error("team_governance_storage_corrupt"); }
}

function isMembership(value: unknown): value is TeamMembership {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const member = value as Record<string, unknown>;
  return typeof member.memberId === "string"
    && ["active", "suspended", "revoked"].includes(String(member.status))
    && Array.isArray(member.capabilities)
    && member.capabilities.every(capability => typeof capability === "string" && CAPABILITIES.includes(capability))
    && member.contributionHistoryRetained === true;
}

function isAudit(value: unknown): value is MembershipAudit {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const audit = value as Record<string, unknown>;
  return typeof audit.actorId === "string"
    && typeof audit.targetMemberId === "string"
    && ["add_member", "suspend", "reinstate", "revoke", "grant_capability", "revoke_capability"].includes(String(audit.action))
    && typeof audit.reason === "string";
}

function isReputationDecision(value: unknown): value is ReputationDecision {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const decision = value as Record<string, unknown>;
  return typeof decision.id === "string"
    && typeof decision.memberId === "string"
    && typeof decision.reviewerId === "string"
    && Array.isArray(decision.evidence)
    && decision.evidence.every(item => typeof item === "string")
    && typeof decision.reason === "string"
    && typeof decision.createdAt === "string"
    && (decision.reversedAt === undefined || typeof decision.reversedAt === "string")
    && (decision.reversedBy === undefined || typeof decision.reversedBy === "string")
    && (decision.reversalReason === undefined || typeof decision.reversalReason === "string");
}

export class BrowserTeamGovernanceRepository implements TeamGovernanceRepository {
  constructor(private readonly storage: BrowserStorage) {}

  roster(fallback: TeamMembership): TeamRosterSnapshot {
    const saved = readJson<unknown>(this.storage, ROSTER_KEY, null);
    if (saved === null) return { members: [fallback], audits: [], persisted: false };
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) throw new Error("team_governance_storage_corrupt");
    const value = saved as Record<string, unknown>;
    if (!Array.isArray(value.members) || !value.members.every(isMembership)
      || !Array.isArray(value.audits ?? []) || !(value.audits ?? []).every(isAudit)) {
      throw new Error("team_governance_storage_corrupt");
    }
    return { members: value.members, audits: value.audits ?? [], persisted: value.members.length > 0 };
  }

  saveRoster(members: TeamMembership[], audits: MembershipAudit[]): void {
    if (!members.every(isMembership) || !audits.every(isAudit)) throw new Error("team_governance_snapshot_invalid");
    this.storage.set(ROSTER_KEY, JSON.stringify({ members, audits }));
  }

  reputationDecisions(): ReputationDecision[] {
    const value = readJson<unknown>(this.storage, REPUTATION_KEY, []);
    if (!Array.isArray(value) || !value.every(isReputationDecision)) throw new Error("team_governance_storage_corrupt");
    return value;
  }

  saveReputationDecisions(decisions: ReputationDecision[]): void {
    if (!decisions.every(isReputationDecision)) throw new Error("team_governance_snapshot_invalid");
    this.storage.set(REPUTATION_KEY, JSON.stringify(decisions));
  }
}
