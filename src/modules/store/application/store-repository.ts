import type { StoreOrder } from "../domain/order";
import type { StoreQuote } from "../domain/quote";

export interface StoreRepository {
  load(): { quotes: StoreQuote[]; orders: StoreOrder[] };
  persist(): void;
  listQuotes(): StoreQuote[];
  listOrders(): StoreOrder[];
  saveQuote(quote: StoreQuote): void;
  saveOrder(order: StoreOrder): void;
  restore(quotes: StoreQuote[], orders: StoreOrder[]): void;
}
