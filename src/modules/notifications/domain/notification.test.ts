import { describe, expect, it } from "vitest";
import { markAllNotificationsRead, markNotificationRead, type M4FNotification } from "./notification";
describe("notification read state [US-J01]", () => {
  const item: M4FNotification = { id: "n1", memberId: "m", kind: "reply", title: "رد جديد", body: "هناك رد على منشورك.", createdAt: "now", readAt: null };
  it("marks one notification read without mutating the original", () => {
    expect(markNotificationRead(item, "later").readAt).toBe("later");
    expect(item.readAt).toBeNull();
  });
  it("marks all notifications read and preserves existing timestamps", () => {
    const result = markAllNotificationsRead([item, { ...item, id: "n2", readAt: "earlier" }], "later");
    expect(result.map(x => x.readAt)).toEqual(["later", "earlier"]);
  });
});
