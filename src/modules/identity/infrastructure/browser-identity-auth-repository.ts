import type { BrowserStorage } from "@/platform/data/storage";
import type {
  DemoAccountRecord,
  DemoVerificationState,
  IdentityAuthRepository,
  PasswordResetChallenge,
  PendingAccountRecord,
} from "../application/identity-auth-repository";
import type { LoginThrottleState } from "../domain/login-throttle";

function readJson<T>(storage: BrowserStorage, key: string): T | null {
  try {
    const raw = storage.get(key);
    return raw ? JSON.parse(raw) as T : null;
  } catch {
    return null;
  }
}

export class BrowserIdentityAuthRepository implements IdentityAuthRepository {
  constructor(private readonly storage: BrowserStorage) {}

  loginThrottle(): LoginThrottleState {
    return readJson<LoginThrottleState>(this.storage, "m4f:login-throttle") ?? { failedAttempts: 0, lockedUntil: 0 };
  }

  saveLoginThrottle(state: LoginThrottleState): void {
    this.storage.set("m4f:login-throttle", JSON.stringify(state));
  }

  clearLoginThrottle(): void {
    this.storage.remove("m4f:login-throttle");
  }

  account(): DemoAccountRecord | null {
    return readJson<DemoAccountRecord>(this.storage, "m4f:account");
  }

  saveAccount(account: DemoAccountRecord): void {
    this.storage.set("m4f:account", JSON.stringify(account));
  }

  pendingAccount(): PendingAccountRecord | null {
    return readJson<PendingAccountRecord>(this.storage, "m4f:pending-account");
  }

  savePendingAccount(account: PendingAccountRecord): void {
    this.storage.set("m4f:pending-account", JSON.stringify(account));
  }

  clearPendingAccount(): void {
    this.storage.remove("m4f:pending-account");
  }

  verification(): DemoVerificationState {
    return {
      code: this.storage.get("m4f:demo-verification-code") || "",
      expiresAt: Number(this.storage.get("m4f:demo-verification-expires") || 0),
      resendAfter: Number(this.storage.get("m4f:demo-verification-resend-after") || 0),
    };
  }

  saveVerification(state: DemoVerificationState): void {
    this.storage.set("m4f:demo-verification-code", state.code);
    this.storage.set("m4f:demo-verification-expires", String(state.expiresAt));
    this.storage.set("m4f:demo-verification-resend-after", String(state.resendAfter));
  }

  clearVerification(): void {
    this.storage.remove("m4f:demo-verification-code");
    this.storage.remove("m4f:demo-verification-expires");
    this.storage.remove("m4f:demo-verification-resend-after");
  }

  saveSession(): void {
    this.storage.set("m4f:session", "demo");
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
    return this.storage.get("m4f:session") === "demo";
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
    return readJson<PasswordResetChallenge>(this.storage, "m4f:password-reset:v1");
  }

  clearPasswordReset(): void {
    this.storage.remove("m4f:password-reset:v1");
  }
}
