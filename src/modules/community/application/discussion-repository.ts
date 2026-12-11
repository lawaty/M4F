import type { Discussion } from "../domain/discussion";

export interface DiscussionRepository {
  list(): Promise<Discussion[]>;
  findById(id: string): Promise<Discussion | null>;
  save(discussion: Discussion): Promise<void>;
}
