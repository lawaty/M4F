"use client";

import Link from "next/link";

import type { OfficialGuide } from "@/platform/data/contracts";

interface GuideLibraryProps {
  items: OfficialGuide[];
  savedGuideIds: string[];
  canSave: boolean;
  saveHref: string;
  onOpen(guide: OfficialGuide, trigger: HTMLButtonElement): void;
  onToggleSaved(guideId: string): void;
}

export function GuideLibrary({
  items,
  savedGuideIds,
  canSave,
  saveHref,
  onOpen,
  onToggleSaved,
}: GuideLibraryProps) {
  return (
    <>
      {items.map(item => (
        <article className="workspace-card guide-library-card" key={item.id}>
          <div className="workspace-list-item">
            <div>
              <b>{item.title}</b>
              <small>{item.summary}</small>
            </div>
            <span className="workspace-tag">{item.category}</span>
            {item.isOutdated && <span className="workspace-tag">يحتاج مراجعة</span>}
          </div>
          <div className="guide-meta-row">
            <span>◷ {item.readingMinutes} دقائق قراءة</span>
            <span>✦ دليل رسمي منشور</span>
            {item.hero && <span>البطل: {item.hero}</span>}
            {item.role && <span>المركز: {item.role}</span>}
            {item.patchVersion && <span>نسخة اللعبة: {item.patchVersion}</span>}
            {item.reviewedAt && <span>آخر مراجعة: {item.reviewedAt}</span>}
          </div>
          <div className="workspace-review-actions">
            <button
              className="workspace-button"
              onClick={event => onOpen(item, event.currentTarget)}
            >
              عرض التفاصيل
            </button>
            {canSave ? <button className="workspace-button secondary" onClick={() => onToggleSaved(item.id)}>
              {savedGuideIds.includes(item.id) ? "إزالة من المحفوظات" : "حفظ الدليل"}
            </button> : <Link className="workspace-button secondary" href={saveHref}>تسجيل الدخول أو تأكيد الحساب للحفظ</Link>}
          </div>
        </article>
      ))}
    </>
  );
}
