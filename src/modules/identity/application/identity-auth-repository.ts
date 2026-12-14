import type { LoginThrottleState } from "../domain/login-throttle";

export interface AccountRecord {
  email: string;
  displayName: string;
  passwordHash: string;
  verified: boolean;
  profile?: Record<string, unknown>;
}

export interface PendingAccountRecord {
  email: string;
  displayName: string;
  passwordHash: string;
  verified: false;
}

export interface VerificationState {
  code: string;
  expiresAt: number;
  resendAfter: number;
}

export interface PasswordResetChallenge {
  email: string;
  code: string;
  expiresAt: number;
}

export interface IdentityAuthRepository {
  loginThrottle(): LoginThrottleState;
  saveLoginThrottle(state: import("../domain/login-throttle").LoginThrottleState): void;
  clearLoginThrottle(): void;
  account(): AccountRecord | null;
  saveAccount(account: AccountRecord): void;
  pendingAccount(): PendingAccountRecord | null;
  savePendingAccount(account: PendingAccountRecord): void;
  clearPendingAccount(): void;
  verification(): VerificationState;
  saveVerification(state: VerificationState): void;
  clearVerification(): void;
  saveSession(): void;
  clearSession(): void;
  saveReturnTo(path: string): void;
  returnTo(): string | null;
  clearReturnTo(): void;
  hasSession(): boolean;
  onboardingComplete(): boolean;
  saveOnboardingComplete(profile: Record<string, unknown>): void;
  savePasswordReset(challenge: PasswordResetChallenge): void;
  passwordReset(): PasswordResetChallenge | null;
  clearPasswordReset(): void;
}
