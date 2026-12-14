import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const domainBoundary = {
  files: ["src/modules/**/domain/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["react", "next/**", "@/platform/**", "**/infrastructure/**", "../infrastructure/**", "../../infrastructure/**"],
            message: "Domain code must remain framework- and infrastructure-independent.",
          },
        ],
      },
    ],
    "no-restricted-globals": [
      "error",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "navigator",
      "fetch",
    ],
  },
};

const applicationBoundary = {
  files: ["src/modules/**/application/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["react", "next/**", "**/ui/**", "**/infrastructure/**", "@/platform/ui/**"],
            message: "Application code coordinates use cases and ports; it must not depend on UI or infrastructure implementations.",
          },
        ],
      },
    ],
    "no-restricted-globals": [
      "error",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "navigator",
      "fetch",
    ],
  },
};

const uiBoundary = {
  files: ["src/modules/**/ui/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["**/infrastructure/**", "../infrastructure/**", "../../infrastructure/**"],
            message: "UI must consume application ports/providers, never instantiate infrastructure adapters.",
          },
        ],
      },
    ],
  },
};

export default [
  { ignores: ["public/docs/**", ".venv-docs/**", ".next/**", "out/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Demoted from "error": the existing codebase has 287 single-statement ifs; revisit when braces are applied.
      curly: ["warn", "all"],
      eqeqeq: ["error", "always"],
      "no-debugger": "error",
      "no-constant-binary-expression": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
  domainBoundary,
  applicationBoundary,
  uiBoundary,
];
