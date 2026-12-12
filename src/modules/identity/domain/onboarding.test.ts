import { describe, expect, it } from "vitest";
import { completeOnboarding, createOnboardingProgress, moveOnboarding, normalizeOnboardingProfile, restoreOnboardingProgress, updateOnboardingProfile } from "./onboarding";
describe("onboarding domain [US-B05, US-B06]", () => {
  it("requires a display name before leaving the identity step", () => {
    expect(moveOnboarding(createOnboardingProgress(), "next").step).toBe(0);
  });
  it("allows optional game and experience steps to be skipped", () => {
    const start = updateOnboardingProfile(createOnboardingProgress(), { displayName: "Player" });
    expect(moveOnboarding(start, "next").step).toBe(1);
    expect(moveOnboarding(moveOnboarding(start, "next"), "skip").step).toBe(2);
    expect(moveOnboarding({ ...start, step: 3 }, "skip").step).toBe(4);
  });
  it("does not allow required identity, interests, or review steps to be skipped", () => {
    expect(moveOnboarding(createOnboardingProgress(), "skip").step).toBe(0);
    expect(moveOnboarding({ ...createOnboardingProgress({ displayName: "Player" }), step: 2 }, "skip").step).toBe(2);
    expect(moveOnboarding({ ...createOnboardingProgress({ displayName: "Player" }), step: 4 }, "skip").step).toBe(4);
  });
  it("restores valid progress and clamps invalid step numbers", () => {
    const restored = restoreOnboardingProgress(JSON.stringify({ step: 99, profile: { displayName: "A" } }));
    expect(restored.step).toBe(4);
    expect(restored.profile.displayName).toBe("A");
  });
  it("recovers from malformed persisted data", () => {
    expect(restoreOnboardingProgress("{broken").profile.displayName).toBe("");
  });
  it("normalizes corrupt fields without discarding valid profile data", () => {
    const restored = restoreOnboardingProgress(JSON.stringify({
      step: 2,
      profile: { displayName: "Player", language: "fr", roles: "Jungle", heroes: ["Fanny", 7, "Fanny", " Ling "], goals: null, playerId: 123 },
    }));
    expect(restored.profile).toMatchObject({
      displayName: "Player", language: "ar", roles: [], heroes: ["Fanny", "Ling"], goals: [], playerId: "",
    });
  });
  it("normalizes duplicate and invalid selection values", () => {
    expect(normalizeOnboardingProfile({ roles: ["Jungle", "Jungle", "", 3], topics: ["Draft"] })).toMatchObject({
      roles: ["Jungle"], topics: ["Draft"], language: "ar",
    });
  });
  it("restores completed progress as completed", () => {
    const restored = restoreOnboardingProgress(JSON.stringify({ step: 1, completedAt: "2026-12-12", profile: { displayName: "Player" } }));
    expect(restored.step).toBe(4);
    expect(restored.completedAt).toBe("2026-12-12");
  });
  it("does not complete without a display name", () => {
    expect(() => completeOnboarding(createOnboardingProgress(), "now")).toThrow("display_name_required");
  });
  it("completes while retaining self-reported MLBB data", () => {
    const progress = updateOnboardingProfile(createOnboardingProgress(), { displayName: "A", playerId: "123", rank: "Mythic" });
    expect(completeOnboarding(progress, "now").completedAt).toBe("now");
  });
});
