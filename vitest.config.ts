import { defineConfig } from "vitest/config"
import path from "node:path"

export default defineConfig(({ mode }) => ({
  test: {
    env: {
      SMOKE_TEST_REQUIRED: mode === "live" ? "1" : process.env.SMOKE_TEST_REQUIRED ?? "0",
    },
    include: ["__tests__/**/*.test.{ts,tsx,js}"],
    exclude: ["**/node_modules/**", "**/.agent/**", "**/.next/**"],
    environment: "node",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
      "server-only": path.resolve(__dirname, "node_modules/server-only/empty.js"),
    },
  },
}))
