import { requireCapability, type Principal } from "@/modules/team/domain/capabilities";
import type { StoreQuote, StoreRecipient } from "./quote";
export type PaymentStatus = "not_started" | "pending" | "paid" | "failed" | "refunded";
export type FulfillmentStatus = "not_started" | "pending" | "fulfilled" | "failed";
export type StoreOrder = { id: string; memberId: string; productId: string; recipient?: StoreRecipient; quantity: number; unitPrice: number; currency: string; payment: PaymentStatus; fulfillment: FulfillmentStatus };
export function createOrder(input: { id: string; memberId: string; productId: string; recipient?: StoreRecipient; quantity: number; unitPrice: number | null; currency: string }): StoreOrder {
  if (!input.memberId || !input.productId || !Number.isInteger(input.quantity) || input.quantity < 1) throw new Error("invalid_order");
  const unitPrice = input.unitPrice;
  if (unitPrice === null || !Number.isFinite(unitPrice) || unitPrice < 0 || !input.currency.trim()) throw new Error("verified_price_required");
  return { ...input, unitPrice, payment: "not_started", fulfillment: "not_started" };
}
export function markPayment(order: StoreOrder, status: PaymentStatus): StoreOrder {
  if (order.payment === "paid" || order.payment === "refunded") throw new Error("payment_terminal");
  if (status === "pending" && order.payment !== "not_started" && order.payment !== "failed") throw new Error("payment_retry_not_allowed");
  if ((status === "paid" || status === "failed") && order.payment !== "pending") throw new Error("payment_not_pending");
  if (status === "refunded") throw new Error("refund_provider_required");
  return { ...order, payment: status };
}
export function updateFulfillment(order: StoreOrder, status: FulfillmentStatus): StoreOrder {
  if (order.payment !== "paid") throw new Error("order_not_paid");
  const allowed: Record<FulfillmentStatus, FulfillmentStatus[]> = {
    not_started: ["pending", "failed"], pending: ["fulfilled", "failed"], failed: ["pending"], fulfilled: []
  };
  if (!allowed[order.fulfillment].includes(status)) throw new Error("invalid_fulfillment_transition");
  return { ...order, fulfillment: status };
}

export function createOrderFromAcceptedQuote(quote: StoreQuote, orderId: string): StoreOrder {
  if (quote.status !== "accepted" || quote.unitPrice === null || !quote.currency) throw new Error("accepted_quote_required");
  return createOrder({ id: orderId, memberId: quote.memberId, productId: quote.productId, quantity: quote.quantity, recipient: quote.recipient, unitPrice: quote.unitPrice, currency: quote.currency });
}

export function startPayment(order: StoreOrder, member: Principal): StoreOrder {
  if (!member.authenticated || member.memberId !== order.memberId) throw new Error("order_owner_required");
  return markPayment(order, "pending");
}

export function completePayment(order: StoreOrder, member: Principal): StoreOrder {
  if (!member.authenticated || member.memberId !== order.memberId) throw new Error("order_owner_required");
  return markPayment(order, "paid");
}

export function fulfillPaidOrder(order: StoreOrder, manager: Principal): StoreOrder {
  requireCapability(manager, "store:manage");
  return updateFulfillment(order, "fulfilled");
}

export function failPayment(order: StoreOrder, member: Principal): StoreOrder {
  if (!member.authenticated || member.memberId !== order.memberId) throw new Error("order_owner_required");
  return markPayment(order, "failed");
}

export function setOrderFulfillment(order: StoreOrder, manager: Principal, status: Exclude<FulfillmentStatus, "not_started">): StoreOrder {
  requireCapability(manager, "store:manage");
  return updateFulfillment(order, status);
}

export function calculateOrderTotal(order: Pick<StoreOrder, "quantity" | "unitPrice">): number {
  if (!Number.isInteger(order.quantity) || order.quantity < 1 || !Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    throw new Error("invalid_order_amount");
  }
  return Number((order.quantity * order.unitPrice).toFixed(2));
}
