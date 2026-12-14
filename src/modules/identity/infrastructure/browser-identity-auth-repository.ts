import type { BrowserStorage } from "@/platform/data/storage";
import type {
  AccountRecord,
  VerificationState,
  IdentityAuthRepository,
  PasswordResetChallenge,
  PendingAccountRecord,
} from "../application/identity-auth-repository";
import type { LoginThrottleState } from "../domain/login-throttle";

function readJson<T>(storage: BrowserStorage, key: string): T | null {
  storage.assertAvailable?.();
  const raw = storage.get(key);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error("identity_storage_corrupt");
  }
}

function requireRecord(value: unknown, key: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("identity_storage_corrupt:" + key);
  }
  return value as Record<string, unknown>;
}

export class BrowserIdentityAuthRepository implements IdentityAuthRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loginThrottle(): LoginThrottleState {
    const value = readJson<unknown>(this.storage, "m4f:login-throttle");
    if (value === null) return { failedAttempts: 0, lockedUntil: 0 };
    const record = requireRecord(value, "login-throttle");
    if (!Number.isInteger(record.failedAttempts) || typeof record.lockedUntil !== "number") {
      throw new Error("identity_storage_corrupt:login-throttle");
    }
    return value as LoginThrottleState;
  }

  saveLoginThrottle(state: LoginThrottleState): void {
    this.storage.set("m4f:login-throttle", JSON.stringify(state));
  }

  clearLoginThrottle(): void {
    this.storage.remove("m4f:login-throttle");
  }

  account(): AccountRecord | null {
    const value = readJson<unknown>(this.storage, "m4f:account");
    if (value === null) return null;
    const record = requireRecord(value, "account");
    if (typeof record.email !== "string" || typeof record.displayName !== "string" || typeof record.passwordHash !== "string" || typeof record.verified !== "boolean") {
      throw new Error("identity_storage_corrupt:account");
    }
    return value as AccountRecord;
  }

  saveAccount(account: AccountRecord): void {
    this.storage.set("m4f:account", JSON.stringify(account));
  }

  pendingAccount(): PendingAccountRecord | null {
    const value = readJson<unknown>(this.storage, "m4f:pending-account");
    if (value === null) return null;
    const record = requireRecord(value, "pending-account");
    if (typeof record.email !== "string" || typeof record.displayName !== "string" || typeof record.passwordHash !== "string" || record.verified !== false) {
      throw new Error("identity_storage_corrupt:pending-account");
    }
    return value as PendingAccountRecord;
  }

  savePendingAccount(account: PendingAccountRecord): void {
    this.storage.set("m4f:pending-account", JSON.stringify(account));
  }

  clearPendingAccount(): void {
    this.storage.remove("m4f:pending-account");
  }

  verification(): VerificationState {
    this.storage.assertAvailable?.();
    const code = this.storage.get("m4f:mock-verification-code");
    const expiresAt = this.storage.get("m4f:mock-verification-expires");
    const resendAfter = this.storage.get("m4f:mock-verification-resend-after");
    const result = { code: code ?? "", expiresAt: Number(expiresAt ?? 0), resendAfter: Number(resendAfter ?? 0) };
    if (!Number.isFinite(result.expiresAt) || !Number.isFinite(result.resendAfter)) throw new Error("identity_storage_corrupt:verification");
    return result;
  }

  saveVerification(state: VerificationState): void {
    this.storage.set("m4f:mock-verification-code", state.code);
    this.storage.set("m4f:mock-verification-expires", String(state.expiresAt));
    this.storage.set("m4f:mock-verification-resend-after", String(state.resendAfter));
  }

  clearVerification(): void {
    this.storage.remove("m4f:mock-verification-code");
    this.storage.remove("m4f:mock-verification-expires");
    this.storage.remove("m4f:mock-verification-resend-after");
  }

  saveSession(): void {
    this.storage.set("m4f:session", "mock");
  }

  clearSession(): void {
    this.storage.remove("m4f:session");
  }

  saveReturnTo(path: string): void {
    this.storage.set("m4f:return-to", path);
  }

  returnTo(): string | null {
    return this.storage.get("m4f:return-to");
  }

  clearReturnTo(): void {
    this.storage.remove("m4f:return-to");
  }

  hasSession(): boolean {
    return this.storage.get("m4f:session") === "mock";
  }

  onboardingComplete(): boolean {
    return Boolean(this.storage.get("m4f:onboarding-complete"));
  }

  saveOnboardingComplete(profile: Record<string, unknown>): void {
    this.storage.set("m4f:onboarding-complete", JSON.stringify(profile));
  }

  savePasswordReset(challenge: PasswordResetChallenge): void {
    this.storage.set("m4f:password-reset:v1", JSON.stringify(challenge));
  }

  passwordReset(): PasswordResetChallenge | null {
    const value = readJson<unknown>(this.storage, "m4f:password-reset:v1");
    if (value === null) return null;
    const record = requireRecord(value, "password-reset");
    if (typeof record.email !== "string" || typeof record.code !== "string" || typeof record.expiresAt !== "number") {
      throw new Error("identity_storage_corrupt:password-reset");
    }
    return value as PasswordResetChallenge;
  }

  clearPasswordReset(): void {
    this.storage.remove("m4f:password-reset:v1");
  }
}
