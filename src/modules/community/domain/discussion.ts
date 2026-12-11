export const DISCUSSION_CATEGORIES = ["discussion", "guide", "analysis", "question"] as const;

export type DiscussionCategory = (typeof DISCUSSION_CATEGORIES)[number];

export interface Discussion {
  id: string;
  authorId: string;
  title: string;
  body: string;
  category: DiscussionCategory;
  createdAt: string;
}

export interface CreateDiscussionInput {
  authorId: string;
  title: string;
  body: string;
  category: DiscussionCategory;
}

export type DiscussionValidationError =
  | "title_required"
  | "title_too_long"
  | "body_required"
  | "body_too_long";

export type CreateDiscussionResult =
  | { ok: true; discussion: Discussion }
  | { ok: false; error: DiscussionValidationError };

export function createDiscussion(
  input: CreateDiscussionInput,
  id: string,
  createdAt: string,
): CreateDiscussionResult {
  const title = input.title.trim();
  const body = input.body.trim();

  if (!title) return { ok: false, error: "title_required" };
  if (title.length > 120) return { ok: false, error: "title_too_long" };
  if (!body) return { ok: false, error: "body_required" };
  if (body.length > 10_000) return { ok: false, error: "body_too_long" };

  return {
    ok: true,
    discussion: {
      id,
      authorId: input.authorId,
      title,
      body,
      category: input.category,
      createdAt,
    },
  };
}
