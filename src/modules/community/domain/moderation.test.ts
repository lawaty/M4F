import { describe, expect, it } from "vitest";
import { createReport, decideReport, submitContentReport } from "./moderation";
describe("human moderation [US-H02, US-H03]", () => {
  it("creates a report without automatically penalizing the author", () => {
    expect(createReport({ id: "r", reporterId: "u", targetId: "post", reason: "spam" })).toMatchObject({ status: "open" });
  });
  it("requires an authorized human decision and a reason", () => {
    const report = createReport({ id: "r", reporterId: "u", targetId: "post", reason: "spam" });
    expect(() => decideReport(report, { authenticated: true, memberId: "m", capabilities: [] }, "remove", "spam", "now")).toThrow("permission_denied");
    expect(() => decideReport(report, { authenticated: true, memberId: "m", capabilities: ["content:moderate"] }, "remove", " ", "now")).toThrow("invalid_moderation_decision");
  });
  it("records a human decision and audit reason", () => {
    const report = createReport({ id: "r", reporterId: "u", targetId: "post", reason: "spam" });
    const result = decideReport(report, { authenticated: true, memberId: "mod", capabilities: ["content:moderate"] }, "remove", "Confirmed spam", "now");
    expect(result).toMatchObject({ report: { status: "actioned" }, decision: { reviewerId: "mod", reason: "Confirmed spam" } });
  });
  it("requires a verified member to report content [US-H02]", () => {
    expect(() => submitContentReport({
      id: "r", targetId: "post", authorId: "author", reason: "spam",
      reporter: { memberId: "visitor", authenticated: false, verified: false }
    })).toThrow("verified_member_required");
    expect(() => submitContentReport({
      id: "r", targetId: "post", authorId: "author", reason: "spam",
      reporter: { memberId: "unverified", authenticated: true, verified: false }
    })).toThrow("verified_member_required");
  });
  it("prevents reporting one's own content [US-H02]", () => {
    expect(() => submitContentReport({
      id: "r", targetId: "post", authorId: "member", reason: "spam",
      reporter: { memberId: "member", authenticated: true, verified: true }
    })).toThrow("cannot_report_own_content");
  });
  it("creates an open report without penalizing the content author [US-H02]", () => {
    expect(submitContentReport({
      id: "r", targetId: "post", authorId: "author", reason: "spam",
      reporter: { memberId: "member", authenticated: true, verified: true }
    })).toMatchObject({ id: "r", reporterId: "member", targetId: "post", status: "open" });
  });

});
