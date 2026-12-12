import type { OnboardingProgress } from "../domain/onboarding";
export interface OnboardingRepository {
  load(memberId: string): Promise<OnboardingProgress | null>;
  save(memberId: string, progress: OnboardingProgress): Promise<void>;
  complete(memberId: string, progress: OnboardingProgress): Promise<void>;
}