import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: { baseURL: "http://localhost:3100", trace: "retain-on-failure" },
  webServer: {
    command: "node tests/servers.mjs", url: "http://localhost:3100", timeout: 240_000, reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 5_000 },
  },
  projects: [
    { name: "server", testMatch: "server.spec.ts" },
    { name: "chrome", testMatch: "browser.spec.ts", use: devices["Desktop Chrome"] },
    { name: "android", testMatch: "browser.spec.ts", use: devices["Pixel 7"] },
    { name: "firefox", testMatch: "browser.spec.ts", use: devices["Desktop Firefox"] },
    { name: "iphone", testMatch: "browser.spec.ts", use: devices["iPhone 15"] },
  ],
});
