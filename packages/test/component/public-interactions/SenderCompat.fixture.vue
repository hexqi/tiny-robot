<script setup lang="ts">
import { ref } from 'vue'
import { TrSenderCompat } from '@opentiny/tiny-robot'

const sender = ref<InstanceType<typeof TrSenderCompat>>()
const model = ref('original')
const loading = ref(false)
const submissions = ref<unknown[][]>([])
const files = ref<string[][]>([])
const cleared = ref(0)
const cancelled = ref(0)
const onSubmit = (...args: unknown[]) => submissions.value.push(args)
const onFiles = (selected: File[]) => files.value.push(selected.map((file) => file.name))
</script>

<template>
  <main>
    <button type="button" @click="sender?.focus()">聚焦输入</button>
    <button type="button" @click="sender?.clear()">清空输入</button>
    <button type="button" @click="model = 'parent update'">外部更新</button>
    <button type="button" @click="loading = !loading">切换生成状态</button>

    <TrSenderCompat
      ref="sender"
      v-model="model"
      :loading="loading"
      :button-group="{ file: { accept: '.txt', multiple: false } }"
      allow-files
      :clearable="false"
      placeholder="兼容输入"
      @submit="onSubmit"
      @files-selected="onFiles"
      @clear="cleared++"
      @cancel="cancelled++"
    >
      <template #actions><button type="button">旧版操作插槽</button></template>
    </TrSenderCompat>
    <output data-testid="model">{{ model }}</output>
    <output data-testid="submissions">{{ JSON.stringify(submissions) }}</output>
    <output data-testid="files">{{ JSON.stringify(files) }}</output>
    <output data-testid="cleared">{{ cleared }}</output>
    <output data-testid="cancelled">{{ cancelled }}</output>
  </main>
</template>
