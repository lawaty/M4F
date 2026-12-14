import type { OnboardingProgress } from "../domain/onboarding";
import type { OnboardingRepository } from "../application/onboarding-repository";
export class MockOnboardingRepository implements OnboardingRepository {
  private records = new Map<string, OnboardingProgress>();
  async load(memberId: string) { return this.records.get(memberId) ?? null; }
  async save(memberId: string, progress: OnboardingProgress) { this.records.set(memberId, structuredClone(progress)); }
  async complete(memberId: string, progress: OnboardingProgress) { this.records.set(memberId, structuredClone(progress)); }
}
