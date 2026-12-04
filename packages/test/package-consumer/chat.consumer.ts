import { expect, test as base, type Page } from '@playwright/test'

const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await use(errors)
    expect(errors).toEqual([])
  },
})

const exact = { exact: true } as const
const editor = (page: Page) => page.getByTestId('chat').locator('[contenteditable=true]')
const message = (page: Page, text: string) => page.getByTestId('chat').getByText(text, exact)

async function submit(page: Page, text: string) {
  await editor(page).fill(text)
  await page.getByTestId('chat').locator('.tr-sender-submit-button').click()
}

async function finish(page: Page) {
  await page.getByRole('button', { name: 'Continue response' }).click()
  await expect(page.getByTestId('status')).toHaveText('completed')
}

test.beforeEach(async ({ page, pageErrors }, testInfo) => {
  testInfo.annotations.push({ type: 'package mode', description: 'Installed npm tarballs and production Vite build' })
  await page.goto('/')
  expect(pageErrors).toEqual([])
  await expect(editor(page)).toBeVisible()
  // Real layout CSS and the application assembly must both survive packaging.
  await expect(page.getByTestId('chat').locator('.tr-chat-ui')).toHaveCSS('height', '650px')
  await expect(page.getByTestId('chat').locator('.tr-layout__main')).toBeVisible()
})

test('streams, stops, regenerates, edits and restores a conversation', async ({ page }) => {
  await submit(page, 'Initial question')
  await expect(page.getByTestId('status')).toHaveText('processing')
  await expect(message(page, 'Reply 1 to Initial question: first chunk')).toBeVisible()
  await page.getByText('Stop response', exact).click()
  await expect(page.getByTestId('status')).toHaveText('aborted')
  await expect(message(page, 'Reply 1 to Initial question: first chunk and last chunk')).toHaveCount(0)

  await page.getByRole('button', { name: '重试', exact: true }).click()
  await expect(message(page, 'Reply 2 to Initial question: first chunk')).toBeVisible()
  await finish(page)
  await expect(message(page, 'Reply 2 to Initial question: first chunk and last chunk')).toBeVisible()
  await expect(message(page, 'Reply 1 to Initial question: first chunk')).toHaveCount(0)

  await page.getByRole('button', { name: '编辑', exact: true }).click()
  await page.getByRole('textbox', { name: '编辑消息' }).fill('Edited question')
  await page.getByRole('button', { name: '保存', exact: true }).click()
  await expect(message(page, 'Reply 3 to Edited question: first chunk')).toBeVisible()
  await finish(page)
  await expect(message(page, 'Edited question')).toBeVisible()

  await page.getByRole('button', { name: '新建会话', exact: true }).click()
  await expect(message(page, 'Edited question')).toHaveCount(0)
  await submit(page, 'Second conversation')
  await expect(message(page, 'Reply 4 to Second conversation: first chunk')).toBeVisible()

  await page.getByText('Conversation: Initial question', exact).click()
  await expect(message(page, 'Reply 3 to Edited question: first chunk and last chunk')).toBeVisible()
  await expect(message(page, 'Second conversation')).toHaveCount(0)
  await page.getByRole('button', { name: 'Continue response' }).click()
  await expect(message(page, 'Reply 4 to Second conversation: first chunk and last chunk')).toHaveCount(0)

  await page.getByText('Conversation: Second conversation', exact).click()
  await expect(message(page, 'Reply 4 to Second conversation: first chunk and last chunk')).toBeVisible()
  await expect(message(page, 'Edited question')).toHaveCount(0)
  await expect(page.getByTestId('requests')).toHaveText('4')
})

test('recovers from a provider failure and forwards a real selected attachment', async ({ page }) => {
  await submit(page, 'Fail once')
  await expect(message(page, 'Reply 1 to Fail once: first chunk')).toBeVisible()
  await page.getByRole('button', { name: 'Continue response' }).click()
  await expect(page.getByTestId('status')).toHaveText('error')
  await expect(message(page, 'Fixture provider unavailable')).toBeVisible()

  await page.getByRole('button', { name: '重试', exact: true }).click()
  await expect(message(page, 'Reply 2 to Fail once: first chunk')).toBeVisible()
  await finish(page)
  await expect(message(page, 'Fixture provider unavailable')).toHaveCount(0)

  await page.getByLabel('Add fixture attachment').setInputFiles({
    name: 'guide.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('TinyRobot attachment fixture'),
  })
  await expect(page.getByTestId('chat').getByText('guide.txt', exact)).toBeVisible()
  await submit(page, 'Read attachment')
  await expect(page.getByTestId('sent-attachments')).toHaveText('guide.txt')
  await finish(page)
  await expect(message(page, 'Reply 3 to Read attachment: first chunk and last chunk')).toBeVisible()
})

test('selects a Skill and processes a local MCP tool inside the installed Chat', async ({ page }) => {
  await page.getByRole('button', { name: '扩展', exact: true }).click()
  await expect(page.getByRole('tab', { name: 'MCP', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Fixture MCP server', exact: true }).click()
  const tool = page.getByRole('switch', { name: '启用 Fixture lookup', exact: true })
  await expect(tool).not.toBeChecked()
  await tool.click()
  await expect(tool).toBeChecked()
  await page.getByRole('button', { name: '返回列表', exact: true }).click()
  await page.getByRole('tab', { name: 'Skills', exact: true }).click()
  const skill = page.getByRole('switch', { name: 'Enable concise skill' })
  await expect(skill).not.toBeChecked()
  await skill.click()
  await expect(skill).toBeChecked()
  await page.getByRole('button', { name: '关闭详情' }).click()

  await submit(page, 'Use fixture tool')
  await expect(page.getByTestId('skill-in-request')).toHaveText('true')
  await expect(page.getByTestId('tool-calls')).toHaveText('1')
  await expect(page.getByTestId('requests')).toHaveText('2')
  await expect(message(page, 'Tool returned fixture lookup result')).toBeVisible()
  await expect(page.getByTestId('status')).toHaveText('completed')
})
