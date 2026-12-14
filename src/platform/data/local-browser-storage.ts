import type { BrowserStorage } from "./storage";

function storageUnavailable(): Error {
  return new Error("browser_storage_unavailable");
}

export class LocalBrowserStorage implements BrowserStorage {
  assertAvailable(): void {
    if (typeof window === "undefined") return;
    try {
      void window.localStorage.length;
    } catch {
      throw storageUnavailable();
    }
  }

  get(key: string): string | null {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      throw storageUnavailable();
    }
  }

  set(key: string, value: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      throw storageUnavailable();
    }
  }

  remove(key: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      throw storageUnavailable();
    }
  }

  keys(prefix = ""): string[] {
    if (typeof window === "undefined") return [];
    try {
      const matches: string[] = [];
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (key?.startsWith(prefix)) matches.push(key);
      }
      return matches;
    } catch {
      throw storageUnavailable();
    }
  }

  removeByPrefix(prefix: string): void {
    for (const key of this.keys(prefix)) this.remove(key);
  }
}
