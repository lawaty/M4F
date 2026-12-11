"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  DISCUSSION_CATEGORIES,
  type Discussion,
  type DiscussionCategory,
} from "../domain/discussion";
import { createDiscussionUseCase } from "../application/create-discussion";
import { DemoDiscussionRepository } from "../infrastructure/demo-discussion-repository";

const repository = new DemoDiscussionRepository();

const categoryLabels: Record<DiscussionCategory, string> = {
  discussion: "نقاش",
  guide: "دليل",
  analysis: "تحليل",
  question: "سؤال",
};

const categoryOptions = DISCUSSION_CATEGORIES.map((value) => ({
  value,
  label: categoryLabels[value],
}));

const validationMessages: Record<string, string> = {
  title_required: "اكتب عنوان للنقاش.",
  title_too_long: "العنوان لازم يكون ١٢٠ حرف أو أقل.",
  body_required: "اكتب تفاصيل النقاش.",
  body_too_long: "التفاصيل أطول من الحد المسموح.",
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function CommunityWorkspace() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<DiscussionCategory>("discussion");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    repository.list().then((items) => {
      if (active) {
        setDiscussions(items);
        setIsLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const result = await createDiscussionUseCase(
        { authorId: "demo-current-user", title, body, category },
        {
          repository,
          newId: () => globalThis.crypto.randomUUID(),
          now: () => new Date(),
        },
      );

      if (!result.ok) {
        setError(validationMessages[result.error]);
        return;
      }

      setDiscussions((current) => [result.discussion, ...current]);
      setTitle("");
      setBody("");
      setCategory("discussion");
      setIsComposerOpen(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="community-page">
      <header className="community-header">
        <div>
          <Link className="back-link" href="/">← الرئيسية</Link>
          <span className="eyebrow">مساحة اللاعبين</span>
          <h1>المجتمع <span>بيبدأ منك.</span></h1>
          <p>شارك فكرة، اسأل سؤال، أو اكتب دليل يساعد لاعب تاني يشوف اللعبة بشكل مختلف.</p>
        </div>
        <button className="primary-button" onClick={() => setIsComposerOpen((open) => !open)}>
          {isComposerOpen ? "إغلاق" : "+ ابدأ نقاش"}
        </button>
      </header>

      {isComposerOpen && (
        <form className="discussion-composer" onSubmit={handleSubmit}>
          <div className="composer-heading">
            <div><span className="eyebrow">مشاركة جديدة</span><h2>إيه اللي حابب تشاركه؟</h2></div>
            <span className="demo-note">وضع تجريبي</span>
          </div>
          <label htmlFor="discussion-title">عنوان النقاش</label>
          <input id="discussion-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} placeholder="اكتب عنوان واضح ومحدد..." required />
          <label htmlFor="discussion-category">التصنيف</label>
          <select id="discussion-category" value={category} onChange={(event) => setCategory(event.target.value as DiscussionCategory)}>
            {categoryOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
          </select>
          <label htmlFor="discussion-body">التفاصيل</label>
          <textarea id="discussion-body" value={body} onChange={(event) => setBody(event.target.value)} maxLength={10000} rows={5} placeholder="احكي الفكرة أو السؤال بالتفصيل..." required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="composer-footer"><span>{body.length.toLocaleString("ar-EG")} / ١٠٬٠٠٠</span><button className="primary-button" type="submit" disabled={isSaving}>{isSaving ? "جاري النشر..." : "انشر النقاش"}</button></div>
        </form>
      )}

      <div className="community-toolbar"><div><span className="eyebrow">نقاشات المجتمع</span><h2>آخر المشاركات</h2></div><span className="discussion-count">{isLoaded ? discussions.length.toLocaleString("ar-EG") : "—"} مشاركة</span></div>
      <section className="discussion-list" aria-label="قائمة النقاشات">
        {discussions.map((discussion) => (
          <article className="discussion-card" key={discussion.id}>
            <div className="discussion-category">{categoryLabels[discussion.category]}</div>
            <div className="discussion-content">
              <Link href={`/community/${discussion.id}`}><h3>{discussion.title}</h3></Link>
              <p>{discussion.body}</p>
              <div className="discussion-meta"><span>{discussion.authorId === "demo-current-user" ? "أنت" : discussion.authorId.replace("demo-", "")}</span><span>·</span><time dateTime={discussion.createdAt}>{formatDate(discussion.createdAt)}</time></div>
            </div>
            <Link className="discussion-open" href={`/community/${discussion.id}`} aria-label={`افتح نقاش: ${discussion.title}`}>↗</Link>
          </article>
        ))}
        {isLoaded && discussions.length === 0 && <p className="empty-state">لسه مفيش نقاشات. ابدأ أول مشاركة في المجتمع.</p>}
      </section>
      <p className="prototype-disclaimer">المشاركات محفوظة محلياً على هذا المتصفح في النسخة التجريبية فقط.</p>
    </main>
  );
}
