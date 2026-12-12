export type ReputationDecision = { id: string; memberId: string; reviewerId: string; evidence: string[]; reason: string; createdAt: string; reversedAt?: string; reversedBy?: string; reversalReason?: string };
export function issueReputationPenalty(input: { memberId: string; reviewer: { authenticated: boolean; capabilities: string[]; memberId: string }; evidence: string[]; reason: string; id: string; createdAt: string }): ReputationDecision {
  if (!input.reviewer.authenticated || !input.reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (!input.evidence.some(item => item.trim()) || !input.reason.trim()) throw new Error("evidence_and_reason_required");
  return { id: input.id, memberId: input.memberId, reviewerId: input.reviewer.memberId, evidence: input.evidence, reason: input.reason.trim(), createdAt: input.createdAt };
}
export function reverseReputationPenalty(decision: ReputationDecision, reviewer: { authenticated: boolean; memberId: string; capabilities: string[] }, reversedAt: string, reason: string): ReputationDecision {
  if (!reviewer.authenticated || !reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (decision.reversedAt) throw new Error("already_reversed");
  if (!reason.trim()) throw new Error("reversal_reason_required");
  return { ...decision, reversedAt, reversedBy: reviewer.memberId, reversalReason: reason.trim() };
}
