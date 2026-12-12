import type { NotificationPreferences } from "../domain/preferences";

export interface NotificationPreferencesRepository {
  load(memberId: string): NotificationPreferences;
  save(memberId: string, preferences: NotificationPreferences): void;
}
