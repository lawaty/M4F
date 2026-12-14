import type { BrowserStorage } from "@/platform/data/storage";
import {
  defaultProfilePrivacy,
  normalizeProfilePrivacy,
  type ProfilePrivacy,
} from "../domain/profile-privacy";
import type { ProfileDetails, ProfileSettingsRepository } from "../application/profile-settings-repository";

function parseAccount(storage: BrowserStorage): Record<string, unknown> {
  storage.assertAvailable?.();
  const raw = storage.get("m4f:account");
  if (raw === null) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    return value as Record<string, unknown>;
  } catch {
    throw new Error("profile_account_storage_corrupt");
  }
}

function profileDetails(value: unknown, fallback: Record<string, unknown> = {}): ProfileDetails {
  if (value !== undefined && (!value || typeof value !== "object" || Array.isArray(value))) {
    throw new Error("profile_storage_corrupt");
  }
  const profile = (value || {}) as Record<string, unknown>;
  const fields = {
    displayName: profile.displayName ?? fallback.displayName ?? "",
    bio: profile.bio ?? "",
    playerId: profile.playerId ?? "",
    rank: profile.rank ?? "",
  };
  if (Object.values(fields).some(field => typeof field !== "string")) throw new Error("profile_storage_corrupt");
  return fields as ProfileDetails;
}

export class BrowserProfileSettingsRepository implements ProfileSettingsRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loadProfile(): ProfileDetails {
    const account = parseAccount(this.storage);
    return profileDetails(account.profile, account);
  }

  saveProfile(memberId: string, profile: ProfileDetails, privacy: ProfilePrivacy): void {
    const account = parseAccount(this.storage);
    if (account.profile !== undefined && (!account.profile || typeof account.profile !== "object" || Array.isArray(account.profile))) {
      throw new Error("profile_storage_corrupt");
    }
    const nextProfile = { ...(account.profile as Record<string, unknown> || {}), ...profile };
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
    this.storage.assertAvailable?.();
    const raw = this.storage.get(`m4f:profile-privacy:${memberId}:v1`);
    if (raw === null) return defaultProfilePrivacy;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      const value = parsed as Record<string, unknown>;
      if ((value.visibility !== undefined && value.visibility !== "public" && value.visibility !== "private")
        || (value.showPlayerId !== undefined && typeof value.showPlayerId !== "boolean")
        || (value.showRank !== undefined && typeof value.showRank !== "boolean")) throw new Error();
      return normalizeProfilePrivacy(value as Partial<ProfilePrivacy>);
    } catch {
      throw new Error("profile_privacy_storage_corrupt");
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
