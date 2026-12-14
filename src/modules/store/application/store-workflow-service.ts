import type { Principal } from "@/modules/team/domain/capabilities";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { StoreRepository } from "./store-repository";
import {
  acceptStoreQuote,
  createStoreQuoteRequest,
  declineStoreQuote,
  issueStoreQuote,
  updateStoreRecipient,
  type StoreQuote,
  type StoreRecipient,
} from "../domain/quote";
import {
  completePayment,
  createOrderFromAcceptedQuote,
  failPayment,
  setOrderFulfillment,
  startPayment,
  type FulfillmentStatus,
  type StoreOrder,
} from "../domain/order";

interface StoreWorkflowServiceDependencies {
  repository: StoreRepository;
  notifications: NotificationRepository;
  principal: Principal;
}

export function createStoreWorkflowService({
  repository,
  notifications,
  principal,
}: StoreWorkflowServiceDependencies) {
  function saveQuote(quote: StoreQuote): void {
    repository.saveQuote(quote);
  }

  function saveOrder(order: StoreOrder): void {
    repository.saveOrder(order);
  }

  return {
    requestQuote(input: {
      id: string;
      productId: string;
      recipient: StoreRecipient;
      quantity: number;
      createdAt: string;
    }): StoreQuote {
      const quote = createStoreQuoteRequest({
        ...input,
        memberId: principal.memberId,
      }, principal);
      saveQuote(quote);
      return quote;
    },

    updateRecipient(quote: StoreQuote, recipient: StoreRecipient): StoreQuote {
      const updated = updateStoreRecipient(quote, principal, recipient);
      saveQuote(updated);
      return updated;
    },

    issueQuote(quote: StoreQuote, unitPrice: number, currency: string, quotedAt: string): StoreQuote {
      const updated = issueStoreQuote(quote, principal, unitPrice, currency, quotedAt);
      saveQuote(updated);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: quote.memberId,
        kind: "order_update",
        title: "عرض سعر جديد من متجر M4F",
        body: `${updated.unitPrice} ${updated.currency} لكل وحدة`,
        createdAt: quotedAt,
        readAt: null,
      });
      return updated;
    },

    acceptQuote(quote: StoreQuote, orderId: string): { quote: StoreQuote; order: StoreOrder } {
      const updated = acceptStoreQuote(quote, principal);
      const order = createOrderFromAcceptedQuote(updated, orderId);
      saveQuote(updated);
      saveOrder(order);
      return { quote: updated, order };
    },

    declineQuote(quote: StoreQuote): StoreQuote {
      const updated = declineStoreQuote(quote, principal);
      saveQuote(updated);
      return updated;
    },

    startPayment(order: StoreOrder): StoreOrder {
      const updated = startPayment(order, principal);
      saveOrder(updated);
      return updated;
    },

    completePayment(order: StoreOrder): StoreOrder {
      const updated = completePayment(order, principal);
      saveOrder(updated);
      return updated;
    },

    failPayment(order: StoreOrder): StoreOrder {
      const updated = failPayment(order, principal);
      saveOrder(updated);
      return updated;
    },

    fulfill(order: StoreOrder, status: Exclude<FulfillmentStatus, "not_started">): StoreOrder {
      const updated = setOrderFulfillment(order, principal, status);
      saveOrder(updated);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: order.memberId,
        kind: "order_update",
        title: "تحديث تنفيذ الطلب",
        body: status === "fulfilled"
          ? "تم تنفيذ طلبك في المحاكي."
          : status === "failed"
            ? "تعذر تنفيذ طلبك في المحاكي."
            : "طلبك قيد التنفيذ.",
        createdAt: new Date().toISOString(),
        readAt: null,
      });
      return updated;
    },
  };
}
