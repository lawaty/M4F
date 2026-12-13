export type AccountStatus = "unverified" | "active" | "disabled";
export type DemoAccount = { id: string; displayName: string; email: string; status: AccountStatus };
export type RegistrationInput = { displayName: string; email: string; password: string; confirmation: string; acceptedTerms: boolean };
export function isValidEmailAddress(value: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.trim());
}
export type RegistrationError = "display_name_required" | "display_name_already_used" | "email_invalid" | "email_already_registered" | "password_too_short" | "password_mismatch" | "terms_required";
export function validateRegistration(input: RegistrationInput, existingEmails: string[] = [], existingDisplayNames: string[] = []): RegistrationError | null {
  if (!input.displayName.trim()) return "display_name_required";
  if (existingDisplayNames.some(name => name.trim().toLocaleLowerCase() === input.displayName.trim().toLocaleLowerCase())) return "display_name_already_used";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return "email_invalid";
  if (existingEmails.some(email => email.trim().toLowerCase() === input.email.trim().toLowerCase())) return "email_already_registered";
  if (input.password.length < 8) return "password_too_short";
  if (input.password !== input.confirmation) return "password_mismatch";
  if (!input.acceptedTerms) return "terms_required";
  return null;
}
export function activateAccount(account: DemoAccount): DemoAccount {
  if (account.status !== "unverified") throw new Error("account_not_verifiable");
  return { ...account, status: "active" };
}
export function passwordResetResponse(_email: string): { accepted: true; message: "If an account exists, instructions will be sent." } {
  return { accepted: true, message: "If an account exists, instructions will be sent." };
}

export type PasswordResetChallenge = { email: string; code: string; expiresAt: number };
export type PasswordResetError = "challenge_expired" | "code_invalid" | "email_mismatch";
export function validatePasswordResetChallenge(challenge: PasswordResetChallenge, input: { email: string; code: string }, now: number): PasswordResetError | null {
  if (now >= challenge.expiresAt) return "challenge_expired";
  if (input.email.trim().toLowerCase() !== challenge.email.trim().toLowerCase()) return "email_mismatch";
  if (input.code !== challenge.code) return "code_invalid";
  return null;
}
