import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserSessionRepository } from "@/modules/identity/infrastructure/browser-mock-session-repository";
import { BrowserNotificationPreferencesRepository } from "./browser-notification-preferences-repository";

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

describe("browser notification preferences and session repositories", () => {
  it("uses defaults only when notification preferences are genuinely absent", () => {
    const storage = memoryStorage();
    const repository = new BrowserNotificationPreferencesRepository(storage);
    expect(repository.load("member").reply).toBe(true);
    storage.set("m4f:notification-preferences:member:v1", "{broken");
    expect(() => repository.load("member")).toThrow("notification_preferences_storage_corrupt");
  });

  it("surfaces unavailable notification storage", () => {
    const storage = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    expect(() => new BrowserNotificationPreferencesRepository(storage).load("member")).toThrow("storage_blocked");
  });

  it("distinguishes a missing session from inaccessible session storage", () => {
    const storage = memoryStorage();
    const repository = new BrowserSessionRepository(storage);
    expect(repository.hasActiveSession()).toBe(false);
    storage.set("m4f:session", "mock");
    expect(repository.hasActiveSession()).toBe(true);
    const blocked = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    expect(() => new BrowserSessionRepository(blocked).hasActiveSession()).toThrow("storage_blocked");
  });
});
