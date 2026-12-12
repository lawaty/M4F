import type { GuideRequest } from "../domain/guide-request";

export class DemoGuideRequestRepository {
  private requests: GuideRequest[] = [];
  list(): GuideRequest[] {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("m4f:guide-requests:v1");
        if (raw) this.requests = JSON.parse(raw) as GuideRequest[];
      } catch { /* retain in-memory demo state */ }
    }
    return this.requests.map(item => ({ ...item }));
  }
  save(requests: GuideRequest[]): void {
    this.requests = requests.map(item => ({ ...item }));
    if (typeof window !== "undefined") {
      try { localStorage.setItem("m4f:guide-requests:v1", JSON.stringify(this.requests)); }
      catch { throw new Error("guide_request_storage_unavailable"); }
    }
  }
}
