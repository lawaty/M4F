"use client";

import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";

type TeamModerationQueueProps = {
  reports: ContentReport[];
  decisions: ModerationDecision[];
  reasons: Record<string, string>;
  onReasonChange(id: string, value: string): void;
  onDecision(id: string, action: ModerationDecision["action"], reason: string): void;
};

export function TeamModerationQueue({
  reports,
  decisions,
  reasons,
  onReasonChange,
  onDecision,
}: TeamModerationQueueProps) {
  return (
    <section className="workspace-card">
      <h2>مراجعة بلاغات المحتوى</h2>
      <p>لا توجد عقوبة تلقائية. يراجع المشرف كل بلاغ بشرياً ويسجل سبب القرار.</p>
      {reports.length === 0 ? (
        <div className="workspace-empty">لا توجد بلاغات حالياً.</div>
      ) : reports.map(report => {
        const decision = decisions.find(item => item.reportId === report.id);
        const reason = reasons[report.id] || "";
        return (
          <article className="workspace-list-item" key={report.id}>
            <div>
              <b>{report.reason}</b>
              <small>المحتوى: {report.targetId} · صاحبه: {report.authorId || "غير معروف"} · المبلّغ: {report.reporterId} · الحالة: {report.status}</small>
              {decision && <small>قرار {decision.action} بواسطة {decision.reviewerId}: {decision.reason}</small>}
            </div>
            {report.status === "open" && (
              <div className="workspace-review-panel">
                <div className="workspace-form-field">
                  <label htmlFor={"moderation-reason-" + report.id}>سبب القرار (مطلوب)</label>
                  <textarea
                    id={"moderation-reason-" + report.id}
                    value={reason}
                    onChange={event => onReasonChange(report.id, event.target.value)}
                  />
                </div>
                <div className="workspace-review-actions">
                  <button className="workspace-button" disabled={!reason.trim()} onClick={() => onDecision(report.id, "dismiss", reason)}>رفض البلاغ</button>
                  <button className="workspace-button danger" disabled={!reason.trim()} onClick={() => onDecision(report.id, "remove", reason)}>إزالة المحتوى</button>
                  <button className="workspace-button secondary" disabled={!reason.trim()} onClick={() => onDecision(report.id, "warn", reason)}>تنبيه</button>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
