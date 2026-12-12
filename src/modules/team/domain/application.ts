import { can, requireCapability, type Principal } from "./capabilities";
export type ApplicationStatus = "draft" | "pending" | "more_information" | "approved" | "rejected" | "withdrawn";
export type ApplicationReviewerNote = { id: string; authorId: string; body: string; createdAt: string };
export type ApplicationHistoryEntry = { action: "submitted" | "approved" | "rejected" | "request_information" | "revised" | "withdrawn"; actorId: string; reason?: string; createdAt: string };
export type TeamApplication = { id: string; applicantId: string; evidence: string[]; status: ApplicationStatus; decisionReason?: string; reviewedBy?: string; history?: ApplicationHistoryEntry[]; reviewerNotes?: ApplicationReviewerNote[] };
export type ApplicationDecision = "approve" | "reject" | "request_information";
export function submitApplication(application: TeamApplication): TeamApplication {
  if (!application.applicantId || application.evidence.length === 0) throw new Error("application_evidence_required");
  if (application.status !== "draft") throw new Error("application_already_submitted");
  return { ...application, status: "pending", history: [...(application.history || []), { action: "submitted", actorId: application.applicantId, createdAt: new Date().toISOString() }] };
}
export function decideApplication(application: TeamApplication, principal: Principal, decision: ApplicationDecision, reason: string): TeamApplication {
  requireCapability(principal, "application:review");
  if (application.status !== "pending" || !reason.trim()) throw new Error("invalid_application_decision");
  const status: ApplicationStatus = decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "more_information";
  return { ...application, status, decisionReason: reason.trim(), reviewedBy: principal.memberId, history: [...(application.history || []), { action: decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "request_information", actorId: principal.memberId, reason: reason.trim(), createdAt: new Date().toISOString() }] };
}


export function addApplicationReviewerNote(application: TeamApplication, principal: Principal, body: string, id: string, createdAt: string): TeamApplication {
  requireCapability(principal, "application:review");
  const cleanBody = body.trim();
  if (!cleanBody || !id) throw new Error("reviewer_note_required");
  return { ...application, reviewerNotes: [...(application.reviewerNotes || []), { id, authorId: principal.memberId, body: cleanBody, createdAt }] };
}

export function applicantApplicationView(application: TeamApplication): Omit<TeamApplication, "reviewerNotes"> {
  const publicApplication = { ...application };
  delete publicApplication.reviewerNotes;
  return publicApplication;
}

export function canViewTeamApplication(application: TeamApplication, principal: Principal): boolean {
  return principal.authenticated && (principal.memberId === application.applicantId || can(principal, "application:review"));
}

export function reviseApplication(application: TeamApplication, principal: Principal, evidence: string[]): TeamApplication {
  if (!principal.authenticated || principal.memberId !== application.applicantId) throw new Error("application_owner_required");
  const cleanEvidence = evidence.map(item => item.trim()).filter(Boolean);
  if (application.status !== "more_information" || cleanEvidence.length === 0) throw new Error("application_revision_not_allowed");
  return { ...application, evidence: cleanEvidence, status: "pending", decisionReason: undefined, reviewedBy: undefined, history: [...(application.history || []), { action: "revised", actorId: principal.memberId, createdAt: new Date().toISOString() }] };
}

export function withdrawApplication(application: TeamApplication, principal: Principal): TeamApplication {
  if (!principal.authenticated || principal.memberId !== application.applicantId) throw new Error("application_owner_required");
  if (application.status !== "pending" && application.status !== "more_information") throw new Error("application_not_withdrawable");
  return { ...application, status: "withdrawn", history: [...(application.history || []), { action: "withdrawn", actorId: principal.memberId, createdAt: new Date().toISOString() }] };
}
