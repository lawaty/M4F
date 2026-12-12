export type NotificationKind = "reply" | "accepted_answer" | "guide_update" | "team_application" | "order_update" | "system";
export type M4FNotification = { id: string; memberId: string; kind: NotificationKind; title: string; body: string; createdAt: string; readAt: string | null; targetPath?: string };
export function markNotificationRead(notification: M4FNotification, readAt: string): M4FNotification {
  return notification.readAt ? notification : { ...notification, readAt };
}
export function markAllNotificationsRead(items: M4FNotification[], readAt: string): M4FNotification[] {
  return items.map(item => markNotificationRead(item, readAt));
}
