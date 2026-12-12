import { describe, expect, it } from "vitest";
import { createOnboardingProgress, updateOnboardingProfile } from "../domain/onboarding";
import { DemoOnboardingRepository } from "./demo-onboarding-repository";
describe("demo onboarding adapter [US-B06]", () => {
  it("persists progress per member without leaking between members", async () => {
    const repository = new DemoOnboardingRepository();
    const progress = updateOnboardingProfile(createOnboardingProgress(), { displayName: "Player" });
    await repository.save("member-a", progress);
    expect((await repository.load("member-a"))?.profile.displayName).toBe("Player");
    expect(await repository.load("member-b")).toBeNull();
  });
});
