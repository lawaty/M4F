import type { CoachingRequest } from "../domain/coaching-request";

export interface CoachingRequestRepository {
  list(): CoachingRequest[];
  save(requests: CoachingRequest[]): void;
}
