import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
import { useChatRuntime, type ChatMcpAdapter } from '@opentiny/tiny-robot-chat'
import {
  getSkillRequestContext,
  localStorageStrategyFactory,
  skillPlugin,
  type ChatCompletion,
  type MessageRequestBody,
  type SkillDefinition,
} from '@opentiny/tiny-robot-kit'

const skill: SkillDefinition = {
  name: 'concise-fixture',
  description: 'A deterministic consumer fixture skill.',
  instructions: 'Use the concise fixture response format.',
}
const tool = {
  serverId: 'fixture-mcp',
  id: 'lookup',
  name: 'fixture-mcp__lookup',
  originalName: 'lookup',
  description: 'Read a deterministic fixture value.',
}

function chunk(id: number, delta: NonNullable<ChatCompletion['choices'][number]['delta']>, finish: string | null) {
  return {
    id: `fixture-${id}`,
    object: 'chat.completion.chunk',
    created: id,
    model: 'fixture',
    system_fingerprint: null,
    choices: [{ index: 0, delta, message: undefined, logprobs: null, finish_reason: finish }],
  } satisfies ChatCompletion
}

export function useFixtureRuntime() {
  const requestCount = ref(0)
  const toolCalls = ref(0)
  const appliedSkill = ref(false)
  const selectedSkills = ref<string[]>([])
  const toolEnabled = ref(false)
  const releaseChunk = shallowRef<(() => void) | undefined>()
  const sentAttachmentNames = shallowRef<string[]>([])

  const adapter: ChatMcpAdapter = {
    runtime: {
      servers: computed(() => [{ id: tool.serverId, name: 'Fixture MCP server', installed: true, enabled: true }]),
      tools: computed(() => ({
        [tool.serverId]: [{ id: tool.id, name: 'Fixture lookup', enabled: toolEnabled.value }],
      })),
      addServer() {},
      removeServer() {},
      setServerEnabled() {},
      setToolEnabled: (_serverId, _toolId, enabled) => {
        toolEnabled.value = enabled
      },
    },
    async listTools(serverIds, selections) {
      return serverIds.includes(tool.serverId) && selections[tool.serverId]?.includes(tool.id) && toolEnabled.value
        ? [tool]
        : []
    },
    async callTool(serverId, name) {
      if (serverId !== tool.serverId || name !== tool.originalName) throw new Error('Unexpected fixture tool')
      toolCalls.value++
      return 'fixture lookup result'
    },
  }

  let failedOnce = false
  async function* responseChunks(request: MessageRequestBody, signal?: AbortSignal) {
    const id = ++requestCount.value
    const last = request.messages.at(-1)
    const text = String(request.messages.filter((message) => message.role === 'user').at(-1)?.content ?? '')
    appliedSkill.value = request.messages.some(
      (message) => message.role === 'system' && String(message.content).includes(skill.instructions),
    )

    if (text === 'Use fixture tool') {
      if (last && String(last.role) === 'tool') {
        yield chunk(id, { role: 'assistant', content: `Tool returned ${last.content}` }, 'stop')
      } else {
        yield chunk(
          id,
          {
            role: 'assistant',
            tool_calls: [
              { index: 0, id: 'fixture-call', type: 'function', function: { name: tool.name, arguments: '{}' } },
            ],
          },
          'tool_calls',
        )
      }
      return
    }

    yield chunk(id, { role: 'assistant', content: `Reply ${id} to ${text}: first chunk` }, null)
    await new Promise<void>((resolve) => {
      // The next chunk is released by the test or by the consumer's Stop action.
      const finish = () => {
        signal?.removeEventListener('abort', finish)
        releaseChunk.value = undefined
        resolve()
      }
      if (signal?.aborted) finish()
      else {
        releaseChunk.value = finish
        signal?.addEventListener('abort', finish, { once: true })
      }
    })
    if (signal?.aborted) return
    if (text === 'Fail once' && !failedOnce) {
      failedOnce = true
      throw new Error('Fixture provider unavailable')
    }
    yield chunk(id, { content: ' and last chunk' }, 'stop')
  }

  const providerUrl = new URL('/fixture/chat/completions', location.href).href
  const nativeFetch = window.fetch
  window.fetch = async (input, init) => {
    if (input !== providerUrl || init?.method !== 'POST') return nativeFetch(input, init)
    const request: MessageRequestBody = JSON.parse(String(init.body))
    const chunks = responseChunks(request, init.signal ?? undefined)
    const encoder = new TextEncoder()
    let cancelled = false
    const stream = new ReadableStream<Uint8Array>({
      async pull(controller) {
        const next = await chunks.next()
        if (cancelled) return
        if (next.done) {
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        } else {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(next.value)}\n\n`))
        }
      },
      async cancel() {
        cancelled = true
        releaseChunk.value?.()
        await chunks.return(undefined)
      },
    })
    return new Response(stream, { headers: { 'Content-Type': 'text/event-stream' } })
  }
  onBeforeUnmount(() => {
    window.fetch = nativeFetch
    releaseChunk.value?.()
  })

  const runtime = useChatRuntime({
    modelProviders: [{ type: 'openai', apiUrl: providerUrl, models: [{ id: 'fixture', label: 'Fixture model' }] }],
    conversation: {
      storage: localStorageStrategyFactory({ key: 'published-consumer-fixture' }),
      autoSaveThrottle: 0,
      useMessageOptions: {
        plugins: [
          skillPlugin({
            mode: 'manual',
            skillNames: selectedSkills,
            getSkillByName: async (name) => (name === skill.name ? skill : undefined),
            onBeforeRequest(context) {
              const instructions = getSkillRequestContext(context)?.instructions ?? []
              if (instructions.length)
                context.requestBody.messages.unshift({ role: 'system', content: instructions.join('\n') })
            },
          }),
        ],
      },
    },
    mcp: { adapters: [adapter] },
    titleGenerator: (text) => `Conversation: ${text}`,
    beforeSend({ payload }) {
      const attachments = payload.externalPayloads?.find((entry) => entry.source === 'attachments')?.payload
      sentAttachmentNames.value = Array.isArray(attachments) ? attachments.map((file) => String(file.name)) : []
      return 'continue'
    },
  })

  return { runtime, requestCount, toolCalls, appliedSkill, selectedSkills, releaseChunk, sentAttachmentNames, skill }
}
