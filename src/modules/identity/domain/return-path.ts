const reservedPaths = ["/login", "/register", "/verify", "/forgot-password", "/onboarding"];

export function safeReturnPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  if (reservedPaths.some(path => value === path || value.startsWith(path + "?") || value.startsWith(path + "#"))) return "/";
  return value;
}
