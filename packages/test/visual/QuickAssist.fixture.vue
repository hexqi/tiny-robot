<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { createQuickAssist, type QuickAssistInstance } from '../../components/src/vanilla'
import '../../components/src/vanilla/style.css'

let quickAssist: QuickAssistInstance | undefined

onMounted(() => {
  quickAssist = createQuickAssist({
    include: ['#quality-visual-quick-assist'],
    input: { autoFill: true },
    adapter: { submit() {} },
  })
})

onBeforeUnmount(() => quickAssist?.destroy())
</script>

<template>
  <main id="quality-visual-quick-assist" style="margin: 120px auto; width: min(calc(100% - 32px), 540px)">
    <h1>发布检查单</h1>
    <p>请选择下面的文字以打开 QuickAssist。</p>
    <p>发布前确认版本、兼容性和回退方案。</p>
  </main>
</template>
