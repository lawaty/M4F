export interface AppearancePreferencesRepository {
  theme(): string;
  accent(): string;
  saveTheme(theme: string): void;
  saveAccent(accent: string): void;
}
