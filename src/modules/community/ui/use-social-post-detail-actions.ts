"use client";

import { useState } from "react";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { ModerationWorkflowActions } from "@/modules/community/application/moderation-workflow-actions";
import type { CommunityInteractionRepository } from "../application/community-interaction-repository";
import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { CommunityComment } from "../domain/comment";
import type { Question } from "../domain/question";
import type { AnalysisRequest } from "../domain/analysis-request";
import type { CommunityAnswer, CommunityAnalysisEntry, CommunityPostWorkflow } from "../application/community-interaction-repository";
import {
  acceptAnswer,
  reopenQuestion,
  resolveQuestion,
} from "../domain/question";
import {
  addAnalysisContribution,
  concludeAnalysis,
  reopenAnalysis,
} from "../domain/analysis-request";
import {
  createCommunityComment,
  editCommunityComment,
  deleteCommunityComment,
} from "../domain/comment";

interface UseSocialPostDetailActionsInput {
  postId: string;
  principal: Principal;
  notifications: NotificationRepository;
  submitReport(targetId: string, authorId: string, reason: string): void;
  communityInteractions: CommunityInteractionRepository;
  post: CommunityFeedItem | null;
  setPost(value: CommunityFeedItem | null): void;
  question: Question | null;
  setQuestion(value: Question | null): void;
  answers: CommunityAnswer[];
  setAnswers(value: CommunityAnswer[]): void;
  analysis: AnalysisRequest | null;
  setAnalysis(value: AnalysisRequest | null): void;
  analysisEntries: CommunityAnalysisEntry[];
  setAnalysisEntries(value: CommunityAnalysisEntry[]): void;
  comments: CommunityComment[];
  setComments(value: CommunityComment[]): void;
  persistWorkflow(value: CommunityPostWorkflow): void;
  persistComments(value: CommunityComment[]): void;
  routerPush(path: string): void;
  onError(message: string): void;
}

export function useSocialPostDetailActions({
  postId,
  principal,
  notifications,
  submitReport,
  communityInteractions,
  post,
  setPost,
  question,
  setQuestion,
  answers,
  setAnswers,
  analysis,
  setAnalysis,
  analysisEntries,
  setAnalysisEntries,
  comments,
  setComments,
  persistWorkflow,
  persistComments,
  routerPush,
  onError,
}: UseSocialPostDetailActionsInput) {
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [editBody, setEditBody] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [commentEditDraft, setCommentEditDraft] = useState("");
  const [reportReason, setReportReason] = useState("");
  const [reported, setReported] = useState(false);
  const [answerDraft, setAnswerDraft] = useState("");
  const [analysisDraft, setAnalysisDraft] = useState("");

  function addAnswer(): void {
    if (!principal.authenticated || principal.verified === false) {
      onError("يلزم تسجيل الدخول وتأكيد الحساب للإجابة.");
      return;
    }
    const body = answerDraft.trim();
    if (!body || !question) return;
    const answer = { id: crypto.randomUUID(), body, authorId: principal.memberId };
    const nextAnswers = [...answers, answer];
    setAnswers(nextAnswers);
    setAnswerDraft("");
    persistWorkflow({ question, answers: nextAnswers });
    if (post && post.author.id !== principal.memberId) {
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: post.author.id,
        kind: "reply",
        title: "إجابة جديدة على سؤالك",
        body: body.slice(0, 180),
        createdAt: new Date().toISOString(),
        readAt: null,
        targetPath: "/posts/" + encodeURIComponent(postId),
      });
    }
  }

  function accept(answerId: string): void {
    if (!question) return;
    try {
      const next = acceptAnswer(question, principal.memberId, answerId);
      setQuestion(next);
      persistWorkflow({ question: next, answers });
      const answer = answers.find(item => item.id === answerId);
      if (answer?.authorId) {
        void notifications.add({
          id: crypto.randomUUID(),
          memberId: answer.authorId,
          kind: "accepted_answer",
          title: "تم اعتماد إجابتك",
          body: post?.title || "تم اعتماد إجابتك في المجتمع.",
          createdAt: new Date().toISOString(),
          readAt: null,
          targetPath: "/posts/" + encodeURIComponent(postId),
        });
      }
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر قبول الإجابة.");
    }
  }

  function resolve(): void {
    if (!question) return;
    try {
      const next = resolveQuestion(question, principal.memberId);
      setQuestion(next);
      persistWorkflow({ question: next, answers });
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر حل السؤال.");
    }
  }

  function reopen(): void {
    if (!question) return;
    const next = reopenQuestion(question, principal.memberId);
    setQuestion(next);
    persistWorkflow({ question: next, answers });
  }

  function addAnalysis(): void {
    if (!principal.authenticated || principal.verified === false) {
      onError("يلزم تسجيل الدخول وتأكيد الحساب للمساهمة.");
      return;
    }
    const body = analysisDraft.trim();
    if (!body || !analysis) return;
    const id = crypto.randomUUID();
    const next = addAnalysisContribution(analysis, id);
    const entries = [...analysisEntries, { id, body, authorId: principal.memberId }];
    setAnalysis(next);
    setAnalysisEntries(entries);
    setAnalysisDraft("");
    persistWorkflow({ analysis: next, analysisEntries: entries });
    if (post && post.author.id !== principal.memberId) {
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: post.author.id,
        kind: "reply",
        title: "مساهمة تحليلية جديدة",
        body: body.slice(0, 180),
        createdAt: new Date().toISOString(),
        readAt: null,
        targetPath: "/posts/" + encodeURIComponent(postId),
      });
    }
  }

  function conclude(): void {
    if (!analysis) return;
    try {
      const next = concludeAnalysis(analysis, principal.memberId);
      setAnalysis(next);
      persistWorkflow({ analysis: next, analysisEntries });
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر إنهاء طلب التحليل.");
    }
  }

  function reopenAnalysisRequest(): void {
    if (!analysis) return;
    const next = reopenAnalysis(analysis, principal.memberId);
    setAnalysis(next);
    persistWorkflow({ analysis: next, analysisEntries });
  }

  function addComment(): void {
    try {
      const created = createCommunityComment({
        id: crypto.randomUUID(),
        body: comment,
        createdAt: new Date().toISOString(),
      }, principal);
      const next = [...comments, created];
      setComments(next);
      setComment("");
      persistComments(next);
      if (post && post.author.id !== principal.memberId) {
        void notifications.add({
          id: crypto.randomUUID(),
          memberId: post.author.id,
          kind: "reply",
          title: "تعليق جديد على منشورك",
          body: created.body.slice(0, 180),
          createdAt: new Date().toISOString(),
          readAt: null,
          targetPath: "/posts/" + encodeURIComponent(postId),
        });
      }
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر إضافة التعليق.");
    }
  }

  function saveComment(commentId: string): void {
    const current = comments.find(item => item.id === commentId);
    if (!current) return;
    try {
      const updated = editCommunityComment(current, principal, commentEditDraft);
      const next = comments.map(item => item.id === commentId ? updated : item);
      setComments(next);
      persistComments(next);
      setEditingCommentId(null);
      setCommentEditDraft("");
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر تعديل التعليق.");
    }
  }

  function removeComment(commentId: string): void {
    const current = comments.find(item => item.id === commentId);
    if (!current || !window.confirm("هل تريد حذف تعليقك؟")) return;
    try {
      deleteCommunityComment(current, principal);
      const next = comments.filter(item => item.id !== commentId);
      setComments(next);
      persistComments(next);
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر حذف التعليق.");
    }
  }

  function savePostEdit(): void {
    if (!post || post.author.id !== principal.memberId || !post.id.startsWith("demo:")) return;
    const value = editBody.trim();
    if (!value) {
      onError("لا يمكن حفظ منشور فارغ.");
      return;
    }
    const next = { ...post, title: value.slice(0, 90), excerpt: value };
    setPost(next);
    try {
      const stored = communityInteractions.ownPosts();
      communityInteractions.saveOwnPosts(stored.map(item => item.id === postId ? next : item));
      setEditing(false);
      onError("تم تحديث المنشور محلياً.");
    } catch {
      onError("تعذر حفظ التعديل محلياً.");
    }
  }

  function deletePost(): void {
    if (!post || post.author.id !== principal.memberId || !post.id.startsWith("demo:")) return;
    if (!window.confirm("هل تريد حذف هذا المنشور من بيانات العرض المحلية؟")) return;
    try {
      const stored = communityInteractions.ownPosts();
      communityInteractions.saveOwnPosts(stored.filter(item => item.id !== postId));
      routerPush("/");
    } catch {
      onError("تعذر حذف المنشور محلياً.");
    }
  }

  function reportPost(): void {
    if (!post || post.author.id === principal.memberId) {
      onError("لا يمكنك الإبلاغ عن منشورك.");
      return;
    }
    try {
      submitReport(postId, post.author.id, reportReason);
      setReported(true);
      setReportReason("");
      onError("");
    } catch (error) {
      onError(error instanceof Error ? error.message : "تعذر إرسال البلاغ.");
    }
  }

  return {
    comment,
    setComment,
    editing,
    setEditing,
    editBody,
    setEditBody,
    editingCommentId,
    setEditingCommentId,
    commentEditDraft,
    setCommentEditDraft,
    reportReason,
    setReportReason,
    reported,
    answerDraft,
    setAnswerDraft,
    analysisDraft,
    setAnalysisDraft,
    addAnswer,
    accept,
    resolve,
    reopen,
    addAnalysis,
    conclude,
    reopenAnalysisRequest,
    addComment,
    saveComment,
    removeComment,
    savePostEdit,
    deletePost,
    reportPost,
  };
}
