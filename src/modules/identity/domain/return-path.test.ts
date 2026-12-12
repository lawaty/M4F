import { describe, expect, it } from "vitest";
import { safeReturnPath } from "./return-path";

describe("safe post-authentication return paths", () => {
  it("preserves valid internal destinations and query strings", () => {
    expect(safeReturnPath("/posts/post-123")).toBe("/posts/post-123");
    expect(safeReturnPath("/team?tab=applications")).toBe("/team?tab=applications");
  });
  it("rejects external, encoded protocol-relative, malformed, and auth-loop destinations", () => {
    for (const value of ["https://example.com", "//example.com", "javascript:alert(1)", "/\\\\example.com", "/%2F%2Fevil.example", "/%5C%5Cevil.example", "/%ZZ", "/login", "/register?next=/team", "/verify", "/forgot-password", "/onboarding"]) {
      expect(safeReturnPath(value)).toBe("/");
    }
    expect(safeReturnPath(null)).toBe("/");
    expect(safeReturnPath("/posts/%E0%A4%A")).toBe("/");
    expect(safeReturnPath("/posts/123?tab=comments")).toBe("/posts/123?tab=comments");
  });
});
