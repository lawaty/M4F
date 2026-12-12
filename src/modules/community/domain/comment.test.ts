import { describe, expect, it } from "vitest";
import { createCommunityComment, deleteCommunityComment, editCommunityComment } from "./comment";
import type { Principal } from "@/modules/team/domain/capabilities";

const author: Principal = { memberId: "author", authenticated: true, verified: true, teamMember: false, capabilities: [] };
const other: Principal = { memberId: "other", authenticated: true, verified: true, teamMember: false, capabilities: [] };

describe("community comment ownership [US-COMMENT-EDIT, US-COMMENT-DELETE]", () => {
  const comment = createCommunityComment({ id: "c1", body: "  Useful point  ", createdAt: "2026-12-12T10:00:00.000Z" }, author);

  it("creates a normalized comment attributed to the current member", () => {
    expect(comment).toMatchObject({ id: "c1", authorId: "author", body: "Useful point" });
  });
  it("allows only the author to edit a non-empty comment", () => {
    expect(editCommunityComment(comment, author, "Updated").body).toBe("Updated");
    expect(() => editCommunityComment(comment, other, "No")).toThrow("comment_owner_required");
    expect(() => editCommunityComment(comment, author, "  ")).toThrow("comment_body_required");
  });
  it("allows only the author to delete a comment", () => {
    expect(() => deleteCommunityComment(comment, author)).not.toThrow();
    expect(() => deleteCommunityComment(comment, other)).toThrow("comment_owner_required");
  });
  it("requires a verified member to create a comment", () => {
    expect(() => createCommunityComment({ id: "c2", body: "Hi", createdAt: "now" }, { ...author, verified: false })).toThrow("verified_member_required");
  });
});
