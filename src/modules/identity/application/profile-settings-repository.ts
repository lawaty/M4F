import type { ProfilePrivacy } from "../domain/profile-privacy";

export interface ProfileDetails {
  displayName: string;
  bio: string;
  playerId: string;
  rank: string;
}

export interface ProfileSettingsRepository {
  loadProfile(): ProfileDetails;
  saveProfile(memberId: string, profile: ProfileDetails, privacy: ProfilePrivacy): void;
  privacy(memberId: string): ProfilePrivacy;
  savePrivacy(memberId: string, profile: ProfileDetails, privacy: ProfilePrivacy): void;
  signOut(): void;
  clearLocalAccount(): void;
}
