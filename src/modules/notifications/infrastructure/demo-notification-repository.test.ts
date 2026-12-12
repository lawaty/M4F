import { describe, expect, it } from "vitest";
import { DemoNotificationRepository } from "./demo-notification-repository";
describe("demo notification adapter [US-J01]", () => {
  it("adds notifications without leaking them to another member", async () => { const repository = new DemoNotificationRepository(); await repository.add({id:"n4",memberId:"demo-member",kind:"system",title:"Test",body:"Body",createdAt:"now",readAt:null}); expect(await repository.list("demo-member")).toHaveLength(4); expect(await repository.list("another-member")).toHaveLength(0); });
  it("isolates notifications by member", async () => {
    const repository = new DemoNotificationRepository();
    expect(await repository.list("demo-member")).toHaveLength(3);
    expect(await repository.list("another-member")).toHaveLength(0);
  });
});
