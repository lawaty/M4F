import type { BrowserStorage } from "@/platform/data/storage";

export function readDemoDisplayName(memberId: string, storage: BrowserStorage, fallback = memberId): string {
  try {
    const publicProfile = storage.get(`m4f:public-profile:${memberId}:v1`);
    if (publicProfile) {
      const profile = JSON.parse(publicProfile) as { displayName?: unknown };
      if (typeof profile.displayName === "string" && profile.displayName.trim()) return profile.displayName.trim();
    }
    if (memberId === "demo-member") {
      const raw = storage.get("m4f:account");
      if (raw) {
        const account = JSON.parse(raw) as { displayName?: unknown; profile?: { displayName?: unknown } };
        const name = account.profile?.displayName ?? account.displayName;
        if (typeof name === "string" && name.trim()) return name.trim();
      }
    }
  } catch {
    // Fall back to the stable demo identity when local profile data is unavailable.
  }
  return fallback;
}
