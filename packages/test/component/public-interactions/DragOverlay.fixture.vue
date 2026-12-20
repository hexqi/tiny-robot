<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { TrDragOverlay, vDropzone } from '@opentiny/tiny-robot'
import type { FileRejection } from '@opentiny/tiny-robot'

const props = defineProps<{ disabled?: boolean; customOverlay?: boolean }>()
const active = ref(false)
const mounted = ref(true)
const target = shallowRef<HTMLElement | null>(null)
const statuses = ref<boolean[]>([])
const drops = ref<string[][]>([])
const errors = ref<{ code: string; names: string[] }[]>([])
const binding = {
  accept: '.txt',
  maxFiles: 2,
  maxSize: 8,
  disabled: props.disabled,
  onDraggingChange(dragging: boolean, element: HTMLElement | null) {
    active.value = dragging
    target.value = element
    statuses.value.push(dragging)
  },
  onDrop(files: File[]) {
    drops.value.push(files.map((file) => file.name))
  },
  onError(error: FileRejection) {
    errors.value.push({ code: error.code, names: error.files.map((file) => file.name) })
  },
}
</script>

<template>
  <main>
    <button type="button" @click="mounted = false">移除拖拽区域</button>
    <div v-if="mounted" v-dropzone="binding" data-testid="dropzone" style="width: 260px; height: 125px">
      <span data-testid="descendant">拖拽区域子元素</span>
    </div>
    <TrDragOverlay
      :is-dragging="active"
      :drag-target="target"
      overlay-title="拖拽文件"
      :overlay-description="['只接受文本']"
    >
      <template v-if="props.customOverlay" #overlay="{ isDragging }">
        <span>活动覆盖层 {{ isDragging }}</span>
      </template>
    </TrDragOverlay>
    <output data-testid="statuses">{{ JSON.stringify(statuses) }}</output>
    <output data-testid="drops">{{ JSON.stringify(drops) }}</output>
    <output data-testid="errors">{{ JSON.stringify(errors) }}</output>
  </main>
</template>
