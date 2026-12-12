import type { BrowserStorage } from "@/platform/data/storage";
import type { OnboardingProgress } from "../domain/onboarding";
import { restoreOnboardingProgress } from "../domain/onboarding";
import type { OnboardingRepository } from "../application/onboarding-repository";

export class BrowserOnboardingRepository implements OnboardingRepository {
  constructor(private readonly storage: BrowserStorage) {}

  async load(memberId: string): Promise<OnboardingProgress | null> {
    const raw = this.storage.get(`m4f:onboarding:${memberId}:v1`) ?? this.storage.get("m4f:onboarding");
    return raw ? restoreOnboardingProgress(raw) : null;
  }

  async save(memberId: string, progress: OnboardingProgress): Promise<void> {
    this.storage.set(`m4f:onboarding:${memberId}:v1`, JSON.stringify(progress));
  }

  async complete(memberId: string, progress: OnboardingProgress): Promise<void> {
    this.storage.set(`m4f:onboarding:${memberId}:v1`, JSON.stringify(progress));
  }
}
