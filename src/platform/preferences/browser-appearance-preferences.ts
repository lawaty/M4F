import type { BrowserStorage } from "@/platform/data/storage";
import type { AppearancePreferencesRepository } from "./appearance-preferences";

export class BrowserAppearancePreferencesRepository implements AppearancePreferencesRepository {
  constructor(private readonly storage: BrowserStorage) {}

  theme(): string {
    return this.storage.get("m4f:theme") || "dark";
  }

  accent(): string {
    return this.storage.get("m4f:accent") || "lime";
  }

  saveTheme(theme: string): void {
    this.storage.set("m4f:theme", theme);
  }

  saveAccent(accent: string): void {
    this.storage.set("m4f:accent", accent);
  }
}
