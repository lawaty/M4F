import { describe, expect, it } from "vitest";
import { DemoTopicRepository } from "./demo-topic-repository";
describe("demo topic adapter [US-E01]", () => {
  it("returns canonical topic fixtures", async () => {
    const topics = await new DemoTopicRepository().list();
    expect(topics.some(topic => topic.slug === "jungle")).toBe(true);
    expect(new Set(topics.map(topic => topic.slug)).size).toBe(topics.length);
  });
});
