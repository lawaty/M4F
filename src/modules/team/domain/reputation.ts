export type ReputationDecision = { id: string; memberId: string; reviewerId: string; evidence: string[]; reason: string; createdAt: string; reversedAt?: string };
export function issueReputationPenalty(input: { memberId: string; reviewer: { authenticated: boolean; capabilities: string[]; memberId: string }; evidence: string[]; reason: string; id: string; createdAt: string }): ReputationDecision {
  if (!input.reviewer.authenticated || !input.reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (!input.evidence.some(item => item.trim()) || !input.reason.trim()) throw new Error("evidence_and_reason_required");
  return { id: input.id, memberId: input.memberId, reviewerId: input.reviewer.memberId, evidence: input.evidence, reason: input.reason.trim(), createdAt: input.createdAt };
}
export function reverseReputationPenalty(decision: ReputationDecision, reviewer: { authenticated: boolean; capabilities: string[] }, reversedAt: string): ReputationDecision {
  if (!reviewer.authenticated || !reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (decision.reversedAt) throw new Error("already_reversed");
  return { ...decision, reversedAt };
}
