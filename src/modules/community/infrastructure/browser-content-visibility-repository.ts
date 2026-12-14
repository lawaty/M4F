import type { BrowserStorage } from "@/platform/data/storage";
import type { ContentVisibilityRepository } from "../application/content-visibility-repository";

const HIDDEN_CONTENT_KEY = "m4f:moderation:hidden-content:v1";

export class BrowserContentVisibilityRepository implements ContentVisibilityRepository {
  constructor(private readonly storage: BrowserStorage) {}

  hiddenContentIds(): string[] {
    this.storage.assertAvailable?.();
    const value = this.storage.get(HIDDEN_CONTENT_KEY);
    if (value === null) return [];
    try {
      const parsed: unknown = JSON.parse(value);
      if (!Array.isArray(parsed) || !parsed.every(id => typeof id === "string")) throw new Error();
      return parsed;
    } catch {
      throw new Error("content_visibility_storage_corrupt");
    }
  }

  hideContent(contentId: string): void {
    if (!contentId.trim()) return;
    const hidden = new Set(this.hiddenContentIds());
    hidden.add(contentId);
    this.storage.set(HIDDEN_CONTENT_KEY, JSON.stringify([...hidden]));
  }
}
