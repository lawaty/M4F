import type { CommunityContentType, CommunityIntent } from "@/platform/data/contracts";

export const typeLabels: Record<CommunityContentType, string> = {
  funny: "ضحك وميمز",
  gameplay: "Gameplay",
  highlight: "Highlights",
  guide: "نصائح وأدلة",
  general: "عام",
};

export const intentLabels: Record<CommunityIntent, string> = {
  general: "مشاركة",
  question: "سؤال",
  discussion: "نقاش",
  analysis_request: "طلب تحليل",
  analysis_share: "تحليل",
};

export const contentTypes: CommunityContentType[] = [
  "funny",
  "gameplay",
  "highlight",
  "guide",
  "general",
];

export const intents: CommunityIntent[] = [
  "general",
  "question",
  "discussion",
  "analysis_request",
  "analysis_share",
];

export type FeedMode = "for-you" | "following" | "latest";
