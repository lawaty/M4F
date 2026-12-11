"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Discussion } from "../domain/discussion";
import { DemoDiscussionRepository } from "../infrastructure/demo-discussion-repository";

const repository = new DemoDiscussionRepository();

const categoryLabels = {
  discussion: "نقاش",
  guide: "دليل",
  analysis: "تحليل",
  question: "سؤال",
} as const;

export function DiscussionDetail({ discussionId }: { discussionId: string }) {
  const [discussion, setDiscussion] = useState<Discussion | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    repository.findById(discussionId).then((result) => {
      setDiscussion(result);
      setLoaded(true);
    });
  }, [discussionId]);

  if (!loaded) return <main className="community-page"><p className="empty-state">جاري تحميل النقاش...</p></main>;

  if (!discussion) {
    return <main className="community-page"><Link className="back-link" href="/community">← العودة للمجتمع</Link><h1>النقاش مش موجود</h1><p>ممكن يكون اتحذف أو مش متاح في بيانات النسخة التجريبية الحالية.</p></main>;
  }

  return (
    <main className="community-page detail-page">
      <Link className="back-link" href="/community">← كل النقاشات</Link>
      <article className="discussion-detail-card">
        <span className="discussion-category">{categoryLabels[discussion.category]}</span>
        <h1>{discussion.title}</h1>
        <div className="discussion-meta"><span>{discussion.authorId === "demo-current-user" ? "أنت" : discussion.authorId.replace("demo-", "")}</span><span>·</span><time dateTime={discussion.createdAt}>{new Intl.DateTimeFormat("ar-EG", { dateStyle: "long", timeStyle: "short" }).format(new Date(discussion.createdAt))}</time></div>
        <div className="discussion-body">{discussion.body}</div>
      </article>
      <p className="prototype-disclaimer">عرض تجريبي — التفاعل والردود ستُبنى في شريحة لاحقة.</p>
    </main>
  );
}
