import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserAppearancePreferencesRepository } from "./browser-appearance-preferences";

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

describe("browser appearance preferences", () => {
  it("uses defaults only for absent values and validates stored options", () => {
    const storage = memoryStorage();
    const repository = new BrowserAppearancePreferencesRepository(storage);
    expect(repository.theme()).toBe("dark");
    expect(repository.accent()).toBe("lime");
    storage.set("m4f:theme", "ultraviolet");
    expect(() => repository.theme()).toThrow("appearance_theme_storage_corrupt");
  });

  it("surfaces inaccessible storage", () => {
    const storage = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    const repository = new BrowserAppearancePreferencesRepository(storage);
    expect(() => repository.theme()).toThrow("storage_blocked");
  });

  it("rejects unsupported values before saving", () => {
    const repository = new BrowserAppearancePreferencesRepository(memoryStorage());
    expect(() => repository.saveAccent("orange")).toThrow("appearance_accent_invalid");
  });
});
