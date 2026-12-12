import type { TeamApplication } from "./application";
import {
  addApplicationReviewerNote,
  decideApplication,
  reviseApplication,
  submitApplication,
  withdrawApplication,
} from "./application";
import {
  activateApprovedMembership,
  changeCapability,
  changeMembership,
  type MembershipAudit,
  type TeamMembership,
} from "./membership";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { Principal, TeamCapability } from "./capabilities";

type StateSetter<T> = (value: T | ((current: T) => T)) => void;

interface TeamWorkflowActionsInput {
  principal: Principal;
  activeApplication: TeamApplication;
  applications: TeamApplication[];
  setApplication: StateSetter<TeamApplication>;
  setApplications: StateSetter<TeamApplication[]>;
  membership: TeamMembership;
  setMembership: StateSetter<TeamMembership>;
  setMembershipAudits: StateSetter<MembershipAudit[]>;
  setTeamOnboardedMemberIds: StateSetter<string[]>;
  notifications: NotificationRepository;
}

export function createTeamWorkflowActions(input: TeamWorkflowActionsInput) {
  const {
    principal,
    activeApplication,
    applications,
    setApplication,
    setApplications,
    membership,
    setMembership,
    setMembershipAudits,
    setTeamOnboardedMemberIds,
    notifications,
  } = input;

  return {
    completeTeamOnboarding(acceptedCodeOfConduct: boolean) {
      const activated = activateApprovedMembership(
        activeApplication,
        principal,
        acceptedCodeOfConduct,
      );
      setTeamOnboardedMemberIds((current) =>
        current.includes(activated.memberId)
          ? current
          : [...current, activated.memberId],
      );
    },

    submit(evidence: string[]) {
      if (!principal.authenticated || principal.verified === false) {
        throw new Error("verified_member_required");
      }
      if (activeApplication.applicantId !== principal.memberId) {
        throw new Error("application_owner_required");
      }

      const updated = submitApplication({ ...activeApplication, evidence });
      if (updated.id === "demo-application") setApplication(updated);
      setApplications((current) =>
        current.map((item) => item.id === updated.id ? updated : item),
      );
    },

    decide(
      decision: "approve" | "reject" | "request_information",
      reason: string,
    ) {
      const updated = decideApplication(activeApplication, principal, decision, reason);
      if (updated.id === "demo-application") setApplication(updated);
      setApplications((current) =>
        current.map((item) => item.id === updated.id ? updated : item),
      );
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: activeApplication.applicantId,
        kind: "team_application",
        title: "تحديث طلب الانضمام لفريق M4F",
        body: updated.decisionReason || "",
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },

    reviewApplication(
      id: string,
      decision: "approve" | "reject" | "request_information",
      reason: string,
    ) {
      const target = applications.find((item) => item.id === id);
      if (!target) throw new Error("application_not_found");

      const updated = decideApplication(target, principal, decision, reason);
      setApplications((current) =>
        current.map((item) => item.id === id ? updated : item),
      );
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: target.applicantId,
        kind: "team_application",
        title: "تحديث طلب الانضمام لفريق M4F",
        body: updated.decisionReason || "",
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },

    addReviewerNote(id: string, body: string) {
      const target = applications.find((item) => item.id === id);
      if (!target) throw new Error("application_not_found");

      const updated = addApplicationReviewerNote(
        target,
        principal,
        body,
        crypto.randomUUID(),
        new Date().toISOString(),
      );
      setApplications((current) =>
        current.map((item) => item.id === id ? updated : item),
      );
    },

    resubmit(evidence: string[]) {
      const updated = reviseApplication(activeApplication, principal, evidence);
      if (updated.id === "demo-application") setApplication(updated);
      setApplications((current) =>
        current.map((item) => item.id === updated.id ? updated : item),
      );
    },

    withdraw() {
      const updated = withdrawApplication(activeApplication, principal);
      if (updated.id === "demo-application") setApplication(updated);
      setApplications((current) =>
        current.map((item) => item.id === updated.id ? updated : item),
      );
    },

    changeMembership(
      action: "suspend" | "reinstate" | "revoke",
      reason: string,
    ) {
      const result = changeMembership(membership, principal, action, reason);
      setMembership(result.membership);
      setMembershipAudits((current) => [result.audit, ...current]);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: membership.memberId,
        kind: "system",
        title: "تحديث حالة عضوية فريق M4F",
        body: reason,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },

    changeTeamCapability(
      capability: TeamCapability,
      action: "grant_capability" | "revoke_capability",
      reason: string,
    ) {
      const result = changeCapability(membership, principal, capability, action, reason);
      setMembership(result.membership);
      setMembershipAudits((current) => [result.audit, ...current]);
      void notifications.add({
        id: crypto.randomUUID(),
        memberId: membership.memberId,
        kind: "system",
        title: "تحديث صلاحيات فريق M4F",
        body: reason,
        createdAt: new Date().toISOString(),
        readAt: null,
      });
    },
  };
}
