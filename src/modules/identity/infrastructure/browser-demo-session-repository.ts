import type { DemoSessionRepository } from "../application/demo-session-repository";

export class BrowserDemoSessionRepository implements DemoSessionRepository {
  hasActiveSession(): boolean {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem("m4f:session") === "demo";
    } catch {
      return false;
    }
  }
}
