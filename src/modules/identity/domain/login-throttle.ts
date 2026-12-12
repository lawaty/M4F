export type LoginThrottleState = { failedAttempts: number; lockedUntil: number };
export type LoginThrottleDecision =
  | { status: "allowed"; state: LoginThrottleState }
  | { status: "locked"; state: LoginThrottleState; retryAfterMs: number };

export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_LOCK_DURATION_MS = 60_000;

export function checkLoginThrottle(state: LoginThrottleState, now: number): LoginThrottleDecision {
  if (state.lockedUntil > now) {
    return { status: "locked", state: { ...state }, retryAfterMs: state.lockedUntil - now };
  }
  return { status: "allowed", state: { failedAttempts: state.failedAttempts, lockedUntil: 0 } };
}

export function recordLoginFailure(state: LoginThrottleState, now: number): LoginThrottleState {
  const allowed = checkLoginThrottle(state, now);
  if (allowed.status === "locked") return allowed.state;
  const failedAttempts = allowed.state.failedAttempts + 1;
  return failedAttempts >= LOGIN_MAX_ATTEMPTS
    ? { failedAttempts: 0, lockedUntil: now + LOGIN_LOCK_DURATION_MS }
    : { failedAttempts, lockedUntil: 0 };
}
