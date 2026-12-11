import { describe, expect, it } from "vitest";
import { createDiscussion } from "./discussion";

const validInput = {
  authorId: "user-1",
  title: "  A useful title  ",
  body: "  A useful body  ",
  category: "discussion" as const,
};

describe("createDiscussion", () => {
  it("trims user input and creates a discussion", () => {
    const result = createDiscussion(validInput, "discussion-1", "2026-12-12T12:00:00.000Z");

    expect(result).toMatchObject({
      ok: true,
      discussion: {
        id: "discussion-1",
        authorId: "user-1",
        title: "A useful title",
        body: "A useful body",
        category: "discussion",
      },
    });
  });

  it("rejects an empty title", () => {
    const result = createDiscussion({ ...validInput, title: "  " }, "id", "2026-12-12T12:00:00.000Z");
    expect(result).toEqual({ ok: false, error: "title_required" });
  });

  it("rejects titles longer than 120 characters", () => {
    const result = createDiscussion({ ...validInput, title: "x".repeat(121) }, "id", "2026-12-12T12:00:00.000Z");
    expect(result).toEqual({ ok: false, error: "title_too_long" });
  });

  it("rejects an empty body", () => {
    const result = createDiscussion({ ...validInput, body: " " }, "id", "2026-12-12T12:00:00.000Z");
    expect(result).toEqual({ ok: false, error: "body_required" });
  });
});
