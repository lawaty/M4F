"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useM4FData } from "@/platform/data/provider-context";
import { useDiscoveryWorkflows, useCommunityWorkflows, useGuideWorkflows } from "@/platform/application/workflow-contexts";
import type { CommunityFeedItem, OfficialGuide } from "@/platform/data/contracts";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { WorkspaceError } from "@/platform/ui/workspace-error";
import { useGuideWorkspaceState } from "@/modules/knowledge/ui/use-guide-workspace-state";
import { projectPublishedGuides } from "@/modules/knowledge/application/published-guide-projection";

export function SavedPage() {
  const { community, guides } = useM4FData();
  const { principal } = useDiscoveryWorkflows();
  const { communityInteractions, contentVisibility } = useCommunityWorkflows();
  const { guideWorkspace } = useGuideWorkflows();
  const [items, setItems] = useState<CommunityFeedItem[]>([]);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [guideItems, setGuideItems] = useState<OfficialGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [message, setMessage] = useState("");
  const onGuideWorkspaceError = useCallback((value: string) => setMessage(value), []);
  const {
    drafts: workspaceDrafts,
    ready: workspaceReady,
    loadError: workspaceLoadError,
    retryLoad: retryWorkspace,
    savedGuideIds,
    savedLoadError,
    retrySaved,
    toggleSavedGuide,
  } = useGuideWorkspaceState(
    guideWorkspace,
    principal.memberId,
    principal.authenticated,
    principal.verified,
    onGuideWorkspaceError,
  );
  const visibleGuides = projectPublishedGuides(guideItems, workspaceDrafts)
    .filter(item => savedGuideIds.includes(item.id));

  useEffect(() => {
    let live = true;
    setLoading(true);
    setError(false);
    try {
      setSavedPosts(communityInteractions.memberInteractions(principal.memberId).saved);
    } catch {
      setError(true);
      setLoading(false);
      return () => { live = false; };
    }
    Promise.all([community.feed(), Promise.resolve(communityInteractions.ownPosts()), guides.publishedGuides()])
      .then(([feed, own, published]) => {
        if (!live) return;
        const removed = new Set(contentVisibility.hiddenContentIds());
        setItems([...own, ...feed].filter(item => !removed.has(item.id)));
        setGuideItems(published);
        setLoading(false);
      })
      .catch(() => {
        if (live) {
          setError(true);
          setLoading(false);
        }
      });
    return () => { live = false; };
  }, [community, guides, principal.memberId, retry, communityInteractions, contentVisibility]);

  const visiblePosts = items.filter(item => savedPosts.includes(item.id));

  function removePost(id: string) {
    try {
      const current = communityInteractions.memberInteractions(principal.memberId);
      const next = current.saved.filter(item => item !== id);
      communityInteractions.saveMemberInteractions(principal.memberId, { ...current, saved: next });
      setSavedPosts(next);
      setMessage("");
    } catch {
      setMessage("تعذر إزالة المنشور من المحفوظات. لم يتم تغيير القائمة المعروضة.");
    }
  }

  if (!principal.authenticated) {
    return <div className="workspace-empty">سجّل الدخول لعرض مكتبتك الخاصة. <Link href="/login?next=/saved">تسجيل الدخول</Link></div>;
  }
  if (principal.verified === false) {
    return <div className="workspace-empty">أكد حسابك قبل الوصول إلى مكتبتك الخاصة. <Link href="/verify?next=%2Fsaved">تأكيد الحساب</Link></div>;
  }

  const workspaceError = workspaceLoadError || savedLoadError;
  const workspaceRetry = workspaceLoadError ? retryWorkspace : retrySaved;

  return (
    <>
      <header className="workspace-page-header">
        <div>
          <span className="workspace-eyebrow">YOUR LIBRARY</span>
          <h1>المحفوظات</h1>
          <p>منشورات وأدلة احتفظت بها للرجوع إليها لاحقاً. هذه المكتبة خاصة بحسابك على هذا المتصفح.</p>
        </div>
      </header>
      {message && <p role="alert" className="auth-error">{message}</p>}
      {loading || !workspaceReady ? <WorkspaceSkeleton label="جاري تحميل المحفوظات..." /> :
        error ? <WorkspaceError message="تعذر تحميل المحفوظات. لم يتم استبدالها بقائمة فارغة." onRetry={() => setRetry(value => value + 1)} /> :
        workspaceError ? <WorkspaceError message="تعذر استعادة الأدلة أو قائمة الأدلة المحفوظة." onRetry={workspaceRetry} /> :
        visiblePosts.length === 0 && visibleGuides.length === 0 ? (
          <div className="workspace-empty">
            مكتبتك فارغة حالياً. احفظ منشورات من المجتمع أو أدلة من المكتبة الرسمية.
            <p><Link href="/">استكشف المجتمع ←</Link></p>
            <p><Link href="/guides">تصفح الأدلة ←</Link></p>
          </div>
        ) : (
          <>
            <section>
              <h2>المنشورات المحفوظة ({visiblePosts.length})</h2>
              {visiblePosts.length === 0 ? <div className="workspace-empty">لا توجد منشورات محفوظة.</div> :
                visiblePosts.map(item => (
                  <article className="community-post" key={item.id}>
                    {item.title && <h3>{item.title}</h3>}
                    <p>{item.excerpt}</p>
                    {item.mediaUrl && (item.isVideo ?
                      <video className="community-detail-media" controls preload="metadata" src={item.mediaUrl} /> :
                      <img className="community-detail-media" src={item.mediaUrl} alt={item.mediaAlt || "محتوى محفوظ"} />)}
                    <div className="community-post-actions">
                      <Link href={"/posts/" + item.id}>فتح المنشور</Link>
                      <button type="button" onClick={() => removePost(item.id)}>إزالة من المحفوظات</button>
                    </div>
                  </article>
                ))}
            </section>
            <section>
              <h2>الأدلة المحفوظة ({visibleGuides.length})</h2>
              {visibleGuides.length === 0 ? <div className="workspace-empty">لا توجد أدلة محفوظة.</div> :
                visibleGuides.map(item => (
                  <article className="workspace-card" key={item.id}>
                    <span className="workspace-tag">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="workspace-muted">{item.readingMinutes} دقائق قراءة · دليل رسمي</span>
                    {item.isOutdated && <p className="workspace-notice">قد يحتاج هذا الدليل إلى مراجعة بسبب تغيّر إصدار اللعبة.</p>}
                    <div className="community-post-actions">
                      <Link href={"/guides?guide=" + encodeURIComponent(item.id)}>قراءة الدليل</Link>
                      <button type="button" onClick={() => toggleSavedGuide(item.id)}>إزالة من المحفوظات</button>
                    </div>
                  </article>
                ))}
            </section>
          </>
        )}
    </>
  );
}
