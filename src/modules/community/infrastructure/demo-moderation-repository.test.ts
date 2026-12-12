import { describe, expect, it } from "vitest";
import { createReport } from "../domain/moderation";
import { DemoModerationRepository } from "./demo-moderation-repository";
import type { Principal } from "@/modules/team/domain/capabilities";

const seed = createReport({ id: "r1", reporterId: "member", targetId: "post", reason: "spam" });
const moderator: Principal = { memberId: "mod", authenticated: true, teamMember: true, capabilities: ["content:moderate"] };

describe("demo moderation repository [US-H02, US-H03]", () => {
  it("stores multiple reports and returns copies", () => {
    const repository = new DemoModerationRepository([seed]);
    repository.add(createReport({ id: "r2", reporterId: "other", targetId: "post-2", reason: "abuse" }));
    expect(repository.list()).toHaveLength(2);
    const listed = repository.list();
    listed.pop();
    expect(repository.list()).toHaveLength(2);
  });
  it("prevents duplicate open reports for the same reporter and post", () => {
    const repository = new DemoModerationRepository([seed]);
    expect(() => repository.add(createReport({ id: "r2", reporterId: "member", targetId: "post", reason: "again" }))).toThrow("duplicate_open_report");
  });
  it("prevents duplicate report identifiers", () => {
    const repository = new DemoModerationRepository([seed]);
    expect(() => repository.add(seed)).toThrow("duplicate_report_id");
  });
  it("records a capability-checked decision and keeps its audit record", () => {
    const repository = new DemoModerationRepository([seed]);
    expect(() => repository.decide("r1", { ...moderator, capabilities: [] }, "remove", "reason", "now")).toThrow("permission_denied");
    const result = repository.decide("r1", moderator, "warn", "Reviewed evidence", "now");
    expect(result.report.status).toBe("actioned");
    expect(repository.listDecisions()).toMatchObject([{ reportId: "r1", reviewerId: "mod", action: "warn", reason: "Reviewed evidence" }]);
  });
  it("rejects decisions for missing reports", () => {
    const repository = new DemoModerationRepository();
    expect(() => repository.decide("missing", moderator, "dismiss", "reason", "now")).toThrow("report_not_found");
  });
  it("restores reports and decision history from persisted demo state", () => {
    const repository = new DemoModerationRepository();
    repository.restore([seed], [{ reportId: "r1", reviewerId: "mod", action: "warn", reason: "Reviewed", createdAt: "now" }]);
    expect(repository.list()).toEqual([seed]);
    expect(repository.listDecisions()).toMatchObject([{ reportId: "r1", reviewerId: "mod", action: "warn" }]);
  });
});
