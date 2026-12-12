"use client";

import type { TeamApplication, ApplicationDecision } from "../domain/application";

type TeamApplicationReviewQueueProps = {
  applications: TeamApplication[];
  reason: string;
  onReasonChange: (value: string) => void;
  reviewerNoteDrafts: Record<string, string>;
  onReviewerNoteDraftChange: (id: string, value: string) => void;
  onAddReviewerNote: (id: string, body: string) => void;
  onReview: (id: string, action: ApplicationDecision, reason: string) => void;
};

const statusLabels: Record<string, string> = {
  pending: "قيد المراجعة",
  approved: "مقبول",
  rejected: "مرفوض",
  more_information: "مطلوب معلومات إضافية",
};

const historyLabels: Record<string, string> = {
  submitted: "تم الإرسال",
  approved: "تمت الموافقة",
  rejected: "تم الرفض",
  request_information: "طُلبت معلومات إضافية",
  revised: "تم تحديث الأدلة",
  withdrawn: "تم سحب الطلب",
};

export function TeamApplicationReviewQueue({
  applications,
  reason,
  onReasonChange,
  reviewerNoteDrafts,
  onReviewerNoteDraftChange,
  onAddReviewerNote,
  onReview,
}: TeamApplicationReviewQueueProps) {
  const reviewableApplications = applications.filter(
    (item) => item.status !== "draft" && item.status !== "withdrawn",
  );

  return (
    <section className="workspace-card">
      <h2>قائمة مراجعة طلبات الانضمام</h2>
      <p>كل طلب مستقل وله سجل قرارات خاص. الأدلة وملاحظات المراجعة لا تظهر إلا لصاحب الطلب والمراجعين المخولين.</p>
      {reviewableApplications.length === 0 ? (
        <div className="workspace-empty">لا توجد طلبات مرسلة للمراجعة.</div>
      ) : (
        reviewableApplications.map((item) => (
          <article className="workspace-list-item" key={item.id}>
            <div>
              <b>{item.applicantId}</b>
              <small>رقم الطلب: {item.id} · الحالة: {statusLabels[item.status] || item.status}</small>
              <small>الأدلة المقدمة:</small>
              <ul>{item.evidence.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
              {item.decisionReason && <small>آخر سبب قرار: {item.decisionReason}</small>}
              {item.reviewerNotes?.map((note) => (
                <small key={note.id}>ملاحظة داخلية · {note.authorId}: {note.body}</small>
              ))}
              <div className="workspace-review-panel">
                <label htmlFor={"reviewer-note-" + item.id}>ملاحظة داخلية للمراجعين فقط</label>
                <textarea
                  id={"reviewer-note-" + item.id}
                  value={reviewerNoteDrafts[item.id] || ""}
                  onChange={(event) => onReviewerNoteDraftChange(item.id, event.target.value)}
                  placeholder="لن تظهر هذه الملاحظة لصاحب الطلب."
                />
                <button
                  className="workspace-button secondary"
                  disabled={!(reviewerNoteDrafts[item.id] || "").trim()}
                  onClick={() => onAddReviewerNote(item.id, reviewerNoteDrafts[item.id])}
                >حفظ ملاحظة داخلية</button>
              </div>
              <details>
                <summary>سجل الطلب ({item.history?.length || 0})</summary>
                {item.history?.length ? item.history.map((entry, index) => (
                  <p className="workspace-muted" key={index}>
                    {historyLabels[entry.action] || entry.action} · {entry.actorId} · {new Date(entry.createdAt).toLocaleString("ar-EG")}
                    {entry.reason ? " · " + entry.reason : ""}
                  </p>
                )) : <p className="workspace-muted">لا يوجد سجل سابق.</p>}
              </details>
            </div>
            {item.status === "pending" && (
              <div className="workspace-review-panel">
                <div className="workspace-form-field">
                  <label htmlFor={"application-review-reason-" + item.id}>سبب القرار</label>
                  <textarea
                    id={"application-review-reason-" + item.id}
                    value={reason}
                    onChange={(event) => onReasonChange(event.target.value)}
                  />
                </div>
                <div className="workspace-review-actions">
                  <button className="workspace-button" disabled={!reason.trim()} onClick={() => onReview(item.id, "approve", reason)}>موافقة</button>
                  <button className="workspace-button secondary" disabled={!reason.trim()} onClick={() => onReview(item.id, "request_information", reason)}>طلب معلومات</button>
                  <button className="workspace-button danger" disabled={!reason.trim()} onClick={() => onReview(item.id, "reject", reason)}>رفض</button>
                </div>
              </div>
            )}
          </article>
        ))
      )}
    </section>
  );
}
