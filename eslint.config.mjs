import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

/** Modular monolith boundaries. */
const restrict = (regex, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ regex, message }] }],
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["app/**/*.{ts,tsx}", "modules/**/*.{ts,tsx}"],
    rules: restrict(
      "^@/modules/[^/]+/(?!server$)",
      "Use another module only through its index or server entry.",
    ),
  },
  {
    files: ["shared/**/*.{ts,tsx}"],
    rules: restrict("^@/modules", "shared/ must not depend on feature modules."),
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
