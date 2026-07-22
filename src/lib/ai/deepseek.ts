import type { AIService, AIConfig } from './types'

export class DeepSeekAIService implements AIService {
  private config: AIConfig

  constructor(config: AIConfig) {
    this.config = config
  }

  async generate(prompt: string, context?: string): Promise<string> {
    const fullPrompt = context ? `${prompt}\n\n上下文信息：${context}` : prompt
    
    const response = await fetch(`${this.config.baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.config.model || 'deepseek-chat',
        messages: [
          { role: 'system', content: '你是一个专业的育儿赛道AI工作助手，帮助自媒体创作者选题、分析爆款、评估二创可行性、学习英语、发现电商选品机会、制定行动计划。请用简洁实用的中文回复。' },
          { role: 'user', content: fullPrompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices?.[0]?.message?.content || 'AI 生成失败，请检查设置'
  }

  async generateStructured<T>(prompt: string, context?: string): Promise<T> {
    const text = await this.generate(prompt + '\n\n请用JSON格式回复。', context)
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) return JSON.parse(jsonMatch[0]) as T
    } catch { /* fall through */ }
    return text as unknown as T
  }
}
