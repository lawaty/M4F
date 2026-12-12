import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

export interface TeamRosterSnapshot {
  members: TeamMembership[];
  audits: MembershipAudit[];
  persisted: boolean;
}

export interface TeamGovernanceRepository {
  roster(fallback: TeamMembership): TeamRosterSnapshot;
  saveRoster(members: TeamMembership[], audits: MembershipAudit[]): void;
  reputationDecisions(): ReputationDecision[];
  saveReputationDecisions(decisions: ReputationDecision[]): void;
}
