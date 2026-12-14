import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { GuideWorkflowRepository } from "../application/guide-workflow-repository";
import type { Guide, GuideStatus } from "../domain/guide";

const STORAGE_KEY = "m4f:guide-workflow:v1";
const GUIDE_STATUSES: GuideStatus[] = ["draft", "in_review", "changes_requested", "approved", "rejected", "published", "retired"];

function parseGuide(raw: string): Guide {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    const guide = value as Partial<Guide>;
    if (
      typeof guide.id !== "string" ||
      typeof guide.authorId !== "string" ||
      typeof guide.title !== "string" ||
      typeof guide.body !== "string" ||
      typeof guide.revision !== "number" ||
      !Number.isInteger(guide.revision) ||
      guide.revision < 0 ||
      !GUIDE_STATUSES.includes(guide.status as GuideStatus)
    ) throw new Error();
    return guide as Guide;
  } catch {
    throw new Error("guide_workflow_storage_corrupt");
  }
}

export class BrowserGuideWorkflowRepository implements GuideWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): Guide | null {
    this.storage.assertAvailable?.();
    const current = this.storage.get(STORAGE_KEY);
    return current === null ? null : parseGuide(current);
  }

  save(guide: Guide): void {
    // Validate at the persistence boundary as runtime data may not originate in TypeScript.
    const serialized = JSON.stringify(guide);
    parseGuide(serialized);
    this.storage.set(STORAGE_KEY, serialized);
  }
}
