import type { SocialPost } from "../domain/social-post";
import type { SocialPostRepository } from "../application/social-post-repository";
export class DemoSocialPostRepository implements SocialPostRepository {
  private posts: SocialPost[] = [];
  constructor(seed: SocialPost[] = []) { this.posts = structuredClone(seed); }
  async list() { return structuredClone(this.posts); }
  async save(post: SocialPost) { this.posts = [structuredClone(post), ...this.posts.filter(item => item.id !== post.id)]; }
}
