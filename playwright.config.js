import { defineConfig, devices } from "@playwright/test";

if (process.env.ai === "true") {
  require("dotenv").config();
}

export default defineConfig({
  timeout: 180*1000,
  expect:{
    timeout: 180000
  },
  // globalSetup: "./global-setup",
  testDir: "./e2e",
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 1 : 0,
  /* Set parallel tests to 1 on CI. */
  workers: process.env.CI ? 6 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [["html"], ["json", { outputFile: "reports/result.json" }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://127.0.0.1:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    video: "on",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "User flow tests",
      use: { ...devices["Desktop Chrome"], channel: "chromium" },
    },
  ],
});
