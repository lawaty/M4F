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

function readJson<T>(storage: BrowserStorage, key: string, fallback: T): T {
  try {
    const value = storage.get(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeComments(value: unknown): Record<string, CommunityComment[]> {
  if (!value || typeof value !== "object") return {};
  const result: Record<string, CommunityComment[]> = {};
  for (const [postId, entries] of Object.entries(value as Record<string, unknown>)) {
    if (!Array.isArray(entries)) continue;
    result[postId] = entries.flatMap((entry, index) => {
      if (typeof entry === "string") {
        return [{
          id: `legacy:${postId}:${index}`,
          authorId: "legacy",
          body: entry,
          createdAt: "",
        }];
      }
      return entry && typeof entry === "object" &&
        typeof (entry as CommunityComment).body === "string"
        ? [entry as CommunityComment]
        : [];
    });
  }
  return result;
}

export class BrowserCommunityInteractionRepository implements CommunityInteractionRepository {
  constructor(private readonly storage: BrowserStorage) {}

  ownPosts(): CommunityFeedItem[] {
    const posts = readJson<unknown>(this.storage, POSTS_KEY, []);
    return Array.isArray(posts) ? posts as CommunityFeedItem[] : [];
  }

  saveOwnPosts(posts: CommunityFeedItem[]): void {
    this.storage.set(POSTS_KEY, JSON.stringify(posts));
  }

  comments(): Record<string, CommunityComment[]> {
    return normalizeComments(readJson<unknown>(this.storage, COMMENTS_KEY, {}));
  }

  commentsForPost(postId: string): CommunityComment[] {
    return this.comments()[postId] ?? [];
  }

  saveComments(comments: Record<string, CommunityComment[]>): void {
    this.storage.set(COMMENTS_KEY, JSON.stringify(comments));
  }

  saveCommentsForPost(postId: string, comments: CommunityComment[]): void {
    this.saveComments({ ...this.comments(), [postId]: comments });
  }

  memberInteractions(memberId: string): MemberCommunityInteractions {
    const read = (kind: keyof MemberCommunityInteractions): string[] => {
      const storageKind = kind === "liked" ? "likes" : kind;
      const key = `m4f:community:${storageKind}:${memberId}:v1`;
      const legacy = memberId === "demo-member"
        ? readJson<unknown>(this.storage, `m4f:community:${storageKind}:v1`, [])
        : [];
      const value = readJson<unknown>(this.storage, key, legacy);
      return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [];
    };
    return {
      liked: read("liked"),
      saved: read("saved"),
      following: read("following"),
    };
  }

  saveMemberInteractions(memberId: string, interactions: MemberCommunityInteractions): void {
    for (const kind of ["liked", "saved", "following"] as const) {
      this.storage.set(
        `m4f:community:${kind === "liked" ? "likes" : kind}:${memberId}:v1`,
        JSON.stringify(interactions[kind]),
      );
    }
  }

  workflow(postId: string): CommunityPostWorkflow | null {
    const workflows = readJson<unknown>(this.storage, WORKFLOWS_KEY, {});
    if (!workflows || typeof workflows !== "object") return null;
    const value = (workflows as Record<string, unknown>)[postId];
    return value && typeof value === "object" ? value as CommunityPostWorkflow : null;
  }

  saveWorkflow(postId: string, workflow: CommunityPostWorkflow): void {
    const workflows = readJson<Record<string, CommunityPostWorkflow>>(
      this.storage,
      WORKFLOWS_KEY,
      {},
    );
    this.storage.set(WORKFLOWS_KEY, JSON.stringify({ ...workflows, [postId]: workflow }));
  }
}
