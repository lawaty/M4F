import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { CoachingRequest, CoachingRequestStatus } from "../domain/coaching-request";
import type { CoachingRequestRepository } from "../application/coaching-request-repository";

const STORAGE_KEY = "m4f:coaching-requests:v1";
const STATUSES: CoachingRequestStatus[] = ["requested", "accepted", "scheduled", "completed", "cancelled", "declined"];

function isCoachingRequest(value: unknown): value is CoachingRequest {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const request = value as Record<string, unknown>;
  return typeof request.id === "string"
    && typeof request.memberId === "string"
    && typeof request.goal === "string"
    && typeof request.role === "string"
    && Array.isArray(request.heroes)
    && request.heroes.every(hero => typeof hero === "string")
    && typeof request.availability === "string"
    && STATUSES.includes(request.status as CoachingRequestStatus)
    && (request.scheduledAt === undefined || typeof request.scheduledAt === "string");
}

export class MockCoachingRequestRepository implements CoachingRequestRepository {
  private requests: CoachingRequest[] = [];
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  list(): CoachingRequest[] {
    try {
      this.storage.assertAvailable?.();
      const raw = this.storage.get(STORAGE_KEY);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed) || !parsed.every(isCoachingRequest)) throw new Error("coaching_storage_corrupt");
        this.requests = parsed;
      }
    } catch {
      throw new Error("coaching_storage_unavailable");
    }
    return this.requests.map(item => ({ ...item, heroes: [...item.heroes] }));
  }

  save(requests: CoachingRequest[]): void {
    if (!requests.every(isCoachingRequest)) throw new Error("coaching_snapshot_invalid");
    const next = requests.map(item => ({ ...item, heroes: [...item.heroes] }));
    try {
      this.storage.set(STORAGE_KEY, JSON.stringify(next));
      this.requests = next;
    } catch {
      throw new Error("coaching_storage_unavailable");
    }
  }
}
