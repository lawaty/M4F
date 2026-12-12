import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { GuideRequest } from "../domain/guide-request";
import type { GuideRequestRepository } from "../application/guide-request-repository";

const STORAGE_KEY = "m4f:guide-requests:v1";
export class DemoGuideRequestRepository implements GuideRequestRepository {
  private requests: GuideRequest[] = [];
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}
  list(): GuideRequest[] {
    try { const raw = this.storage.get(STORAGE_KEY); if (raw) this.requests = JSON.parse(raw) as GuideRequest[]; }
    catch { /* retain in-memory demo state */ }
    return this.requests.map(item => ({ ...item }));
  }
  save(requests: GuideRequest[]): void {
    this.requests = requests.map(item => ({ ...item }));
    try { this.storage.set(STORAGE_KEY, JSON.stringify(this.requests)); }
    catch { throw new Error("guide_request_storage_unavailable"); }
  }
}
