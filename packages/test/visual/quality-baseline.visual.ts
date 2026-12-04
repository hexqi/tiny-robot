import { expect, test } from '@playwright/experimental-ct-vue'
import type { Page } from '@playwright/test'
import BubbleFixture from '../component/bubble/Bubble.fixture.vue'
import ChatAnchorFixture from '../component/chat/ChatAnchor.fixture.vue'
import ModelSelectorFlows from '../component/model-selector/ModelSelectorFlows.fixture.vue'
import SenderActionsFixture from '../component/sender/fixtures/SenderActions.fixture.vue'
import SkillExtensionDetailFixture from '../component/skill-extension-detail/SkillExtensionDetail.fixture.vue'
import AsideStateFixtures from '../src/layout/fixtures/AsideStateFixtures.vue'
import QuickAssistFixture from './QuickAssist.fixture.vue'

async function prepareSurface(page: Page, mode: 'light' | 'dark' = 'light') {
  await page.evaluate((mode) => document.documentElement.setAttribute('data-tr-color-mode', mode), mode)
  await page.addStyleTag({
    content: `
      body {
        margin: 12px;
        font: 14px Arial, 'Noto Sans CJK SC', 'PingFang SC', sans-serif;
        color: var(--tr-text-primary);
        background: var(--tr-container-bg-default);
      }
    `,
  })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
}

for (const mode of ['light', 'dark'] as const) {
  test(`ModelSelector keeps an accessible model panel inside the narrow viewport (${mode})`, async ({
    mount,
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 600 })
    const component = await mount(ModelSelectorFlows)
    await prepareSurface(page, mode)

    const trigger = component.getByRole('button', { name: 'Alpha model', exact: true })
    await trigger.press('Enter')
    const search = page.getByRole('combobox', { name: 'Search models' })
    await expect(search).toBeFocused()
    const listbox = page.getByRole('listbox', { name: 'Choose model' })
    await expect(listbox.getByRole('option', { selected: true })).toBeVisible()
    await expect(listbox.getByRole('option', { name: 'Locked model' })).toHaveAttribute('aria-disabled', 'true')
    const panel = page.locator('.tr-model-selector__panel')
    await expect(panel).toBeInViewport({ ratio: 1 })
    await expect(panel).toHaveScreenshot(`model-selector-${mode}.png`)

    await search.press('Escape')
    await expect(listbox).toBeHidden()
    await expect(trigger).toBeFocused()
  })
}

test('Sender displays empty, ready and loading states', async ({ mount, page }) => {
  await page.setViewportSize({ width: 520, height: 420 })
  const component = await mount(SenderActionsFixture)
  await prepareSurface(page)
  const sender = component.getByTestId('sender-root')
  const editor = sender.locator('.ProseMirror')
  const submit = sender.locator('.tr-sender-submit-button')

  await expect(submit).toBeHidden()
  await expect(sender).toHaveScreenshot('sender-empty.png')
  await editor.pressSequentially('Review the release notes')
  await expect(editor).toBeFocused()
  await expect(editor).toHaveText('Review the release notes')
  await expect(submit).toBeEnabled()
  // The focused browser editor has small pixel differences on repeated Linux captures.
  await expect(sender).toHaveScreenshot('sender-ready.png', { maxDiffPixels: 64 })
  await component.getByTestId('toggle-loading').click()
  await expect(submit).toHaveClass(/is-loading/)
  await expect(sender).toHaveScreenshot('sender-loading.png')
})

test('Bubble keeps a long Markdown code block keyboard reachable', async ({ mount, page }) => {
  const component = await mount(BubbleFixture)
  await prepareSurface(page)
  const bubble = component.getByTestId('markdown-overflow-bubble')
  const code = bubble.getByRole('region', { name: 'Code block' }).first()

  await component.getByTestId('before-markdown-code').focus()
  await page.keyboard.press('Tab')
  await expect(code).toBeFocused()
  await expect(code).toHaveCSS('overflow-x', 'auto')
  await expect(bubble).toHaveScreenshot('bubble-markdown.png')
})

test('Layout overlays the main surface with a drawer at the narrow viewport', async ({ mount, page }) => {
  await page.setViewportSize({ width: 420, height: 640 })
  const component = await mount(AsideStateFixtures)
  await prepareSurface(page)
  const fixture = component.getByTestId('drawer-aside-fixture')
  const layout = fixture.locator('.aside-state-fixtures__layout')
  const drawer = layout.locator('.tr-layout__aside--left')
  const toggle = fixture.getByTestId('drawer-left-toggle')

  await toggle.press('Enter')
  await expect(fixture.getByTestId('drawer-left-state')).toHaveText('open')
  await expect(layout.locator('.tr-layout__backdrop')).toBeVisible()
  await expect(drawer).toHaveCSS('width', '344px')
  await expect(drawer).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')
  // Compositing the drawer can shift glyph antialiasing while keeping the geometry fixed.
  await expect(layout).toHaveScreenshot('layout-drawer.png', { maxDiffPixels: 350 })
})

test('Chat keeps the composer and multiple message roles visible at a narrow width', async ({ mount, page }) => {
  await page.setViewportSize({ width: 440, height: 500 })
  await mount(ChatAnchorFixture, { props: { width: 416, height: 456, messageCount: 4 } })
  await prepareSurface(page)
  const chat = page.getByTestId('chat-frame')
  await expect(chat.getByText('请检查版本、验证记录、操作手册和回退方案。', { exact: true }).last()).toBeVisible()
  await expect(chat.locator('.ProseMirror')).toBeVisible()
  await expect(chat).toHaveScreenshot('chat-messages-composer.png')
})

test('Skill detail keeps unsaved file switch actions available in the narrow modal', async ({ mount, page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  const component = await mount(SkillExtensionDetailFixture)
  await prepareSurface(page)
  const detail = component.getByTestId('uncontrolled-detail')
  await detail.getByRole('button', { name: '编辑' }).click()
  await detail.getByRole('tab', { name: '源码编辑' }).click()
  await detail.getByRole('textbox', { name: '源码编辑 SKILL.md' }).fill('Unsaved changes')
  await detail.getByRole('button', { name: 'schema.md', exact: true }).click()

  const modal = page.locator('.tiny-modal__box').filter({ hasText: '未保存的修改' })
  await expect(modal.getByRole('button', { name: '放弃修改' })).toBeVisible()
  await expect(modal.getByRole('button', { name: '保存并切换' })).toBeEnabled()
  await expect(modal).toBeInViewport({ ratio: 1 })
  await expect(modal).toHaveScreenshot('skill-file-switch.png')
  await modal.getByRole('button', { name: '放弃修改' }).press('Enter')
  await expect(detail.getByRole('heading', { name: 'Schema', exact: true })).toBeVisible()
})

for (const mode of ['light', 'dark'] as const) {
  test(`QuickAssist opens the selection popover and focuses its input (${mode})`, async ({ mount, page }) => {
    const component = await mount(QuickAssistFixture)
    await prepareSurface(page, mode)
    const paragraph = component.getByText('发布前确认版本、兼容性和回退方案。', { exact: true })
    const bounds = await paragraph.boundingBox()
    expect(bounds).not.toBeNull()
    const y = bounds!.y + bounds!.height / 2
    await page.mouse.move(bounds!.x + 2, y)
    await page.mouse.down()
    await page.mouse.move(bounds!.x + 140, y, { steps: 8 })
    await page.mouse.up()

    const trigger = page.locator('.tr-quick-assist__trigger')
    await expect(trigger).toBeVisible()
    await expect(trigger).toHaveScreenshot(`quick-assist-trigger-${mode}.png`)
    await trigger.click()
    const popover = page.getByRole('dialog')
    await expect(popover.getByRole('textbox')).toBeFocused()
    await expect(popover).toHaveScreenshot(`quick-assist-popover-${mode}.png`)
  })
}
