import type { Principal } from "@/modules/team/domain/capabilities";
import type { ContentReport, ModerationDecision } from "../domain/moderation";

export interface ModerationRepository {
  list(): ContentReport[];
  listDecisions(): ModerationDecision[];
  restore(reports: ContentReport[], decisions: ModerationDecision[]): void;
  add(report: ContentReport): ContentReport;
  decide(
    reportId: string,
    reviewer: Principal,
    action: ModerationDecision["action"],
    reason: string,
    createdAt: string,
  ): { report: ContentReport; decision: ModerationDecision };
}
