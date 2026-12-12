export interface MemberFollowRepository {
  following(memberId: string): string[];
  saveFollowing(memberId: string, followedMemberIds: string[]): void;
}
