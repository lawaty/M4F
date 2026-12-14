import type { BrowserStorage } from "@/platform/data/storage";
import type { MemberFollowRepository } from "../application/member-follow-repository";

export class BrowserMemberFollowRepository implements MemberFollowRepository {
  constructor(private readonly storage: BrowserStorage) {}

  following(memberId: string): string[] {
    this.storage.assertAvailable?.();
    const raw = this.storage.get(`m4f:community:following:${memberId}:v1`);
    if (raw === null) return [];
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.every(id => typeof id === "string")) throw new Error();
      return parsed;
    } catch {
      throw new Error("member_follow_storage_corrupt");
    }
  }

  saveFollowing(memberId: string, followedMemberIds: string[]): void {
    this.storage.set(`m4f:community:following:${memberId}:v1`, JSON.stringify(followedMemberIds));
  }
}
