import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { StoreProduct } from "@/platform/data/contracts";
import type { StoreOrder } from "../domain/order";
import { StoreOrderList } from "./store-order-list";

const products: StoreProduct[] = [
  { id: "diamonds", name: "Diamonds", description: "Top-up", priceLabel: "Quote required", category: "Top-up" },
];

const orders: StoreOrder[] = [
  {
    id: "order-1",
    memberId: "member-1",
    productId: "diamonds",
    quantity: 2,
    unitPrice: 5,
    currency: "USD",
    payment: "not_started",
    fulfillment: "not_started",
  },
];

const actions = {
  onRetry: vi.fn(),
  onSelectOrder: vi.fn(),
  onStartPayment: vi.fn(),
  onFinishPayment: vi.fn(),
  onFailPayment: vi.fn(),
  onFulfill: vi.fn(),
};

function render(overrides: Partial<ComponentProps<typeof StoreOrderList>> = {}) {
  return renderToStaticMarkup(createElement(StoreOrderList, {
    manager: false,
    memberId: "member-1",
    ready: true,
    loadError: false,
    onRetry: actions.onRetry,
    visibleOrders: orders,
    items: products,
    onSelectOrder: actions.onSelectOrder,
    onStartPayment: actions.onStartPayment,
    onFinishPayment: actions.onFinishPayment,
    onFailPayment: actions.onFailPayment,
    onFulfill: actions.onFulfill,
    ...overrides,
  }));
}

describe("Store order list presentation [US-I04, US-I05]", () => {
  it("renders the member's order and its next permitted action", () => {
    const html = render();
    expect(html).toContain("Diamonds");
    expect(html).toContain("عرض تفاصيل الطلب");
    expect(html).toContain("بدء محاكاة الدفع");
  });

  it("distinguishes restore failure from a genuinely empty order history", () => {
    const failed = render({ loadError: true, visibleOrders: [] });
    const empty = render({ visibleOrders: [] });
    expect(failed).toContain("تعذر استعادة سجل الطلبات المحفوظ");
    expect(failed).not.toContain("لم يتم إنشاء طلبات بعد");
    expect(empty).toContain("لم يتم إنشاء طلبات بعد");
  });
});
