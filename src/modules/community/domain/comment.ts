import type { Principal } from "@/modules/team/domain/capabilities";

export type CommunityComment = { id: string; authorId: string; body: string; createdAt: string };

export function createCommunityComment(input: { id: string; body: string; createdAt: string }, principal: Principal): CommunityComment {
  if (!principal.authenticated || principal.verified === false) throw new Error("verified_member_required");
  const body = input.body.trim();
  if (!body) throw new Error("comment_body_required");
  return { id: input.id, authorId: principal.memberId, body, createdAt: input.createdAt };
}

export function editCommunityComment(comment: CommunityComment, principal: Principal, body: string): CommunityComment {
  if (!principal.authenticated || principal.memberId !== comment.authorId) throw new Error("comment_owner_required");
  const cleanBody = body.trim();
  if (!cleanBody) throw new Error("comment_body_required");
  return { ...comment, body: cleanBody };
}

export function deleteCommunityComment(comment: CommunityComment, principal: Principal): void {
  if (!principal.authenticated || principal.memberId !== comment.authorId) throw new Error("comment_owner_required");
}
