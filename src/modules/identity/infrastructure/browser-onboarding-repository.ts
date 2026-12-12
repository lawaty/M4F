import type { BrowserStorage } from "@/platform/data/storage";
import type { OnboardingProgress } from "../domain/onboarding";
import { restoreOnboardingProgress } from "../domain/onboarding";
import type { OnboardingRepository } from "../application/onboarding-repository";

export class BrowserOnboardingRepository implements OnboardingRepository {
  constructor(private readonly storage: BrowserStorage) {}

  async load(memberId: string): Promise<OnboardingProgress | null> {
    try {
      this.storage.assertAvailable?.();
      const raw = this.storage.get(`m4f:onboarding:${memberId}:v1`) ?? this.storage.get("m4f:onboarding");
      if (raw === null) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("onboarding_storage_corrupt");
      }
      return restoreOnboardingProgress(raw);
    } catch {
      throw new Error("onboarding_storage_unavailable");
    }
  }

  async save(memberId: string, progress: OnboardingProgress): Promise<void> {
    this.storage.set(`m4f:onboarding:${memberId}:v1`, JSON.stringify(progress));
  }

  async complete(memberId: string, progress: OnboardingProgress): Promise<void> {
    this.storage.set(`m4f:onboarding:${memberId}:v1`, JSON.stringify(progress));
  }
}
