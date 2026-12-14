import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { StoreQuote } from "../domain/quote";
import type { StoreOrder } from "../domain/order";
import type { StoreRepository } from "../application/store-repository";

const STORAGE_KEY = "m4f:store-workflows:v1";
export class MockStoreRepository implements StoreRepository {
  private quotes: StoreQuote[];
  private orders: StoreOrder[];
  constructor(quotes: StoreQuote[] = [], orders: StoreOrder[] = [], private readonly storage: BrowserStorage = new LocalBrowserStorage()) {
    this.quotes = quotes.map(item => ({ ...item }));
    this.orders = orders.map(item => ({ ...item }));
  }
  load(): { quotes: StoreQuote[]; orders: StoreOrder[] } {
    try { this.storage.assertAvailable?.(); const raw = this.storage.get(STORAGE_KEY); if (raw !== null) { const saved: unknown = JSON.parse(raw); if (!saved || typeof saved !== "object" || !Array.isArray((saved as { quotes?: unknown }).quotes) || !Array.isArray((saved as { orders?: unknown }).orders)) throw new Error("store_storage_corrupt"); const state = saved as { quotes: StoreQuote[]; orders: StoreOrder[] }; this.restore(state.quotes, state.orders); } }
    catch { throw new Error("store_storage_unavailable"); }
    return { quotes: this.listQuotes(), orders: this.listOrders() };
  }
  persist(): void {
    try { this.storage.set(STORAGE_KEY, JSON.stringify({ quotes: this.quotes, orders: this.orders })); }
    catch { throw new Error("store_storage_unavailable"); }
  }
  listQuotes(): StoreQuote[] { return this.quotes.map(item => ({ ...item })); }
  listOrders(): StoreOrder[] { return this.orders.map(item => ({ ...item })); }
  saveQuote(quote: StoreQuote): void {
    this.quotes = this.quotes.some(item => item.id === quote.id) ? this.quotes.map(item => item.id === quote.id ? { ...quote } : item) : [...this.quotes, { ...quote }];
  }
  saveOrder(order: StoreOrder): void {
    this.orders = this.orders.some(item => item.id === order.id) ? this.orders.map(item => item.id === order.id ? { ...order } : item) : [...this.orders, { ...order }];
  }
  restore(quotes: StoreQuote[], orders: StoreOrder[]): void {
    this.quotes = quotes.map(item => ({ ...item }));
    this.orders = orders.map(item => ({ ...item }));
  }
}
