import { defineConfig, devices } from "@playwright/test";

/**
 * Runs qa/site.spec.ts — the full browser/a11y suite described in
 * qa/README.md. Point a running production server at QA_BASE_URL (CI starts
 * one itself; see .github/workflows/ci.yml) before running `npx playwright test`.
 */
export default defineConfig({
  testDir: "./qa",
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : [["list"]],
  use: {
    baseURL: process.env.QA_BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
