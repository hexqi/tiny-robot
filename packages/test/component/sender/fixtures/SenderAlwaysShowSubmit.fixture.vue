<script setup lang="ts">
import { ref } from 'vue'
import {
  TrAttachments,
  TrSender,
  type Attachment,
  type SenderSubmitExtra,
  type StructuredData,
} from '@opentiny/tiny-robot'

const props = defineProps<{ mode: 'single' | 'multiple' }>()
const value = ref('')
const loading = ref(false)
const attachments = ref<Attachment[]>([])
const submissions = ref<[string, StructuredData | null, SenderSubmitExtra | null][]>([])
const cancellations = ref(0)

const addAttachment = () => {
  attachments.value = [{ id: 'brief', name: 'brief.txt', rawFile: new File(['brief'], 'brief.txt'), status: 'success' }]
}

const handleSubmit = (text: string, content?: StructuredData, extra?: SenderSubmitExtra) => {
  submissions.value.push([text, content ?? null, extra ?? null])
}
</script>

<template>
  <main>
    <button type="button" @click="loading = !loading">切换生成状态</button>
    <button type="button" @click="addAttachment">添加附件</button>
    <output data-testid="submissions">{{ JSON.stringify(submissions) }}</output>
    <output data-testid="cancellations">{{ cancellations }}</output>

    <TrSender
      v-model="value"
      :mode="props.mode"
      :loading="loading"
      always-show-submit
      clearable
      stop-text="停止生成"
      @submit="handleSubmit"
      @cancel="cancellations++"
    >
      <template #header>
        <TrAttachments v-model:items="attachments" variant="card" />
      </template>
    </TrSender>
  </main>
</template>
