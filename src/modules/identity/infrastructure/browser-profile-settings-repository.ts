import type { BrowserStorage } from "@/platform/data/storage";
import {
  defaultProfilePrivacy,
  normalizeProfilePrivacy,
  type ProfilePrivacy,
} from "../domain/profile-privacy";
import type { ProfileDetails, ProfileSettingsRepository } from "../application/profile-settings-repository";

export class BrowserProfileSettingsRepository implements ProfileSettingsRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loadProfile(): ProfileDetails {
    try {
      const raw = this.storage.get("m4f:account");
      const account = raw ? JSON.parse(raw) : null;
      const profile = account?.profile || {};
      return {
        displayName: profile.displayName || account?.displayName || "",
        bio: profile.bio || "",
        playerId: profile.playerId || "",
        rank: profile.rank || "",
      };
    } catch {
      return { displayName: "", bio: "", playerId: "", rank: "" };
    }
  }

  saveProfile(memberId: string, profile: ProfileDetails, privacy: ProfilePrivacy): void {
    const raw = this.storage.get("m4f:account");
    const account = raw ? JSON.parse(raw) : {};
    const nextProfile = { ...(account.profile || {}), ...profile };
    this.storage.set("m4f:account", JSON.stringify({
      ...account,
      displayName: profile.displayName.trim(),
      profile: nextProfile,
    }));
    this.storage.set(
      `m4f:public-profile:${memberId}:v1`,
      JSON.stringify({ ...nextProfile, privacy }),
    );
  }

  privacy(memberId: string): ProfilePrivacy {
    try {
      const raw = this.storage.get(`m4f:profile-privacy:${memberId}:v1`);
      return normalizeProfilePrivacy(raw ? JSON.parse(raw) : null);
    } catch {
      return defaultProfilePrivacy;
    }
  }

  savePrivacy(memberId: string, profile: ProfileDetails, privacy: ProfilePrivacy): void {
    this.storage.set(`m4f:profile-privacy:${memberId}:v1`, JSON.stringify(privacy));
    this.storage.set(
      `m4f:public-profile:${memberId}:v1`,
      JSON.stringify({ ...profile, privacy }),
    );
  }

  signOut(): void {
    this.storage.remove("m4f:return-to");
    this.storage.remove("m4f:session");
  }

  clearLocalAccount(): void {
    this.storage.removeByPrefix("m4f:");
  }
}
