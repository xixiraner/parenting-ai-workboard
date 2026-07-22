import type { AIService, AIConfig } from './types'
import { MockAIService } from './mock'
import { DeepSeekAIService } from './deepseek'

export function createAIService(config: AIConfig): AIService {
  switch (config.provider) {
    case 'deepseek':
      if (!config.apiKey) return new MockAIService()
      return new DeepSeekAIService(config)
    case 'openai':
      if (!config.apiKey) return new MockAIService()
      return new DeepSeekAIService({ ...config, baseUrl: 'https://api.openai.com' })
    default:
      return new MockAIService()
  }
}
