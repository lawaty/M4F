import type { BrowserStorage } from "@/platform/data/storage";
import type { DiscoveryPreferencesRepository } from "../application/discovery-preferences-repository";

export class BrowserDiscoveryPreferencesRepository implements DiscoveryPreferencesRepository {
  constructor(private readonly storage: BrowserStorage) {}

  followedTopicIds(memberId: string): string[] {
    const key = `m4f:community:following-topics:${memberId}:v1`;
    const legacy = memberId === "demo-member"
      ? this.storage.get("m4f:community:following-topics:v1")
      : null;
    try {
      const value = this.storage.get(key) ?? legacy;
      const parsed: unknown = value ? JSON.parse(value) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  }

  saveFollowedTopicIds(memberId: string, topicIds: string[]): void {
    this.storage.set(
      `m4f:community:following-topics:${memberId}:v1`,
      JSON.stringify(topicIds),
    );
  }
}
