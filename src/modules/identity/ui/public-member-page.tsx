"use client";

import Link from "next/link";

import { WorkspaceError } from "@/platform/ui/workspace-error";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { usePublicMemberProfile } from "./use-public-member-profile";

export function PublicMemberPage({ memberId }: { memberId: string }) {
  const {
    member,
    posts,
    profileDetails,
    following,
    loading,
    loadError,
    retry,
    actionError,
    canFollow,
    isOwnProfile,
    toggleFollow,
    principal,
  } = usePublicMemberProfile(memberId);

  if (loading) {
    return <WorkspaceSkeleton label="جاري تحميل الملف العام..." />;
  }

  if (loadError) {
    return <WorkspaceError message="تعذر تحميل الملف العام." onRetry={retry} />;
  }

  if (!member) {
    return (
      <section className="workspace-empty">
        <h1>الملف غير متاح</h1>
        <Link href="/explore">العودة للاستكشاف</Link>
      </section>
    );
  }

  return (
    <>
      <header className="workspace-page-header">
        <div className="workspace-member">
          <span className="workspace-avatar">{member.avatarInitials}</span>
          <div>
            <span className="workspace-eyebrow">PUBLIC PLAYER PROFILE</span>
            <h1>{member.displayName}</h1>
            <p>
              {member.handle} · {member.membershipLabel}
            </p>
          </div>
        </div>
        {!isOwnProfile ? (canFollow ? (
          <button className="workspace-button" aria-pressed={following.includes(memberId)} onClick={toggleFollow}>
            {following.includes(memberId) ? "إلغاء المتابعة" : "＋ متابعة اللاعب"}
          </button>
        ) : (
          <Link className="workspace-button" href={principal.authenticated ? "/verify?next=" + encodeURIComponent("/members/" + memberId) : "/login?next=" + encodeURIComponent("/members/" + memberId)}>
            {principal.authenticated ? "تأكيد الحساب للمتابعة" : "سجّل الدخول للمتابعة"}
          </Link>
        )) : null}
      </header>
      {actionError&&<p role="alert" className="auth-error">{actionError}</p>}

      {profileDetails.bio || profileDetails.playerId || profileDetails.rank ? (
        <section className="workspace-card">
          <h2>نبذة اللاعب</h2>
          {profileDetails.bio ? <p>{profileDetails.bio}</p> : null}
          {profileDetails.playerId ? <p>Player ID: {profileDetails.playerId}</p> : null}
          {profileDetails.rank ? <p>الرتبة المعلنة: {profileDetails.rank}</p> : null}
          <span className="workspace-muted">بيانات ذاتية غير موثّقة</span>
        </section>
      ) : null}

      <section className="workspace-card">
        <h2>تقدم السمعة داخل M4F</h2>
        <p className="workspace-muted">سيظهر التقدم بعد اعتماد ونشر سياسة السمعة من فريق M4F. لا تُعرض نقاط أو مستويات تقديرية قبل اعتماد السياسة.</p>
        <span className="workspace-tag">السياسة غير مهيأة بعد</span>
      </section>

      <section className="workspace-card">
        <h2>المنشورات العامة</h2>
        <p>{posts.length} منشور متاح</p>
      </section>

      {posts.length === 0 ? (
        <div className="workspace-empty">لا توجد منشورات عامة بعد.</div>
      ) : (
        posts.map((post) => (
          <article className="community-post" key={post.id}>
            <div className="community-post-head">
              <span className="workspace-tag">{post.contentType}</span>
              <span className="workspace-muted">{post.publishedAt}</span>
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            {post.mediaUrl ? (
              post.isVideo ? (
                <video className="community-detail-media" controls src={post.mediaUrl} />
              ) : (
                <img
                  className="community-detail-media"
                  src={post.mediaUrl}
                  alt={post.mediaAlt || "محتوى من المجتمع"}
                />
              )
            ) : null}
            <Link href={`/posts/${post.id}`}>فتح المنشور ←</Link>
          </article>
        ))
      )}
    </>
  );
}
