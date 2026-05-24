import type { ModelMessage, LanguageModel } from 'ai'

export function addCacheControlToMessages(
  messages: ModelMessage[],
  model: LanguageModel
): ModelMessage[] {
  if (messages.length === 0) return messages

  const isAnthropic =
    typeof model === 'string'
      ? model.includes('anthropic') || model.includes('claude')
      : model.provider.includes('anthropic') || model.modelId.includes('claude')

  if (!isAnthropic) return messages

  // Add cache control to the last message only
  // This tells Anthropic to cache everything up to
  // and including this point
  return messages.map((message, index) => {
    if (index !== messages.length - 1) return message
    return {
      ...message,
      providerOptions: {
        anthropic: { cacheControl: { type: 'ephemeral' } },
      },
    }
  })
}
