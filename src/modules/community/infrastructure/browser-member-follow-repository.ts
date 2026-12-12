import type { BrowserStorage } from "@/platform/data/storage";
import type { MemberFollowRepository } from "../application/member-follow-repository";

export class BrowserMemberFollowRepository implements MemberFollowRepository {
  constructor(private readonly storage: BrowserStorage) {}

  following(memberId: string): string[] {
    const currentKey = `m4f:community:following:${memberId}:v1`;
    const legacy = memberId === "demo-member"
      ? this.storage.get("m4f:community:following:v1")
      : null;
    try {
      const raw = this.storage.get(currentKey) ?? legacy;
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  }

  saveFollowing(memberId: string, followedMemberIds: string[]): void {
    this.storage.set(
      `m4f:community:following:${memberId}:v1`,
      JSON.stringify(followedMemberIds),
    );
  }
}
