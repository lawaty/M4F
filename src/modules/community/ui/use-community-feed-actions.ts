"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { CommunityComment } from "../domain/comment";
import { createCommunityComment } from "../domain/comment";

interface UseCommunityFeedActionsInput {
  principal: Principal;
  notifications: NotificationRepository;
  items: CommunityFeedItem[];
  setItems: Dispatch<SetStateAction<CommunityFeedItem[]>>;
  following: string[];
  setFollowing: Dispatch<SetStateAction<string[]>>;
  setLiked: Dispatch<SetStateAction<string[]>>;
  setSaved: Dispatch<SetStateAction<string[]>>;
  setComments: Dispatch<SetStateAction<Record<string, CommunityComment[]>>>;
  onError(message: string): void;
}

export function useCommunityFeedActions({
  principal,
  notifications,
  items,
  setItems,
  following,
  setFollowing,
  setLiked,
  setSaved,
  setComments,
  onError,
}: UseCommunityFeedActionsInput) {
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState("");
  const [failedMedia, setFailedMedia] = useState<string[]>([]);

  function toggleFollow(authorId: string): void {
    setFollowing(current =>
      current.includes(authorId)
        ? current.filter(id => id !== authorId)
        : [...current, authorId],
    );
  }

  function startEditing(item: CommunityFeedItem): void {
    setEditingPostId(item.id);
    setEditDraft(item.excerpt);
  }

  function cancelEditing(): void {
    setEditingPostId(null);
    setEditDraft("");
  }

  function savePostEdit(postId: string): void {
    const value = editDraft.trim();
    if (!value) {
      onError("لا يمكن حفظ منشور فارغ.");
      return;
    }
    setItems(current => current.map(item =>
      item.id === postId && item.author.id === principal.memberId
        ? { ...item, title: value.slice(0, 90), excerpt: value }
        : item,
    ));
    cancelEditing();
    onError("تم تحديث المنشور في بيانات العرض المحلية.");
  }

  function deletePost(postId: string): void {
    if (!window.confirm("هل تريد حذف هذا المنشور من بيانات العرض المحلية؟")) return;
    setItems(current => current.filter(item =>
      !(item.id === postId && item.author.id === principal.memberId),
    ));
    setLiked(current => current.filter(id => id !== postId));
    setSaved(current => current.filter(id => id !== postId));
    setComments(current => {
      const next = { ...current };
      delete next[postId];
      return next;
    });
    onError("تم حذف المنشور من بيانات العرض المحلية.");
  }

  function addComment(postId: string): void {
    try {
      const comment = createCommunityComment({
        id: crypto.randomUUID(),
        body: commentDraft,
        createdAt: new Date().toISOString(),
      }, principal);
      setComments(current => ({
        ...current,
        [postId]: [...(current[postId] || []), comment],
      }));
      setCommentDraft("");
      setCommentingOn(null);
      const target = items.find(item => item.id === postId);
      if (target && target.author.id !== principal.memberId) {
        void notifications.add({
          id: crypto.randomUUID(),
          memberId: target.author.id,
          kind: "reply",
          title: "تعليق جديد على منشورك",
          body: comment.body.slice(0, 180),
          createdAt: new Date().toISOString(),
          readAt: null,
          targetPath: "/posts/" + encodeURIComponent(postId),
        });
      }
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر إضافة التعليق.");
    }
  }

  async function share(item: CommunityFeedItem): Promise<void> {
    const url = typeof window !== "undefined"
      ? window.location.origin + "/posts/" + item.id
      : "";
    try {
      await navigator.clipboard.writeText(url);
      onError("تم نسخ رابط المشاركة.");
    } catch {
      onError(
        url
          ? "تعذر النسخ تلقائياً. انسخ الرابط من شريط العنوان بعد فتح المنشور."
          : "تعذر إنشاء رابط المشاركة.",
      );
    }
  }

  function toggleComment(postId: string): void {
    setCommentingOn(current => current === postId ? null : postId);
  }

  function toggleLike(postId: string): void {
    setLiked(current => current.includes(postId)
      ? current.filter(id => id !== postId)
      : [...current, postId]);
  }

  function toggleSave(postId: string): void {
    setSaved(current => current.includes(postId)
      ? current.filter(id => id !== postId)
      : [...current, postId]);
  }

  function markMediaFailed(postId: string): void {
    setFailedMedia(current => current.includes(postId) ? current : [...current, postId]);
  }

  return {
    editingPostId,
    editDraft,
    setEditDraft,
    commentingOn,
    commentDraft,
    setCommentDraft,
    failedMedia,
    toggleFollow,
    startEditing,
    cancelEditing,
    savePostEdit,
    deletePost,
    addComment,
    share,
    toggleComment,
    toggleLike,
    toggleSave,
    markMediaFailed,
  };
}
