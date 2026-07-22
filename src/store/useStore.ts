import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ViralVideo, RemixAnalysis, EnglishWord, EnglishLesson, ProductIdea, DailyAction, AISettings, Idea } from '@/types'

interface AppState {
  // 想法
  ideas: Idea[]
  addIdea: (idea: Idea) => void
  removeIdea: (id: string) => void
  updateIdea: (id: string, updates: Partial<Idea>) => void

  // 爆款视频
  viralVideos: ViralVideo[]
  setViralVideos: (videos: ViralVideo[]) => void
  selectedCategory: string
  setSelectedCategory: (cat: string) => void
  lastRefreshTime: number
  setLastRefreshTime: (t: number) => void

  // 二创分析
  remixAnalyses: RemixAnalysis[]
  addRemixAnalysis: (analysis: RemixAnalysis) => void

  // 英语学习
  englishWords: EnglishWord[]
  setEnglishWords: (words: EnglishWord[]) => void
  englishLessons: EnglishLesson[]
  setEnglishLessons: (lessons: EnglishLesson[]) => void
  learnedWordIds: string[]
  markWordLearned: (id: string) => void
  completedLessonIds: string[]
  markLessonCompleted: (id: string) => void

  // 电商选品
  productIdeas: ProductIdea[]
  addProductIdea: (idea: ProductIdea) => void

  // 每日行动
  dailyActions: DailyAction[]
  addDailyAction: (action: DailyAction) => void
  updateActionStatus: (id: string, status: DailyAction['status']) => void
  removeAction: (id: string) => void

  // AI 设置
  aiSettings: AISettings
  updateAISettings: (settings: Partial<AISettings>) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // 想法
      ideas: [],
      addIdea: (idea) => set((s) => ({ ideas: [...s.ideas, idea] })),
      removeIdea: (id) => set((s) => ({ ideas: s.ideas.filter((i) => i.id !== id) })),
      updateIdea: (id, updates) => set((s) => ({
        ideas: s.ideas.map((i) => i.id === id ? { ...i, ...updates } : i)
      })),

      // 爆款视频
      viralVideos: [],
      setViralVideos: (videos) => set({ viralVideos: videos }),
      selectedCategory: '育儿知识',
      setSelectedCategory: (cat) => set({ selectedCategory: cat }),
      lastRefreshTime: 0,
      setLastRefreshTime: (t) => set({ lastRefreshTime: t }),

      // 二创分析
      remixAnalyses: [],
      addRemixAnalysis: (analysis) => set((s) => ({
        remixAnalyses: [...s.remixAnalyses, analysis]
      })),

      // 英语学习
      englishWords: [],
      setEnglishWords: (words) => set({ englishWords: words }),
      englishLessons: [],
      setEnglishLessons: (lessons) => set({ englishLessons: lessons }),
      learnedWordIds: [],
      markWordLearned: (id) => set((s) => ({
        learnedWordIds: [...s.learnedWordIds, id]
      })),
      completedLessonIds: [],
      markLessonCompleted: (id) => set((s) => ({
        completedLessonIds: [...s.completedLessonIds, id]
      })),

      // 电商选品
      productIdeas: [],
      addProductIdea: (idea) => set((s) => ({
        productIdeas: [...s.productIdeas, idea]
      })),

      // 每日行动
      dailyActions: [],
      addDailyAction: (action) => set((s) => ({
        dailyActions: [...s.dailyActions, action]
      })),
      updateActionStatus: (id, status) => set((s) => ({
        dailyActions: s.dailyActions.map((a) =>
          a.id === id ? { ...a, status, completedAt: status === 'done' ? Date.now() : undefined } : a
        )
      })),
      removeAction: (id) => set((s) => ({
        dailyActions: s.dailyActions.filter((a) => a.id !== id)
      })),

      // AI 设置
      aiSettings: {
        provider: 'mock',
        apiKey: '',
        model: 'deepseek-chat',
        baseUrl: 'https://api.deepseek.com',
      },
      updateAISettings: (updates) => set((s) => ({
        aiSettings: { ...s.aiSettings, ...updates }
      })),
    }),
    {
      name: 'action-board-storage',
    }
  )
)
