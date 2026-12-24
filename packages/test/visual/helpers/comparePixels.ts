import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, type Locator, type Page, type TestInfo } from '@playwright/test'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'

const style = readFileSync('visual/screenshot.css', 'utf8')

export async function comparePixels(target: Page | Locator, info: TestInfo, component: string, name: string) {
  const expected = PNG.sync.read(readFileSync(info.snapshotPath(component, name)))
  const capture = () => target.screenshot({ style, animations: 'disabled', caret: 'hide', scale: 'css' })
  let buf = await capture()
  let actual = PNG.sync.read(buf)
  let attempts = 1
  // On mismatch require two consecutive identical renders before counting pixels.
  if (!expected.data.equals(actual.data) || actual.width !== expected.width) {
    for (const delay of [100, 250, 500, 1000, 1000]) {
      await new Promise((resolve) => setTimeout(resolve, delay))
      const previous = actual
      buf = await capture()
      actual = PNG.sync.read(buf)
      attempts++
      if (previous.width === actual.width && previous.data.equals(actual.data)) break
      if (attempts === 6) throw new Error('Unstable capture')
    }
  }
  const { width, height, data } = actual
  const resized = width !== expected.width || height !== expected.height
  const count = (threshold: number, includeAA: boolean) =>
    resized ? -1 : pixelmatch(expected.data, data, null, width, height, { threshold, includeAA })
  const row = {
    project: info.project.name,
    test: info.title,
    round: info.repeatEachIndex,
    file: component + '/' + name,
    width,
    height,
    attempts,
    hash: createHash('sha256').update(data).digest('hex'),
    current: count(0.1, false),
    filtered01: count(0.01, false),
    filtered0: count(0, false),
    strict01: count(0.01, true),
    strict0: count(0, true),
  }
  console.log('AA_RESULT ' + JSON.stringify(row))
  if (row.strict0 !== 0) await info.attach('actual', { body: buf, contentType: 'image/png' })
  if (!info.title.startsWith('sensitivity ') || ['sensitivity control', 'sensitivity rootShift'].includes(info.title)) {
    expect(row.strict0).toBe(0)
  } else {
    expect(row.strict0).not.toBe(0)
    expect(row.strict01 !== 0).toBe(!['sensitivity gray254', 'sensitivity gray253'].includes(info.title))
  }
}
