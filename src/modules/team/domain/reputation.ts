import { requireCapability, type Principal } from "./capabilities";

export type ReputationDecision = {
  id: string;
  memberId: string;
  reviewerId: string;
  evidence: string[];
  reason: string;
  createdAt: string;
  reversedAt?: string;
  reversedBy?: string;
  reversalReason?: string;
};

export function issueReputationPenalty(input: {
  memberId: string;
  reviewer: Principal;
  evidence: string[];
  reason: string;
  id: string;
  createdAt: string;
}): ReputationDecision {
  requireCapability(input.reviewer, "reputation:review");
  if (!input.evidence.some(item => item.trim()) || !input.reason.trim()) {
    throw new Error("evidence_and_reason_required");
  }

  return {
    id: input.id,
    memberId: input.memberId,
    reviewerId: input.reviewer.memberId,
    evidence: input.evidence,
    reason: input.reason.trim(),
    createdAt: input.createdAt,
  };
}

export function reverseReputationPenalty(
  decision: ReputationDecision,
  reviewer: Principal,
  reversedAt: string,
  reason: string,
): ReputationDecision {
  requireCapability(reviewer, "reputation:review");
  if (decision.reversedAt) throw new Error("already_reversed");
  if (!reason.trim()) throw new Error("reversal_reason_required");

  return {
    ...decision,
    reversedAt,
    reversedBy: reviewer.memberId,
    reversalReason: reason.trim(),
  };
}
