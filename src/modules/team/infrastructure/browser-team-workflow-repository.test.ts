import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import type { TeamWorkflowSnapshot } from "../application/team-workflow-repository";
import { BrowserTeamWorkflowRepository } from "./browser-team-workflow-repository";

function memoryStorage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get: (key) => values.get(key) ?? null,
    set: (key, value) => { values.set(key, value); },
    remove: (key) => { values.delete(key); },
    keys: (prefix = "") => [...values.keys()].filter((key) => key.startsWith(prefix)),
    removeByPrefix: (prefix) => {
      for (const key of [...values.keys()]) if (key.startsWith(prefix)) values.delete(key);
    },
  };
}

const snapshot: TeamWorkflowSnapshot = {
  application: { id: "mock-application", applicantId: "mock-member", evidence: ["Portfolio"], status: "pending" },
  applications: [],
  membership: { memberId: "mock-expert", status: "active", capabilities: ["guide:author"], contributionHistoryRetained: true },
  membershipAudits: [],
  teamOnboardedMemberIds: ["member-1"],
};

describe("browser team workflow repository", () => {
  it("persists applications, membership, audits, and onboarding across instances", () => {
    const storage = memoryStorage();
    new BrowserTeamWorkflowRepository(storage).save(snapshot);
    expect(new BrowserTeamWorkflowRepository(storage).load()).toEqual(snapshot);
  });

  it("surfaces malformed saved workflow state", () => {
    const storage = memoryStorage();
    storage.set("m4f:team-workflow:v2", "{broken");
    expect(() => new BrowserTeamWorkflowRepository(storage).load()).toThrow("team_workflow_storage_corrupt");
  });

  it("surfaces unavailable storage instead of falling back to defaults", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new BrowserTeamWorkflowRepository(storage).load()).toThrow("storage_blocked");
  });
});
