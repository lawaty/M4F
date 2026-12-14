import { describe, expect, it } from "vitest";
import { createCoachingRequest } from "../domain/coaching-request";
import { MockCoachingRequestRepository } from "./mock-coaching-request-repository";

const request = createCoachingRequest({ id: "c1", memberId: "member", goal: "Macro", role: "Jungle", heroes: ["Ling"], availability: "Weekend" });

describe("mock coaching request repository [US-I02, US-I03]", () => {
  it("stores copies of requests and hero lists", () => {
    const repository = new MockCoachingRequestRepository();
    repository.save([request]);
    const items = repository.list();
    items[0].heroes.pop();
    expect(repository.list()[0].heroes).toEqual(["Ling"]);
  });

  it("does not turn corrupted persisted data into a successful empty state", () => {
    const storage = {
      get: () => "{broken",
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    const repository = new MockCoachingRequestRepository(storage);

    expect(() => repository.list()).toThrow("coaching_storage_unavailable");
  });

  it("rejects structurally invalid saved requests", () => {
    const storage = {
      get: () => JSON.stringify([{ id: "c1", status: "unknown" }]),
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    expect(() => new MockCoachingRequestRepository(storage).list()).toThrow("coaching_storage_unavailable");
  });

  it("surfaces unavailable storage so the UI can offer recovery", () => {
    const storage = {
      get: () => { throw new Error("storage_blocked"); },
      set: () => undefined,
      remove: () => undefined,
      keys: () => [],
      removeByPrefix: () => undefined,
    };
    const repository = new MockCoachingRequestRepository(storage);

    expect(() => repository.list()).toThrow("coaching_storage_unavailable");
  });
});
