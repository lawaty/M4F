import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { CoachingRequest } from "../domain/coaching-request";
import type { CoachingRequestRepository } from "../application/coaching-request-repository";

const STORAGE_KEY = "m4f:coaching-requests:v1";
export class MockCoachingRequestRepository implements CoachingRequestRepository {
  private requests: CoachingRequest[] = [];
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}
  list(): CoachingRequest[] {
    try {
      this.storage.assertAvailable?.();
      const raw = this.storage.get(STORAGE_KEY);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) throw new Error("coaching_storage_corrupt");
        this.requests = parsed as CoachingRequest[];
      }
    } catch {
      throw new Error("coaching_storage_unavailable");
    }
    return this.requests.map(item => ({ ...item, heroes: [...item.heroes] }));
  }
  save(requests: CoachingRequest[]): void {
    this.requests = requests.map(item => ({ ...item, heroes: [...item.heroes] }));
    try { this.storage.set(STORAGE_KEY, JSON.stringify(this.requests)); }
    catch { throw new Error("coaching_storage_unavailable"); }
  }
}
