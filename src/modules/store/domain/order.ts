export type PaymentStatus = "not_started" | "pending" | "paid" | "failed" | "refunded";
export type FulfillmentStatus = "not_started" | "pending" | "fulfilled" | "failed";
export type DemoOrder = { id: string; memberId: string; productId: string; quantity: number; unitPrice: number; currency: string; payment: PaymentStatus; fulfillment: FulfillmentStatus };
export function createOrder(input: { id: string; memberId: string; productId: string; quantity: number; unitPrice: number | null; currency: string }): DemoOrder {
  if (!input.memberId || !input.productId || !Number.isInteger(input.quantity) || input.quantity < 1) throw new Error("invalid_order");
  const unitPrice = input.unitPrice;
  if (unitPrice === null || !Number.isFinite(unitPrice) || unitPrice < 0 || !input.currency.trim()) throw new Error("verified_price_required");
  return { ...input, unitPrice, payment: "not_started", fulfillment: "not_started" };
}
export function markPayment(order: DemoOrder, status: PaymentStatus): DemoOrder {
  if (order.payment !== "not_started" && order.payment !== "pending") throw new Error("payment_terminal");
  if (status === "paid" && order.payment !== "pending") throw new Error("payment_not_pending");
  return { ...order, payment: status };
}
export function updateFulfillment(order: DemoOrder, status: FulfillmentStatus): DemoOrder {
  if (order.payment !== "paid") throw new Error("order_not_paid");
  return { ...order, fulfillment: status };
}
