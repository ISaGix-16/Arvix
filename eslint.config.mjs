import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Rules go in their own config object, not inside globalIgnores.
  {
    rules: {
      "no-unused-vars": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Folders that aren't part of the Next.js app:
    "tldraw-sync/**",
    "lib/generated/**",
    ".agents/**",
    ".claude/**",
    ".windsurf/**",
  ]),
]);

export default eslintConfig;