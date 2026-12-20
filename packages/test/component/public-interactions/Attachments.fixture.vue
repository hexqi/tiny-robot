<script setup lang="ts">
import { computed, ref } from 'vue'
import { TrAttachments, type Attachment } from '@opentiny/tiny-robot'

const props = defineProps<{ pictures?: boolean; disabled?: boolean }>()
const pixel =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGMQKfv/HwAEtAKJIs8BWAAAAABJRU5ErkJggg=='
const pictures: Attachment[] = [
  { id: 'front', name: 'front.png', fileType: 'image', url: pixel, status: 'success' },
  { id: 'back', name: 'back.png', fileType: 'image', url: pixel, status: 'success' },
  { id: 'failed', name: 'failed.png', fileType: 'image', url: pixel, status: 'error' },
]
const cards: Attachment[] = [
  { id: 'ready', name: 'ready.txt', rawFile: new File(['report'], 'ready.txt'), status: 'success' },
  { id: 'retry', name: 'retry.txt', rawFile: new File(['retry'], 'retry.txt'), status: 'error' },
  { id: 'pending', name: 'pending.txt', rawFile: new File(['pending'], 'pending.txt'), status: 'uploading' },
]

const items = ref(props.pictures ? pictures : cards)
const localDisabled = ref(false)
const disabled = computed(() => props.disabled || localDisabled.value)
const events = ref<unknown[][]>([])
const actions = [
  { type: 'download', label: '下载' },
  { type: 'inspect', label: '检查', handler: (file: Attachment) => record('handler', file) },
]

function record(name: string, file: Attachment, suffix?: string) {
  events.value.push(suffix ? [name, file.id, suffix] : [name, file.id])
}

function download(event: MouseEvent, file: Attachment) {
  event.preventDefault()
  record('download', file)
}
</script>

<template>
  <main>
    <button type="button" @click="localDisabled = !localDisabled">切换禁用</button>
    <TrAttachments
      v-model:items="items"
      :disabled="disabled"
      :variant="props.pictures ? 'picture' : 'card'"
      :actions="actions"
      @download="download"
      @action="record('action', $event.file, $event.action.type)"
      @preview="(_, file) => record('preview', file)"
      @remove="record('remove', $event)"
      @retry="record('retry', $event)"
    />
    <output data-testid="files">{{ JSON.stringify(items.map((file) => file.id)) }}</output>
    <output data-testid="events">{{ JSON.stringify(events) }}</output>
  </main>
</template>
