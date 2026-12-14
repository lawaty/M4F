import type { BrowserStorage } from "@/platform/data/storage";
import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { CommunityComment } from "../domain/comment";
import type {
  CommunityInteractionRepository,
  CommunityPostWorkflow,
  MemberCommunityInteractions,
} from "../application/community-interaction-repository";

const POSTS_KEY = "m4f:community:posts:v2";
const COMMENTS_KEY = "m4f:community:comments:v1";
const WORKFLOWS_KEY = "m4f:community:workflows:v1";

function readJson(storage: BrowserStorage, key: string): unknown {
  storage.assertAvailable?.();
  const raw = storage.get(key);
  if (raw === null) return null;
  try { return JSON.parse(raw) as unknown; } catch { throw new Error("community_storage_corrupt:" + key); }
}

function requireStringArray(value: unknown, key: string): string[] {
  if (!Array.isArray(value) || !value.every(item => typeof item === "string")) {
    throw new Error("community_storage_corrupt:" + key);
  }
  return value;
}

function normalizeComments(value: unknown): Record<string, CommunityComment[]> {
  if (value === null) return {};
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("community_comments_storage_corrupt");
  const result: Record<string, CommunityComment[]> = {};
  for (const [postId, entries] of Object.entries(value as Record<string, unknown>)) {
    if (!Array.isArray(entries)) throw new Error("community_comments_storage_corrupt");
    result[postId] = entries.flatMap((entry, index) => {
      if (typeof entry === "string") return [{ id: `stored:${postId}:${index}`, authorId: "unknown", body: entry, createdAt: "" }];
      if (entry && typeof entry === "object" && !Array.isArray(entry)
        && typeof (entry as CommunityComment).body === "string"
        && typeof (entry as CommunityComment).id === "string") return [entry as CommunityComment];
      throw new Error("community_comments_storage_corrupt");
    });
  }
  return result;
}

export class BrowserCommunityInteractionRepository implements CommunityInteractionRepository {
  constructor(private readonly storage: BrowserStorage) {}

  ownPosts(): CommunityFeedItem[] {
    const posts = readJson(this.storage, POSTS_KEY);
    if (posts === null) return [];
    if (!Array.isArray(posts)) throw new Error("community_posts_storage_corrupt");
    return posts as CommunityFeedItem[];
  }

  saveOwnPosts(posts: CommunityFeedItem[]): void { this.storage.set(POSTS_KEY, JSON.stringify(posts)); }

  comments(): Record<string, CommunityComment[]> {
    return normalizeComments(readJson(this.storage, COMMENTS_KEY));
  }

  commentsForPost(postId: string): CommunityComment[] { return this.comments()[postId] ?? []; }

  saveComments(comments: Record<string, CommunityComment[]>): void {
    this.storage.set(COMMENTS_KEY, JSON.stringify(comments));
  }

  saveCommentsForPost(postId: string, comments: CommunityComment[]): void {
    this.saveComments({ ...this.comments(), [postId]: comments });
  }

  memberInteractions(memberId: string): MemberCommunityInteractions {
    const read = (kind: keyof MemberCommunityInteractions): string[] => {
      const storageKind = kind === "liked" ? "likes" : kind;
      return requireStringArray(readJson(this.storage, `m4f:community:${storageKind}:${memberId}:v1`) ?? [], "interactions");
    };
    return { liked: read("liked"), saved: read("saved") };
  }

  saveMemberInteractions(memberId: string, interactions: MemberCommunityInteractions): void {
    for (const kind of ["liked", "saved"] as const) {
      this.storage.set(`m4f:community:${kind === "liked" ? "likes" : kind}:${memberId}:v1`, JSON.stringify(interactions[kind]));
    }
  }

  workflow(postId: string): CommunityPostWorkflow | null {
    const workflows = readJson(this.storage, WORKFLOWS_KEY);
    if (workflows === null) return null;
    if (!workflows || typeof workflows !== "object" || Array.isArray(workflows)) throw new Error("community_workflow_storage_corrupt");
    const value = (workflows as Record<string, unknown>)[postId];
    if (value === undefined) return null;
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("community_workflow_storage_corrupt");
    return value as CommunityPostWorkflow;
  }

  saveWorkflow(postId: string, workflow: CommunityPostWorkflow): void {
    const workflows = readJson(this.storage, WORKFLOWS_KEY);
    if (workflows !== null && (!workflows || typeof workflows !== "object" || Array.isArray(workflows))) throw new Error("community_workflow_storage_corrupt");
    this.storage.set(WORKFLOWS_KEY, JSON.stringify({ ...(workflows || {}), [postId]: workflow }));
  }
}
