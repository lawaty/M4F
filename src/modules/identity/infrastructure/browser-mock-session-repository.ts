import type { SessionRepository } from "../application/session-repository";
import type { BrowserStorage } from "@/platform/data/storage";

export class BrowserSessionRepository implements SessionRepository {
  constructor(private readonly storage: BrowserStorage) {}

  hasActiveSession(): boolean {
    try {
      return this.storage.get("m4f:session") === "mock";
    } catch {
      return false;
    }
  }
}
