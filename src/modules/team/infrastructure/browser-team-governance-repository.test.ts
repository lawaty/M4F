import { describe, expect, it } from "vitest";

import type { BrowserStorage } from "@/platform/data/storage";
import type { TeamMembership } from "../domain/membership";
import { BrowserTeamGovernanceRepository } from "./browser-team-governance-repository";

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

const fallback: TeamMembership = {
  memberId: "member",
  status: "active",
  capabilities: [],
  contributionHistoryRetained: true,
};

describe("browser team governance repository", () => {
  it("persists roster and reputation decisions", () => {
    const storage = memoryStorage();
    const repository = new BrowserTeamGovernanceRepository(storage);
    repository.saveRoster([fallback], []);
    repository.saveReputationDecisions([]);
    expect(repository.roster(fallback)).toMatchObject({ members: [fallback], persisted: true });
    expect(repository.reputationDecisions()).toEqual([]);
  });

  it("surfaces corrupt roster and reputation records", () => {
    const storage = memoryStorage();
    storage.set("m4f:team-roster:v1", "{broken");
    expect(() => new BrowserTeamGovernanceRepository(storage).roster(fallback)).toThrow("team_governance_storage_corrupt");
    storage.set("m4f:team-reputation:v1", "{}");
    expect(() => new BrowserTeamGovernanceRepository(storage).reputationDecisions()).toThrow("team_governance_storage_corrupt");
  });

  it("surfaces unavailable storage", () => {
    const storage = {
      ...memoryStorage(),
      assertAvailable: () => { throw new Error("storage_blocked"); },
    };
    expect(() => new BrowserTeamGovernanceRepository(storage).roster(fallback)).toThrow("storage_blocked");
  });
});
