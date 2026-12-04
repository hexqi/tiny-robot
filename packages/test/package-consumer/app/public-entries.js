import { TrLayout } from '@opentiny/tiny-robot'
// The current distribution exposes this deep path for JavaScript consumers.
import LayoutFromPath, { LayoutAsideToggle, LayoutProxyScrollbar } from '@opentiny/tiny-robot/dist/layout/index.js'

if (
  TrLayout !== LayoutFromPath ||
  TrLayout.AsideToggle !== LayoutAsideToggle ||
  TrLayout.ProxyScrollbar !== LayoutProxyScrollbar
) {
  throw new Error('Published Layout subpaths and compound members must resolve to the same components')
}
