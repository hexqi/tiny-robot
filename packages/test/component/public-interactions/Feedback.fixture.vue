<script setup lang="ts">
import { defineComponent, h, ref } from 'vue'
import { TrFeedback } from '@opentiny/tiny-robot'

const events = ref<string[]>([])
const record = (event: string) => events.value.push(event)
const BookmarkIcon = defineComponent(() => () => h('button', { type: 'button' }, '收藏'))
const operations = [
  { name: 'expand', label: '展开答案', onClick: () => record('callback:expand') },
  { name: 'retry', label: '重试答案', onClick: () => record('callback:retry') },
]
const actions = [{ name: 'bookmark', label: '收藏', icon: BookmarkIcon, onClick: () => record('callback:bookmark') }]
const sources = [
  { label: '规范', link: 'https://example.test/spec' },
  { label: '手册', link: 'https://example.test/manual' },
]
</script>

<template>
  <main>
    <TrFeedback
      :operations="operations"
      :operations-limit="1"
      :actions="actions"
      :sources="sources"
      @operation="record('operation:' + $event)"
      @action="record('action:' + $event)"
    />
    <output data-testid="events">{{ JSON.stringify(events) }}</output>
  </main>
</template>
