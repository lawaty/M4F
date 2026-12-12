import { describe, expect, it } from "vitest";
import { addAnalysisContribution, concludeAnalysis, reopenAnalysis, type AnalysisRequest } from "./analysis-request";
const request: AnalysisRequest = { id: "r", authorId: "owner", status: "open", contributionIds: [] };
describe("analysis request lifecycle [US-D04]", () => {
  it("requires a contribution before conclusion", () => expect(() => concludeAnalysis(request, "owner")).toThrow("analysis_contribution_required"));
  it("tracks contributions and transitions to received", () => expect(addAnalysisContribution(request, "c1").status).toBe("received"));
  it("allows the owner to conclude and reopen", () => {
    const received = addAnalysisContribution(request, "c1");
    expect(reopenAnalysis(concludeAnalysis(received, "owner"), "owner").status).toBe("open");
  });
});
