import { describe, expect, it, vi } from "vitest";

import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { StoreRepository } from "./store-repository";
import { createStoreWorkflowService } from "./store-workflow-service";

function createRepository(): StoreRepository {
  let quotes: ReturnType<StoreRepository["listQuotes"]> = [];
  let orders: ReturnType<StoreRepository["listOrders"]> = [];
  return {
    load: () => ({ quotes: [...quotes], orders: [...orders] }),
    persist: vi.fn(),
    listQuotes: () => [...quotes],
    listOrders: () => [...orders],
    saveQuote: quote => { quotes = [...quotes.filter(item => item.id !== quote.id), quote]; },
    saveOrder: order => { orders = [...orders.filter(item => item.id !== order.id), order]; },
    restore: (nextQuotes, nextOrders) => { quotes = [...nextQuotes]; orders = [...nextOrders]; },
  };
}

const member: Principal = {
  memberId: "member-1",
  authenticated: true,
  verified: true,
  teamMember: false,
  capabilities: [],
};

const manager: Principal = {
  memberId: "manager-1",
  authenticated: true,
  verified: true,
  teamMember: true,
  capabilities: ["store:manage"],
};

describe("Store workflow application service [US-I04, US-I05]", () => {
  it("persists a quote request with its recipient and quantity", () => {
    const repository = createRepository();
    const service = createStoreWorkflowService({
      repository,
      notifications: { add: vi.fn().mockResolvedValue(undefined) } as unknown as NotificationRepository,
      principal: member,
    });

    const quote = service.requestQuote({
      id: "quote-1",
      productId: "diamonds",
      recipient: { playerId: "12345678", serverId: "1234" },
      quantity: 2,
      createdAt: "2026-12-14T10:00:00.000Z",
    });

    expect(quote.memberId).toBe("member-1");
    expect(repository.listQuotes()).toEqual([quote]);
  });

  it("issues a manager quote and creates an order when the member accepts it", () => {
    const repository = createRepository();
    const notifications = { add: vi.fn().mockResolvedValue(undefined) } as unknown as NotificationRepository;
    const memberService = createStoreWorkflowService({ repository, notifications, principal: member });
    const managerService = createStoreWorkflowService({ repository, notifications, principal: manager });
    const quote = memberService.requestQuote({
      id: "quote-2",
      productId: "diamonds",
      recipient: { playerId: "12345678", serverId: "1234" },
      quantity: 3,
      createdAt: "2026-12-14T10:00:00.000Z",
    });

    const issued = managerService.issueQuote(quote, 4.5, "USD", "2026-12-14T10:05:00.000Z");
    expect(issued.status).toBe("quoted");
    expect(notifications.add).toHaveBeenCalledOnce();

    const accepted = memberService.acceptQuote(issued, "order-2");
    expect(accepted.quote.status).toBe("accepted");
    expect(accepted.order.payment).toBe("not_started");
    expect(repository.listOrders()).toEqual([accepted.order]);
  });

  it("enforces order ownership and manager capability through domain transitions", () => {
    const repository = createRepository();
    const notifications = { add: vi.fn().mockResolvedValue(undefined) } as unknown as NotificationRepository;
    const memberService = createStoreWorkflowService({ repository, notifications, principal: member });
    const managerService = createStoreWorkflowService({ repository, notifications, principal: manager });
    const quote = memberService.requestQuote({
      id: "quote-3",
      productId: "diamonds",
      recipient: { playerId: "12345678", serverId: "1234" },
      quantity: 1,
      createdAt: "2026-12-14T10:00:00.000Z",
    });
    const issued = managerService.issueQuote(quote, 1, "USD", "2026-12-14T10:05:00.000Z");
    const { order } = memberService.acceptQuote(issued, "order-3");

    expect(() => createStoreWorkflowService({
      repository,
      notifications,
      principal: { ...member, memberId: "other-member" },
    }).startPayment(order)).toThrow("order_owner_required");
    expect(() => memberService.fulfill(order, "pending")).toThrow("permission_denied");
  });
});
