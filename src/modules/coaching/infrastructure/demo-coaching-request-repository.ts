import type { CoachingRequest } from "../domain/coaching-request";
import type { CoachingRequestRepository } from "../application/coaching-request-repository";

export class DemoCoachingRequestRepository implements CoachingRequestRepository {
  private requests: CoachingRequest[] = [];
  list(): CoachingRequest[] {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("m4f:coaching-requests:v1");
        if (raw) this.requests = JSON.parse(raw) as CoachingRequest[];
      } catch { /* retain in-memory demo state */ }
    }
    return this.requests.map(item => ({ ...item, heroes: [...item.heroes] }));
  }
  save(requests: CoachingRequest[]): void {
    this.requests = requests.map(item => ({ ...item, heroes: [...item.heroes] }));
    if (typeof window !== "undefined") {
      try { localStorage.setItem("m4f:coaching-requests:v1", JSON.stringify(this.requests)); }
      catch { throw new Error("coaching_storage_unavailable"); }
    }
  }
}
