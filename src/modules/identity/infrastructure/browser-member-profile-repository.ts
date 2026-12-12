import type { BrowserStorage } from "@/platform/data/storage";
import {
  defaultProfilePrivacy,
  normalizeProfilePrivacy,
  type ProfilePrivacy,
} from "../domain/profile-privacy";
import type {
  MemberProfileRepository,
  PublicMemberProfile,
} from "../application/member-profile-repository";

function readJson<T>(storage: BrowserStorage, key: string, fallback: T): T {
  try {
    const value = storage.get(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export class BrowserMemberProfileRepository implements MemberProfileRepository {
  constructor(private readonly storage: BrowserStorage) {}
  publicProfile(memberId: string): PublicMemberProfile | null {
    return readJson<PublicMemberProfile | null>(this.storage, `m4f:public-profile:${memberId}:v1`, null);
  }

  privacy(
    memberId: string,
    fallback: Partial<ProfilePrivacy> | null,
  ): ProfilePrivacy {
    const stored = readJson<Partial<ProfilePrivacy> | null>(
      this.storage,
      `m4f:profile-privacy:${memberId}:v1`,
      null,
    );
    return normalizeProfilePrivacy(fallback ?? stored ?? defaultProfilePrivacy);
  }

  following(memberId: string): string[] {
    const currentKey = `m4f:community:following:${memberId}:v1`;
    const legacy = memberId === "demo-member"
      ? readJson<string[] | null>(this.storage, "m4f:community:following:v1", null)
      : null;
    const ids = readJson<unknown>(this.storage, currentKey, legacy ?? []);
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : [];
  }

  saveFollowing(memberId: string, followedMemberIds: string[]): void {
    try {
      this.storage.set(
        `m4f:community:following:${memberId}:v1`,
        JSON.stringify(followedMemberIds),
      );
    } catch {
      // The in-memory interaction remains available when browser storage is unavailable.
    }
  }
}
