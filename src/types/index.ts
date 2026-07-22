// 想法/选题
export interface Idea {
  id: string
  title: string
  description: string
  tags: string[]
  category: 'general' | 'creator'
  status: 'inbox' | 'planned' | 'executing' | 'done'
  createdAt: number
}

// 爆款视频数据
export interface ViralVideo {
  id: string
  title: string
  description: string
  platform: 'douyin' | 'xiaohongshu' | 'bilibili' | 'kuaishou'
  category: string
  likes: number
  comments: number
  shares: number
  views: number
  author: string
  coverUrl: string
  videoUrl: string
  createdAt: string
  tags: string[]
  remixable: boolean
}

// 二创分析
export interface RemixAnalysis {
  id: string
  videoId: string
  videoTitle: string
  feasibilityScore: number // 0-100
  feasibilityLevel: 'easy' | 'medium' | 'hard' | 'not-recommended'
  contentType: string
  copyrightRisk: 'low' | 'medium' | 'high'
  remixDirections: RemixDirection[]
  difficultyNote: string
  estimatedTime: string
}

export interface RemixDirection {
  title: string
  description: string
  exampleHook: string
  difficulty: 'easy' | 'medium' | 'hard'
}

// 英语学习
export interface EnglishWord {
  id: string
  word: string
  phonetic: string
  meaning: string
  example: string
  exampleTranslation: string
  category: string
  difficulty: 'beginner' | 'elementary' | 'intermediate'
}

export interface EnglishLesson {
  id: string
  title: string
  type: 'vocabulary' | 'dialogue' | 'grammar' | 'reading'
  content: string
  translation: string
  difficulty: 'beginner' | 'elementary' | 'intermediate'
  completed: boolean
}

// 电商选品
export interface ProductIdea {
  id: string
  title: string
  description: string
  sourceVideoId: string
  keywords: string[]
  targetAudience: string
  priceRange: string
  sellingPoints: string[]
  platform: string
  competitionLevel: 'low' | 'medium' | 'high'
  estimatedMargin: string
}

// 每日行动
export interface DailyAction {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  status: 'todo' | 'doing' | 'done'
  estimatedMinutes: number
  sourceModule: string
  createdAt: number
  completedAt?: number
}

// AI 设置
export interface AISettings {
  provider: 'mock' | 'openai' | 'deepseek'
  apiKey: string
  model: string
  baseUrl: string
}
