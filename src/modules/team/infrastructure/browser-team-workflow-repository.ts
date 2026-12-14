import type { BrowserStorage } from "@/platform/data/storage";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";
import type { TeamWorkflowRepository, TeamWorkflowSnapshot } from "../application/team-workflow-repository";

const STORAGE_KEY = "m4f:team-workflow:v2";

function read<T>(storage: BrowserStorage, key: string): T | null {
  const raw = storage.get(key);
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("team_workflow_storage_corrupt");
    }
    return parsed as T;
  } catch {
    throw new Error("team_workflow_storage_corrupt");
  }
}

export class BrowserTeamWorkflowRepository implements TeamWorkflowRepository {
  constructor(private readonly storage: BrowserStorage = new LocalBrowserStorage()) {}

  load(): TeamWorkflowSnapshot | null {
    this.storage.assertAvailable?.();
    return read<TeamWorkflowSnapshot>(this.storage, STORAGE_KEY);
  }

  save(snapshot: TeamWorkflowSnapshot): void {
    this.storage.set(STORAGE_KEY, JSON.stringify(snapshot));
  }
}
