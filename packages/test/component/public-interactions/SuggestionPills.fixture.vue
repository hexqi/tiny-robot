<script setup lang="ts">
import { ref } from 'vue'
import { TrSuggestionPillButton, TrSuggestionPills } from '@opentiny/tiny-robot'

const props = defineProps<{ mode?: 'expand' | 'scroll' }>()
const expanded = ref(false)
const selected = ref<string[]>([])
const outside = ref(0)
const select = (id: string) => selected.value.push(id)
</script>

<template>
  <main>
    <div style="display: flex; justify-content: flex-end; gap: 8px">
      <button type="button" @click="expanded = !expanded">外部切换</button>
      <button type="button">外部区域</button>
    </div>
    <div style="width: 210px; margin-top: 60px">
      <TrSuggestionPills
        v-model:show-all="expanded"
        :overflow-mode="props.mode ?? 'expand'"
        show-all-button-on="always"
        @click-outside="outside++"
      >
        <TrSuggestionPillButton
          key="first"
          class="fixture-pill"
          :item="{ text: '第一个建议' }"
          @click="select('first')"
        />
        <TrSuggestionPillButton
          key="second"
          class="fixture-pill"
          :item="{ text: '第二个建议' }"
          @click="select('second')"
        />
        <TrSuggestionPillButton key="last" class="fixture-pill" @click="select('last')">
          <template #icon><span data-testid="custom-pill-icon" aria-hidden="true">★</span></template>
          自定义建议
        </TrSuggestionPillButton>
      </TrSuggestionPills>
    </div>
    <output data-testid="expanded">{{ expanded }}</output>
    <output data-testid="selected">{{ JSON.stringify(selected) }}</output>
    <output data-testid="outside">{{ outside }}</output>
  </main>
</template>

<style scoped>
.fixture-pill {
  width: 120px;
  flex-shrink: 0;
}
</style>
