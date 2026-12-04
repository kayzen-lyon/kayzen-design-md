import { defineConfig } from "@playwright/test";

/** Tests de bout en bout sur le build servi par wrangler (npm run build d'abord). */
export default defineConfig({
  testDir: "e2e",
  testMatch: "*.e2e.ts",
  timeout: 60_000,
  use: { baseURL: "http://localhost:8788", locale: "fr-FR" },
  webServer: {
    command: "npx wrangler dev --port 8788",
    url: "http://localhost:8788",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
