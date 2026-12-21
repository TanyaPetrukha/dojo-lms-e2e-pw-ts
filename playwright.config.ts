import { defineConfig, devices } from "@playwright/test";

import dotenv from "dotenv";

dotenv.config({ path: ".env.dev", quiet: true });

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 2,
  reporter: "html",
  use: {
    baseURL: process.env.APP_URL,
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "setup",
      testDir: "./tests/setup",
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: "ui",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
    {
      name: "api",
      testDir: "./tests/api",
      dependencies: ["setup"],
    },
  ],

  /* Піднімаємо апку dojo.lms.lite перед запуском тестів */
  webServer: {
    command: "node scripts/e2e-server.mjs",
    // On CI the app is checked out into ./_app (see .github/workflows/playwright.yml)
    cwd: process.env.APP_DIR ?? "../dojo.lms.lite",
    url: `${process.env.APP_URL}/api/health`,
    reuseExistingServer: true,
    timeout: process.env.CI ? 60_000 : 30_000,
  },
});
