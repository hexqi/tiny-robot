import { expect, test } from '@playwright/experimental-ct-vue'
import SuggestionPopover from './SuggestionPopover.fixture.vue'

test('SuggestionPopover switches groups, emits the selected item and dismisses on outside click', async ({
  mount,
  page,
}) => {
  const fixture = await mount(SuggestionPopover)
  const show = fixture.getByRole('button', { name: '显示提示' })
  const title = page.getByText('常用提示')
  const events = fixture.getByTestId('events')
  const readEvents = async () => JSON.parse((await events.textContent()) ?? '[]')
  const open = async () => {
    await show.click()
    await expect(title).toBeVisible()
  }
  await open()
  await expect(page.getByText('阅读入门')).toBeVisible()
  await page.getByText('调试', { exact: true }).click()
  await expect(fixture.getByTestId('group')).toHaveText('debug')
  await expect(page.getByText('阅读入门')).toHaveCount(0)
  await page.getByText('查看日志').click()
  await expect(title).toBeHidden()
  const selectionEvents = [
    ['open'],
    ['group', 'debug'],
    ['item', { id: 'trace', text: '查看日志', value: 'trace.txt' }],
    ['close'],
  ]
  await expect.poll(readEvents).toEqual(selectionEvents)

  await open()
  await fixture.getByRole('button', { name: '外部点击' }).click()
  await expect(title).toBeHidden()
  await expect.poll(readEvents).toEqual([...selectionEvents, ['open'], ['outside'], ['close']])
})

test('SuggestionPopover manual visibility follows its parent and renders loading and empty slots', async ({
  mount,
  page,
}) => {
  const fixture = await mount(SuggestionPopover, { props: { manual: true } })
  const setVisibility = fixture.getByRole('button', { name: '外部切换' })
  await fixture.getByRole('button', { name: '切换加载' }).click()
  await fixture.getByRole('button', { name: '显示提示' }).click()
  await expect(page.getByText('常用提示')).toHaveCount(0)
  await setVisibility.click()
  await expect(page.getByText('提示加载中')).toBeVisible()

  await fixture.getByRole('button', { name: '切换数据' }).click()
  await fixture.getByRole('button', { name: '切换加载' }).click()
  await expect(page.getByText('还没有提示')).toBeVisible()
  await setVisibility.click()
  await expect(page.getByText('常用提示')).toBeHidden()
})
