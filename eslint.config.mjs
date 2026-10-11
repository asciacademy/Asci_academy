import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // package.json is CommonJS; the existing Node scripts legitimately use require().
    files: ["scripts/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  globalIgnores([
    // Build outputs, generated declarations, and test reports.
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "out/**",
    "build/**",
    "dist/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
    // Local tool state, downloaded design references, and scratch work.
    ".agent/**",
    ".agents/**",
    ".kilo/**",
    ".omnirush/**",
    ".temp_chrome_profile/**",
    ".test-tmp/**",
    "stitch-screens/**",
    "scratch/**",
    "tmp/**",
    "temp/**",
  ]),
])
