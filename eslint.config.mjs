import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

const FEATURE_NAMES = [
  "learning",
  "practice",
  "projects",
  "career",
  "opportunities",
  "payments",
  "axel",
  "admin",
  "growth",
  "auth",
]

const featureBoundaryConfigs = FEATURE_NAMES.map((name) => {
  const otherFeatures = FEATURE_NAMES.filter((other) => other !== name)
  return {
    files: [`features/${name}/**/*.{ts,tsx,js,jsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: otherFeatures.flatMap((other) => [
            {
              group: [`@/features/${other}/*`, `@/features/${other}/**/*`],
              message: `Feature "${name}" must not import internals of "${other}". Import from "@/features/${other}" instead.`,
            },
            {
              group: [`../${other}/*`, `../${other}/**/*`, `../../${other}/*`, `../../${other}/**/*`],
              message: `Feature "${name}" must not import internals of "${other}" via relative paths. Import from "@/features/${other}" instead.`,
            },
          ]),
        },
      ],
    },
  }
})

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // package.json is CommonJS; the existing Node scripts legitimately use require().
    files: ["scripts/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  ...featureBoundaryConfigs,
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
