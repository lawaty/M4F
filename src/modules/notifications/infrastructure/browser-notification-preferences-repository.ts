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
    this.storage.assertAvailable?.();
    const raw = this.storage.get(`m4f:notification-preferences:${memberId}:v1`);
    if (raw === null) return { ...defaultNotificationPreferences };
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      const candidate = parsed as Record<string, unknown>;
      if (Object.values(candidate).some(value => typeof value !== "boolean")) throw new Error();
      return normalizeNotificationPreferences(candidate);
    } catch {
      throw new Error("notification_preferences_storage_corrupt");
    }
  }

  save(memberId: string, preferences: NotificationPreferences): void {
    this.storage.set(`m4f:notification-preferences:${memberId}:v1`, JSON.stringify(preferences));
  }
}
