"use client";

import { useState } from "react";
import type { CommunityIntent } from "@/platform/data/contracts";
import type { ExploreTab } from "./use-explore-search";

export function useExploreFilterState() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<ExploreTab>("all");
  const [postIntentFilter, setPostIntentFilter] = useState<"all" | CommunityIntent>("all");
  const [postTopicFilter, setPostTopicFilter] = useState("all");
  const [topicCategoryFilter, setTopicCategoryFilter] = useState("all");
  const [guideHeroFilter, setGuideHeroFilter] = useState("all");
  const [guideRoleFilter, setGuideRoleFilter] = useState("all");
  const [guidePatchFilter, setGuidePatchFilter] = useState("all");

  return {
    query,
    setQuery,
    activeTab,
    setActiveTab,
    postIntentFilter,
    setPostIntentFilter,
    postTopicFilter,
    setPostTopicFilter,
    topicCategoryFilter,
    setTopicCategoryFilter,
    guideHeroFilter,
    setGuideHeroFilter,
    guideRoleFilter,
    setGuideRoleFilter,
    guidePatchFilter,
    setGuidePatchFilter,
  };
}
