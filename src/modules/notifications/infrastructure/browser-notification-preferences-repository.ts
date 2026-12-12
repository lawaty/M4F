import type { BrowserStorage } from "@/platform/data/storage";
import {
  defaultNotificationPreferences,
  normalizeNotificationPreferences,
  type NotificationPreferences,
} from "../domain/preferences";
import type { NotificationPreferencesRepository } from "../application/notification-preferences-repository";

export class BrowserNotificationPreferencesRepository implements NotificationPreferencesRepository {
  constructor(private readonly storage: BrowserStorage) {}

  load(memberId: string): NotificationPreferences {
    try {
      const raw = this.storage.get(`m4f:notification-preferences:${memberId}:v1`);
      return normalizeNotificationPreferences(raw ? JSON.parse(raw) : null);
    } catch {
      return defaultNotificationPreferences;
    }
  }

  save(memberId: string, preferences: NotificationPreferences): void {
    this.storage.set(
      `m4f:notification-preferences:${memberId}:v1`,
      JSON.stringify(preferences),
    );
  }
}
