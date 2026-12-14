import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { StoreQuote, StoreQuoteStatus } from "../domain/quote";
import type { StoreOrder, PaymentStatus, FulfillmentStatus } from "../domain/order";
import type { StoreRepository } from "../application/store-repository";

const STORAGE_KEY = "m4f:store-workflows:v1";
const QUOTE_STATUSES: StoreQuoteStatus[] = ["requested", "quoted", "accepted", "declined", "expired"];
const PAYMENT_STATUSES: PaymentStatus[] = ["not_started", "pending", "paid", "failed", "refunded"];
const FULFILLMENT_STATUSES: FulfillmentStatus[] = ["not_started", "pending", "fulfilled", "failed"];

function isRecipient(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const recipient = value as Record<string, unknown>;
  return typeof recipient.playerId === "string" && /^\d+$/.test(recipient.playerId)
    && typeof recipient.serverId === "string" && /^\d+$/.test(recipient.serverId);
}

function isQuote(value: unknown): value is StoreQuote {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const quote = value as Record<string, unknown>;
  return typeof quote.id === "string"
    && typeof quote.memberId === "string"
    && typeof quote.productId === "string"
    && isRecipient(quote.recipient)
    && typeof quote.quantity === "number" && Number.isInteger(quote.quantity) && quote.quantity > 0
    && QUOTE_STATUSES.includes(quote.status as StoreQuoteStatus)
    && typeof quote.createdAt === "string"
    && (quote.unitPrice === null || (typeof quote.unitPrice === "number" && Number.isFinite(quote.unitPrice) && quote.unitPrice >= 0))
    && (quote.currency === null || (typeof quote.currency === "string" && /^[A-Z]{3}$/.test(quote.currency)))
    && (quote.quotedBy === undefined || typeof quote.quotedBy === "string")
    && (quote.quotedAt === undefined || typeof quote.quotedAt === "string");
}

function isOrder(value: unknown): value is StoreOrder {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const order = value as Record<string, unknown>;
  return typeof order.id === "string"
    && typeof order.memberId === "string"
    && typeof order.productId === "string"
    && (order.recipient === undefined || isRecipient(order.recipient))
    && typeof order.quantity === "number" && Number.isInteger(order.quantity) && order.quantity > 0
    && typeof order.unitPrice === "number" && Number.isFinite(order.unitPrice) && order.unitPrice >= 0
    && typeof order.currency === "string" && /^[A-Z]{3}$/.test(order.currency)
    && PAYMENT_STATUSES.includes(order.payment as PaymentStatus)
    && FULFILLMENT_STATUSES.includes(order.fulfillment as FulfillmentStatus);
}

export class MockStoreRepository implements StoreRepository {
  private quotes: StoreQuote[];
  private orders: StoreOrder[];

  constructor(quotes: StoreQuote[] = [], orders: StoreOrder[] = [], private readonly storage: BrowserStorage = new LocalBrowserStorage()) {
    this.quotes = quotes.map(item => ({ ...item }));
    this.orders = orders.map(item => ({ ...item }));
  }

  load(): { quotes: StoreQuote[]; orders: StoreOrder[] } {
    try {
      this.storage.assertAvailable?.();
      const raw = this.storage.get(STORAGE_KEY);
      if (raw !== null) {
        const saved: unknown = JSON.parse(raw);
        if (!saved || typeof saved !== "object" || Array.isArray(saved)) throw new Error();
        const state = saved as Record<string, unknown>;
        const quotes = state.quotes;
        const orders = state.orders;
        if (!Array.isArray(quotes) || !quotes.every(isQuote)
          || !Array.isArray(orders) || !orders.every(isOrder)) throw new Error();
        this.restore(quotes, orders);
      }
    } catch {
      throw new Error("store_storage_unavailable");
    }
    return { quotes: this.listQuotes(), orders: this.listOrders() };
  }

  persist(): void {
    try {
      this.storage.set(STORAGE_KEY, JSON.stringify({ quotes: this.quotes, orders: this.orders }));
    } catch {
      throw new Error("store_storage_unavailable");
    }
  }

  listQuotes(): StoreQuote[] { return this.quotes.map(item => ({ ...item, recipient: { ...item.recipient } })); }
  listOrders(): StoreOrder[] { return this.orders.map(item => ({ ...item, recipient: item.recipient ? { ...item.recipient } : undefined })); }

  saveQuote(quote: StoreQuote): void {
    if (!isQuote(quote)) throw new Error("store_quote_invalid");
    this.quotes = this.quotes.some(item => item.id === quote.id) ? this.quotes.map(item => item.id === quote.id ? { ...quote } : item) : [...this.quotes, { ...quote }];
  }

  saveOrder(order: StoreOrder): void {
    if (!isOrder(order)) throw new Error("store_order_invalid");
    this.orders = this.orders.some(item => item.id === order.id) ? this.orders.map(item => item.id === order.id ? { ...order } : item) : [...this.orders, { ...order }];
  }

  restore(quotes: StoreQuote[], orders: StoreOrder[]): void {
    if (!quotes.every(isQuote) || !orders.every(isOrder)) throw new Error("store_snapshot_invalid");
    this.quotes = quotes.map(item => ({ ...item, recipient: { ...item.recipient } }));
    this.orders = orders.map(item => ({ ...item, recipient: item.recipient ? { ...item.recipient } : undefined }));
  }
}
