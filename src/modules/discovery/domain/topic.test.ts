import { describe, expect, it } from "vitest";
import { searchTopics, toggleFollowTopic, type Topic } from "./topic";
const topics: Topic[] = [{ id: "jungle", slug: "jungle", name: "Jungle", category: "role" }, { id: "ling", slug: "ling", name: "Ling", category: "hero" }];
describe("topic discovery [US-E01]", () => {
  it("searches canonical names case-insensitively", () => expect(searchTopics(topics, "  JUNG ")).toHaveLength(1));
  it("returns all topics for an empty query", () => expect(searchTopics(topics, " ")).toHaveLength(2));
  it("toggles follows idempotently", () => {
    expect(toggleFollowTopic([], "jungle")).toEqual(["jungle"]);
    expect(toggleFollowTopic(["jungle"], "jungle")).toEqual([]);
  });
});
