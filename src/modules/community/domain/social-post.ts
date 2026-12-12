export const CONTENT_CATEGORIES = ["funny", "gameplay", "highlight", "guide_tip", "general"] as const;
export type ContentCategory = typeof CONTENT_CATEGORIES[number];
export const POST_INTENTS = ["general", "question", "discussion", "analysis_request", "analysis_share"] as const;
export type PostIntent = typeof POST_INTENTS[number];
export type MediaAsset = { kind: "image" | "video"; url: string; alt?: string };
export type SocialPost = {
  id: string; authorId: string; caption: string; category: ContentCategory; intent: PostIntent;
  media: MediaAsset[]; topics: string[]; createdAt: string;
};
export type CreateSocialPostResult = { ok: true; post: SocialPost } | { ok: false; error: "content_required" | "caption_too_long" | "too_many_media" | "invalid_media_url" | "invalid_media_kind" };
export function createSocialPost(input: {
  authorId: string; caption: string; category: ContentCategory; intent: PostIntent;
  media?: MediaAsset[]; topics?: string[];
}, id: string, createdAt: string): CreateSocialPostResult {
  const caption = input.caption.trim();
  const media = input.media ?? [];
  if (!caption && media.length === 0) return { ok: false, error: "content_required" };
  if (caption.length > 5000) return { ok: false, error: "caption_too_long" };
  if (media.length > 10) return { ok: false, error: "too_many_media" };
  for (const asset of media) {
    if (asset.kind !== "image" && asset.kind !== "video") return { ok: false, error: "invalid_media_kind" };
    if (asset.kind === "image" && asset.url.startsWith("data:")) { if (!/^data:image\/(png|jpeg|webp|gif);base64,/.test(asset.url) || asset.url.length > 2_800_000) return { ok: false, error: "invalid_media_url" }; continue; }
    try { const url = new URL(asset.url); if (url.protocol !== "https:" && url.protocol !== "http:") return { ok: false, error: "invalid_media_url" }; }
    catch { return { ok: false, error: "invalid_media_url" }; }
  }
  return { ok: true, post: { id, authorId: input.authorId, caption, category: input.category, intent: input.intent, media: [...media], topics: [...new Set((input.topics ?? []).map(x => x.trim()).filter(Boolean))], createdAt } };
}
