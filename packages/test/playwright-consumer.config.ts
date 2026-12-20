import { defineConfig, devices } from '@playwright/test'

const port = 4174
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './package-consumer',
  testMatch: '**/*.consumer.ts',
  outputDir: 'package-consumer/test-results',
  forbidOnly: !!process.env.CI,
  // A single process keeps the recorded performance samples comparable.
  workers: 1,
  reporter: [['html', { open: 'never', outputFolder: 'package-consumer/playwright-report' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    actionTimeout: 5000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `node package-consumer/serve.mjs ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'pipe',
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
})
