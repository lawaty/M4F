import type { TeamApplication } from "@/modules/team/domain/application";
import type { TeamMembership, MembershipAudit } from "@/modules/team/domain/membership";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";

export interface TeamWorkflowSnapshot {
  application?: TeamApplication;
  applications?: TeamApplication[];
  guide?: Guide;
  reports?: ContentReport[];
  moderationDecisions?: ModerationDecision[];
  membership?: TeamMembership;
  membershipAudits?: MembershipAudit[];
  teamOnboardedMemberIds?: string[];
}

export interface TeamWorkflowRepository {
  load(): TeamWorkflowSnapshot | null;
  save(snapshot: TeamWorkflowSnapshot): void;
}
