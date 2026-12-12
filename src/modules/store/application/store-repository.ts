import type { DemoOrder } from "../domain/order";
import type { StoreQuote } from "../domain/quote";

export interface StoreRepository {
  load(): { quotes: StoreQuote[]; orders: DemoOrder[] };
  persist(): void;
  listQuotes(): StoreQuote[];
  listOrders(): DemoOrder[];
  saveQuote(quote: StoreQuote): void;
  saveOrder(order: DemoOrder): void;
  restore(quotes: StoreQuote[], orders: DemoOrder[]): void;
}
