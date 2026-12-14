import type { BrowserStorage } from "@/platform/data/storage";
import type { AppearancePreferencesRepository } from "./appearance-preferences";

const THEMES = ["system", "dark", "light"];
const ACCENTS = ["lime", "ocean", "violet", "rose"];

export class BrowserAppearancePreferencesRepository implements AppearancePreferencesRepository {
  constructor(private readonly storage: BrowserStorage) {}

  theme(): string {
    this.storage.assertAvailable?.();
    const value = this.storage.get("m4f:theme");
    if (value === null) return "dark";
    if (!THEMES.includes(value)) throw new Error("appearance_theme_storage_corrupt");
    return value;
  }

  accent(): string {
    this.storage.assertAvailable?.();
    const value = this.storage.get("m4f:accent");
    if (value === null) return "lime";
    if (!ACCENTS.includes(value)) throw new Error("appearance_accent_storage_corrupt");
    return value;
  }

  saveTheme(theme: string): void {
    if (!THEMES.includes(theme)) throw new Error("appearance_theme_invalid");
    this.storage.set("m4f:theme", theme);
  }

  saveAccent(accent: string): void {
    if (!ACCENTS.includes(accent)) throw new Error("appearance_accent_invalid");
    this.storage.set("m4f:accent", accent);
  }
}
