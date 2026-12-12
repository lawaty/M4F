import { describe, expect, it } from "vitest";

import type { Principal } from "@/modules/team/domain/capabilities";
import { acceptAnswer, reopenQuestion, resolveQuestion, type Question } from "./question";

const question: Question = { id: "q", authorId: "author", status: "open", acceptedAnswerId: null };
const author: Principal = { memberId: "author", authenticated: true, teamMember: false, capabilities: [] };
const other: Principal = { memberId: "other", authenticated: true, teamMember: false, capabilities: [] };
const moderator: Principal = { memberId: "moderator", authenticated: true, teamMember: false, capabilities: ["content:moderate"] };

describe("question lifecycle [US-D03]", () => {
  it("cannot resolve without an accepted answer", () => {
    expect(() => resolveQuestion(question, author)).toThrow("accepted_answer_required");
  });

  it("only the author or an explicitly authorized moderator can accept and resolve", () => {
    expect(() => acceptAnswer(question, other, "a1")).toThrow("permission_denied");
    expect(() => resolveQuestion({ ...question, acceptedAnswerId: "a1" }, other)).toThrow("permission_denied");
  });

  it("allows an authorized moderator to accept an answer and resolve the question", () => {
    const answered = acceptAnswer(question, moderator, "a1");
    expect(answered).toMatchObject({ status: "answered", acceptedAnswerId: "a1" });
    expect(resolveQuestion(answered, moderator).status).toBe("resolved");
  });

  it("moves open → answered → resolved → open and clears acceptance on reopen", () => {
    const answered = acceptAnswer(question, author, "a1");
    const resolved = resolveQuestion(answered, author);
    expect(resolved.status).toBe("resolved");
    expect(reopenQuestion(resolved, "author")).toMatchObject({ status: "open", acceptedAnswerId: null });
  });
});
