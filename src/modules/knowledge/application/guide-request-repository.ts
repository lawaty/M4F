import type { GuideRequest } from "../domain/guide-request";

export interface GuideRequestRepository {
  list(): GuideRequest[];
  save(requests: GuideRequest[]): void;
}
