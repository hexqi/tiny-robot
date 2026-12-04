import { expect, test } from '@playwright/experimental-ct-vue'

import Prompts from './Prompts.fixture.vue'

test('Prompt renders its icon and badge and Prompts passes the clicked item to the host', async ({ mount, page }) => {
  const fixture = await mount(Prompts)
  await expect(fixture.getByRole('heading', { name: '独立提示' })).toBeVisible()
  await expect(fixture.getByText('独立提示描述')).toBeVisible()
  await expect(fixture.getByTestId('prompt-icon')).toHaveText('图标')
  await expect(fixture.getByTestId('prompt-badge')).toHaveText('新')
  await expect(fixture.getByRole('button', { name: '自定义底部' })).toBeVisible()

  const list = fixture.locator('.tr-prompts__list-container')
  const chosen = list.locator('.host-prompt').filter({ hasText: '总结' })
  await expect(list).toHaveCSS('flex-direction', 'column')
  await expect(chosen.getByText('推荐')).toBeVisible()
  await chosen.click()
  const clicks = fixture.getByTestId('clicks')
  const expected = [
    ['click', { id: 'summarize', label: '总结', description: '提取关键结论', badge: '推荐', size: 'small' }],
  ]
  await expect.poll(async () => JSON.parse((await clicks.textContent()) ?? '[]')).toEqual(expected)

  const blocked = list.locator('.host-prompt').filter({ hasText: '暂不可用' })
  await expect(blocked).toHaveCSS('pointer-events', 'none')
  const bounds = await blocked.boundingBox()
  if (!bounds) throw new Error('Disabled prompt is missing')
  await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
  await expect.poll(async () => JSON.parse((await clicks.textContent()) ?? '[]')).toEqual(expected)
})
