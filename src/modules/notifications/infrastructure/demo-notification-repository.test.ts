import { describe, expect, it } from "vitest";
import type { BrowserStorage } from "@/platform/data/storage";
import { DemoNotificationRepository } from "./demo-notification-repository";

function memoryStorage(): BrowserStorage {
  const data = new Map<string, string>();
  return {
    get: (key) => data.get(key) ?? null,
    set: (key, value) => { data.set(key, value); },
    remove: (key) => { data.delete(key); },
    keys: (prefix = "") => [...data.keys()].filter((key) => key.startsWith(prefix)),
    removeByPrefix: (prefix) => { for (const key of [...data.keys()]) if (key.startsWith(prefix)) data.delete(key); },
  };
}

describe("demo notification adapter [US-J01]", () => {
  it("adds notifications without leaking them to another member", async () => { const repository = new DemoNotificationRepository(memoryStorage()); await repository.add({id:"n4",memberId:"demo-member",kind:"system",title:"Test",body:"Body",createdAt:"now",readAt:null}); expect(await repository.list("demo-member")).toHaveLength(4); expect(await repository.list("another-member")).toHaveLength(0); });
  it("rejects duplicate notification identifiers", async () => { const repository = new DemoNotificationRepository(memoryStorage()); const notification={id:"n4",memberId:"demo-member",kind:"system" as const,title:"Test",body:"Body",createdAt:"now",readAt:null}; await repository.add(notification); await expect(repository.add(notification)).rejects.toThrow("duplicate_notification_id"); });
  it("isolates notifications by member", async () => {
    const repository = new DemoNotificationRepository(memoryStorage());
    expect(await repository.list("demo-member")).toHaveLength(3);
    expect(await repository.list("another-member")).toHaveLength(0);
  });
});
