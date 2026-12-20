<script setup lang="ts">
import { computed, ref } from 'vue'
import { TrAttachments, type Attachment, type ExtensionManagerActionEvent } from '@opentiny/tiny-robot'
import { TrChat, type ChatUIOptions } from '@opentiny/tiny-robot-chat'
import { useFixtureRuntime } from './fixtureRuntime'

const { runtime, requestCount, toolCalls, appliedSkill, selectedSkills, releaseChunk, sentAttachmentNames, skill } =
  useFixtureRuntime()
const attachments = ref<Attachment[]>([])
const ui = computed<ChatUIOptions>(() => ({
  layout: { leftAside: { width: 220, defaultOpen: true } },
  welcome: false,
  prompts: false,
  model: false,
  sender: { mode: 'multiple', placeholder: 'Fixture message', stopText: 'Stop response' },
  bubble: { actions: { display: 'always', user: ['edit'], assistant: ['regenerate'] } },
  extensions: {
    tabs: [
      {
        id: 'skills',
        label: 'Skills',
        items: [
          {
            id: skill.name,
            name: 'Concise fixture',
            installed: true,
            actions: [
              {
                id: 'toggle',
                type: 'switch',
                label: 'Enable concise skill',
                checked: selectedSkills.value.includes(skill.name),
              },
            ],
          },
        ],
      },
    ],
  },
}))

function chooseFile(event: Event) {
  const file = (event.currentTarget as HTMLInputElement).files?.[0]
  if (file) attachments.value = [{ id: 'consumer-file', name: file.name, rawFile: file, status: 'success' }]
}

function setSkill(event: ExtensionManagerActionEvent) {
  if (event.tabId === 'skills' && event.itemId === skill.name && event.action.type === 'switch') {
    selectedSkills.value = event.action.checked ? [skill.name] : []
  }
}
</script>

<template>
  <div>
    <label>Add fixture attachment <input type="file" @change="chooseFile" /></label>
    <button type="button" :disabled="!releaseChunk" @click="releaseChunk?.()">Continue response</button>
    <output data-testid="status">{{ runtime.activeConversation.value?.requestState ?? 'idle' }}</output>
    <output data-testid="requests">{{ requestCount }}</output>
    <output data-testid="tool-calls">{{ toolCalls }}</output>
    <output data-testid="skill-in-request">{{ appliedSkill }}</output>
    <output data-testid="sent-attachments">{{ sentAttachmentNames.join(',') }}</output>
  </div>
  <section data-testid="chat" style="height: 650px; --tr-layout-height: 100%">
    <TrChat :runtime="runtime" :ui="ui" @extension-action="setSkill">
      <template #sender-header><TrAttachments v-model:items="attachments" /></template>
    </TrChat>
  </section>
</template>
