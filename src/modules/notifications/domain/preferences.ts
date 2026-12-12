import type { NotificationKind } from "./notification";

export type NotificationPreferences = Record<NotificationKind, boolean>;

export const defaultNotificationPreferences: NotificationPreferences = {
  reply: true,
  accepted_answer: true,
  guide_update: true,
  team_application: true,
  order_update: true,
  system: true,
};

export function normalizeNotificationPreferences(value: unknown): NotificationPreferences {
  if (!value || typeof value !== "object") return { ...defaultNotificationPreferences };
  const candidate = value as Partial<Record<NotificationKind, unknown>>;
  return Object.fromEntries(
    (Object.keys(defaultNotificationPreferences) as NotificationKind[]).map(kind => [
      kind,
      typeof candidate[kind] === "boolean" ? candidate[kind] : defaultNotificationPreferences[kind],
    ]),
  ) as NotificationPreferences;
}
