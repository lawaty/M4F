import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserIdentityAuthRepository } from "./browser-identity-auth-repository";
import { BrowserProfileSettingsRepository } from "./browser-profile-settings-repository";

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

describe("browser identity and profile settings persistence", () => {
  it("distinguishes a missing account from corrupt account state", () => {
    const storage = memoryStorage();
    const repository = new BrowserIdentityAuthRepository(storage);
    expect(repository.account()).toBeNull();
    storage.set("m4f:account", JSON.stringify({ email: "bad" }));
    expect(() => repository.account()).toThrow("identity_storage_corrupt:account");
  });

  it("surfaces corrupt throttle and reset challenges", () => {
    const storage = memoryStorage();
    const repository = new BrowserIdentityAuthRepository(storage);
    storage.set("m4f:login-throttle", JSON.stringify({ failedAttempts: "many", lockedUntil: 0 }));
    expect(() => repository.loginThrottle()).toThrow("identity_storage_corrupt:login-throttle");
    storage.set("m4f:login-throttle", JSON.stringify({ failedAttempts: 0, lockedUntil: 0 }));
    storage.set("m4f:password-reset:v1", JSON.stringify({ email: "bad" }));
    expect(() => repository.passwordReset()).toThrow("identity_storage_corrupt:password-reset");
  });

  it("surfaces profile storage failures and malformed profile data", () => {
    const storage = memoryStorage();
    const repository = new BrowserProfileSettingsRepository(storage);
    expect(repository.loadProfile()).toMatchObject({ displayName: "", bio: "", playerId: "", rank: "" });
    storage.set("m4f:account", "{broken");
    expect(() => repository.loadProfile()).toThrow("profile_account_storage_corrupt");
    const blocked = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    expect(() => new BrowserProfileSettingsRepository(blocked).loadProfile()).toThrow("storage_blocked");
  });

  it("does not silently normalize malformed privacy data to public", () => {
    const storage = memoryStorage();
    storage.set("m4f:profile-privacy:member:v1", JSON.stringify({ visibility: "invalid", showPlayerId: "yes" }));
    expect(() => new BrowserProfileSettingsRepository(storage).privacy("member")).toThrow("profile_privacy_storage_corrupt");
  });
});
