import type { DemoSessionRepository } from "../application/demo-session-repository";
import type { BrowserStorage } from "@/platform/data/storage";

export class BrowserDemoSessionRepository implements DemoSessionRepository {
  constructor(private readonly storage: BrowserStorage) {}

  hasActiveSession(): boolean {
    try {
      return this.storage.get("m4f:session") === "demo";
    } catch {
      return false;
    }
  }
}
