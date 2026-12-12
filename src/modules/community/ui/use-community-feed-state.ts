"use client";

import { useEffect, useState } from "react";
import type {
  CommunityFeedItem,
} from "@/platform/data/contracts";
import type { CommunityDataProvider } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { Topic } from "@/modules/discovery/domain/topic";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import type { SocialPostRepository } from "../application/social-post-repository";
import type { CommunityInteractionRepository } from "../application/community-interaction-repository";
import type { MemberFollowRepository } from "../application/member-follow-repository";
import type { ContentVisibilityRepository } from "../application/content-visibility-repository";
import type { CommunityComment } from "../domain/comment";
import type { SocialPost } from "../domain/social-post";

interface UseCommunityFeedStateInput {
  community: CommunityDataProvider;
  socialPosts: SocialPostRepository;
  topics: TopicRepository;
  principal: Principal;
  interactions: CommunityInteractionRepository;
  memberFollows: MemberFollowRepository;
  visibility: ContentVisibilityRepository;
  toFeedItem(post: SocialPost): CommunityFeedItem;
  onError(message: string): void;
}

export function useCommunityFeedState({
  community,
  socialPosts,
  topics,
  principal,
  interactions,
  memberFollows,
  visibility,
  toFeedItem,
  onError,
}: UseCommunityFeedStateInput) {
  const [items, setItems] = useState<CommunityFeedItem[]>([]);
  const [availableTopics, setAvailableTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [feedRetry, setFeedRetry] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [comments, setComments] = useState<Record<string, CommunityComment[]>>({});
  const [ready, setReady] = useState(false);
  const [interactionLoadedFor, setInteractionLoadedFor] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    setLoading(true);
    setLoadError(false);

    Promise.all([community.feed(), socialPosts.list(), topics.list()])
      .then(([feed, repositoryPosts, topicItems]) => {
        if (!live) return;
        setAvailableTopics(topicItems);
        const own = interactions.ownPosts();
        const hidden = new Set(visibility.hiddenContentIds());
        const authored = own.length ? own : repositoryPosts.map(toFeedItem);
        setItems([...authored, ...feed].filter(item => !hidden.has(item.id)));
        setLoading(false);
        setReady(true);
      })
      .catch(() => {
        if (!live) return;
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      live = false;
    };
  }, [community, socialPosts, topics, interactions, visibility, toFeedItem, feedRetry]);

  useEffect(() => {
    if (!ready) return;
    try {
      interactions.saveOwnPosts(items.filter(item => item.id.startsWith("demo:")));
      if (interactionLoadedFor !== principal.memberId) return;
      interactions.saveMemberInteractions(principal.memberId, { liked, saved });
      memberFollows.saveFollowing(principal.memberId, following);
      interactions.saveComments(comments);
    } catch {
      onError("مساحة التخزين التجريبية ممتلئة؛ تعذر حفظ بعض التغييرات.");
    }
  }, [
    items,
    ready,
    liked,
    saved,
    following,
    comments,
    interactionLoadedFor,
    principal.memberId,
    interactions,
    memberFollows,
    onError,
  ]);

  useEffect(() => {
    setInteractionLoadedFor(null);
    try {
      const memberInteractions = interactions.memberInteractions(principal.memberId);
      setLiked(memberInteractions.liked);
      setSaved(memberInteractions.saved);
      setFollowing(memberFollows.following(principal.memberId));
      setComments(interactions.comments());
    } catch {
      setLiked([]);
      setSaved([]);
      setFollowing([]);
      setComments({});
    }
    setInteractionLoadedFor(principal.memberId);
  }, [principal.memberId, interactions, memberFollows]);

  return {
    items,
    setItems,
    availableTopics,
    loading,
    loadError,
    feedRetry,
    setFeedRetry,
    liked,
    setLiked,
    saved,
    setSaved,
    following,
    setFollowing,
    comments,
    setComments,
    ready,
  };
}
