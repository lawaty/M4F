import type { CommunityFeedItem } from "@/platform/data/contracts";
import {
  defaultProfilePrivacy,
  normalizeProfilePrivacy,
  type ProfilePrivacy,
} from "../domain/profile-privacy";
import type {
  MemberProfileRepository,
  PublicMemberProfile,
} from "../application/member-profile-repository";

const OWN_POSTS_KEY = "m4f:community:posts:v2";
const HIDDEN_CONTENT_KEY = "m4f:moderation:hidden-content:v1";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export class BrowserMemberProfileRepository implements MemberProfileRepository {
  ownPosts(): CommunityFeedItem[] {
    const posts = readJson<unknown>(OWN_POSTS_KEY, []);
    return Array.isArray(posts) ? (posts as CommunityFeedItem[]) : [];
  }

  hiddenPostIds(): string[] {
    const ids = readJson<unknown>(HIDDEN_CONTENT_KEY, []);
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : [];
  }

  hideContent(contentId: string): void {
    if (typeof window === "undefined" || !contentId) return;
    const hidden = new Set(this.hiddenPostIds());
    hidden.add(contentId);
    try {
      localStorage.setItem(HIDDEN_CONTENT_KEY, JSON.stringify([...hidden]));
    } catch {
      // Moderation visibility is best-effort in the browser-only prototype.
    }
  }

  publicProfile(memberId: string): PublicMemberProfile | null {
    return readJson<PublicMemberProfile | null>(`m4f:public-profile:${memberId}:v1`, null);
  }

  privacy(
    memberId: string,
    fallback: Partial<ProfilePrivacy> | null,
  ): ProfilePrivacy {
    const stored = readJson<Partial<ProfilePrivacy> | null>(
      `m4f:profile-privacy:${memberId}:v1`,
      null,
    );
    return normalizeProfilePrivacy(fallback ?? stored ?? defaultProfilePrivacy);
  }

  following(memberId: string): string[] {
    const currentKey = `m4f:community:following:${memberId}:v1`;
    const legacy = memberId === "demo-member"
      ? readJson<string[] | null>("m4f:community:following:v1", null)
      : null;
    const ids = readJson<unknown>(currentKey, legacy ?? []);
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : [];
  }

  saveFollowing(memberId: string, followedMemberIds: string[]): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(
        `m4f:community:following:${memberId}:v1`,
        JSON.stringify(followedMemberIds),
      );
    } catch {
      // The in-memory interaction remains available when browser storage is unavailable.
    }
  }
}
