"use client";

import Link from "next/link";
import type { CommunityFeedItem } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { CommunityComment } from "../domain/comment";
import { intentLabels, typeLabels } from "./community-options";
import { readMockDisplayName } from "@/platform/mock/member-profile";

interface CommunityPostCardProps {
  item: CommunityFeedItem;
  principal: Principal;
  following: string[];
  liked: string[];
  saved: string[];
  comments: CommunityComment[];
  editing: boolean;
  editDraft: string;
  commenting: boolean;
  commentDraft: string;
  failedMedia: boolean;
  onFollow(authorId: string): void;
  onEdit(): void;
  onDelete(): void;
  onEditDraftChange(value: string): void;
  onSaveEdit(): void;
  onCancelEdit(): void;
  onMediaError(): void;
  onLike(): void;
  onCommentToggle(): void;
  onSaveToggle(): void;
  onShare(): void;
  onCommentDraftChange(value: string): void;
  onAddComment(): void;
}

export function CommunityPostCard({
  item,
  principal,
  following,
  liked,
  saved,
  comments,
  editing,
  editDraft,
  commenting,
  commentDraft,
  failedMedia,
  onFollow,
  onEdit,
  onDelete,
  onEditDraftChange,
  onSaveEdit,
  onCancelEdit,
  onMediaError,
  onLike,
  onCommentToggle,
  onSaveToggle,
  onShare,
  onCommentDraftChange,
  onAddComment,
}: CommunityPostCardProps) {
  const { storage } = useM4FData();
  const isOwner = item.author.id === principal.memberId;
  const isLiked = liked.includes(item.id);
  const isSaved = saved.includes(item.id);
  const isFollowing = following.includes(item.author.id);
  const canInteract = principal.authenticated && principal.verified !== false;
  const interactionGate = principal.authenticated
    ? "/verify?next=" + encodeURIComponent("/posts/" + item.id)
    : "/login?next=" + encodeURIComponent("/posts/" + item.id);

  return (
    <article className="community-post">
      <div className="community-post-head">
        <span className="workspace-avatar">{item.author.avatarInitials}</span>
        <div className="community-author">
          <b>{item.author.displayName}</b>
          <small>{item.author.membershipLabel} · {item.publishedAt}</small>
        </div>
        <span className="workspace-tag">{typeLabels[item.contentType]}</span>
        {!isOwner && (canInteract ? (
          <button className="community-follow" aria-pressed={isFollowing} onClick={() => onFollow(item.author.id)}>
            {isFollowing ? "متابَع" : "＋ متابعة"}
          </button>
        ) : (
          <Link className="community-follow" href={interactionGate}>
            {principal.authenticated ? "تأكيد الحساب" : "سجّل الدخول للمتابعة"}
          </Link>
        ))}
      </div>

      {editing ? (
        <div className="community-comment-box">
          <textarea
            value={editDraft}
            maxLength={5000}
            onChange={event => onEditDraftChange(event.target.value)}
            aria-label="تعديل نص المنشور"
          />
          <button className="workspace-button" onClick={onSaveEdit} disabled={!editDraft.trim()}>
            حفظ التعديل
          </button>
          <button className="workspace-button secondary" onClick={onCancelEdit}>إلغاء</button>
        </div>
      ) : (
        <>
          {item.title && <h3>{item.title}</h3>}
          {item.excerpt && <p className="community-post-copy">{item.excerpt}</p>}
        </>
      )}

      {item.mediaUrl && (
        <div className="community-media">
          {failedMedia ? (
            <div className="community-media-fallback">
              تعذر تحميل الوسائط · المحتوى النصي ما زال متاحاً
            </div>
          ) : item.isVideo ? (
            <video
              aria-label={item.mediaAlt || item.title || "فيديو مشارك من المجتمع"}
              controls
              playsInline
              preload="metadata"
              onError={onMediaError}
            >
              <source src={item.mediaUrl} />
            </video>
          ) : (
            <img
              src={item.mediaUrl}
              alt={item.mediaAlt || "محتوى مشارك من المجتمع"}
              loading="lazy"
              onError={onMediaError}
            />
          )}
        </div>
      )}

      <div className="community-post-meta">
        <span>#{item.topic}</span>
        {item.topics?.filter(topic => topic !== item.topic).map(topic => (
          <span key={topic}>#{topic}</span>
        ))}
        {item.hero && <span>{item.hero}</span>}
        {item.rank && <span>{item.rank}</span>}
        <span>{intentLabels[item.intent]}</span>
      </div>

      <div className="community-post-actions">
        {isOwner && item.id.startsWith("mock:") && (
          <>
            <button onClick={onEdit}>تعديل</button>
            <button onClick={onDelete}>حذف</button>
          </>
        )}
        {canInteract ? <button aria-pressed={isLiked} onClick={onLike}>
          {isLiked ? "♥" : "♡"} إعجاب · {item.likesCount + (isLiked ? 1 : 0)}
        </button> : <Link href={interactionGate}>{principal.authenticated ? "تأكيد الحساب للإعجاب" : "سجّل الدخول للإعجاب"}</Link>}
        {canInteract ? <button onClick={onCommentToggle}>◯ تعليق · {item.responseCount + comments.length}</button> : <Link href={interactionGate}>{principal.authenticated ? "تأكيد الحساب للتعليق" : "سجّل الدخول للتعليق"}</Link>}
        {canInteract ? <button aria-pressed={isSaved} onClick={onSaveToggle}>
          {isSaved ? "★ محفوظ" : "☆ حفظ"}
        </button> : <Link href={interactionGate}>{principal.authenticated ? "تأكيد الحساب للحفظ" : "سجّل الدخول للحفظ"}</Link>}
        <button onClick={onShare}>↗ مشاركة</button>
        <Link href={"/posts/" + item.id}>فتح المنشور ←</Link>
        <span>{intentLabels[item.intent]}</span>
      </div>

      {commenting && (
        <div className="community-comment-box">
          <input
            aria-label="اكتب تعليقاً على المنشور"
            value={commentDraft}
            onChange={event => onCommentDraftChange(event.target.value)}
            placeholder="اكتب تعليقك..."
            onKeyDown={event => {
              if (event.key === "Enter") onAddComment();
            }}
          />
          <button
            className="workspace-button"
            onClick={onAddComment}
            disabled={!commentDraft.trim() || !canInteract}
          >
            إرسال
          </button>
        </div>
      )}

      {comments.map(comment => (
        <p className="community-inline-comment" key={comment.id}>
          <b>
            {comment.authorId === principal.memberId
              ? "أنت"
              : comment.authorId === "unknown"
                ? "عضو سابق"
                : readMockDisplayName(comment.authorId, storage, comment.authorId)}
            :
          </b>{" "}
          {comment.body}
        </p>
      ))}
    </article>
  );
}
