export type ReportStatus = "open" | "dismissed" | "actioned";
export type ContentReport = { id: string; reporterId: string; targetId: string; reason: string; status: ReportStatus };
export type ModerationDecision = { reportId: string; reviewerId: string; action: "dismiss" | "remove" | "warn"; reason: string; createdAt: string };
export function createReport(input: Omit<ContentReport, "status">): ContentReport {
  if (!input.reporterId || !input.targetId || !input.reason.trim()) throw new Error("report_fields_required");
  return { ...input, status: "open" };
}
export function decideReport(report: ContentReport, reviewer: { authenticated: boolean; capabilities: string[]; memberId: string }, action: ModerationDecision["action"], reason: string, createdAt: string): { report: ContentReport; decision: ModerationDecision } {
  if (!reviewer.authenticated || !reviewer.capabilities.includes("content:moderate")) throw new Error("permission_denied");
  if (report.status !== "open" || !reason.trim()) throw new Error("invalid_moderation_decision");
  return { report: { ...report, status: action === "dismiss" ? "dismissed" : "actioned" }, decision: { reportId: report.id, reviewerId: reviewer.memberId, action, reason: reason.trim(), createdAt } };
}
