export type AnalysisStatus = "open" | "received" | "concluded";
export type AnalysisRequest = { id: string; authorId: string; status: AnalysisStatus; contributionIds: string[] };
export function addAnalysisContribution(request: AnalysisRequest, contributionId: string): AnalysisRequest {
  if (!contributionId.trim()) throw new Error("contribution_required");
  return { ...request, contributionIds: [...new Set([...request.contributionIds, contributionId])], status: "received" };
}
export function concludeAnalysis(request: AnalysisRequest, actorId: string): AnalysisRequest {
  if (actorId !== request.authorId) throw new Error("permission_denied");
  if (request.status !== "received") throw new Error("analysis_contribution_required");
  return { ...request, status: "concluded" };
}
export function reopenAnalysis(request: AnalysisRequest, actorId: string): AnalysisRequest {
  if (actorId !== request.authorId) throw new Error("permission_denied");
  return { ...request, status: "open" };
}
