import { describe, expect, it } from "vitest";
import { DemoSocialPostRepository } from "./demo-social-post-repository";
import { createSocialPost } from "../domain/social-post";
describe("demo social post repository [US-C03]", () => {
  it("stores and returns posts without leaking mutable references", async () => {
    const repository = new DemoSocialPostRepository();
    const created = createSocialPost({ authorId: "u", caption: "clip", category: "highlight", intent: "general" }, "p", "now");
    if (!created.ok) throw new Error("fixture invalid");
    await repository.save(created.post);
    const first = await repository.list();
    first[0].topics.push("mutated");
    expect((await repository.list())[0].topics).toEqual([]);
  });
});
