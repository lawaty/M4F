"use client";

import Link from "next/link";
import type { GuideRequest } from "../domain/guide-request";
import { WorkspaceError } from "@/platform/ui/workspace-error";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";

interface GuideRequestWorkspaceProps {
  authenticated: boolean;
  verified?: boolean;
  memberId: string;
  canReview: boolean;
  requests: GuideRequest[];
  ready: boolean;
  loadError: boolean;
  retry(): void;
  title: string;
  setTitle(value: string): void;
  description: string;
  setDescription(value: string): void;
  category: string;
  setCategory(value: string): void;
  responses: Record<string, string>;
  setResponse(id: string, value: string): void;
  submit(): void;
  update(request: GuideRequest, action: "accept" | "decline" | "complete" | "cancel", response?: string): void;
}

const statusLabels = {
  requested: "قيد المراجعة",
  accepted: "قيد الإعداد",
  declined: "مرفوض",
  completed: "مكتمل",
  cancelled: "ملغي",
} as const;

export function GuideRequestWorkspace(props: GuideRequestWorkspaceProps) {
  const visibleRequests = props.requests.filter(
    request => props.canReview || request.requesterId === props.memberId,
  );

  return (
    <>
      <section className="workspace-card">
        <h2>اطلب دليلاً من فريق M4F</h2>
        <p>اقترح موضوعاً تحتاجه. سيراجع الفريق الطلب، وقد يقبله أو يطلب توضيحاً عبر تحديث حالته.</p>
        {!props.authenticated ? (
          <p className="workspace-muted"><Link href="/login?next=%2Fguides">سجّل الدخول</Link> لإرسال طلب دليل.</p>
        ) : props.verified === false ? (
          <p className="workspace-muted"><Link href="/verify?next=%2Fguides">أكد حسابك</Link> أولاً لإرسال طلب دليل.</p>
        ) : (
          <>
            <div className="workspace-form-field">
              <label htmlFor="guide-request-title">عنوان الطلب</label>
              <input id="guide-request-title" value={props.title} onChange={event => props.setTitle(event.target.value)} placeholder="مثلاً: دليل قراءة الـ Draft" />
            </div>
            <div className="workspace-form-field">
              <label htmlFor="guide-request-category">التصنيف</label>
              <select id="guide-request-category" value={props.category} onChange={event => props.setCategory(event.target.value)}>
                {["Gameplay", "Jungle", "Draft", "Macro", "Ranked", "Team Play", "Other"].map(value => <option key={value}>{value}</option>)}
              </select>
            </div>
            <div className="workspace-form-field">
              <label htmlFor="guide-request-description">ما الذي تريد أن يغطيه الدليل؟</label>
              <textarea id="guide-request-description" value={props.description} onChange={event => props.setDescription(event.target.value)} />
            </div>
            <button className="workspace-button" onClick={props.submit} disabled={props.loadError || !props.title.trim() || !props.description.trim()}>إرسال الطلب</button>
          </>
        )}
      </section>

      <section className="workspace-card">
        <h2>{props.canReview ? "طلبات الأدلة — قائمة المراجعة" : "طلباتي للأدلة"}</h2>
        {!props.ready ? (
          <WorkspaceSkeleton label="جاري تحميل الطلبات..." />
        ) : props.loadError ? (
          <WorkspaceError message="تعذر استعادة طلبات الأدلة المحفوظة." onRetry={props.retry} />
        ) : !props.authenticated ? (
          <div className="workspace-empty">سجّل الدخول لعرض طلباتك.</div>
        ) : visibleRequests.length === 0 ? (
          <div className="workspace-empty">لا توجد طلبات حالياً.</div>
        ) : visibleRequests.map(request => (
          <article className="workspace-list-item" key={request.id}>
            <div>
              <b>{request.title}</b>
              <small>{request.category} · {request.requesterId} · {statusLabels[request.status]}</small>
              <p>{request.description}</p>
              {request.response && <small>آخر تحديث: {request.response}</small>}
            </div>
            {props.canReview && request.status === "requested" && (
              <div className="workspace-review-panel">
                <label htmlFor={"guide-request-response-" + request.id}>رد المراجع (مطلوب)</label>
                <textarea id={"guide-request-response-" + request.id} value={props.responses[request.id] || ""} onChange={event => props.setResponse(request.id, event.target.value)} />
                <div className="workspace-review-actions">
                  <button className="workspace-button" disabled={!(props.responses[request.id] || "").trim()} onClick={() => props.update(request, "accept", props.responses[request.id] || "")}>قبول</button>
                  <button className="workspace-button secondary" disabled={!(props.responses[request.id] || "").trim()} onClick={() => props.update(request, "decline", props.responses[request.id] || "")}>رفض</button>
                </div>
              </div>
            )}
            {props.canReview && request.status === "accepted" && (
              <div className="workspace-review-panel">
                <label htmlFor={"guide-request-complete-" + request.id}>ملاحظة الإكمال</label>
                <textarea id={"guide-request-complete-" + request.id} value={props.responses[request.id] || ""} onChange={event => props.setResponse(request.id, event.target.value)} />
                <button className="workspace-button" disabled={!(props.responses[request.id] || "").trim()} onClick={() => props.update(request, "complete", props.responses[request.id] || "")}>تحديد كمكتمل</button>
              </div>
            )}
            {request.requesterId === props.memberId && request.status === "requested" && (
              <button className="workspace-button secondary" onClick={() => props.update(request, "cancel")}>إلغاء الطلب</button>
            )}
          </article>
        ))}
      </section>
    </>
  );
}
