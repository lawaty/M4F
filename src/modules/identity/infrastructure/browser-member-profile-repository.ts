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
  storage.assertAvailable?.();
  const value = storage.get(key);
  if (value === null) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    throw new Error("member_profile_storage_corrupt");
  }
}

export class BrowserMemberProfileRepository implements MemberProfileRepository {
  constructor(private readonly storage: BrowserStorage) {}

  publicProfile(memberId: string): PublicMemberProfile | null {
    return readJson<PublicMemberProfile | null>(this.storage, `m4f:public-profile:${memberId}:v1`, null);
  }

  displayName(memberId: string, fallback = memberId): string {
    try {
      const profile = this.publicProfile(memberId);
      if (typeof profile?.displayName === "string" && profile.displayName.trim()) {
        return profile.displayName.trim();
      }
      if (memberId === "mock-member") {
        const raw = this.storage.get("m4f:account");
        if (raw) {
          const account = JSON.parse(raw) as { displayName?: unknown; profile?: { displayName?: unknown } };
          const name = account.profile?.displayName ?? account.displayName;
          if (typeof name === "string" && name.trim()) return name.trim();
        }
      }
    } catch {
      // Header and feed labels must remain renderable if local profile data is unavailable.
    }
    return fallback;
  }

  savePublicProfile(memberId: string, profile: PublicMemberProfile): void {
    this.storage.set(`m4f:public-profile:${memberId}:v1`, JSON.stringify(profile));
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
    if (stored && (
      (stored.visibility !== undefined && stored.visibility !== "public" && stored.visibility !== "private")
      || (stored.showPlayerId !== undefined && typeof stored.showPlayerId !== "boolean")
      || (stored.showRank !== undefined && typeof stored.showRank !== "boolean")
    )) throw new Error("member_profile_storage_corrupt");
    return normalizeProfilePrivacy(fallback ?? stored ?? defaultProfilePrivacy);
  }
}
