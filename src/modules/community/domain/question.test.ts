import { describe, expect, it } from "vitest";
import { acceptAnswer, reopenQuestion, resolveQuestion, type Question } from "./question";
const question: Question = { id: "q", authorId: "author", status: "open", acceptedAnswerId: null };
describe("question lifecycle [US-D03]", () => {
  it("cannot resolve without an accepted answer", () => expect(() => resolveQuestion(question, "author")).toThrow("accepted_answer_required"));
  it("only author can accept and resolve", () => expect(() => acceptAnswer(question, "other", "a1")).toThrow("permission_denied"));
  it("moves open → answered → resolved → open and clears acceptance on reopen", () => {
    const answered = acceptAnswer(question, "author", "a1");
    const resolved = resolveQuestion(answered, "author");
    expect(resolved.status).toBe("resolved");
    expect(reopenQuestion(resolved, "author")).toMatchObject({ status: "open", acceptedAnswerId: null });
  });
});
