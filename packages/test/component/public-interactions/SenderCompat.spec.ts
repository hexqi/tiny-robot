import { expect, test } from '@playwright/experimental-ct-vue'
import SenderCompat from './SenderCompat.fixture.vue'

test('SenderCompat preserves its model, focus and clear methods and one-argument submit event', async ({ mount }) => {
  const fixture = await mount(SenderCompat)
  const editor = fixture.locator('.ProseMirror')
  const model = fixture.getByTestId('model')

  await expect(editor).toHaveText('original')
  await expect(fixture.getByRole('button', { name: '旧版操作插槽' })).toBeVisible()
  await fixture.getByRole('button', { name: '外部更新' }).click()
  await expect(editor).toHaveText('parent update')

  await fixture.getByRole('button', { name: '聚焦输入' }).click()
  await expect(editor).toBeFocused()
  await editor.press('ControlOrMeta+A')
  await editor.pressSequentially('compat draft')
  await expect(model).toHaveText('compat draft')
  await editor.press('Enter')
  await expect(fixture.getByTestId('submissions')).toHaveText('[["compat draft"]]')

  await fixture.getByRole('button', { name: '清空输入' }).click()
  await expect(model).toBeEmpty()
  await expect(fixture.getByTestId('cleared')).toHaveText('1')
})

test('SenderCompat forwards legacy file settings and emits cancel while loading', async ({ mount, page }) => {
  const fixture = await mount(SenderCompat)
  const chooserPromise = page.waitForEvent('filechooser')
  await fixture.locator('.tr-sender-actions-inline .tr-action-button').click()
  const chooser = await chooserPromise

  expect(await chooser.element().getAttribute('accept')).toBe('.txt')
  expect(chooser.isMultiple()).toBe(false)
  await chooser.setFiles({ name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('notes') })
  await expect(fixture.getByTestId('files')).toHaveText('[["note.txt"]]')

  await fixture.getByRole('button', { name: '切换生成状态' }).click()
  await fixture.locator('.tr-sender-submit-button.is-loading').click()
  await expect(fixture.getByTestId('cancelled')).toHaveText('1')
  await expect(fixture.getByTestId('submissions')).toHaveText('[]')
})
