import { describe, expect, it } from "vitest";

import { checkLoginThrottle, recordLoginFailure } from "./login-throttle";

describe("demo login throttle [US-B03]", () => {
  it("allows attempts before the threshold and locks after repeated failures", () => {
    let state = { failedAttempts: 0, lockedUntil: 0 };
    for (let attempt = 0; attempt < 4; attempt += 1) {
      state = recordLoginFailure(state, 1_000);
      expect(checkLoginThrottle(state, 1_000).status).toBe("allowed");
    }
    state = recordLoginFailure(state, 1_000);
    expect(checkLoginThrottle(state, 1_000)).toMatchObject({ status: "locked", retryAfterMs: 60_000 });
  });

  it("allows attempts again after the temporary lock expires", () => {
    const locked = recordLoginFailure({ failedAttempts: 4, lockedUntil: 0 }, 1_000);
    expect(checkLoginThrottle(locked, 60_999).status).toBe("locked");
    expect(checkLoginThrottle(locked, 61_000)).toMatchObject({
      status: "allowed",
      state: { failedAttempts: 0, lockedUntil: 0 },
    });
  });

  it("does not increase failure counts while locked", () => {
    const locked = recordLoginFailure({ failedAttempts: 4, lockedUntil: 0 }, 1_000);
    expect(recordLoginFailure(locked, 2_000)).toEqual(locked);
  });
});
