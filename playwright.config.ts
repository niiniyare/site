import { defineConfig, devices } from "@playwright/test";

/**
 * Runs qa/site.spec.ts — the full browser/a11y suite described in
 * qa/README.md. Point a running production server at QA_BASE_URL (CI starts
 * one itself; see .github/workflows/ci.yml) before running `npx playwright test`.
 *
 * Three theme setups run the assertions: the OS in light, the OS in dark, and a
 * stored choice (dark) that differs from the OS (light). A fourth project,
 * "visual", runs qa/visual.spec.ts, which only captures screenshots for review
 * and is excluded from the other three. PW_CHROMIUM_PATH points at a different
 * Chromium binary when the bundled one cannot run on this machine.
 */
const baseURL = process.env.QA_BASE_URL ?? "http://localhost:3000";
const launchOptions = process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {};

export default defineConfig({
  testDir: "./qa",
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  // The HTML report is uploaded as a CI artifact, so a failure can be read
  // without re-running the suite.
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : [["list"]],
  use: { baseURL, trace: "retain-on-failure", launchOptions },
  projects: [
    // The three theme setups run the assertions in site.spec.ts. visual.spec.ts
    // only takes screenshots, so it is excluded here and runs once, in its own
    // project below, rather than three times over.
    { name: "light", testIgnore: /visual\.spec\.ts/, use: { ...devices["Desktop Chrome"], colorScheme: "light" } },
    { name: "dark", testIgnore: /visual\.spec\.ts/, use: { ...devices["Desktop Chrome"], colorScheme: "dark" } },
    {
      name: "stored-dark-on-light-os",
      testIgnore: /visual\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        colorScheme: "light",
        storageState: { cookies: [], origins: [{ origin: new URL(baseURL).origin, localStorage: [{ name: "awo-theme", value: "dark" }] }] },
      },
    },
    // Capture-only; sets its own viewport and colour scheme per shot.
    { name: "visual", testMatch: /visual\.spec\.ts/, use: { ...devices["Desktop Chrome"] } },
  ],
});
