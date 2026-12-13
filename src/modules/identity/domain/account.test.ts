import { describe, expect, it } from "vitest";
import { activateAccount, isValidEmailAddress, passwordResetResponse, validatePasswordResetChallenge, validateRegistration } from "./account";
describe("identity account rules [US-B01, US-B02, US-B04]", () => {
  const valid = { displayName: "Player", email: "p@example.com", password: "password1", confirmation: "password1", acceptedTerms: true };
  it("validates required registration fields", () => {
    expect(validateRegistration({ ...valid, displayName: "" })).toBe("display_name_required");
    expect(validateRegistration({ ...valid, email: "invalid" })).toBe("email_invalid");
    expect(validateRegistration({ ...valid, password: "short" })).toBe("password_too_short");
    expect(validateRegistration({ ...valid, confirmation: "different" })).toBe("password_mismatch");
    expect(validateRegistration({ ...valid, acceptedTerms: false })).toBe("terms_required");
    expect(validateRegistration(valid)).toBeNull();
    expect(validateRegistration({ ...valid, email: "P@EXAMPLE.COM" }, ["p@example.com"])).toBe("email_already_registered");
    expect(validateRegistration(valid, ["other@example.com"])).toBeNull();
    expect(validateRegistration({ ...valid, displayName: "PLAYER" }, [], ["Player"])).toBe("display_name_already_used");
    expect(validateRegistration(valid, [], ["Another Player"])).toBeNull();
  });
  it("[US-B01, US-B02] applies the same email rule to registration and email changes", () => {
    expect(isValidEmailAddress("player@example.com")).toBe(true);
    expect(isValidEmailAddress(" player+mlbb@example.co ")).toBe(true);
    expect(isValidEmailAddress("player example@example.com")).toBe(false);
    expect(isValidEmailAddress("player@example")).toBe(false);
    expect(isValidEmailAddress("player\\\\s@example.com")).toBe(false);
  });
  it("activates only unverified accounts", () => {
    expect(activateAccount({ id: "1", displayName: "P", email: "p@example.com", status: "unverified" }).status).toBe("active");
    expect(() => activateAccount({ id: "1", displayName: "P", email: "p@example.com", status: "active" })).toThrow("account_not_verifiable");
  });
  it("returns the same password-reset response regardless of email", () => {
    expect(passwordResetResponse("exists@example.com")).toEqual(passwordResetResponse("unknown@example.com"));
  });
  it("validates reset challenge expiry, email binding, and code", () => {
    const challenge = { email: "p@example.com", code: "123456", expiresAt: 1000 };
    expect(validatePasswordResetChallenge(challenge, { email: "p@example.com", code: "123456" }, 999)).toBeNull();
    expect(validatePasswordResetChallenge(challenge, { email: "p@example.com", code: "000000" }, 999)).toBe("code_invalid");
    expect(validatePasswordResetChallenge(challenge, { email: "other@example.com", code: "123456" }, 999)).toBe("email_mismatch");
    expect(validatePasswordResetChallenge(challenge, { email: "p@example.com", code: "123456" }, 1000)).toBe("challenge_expired");
  });

});
