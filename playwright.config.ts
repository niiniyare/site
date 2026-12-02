import { defineConfig, devices } from "@playwright/test";

/**
 * Runs qa/site.spec.ts — the full browser/a11y suite described in
 * qa/README.md. Point a running production server at QA_BASE_URL (CI starts
 * one itself; see .github/workflows/ci.yml) before running `npx playwright test`.
 *
 * Three theme setups: the OS in light, the OS in dark, and a stored choice
 * (dark) that differs from the OS (light). PW_CHROMIUM_PATH points at a
 * different Chromium binary when the bundled one cannot run on this machine.
 */
const baseURL = process.env.QA_BASE_URL ?? "http://localhost:3000";
const launchOptions = process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {};

export default defineConfig({
  testDir: "./qa",
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : [["list"]],
  use: { baseURL, trace: "retain-on-failure", launchOptions },
  projects: [
    { name: "light", use: { ...devices["Desktop Chrome"], colorScheme: "light" } },
    { name: "dark", use: { ...devices["Desktop Chrome"], colorScheme: "dark" } },
    {
      name: "stored-dark-on-light-os",
      use: {
        ...devices["Desktop Chrome"],
        colorScheme: "light",
        storageState: { cookies: [], origins: [{ origin: new URL(baseURL).origin, localStorage: [{ name: "awo-theme", value: "dark" }] }] },
      },
    },
  ],
});
