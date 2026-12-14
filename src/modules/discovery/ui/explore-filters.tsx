"use client";

import type { CommunityIntent } from "@/platform/data/contracts";

type ExploreTab = "all" | "posts" | "topics" | "guides" | "members";

interface ExploreFiltersProps {
  activeTab: ExploreTab;
  postIntentFilter: "all" | CommunityIntent;
  onPostIntentFilterChange(value: "all" | CommunityIntent): void;
  postTopicFilter: string;
  onPostTopicFilterChange(value: string): void;
  postTopics: string[];
  topicCategoryFilter: string;
  onTopicCategoryFilterChange(value: string): void;
  topicCategories: string[];
  guideHeroFilter: string;
  onGuideHeroFilterChange(value: string): void;
  guideHeroes: string[];
  guideRoleFilter: string;
  onGuideRoleFilterChange(value: string): void;
  guideRoles: string[];
  guidePatchFilter: string;
  onGuidePatchFilterChange(value: string): void;
  guidePatches: string[];
}

export function ExploreFilters({
  activeTab,
  postIntentFilter,
  onPostIntentFilterChange,
  postTopicFilter,
  onPostTopicFilterChange,
  postTopics,
  topicCategoryFilter,
  onTopicCategoryFilterChange,
  topicCategories,
  guideHeroFilter,
  onGuideHeroFilterChange,
  guideHeroes,
  guideRoleFilter,
  onGuideRoleFilterChange,
  guideRoles,
  guidePatchFilter,
  onGuidePatchFilterChange,
  guidePatches,
}: ExploreFiltersProps) {
  return <>
  {activeTab==="posts"&&<section className="workspace-card explore-filter-panel">
   <label>نوع المشاركة<select value={postIntentFilter} onChange={event=>onPostIntentFilterChange(event.target.value as "all"|CommunityIntent)}><option value="all">كل أنواع المشاركة</option><option value="general">مشاركة</option><option value="question">سؤال</option><option value="discussion">نقاش</option><option value="analysis_request">طلب تحليل</option><option value="analysis_share">تحليل</option></select></label>
   <label>الموضوع<select value={postTopicFilter} onChange={event=>onPostTopicFilterChange(event.target.value)}><option value="all">كل المواضيع</option>{postTopics.map(topic=><option key={topic}>{topic}</option>)}</select></label>
  </section>}
  {activeTab==="topics"&&<section className="workspace-card explore-filter-panel"><label>تصنيف الموضوع<select value={topicCategoryFilter} onChange={event=>onTopicCategoryFilterChange(event.target.value)}><option value="all">كل التصنيفات</option>{topicCategories.map(category=><option key={category}>{category}</option>)}</select></label></section>}
  {activeTab==="guides"&&<section className="workspace-card explore-filter-panel">
   <label>البطل<select value={guideHeroFilter} onChange={event=>onGuideHeroFilterChange(event.target.value)}><option value="all">كل الأبطال</option>{guideHeroes.map(hero=><option key={hero}>{hero}</option>)}</select></label>
   <label>المركز<select value={guideRoleFilter} onChange={event=>onGuideRoleFilterChange(event.target.value)}><option value="all">كل المراكز</option>{guideRoles.map(role=><option key={role}>{role}</option>)}</select></label>
   <label>إصدار اللعبة<select value={guidePatchFilter} onChange={event=>onGuidePatchFilterChange(event.target.value)}><option value="all">كل الإصدارات</option>{guidePatches.map(patch=><option key={patch}>{patch}</option>)}</select></label>
  </section>}

  </>;
}
