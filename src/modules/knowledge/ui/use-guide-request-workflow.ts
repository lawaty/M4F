"use client";

import { useEffect, useState } from "react";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { GuideRequestRepository } from "../application/guide-request-repository";
import {
  cancelGuideRequest,
  completeGuideRequest,
  createGuideRequest,
  hasDuplicateGuideRequest,
  reviewGuideRequest,
  type GuideRequest,
} from "../domain/guide-request";

interface UseGuideRequestWorkflowInput {
  repository: GuideRequestRepository;
  principal: Principal;
  notifications: NotificationRepository;
  onMessage(message: string): void;
}

export function useGuideRequestWorkflow({
  repository,
  principal,
  notifications,
  onMessage,
}: UseGuideRequestWorkflowInput) {
  const [requests, setRequests] = useState<GuideRequest[]>([]);
  const [requestsReady, setRequestsReady] = useState(false);
  const [requestsLoadError, setRequestsLoadError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [requestTitle, setRequestTitle] = useState("");
  const [requestDescription, setRequestDescription] = useState("");
  const [requestCategory, setRequestCategory] = useState("Gameplay");
  const [requestResponses, setRequestResponses] = useState<Record<string, string>>({});

  useEffect(() => {
    setRequestsReady(false);
    setRequestsLoadError(false);
    try {
      setRequests(repository.list());
    } catch {
      setRequestsLoadError(true);
      onMessage("تعذر تحميل طلبات الأدلة المحلية. لم يتم استبدالها بقائمة فارغة.");
    }
    setRequestsReady(true);
  }, [repository, onMessage, retryCount]);

  function persistRequests(next: GuideRequest[]): boolean {
    if (requestsLoadError) return false;
    try {
      repository.save(next);
      setRequests(next);
      return true;
    } catch {
      onMessage("تعذر حفظ طلبات الأدلة محلياً.");
      return false;
    }
  }

  function submitRequest(): void {
    if (requestsLoadError) { onMessage("أعد تحميل طلبات الأدلة قبل إرسال طلب جديد."); return; }
    if (!principal.authenticated || principal.verified === false) {
      onMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب دليل.");
      return;
    }

    try {
      if (hasDuplicateGuideRequest(requests, {
        requesterId: principal.memberId,
        title: requestTitle,
        category: requestCategory,
      })) {
        throw new Error("duplicate_guide_request");
      }

      const request = createGuideRequest({
        id: crypto.randomUUID(),
        requesterId: principal.memberId,
        title: requestTitle,
        description: requestDescription,
        category: requestCategory,
        createdAt: new Date().toISOString(),
      });

      if (!persistRequests([request, ...requests])) return;
      setRequestTitle("");
      setRequestDescription("");
      onMessage("تم إرسال طلب الدليل لفريق المحتوى.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر إرسال الطلب.");
    }
  }

  function updateRequest(
    request: GuideRequest,
    action: "accept" | "decline" | "complete" | "cancel",
    response = "",
  ): void {
    if (requestsLoadError) { onMessage("أعد تحميل طلبات الأدلة قبل تعديل أي طلب."); return; }
    try {
      const next = action === "cancel"
        ? cancelGuideRequest(request, principal)
        : action === "complete"
          ? completeGuideRequest(request, principal, response)
          : reviewGuideRequest(request, principal, action, response);

      if (!persistRequests(requests.map(item => item.id === request.id ? next : item))) return;

      if (action !== "cancel") {
        void notifications.add({
          id: crypto.randomUUID(),
          memberId: request.requesterId,
          kind: "guide_update",
          title: "تحديث طلب الدليل",
          body: next.response || "تم تحديث حالة طلبك.",
          createdAt: new Date().toISOString(),
          readAt: null,
        });
      }

      setRequestResponses(current => ({ ...current, [request.id]: "" }));
      onMessage("تم تحديث طلب الدليل.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تحديث طلب الدليل.");
    }
  }

  return {
    requests,
    requestsReady,
    requestsLoadError,
    retryRequests: () => { onMessage(""); setRetryCount((value) => value + 1); },
    requestTitle,
    setRequestTitle,
    requestDescription,
    setRequestDescription,
    requestCategory,
    setRequestCategory,
    requestResponses,
    setRequestResponse: (id: string, value: string) => setRequestResponses(current => ({ ...current, [id]: value })),
    submitRequest,
    updateRequest,
  };
}
