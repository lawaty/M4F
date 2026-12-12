"use client";

import { useCallback, useState, type Dispatch, type SetStateAction } from "react";

import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { Principal } from "@/modules/team/domain/capabilities";
import {
  createCoachingRequest,
  transitionCoachingRequest,
  type CoachingRequest,
} from "../domain/coaching-request";

interface CoachingRequestDraft {
  goal: string;
  role: string;
  heroes: string;
  availability: string;
}

type RequestSetter = Dispatch<SetStateAction<CoachingRequest[]>>;

export function useCoachingActions(
  principal: Principal,
  notifications: NotificationRepository,
  setRequests: RequestSetter,
  onSubmitted: () => void,
) {
  const [message, setMessage] = useState("");

  const submit = useCallback((draft: CoachingRequestDraft) => {
    if (!principal.authenticated || principal.verified === false) {
      setMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب التدريب.");
      return;
    }

    try {
      const request = createCoachingRequest({
        id: crypto.randomUUID(),
        memberId: principal.memberId,
        goal: draft.goal,
        role: draft.role,
        heroes: draft.heroes.split(",").map((hero) => hero.trim()).filter(Boolean),
        availability: draft.availability,
      });

      setRequests((current) => [request, ...current]);
      setMessage("تم تسجيل طلبك محلياً. لم يتم إرسال الطلب إلى مدرب فعلي.");
      onSubmitted();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر إنشاء الطلب.");
    }
  }, [onSubmitted, principal, setRequests]);

  const transition = useCallback((
    request: CoachingRequest,
    next: CoachingRequest["status"],
    actor: "member" | "provider",
    scheduledAt?: string,
  ) => {
    try {
      const updated = transitionCoachingRequest(request, next, actor, scheduledAt);
      setRequests((current) =>
        current.map((item) => item.id === request.id ? updated : item),
      );

      if (actor === "provider") {
        const body = next === "scheduled" && updated.scheduledAt
          ? `تم تحديد موعد جلستك: ${new Date(updated.scheduledAt).toLocaleString("ar-EG")}`
          : {
              accepted: "تم قبول طلبك.",
              scheduled: "تم تحديد موعد لجلستك.",
              completed: "تم إكمال جلسة التدريب.",
              declined: "تعذر قبول طلب التدريب.",
            }[next as "accepted" | "scheduled" | "completed" | "declined"];

        void notifications.add({
          id: crypto.randomUUID(),
          memberId: request.memberId,
          kind: "system",
          title: "تحديث طلب التدريب",
          body,
          createdAt: new Date().toISOString(),
          readAt: null,
        });
      }

      setMessage("تم تحديث حالة طلب التدريب.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر تحديث الطلب.");
    }
  }, [notifications, setRequests]);

  return { message, submit, transition, clearMessage: () => setMessage("") };
}
