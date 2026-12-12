import { requireCapability, type Principal } from "@/modules/team/domain/capabilities";

export type GuideRequestStatus = "requested" | "accepted" | "declined" | "completed" | "cancelled";
export type GuideRequest = {
  id: string;
  requesterId: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  status: GuideRequestStatus;
  assignedTo?: string;
  reviewedBy?: string;
  response?: string;
};

export function createGuideRequest(input: Omit<GuideRequest, "status">): GuideRequest {
  if (!input.requesterId || !input.title.trim() || !input.description.trim() || !input.category.trim()) {
    throw new Error("guide_request_fields_required");
  }
  return { ...input, title: input.title.trim(), description: input.description.trim(), category: input.category.trim(), status: "requested" };
}

export function reviewGuideRequest(
  request: GuideRequest,
  reviewer: Principal,
  decision: "accept" | "decline",
  reason: string
): GuideRequest {
  requireCapability(reviewer, "guide:review");
  if (request.status !== "requested" || !reason.trim()) throw new Error("invalid_guide_request_review");
  return {
    ...request,
    status: decision === "accept" ? "accepted" : "declined",
    assignedTo: decision === "accept" ? reviewer.memberId : undefined,
    reviewedBy: reviewer.memberId,
    response: reason.trim()
  };
}

export function completeGuideRequest(request: GuideRequest, reviewer: Principal, response: string): GuideRequest {
  requireCapability(reviewer, "guide:review");
  if (request.status !== "accepted" || !response.trim()) throw new Error("invalid_guide_request_completion");
  return { ...request, status: "completed", response: response.trim() };
}

export function cancelGuideRequest(request: GuideRequest, requester: Principal): GuideRequest {
  if (!requester.authenticated || requester.memberId !== request.requesterId) throw new Error("guide_request_owner_required");
  if (request.status !== "requested") throw new Error("guide_request_not_cancellable");
  return { ...request, status: "cancelled" };
}

export function hasDuplicateGuideRequest(requests: GuideRequest[], input: { requesterId: string; title: string; category: string }): boolean {
  const title = input.title.trim().toLocaleLowerCase();
  const category = input.category.trim().toLocaleLowerCase();
  return requests.some(request =>
    request.requesterId === input.requesterId &&
    (request.status === "requested" || request.status === "accepted") &&
    request.title.trim().toLocaleLowerCase() === title &&
    request.category.trim().toLocaleLowerCase() === category
  );
}
