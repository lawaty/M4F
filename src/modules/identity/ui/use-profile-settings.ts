"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { MemberSummary, IdentityDataProvider } from "@/platform/data/contracts";
import type { ProfileSettingsRepository, ProfileDetails } from "../application/profile-settings-repository";
import type { AppearancePreferencesRepository } from "@/platform/preferences/appearance-preferences";
import type { NotificationPreferencesRepository } from "@/modules/notifications/application/notification-preferences-repository";
import type { Principal } from "@/modules/team/domain/capabilities";
import { defaultProfilePrivacy, type ProfilePrivacy } from "../domain/profile-privacy";
import { defaultNotificationPreferences, type NotificationPreferences } from "@/modules/notifications/domain/preferences";
import type { NotificationKind } from "@/modules/notifications/domain/notification";

export type ProfileDraft = ProfileDetails;

export function useProfileSettings(
  identity: IdentityDataProvider,
  profileSettings: ProfileSettingsRepository,
  appearance: AppearancePreferencesRepository,
  notificationPreferencesRepository: NotificationPreferencesRepository,
  principal: Principal,
) {
  const router = useRouter();
  const [member, setMember] = useState<MemberSummary | null>(null);
  const [draft, setDraft] = useState<ProfileDraft>({ displayName: "", bio: "", playerId: "", rank: "" });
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

    setDraft(profileSettings.loadProfile());
    setTheme(appearance.theme());
    setAccent(appearance.accent());
    setNotificationPreferences(notificationPreferencesRepository.load(principal.memberId));
    setPrivacy(profileSettings.privacy(principal.memberId));

    setReady(true);
    return () => {
      live = false;
    };
  }, [identity, profileSettings, appearance, notificationPreferencesRepository, principal.memberId]);

  function save(): void {
    if (!draft.displayName.trim()) {
      setMessage("اسم العرض مطلوب.");
      return;
    }

    try {
      profileSettings.saveProfile(principal.memberId, draft, privacy);
      setDraft({ ...draft, displayName: draft.displayName.trim() });
      window.dispatchEvent(new Event("m4f:profile-changed"));
      setEditing(false);
      setMessage("تم حفظ التغييرات في ملف العرض التجريبي.");
    } catch {
      setMessage("تعذر حفظ التغييرات على هذا المتصفح.");
    }
  }

  function signOut(): void {
    profileSettings.signOut();
    window.dispatchEvent(new Event("m4f:session-changed"));
    router.push("/login");
  }

  function changeTheme(value: string): void {
    setTheme(value);
    appearance.saveTheme(value);
    window.dispatchEvent(new Event("m4f:preferences-changed"));
  }

  function changeAccent(value: string): void {
    const safe = ["lime", "ocean", "violet", "rose"].includes(value) ? value : "lime";
    setAccent(safe);
    appearance.saveAccent(safe);
    window.dispatchEvent(new Event("m4f:preferences-changed"));
  }

  function savePrivacy(next: ProfilePrivacy): void {
    setPrivacy(next);
    try {
      profileSettings.savePrivacy(principal.memberId, draft, next);
      setMessage("تم حفظ إعدادات الخصوصية على هذا المتصفح.");
    } catch {
      setMessage("تعذر حفظ إعدادات الخصوصية.");
    }
  }

  function changeNotificationPreference(kind: NotificationKind, enabled: boolean): void {
    const next = { ...notificationPreferences, [kind]: enabled };
    setNotificationPreferences(next);
    try {
      notificationPreferencesRepository.save(principal.memberId, next);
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
    profileSettings.clearLocalAccount();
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
