import { describe, expect, it } from "vitest";
import { notificationDestination } from "./destination";
import type { M4FNotification } from "./notification";

function notification(overrides: Partial<M4FNotification> = {}): M4FNotification {
  return { id: "notification-1", memberId: "member-1", kind: "reply", title: "Reply", body: "A new reply", createdAt: "2026-12-12T10:00:00.000Z", readAt: null, ...overrides };
}

describe("notificationDestination", () => {
  it("opens the originating post for contextual notifications", () => {
    expect(notificationDestination(notification({ targetPath: "/posts/post-123" }))).toBe("/posts/post-123");
  });
  it("rejects external and protocol-relative destinations", () => {
    expect(notificationDestination(notification({ targetPath: "https://evil.example" }))).toBe("/");
    expect(notificationDestination(notification({ targetPath: "//evil.example/path" }))).toBe("/");
  });
  it("preserves feature defaults for older notifications", () => {
    expect(notificationDestination(notification({ kind: "guide_update" }))).toBe("/guides");
    expect(notificationDestination(notification({ kind: "team_application" }))).toBe("/team");
    expect(notificationDestination(notification({ kind: "order_update" }))).toBe("/store");
    expect(notificationDestination(notification({ kind: "system" }))).toBe("/profile");
  });
});
