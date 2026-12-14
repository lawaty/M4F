import { describe, expect, it } from "vitest";
import { MockTopicRepository } from "./mock-topic-repository";
describe("mock topic adapter [US-E01]", () => {
  it("returns canonical topic fixtures", async () => {
    const topics = await new MockTopicRepository().list();
    expect(topics.some(topic => topic.slug === "jungle")).toBe(true);
    expect(new Set(topics.map(topic => topic.slug)).size).toBe(topics.length);
  });
});
