import { describe, expect, it } from "vitest";
import { defaultNotificationPreferences, normalizeNotificationPreferences } from "./preferences";

describe("notification preferences", () => {
  it("enables all notification kinds by default", () => {
    expect(defaultNotificationPreferences.reply).toBe(true);
    expect(Object.values(defaultNotificationPreferences).every(Boolean)).toBe(true);
  });

  it("normalizes partial and malformed saved settings safely", () => {
    expect(normalizeNotificationPreferences({ reply: false, order_update: "off" })).toEqual({
      reply: false,
      accepted_answer: true,
      guide_update: true,
      team_application: true,
      order_update: true,
      system: true,
    });
    expect(normalizeNotificationPreferences(null)).toEqual(defaultNotificationPreferences);
  });
});
