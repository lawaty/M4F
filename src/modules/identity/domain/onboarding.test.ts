import { describe, expect, it } from "vitest";
import { completeOnboarding, createOnboardingProgress, moveOnboarding, restoreOnboardingProgress, updateOnboardingProfile } from "./onboarding";
describe("onboarding domain [US-B05, US-B06]", () => {
  it("requires a display name before leaving the identity step", () => {
    expect(moveOnboarding(createOnboardingProgress(), "next").step).toBe(0);
  });
  it("allows optional game and experience steps to be skipped", () => {
    const start = updateOnboardingProfile(createOnboardingProgress(), { displayName: "Player" });
    expect(moveOnboarding(start, "next").step).toBe(1);
    expect(moveOnboarding(moveOnboarding(start, "next"), "skip").step).toBe(2);
  });
  it("restores valid progress and clamps invalid step numbers", () => {
    const restored = restoreOnboardingProgress(JSON.stringify({ step: 99, profile: { displayName: "A" } }));
    expect(restored.step).toBe(4);
    expect(restored.profile.displayName).toBe("A");
  });
  it("recovers from malformed persisted data", () => {
    expect(restoreOnboardingProgress("{broken").profile.displayName).toBe("");
  });
  it("does not complete without a display name", () => {
    expect(() => completeOnboarding(createOnboardingProgress(), "now")).toThrow("display_name_required");
  });
  it("completes while retaining self-reported MLBB data", () => {
    const progress = updateOnboardingProfile(createOnboardingProgress(), { displayName: "A", playerId: "123", rank: "Mythic" });
    expect(completeOnboarding(progress, "now").completedAt).toBe("now");
  });
});