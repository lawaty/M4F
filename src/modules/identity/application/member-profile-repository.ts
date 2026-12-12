import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { ProfilePrivacy } from "../domain/profile-privacy";

export interface PublicMemberProfile {
  displayName?: string;
  bio?: string;
  playerId?: string;
  rank?: string;
  privacy?: Partial<ProfilePrivacy>;
}

export interface MemberProfileRepository {
  ownPosts(): CommunityFeedItem[];
  hiddenPostIds(): string[];
  publicProfile(memberId: string): PublicMemberProfile | null;
  privacy(memberId: string, fallback: Partial<ProfilePrivacy> | null): ProfilePrivacy;
  following(memberId: string): string[];
  saveFollowing(memberId: string, followedMemberIds: string[]): void;
}
