import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import type { ModerationWorkflowSnapshot } from "../application/moderation-workflow-repository";
import { BrowserModerationWorkflowRepository } from "./browser-moderation-workflow-repository";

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

const snapshot: ModerationWorkflowSnapshot = { reports: [], decisions: [] };

describe("browser moderation workflow repository", () => {
  it("persists moderation reports and decisions across instances", () => {
    const storage = memoryStorage();
    new BrowserModerationWorkflowRepository(storage).save(snapshot);
    expect(new BrowserModerationWorkflowRepository(storage).load()).toEqual(snapshot);
  });

  it("surfaces corrupt workflow data", () => {
    const storage = memoryStorage();
    storage.set("m4f:moderation-workflow:v1", "{broken");
    expect(() => new BrowserModerationWorkflowRepository(storage).load()).toThrow("moderation_storage_corrupt");
  });

  it("rejects records with invalid domain fields", () => {
    const storage = memoryStorage();
    storage.set("m4f:moderation-workflow:v1", JSON.stringify({
      reports: [{ id: "r1", reporterId: "m1", targetId: "post-1", reason: "spam", status: "unknown" }],
      decisions: [],
    }));
    expect(() => new BrowserModerationWorkflowRepository(storage).load()).toThrow("moderation_storage_corrupt");
  });

  it("surfaces unavailable browser storage", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new BrowserModerationWorkflowRepository(storage).load()).toThrow("storage_blocked");
  });

  it("surfaces write failures", () => {
    const storage = { ...memoryStorage(), set: () => { throw new Error("quota_exceeded"); } };
    expect(() => new BrowserModerationWorkflowRepository(storage).save(snapshot)).toThrow("quota_exceeded");
  });
});
