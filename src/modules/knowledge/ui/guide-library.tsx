"use client";

import type { OfficialGuide } from "@/platform/data/contracts";

interface GuideLibraryProps {
  items: OfficialGuide[];
  savedGuideIds: string[];
  canSave: boolean;
  onOpen(guide: OfficialGuide, trigger: HTMLButtonElement): void;
  onToggleSaved(guideId: string): void;
}

export function GuideLibrary({
  items,
  savedGuideIds,
  canSave,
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
            <button
              className="workspace-button secondary"
              disabled={!canSave}
              onClick={() => onToggleSaved(item.id)}
            >
              {savedGuideIds.includes(item.id) ? "إزالة من المحفوظات" : "حفظ الدليل"}
            </button>
          </div>
        </article>
      ))}
    </>
  );
}
