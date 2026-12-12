import { describe, expect, it } from "vitest";
import { createGuideRequest } from "../domain/guide-request";
import { DemoGuideRequestRepository } from "./demo-guide-request-repository";

const request = createGuideRequest({ id: "g1", requesterId: "member", title: "Jungle", description: "Pathing guide", category: "Gameplay", createdAt: "now" });

describe("demo guide request repository [US-F05]", () => {
  it("stores and returns copies of request state", () => {
    const repository = new DemoGuideRequestRepository();
    repository.save([request]);
    const items = repository.list();
    items.pop();
    expect(repository.list()).toEqual([request]);
  });
});
