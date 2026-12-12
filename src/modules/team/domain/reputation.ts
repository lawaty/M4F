export type ReputationDecision = { id: string; memberId: string; reviewerId: string; evidence: string[]; reason: string; points: number; createdAt: string; reversedAt?: string };
export function issueReputationPenalty(input: { memberId: string; reviewer: { authenticated: boolean; capabilities: string[]; memberId: string }; evidence: string[]; reason: string; points: number; id: string; createdAt: string }): ReputationDecision {
  if (!input.reviewer.authenticated || !input.reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (!input.evidence.some(item => item.trim()) || !input.reason.trim()) throw new Error("evidence_and_reason_required");
  if (!Number.isFinite(input.points) || input.points <= 0) throw new Error("invalid_penalty");
  return { id: input.id, memberId: input.memberId, reviewerId: input.reviewer.memberId, evidence: input.evidence, reason: input.reason.trim(), points: input.points, createdAt: input.createdAt };
}
export function reverseReputationPenalty(decision: ReputationDecision, reviewer: { authenticated: boolean; capabilities: string[] }, reversedAt: string): ReputationDecision {
  if (!reviewer.authenticated || !reviewer.capabilities.includes("reputation:review")) throw new Error("permission_denied");
  if (decision.reversedAt) throw new Error("already_reversed");
  return { ...decision, reversedAt };
}
