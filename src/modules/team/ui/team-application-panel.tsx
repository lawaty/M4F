"use client";

import type { TeamApplication } from "../domain/application";

interface TeamApplicationPanelProps {
  application: TeamApplication;
  isApplicant: boolean;
  canReview: boolean;
  evidence: string;
  onEvidenceChange(value: string): void;
  onSubmitEvidence(revise: boolean): void;
  onWithdraw(): void;
  saveError: boolean;
  message: string;
}

const applicationStatusLabels: Record<TeamApplication["status"], string> = {
  draft: "مسودة", pending: "قيد المراجعة", approved: "تمت الموافقة",
  rejected: "مرفوض", more_information: "مطلوب معلومات إضافية", withdrawn: "مسحوب",
};

export function TeamApplicationPanel(props: TeamApplicationPanelProps) {
  const { application } = props;
  return (
    <section className="workspace-card">
      <h2>طلب الانضمام لفريق M4F</h2>
      <p>أضف روابط أعمال أو أمثلة مساهمة. لا توجد حدود نقاط أو شروط رقمية مخترعة في هذه النسخة.</p>
      {props.isApplicant && (application.status === "draft" || application.status === "more_information") ? (
        <>
          {application.decisionReason && <p>سبب القرار: {application.decisionReason}</p>}
          <div className="workspace-form-field">
            <label htmlFor="application-evidence">الأدلة والخبرات (رابط أو وصف في كل سطر)</label>
            <textarea id="application-evidence" value={props.evidence} onChange={event => props.onEvidenceChange(event.target.value)} placeholder={"رابط تحليل أو دليل كتبته\nمساهمة مجتمعية ذات صلة"} />
          </div>
          <button className="workspace-button" onClick={() => props.onSubmitEvidence(application.status === "more_information")} disabled={!props.evidence.trim()}>
            {application.status === "draft" ? "إرسال الطلب" : "إعادة إرسال الطلب"}
          </button>
        </>
      ) : (
        <>
          <div className="workspace-notice">حالة الطلب: {applicationStatusLabels[application.status]}</div>
          <p>الأدلة: {application.evidence.join(" · ")}</p>
          {application.decisionReason && <p>سبب القرار: {application.decisionReason}</p>}
          <details>
            <summary>سجل الطلب ({application.history?.length || 0})</summary>
            {application.history?.length
              ? application.history.map((entry, index) => (
                <p className="workspace-muted" key={index}>
                  {({ submitted: "تم الإرسال", approved: "تمت الموافقة", rejected: "تم الرفض", request_information: "طُلبت معلومات إضافية", revised: "تم تحديث الأدلة", withdrawn: "تم سحب الطلب" } as Record<string, string>)[entry.action]}
                  {" · "}{new Date(entry.createdAt).toLocaleString("ar-EG")}{entry.reason ? " · " + entry.reason : ""}
                </p>
              ))
              : <p className="workspace-muted">لا يوجد سجل سابق.</p>}
          </details>
        </>
      )}
      {props.isApplicant && (application.status === "pending" || application.status === "more_information") && (
        <button className="workspace-button secondary" onClick={props.onWithdraw}>سحب الطلب</button>
      )}
      {props.saveError && <p role="alert" className="workspace-notice">تعذر حفظ بعض تغييرات الفريق أو سجل الحوكمة محلياً. تحقق من مساحة التخزين قبل متابعة التعديلات.</p>}
      {props.message && <p role="status" className="workspace-notice">{props.message}</p>}
      {application.status === "pending" && !props.canReview && <p className="workspace-muted">طلبك قيد المراجعة. لا تظهر لك ملاحظات المراجعين الداخلية.</p>}
    </section>
  );
}
