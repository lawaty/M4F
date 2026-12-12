import type { TeamApplication } from "../domain/application";
import type { TeamMembership, MembershipAudit } from "../domain/membership";

export interface TeamWorkflowSnapshot {
  application?: TeamApplication;
  applications?: TeamApplication[];
  membership?: TeamMembership;
  membershipAudits?: MembershipAudit[];
  teamOnboardedMemberIds?: string[];
}

export interface TeamWorkflowRepository {
  load(): TeamWorkflowSnapshot | null;
  save(snapshot: TeamWorkflowSnapshot): void;
}
