import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import type { Guide } from "../domain/guide";
import { BrowserGuideWorkflowRepository } from "./browser-guide-workflow-repository";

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

const guide: Guide = {
  id: "guide-1",
  authorId: "member-1",
  status: "draft",
  revision: 0,
  title: "Jungle guide",
  body: "A useful guide.",
};

describe("browser guide workflow repository", () => {
  it("persists a guide across repository instances", () => {
    const storage = memoryStorage();
    new BrowserGuideWorkflowRepository(storage).save(guide);
    expect(new BrowserGuideWorkflowRepository(storage).load()).toEqual(guide);
  });

  it("distinguishes an absent guide from malformed persisted data", () => {
    const storage = memoryStorage();
    const repository = new BrowserGuideWorkflowRepository(storage);
    expect(repository.load()).toBeNull();
    storage.set("m4f:guide-workflow:v1", "{broken");
    expect(() => repository.load()).toThrow("guide_workflow_storage_corrupt");
  });

  it("rejects structurally invalid persisted guides", () => {
    const storage = memoryStorage();
    storage.set("m4f:guide-workflow:v1", JSON.stringify({ id: "guide-1", status: "unknown" }));
    expect(() => new BrowserGuideWorkflowRepository(storage).load()).toThrow("guide_workflow_storage_corrupt");
  });

  it("surfaces storage failures rather than silently losing workflow changes", () => {
    const storage = {
      ...memoryStorage(),
      set: () => { throw new Error("quota_exceeded"); },
    };
    expect(() => new BrowserGuideWorkflowRepository(storage).save(guide)).toThrow("quota_exceeded");
  });
});
