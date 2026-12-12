import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { CoachingRequest } from "../domain/coaching-request";
import type { CoachingRequestRepository } from "../application/coaching-request-repository";

const STORAGE_KEY = "m4f:coaching-requests:v1";
export class DemoCoachingRequestRepository implements CoachingRequestRepository {
  private requests: CoachingRequest[] = [];
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}
  list(): CoachingRequest[] {
    try { const raw = this.storage.get(STORAGE_KEY); if (raw) this.requests = JSON.parse(raw) as CoachingRequest[]; }
    catch { /* retain in-memory demo state */ }
    return this.requests.map(item => ({ ...item, heroes: [...item.heroes] }));
  }
  save(requests: CoachingRequest[]): void {
    this.requests = requests.map(item => ({ ...item, heroes: [...item.heroes] }));
    try { this.storage.set(STORAGE_KEY, JSON.stringify(this.requests)); }
    catch { throw new Error("coaching_storage_unavailable"); }
  }
}
