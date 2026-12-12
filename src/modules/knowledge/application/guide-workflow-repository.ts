import type { Guide } from "../domain/guide";

export interface GuideWorkflowRepository {
  load(): Guide | null;
  save(guide: Guide): void;
}
