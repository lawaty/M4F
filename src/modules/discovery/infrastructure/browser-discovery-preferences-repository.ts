import type { BrowserStorage } from "@/platform/data/storage";
import type { DiscoveryPreferencesRepository } from "../application/discovery-preferences-repository";

export class BrowserDiscoveryPreferencesRepository implements DiscoveryPreferencesRepository {
  constructor(private readonly storage: BrowserStorage) {}

  followedTopicIds(memberId: string): string[] {
    this.storage.assertAvailable?.();
    const value = this.storage.get(`m4f:community:following-topics:${memberId}:v1`);
    if (value === null) return [];
    try {
      const parsed: unknown = JSON.parse(value);
      if (!Array.isArray(parsed) || !parsed.every(id => typeof id === "string")) throw new Error();
      return parsed;
    } catch {
      throw new Error("discovery_preferences_storage_corrupt");
    }
  }

  saveFollowedTopicIds(memberId: string, topicIds: string[]): void {
    this.storage.set(`m4f:community:following-topics:${memberId}:v1`, JSON.stringify(topicIds));
  }
}
