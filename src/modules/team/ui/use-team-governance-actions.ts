"use client";

import type { Dispatch, SetStateAction } from "react";
import { can, type Principal, type TeamCapability } from "../domain/capabilities";
import {
  addTeamMember as addTeamMemberDomain,
  changeCapability as changeCapabilityDomain,
  changeMembership as changeMembershipDomain,
  type MembershipAudit,
  type TeamMembership,
} from "../domain/membership";
import {
  issueReputationPenalty,
  reverseReputationPenalty,
  type ReputationDecision,
} from "../domain/reputation";

interface UseTeamGovernanceActionsInput {
  principal: Principal;
  reputationDecisions: ReputationDecision[];
  setReputationDecisions: Dispatch<SetStateAction<ReputationDecision[]>>;
  roster: TeamMembership[];
  setRoster: Dispatch<SetStateAction<TeamMembership[]>>;
  setRosterAudits: Dispatch<SetStateAction<MembershipAudit[]>>;
  setReversalReason: Dispatch<SetStateAction<string>>;
  setNewMemberId: Dispatch<SetStateAction<string>>;
  setSelectedRosterMemberId: Dispatch<SetStateAction<string>>;
  onMessage(message: string): void;
}

export function useTeamGovernanceActions({
  principal,
  reputationDecisions,
  setReputationDecisions,
  roster,
  setRoster,
  setRosterAudits,
  setReversalReason,
  setNewMemberId,
  setSelectedRosterMemberId,
  onMessage,
}: UseTeamGovernanceActionsInput) {
  function reverseDecision(decision: ReputationDecision, reason: string): void {
    try {
      const reversed = reverseReputationPenalty(
        decision,
        principal,
        new Date().toISOString(),
        reason,
      );
      setReputationDecisions(current =>
        current.map(item => item.id === decision.id ? reversed : item),
      );
      setReversalReason("");
      onMessage("تم تسجيل عكس قرار السمعة مع السبب والمراجع.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر عكس القرار.");
    }
  }

  function changeMembership(
    member: TeamMembership,
    action: "suspend" | "reinstate" | "revoke",
    reason: string,
  ): void {
    try {
      const result = changeMembershipDomain(member, principal, action, reason);
      setRoster(current =>
        current.map(item => item.memberId === member.memberId ? result.membership : item),
      );
      setRosterAudits(current => [result.audit, ...current]);
      const messages = {
        suspend: "تم تعليق العضوية وتسجيل السبب.",
        reinstate: "تمت إعادة تفعيل العضوية.",
        revoke: "تم إنهاء العضوية مع الاحتفاظ بتاريخ المساهمات.",
      } as const;
      onMessage(messages[action]);
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تنفيذ الإجراء.");
    }
  }

  function changeCapability(
    member: TeamMembership,
    capability: TeamCapability,
    action: "grant_capability" | "revoke_capability",
    reason: string,
  ): void {
    try {
      const result = changeCapabilityDomain(member, principal, capability, action, reason);
      setRoster(current =>
        current.map(item => item.memberId === member.memberId ? result.membership : item),
      );
      setRosterAudits(current => [result.audit, ...current]);
      onMessage(action === "grant_capability" ? "تم منح الصلاحية." : "تم سحب الصلاحية.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تحديث الصلاحية.");
    }
  }

  function addMember(memberId: string, reason: string): void {
    try {
      const result = addTeamMemberDomain(memberId, principal, reason);
      if (roster.some(item => item.memberId === result.membership.memberId)) {
        throw new Error("هذا العضو موجود بالفعل في سجل الفريق.");
      }
      setRoster(current => [...current, result.membership]);
      setRosterAudits(current => [result.audit, ...current]);
      setSelectedRosterMemberId(result.membership.memberId);
      setNewMemberId("");
      onMessage("تمت إضافة العضو دون صلاحيات خاصة.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذرت إضافة العضو.");
    }
  }

  function issuePenalty(memberId: string, evidence: string, reason: string): void {
    try {
      const decision = issueReputationPenalty({
        memberId: memberId.trim(),
        reviewer: principal,
        evidence: [evidence],
        reason,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      });
      setReputationDecisions(current => [decision, ...current]);
      onMessage("تم تسجيل قرار السمعة التجريبي.");
    } catch (error) {
      onMessage(error instanceof Error ? error.message : "تعذر تسجيل القرار.");
    }
  }

  return {
    reverseDecision,
    changeMembership,
    changeCapability,
    addMember,
    issuePenalty,
  };
}
