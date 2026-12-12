export type AccountStatus = "unverified" | "active" | "disabled";
export type DemoAccount = { id: string; displayName: string; email: string; status: AccountStatus };
export type RegistrationInput = { displayName: string; email: string; password: string; confirmation: string; acceptedTerms: boolean };
export type RegistrationError = "display_name_required" | "email_invalid" | "password_too_short" | "password_mismatch" | "terms_required";
export function validateRegistration(input: RegistrationInput): RegistrationError | null {
  if (!input.displayName.trim()) return "display_name_required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return "email_invalid";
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
