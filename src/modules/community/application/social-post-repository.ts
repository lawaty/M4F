import type { SocialPost } from "../domain/social-post";
export interface SocialPostRepository {
  list(): Promise<SocialPost[]>;
  save(post: SocialPost): Promise<void>;
}
