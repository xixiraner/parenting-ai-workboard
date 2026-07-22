export interface AIService {
  generate(prompt: string, context?: string): Promise<string>
  generateStructured<T>(prompt: string, context?: string): Promise<T>
}

// AI 接口定义
export interface AIConfig {
  provider: 'mock' | 'openai' | 'deepseek'
  apiKey: string
  model: string
  baseUrl: string
}
