import { expect, test } from '@playwright/experimental-ct-vue'
import Feedback from './Feedback.fixture.vue'

test('Feedback dispatches visible and overflow operations and toggles its source links', async ({ mount }) => {
  const fixture = await mount(Feedback)
  const retry = fixture.getByText('重试答案', { exact: true })

  await expect(retry).not.toBeVisible()
  await fixture.getByRole('button', { name: '展开答案' }).click()
  await fixture.getByRole('button', { name: '更多' }).click()
  await retry.click()
  await fixture.getByRole('button', { name: '收藏' }).click()
  await expect(fixture.getByTestId('events')).toHaveText(
    '["callback:expand","operation:expand","callback:retry","operation:retry","callback:bookmark","action:bookmark"]',
  )

  const sources = fixture.getByText('2条来源')
  const manual = fixture.getByRole('link', { name: '手册' })
  await expect(manual).toHaveCount(0)
  await sources.click()
  await expect(fixture.getByRole('link', { name: '规范' })).toHaveAttribute('href', 'https://example.test/spec')
  await expect(manual).toHaveAttribute('href', 'https://example.test/manual')
  await sources.click()
  await expect(manual).toHaveCount(0)
})
