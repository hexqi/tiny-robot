import { arch } from 'node:os'
import { defineConfig, devices } from '@playwright/experimental-ct-vue'
import componentConfig from './playwright-ct.config'

const baselinePlatform = `${process.platform}-${arch()}`

export default defineConfig(componentConfig, {
  testDir: './visual',
  testMatch: '**/*.visual.ts',
  snapshotPathTemplate: `{testDir}/snapshots/${baselinePlatform}/{testFilePath}/{arg}{ext}`,
  updateSnapshots: 'none',
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'visual/playwright-report' }]],
  outputDir: 'visual/test-results',
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
      threshold: 0.1,
      maxDiffPixels: 0,
    },
  },
  use: {
    ctPort: 3101,
    ctCacheDir: 'playwright/.cache/visual',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1080, height: 720 },
        deviceScaleFactor: 1,
        colorScheme: 'light',
        locale: 'zh-CN',
        timezoneId: 'UTC',
        reducedMotion: 'reduce',
      },
    },
  ],
})
