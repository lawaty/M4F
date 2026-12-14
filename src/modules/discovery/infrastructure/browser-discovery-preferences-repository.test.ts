import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserDiscoveryPreferencesRepository } from "./browser-discovery-preferences-repository";

function memoryStorage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get: key => values.get(key) ?? null,
    set: (key, value) => { values.set(key, value); },
    remove: key => { values.delete(key); },
    keys: (prefix = "") => [...values.keys()].filter(key => key.startsWith(prefix)),
    removeByPrefix: prefix => { for (const key of [...values.keys()]) if (key.startsWith(prefix)) values.delete(key); },
  };
}

describe("browser discovery preferences repository", () => {
  it("distinguishes missing followed topics from malformed state", () => {
    const storage = memoryStorage();
    const repository = new BrowserDiscoveryPreferencesRepository(storage);
    expect(repository.followedTopicIds("member")).toEqual([]);
    storage.set("m4f:community:following-topics:member:v1", JSON.stringify(["topic-1", 7]));
    expect(() => repository.followedTopicIds("member")).toThrow("discovery_preferences_storage_corrupt");
  });

  it("surfaces inaccessible browser storage", () => {
    const storage = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    expect(() => new BrowserDiscoveryPreferencesRepository(storage).followedTopicIds("member")).toThrow("storage_blocked");
  });
});
