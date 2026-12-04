<script setup lang="ts">
import { h, ref } from 'vue'
import { TrPrompt, TrPrompts, type PromptProps } from '@opentiny/tiny-robot'

const choice = {
  id: 'summarize',
  label: '总结',
  description: '提取关键结论',
  badge: '推荐',
  size: 'small',
} as const
const items: PromptProps[] = [choice, { id: 'blocked', label: '暂不可用', disabled: true }]
const clicks = ref<unknown[][]>([])
const onClick = (event: MouseEvent, item: PromptProps) => clicks.value.push([event.type, item])
</script>

<template>
  <main>
    <TrPrompt
      label="独立提示"
      description="独立提示描述"
      :icon="h('span', { 'data-testid': 'prompt-icon' }, '图标')"
      :badge="h('span', { 'data-testid': 'prompt-badge' }, '新')"
    />
    <TrPrompts :items="items" vertical item-class="host-prompt" @item-click="onClick">
      <template #footer><button type="button">自定义底部</button></template>
    </TrPrompts>
    <output data-testid="clicks">{{ JSON.stringify(clicks) }}</output>
  </main>
</template>
