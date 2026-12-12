import { describe, expect, it } from "vitest";
import { completeDemoPayment, createOrder, createOrderFromAcceptedQuote, failDemoPayment, fulfillPaidOrder, markPayment, setOrderFulfillment, startDemoPayment, updateFulfillment } from "./order";
import { acceptStoreQuote, createStoreQuoteRequest, issueStoreQuote } from "./quote";
import type { Principal } from "@/modules/team/domain/capabilities";
describe("store order lifecycle [US-I04, US-I05]", () => {
  it("refuses to invent or accept an unknown price", () => expect(() => createOrder({ id: "o", memberId: "m", productId: "p", quantity: 1, unitPrice: null, currency: "" })).toThrow("verified_price_required"));
  it("requires a pending payment before marking paid", () => {
    const order = createOrder({ id: "o", memberId: "m", productId: "p", quantity: 2, unitPrice: 10, currency: "USD" });
    expect(() => markPayment(order, "paid")).toThrow("payment_not_pending");
    const pending = markPayment(order, "pending");
    const paid = markPayment(pending, "paid");
    expect(updateFulfillment(paid, "fulfilled").fulfillment).toBe("fulfilled");
  });
  it("does not fulfill an unpaid order", () => {
    const order = createOrder({ id: "o", memberId: "m", productId: "p", quantity: 1, unitPrice: 10, currency: "USD" });
    expect(() => updateFulfillment(order, "fulfilled")).toThrow("order_not_paid");
  });
});
