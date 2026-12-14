import { describe, expect, it } from "vitest";
import { createSocialPost } from "./social-post";
describe("social post domain [US-C03, US-C04]", () => {
  const base = { authorId: "member-1", caption: "", category: "gameplay" as const, intent: "general" as const };
  it("supports a media-only gameplay question", () => {
    const result = createSocialPost({ ...base, intent: "question", title: "Should I trade Turtle?", topics: ["Jungle"], media: [{ kind: "video", url: "https://cdn.example/game.mp4" }] }, "p1", "now");
    expect(result.ok).toBe(true);
    if (result.ok) { expect(result.post.category).toBe("gameplay"); expect(result.post.intent).toBe("question"); expect(result.post.title).toBe("Should I trade Turtle?"); }
  });
  it("keeps category and intent independent", () => {
    const result = createSocialPost({ ...base, caption: "funny jungle clip", category: "funny", intent: "analysis_request", topics: ["Jungle"] }, "p2", "now");
    expect(result.ok && result.post.category).toBe("funny");
    expect(result.ok && result.post.intent).toBe("analysis_request");
  });
  it("keeps discussions independent from question and analysis lifecycles", () => {
    const result = createSocialPost({ ...base, caption: "Let us discuss this rotation", intent: "discussion" }, "discussion-1", "now");
    expect(result.ok && result.post.intent).toBe("discussion");
  });
  it("requires a title for questions", () => {
    expect(createSocialPost({ ...base, intent: "question", topics: ["Jungle"] }, "p", "now")).toEqual({ ok: false, error: "title_required" });
  });
  it("requires at least one topic for questions and analysis requests", () => {
    expect(createSocialPost({ ...base, intent: "question", title: "Question", topics: [] }, "p", "now")).toEqual({ ok: false, error: "topics_required" });
    expect(createSocialPost({ ...base, intent: "analysis_request", topics: [] }, "p", "now")).toEqual({ ok: false, error: "topics_required" });
  });
  it("rejects posts without caption or media", () => expect(createSocialPost(base, "p", "now")).toEqual({ ok: false, error: "content_required" }));
  it("rejects unsafe media URLs", () => expect(createSocialPost({ ...base, media: [{ kind: "image", url: "javascript:alert(1)" }] }, "p", "now")).toEqual({ ok: false, error: "invalid_media_url" }));
  it("accepts bounded local image data for the browser-backed application", () => {
    const result = createSocialPost({ ...base, media: [{ kind: "image", url: "data:image/png;base64,AAAA" }] }, "p", "now");
    expect(result.ok).toBe(true);
  });
  it("rejects oversized local image data", () => {
    const result = createSocialPost({ ...base, media: [{ kind: "image", url: "data:image/png;base64," + "A".repeat(2_800_001) }] }, "p", "now");
    expect(result).toEqual({ ok: false, error: "invalid_media_url" });
  });
  it("limits media count", () => {
    const media = Array.from({ length: 11 }, (_, i) => ({ kind: "image" as const, url: `https://cdn.example/${i}.jpg` }));
    expect(createSocialPost({ ...base, media }, "p", "now")).toEqual({ ok: false, error: "too_many_media" });
  });
  it("normalizes caption and deduplicates topics", () => {
    const result = createSocialPost({ ...base, caption: " hi ", topics: ["Jungle", " Jungle ", ""] }, "p", "now");
    expect(result.ok && result.post.caption).toBe("hi");
    expect(result.ok && result.post.topics).toEqual(["Jungle"]);
  });
});