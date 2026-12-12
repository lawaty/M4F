import type { Guide } from "../domain/guide";

export interface GuideWorkspaceRepository {
  loadDrafts(): Guide[];
  saveDrafts(drafts: Guide[]): void;
  onExternalDraftsChange(listener: (drafts: Guide[]) => void): () => void;
  savedGuideIds(memberId: string): string[];
  saveSavedGuideIds(memberId: string, guideIds: string[]): void;
}
