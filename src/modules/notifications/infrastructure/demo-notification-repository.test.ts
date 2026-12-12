import { describe, expect, it } from "vitest";
import { DemoNotificationRepository } from "./demo-notification-repository";
describe("demo notification adapter [US-J01]", () => {
  it("isolates notifications by member", async () => {
    const repository = new DemoNotificationRepository();
    expect(await repository.list("demo-member")).toHaveLength(3);
    expect(await repository.list("another-member")).toHaveLength(0);
  });
});
