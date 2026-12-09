import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  workers: 2,
  reporter: "list",
  use: { baseURL: "http://localhost:3123" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npx next start -p 3123", url: "http://localhost:3123", reuseExistingServer: false, env: { RESEND_API_KEY: "" } },
});
