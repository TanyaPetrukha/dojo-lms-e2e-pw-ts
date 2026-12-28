import { defineConfig, devices } from "@playwright/test";

import dotenv from "dotenv";

dotenv.config({ path: ".env.dev", quiet: true });

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,
  reporter: "html",
  use: {
    baseURL: process.env.APP_URL,
    extraHTTPHeaders: { origin: process.env.APP_URL! },
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "ui",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "api",
      testDir: "./tests/api",
    },
  ],

  /* Піднімаємо апку dojo.lms.lite перед запуском тестів */
  webServer: {
    command: "node scripts/e2e-server.mjs",
    cwd: process.env.APP_DIR ?? "../dojo.lms.lite",
    url: `${process.env.APP_URL}/api/health`,
    reuseExistingServer: true,
    timeout: process.env.CI ? 60_000 : 30_000,
  },
});
