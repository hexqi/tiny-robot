import { expect, test } from '@playwright/experimental-ct-vue'
import SenderAlwaysShowSubmit from './fixtures/SenderAlwaysShowSubmit.fixture.vue'

for (const mode of ['single', 'multiple'] as const) {
  test(`alwaysShowSubmit keeps the action visible and rejects empty input in ${mode} mode`, async ({ mount }) => {
    const fixture = await mount(SenderAlwaysShowSubmit, { props: { mode } })
    const submit = fixture.locator('.tr-sender-submit-button')
    const editor = fixture.locator('.ProseMirror')
    const submissions = fixture.getByTestId('submissions')

    await expect(submit).toBeVisible()
    await expect(submit).toHaveClass(/is-disabled/)
    await submit.click()
    await editor.press('Enter')
    await expect(submissions).toHaveText('[]')

    await editor.pressSequentially('draft')
    await expect(submit).not.toHaveClass(/is-disabled/)
    await submit.click()
    await expect(submissions).toHaveText('[["draft",null,null]]')

    await editor.press('ControlOrMeta+A')
    await editor.press('Backspace')
    await expect(submit).toBeVisible()
    await expect(submit).toHaveClass(/is-disabled/)
    await submit.click()
    await expect(submissions).toHaveText('[["draft",null,null]]')
  })
}

test('alwaysShowSubmit switches from disabled to cancel and back for an empty editor', async ({ mount }) => {
  const fixture = await mount(SenderAlwaysShowSubmit, { props: { mode: 'single' } })
  const submit = fixture.locator('.tr-sender-submit-button')
  const toggleLoading = fixture.getByRole('button', { name: '切换生成状态' })

  await expect(submit).toHaveClass(/is-disabled/)
  await toggleLoading.click()
  await expect(submit).toHaveText('停止生成')
  await expect(submit).not.toHaveClass(/is-disabled/)
  await submit.click()
  await expect(fixture.getByTestId('cancellations')).toHaveText('1')
  await expect(fixture.getByTestId('submissions')).toHaveText('[]')

  await toggleLoading.click()
  await expect(submit).toBeVisible()
  await expect(submit).toHaveClass(/is-disabled/)
})

test('alwaysShowSubmit accepts attachment-only input and disables after removal', async ({ mount }) => {
  const fixture = await mount(SenderAlwaysShowSubmit, { props: { mode: 'multiple' } })
  const submit = fixture.locator('.tr-sender-submit-button')
  const submissions = fixture.getByTestId('submissions')

  await expect(submit).toHaveClass(/is-disabled/)
  await fixture.getByRole('button', { name: '添加附件' }).click()
  await expect(fixture.getByText('brief.txt')).toBeVisible()
  await expect(submit).not.toHaveClass(/is-disabled/)
  await submit.click()
  const readSubmissions = async () => JSON.parse((await submissions.textContent()) ?? '[]')
  await expect.poll(readSubmissions).toEqual([
    [
      '',
      null,
      {
        externalPayloads: [
          { source: 'attachments', payload: [expect.objectContaining({ id: 'brief', name: 'brief.txt' })] },
        ],
      },
    ],
  ])

  const remove = fixture.getByRole('button', { name: '移除文件' })
  await remove.locator('..').hover()
  await remove.click()
  await expect(submit).toBeVisible()
  await expect(submit).toHaveClass(/is-disabled/)
  await submit.click()
  await expect.poll(async () => (await readSubmissions()).length).toBe(1)
})
