export type ProfileVisibility = "public" | "private";
export type ProfilePrivacy = { visibility: ProfileVisibility; showPlayerId: boolean; showRank: boolean };
export const defaultProfilePrivacy: ProfilePrivacy = { visibility: "public", showPlayerId: false, showRank: false };

export function normalizeProfilePrivacy(value: Partial<ProfilePrivacy> | null | undefined): ProfilePrivacy {
  return {
    visibility: value?.visibility === "private" ? "private" : "public",
    showPlayerId: value?.showPlayerId === true,
    showRank: value?.showRank === true
  };
}

export function canViewProfile(privacy: ProfilePrivacy, viewerId: string, memberId: string): boolean {
  return privacy.visibility === "public" || viewerId === memberId;
}

export function publicProfileFields<T extends { playerId?: string; rank?: string }>(profile: T, privacy: ProfilePrivacy): T {
  return {
    ...profile,
    playerId: privacy.showPlayerId ? profile.playerId : undefined,
    rank: privacy.showRank ? profile.rank : undefined
  };
}
