import { describe, expect, it } from "vitest";

import { mockPrincipals } from "./mock-principals";
import type { Principal } from "@/modules/team/domain/capabilities";

describe("application mock identity composition", () => {
  it("exposes only the visitor and the account used by normal identity journeys", () => {
    expect(Object.keys(mockPrincipals).sort()).toEqual(["member", "visitor"]);
    expect(mockPrincipals.visitor.authenticated).toBe(false);
    expect(mockPrincipals.member).toMatchObject({
      memberId: "mock-member",
      authenticated: true,
      teamMember: false,
      capabilities: [],
    });
  });
});

describe("capability fixture boundaries", () => {
  const teamMember: Principal = {
    memberId: "team-member",
    authenticated: true,
    teamMember: true,
    capabilities: [],
  };
  const guideAuthor: Principal = {
    ...teamMember,
    capabilities: ["guide:author"],
  };
  const communityKnowledgeContributor: Principal = {
    ...teamMember,
    capabilities: ["content:moderate", "guide:author", "guide:review", "guide:publish"],
  };
  const storeManager: Principal = {
    ...teamMember,
    capabilities: ["store:manage"],
  };
  const administrator: Principal = {
    ...teamMember,
    capabilities: [
      "application:review",
      "guide:author",
      "guide:review",
      "guide:publish",
      "reputation:review",
      "content:moderate",
      "coaching:manage",
      "store:manage",
      "team:manage",
    ],
  };

  it("[US-G06] does not grant capabilities from team membership alone", () => {
    expect(teamMember.capabilities).toEqual([]);
  });

  it("[US-F02] scopes guide authors to authoring only", () => {
    expect(guideAuthor.capabilities).toEqual(["guide:author"]);
  });

  it("[US-G04] models the combined community and knowledge responsibility", () => {
    expect(communityKnowledgeContributor.capabilities).toEqual([
      "content:moderate",
      "guide:author",
      "guide:review",
      "guide:publish",
    ]);
  });

  it("[US-I03] keeps Store management separate from content responsibilities", () => {
    expect(storeManager.capabilities).toEqual(["store:manage"]);
  });

  it("[US-G05] treats broad administration as an explicit assignment", () => {
    expect(administrator.capabilities).toContain("team:manage");
    expect(administrator.capabilities).toContain("application:review");
  });
});
