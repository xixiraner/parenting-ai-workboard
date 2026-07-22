import { useState } from 'react'
import { ShoppingBag, Star, ArrowRight, Loader2, TrendingUp, Users, DollarSign } from 'lucide-react'
import { useAppStore } from '@/store/useStore'
import { createAIService } from '@/lib/ai'

export default function EcommerceIdeas() {
  const { productIdeas, addProductIdea, aiSettings } = useAppStore()
  const [aiGenerating, setAiGenerating] = useState(false)
  const [aiContent, setAiContent] = useState<string | null>(null)

  const handleAIGenerate = async () => {
    setAiGenerating(true)
    try {
      const ai = createAIService(aiSettings)
      const result = await ai.generate(
        '请从育儿赛道爆款内容中提取5个电商选品机会。每个选品包含：产品名称、目标人群、核心卖点（3个）、价格区间、竞争程度(low/medium/high)、预估利润率、推荐带货平台、关键词列表。请详细回复。',
        '赛道方向：育儿知识、育儿日常、宝宝辅食、亲子互动、新手妈妈'
      )
      setAiContent(result)
    } catch {
      setAiContent('生成失败，请重试或检查AI设置')
    }
    setAiGenerating(false)
  }

  const competitionColors: Record<string, string> = {
    low: 'text-success bg-success-bg border-success/30',
    medium: 'text-warning bg-warning-bg border-warning/30',
    high: 'text-danger bg-danger-bg border-danger/30',
  }

  const competitionLabels: Record<string, string> = {
    low: '🟢 低竞争',
    medium: '🟡 中等竞争',
    high: '🔴 高竞争',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-success" />
          选品灵感
        </h2>
        <p className="text-sm text-text-secondary mt-1">从育儿爆款中发现带货和选品机会</p>
      </div>

      {/* AI Generate Button */}
      <button
        onClick={handleAIGenerate}
        disabled={aiGenerating}
        className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-xl bg-gradient-to-r from-success-bg to-info-bg border border-success/30 text-success hover:from-success/20 hover:to-info/20 transition-all disabled:opacity-50"
      >
        {aiGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Star className="w-5 h-5" />}
        {aiGenerating ? 'AI分析选品机会中...' : 'AI分析选品机会'}
      </button>

      {/* Saved Ideas */}
      {productIdeas.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-text-primary">已保存的选品想法</h3>
          {productIdeas.map(idea => (
            <div key={idea.id} className="rounded-xl bg-bg-card border border-border-primary p-4">
              <h4 className="text-base font-semibold text-text-primary">{idea.title}</h4>
              <p className="text-sm text-text-secondary mt-1">{idea.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {idea.keywords.map(kw => (
                  <span key={kw} className="text-xs bg-bg-tertiary px-2 py-0.5 rounded-md text-text-muted">#{kw}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Content */}
      {aiContent && !aiGenerating && (
        <div className="rounded-xl bg-bg-card border border-success/30 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-success" />
            <h3 className="text-lg font-bold text-text-primary">AI 选品分析</h3>
          </div>
          <div className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
            {aiContent}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                addProductIdea({
                  id: `product_${Date.now()}`,
                  title: 'AI推荐选品（查看详情）',
                  description: aiContent.substring(0, 200),
                  sourceVideoId: '',
                  keywords: ['AI推荐', '育儿赛道'],
                  targetAudience: '新手妈妈',
                  priceRange: '¥49-199',
                  sellingPoints: [],
                  platform: '抖音电商',
                  competitionLevel: 'medium',
                  estimatedMargin: '40-60%',
                })
              }}
              className="px-4 py-2 rounded-xl bg-success-bg border border-success/30 text-success hover:bg-success/20 transition-all text-sm flex items-center gap-2"
            >
              <Star className="w-4 h-4" />
              保存选品想法
            </button>
            <button
              onClick={() => {
                const { addDailyAction } = useAppStore.getState()
                addDailyAction({
                  id: `action_${Date.now()}`,
                  title: '调研选品机会',
                  description: '查看AI选品分析，选择1个产品开始调研',
                  priority: 'medium',
                  status: 'todo',
                  estimatedMinutes: 30,
                  sourceModule: 'ecommerce',
                  createdAt: Date.now(),
                })
              }}
              className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white transition-all text-sm flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4" />
              加入今日行动
            </button>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-5">
        <h3 className="text-base font-semibold text-text-primary mb-3">💡 选品小贴士</h3>
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-success mt-0.5" />
            <span className="text-text-secondary">从爆款视频评论区找需求——用户在问"这个在哪买"就是机会</span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <Users className="w-4 h-4 text-info mt-0.5" />
            <span className="text-text-secondary">新手妈妈群体消费意愿强，愿意为宝宝买"安全感"</span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <DollarSign className="w-4 h-4 text-warning mt-0.5" />
            <span className="text-text-secondary">育儿赛道客单价低但复购率高，选品重在"高频刚需"</span>
          </div>
        </div>
      </div>
    </div>
  )
}
