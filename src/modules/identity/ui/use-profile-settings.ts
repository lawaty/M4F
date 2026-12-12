"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { MemberSummary, IdentityDataProvider } from "@/platform/data/contracts";
import type { BrowserStorage } from "@/platform/data/storage";
import type { Principal } from "@/modules/team/domain/capabilities";
import {
  defaultProfilePrivacy,
  normalizeProfilePrivacy,
  type ProfilePrivacy,
} from "../domain/profile-privacy";
import {
  defaultNotificationPreferences,
  normalizeNotificationPreferences,
  type NotificationPreferences,
} from "@/modules/notifications/domain/preferences";
import type { NotificationKind } from "@/modules/notifications/domain/notification";

export interface ProfileDraft {
  displayName: string;
  bio: string;
  playerId: string;
  rank: string;
}

const emptyProfile: ProfileDraft = {
  displayName: "",
  bio: "",
  playerId: "",
  rank: "",
};

export function useProfileSettings(
  identity: IdentityDataProvider,
  storage: BrowserStorage,
  principal: Principal,
) {
  const router = useRouter();
  const [member, setMember] = useState<MemberSummary | null>(null);
  const [draft, setDraft] = useState<ProfileDraft>(emptyProfile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState("lime");
  const [privacy, setPrivacy] = useState<ProfilePrivacy>(defaultProfilePrivacy);
  const [notificationPreferences, setNotificationPreferences] =
    useState<NotificationPreferences>(defaultNotificationPreferences);
  const [closeConfirmation, setCloseConfirmation] = useState("");
  const [closeError, setCloseError] = useState("");

  useEffect(() => {
    let live = true;
    identity.currentMember()
      .then(value => {
        if (live) setMember(value);
      })
      .catch(() => {
        if (live) setMember(null);
      });

    try {
      const raw = storage.get("m4f:account");
      const account = raw ? JSON.parse(raw) : null;
      const profile = account?.profile || {};
      setDraft({
        displayName: profile.displayName || account?.displayName || "",
        bio: profile.bio || "",
        playerId: profile.playerId || "",
        rank: profile.rank || "",
      });
    } catch {
      setDraft(emptyProfile);
    }

    setTheme(storage.get("m4f:theme") || "dark");
    setAccent(storage.get("m4f:accent") || "lime");

    try {
      const raw = storage.get(`m4f:notification-preferences:${principal.memberId}:v1`);
      setNotificationPreferences(
        normalizeNotificationPreferences(raw ? JSON.parse(raw) : null),
      );
    } catch {
      setNotificationPreferences(defaultNotificationPreferences);
    }

    try {
      const raw = storage.get(`m4f:profile-privacy:${principal.memberId}:v1`);
      setPrivacy(normalizeProfilePrivacy(raw ? JSON.parse(raw) : null));
    } catch {
      setPrivacy(defaultProfilePrivacy);
    }

    setReady(true);
    return () => {
      live = false;
    };
  }, [identity, storage, principal.memberId]);

  function save(): void {
    if (!draft.displayName.trim()) {
      setMessage("اسم العرض مطلوب.");
      return;
    }

    try {
      const raw = storage.get("m4f:account");
      const account = raw ? JSON.parse(raw) : {};
      const profile = { ...(account.profile || {}), ...draft };
      storage.set("m4f:account", JSON.stringify({
        ...account,
        displayName: draft.displayName.trim(),
        profile,
      }));
      storage.set(
        `m4f:public-profile:${principal.memberId}:v1`,
        JSON.stringify({ ...profile, privacy }),
      );
      setDraft(profile);
      window.dispatchEvent(new Event("m4f:profile-changed"));
      setEditing(false);
      setMessage("تم حفظ التغييرات في ملف العرض التجريبي.");
    } catch {
      setMessage("تعذر حفظ التغييرات على هذا المتصفح.");
    }
  }

  function signOut(): void {
    storage.remove("m4f:return-to");
    storage.remove("m4f:session");
    window.dispatchEvent(new Event("m4f:session-changed"));
    router.push("/login");
  }

  function changeTheme(value: string): void {
    setTheme(value);
    storage.set("m4f:theme", value);
    window.dispatchEvent(new Event("m4f:preferences-changed"));
  }

  function changeAccent(value: string): void {
    const safe = ["lime", "ocean", "violet", "rose"].includes(value) ? value : "lime";
    setAccent(safe);
    storage.set("m4f:accent", safe);
    window.dispatchEvent(new Event("m4f:preferences-changed"));
  }

  function savePrivacy(next: ProfilePrivacy): void {
    setPrivacy(next);
    try {
      storage.set(`m4f:profile-privacy:${principal.memberId}:v1`, JSON.stringify(next));
      storage.set(
        `m4f:public-profile:${principal.memberId}:v1`,
        JSON.stringify({ ...draft, privacy: next }),
      );
      setMessage("تم حفظ إعدادات الخصوصية على هذا المتصفح.");
    } catch {
      setMessage("تعذر حفظ إعدادات الخصوصية.");
    }
  }

  function changeNotificationPreference(kind: NotificationKind, enabled: boolean): void {
    const next = { ...notificationPreferences, [kind]: enabled };
    setNotificationPreferences(next);
    try {
      storage.set(
        `m4f:notification-preferences:${principal.memberId}:v1`,
        JSON.stringify(next),
      );
      setMessage("تم حفظ تفضيلات الإشعارات.");
    } catch {
      setMessage("تعذر حفظ تفضيلات الإشعارات.");
    }
  }

  function closeAccount(): void {
    if (closeConfirmation !== "حذف حسابي") {
      setCloseError("اكتب «حذف حسابي» لتأكيد حذف بيانات العرض التجريبي.");
      return;
    }
    storage.removeByPrefix("m4f:");
    window.location.assign("/register");
  }

  return {
    member,
    draft,
    setDraft,
    editing,
    setEditing,
    message,
    ready,
    theme,
    accent,
    privacy,
    notificationPreferences,
    closeConfirmation,
    setCloseConfirmation,
    closeError,
    save,
    signOut,
    changeTheme,
    changeAccent,
    savePrivacy,
    changeNotificationPreference,
    closeAccount,
  };
}
