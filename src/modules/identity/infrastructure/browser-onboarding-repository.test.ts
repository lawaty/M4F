import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import { createOnboardingProgress, updateOnboardingProfile } from "../domain/onboarding";
import { BrowserOnboardingRepository } from "./browser-onboarding-repository";

function createMemoryStorage(): BrowserStorage {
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

describe("browser onboarding repository [US-B05, US-B06]", () => {
  it("restores progress across repository instances and isolates members", async () => {
    const storage = createMemoryStorage();
    const first = new BrowserOnboardingRepository(storage);
    const progress = updateOnboardingProfile(createOnboardingProgress({}, 2), {
      displayName: "Player",
      roles: ["Jungle"],
    });

    await first.save("member-a", progress);

    const afterReload = new BrowserOnboardingRepository(storage);
    expect(await afterReload.load("member-a")).toMatchObject({
      step: 2,
      profile: { displayName: "Player", roles: ["Jungle"] },
    });
    expect(await afterReload.load("member-b")).toBeNull();
  });

  it("recovers field-by-field from structurally incomplete progress", async () => {
    const storage = createMemoryStorage();
    storage.set("m4f:onboarding:member-a:v1", JSON.stringify({ step: 99, profile: { displayName: "Player", roles: ["Jungle", 4] } }));
    const repository = new BrowserOnboardingRepository(storage);

    expect(await repository.load("member-a")).toMatchObject({
      step: 4,
      profile: { displayName: "Player", roles: ["Jungle"] },
    });
  });

  it("surfaces syntactically corrupt progress instead of silently starting a blank wizard", async () => {
    const storage = createMemoryStorage();
    storage.set("m4f:onboarding:member-a:v1", "{broken");
    const repository = new BrowserOnboardingRepository(storage);

    await expect(repository.load("member-a")).rejects.toThrow("onboarding_storage_unavailable");
  });

  it("surfaces inaccessible browser storage", async () => {
    const storage = {
      ...createMemoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    const repository = new BrowserOnboardingRepository(storage);

    await expect(repository.load("member-a")).rejects.toThrow("onboarding_storage_unavailable");
  });
});
