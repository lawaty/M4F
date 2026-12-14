import { describe, expect, it } from "vitest";
import { createOrder } from "../domain/order";
import { createStoreQuoteRequest } from "../domain/quote";
import { MockStoreRepository } from "./mock-store-repository";

const member = { memberId: "member", authenticated: true, teamMember: false, capabilities: [] as never[] };
const quote = createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "123456789", serverId: "2001" }, quantity: 1, createdAt: "now" }, member);
const order = createOrder({ id: "o", memberId: "member", productId: "p", quantity: 1, unitPrice: 5, currency: "USD" });

describe("mock store repository [US-I04, US-I05]", () => {
  it("stores quote and order state without leaking mutable references", () => {
    const repository = new MockStoreRepository();
    repository.saveQuote(quote);
    repository.saveOrder(order);
    const quotes = repository.listQuotes();
    const orders = repository.listOrders();
    quotes.pop();
    orders.pop();
    expect(repository.listQuotes()).toHaveLength(1);
    expect(repository.listOrders()).toHaveLength(1);
  });
  it("updates an existing quote and order rather than duplicating them", () => {
    const repository = new MockStoreRepository([quote], [order]);
    repository.saveQuote({ ...quote, status: "declined" });
    repository.saveOrder({ ...order, payment: "pending" });
    expect(repository.listQuotes()).toHaveLength(1);
    expect(repository.listQuotes()[0].status).toBe("declined");
    expect(repository.listOrders()).toHaveLength(1);
    expect(repository.listOrders()[0].payment).toBe("pending");
  });
  it("restores persisted state", () => {
    const repository = new MockStoreRepository();
    repository.restore([quote], [order]);
    expect(repository.listQuotes()).toEqual([quote]);
    expect(repository.listOrders()).toEqual([order]);
  });

  it("does not turn corrupted persisted data into a successful empty state", () => {
    const storage = {
      get: () => "{broken",
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    const repository = new MockStoreRepository([], [], storage);

    expect(() => repository.load()).toThrow("store_storage_unavailable");
  });

  it("rejects structurally invalid quote and order records", () => {
    const storage = {
      get: () => JSON.stringify({ quotes: [{ id: "q", status: "unknown" }], orders: [] }),
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    expect(() => new MockStoreRepository([], [], storage).load()).toThrow("store_storage_unavailable");
  });

  it("surfaces blocked local storage rather than silently losing order history", () => {
    const storage = {
      get: () => { throw new Error("storage_blocked"); },
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    const repository = new MockStoreRepository([], [], storage);

    expect(() => repository.load()).toThrow("store_storage_unavailable");
  });
});
