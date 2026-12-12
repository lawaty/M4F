"use client";

import { useEffect, useState } from "react";
import type { CommunityDataProvider, CommunityFeedItem } from "@/platform/data/contracts";
import type { CommunityInteractionRepository, CommunityAnswer, CommunityAnalysisEntry, CommunityPostWorkflow } from "../application/community-interaction-repository";
import type { ContentVisibilityRepository } from "../application/content-visibility-repository";
import type { CommunityComment } from "../domain/comment";
import type { Question } from "../domain/question";
import type { AnalysisRequest } from "../domain/analysis-request";

interface UseSocialPostDetailDataInput {
  community: CommunityDataProvider;
  interactions: CommunityInteractionRepository;
  visibility: ContentVisibilityRepository;
  postId: string;
  retry: number;
  onError(message: string): void;
}

export function useSocialPostDetailData({
  community,
  interactions,
  visibility,
  postId,
  retry,
  onError,
}: UseSocialPostDetailDataInput) {
  const [post, setPost] = useState<CommunityFeedItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [answers, setAnswers] = useState<CommunityAnswer[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisRequest | null>(null);
  const [analysisEntries, setAnalysisEntries] = useState<CommunityAnalysisEntry[]>([]);

  useEffect(() => {
    let live = true;
    setLoading(true);
    setLoadError(false);
    onError("");

    Promise.all([community.feed(), Promise.resolve(interactions.ownPosts())])
      .then(([feed, own]) => {
        if (!live) return;
        const hidden = new Set(visibility.hiddenContentIds());
        const found = hidden.has(postId)
          ? null
          : [...own, ...feed].find(item => item.id === postId) ?? null;
        setPost(found);
        const saved: CommunityPostWorkflow | null = interactions.workflow(postId);
        setComments(interactions.commentsForPost(postId));

        if (found?.intent === "question") {
          setQuestion(saved?.question ?? {
            id: postId,
            authorId: found.author.id,
            status: "open",
            acceptedAnswerId: null,
          });
          setAnswers(saved?.answers ?? []);
        } else {
          setQuestion(null);
          setAnswers([]);
        }

        if (found?.intent === "analysis_request") {
          setAnalysis(saved?.analysis ?? {
            id: postId,
            authorId: found.author.id,
            status: "open",
            contributionIds: [],
          });
          setAnalysisEntries(saved?.analysisEntries ?? []);
        } else {
          setAnalysis(null);
          setAnalysisEntries([]);
        }

        setLoading(false);
      })
      .catch(() => {
        if (!live) return;
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      live = false;
    };
  }, [community, interactions, visibility, postId, retry, onError]);

  function persistWorkflow(next: CommunityPostWorkflow): void {
    try {
      interactions.saveWorkflow(postId, next);
    } catch {
      onError("تعذر حفظ التغيير محلياً.");
    }
  }

  function persistComments(next: CommunityComment[]): void {
    try {
      interactions.saveCommentsForPost(postId, next);
    } catch {
      onError("تعذر حفظ التعليق محلياً.");
    }
  }

  return {
    post,
    setPost,
    loading,
    loadError,
    comments,
    setComments,
    question,
    setQuestion,
    answers,
    setAnswers,
    analysis,
    setAnalysis,
    analysisEntries,
    setAnalysisEntries,
    persistWorkflow,
    persistComments,
  };
}
