import { describe, expect, it } from "vitest";
import { createReport, decideReport } from "./moderation";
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
});
