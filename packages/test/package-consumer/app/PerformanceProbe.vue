<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { TrChatUI, type ChatUIData, type ChatUIOptions } from '@opentiny/tiny-robot-chat'

const probe = ref<HTMLElement>()
const mounted = ref(false)
const sampleNumber = ref(0)
const measurements = ref<Record<string, number>>({})
const data: ChatUIData = {
  bubble: {
    messages: Array.from({ length: 300 }, (_, index) => ({
      id: `long-${index}`,
      role: index % 2 ? 'assistant' : 'user',
      content: `Fixture message ${index}: a short paragraph making the list extend beyond the scroll viewport.`,
    })),
  },
}
const ui: ChatUIOptions = {
  layout: { leftAside: false, rightAside: false },
  bubble: { autoScroll: false },
  welcome: false,
  prompts: false,
}
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

async function sample() {
  const start = performance.now()
  mounted.value = true
  await nextTick()
  await frame()
  await frame()
  const mountMs = performance.now() - start

  const container = probe.value
  const scroll = container?.querySelector('.chat-main-scroll-host')
  if (!scroll || !container?.querySelector('[contenteditable=true]')) throw new Error('Chat or editor did not mount')
  const distance = scroll.scrollHeight - scroll.clientHeight
  if (distance <= 0) throw new Error('Long conversation has no scroll range')
  const scrollStart = performance.now()
  for (const ratio of [0, 0.25, 0.5, 1]) {
    scroll.scrollTop = distance * ratio
    await frame()
  }
  if (Math.abs(scroll.scrollTop - distance) > 1) throw new Error('Long conversation could not scroll to the end')
  const scrollMs = performance.now() - scrollStart

  const unmountStart = performance.now()
  mounted.value = false
  await nextTick()
  await frame()
  if (container.querySelector('.chat-main-scroll-host, [contenteditable=true]')) {
    throw new Error('Chat or editor remained mounted after teardown')
  }
  measurements.value = { mountMs, scrollMs, unmountMs: performance.now() - unmountStart, distance }
  sampleNumber.value++
}
</script>

<template>
  <button type="button" @click="sample">Measure long conversation</button>
  <output v-if="sampleNumber" data-testid="sample" :data-sample="sampleNumber">{{
    JSON.stringify(measurements)
  }}</output>
  <section ref="probe" style="height: 550px; --tr-layout-height: 100%">
    <TrChatUI v-if="mounted" :data="data" :ui="ui" />
  </section>
</template>
