import { defineConfig, devices } from '@playwright/test'
import base from './playwright.config'

export default defineConfig({
  ...base,
  testMatch: [
    'src/attachments/index.spec.ts',
    'src/layout/specs/structure.spec.ts',
    'src/layout/specs/main-scrollbar.spec.ts',
    'src/sender/specs/smoke/basic-submit.spec.ts',
    'src/sender/specs/smoke/attachments-submit.spec.ts',
    'quick-assist/selection-limit.spec.ts',
  ],
  projects: [
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  reporter: [['html', { open: 'never', outputFolder: 'cross-browser/playwright-report' }]],
  outputDir: 'cross-browser/test-results',
})
