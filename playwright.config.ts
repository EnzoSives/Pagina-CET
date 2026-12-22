import { defineConfig, devices } from '@playwright/test'

// orqen passes E2E_BASE_URL (orqen/environment.yaml) pointing at the dev server it started on this
// worktree's own port; without it, Playwright starts (or reuses) `npm run dev` on 9000 as before.
const baseURL = process.env.E2E_BASE_URL || 'http://localhost:9000'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  retries: 0,
  timeout: 60_000,
  reporter: 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  ...(process.env.E2E_BASE_URL
    ? {}
    : {
        webServer: {
          command: 'npm run dev',
          port: 9000,
          reuseExistingServer: true,
          timeout: 180_000,
        },
      }),
})
