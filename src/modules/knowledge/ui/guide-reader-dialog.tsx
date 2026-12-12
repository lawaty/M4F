"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { OfficialGuide } from "@/platform/data/contracts";

type GuideReaderDialogProps = {
  guide: OfficialGuide;
  isSaved: boolean;
  canSave: boolean;
  saveHref: string;
  onToggleSaved: () => void;
  onClose: () => void;
};

export function GuideReaderDialog({
  guide,
  isSaved,
  canSave,
  saveHref,
  onToggleSaved,
  onClose,
}: GuideReaderDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("button:not([disabled]),a[href]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const controls = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "button:not([disabled]),a[href],[tabindex='0']",
        ),
      ).filter((item) => item.offsetParent !== null);
      if (!controls.length) return;

      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="guide-detail-backdrop" role="presentation" onClick={onClose}>
      <section
        ref={dialogRef}
        tabIndex={-1}
        className="guide-detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="guide-detail-close" onClick={onClose} aria-label="إغلاق التفاصيل">×</button>
        <span className="workspace-eyebrow">OFFICIAL M4F GUIDE</span>
        <span className="workspace-tag">{guide.category}</span>
        <h2 id="guide-detail-title">{guide.title}</h2>
        <p>{guide.summary}</p>
        {guide.isOutdated && <div className="workspace-notice" role="status">قد يحتاج هذا الدليل إلى مراجعة بسبب تغيّر تحديثات اللعبة. راجع تاريخ المراجعة قبل تطبيق التفاصيل.</div>}
        <div className="guide-meta-row">
          <span>◷ {guide.readingMinutes} دقائق قراءة</span>
          <span>✦ محتوى راجعه فريق M4F</span>
          {guide.patchVersion && <span>نسخة اللعبة: {guide.patchVersion}</span>}
          {guide.topics?.map(topic => <span key={topic}>#{topic}</span>)}
          {guide.hero && <span>البطل: {guide.hero}</span>}
          {guide.role && <span>المركز: {guide.role}</span>}
          {guide.reviewedAt && <span>آخر مراجعة: {guide.reviewedAt}</span>}
        </div>
        <div className="guide-article-body">
          {guide.body
            ? guide.body.split(/\n{2,}/).map((section, index) =>
                section.startsWith("## ")
                  ? <h3 key={index}>{section.slice(3)}</h3>
                  : <p key={index}>{section.split("\n").map((line, lineIndex, lines) =>
                      <span key={lineIndex}>{line}{lineIndex < lines.length - 1 && <br />}</span>,
                    )}</p>,
              )
            : <p>المحتوى الكامل لهذا الدليل غير متاح حالياً.</p>}
        </div>
        <div className="guide-meta-row">
          <span>المؤلف: {guide.author || "فريق M4F"}</span>
          <span>مراجعة: {guide.reviewedBy || "فريق مراجعة الأدلة"}</span>
          <span>الإصدار {guide.revision || 1}</span>
        </div>
        <div className="workspace-review-actions">
          {canSave ? <button className="workspace-button secondary" onClick={onToggleSaved}>
            {isSaved ? "إزالة من المحفوظات" : "حفظ الدليل"}
          </button> : <Link className="workspace-button secondary" href={saveHref}>تسجيل الدخول أو تأكيد الحساب للحفظ</Link>}
          <button className="workspace-button" onClick={onClose}>العودة للمكتبة</button>
        </div>
      </section>
    </div>
  );
}
