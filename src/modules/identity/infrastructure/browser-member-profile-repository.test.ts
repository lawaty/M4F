import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserMemberProfileRepository } from "./browser-member-profile-repository";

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

describe("browser member profile repository [US-E02, US-J03]", () => {
  it("restores private visibility preferences", () => {
    const storage = memoryStorage();
    storage.set("m4f:profile-privacy:member-1:v1", JSON.stringify({ visibility: "private" }));
    const repository = new BrowserMemberProfileRepository(storage);
    expect(repository.privacy("member-1", null).visibility).toBe("private");
  });

  it("fails closed when privacy storage is corrupt", () => {
    const storage = memoryStorage();
    storage.set("m4f:profile-privacy:member-1:v1", "{broken");
    expect(() => new BrowserMemberProfileRepository(storage).privacy("member-1", null)).toThrow("member_profile_storage_corrupt");
  });

  it("does not assume public visibility when browser storage is unavailable", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new BrowserMemberProfileRepository(storage).privacy("member-1", null)).toThrow("storage_blocked");
  });
});
