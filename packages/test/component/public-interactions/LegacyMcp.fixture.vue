<script setup lang="ts">
import { ref } from 'vue'
import {
  TrMcpAddForm,
  TrMcpServerPicker,
  type AddType,
  type McpAddFormData,
  type PluginInfo,
} from '@opentiny/tiny-robot'

const props = defineProps<{ view: 'form' | 'picker' }>()
const events = ref<unknown[][]>([])
const visible = ref(true)
const activeCount = ref(0)
const addType = ref<AddType>('form')
const icon = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22/%3E'
const form: McpAddFormData = {
  name: '原始服务',
  description: '本地配置',
  type: 'streamableHttp',
  url: 'https://example.test/mcp',
  headers: '{"X-Test":"fixture"}',
  thumbnail: null,
}
const installed = ref<PluginInfo[]>([
  {
    id: 'search',
    name: '本地搜索',
    icon,
    description: '搜索本地资料',
    enabled: true,
    tools: [{ id: 'find', name: '资料检索', description: '按标题检索', enabled: true }],
  },
  { id: 'clock', name: '系统时钟', icon, description: '提供时间', enabled: false, tools: [] },
])
const market: PluginInfo[] = [
  { id: 'notes', name: '笔记服务', icon, description: '访问笔记', enabled: false, tools: [] },
  { id: 'books', name: '书库服务', icon, description: '查找图书', enabled: false, tools: [], addState: 'loading' },
]
const record = (...event: unknown[]) => events.value.push(event)

function updateAddType(value: AddType) {
  addType.value = value
  record('type', value)
}

function toolToggle(plugin: PluginInfo, toolId: string, enabled: boolean) {
  const tool = plugin.tools.find(({ id }) => id === toolId)
  if (tool) tool.enabled = enabled
  record('tool', plugin.id, toolId, enabled)
}

function pluginToggle(plugin: PluginInfo, enabled: boolean) {
  plugin.enabled = enabled
  record('plugin', plugin.id, enabled)
}

function closePicker(value: boolean) {
  visible.value = value
  record('visible', value)
}
</script>

<template>
  <main>
    <TrMcpAddForm
      v-if="props.view === 'form'"
      :add-type="addType"
      :form-data="form"
      code-data="{}"
      @update:add-type="updateAddType"
      @confirm="(type, data) => record('confirm', type, data)"
      @cancel="record('cancel')"
    />
    <TrMcpServerPicker
      v-else
      v-model:active-count="activeCount"
      :visible="visible"
      :installed-plugins="installed"
      :market-plugins="market"
      :enable-market-category-filter="false"
      @update:visible="closePicker"
      @tab-change="record('tab', $event)"
      @plugin-add="record('add', $event.id)"
      @tool-toggle="toolToggle"
      @plugin-toggle="pluginToggle"
    />
    <output data-testid="events">{{ JSON.stringify(events) }}</output>
    <output data-testid="active-count">{{ activeCount }}</output>
  </main>
</template>
