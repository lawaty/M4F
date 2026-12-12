import type { StoreQuote } from "../domain/quote";
import type { DemoOrder } from "../domain/order";
import type { StoreRepository } from "../application/store-repository";

export class DemoStoreRepository implements StoreRepository {
  private quotes: StoreQuote[];
  private orders: DemoOrder[];

  constructor(quotes: StoreQuote[] = [], orders: DemoOrder[] = []) {
    this.quotes = quotes.map(item => ({ ...item }));
    this.orders = orders.map(item => ({ ...item }));
  }

  load(): { quotes: StoreQuote[]; orders: DemoOrder[] } {
    if (typeof window !== "undefined") {
      try { const raw=localStorage.getItem("m4f:store-workflows:v1"); if(raw){const saved=JSON.parse(raw) as {quotes?:StoreQuote[];orders?:DemoOrder[]};this.restore(saved.quotes||[],saved.orders||[]);} } catch { /* retain in-memory demo state */ }
    }
    return { quotes:this.listQuotes(), orders:this.listOrders() };
  }
  persist(): void {
    if (typeof window !== "undefined") {
      try { localStorage.setItem("m4f:store-workflows:v1",JSON.stringify({quotes:this.quotes,orders:this.orders})); }
      catch { throw new Error("store_storage_unavailable"); }
    }
  }

  listQuotes(): StoreQuote[] { return this.quotes.map(item => ({ ...item })); }
  listOrders(): DemoOrder[] { return this.orders.map(item => ({ ...item })); }

  saveQuote(quote: StoreQuote): void {
    this.quotes = this.quotes.some(item => item.id === quote.id)
      ? this.quotes.map(item => item.id === quote.id ? { ...quote } : item)
      : [...this.quotes, { ...quote }];
  }

  saveOrder(order: DemoOrder): void {
    this.orders = this.orders.some(item => item.id === order.id)
      ? this.orders.map(item => item.id === order.id ? { ...order } : item)
      : [...this.orders, { ...order }];
  }

  restore(quotes: StoreQuote[], orders: DemoOrder[]): void {
    this.quotes = quotes.map(item => ({ ...item }));
    this.orders = orders.map(item => ({ ...item }));
  }
}
