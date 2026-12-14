import type { BrowserStorage } from "@/platform/data/storage";
import type { ContentVisibilityRepository } from "../application/content-visibility-repository";

const HIDDEN_CONTENT_KEY = "m4f:moderation:hidden-content:v1";

export class BrowserContentVisibilityRepository implements ContentVisibilityRepository {
  constructor(private readonly storage: BrowserStorage) {}

  hiddenContentIds(): string[] {
    try {
      const value = this.storage.get(HIDDEN_CONTENT_KEY);
      const parsed: unknown = value ? JSON.parse(value) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  }

  hideContent(contentId: string): void {
    if (!contentId.trim()) return;
    const hidden = new Set(this.hiddenContentIds());
    hidden.add(contentId);
    try {
      this.storage.set(HIDDEN_CONTENT_KEY, JSON.stringify([...hidden]));
    } catch {
      // The mock moderation decision remains recorded if visibility storage is unavailable.
    }
  }
}
