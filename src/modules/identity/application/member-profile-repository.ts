import type { ProfilePrivacy } from "../domain/profile-privacy";

export interface PublicMemberProfile {
  displayName?: string;
  bio?: string;
  playerId?: string;
  rank?: string;
  privacy?: Partial<ProfilePrivacy>;
}

export interface MemberProfileRepository {
  publicProfile(memberId: string): PublicMemberProfile | null;
  savePublicProfile(memberId: string, profile: PublicMemberProfile): void;
  privacy(memberId: string, fallback: Partial<ProfilePrivacy> | null): ProfilePrivacy;
}
