import { expect, test } from '@playwright/experimental-ct-vue'
import SuggestionPills from './SuggestionPills.fixture.vue'

test('SuggestionPills expansion keeps actions operable and synchronizes its public model', async ({ mount }) => {
  const fixture = await mount(SuggestionPills)
  const expand = fixture.locator('.tr-suggestion-pills__expand')
  const overflow = fixture.locator('.tr-suggestion-pills__more')
  const model = fixture.getByTestId('expanded')

  await expect(expand).toBeVisible()
  await expect(model).toHaveText('false')
  await expand.click()
  await expect(model).toHaveText('true')
  await expect(overflow.getByRole('button')).toHaveCount(2)
  await expect(overflow.getByTestId('custom-pill-icon')).toBeVisible()
  await overflow.getByRole('button', { name: '自定义建议' }).click()
  await expect(fixture.getByTestId('selected')).toHaveText('["last"]')

  await fixture.getByRole('button', { name: '外部区域' }).click()
  await expect(fixture.getByTestId('outside')).toHaveText('1')
  await expect(model).toHaveText('true')
  await fixture.getByRole('button', { name: '外部切换' }).click()
  await expect(overflow).toHaveCount(0)
  await expect(model).toHaveText('false')
})

test('SuggestionPills scroll mode keeps overflowing buttons reachable without expanding', async ({ mount }) => {
  const fixture = await mount(SuggestionPills, { props: { mode: 'scroll' } })
  await expect(fixture.locator('.tr-suggestion-pills__expand')).toHaveCount(0)
  await fixture.getByRole('button', { name: '自定义建议' }).click()
  await expect(fixture.getByTestId('selected')).toHaveText('["last"]')
  await expect(fixture.getByTestId('expanded')).toHaveText('false')
})
