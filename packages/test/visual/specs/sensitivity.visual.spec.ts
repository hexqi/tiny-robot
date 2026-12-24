import { runVisualScenario, test } from '../helpers/visualHarness'
import { VISUAL_SCENARIOS } from '../scenarios'

// Fork-only diagnostic. Compare all settings on identical pixels.
const entry = VISUAL_SCENARIOS.find((item) => item.component === 'icon-button' && item.scenario === 'variants')!
const root = '[data-testid="visual-root"]'
const cases: Record<string, string> = { control: '' }
for (const [name, gray, width, height] of [
  ['gray254', 254, 1, 1],
  ['gray253', 253, 1, 1],
  ['gray252', 252, 1, 1],
  ['black', 0, 1, 1],
  ['gray230', 230, 1, 1],
  ['gray229', 229, 1, 1],
  ['gray228', 228, 1, 1],
  ['area230', 230, 500, 50],
  ['area229', 229, 500, 50],
  ['area228', 228, 500, 50],
] as const) {
  cases[name] = `.visual-stage-box {position:relative!important}
    .visual-stage-box::after {content:"";position:absolute;top:10px;right:30px;
      width:${width}px;height:${height}px;background:rgb(${gray},${gray},${gray})}`
}
for (const x of [0.1, 0.25, 0.5, 1, 2]) {
  cases['move' + x] = `[aria-label="默认图标按钮"] {transform:translateX(${x}px)!important}`
}
cases.edge = `${root} {position:relative!important}
  ${root}::after {content:"";position:absolute;top:57px;left:63px;width:1px;height:1px;background:white}`
cases.rootShift = `${root} {transform:translateX(1px)!important}`
cases.border2px = '.visual-stage-box {border-width:2px!important}'
cases.borderDark = '.visual-stage-box {border-color:#999!important}'
cases.border = '.visual-stage-box {border-color:#aaa!important}'
cases.width = `${root} {width:841px!important;max-width:none!important;box-sizing:border-box!important}`

for (const [name, css] of Object.entries(cases)) {
  test('sensitivity ' + name, async ({ page }, info) => {
    test.skip(info.project.name !== 'vue', 'Vue icon-button fixture')
    await runVisualScenario(
      page,
      {
        ...entry,
        async prepare(target) {
          await entry.prepare?.(target)
          if (css) await target.addStyleTag({ content: css })
        },
      },
      'light',
      'desktop',
    )
  })
}
