"use client";

import { useMemo } from "react";
import type { CommunityFeedItem, CommunityIntent, MemberSummary, OfficialGuide } from "@/platform/data/contracts";
import { searchTopics, type Topic } from "../domain/topic";

export type ExploreTab = "all" | "posts" | "topics" | "guides" | "members";

interface UseExploreSearchInput {
  items: Topic[];
  posts: CommunityFeedItem[];
  publicGuides: OfficialGuide[];
  directory: MemberSummary[];
  query: string;
  activeTab: ExploreTab;
  postIntentFilter: "all" | CommunityIntent;
  postTopicFilter: string;
  topicCategoryFilter: string;
  guideHeroFilter: string;
  guideRoleFilter: string;
  guidePatchFilter: string;
}

export function useExploreSearch({
  items,
  posts,
  publicGuides,
  directory,
  query,
  activeTab,
  postIntentFilter,
  postTopicFilter,
  topicCategoryFilter,
  guideHeroFilter,
  guideRoleFilter,
  guidePatchFilter,
}: UseExploreSearchInput) {
  const visible = useMemo(
    () => searchTopics(items, query).filter(topic => topicCategoryFilter === "all" || topic.category === topicCategoryFilter),
    [items, query, topicCategoryFilter],
  );

  const postTopics = useMemo(
    () => [...new Set(posts.flatMap(post => [post.topic, ...(post.topics || [])].filter(Boolean)))].sort(),
    [posts],
  );

  const guideHeroes = useMemo(
    () => [...new Set(publicGuides.map(guide => guide.hero).filter((value): value is string => Boolean(value)))].sort(),
    [publicGuides],
  );

  const guideRoles = useMemo(
    () => [...new Set(publicGuides.map(guide => guide.role).filter((value): value is string => Boolean(value)))].sort(),
    [publicGuides],
  );

  const guidePatches = useMemo(
    () => [...new Set(publicGuides.map(guide => guide.patchVersion).filter((value): value is string => Boolean(value)))].sort(),
    [publicGuides],
  );

  const matchingPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery && activeTab !== "posts" && activeTab !== "all") return [];
    return posts.filter(post =>
      (!normalizedQuery || [
        post.title,
        post.excerpt,
        post.author.displayName,
        post.author.handle,
        post.topic,
        ...(post.topics || []),
        post.hero,
        post.rank,
      ].filter(Boolean).join(" ").toLocaleLowerCase().includes(normalizedQuery))
      && (postIntentFilter === "all" || post.intent === postIntentFilter)
      && (postTopicFilter === "all" || post.topic === postTopicFilter || (post.topics || []).includes(postTopicFilter)),
    );
  }, [posts, query, postIntentFilter, postTopicFilter, activeTab]);

  const matchingMembers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery && activeTab !== "members" && activeTab !== "all") return [];
    const members = new Map(directory.map(member => [member.id, member]));
    return [...members.values()].filter(member =>
      !normalizedQuery
      || [member.displayName, member.handle, member.membershipLabel].join(" ").toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [directory, query, activeTab]);

  const matchingGuides = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery && activeTab !== "guides" && activeTab !== "all") return [];
    return publicGuides.filter(guide =>
      (!normalizedQuery || [
        guide.title,
        guide.summary,
        guide.category,
        guide.hero,
        guide.role,
        guide.patchVersion,
        ...(guide.topics || []),
      ].filter(Boolean).join(" ").toLocaleLowerCase().includes(normalizedQuery))
      && (guideHeroFilter === "all" || guide.hero === guideHeroFilter)
      && (guideRoleFilter === "all" || guide.role === guideRoleFilter)
      && (guidePatchFilter === "all" || guide.patchVersion === guidePatchFilter),
    );
  }, [publicGuides, query, guideHeroFilter, guideRoleFilter, guidePatchFilter, activeTab]);

  return { visible, postTopics, guideHeroes, guideRoles, guidePatches, matchingPosts, matchingMembers, matchingGuides };
}
