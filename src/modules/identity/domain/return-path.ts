const reservedPaths = ["/login", "/register", "/verify", "/forgot-password", "/onboarding"];

export function safeReturnPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || /[\u0000-\u001f\u007f]/.test(value)) return "/";
  let decoded: string;
  try { decoded = decodeURIComponent(value); } catch { return "/"; }
  if (!decoded.startsWith("/") || decoded.startsWith("//") || decoded.includes("\\") || /[\u0000-\u001f\u007f]/.test(decoded)) return "/";
  const pathname = decoded.split(/[?#]/, 1)[0];
  if (reservedPaths.some(path => pathname === path || pathname.startsWith(path + "/"))) return "/";
  try {
    const parsed = new URL(value, "https://m4f.invalid");
    if (parsed.origin !== "https://m4f.invalid") return "/";
  } catch { return "/"; }
  return value;
}
