import { expect, test } from '@playwright/experimental-ct-vue'
import Attachments from './Attachments.fixture.vue'

test('Attachments emits download, custom action, retry and removal for the correct file', async ({ mount }) => {
  const fixture = await mount(Attachments)
  const readyCard = fixture.locator('.tr-file-card').filter({ hasText: 'ready.txt' })
  const retryCard = fixture.locator('.tr-file-card').filter({ hasText: 'retry.txt' })
  const events = fixture.getByTestId('events')

  await expect(retryCard.getByText('上传失败')).toBeVisible()
  await expect(fixture.getByText('上传中...')).toBeVisible()
  await readyCard.hover()
  await readyCard.getByRole('link', { name: '下载' }).click()
  await readyCard.getByRole('button', { name: '检查' }).click()
  await retryCard.getByRole('button', { name: '重试' }).click()
  await expect(events).toHaveText(
    '[["download","ready"],["handler","ready"],["action","ready","inspect"],["retry","retry"]]',
  )

  await fixture.getByRole('button', { name: '切换禁用' }).click()
  await expect(fixture.getByRole('button', { name: '移除文件' })).toHaveCount(0)
  await readyCard.hover()
  const download = readyCard.getByRole('link', { name: '下载' })
  const inspect = readyCard.getByRole('button', { name: '检查' })
  const retry = retryCard.getByRole('button', { name: '重试' })
  await expect(download).toBeDisabled()
  await expect(download).not.toHaveAttribute('href')
  await expect(inspect).toBeDisabled()
  await expect(retry).toBeDisabled()
  await download.dispatchEvent('click')
  await inspect.dispatchEvent('click')
  await retry.dispatchEvent('click')
  await expect(events).toHaveText(
    '[["download","ready"],["handler","ready"],["action","ready","inspect"],["retry","retry"]]',
  )

  await fixture.getByRole('button', { name: '切换禁用' }).click()
  await readyCard.hover()
  await readyCard.getByRole('button', { name: '移除文件' }).click()
  await expect(readyCard).toHaveCount(0)
  await expect(fixture.getByTestId('files')).toHaveText('["retry","pending"]')
  await expect(events).toHaveText(
    '[["download","ready"],["handler","ready"],["action","ready","inspect"],["retry","retry"],["remove","ready"]]',
  )
})

test('Attachments picture preview navigates through successful images and closes', async ({ mount, page }) => {
  const fixture = await mount(Attachments, { props: { pictures: true } })

  const card = fixture.locator('.tr-file-card--picture').filter({
    has: page.getByRole('img', { name: 'front.png' }),
  })
  await card.hover()
  await card.getByText('预览').click()
  const preview = fixture.locator('.tr-image-preview')
  const current = preview.locator('.tr-image-preview__image')
  await expect(current).toHaveAttribute('alt', 'front.png')
  await expect(current).toHaveJSProperty('naturalWidth', 1)
  await expect(fixture.getByTestId('events')).toHaveText('[["preview","front"]]')
  await expect(preview.getByRole('img', { name: 'failed.png' })).toHaveCount(0)
  await preview.locator('.tr-image-preview__nav--right').click()
  await expect(current).toHaveAttribute('alt', 'back.png')
  await preview.locator('.tr-image-preview__close').click()
  await expect(preview).toHaveCount(0)

  await card.hover()
  await card.getByText('预览').click()
  await expect(preview).toBeVisible()
  await fixture.update({ props: { pictures: true, disabled: true } })
  await expect(preview).toHaveCount(0)
  await card.click()
  await expect(preview).toHaveCount(0)
  await expect(fixture.getByTestId('events')).toHaveText('[["preview","front"],["preview","front"]]')
})
