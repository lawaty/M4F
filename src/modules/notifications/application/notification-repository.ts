import type { M4FNotification } from "../domain/notification";
export interface NotificationRepository { list(memberId: string): Promise<M4FNotification[]>; save(items: M4FNotification[]): Promise<void>; add(notification: M4FNotification): Promise<void> }
