export const CONTENT_CATEGORIES = ["funny", "gameplay", "highlight", "guide_tip", "general"] as const;
export type ContentCategory = typeof CONTENT_CATEGORIES[number];
export const POST_INTENTS = ["general", "question", "discussion", "analysis_request", "analysis_share"] as const;
export type PostIntent = typeof POST_INTENTS[number];
export type MediaAsset = { kind: "image" | "video"; url: string; alt?: string };
export type SocialPost = {
  id: string; authorId: string; title: string; caption: string; category: ContentCategory; intent: PostIntent;
  media: MediaAsset[]; topics: string[]; createdAt: string;
};
export type CreateSocialPostResult = { ok: true; post: SocialPost } | { ok: false; error: "content_required" | "title_required" | "title_too_long" | "topics_required" | "caption_too_long" | "too_many_media" | "invalid_media_url" | "invalid_media_kind" };
export function createSocialPost(input: {
  authorId: string; title?: string; caption: string; category: ContentCategory; intent: PostIntent;
  media?: MediaAsset[]; topics?: string[];
}, id: string, createdAt: string): CreateSocialPostResult {
  const caption = input.caption.trim();
  const title = input.title?.trim() || "";
  const topics = [...new Set((input.topics ?? []).map(x => x.trim()).filter(Boolean))];
  const media = input.media ?? [];
  if (input.intent === "question" && !title) return { ok: false, error: "title_required" };
  if (title.length > 120) return { ok: false, error: "title_too_long" };
  if ((input.intent === "question" || input.intent === "analysis_request") && topics.length === 0) return { ok: false, error: "topics_required" };
  if (!caption && media.length === 0) return { ok: false, error: "content_required" };
  if (caption.length > 5000) return { ok: false, error: "caption_too_long" };
  if (media.length > 10) return { ok: false, error: "too_many_media" };
  for (const asset of media) {
    if (asset.kind !== "image" && asset.kind !== "video") return { ok: false, error: "invalid_media_kind" };
    if (asset.kind === "image" && asset.url.startsWith("data:")) { if (!/^data:image\/(png|jpeg|webp|gif);base64,/.test(asset.url) || asset.url.length > 2_800_000) return { ok: false, error: "invalid_media_url" }; continue; }
    try { const url = new URL(asset.url); if (url.protocol !== "https:" && url.protocol !== "http:") return { ok: false, error: "invalid_media_url" }; }
    catch { return { ok: false, error: "invalid_media_url" }; }
  }
  return { ok: true, post: { id, authorId: input.authorId, title: title || caption.slice(0, 90), caption, category: input.category, intent: input.intent, media: [...media], topics, createdAt } };
}
