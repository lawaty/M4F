import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { createGuideRequest } from "../domain/guide-request";
import { DemoGuideRequestRepository } from "./demo-guide-request-repository";

const request = createGuideRequest({ id: "g1", requesterId: "member", title: "Jungle", description: "Pathing guide", category: "Gameplay", createdAt: "now" });

function memoryStorage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get: (key) => values.get(key) ?? null,
    set: (key, value) => { values.set(key, value); },
    remove: (key) => { values.delete(key); },
    keys: (prefix = "") => [...values.keys()].filter((key) => key.startsWith(prefix)),
    removeByPrefix: (prefix) => {
      for (const key of [...values.keys()]) if (key.startsWith(prefix)) values.delete(key);
    },
  };
}

describe("demo guide request repository [US-F05]", () => {
  it("stores request state across repository instances and returns copies", () => {
    const storage = memoryStorage();
    const repository = new DemoGuideRequestRepository(storage);
    repository.save([request]);
    const items = new DemoGuideRequestRepository(storage).list();
    items.pop();
    expect(new DemoGuideRequestRepository(storage).list()).toEqual([request]);
  });

  it("surfaces malformed request history instead of showing an empty list", () => {
    const storage = memoryStorage();
    storage.set("m4f:guide-requests:v1", "{broken");
    expect(() => new DemoGuideRequestRepository(storage).list()).toThrow("guide_request_storage_corrupt");
  });

  it("surfaces unavailable browser storage", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new DemoGuideRequestRepository(storage).list()).toThrow("storage_blocked");
  });
});
