import type { ContentReport, ModerationDecision } from "../domain/moderation";

export interface ModerationWorkflowSnapshot {
  reports: ContentReport[];
  decisions: ModerationDecision[];
}

export interface ModerationWorkflowRepository {
  load(): ModerationWorkflowSnapshot | null;
  save(snapshot: ModerationWorkflowSnapshot): void;
}
