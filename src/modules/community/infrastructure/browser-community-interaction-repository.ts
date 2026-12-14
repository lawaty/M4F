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
const CONTENT_TYPES = ["funny", "gameplay", "highlight", "guide", "general"];
const INTENTS = ["general", "question", "discussion", "analysis_request", "analysis_share"];

function readJson(storage: BrowserStorage, key: string): unknown {
  storage.assertAvailable?.();
  const raw = storage.get(key);
  if (raw === null) return null;
  try { return JSON.parse(raw) as unknown; } catch { throw new Error("community_storage_corrupt:" + key); }
}

function isFeedItem(value: unknown): value is CommunityFeedItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  const author = item.author;
  return typeof item.id === "string" && INTENTS.includes(String(item.intent))
    && CONTENT_TYPES.includes(String(item.contentType)) && typeof item.title === "string"
    && typeof item.excerpt === "string" && Boolean(author) && typeof author === "object" && !Array.isArray(author)
    && typeof (author as Record<string, unknown>).id === "string"
    && typeof (author as Record<string, unknown>).displayName === "string"
    && typeof (author as Record<string, unknown>).handle === "string"
    && typeof (author as Record<string, unknown>).avatarInitials === "string"
    && typeof (author as Record<string, unknown>).membershipLabel === "string"
    && typeof item.topic === "string" && typeof item.publishedAt === "string"
    && typeof item.responseCount === "number" && Number.isFinite(item.responseCount)
    && typeof item.likesCount === "number" && Number.isFinite(item.likesCount)
    && (item.topics === undefined || (Array.isArray(item.topics) && item.topics.every(topic => typeof topic === "string")))
    && (item.mediaUrl === undefined || typeof item.mediaUrl === "string")
    && (item.mediaAlt === undefined || typeof item.mediaAlt === "string")
    && (item.isVideo === undefined || typeof item.isVideo === "boolean")
    && (item.hero === undefined || typeof item.hero === "string")
    && (item.rank === undefined || typeof item.rank === "string");
}

function isWorkflow(value: unknown): value is CommunityPostWorkflow {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const workflow = value as Record<string, unknown>;
  if (workflow.question !== undefined) {
    const question = workflow.question as Record<string, unknown>;
    if (!question || typeof question !== "object" || typeof question.id !== "string" || typeof question.authorId !== "string"
      || !["open", "answered", "resolved"].includes(String(question.status))
      || (question.acceptedAnswerId !== null && typeof question.acceptedAnswerId !== "string")) return false;
  }
  if (workflow.answers !== undefined && (!Array.isArray(workflow.answers) || !workflow.answers.every(answer => answer && typeof answer === "object" && typeof (answer as Record<string, unknown>).id === "string" && typeof (answer as Record<string, unknown>).body === "string"
      && ((answer as Record<string, unknown>).authorId === undefined || typeof (answer as Record<string, unknown>).authorId === "string")))) return false;
  if (workflow.analysis !== undefined) {
    const analysis = workflow.analysis as Record<string, unknown>;
    if (!analysis || typeof analysis !== "object" || typeof analysis.id !== "string" || typeof analysis.authorId !== "string"
      || !["open", "received", "concluded"].includes(String(analysis.status))
      || !Array.isArray(analysis.contributionIds) || !analysis.contributionIds.every(id => typeof id === "string")) return false;
  }
  if (workflow.analysisEntries !== undefined && (!Array.isArray(workflow.analysisEntries) || !workflow.analysisEntries.every(entry => entry && typeof entry === "object" && typeof (entry as Record<string, unknown>).id === "string" && typeof (entry as Record<string, unknown>).body === "string"
      && ((entry as Record<string, unknown>).authorId === undefined || typeof (entry as Record<string, unknown>).authorId === "string")))) return false;
  return true;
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
        && typeof (entry as CommunityComment).id === "string"
        && typeof (entry as CommunityComment).authorId === "string"
        && typeof (entry as CommunityComment).createdAt === "string") return [entry as CommunityComment];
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
    if (!Array.isArray(posts) || !posts.every(isFeedItem)) throw new Error("community_posts_storage_corrupt");
    return posts;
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
    if (!isWorkflow(value)) throw new Error("community_workflow_storage_corrupt");
    return value;
  }

  saveWorkflow(postId: string, workflow: CommunityPostWorkflow): void {
    const workflows = readJson(this.storage, WORKFLOWS_KEY);
    if (workflows !== null && (!workflows || typeof workflows !== "object" || Array.isArray(workflows))) throw new Error("community_workflow_storage_corrupt");
    const entries = workflows === null ? [] : Object.values(workflows as Record<string, unknown>);
    if (!entries.every(isWorkflow)) throw new Error("community_workflow_storage_corrupt");
    if (!isWorkflow(workflow)) throw new Error("community_workflow_storage_corrupt");
    this.storage.set(WORKFLOWS_KEY, JSON.stringify({ ...(workflows || {}), [postId]: workflow }));
  }
}
