import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

/** Modular monolith boundaries. */
const restrict = (...rules) => ({
  "no-restricted-imports": ["error", { patterns: rules.map(([regex, message]) => ({ regex, message })) }],
});
const boundary = [
  "^@/modules/[^/]+/(?!server$)",
  "Use another module only through its index or server entry.",
];
// Data reaches pages through a service, so a backend can replace the files.
const content = [
  "^@/content/(?!(site|navigation)$)",
  "Read content through a module's service, not from content/.",
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // Checks that need type information: unhandled promises and outdated APIs.
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
    },
  },
  { files: ["app/**/*.{ts,tsx}", "modules/**/*.{ts,tsx}"], rules: restrict(boundary) },
  { files: ["app/**/*.{ts,tsx}", "modules/*/ui/**/*.{ts,tsx}"], rules: restrict(boundary, content) },
  {
    files: ["shared/**/*.{ts,tsx}"],
    rules: restrict(["^@/modules", "shared/ must not depend on feature modules."]),
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
