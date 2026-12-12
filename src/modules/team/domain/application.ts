import { can, requireCapability, type Principal } from "./capabilities";
export type ApplicationStatus = "draft" | "pending" | "more_information" | "approved" | "rejected" | "withdrawn";
export type TeamApplication = { id: string; applicantId: string; evidence: string[]; status: ApplicationStatus; decisionReason?: string; reviewedBy?: string };
export type ApplicationDecision = "approve" | "reject" | "request_information";
export function submitApplication(application: TeamApplication): TeamApplication {
  if (!application.applicantId || application.evidence.length === 0) throw new Error("application_evidence_required");
  if (application.status !== "draft") throw new Error("application_already_submitted");
  return { ...application, status: "pending" };
}
export function decideApplication(application: TeamApplication, principal: Principal, decision: ApplicationDecision, reason: string): TeamApplication {
  requireCapability(principal, "application:review");
  if (application.status !== "pending" || !reason.trim()) throw new Error("invalid_application_decision");
  const status: ApplicationStatus = decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "more_information";
  return { ...application, status, decisionReason: reason.trim(), reviewedBy: principal.memberId };
}

export function canViewTeamApplication(application: TeamApplication, principal: Principal): boolean {
  return principal.authenticated && (principal.memberId === application.applicantId || can(principal, "application:review"));
}
