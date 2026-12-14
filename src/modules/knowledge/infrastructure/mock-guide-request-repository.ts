import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { GuideRequest } from "../domain/guide-request";
import type { GuideRequestRepository } from "../application/guide-request-repository";

const STORAGE_KEY = "m4f:guide-requests:v1";
export class MockGuideRequestRepository implements GuideRequestRepository {
  private requests: GuideRequest[] = [];
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}
  list(): GuideRequest[] {
    this.storage.assertAvailable?.();
    const raw = this.storage.get(STORAGE_KEY);
    if (raw === null) return this.requests.map(item => ({ ...item }));
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("guide_request_storage_corrupt");
      this.requests = parsed as GuideRequest[];
      return this.requests.map(item => ({ ...item }));
    } catch {
      throw new Error("guide_request_storage_corrupt");
    }
  }
  save(requests: GuideRequest[]): void {
    this.requests = requests.map(item => ({ ...item }));
    try { this.storage.set(STORAGE_KEY, JSON.stringify(this.requests)); }
    catch { throw new Error("guide_request_storage_unavailable"); }
  }
}
