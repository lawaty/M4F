import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import type { Guide } from "../domain/guide";
import { BrowserGuideWorkspaceRepository } from "./browser-guide-workspace-repository";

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

const draft: Guide = {
  id: "guide-1",
  authorId: "author",
  status: "draft",
  revision: 0,
  title: "Jungle guide",
  body: "A draft",
};

describe("browser guide workspace repository", () => {
  it("persists drafts across repository instances", () => {
    const storage = memoryStorage();
    new BrowserGuideWorkspaceRepository(storage).saveDrafts([draft]);
    expect(new BrowserGuideWorkspaceRepository(storage).loadDrafts()).toEqual([draft]);
  });

  it("does not treat malformed draft JSON as an empty workspace", () => {
    const storage = memoryStorage();
    storage.set("m4f:guide-authoring:v1", "{broken");
    expect(() => new BrowserGuideWorkspaceRepository(storage).loadDrafts()).toThrow("guide_workspace_storage_corrupt");
  });

  it("rejects structurally invalid guides and saved-guide identifiers", () => {
    const storage = memoryStorage();
    storage.set("m4f:guide-authoring:v1", JSON.stringify([{ id: "guide-1", status: "draft" }]));
    expect(() => new BrowserGuideWorkspaceRepository(storage).loadDrafts()).toThrow("guide_workspace_storage_corrupt");
    storage.set("m4f:guides:saved:member:v1", JSON.stringify(["guide-1", 7]));
    expect(() => new BrowserGuideWorkspaceRepository(storage).savedGuideIds("member")).toThrow("guide_workspace_storage_corrupt");
  });

  it("surfaces unavailable storage rather than overwriting the workspace", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new BrowserGuideWorkspaceRepository(storage).loadDrafts()).toThrow("storage_blocked");
  });

  it("does not treat malformed saved-guide IDs as an empty library", () => {
    const storage = memoryStorage();
    storage.set("m4f:guides:saved:member:v1", "not-json");
    expect(() => new BrowserGuideWorkspaceRepository(storage).savedGuideIds("member")).toThrow("guide_workspace_storage_corrupt");
  });
});
