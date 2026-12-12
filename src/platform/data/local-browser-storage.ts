import type { BrowserStorage } from "./storage";

export class LocalBrowserStorage implements BrowserStorage {
  assertAvailable(): void {
    if (typeof window === "undefined") return;
    try {
      void window.localStorage.length;
    } catch {
      throw new Error("browser_storage_unavailable");
    }
  }

  get(key: string): string | null {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, value);
  }

  remove(key: string): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(key);
  }

  keys(prefix = ""): string[] {
    if (typeof window === "undefined") return [];
    const matches: string[] = [];
    try {
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (key?.startsWith(prefix)) matches.push(key);
      }
    } catch {
      return [];
    }
    return matches;
  }

  removeByPrefix(prefix: string): void {
    for (const key of this.keys(prefix)) this.remove(key);
  }
}
