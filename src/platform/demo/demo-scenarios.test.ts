import { describe, expect, it } from "vitest";

import { demoScenarios } from "./demo-scenarios";

describe("demo actor matrix", () => {
  it("[US-A03] provides every supported journey actor", () => {
    expect(Object.keys(demoScenarios).sort()).toEqual([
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
    expect(demoScenarios["team-member"].teamMember).toBe(true);
    expect(demoScenarios["team-member"].capabilities).toEqual([]);
  });

  it("[US-F02] scopes guide authors to authoring only", () => {
    expect(demoScenarios["guide-author"].capabilities).toEqual(["guide:author"]);
  });

  it("[US-G03] scopes application reviewers to application review", () => {
    expect(demoScenarios["application-reviewer"].capabilities).toEqual(["application:review"]);
  });

  it("[US-H03] scopes moderators to content moderation", () => {
    expect(demoScenarios.moderator.capabilities).toEqual(["content:moderate"]);
  });

  it("[US-I03] scopes coaches and store managers independently", () => {
    expect(demoScenarios.coach.capabilities).toEqual(["coaching:manage"]);
    expect(demoScenarios["store-manager"].capabilities).toEqual(["store:manage"]);
  });

  it("[US-G05] reserves broad governance capabilities for the administrator scenario", () => {
    expect(demoScenarios.administrator.capabilities).toContain("team:manage");
    expect(demoScenarios.administrator.capabilities).toContain("application:review");
  });
});
