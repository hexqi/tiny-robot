import { expect, test } from '@playwright/experimental-ct-vue'
import type { Locator } from '@playwright/test'
import DragOverlay from './DragOverlay.fixture.vue'

const dropFiles = (zone: Locator, files: { name: string; content: string }[]) =>
  zone.evaluate((element, values) => {
    const dataTransfer = new DataTransfer()
    for (const file of values) dataTransfer.items.add(new File([file.content], file.name))
    const event = new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer })
    element.dispatchEvent(event)
    return event.defaultPrevented
  }, files)

test('vDropzone keeps the overlay when moving through descendants and dispatches accepted and rejected files', async ({
  mount,
}) => {
  const fixture = await mount(DragOverlay)
  const zone = fixture.getByTestId('dropzone')
  const descendant = fixture.getByTestId('descendant')
  const statuses = fixture.getByTestId('statuses')
  const overlay = fixture.locator('.tr-drag-overlay')

  await zone.dispatchEvent('dragenter')
  await expect(overlay).toContainText('拖拽文件')
  await expect(overlay).toContainText('只接受文本')
  await expect(overlay).toHaveCSS('width', '260px')
  await expect(overlay).toHaveCSS('height', '125px')
  await descendant.dispatchEvent('dragenter')
  await descendant.dispatchEvent('dragleave')
  await expect(overlay).toBeVisible()
  await expect(statuses).toHaveText('[true]')

  expect(
    await dropFiles(zone, [
      { name: 'note.TXT', content: 'abc' },
      { name: 'image.png', content: 'abc' },
    ]),
  ).toBe(true)
  await expect(overlay).toHaveCount(0)
  await expect(statuses).toHaveText('[true,false]')
  await expect(fixture.getByTestId('drops')).toHaveText('[["note.TXT"]]')
  await expect(fixture.getByTestId('errors')).toHaveText('[{"code":"file-type-not-allowed","names":["image.png"]}]')
})

test('vDropzone reports file limits and detaches listeners on unmount', async ({ mount }) => {
  const fixture = await mount(DragOverlay, { props: { customOverlay: true } })
  const zone = fixture.getByTestId('dropzone')
  const removedZone = await zone.elementHandle()

  await zone.dispatchEvent('dragenter')
  await expect(fixture.getByText('活动覆盖层 true')).toBeVisible()
  await dropFiles(zone, [{ name: 'big.txt', content: '123456789' }])

  await zone.dispatchEvent('dragenter')
  await dropFiles(
    zone,
    ['first.txt', 'second.txt', 'third.txt'].map((name) => ({ name, content: 'abc' })),
  )
  await expect(fixture.getByTestId('drops')).toHaveText('[]')
  await expect(fixture.getByTestId('errors')).toHaveText(
    '[{"code":"file-size-exceeded","names":["big.txt"]},{"code":"file-count-exceeded","names":["first.txt","second.txt","third.txt"]}]',
  )
  await fixture.getByRole('button', { name: '移除拖拽区域' }).click()
  await expect(zone).toHaveCount(0)
  await removedZone.dispatchEvent('dragenter')
  await expect(fixture.getByTestId('statuses')).toHaveText('[true,false,true,false]')
  await removedZone.dispose()
})

test('a disabled vDropzone leaves browser drop handling alone', async ({ mount }) => {
  const fixture = await mount(DragOverlay, { props: { disabled: true } })
  const zone = fixture.getByTestId('dropzone')
  await zone.dispatchEvent('dragenter')
  expect(await dropFiles(zone, [{ name: 'note.txt', content: 'abc' }])).toBe(false)
  await expect(fixture.getByTestId('statuses')).toHaveText('[]')
  await expect(fixture.getByTestId('drops')).toHaveText('[]')
  await expect(fixture.locator('.tr-drag-overlay')).toHaveCount(0)
})
