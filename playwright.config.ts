import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  reporter: "list",
  timeout: 30000,
  projects: [
    {
      name: "chrome",
      use: { browserName: "chromium", channel: process.env.CI ? undefined : "chrome" },
    },
    { name: "firefox", testMatch: "**/{journeys,motion}.spec.ts", use: { browserName: "firefox" } },
    { name: "webkit", testMatch: "**/{journeys,motion}.spec.ts", use: { browserName: "webkit" } },
  ],
  use: {
    baseURL: "http://127.0.0.1:5173",

    reducedMotion: "reduce",
    actionTimeout: 5000,
    extraHTTPHeaders: { DNT: "1" },
  },
  webServer: {
    command: "node preview.local.mjs",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI,
  },
});
