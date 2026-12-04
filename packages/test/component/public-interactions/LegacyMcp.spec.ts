import { expect, test } from '@playwright/experimental-ct-vue'
import LegacyMcp from './LegacyMcp.fixture.vue'

test('McpAddForm preserves separate form and code drafts and emits the legacy arguments', async ({ mount }) => {
  const fixture = await mount(LegacyMcp, { props: { view: 'form' } })
  const name = fixture.getByPlaceholder('请输入插件名称')
  const code = fixture.getByPlaceholder('请输入 JSON 配置...')
  const confirm = fixture.getByText('确定', { exact: true })

  await expect(name).toHaveValue('原始服务')
  await name.fill('更新服务')
  await confirm.click()
  await fixture.getByText('代码添加', { exact: true }).click()
  await expect(code).toHaveValue('{}')
  await code.fill('{"servers":{"demo":{}}}')
  await confirm.click()
  await fixture.getByText('表单添加', { exact: true }).click()
  await expect(name).toHaveValue('更新服务')
  await fixture.getByText('代码添加', { exact: true }).click()
  await expect(code).toHaveValue('{"servers":{"demo":{}}}')
  await fixture.getByText('取消', { exact: true }).click()

  const events = fixture.getByTestId('events')
  await expect
    .poll(async () => JSON.parse((await events.textContent()) ?? '[]'))
    .toEqual([
      [
        'confirm',
        'form',
        {
          name: '更新服务',
          description: '本地配置',
          type: 'streamableHttp',
          url: 'https://example.test/mcp',
          headers: '{"X-Test":"fixture"}',
          thumbnail: null,
        },
      ],
      ['type', 'code'],
      ['confirm', 'code', '{"servers":{"demo":{}}}'],
      ['type', 'form'],
      ['type', 'code'],
      ['cancel'],
    ])
})

test('McpServerPicker filters installed plugins and updates the active count after a tool is disabled', async ({
  mount,
}) => {
  const fixture = await mount(LegacyMcp, { props: { view: 'picker' } })
  const installedPanel = fixture.getByRole('tabpanel', { name: '已添加插件' })
  const installedSearch = installedPanel.getByRole('textbox')
  const card = fixture.locator('.plugin-card').filter({ hasText: '本地搜索' })
  const count = fixture.getByTestId('active-count')

  await expect(count).toHaveText('1')
  await installedSearch.fill('搜索')
  await expect(fixture.getByText('系统时钟')).toHaveCount(0)
  await card.locator('.plugin-card__expand').click()
  const tool = card.locator('.plugin-card__tool').filter({ hasText: '资料检索' })
  await expect(tool).toBeVisible()
  await tool.getByTitle('关闭插件').click()
  await expect(fixture.getByTestId('events')).toHaveText('[["tool","search","find",false],["plugin","search",false]]')
  await expect(count).toHaveText('0')

  await installedSearch.fill('不存在')
  await expect(card).toHaveCount(0)
  await expect(installedPanel.getByRole('status')).toHaveText('暂无搜索结果')
})

test('McpServerPicker searches the market and emits add only for an available plugin', async ({ mount }) => {
  const fixture = await mount(LegacyMcp, { props: { view: 'picker' } })
  const events = fixture.getByTestId('events')
  await fixture.getByRole('tab', { name: '市场' }).click()
  const marketPanel = fixture.getByRole('tabpanel', { name: '市场' })
  const notes = fixture.locator('.plugin-card--market').filter({ hasText: '笔记服务' })
  const books = fixture.locator('.plugin-card--market').filter({ hasText: '书库服务' })
  await expect(notes).toBeVisible()
  await books.getByText('添加中', { exact: true }).click()
  await expect(events).toHaveText('[["tab","market"]]')
  await marketPanel.getByRole('textbox').fill('笔记')
  await expect(books).toHaveCount(0)
  await notes.getByText('添加', { exact: true }).click()
  await fixture.locator('.mcp-server-picker__header-right-close').click()
  await expect(fixture.locator('.mcp-server-picker')).toBeHidden()
  await expect(events).toHaveText('[["tab","market"],["add","notes"],["visible",false]]')
})
