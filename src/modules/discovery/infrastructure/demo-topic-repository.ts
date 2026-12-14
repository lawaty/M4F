import type { TopicRepository } from "../application/topic-repository";
import type { Topic } from "../domain/topic";
export const DEMO_TOPICS: Topic[] = [
  { id: "jungle", slug: "jungle", name: "Jungle", category: "role" },
  { id: "mid-lane", slug: "mid-lane", name: "Mid Lane", category: "role" },
  { id: "gold-lane", slug: "gold-lane", name: "Gold Lane", category: "role" },
  { id: "exp-lane", slug: "exp-lane", name: "EXP Lane", category: "role" },
  { id: "roam", slug: "roam", name: "Roam", category: "role" },
  { id: "ling", slug: "ling", name: "Ling", category: "hero" },
  { id: "fanny", slug: "fanny", name: "Fanny", category: "hero" },
  { id: "draft", slug: "draft", name: "Draft Strategy", category: "strategy" },
  { id: "macro", slug: "macro", name: "Macro", category: "strategy" },
  { id: "ranked", slug: "ranked", name: "Ranked", category: "rank" },
];
export class DemoTopicRepository implements TopicRepository {
  async list() { return structuredClone(DEMO_TOPICS); }
}
