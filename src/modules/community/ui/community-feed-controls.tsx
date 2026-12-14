"use client";

import type { CommunityContentType, CommunityIntent } from "@/platform/data/contracts";
import { contentTypes, intentLabels, typeLabels, type FeedMode } from "./community-options";

interface CommunityFeedControlsProps {
  filter: "all" | CommunityContentType;
  onFilterChange(value: "all" | CommunityContentType): void;
  intentFilter: "all" | CommunityIntent;
  onIntentFilterChange(value: "all" | CommunityIntent): void;
  feedMode: FeedMode;
  onFeedModeChange(value: FeedMode): void;
  visibleCount: number;
}

export function CommunityFeedControls({
  filter,
  onFilterChange,
  intentFilter,
  onIntentFilterChange,
  feedMode,
  onFeedModeChange,
  visibleCount,
}: CommunityFeedControlsProps) {
  return <>
  <nav className="community-feed-modes" aria-label="نوع الخلاصة">{([["for-you","الرئيسية"],["following","المتابَعون"],["latest","الأحدث"]] as [FeedMode,string][]).map(([key,label])=><button key={key} className={feedMode===key?"selected":""} aria-pressed={feedMode===key} onClick={()=>onFeedModeChange(key)}>{label}</button>)}</nav>
  <nav className="community-filters" aria-label="تصفية المنشورات">{(["all",...contentTypes] as ("all"|CommunityContentType)[]).map(x=><button key={x} className={filter===x?"selected":""} aria-pressed={filter===x} onClick={()=>onFilterChange(x)}>{x==="all"?"الكل":typeLabels[x]}</button>)}</nav>
  <nav className="community-intent-filters" aria-label="تصفية حسب هدف المشاركة">{(["all","question","discussion","analysis_request","analysis_share"] as ("all"|CommunityIntent)[]).map(value=><button key={value} className={intentFilter===value?"selected":""} aria-pressed={intentFilter===value} onClick={()=>onIntentFilterChange(value)}>{value==="all"?"كل أنواع المشاركة":intentLabels[value]}</button>)}</nav><div className="community-feed-heading"><h2>من المجتمع</h2><span>{visibleCount} منشور</span></div>
  </>;
}
