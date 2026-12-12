import { describe, expect, it } from "vitest";
import { createCoachingRequest } from "../domain/coaching-request";
import { DemoCoachingRequestRepository } from "./demo-coaching-request-repository";

const request = createCoachingRequest({ id: "c1", memberId: "member", goal: "Macro", role: "Jungle", heroes: ["Ling"], availability: "Weekend" });

describe("demo coaching request repository [US-I02, US-I03]", () => {
  it("stores copies of requests and hero lists", () => {
    const repository = new DemoCoachingRequestRepository();
    repository.save([request]);
    const items = repository.list();
    items[0].heroes.pop();
    expect(repository.list()[0].heroes).toEqual(["Ling"]);
  });
});
