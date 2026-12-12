import { describe, expect, it } from "vitest";
import { calculateOrderTotal, completeDemoPayment, createOrder, createOrderFromAcceptedQuote, failDemoPayment, fulfillPaidOrder, markPayment, setOrderFulfillment, startDemoPayment, updateFulfillment } from "./order";
import { acceptStoreQuote, createStoreQuoteRequest, issueStoreQuote } from "./quote";
import type { Principal } from "@/modules/team/domain/capabilities";

const member: Principal = { memberId: "member", authenticated: true, teamMember: false, capabilities: [] };
const manager: Principal = { memberId: "manager", authenticated: true, teamMember: true, capabilities: ["store:manage"] };

describe("store order lifecycle [US-I04, US-I05]", () => {
  it("refuses to invent or accept an unknown price", () => {
    expect(() => createOrder({ id: "o", memberId: "m", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, unitPrice: null, currency: "" })).toThrow("verified_price_required");
  });
  it("calculates the confirmed order total and rejects invalid quantities", () => {
    const order = createOrder({ id: "o-total", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 3, unitPrice: 12.5, currency: "USD" });
    expect(calculateOrderTotal(order)).toBe(37.5);
    expect(() => calculateOrderTotal({ ...order, quantity: 0 })).toThrow("invalid_order_amount");
  });
  it("requires a pending payment before marking paid", () => {
    const order = createOrder({ id: "o", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 2, unitPrice: 10, currency: "USD" });
    expect(() => markPayment(order, "paid")).toThrow("payment_not_pending");
    const pending = markPayment(order, "pending");
    const paid = markPayment(pending, "paid");
    expect(paid.payment).toBe("paid");
  });
  it("does not fulfill an unpaid order", () => {
    const order = createOrder({ id: "o", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, unitPrice: 10, currency: "USD" });
    expect(() => updateFulfillment(order, "pending")).toThrow("order_not_paid");
  });
  it("creates an order only from an accepted quote and enforces member ownership", () => {
    const requested = createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, createdAt: "now" }, member);
    expect(() => createOrderFromAcceptedQuote(requested, "o")).toThrow("accepted_quote_required");
    const accepted = acceptStoreQuote(issueStoreQuote(requested, manager, 12.5, "USD", "now"), member);
    const order = createOrderFromAcceptedQuote(accepted, "o");
    expect(() => startDemoPayment(order, { ...member, memberId: "other" })).toThrow("order_owner_required");
    const pending = startDemoPayment(order, member);
    expect(completeDemoPayment(pending, member).payment).toBe("paid");
    const paid = completeDemoPayment(pending, member);
    expect(fulfillPaidOrder(setOrderFulfillment(paid, manager, "pending"), manager).fulfillment).toBe("fulfilled");
  });
  it("allows an explicit retry after a failed demo payment", () => {
    const order = createOrder({ id: "o-fail", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, unitPrice: 1, currency: "USD" });
    const failed = failDemoPayment(startDemoPayment(order, member), member);
    expect(failed.payment).toBe("failed");
    expect(() => completeDemoPayment(failed, member)).toThrow("payment_not_pending");
    const retry = startDemoPayment(failed, member);
    expect(retry.payment).toBe("pending");
    expect(completeDemoPayment(retry, member).payment).toBe("paid");
  });
  it("enforces explicit fulfillment transitions and manager capability", () => {
    const order = createOrder({ id: "o-status", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, unitPrice: 1, currency: "USD" });
    const paid = markPayment(markPayment(order, "pending"), "paid");
    expect(() => setOrderFulfillment(paid, manager, "fulfilled")).toThrow("invalid_fulfillment_transition");
    const pending = setOrderFulfillment(paid, manager, "pending");
    expect(setOrderFulfillment(pending, manager, "fulfilled").fulfillment).toBe("fulfilled");
    const failed = setOrderFulfillment(pending, manager, "failed");
    expect(setOrderFulfillment(failed, manager, "pending").fulfillment).toBe("pending");
    expect(() => setOrderFulfillment(paid, { ...manager, capabilities: [] }, "pending")).toThrow("permission_denied");
  });
});
