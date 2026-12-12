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

/** Treat browser-persisted values as untrusted input and recover field-by-field. */
export function normalizeOnboardingProfile(value: unknown): OnboardingProfile {
  const source = value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
  const stringField = (key: keyof Omit<OnboardingProfile, "language" | "roles" | "heroes" | "goals" | "topics">) =>
    typeof source[key] === "string" ? source[key] as string : "";
  const stringList = (key: "roles" | "heroes" | "goals" | "topics") =>
    Array.isArray(source[key])
      ? [...new Set((source[key] as unknown[]).filter((item): item is string => typeof item === "string").map(item => item.trim()).filter(Boolean))]
      : [];
  return {
    displayName: stringField("displayName"),
    bio: stringField("bio"),
    language: source.language === "en" ? "en" : "ar",
    playerId: stringField("playerId"),
    server: stringField("server"),
    roles: stringList("roles"),
    heroes: stringList("heroes"),
    rank: stringField("rank"),
    goals: stringList("goals"),
    topics: stringList("topics"),
    experience: stringField("experience"),
    confidence: stringField("confidence"),
  };
}
export function createOnboardingProgress(profile: Partial<OnboardingProfile> = {}, step = 0): OnboardingProgress {
  return { step: clampStep(step), profile: { ...emptyOnboardingProfile, ...normalizeOnboardingProfile(profile) }, completedAt: null };
}
export function clampStep(step: number): number {
  return Number.isFinite(step) ? Math.min(4, Math.max(0, Math.floor(step))) : 0;
}
export function updateOnboardingProfile(progress: OnboardingProgress, patch: Partial<OnboardingProfile>): OnboardingProgress {
  return { ...progress, profile: normalizeOnboardingProfile({ ...progress.profile, ...patch }) };
}
export function moveOnboarding(progress: OnboardingProgress, direction: "next" | "previous" | "skip"): OnboardingProgress {
  if (direction === "previous") return { ...progress, step: clampStep(progress.step - 1) };
  if (direction === "skip" && progress.step !== 1 && progress.step !== 3) return progress;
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
    const value = JSON.parse(raw) as { step?: unknown; profile?: unknown; data?: unknown; completedAt?: unknown };
    const profile = value.profile ?? value.data ?? {};
    const completedAt = typeof value.completedAt === "string" && value.completedAt.length > 0 ? value.completedAt : null;
    return {
      step: completedAt ? 4 : clampStep(typeof value.step === "number" ? value.step : 0),
      profile: normalizeOnboardingProfile(profile),
      completedAt,
    };
  } catch {
    return createOnboardingProgress();
  }
}
