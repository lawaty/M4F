export const ONBOARDING_STEPS = ["identity", "game-profile", "interests", "experience", "review"] as const;
export type OnboardingStep = typeof ONBOARDING_STEPS[number];
export type PlayerLanguage = "ar" | "en";
export type OnboardingProfile = {
  displayName: string;
  bio: string;
  language: PlayerLanguage;
  playerId: string;
  server: string;
  roles: string[];
  heroes: string[];
  rank: string;
  goals: string[];
  topics: string[];
  experience: string;
  confidence: string;
};
export type OnboardingProgress = {
  step: number;
  profile: OnboardingProfile;
  completedAt: string | null;
};
export const emptyOnboardingProfile: OnboardingProfile = {
  displayName: "", bio: "", language: "ar", playerId: "", server: "",
  roles: [], heroes: [], rank: "", goals: [], topics: [], experience: "", confidence: "",
};
export function createOnboardingProgress(profile: Partial<OnboardingProfile> = {}, step = 0): OnboardingProgress {
  return { step: clampStep(step), profile: { ...emptyOnboardingProfile, ...profile }, completedAt: null };
}
export function clampStep(step: number): number {
  return Number.isFinite(step) ? Math.min(4, Math.max(0, Math.floor(step))) : 0;
}
export function updateOnboardingProfile(progress: OnboardingProgress, patch: Partial<OnboardingProfile>): OnboardingProgress {
  return { ...progress, profile: { ...progress.profile, ...patch } };
}
export function moveOnboarding(progress: OnboardingProgress, direction: "next" | "previous" | "skip"): OnboardingProgress {
  if (direction === "previous") return { ...progress, step: clampStep(progress.step - 1) };
  if (direction === "next" && progress.step === 0 && !progress.profile.displayName.trim()) return progress;
  return { ...progress, step: clampStep(progress.step + 1) };
}
export function completeOnboarding(progress: OnboardingProgress, completedAt: string): OnboardingProgress {
  if (!progress.profile.displayName.trim()) throw new Error("display_name_required");
  return { ...progress, step: 4, completedAt };
}
export function restoreOnboardingProgress(raw: string | null): OnboardingProgress {
  if (!raw) return createOnboardingProgress();
  try {
    const value = JSON.parse(raw) as { step?: unknown; profile?: Partial<OnboardingProfile>; data?: Partial<OnboardingProfile>; completedAt?: string | null };
    const profile = value.profile ?? value.data ?? {};
    return { step: clampStep(typeof value.step === "number" ? value.step : 0), profile: { ...emptyOnboardingProfile, ...profile }, completedAt: value.completedAt ?? null };
  } catch {
    return createOnboardingProgress();
  }
}
