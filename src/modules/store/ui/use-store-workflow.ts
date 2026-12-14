"use client";

import { useEffect, useMemo, useState } from "react";
import type { StoreProduct, StoreDataProvider } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import { can } from "@/modules/team/domain/capabilities";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { StoreRepository } from "../application/store-repository";
import type { StoreQuote } from "../domain/quote";
import type { StoreOrder } from "../domain/order";
import { createStoreWorkflowService } from "../application/store-workflow-service";

interface UseStoreWorkflowInput {
  store: StoreDataProvider;
  repository: StoreRepository;
  principal: Principal;
  notifications: NotificationRepository;
}

export function useStoreWorkflow({
  store,
  repository,
  principal,
  notifications,
}: UseStoreWorkflowInput) {
  const [items, setItems] = useState<StoreProduct[] | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<StoreProduct | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [recipientPlayerId, setRecipientPlayerId] = useState("");
  const [recipientServerId, setRecipientServerId] = useState("");
  const [quotes, setQuotes] = useState<StoreQuote[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [workflowLoadError, setWorkflowLoadError] = useState(false);
  const [workflowRetry, setWorkflowRetry] = useState(0);
  const [quotePriceDrafts, setQuotePriceDrafts] = useState<Record<string, string>>({});
  const [quoteCurrencyDrafts, setQuoteCurrencyDrafts] = useState<Record<string, string>>({});
  const [recipientDrafts, setRecipientDrafts] = useState<
    Record<string, { playerId: string; serverId: string }>
  >({});
  const [message, setMessage] = useState("");

  const manager = can(principal, "store:manage");
  const workflow = useMemo(
    () => createStoreWorkflowService({ repository, notifications, principal }),
    [repository, notifications, principal],
  );

  useEffect(() => {
    let live = true;
    setError(false);
    setItems(null);
    store.catalogue()
      .then(products => {
        if (live) setItems(products);
      })
      .catch(() => {
        if (!live) return;
        setError(true);
        setItems([]);
      });
    return () => {
      live = false;
    };
  }, [store, retry]);

  useEffect(() => {
    setReady(false);
    setWorkflowLoadError(false);
    try {
      const saved = repository.load();
      setQuotes(saved.quotes);
      setOrders(saved.orders);
      setReady(true);
    } catch {
      setWorkflowLoadError(true);
      setReady(true);
    }
  }, [repository, workflowRetry]);

  useEffect(() => {
    if (!ready || workflowLoadError) return;
    try {
      repository.restore(quotes, orders);
      repository.persist();
    } catch {
      setMessage("تعذر حفظ حالة المتجر محلياً.");
    }
  }, [ready, quotes, orders, repository, workflowLoadError]);

  function requestQuote(): void {
    if (workflowLoadError || !ready) {
      setMessage("تعذر استعادة طلباتك المحفوظة. أعد المحاولة قبل إنشاء طلب جديد.");
      return;
    }
    if (!selected) return;
    if (!principal.authenticated || principal.verified === false) {
      setMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب عرض سعر.");
      return;
    }
    try {
      workflow.requestQuote({
        id: crypto.randomUUID(),
        productId: selected.id,
        recipient: {
          playerId: recipientPlayerId.trim(),
          serverId: recipientServerId.trim(),
        },
        quantity: Number(quantity),
        createdAt: new Date().toISOString(),
      });
      setQuotes(repository.listQuotes());
      setMessage("تم إرسال طلب عرض السعر. لا يوجد سعر مؤكد حتى يراجعه مسؤول المتجر.");
      setSelected(null);
      setQuantity("1");
      setRecipientPlayerId("");
      setRecipientServerId("");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر إرسال الطلب.");
    }
  }

  function updateRecipient(quote: StoreQuote): void {
    try {
      const recipient = recipientDrafts[quote.id] ?? quote.recipient ?? {
        playerId: "",
        serverId: "",
      };
      workflow.updateRecipient(quote, recipient);
      setQuotes(repository.listQuotes());
      setRecipientDrafts(current => {
        const next = { ...current };
        delete next[quote.id];
        return next;
      });
      setMessage("تم تحديث بيانات الاستلام قبل إصدار عرض السعر.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر تحديث بيانات الاستلام.");
    }
  }

  function issue(quote: StoreQuote): void {
    try {
      workflow.issueQuote(
        quote,
        Number(quotePriceDrafts[quote.id]),
        quoteCurrencyDrafts[quote.id] || "USD",
        new Date().toISOString(),
      );
      setQuotes(repository.listQuotes());
      setMessage("تم إصدار عرض السعر التجريبي.");
      setQuotePriceDrafts(current => {
        const next = { ...current };
        delete next[quote.id];
        return next;
      });
      setQuoteCurrencyDrafts(current => {
        const next = { ...current };
        delete next[quote.id];
        return next;
      });
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر إصدار عرض السعر.");
    }
  }

  function accept(quote: StoreQuote): void {
    try {
      workflow.acceptQuote(quote, crypto.randomUUID());
      setQuotes(repository.listQuotes());
      setOrders(repository.listOrders());
      setMessage("تم قبول عرض السعر وإنشاء طلب تجريبي. لم يتم تحصيل أي مبلغ.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر قبول عرض السعر.");
    }
  }

  function decline(quote: StoreQuote): void {
    try {
      workflow.declineQuote(quote);
      setQuotes(repository.listQuotes());
      setMessage("تم رفض عرض السعر.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر رفض العرض.");
    }
  }

  function startPayment(order: StoreOrder): void {
    try {
      workflow.startPayment(order);
      setOrders(repository.listOrders());
      setMessage("تم بدء محاكاة الدفع. لا توجد بوابة دفع حقيقية.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر بدء الدفع.");
    }
  }

  function finishPayment(order: StoreOrder): void {
    try {
      workflow.completePayment(order);
      setOrders(repository.listOrders());
      setMessage("تم تسجيل نجاح الدفع في المحاكي فقط.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر إكمال الدفع.");
    }
  }

  function failPayment(order: StoreOrder): void {
    try {
      workflow.failPayment(order);
      setOrders(repository.listOrders());
      setMessage("تم تسجيل فشل الدفع في المحاكي فقط.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر تحديث الدفع.");
    }
  }

  function fulfill(order: StoreOrder, status: "pending" | "fulfilled" | "failed"): void {
    try {
      workflow.fulfill(order, status);
      setOrders(repository.listOrders());
      setMessage("تم تحديث حالة التنفيذ.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "تعذر تنفيذ الطلب.");
    }
  }

  const visibleQuotes = useMemo(
    () => quotes.filter(quote => manager || quote.memberId === principal.memberId),
    [quotes, manager, principal.memberId],
  );
  const visibleOrders = useMemo(
    () => orders.filter(order => manager || order.memberId === principal.memberId),
    [orders, manager, principal.memberId],
  );
  const selectedOrder = visibleOrders.find(order => order.id === selectedOrderId) ?? null;

  return {
    items,
    error,
    retry,
    setRetry,
    selected,
    setSelected,
    quantity,
    setQuantity,
    recipientPlayerId,
    setRecipientPlayerId,
    recipientServerId,
    setRecipientServerId,
    quotes,
    orders,
    selectedOrderId,
    setSelectedOrderId,
    ready,
    workflowLoadError,
    retryWorkflow: () => setWorkflowRetry((current) => current + 1),
    quotePriceDrafts,
    setQuotePriceDrafts,
    quoteCurrencyDrafts,
    setQuoteCurrencyDrafts,
    recipientDrafts,
    setRecipientDrafts,
    message,
    manager,
    visibleQuotes,
    visibleOrders,
    selectedOrder,
    requestQuote,
    updateRecipient,
    issue,
    accept,
    decline,
    startPayment,
    finishPayment,
    failPayment,
    fulfill,
  };
}
