import { describe, expect, it } from "vitest";

import { mockPrincipals } from "./mock-principals";

describe("mock principal capability matrix", () => {
  it("[US-A03] provides every supported principal fixture", () => {
    expect(Object.keys(mockPrincipals).sort()).toEqual([
      "administrator",
      "applicant-02",
      "applicant-03",
      "application-reviewer",
      "coach",
      "guide-author",
      "guide-publisher",
      "guide-reviewer",
      "member",
      "moderator",
      "reputation-reviewer",
      "store-manager",
      "team-member",
      "unverified",
      "visitor",
    ].sort());
  });

  it("[US-G06] does not grant capabilities to team membership by itself", () => {
    expect(mockPrincipals["team-member"].teamMember).toBe(true);
    expect(mockPrincipals["team-member"].capabilities).toEqual([]);
  });

  it("[US-F02] scopes guide authors to authoring only", () => {
    expect(mockPrincipals["guide-author"].capabilities).toEqual(["guide:author"]);
  });

  it("[US-G03] scopes application reviewers to application review", () => {
    expect(mockPrincipals["application-reviewer"].capabilities).toEqual(["application:review"]);
  });

  it("[US-H03] scopes moderators to content moderation", () => {
    expect(mockPrincipals.moderator.capabilities).toEqual(["content:moderate"]);
  });

  it("[US-I03] scopes coaches and store managers independently", () => {
    expect(mockPrincipals.coach.capabilities).toEqual(["coaching:manage"]);
    expect(mockPrincipals["store-manager"].capabilities).toEqual(["store:manage"]);
  });

  it("[US-G05] reserves broad governance capabilities for the administrator fixture", () => {
    expect(mockPrincipals.administrator.capabilities).toContain("team:manage");
    expect(mockPrincipals.administrator.capabilities).toContain("application:review");
  });
});
