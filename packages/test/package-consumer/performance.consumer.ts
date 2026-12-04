import { writeFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

type Sample = { mountMs: number; scrollMs: number; unmountMs: number; distance: number }

test('records repeatable measurements for a mounted 300-message conversation', async ({ page, browser }, testInfo) => {
  await page.goto('/?performance')
  const button = page.getByRole('button', { name: 'Measure long conversation' })
  const output = page.getByTestId('sample')
  const samples: Sample[] = []
  // Discard one warm-up, then record five mounted and torn-down instances.
  for (let index = 0; index < 6; index++) {
    await button.click()
    await expect(output).toHaveAttribute('data-sample', String(index + 1))
    const sample: Sample = JSON.parse(await output.innerText())
    expect(sample.distance).toBeGreaterThan(0)
    for (const measure of [sample.mountMs, sample.scrollMs, sample.unmountMs]) {
      expect(Number.isFinite(measure) && measure > 0).toBe(true)
    }
    if (index) samples.push(sample)
  }

  const report = {
    platform: process.platform,
    architecture: process.arch,
    node: process.version,
    browser: browser.version(),
    viewport: page.viewportSize(),
    messageCount: 300,
    samples,
  }
  const reportPath = testInfo.outputPath('consumer-performance.json')
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`)
  await testInfo.attach('package-consumer-performance', {
    path: reportPath,
    contentType: 'application/json',
  })
})
