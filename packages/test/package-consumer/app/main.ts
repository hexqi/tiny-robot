import { createApp } from 'vue'
import TinyRobot, {
  TrActionButton,
  TrClearButton,
  TrDefaultActionButtons,
  TrLayout,
  TrSubmitButton,
  TrUploadButton,
  TrVoiceButton,
  TrWordCounter,
} from '@opentiny/tiny-robot'
import { createQuickAssist } from '@opentiny/tiny-robot/vanilla'
import '@opentiny/tiny-robot/dist/style.css'
import '@opentiny/tiny-robot/vanilla/style.css'
import '@opentiny/tiny-robot-chat/dist/style.css'
import './public-entries.js'
import App from './App.vue'
import PerformanceProbe from './PerformanceProbe.vue'

if (typeof createQuickAssist !== 'function') throw new Error('The typed Vanilla subpath is missing')

const app = createApp(location.search === '?performance' ? PerformanceProbe : App)
app.use(TinyRobot)
for (const [name, component] of Object.entries({
  TrActionButton,
  TrClearButton,
  TrDefaultActionButtons,
  TrLayout,
  TrSubmitButton,
  TrUploadButton,
  TrVoiceButton,
  TrWordCounter,
})) {
  if (app.component(name) !== component) throw new Error(`Global registration for ${name} is missing`)
}
app.mount('#app')
