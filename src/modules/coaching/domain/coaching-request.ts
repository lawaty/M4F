export type CoachingRequestStatus = "requested" | "accepted" | "scheduled" | "completed" | "cancelled" | "declined";
export type CoachingRequest = { id: string; memberId: string; goal: string; role: string; heroes: string[]; availability: string; scheduledAt?: string; status: CoachingRequestStatus };
export function createCoachingRequest(input: Omit<CoachingRequest,"status">): CoachingRequest {
  if (!input.memberId || !input.goal.trim() || !input.availability.trim()) throw new Error("coaching_request_fields_required");
  return { ...input, status: "requested" };
}
export function transitionCoachingRequest(request: CoachingRequest, next: CoachingRequestStatus, actor: "member"|"provider", scheduledAt?: string): CoachingRequest {
  const allowed: Record<CoachingRequestStatus, CoachingRequestStatus[]> = {
    requested: ["accepted","declined","cancelled"], accepted: ["scheduled","cancelled"], scheduled: ["scheduled","completed","cancelled"], completed: [], cancelled: [], declined: []
  };
  if (!allowed[request.status].includes(next)) throw new Error("invalid_coaching_transition");
  if (next === "cancelled" && actor !== "member") throw new Error("permission_denied");
  if (next !== "cancelled" && actor !== "provider") throw new Error("permission_denied");
  if (next === "scheduled" && scheduledAt && (!Number.isFinite(Date.parse(scheduledAt)) || Date.parse(scheduledAt) <= Date.now())) throw new Error("invalid_coaching_schedule");
  if (next === "scheduled" && !scheduledAt?.trim()) throw new Error("coaching_schedule_required");
  return { ...request, status: next, ...(next === "scheduled" ? { scheduledAt } : {}) };
}
