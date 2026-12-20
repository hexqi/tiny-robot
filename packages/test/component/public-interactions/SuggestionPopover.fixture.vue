<script setup lang="ts">
import { computed, ref } from 'vue'
import { TrSuggestionPopover, type SuggestionData } from '@opentiny/tiny-robot'

const props = defineProps<{ manual?: boolean }>()
const show = ref(false)
const selected = ref('docs')
const loading = ref(false)
const empty = ref(false)
const events = ref<unknown[][]>([])
const record = (...event: unknown[]) => events.value.push(event)
const groups: SuggestionData = [
  { group: 'docs', label: '文档', items: [{ id: 'quick', text: '阅读入门', value: 'intro.md' }] },
  { group: 'debug', label: '调试', items: [{ id: 'trace', text: '查看日志', value: 'trace.txt' }] },
]
const data = computed(() => (empty.value ? [] : groups))
</script>

<template>
  <main>
    <div style="display: flex; justify-content: flex-end; gap: 8px">
      <button type="button" @click="show = !show">外部切换</button>
      <button type="button" @click="loading = !loading">切换加载</button>
      <button type="button" @click="empty = !empty">切换数据</button>
      <button type="button">外部点击</button>
    </div>
    <div style="margin-top: 160px">
      <TrSuggestionPopover
        v-model:selected-group="selected"
        :data="data"
        :trigger="props.manual ? 'manual' : 'click'"
        :show="show"
        :loading="loading"
        title="常用提示"
        @open="record('open')"
        @close="record('close')"
        @click-outside="record('outside')"
        @item-click="record('item', $event)"
        @group-click="record('group', $event.group)"
      >
        <template #trigger><button type="button">显示提示</button></template>
        <template #item="{ item }"
          ><span>{{ item.text }}</span></template
        >
        <template #loading><span>提示加载中</span></template>
        <template #empty><span>还没有提示</span></template>
      </TrSuggestionPopover>
    </div>
    <output data-testid="events">{{ JSON.stringify(events) }}</output>
    <output data-testid="group">{{ selected }}</output>
  </main>
</template>
