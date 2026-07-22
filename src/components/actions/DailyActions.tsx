import { useState } from 'react'
import { Target, Plus, CheckCircle2, Circle, Loader2, ArrowRight, Clock, Trash2, Star } from 'lucide-react'
import { useAppStore } from '@/store/useStore'
import { createAIService } from '@/lib/ai'

export default function DailyActions() {
  const { dailyActions, addDailyAction, updateActionStatus, removeAction, aiSettings } = useAppStore()
  const [aiGenerating, setAiGenerating] = useState(false)
  const [aiContent, setAiContent] = useState<string | null>(null)
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newMinutes, setNewMinutes] = useState(15)

  const todoActions = dailyActions.filter(a => a.status === 'todo')
  const doingActions = dailyActions.filter(a => a.status === 'doing')
  const doneActions = dailyActions.filter(a => a.status === 'done')

  const totalMinutes = dailyActions.reduce((sum, a) => sum + a.estimatedMinutes, 0)
  const doneMinutes = doneActions.reduce((sum, a) => sum + a.estimatedMinutes, 0)

  const handleAIGenerate = async () => {
    setAiGenerating(true)
    try {
      const ai = createAIService(aiSettings)
      const result = await ai.generate(
        '请为育儿赛道自媒体创作者生成今日行动清单。包含3件小事，每件标注预估时间。重点关注：选题方向、内容制作、粉丝互动。要非常具体可执行。',
        '赛道：育儿知识/育儿日常，今天是第1天起步'
      )
      setAiContent(result)
    } catch {
      setAiContent('生成失败，请重试或检查AI设置')
    }
    setAiGenerating(false)
  }

  const handleAddManual = () => {
    if (!newTitle.trim()) return
    addDailyAction({
      id: `action_${Date.now()}`,
      title: newTitle,
      description: newDesc,
      priority: 'medium',
      status: 'todo',
      estimatedMinutes: newMinutes,
      sourceModule: 'manual',
      createdAt: Date.now(),
    })
    setNewTitle('')
    setNewDesc('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Target className="w-6 h-6 text-warning" />
          每日行动清单
        </h2>
        <p className="text-sm text-text-secondary mt-1">把想法拆成今天就能做的3件小事</p>
      </div>

      {/* Progress Overview */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">今日进度</span>
          <span className="text-sm font-bold text-warning">{doneActions.length}/{dailyActions.length} 已完成</span>
        </div>
        <div className="w-full bg-bg-tertiary rounded-full h-3">
          <div className="bg-gradient-to-r from-warning to-success h-3 rounded-full transition-all duration-500" 
            style={{ width: `${dailyActions.length > 0 ? (doneActions.length / dailyActions.length) * 100 : 0}%` }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-text-muted">
          <span>预估 {totalMinutes} 分钟 · 已投入 {doneMinutes} 分钟</span>
          <span>{doneActions.length === dailyActions.length && dailyActions.length > 0 ? '🎉 全部完成！' : '继续加油！'}</span>
        </div>
      </div>

      {/* AI Generate */}
      <button
        onClick={handleAIGenerate}
        disabled={aiGenerating}
        className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-xl bg-gradient-to-r from-warning-bg to-accent-bg border border-warning/30 text-warning hover:from-warning/20 hover:to-accent/20 transition-all disabled:opacity-50"
      >
        {aiGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Star className="w-5 h-5" />}
        {aiGenerating ? 'AI生成行动清单中...' : '✨ AI帮我生成今日行动'}
      </button>

      {aiContent && !aiGenerating && (
        <div className="rounded-xl bg-bg-card border border-warning/30 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-warning" />
            <h3 className="text-lg font-bold text-text-primary">AI 生成的行动清单</h3>
          </div>
          <div className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">{aiContent}</div>
          <button
            onClick={() => {
              // Parse AI content and add as actions
              const lines = aiContent.split('\n').filter(l => l.trim())
              let count = 0
              for (const line of lines) {
                const match = line.match(/[①②③1️⃣2️⃣3️⃣1\.2\.3\.]\s*\*?\*?(.+?)\*?\*?\s*[（(]/)
                if (match && count < 3) {
                  addDailyAction({
                    id: `action_ai_${Date.now()}_${count}`,
                    title: match[1].trim(),
                    description: line.substring(match.index || 0),
                    priority: count === 0 ? 'high' : 'medium',
                    status: 'todo',
                    estimatedMinutes: 15 + count * 10,
                    sourceModule: 'ai',
                    createdAt: Date.now(),
                  })
                  count++
                }
              }
              // If parsing failed, add one generic action
              if (count === 0) {
                addDailyAction({
                  id: `action_ai_${Date.now()}`,
                  title: '完成AI推荐的行动',
                  description: aiContent,
                  priority: 'high',
                  status: 'todo',
                  estimatedMinutes: 30,
                  sourceModule: 'ai',
                  createdAt: Date.now(),
                })
              }
              setAiContent(null)
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-warning-bg border border-warning/30 text-warning hover:bg-warning/20 transition-all text-sm flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            加入到我的行动清单
          </button>
        </div>
      )}

      {/* Add Manual Action */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-4">
        <h3 className="text-sm font-semibold text-text-primary mb-3">手动添加行动</h3>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="行动名称，如：找3个育儿爆款视频"
          className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none mb-2"
        />
        <input
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          placeholder="具体描述（可选）"
          className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none mb-2"
        />
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-text-muted" />
            <input
              type="number"
              value={newMinutes}
              onChange={(e) => setNewMinutes(Number(e.target.value))}
              className="w-20 bg-bg-tertiary border border-border-primary rounded-xl px-3 py-2 text-sm text-text-primary focus:border-accent focus:outline-none"
            />
            <span className="text-xs text-text-muted">分钟</span>
          </div>
          <button
            onClick={handleAddManual}
            className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white transition-all text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加
          </button>
        </div>
      </div>

      {/* Action Lists */}
      {doingActions.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-info flex items-center gap-2">
            <Circle className="w-4 h-4 fill-info" /> 进行中
          </h3>
          {doingActions.map(action => (
            <ActionCard key={action.id} action={action} onStatus={updateActionStatus} onRemove={removeAction} />
          ))}
        </div>
      )}

      {todoActions.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-warning flex items-center gap-2">
            <Circle className="w-4 h-4" /> 待开始 ({todoActions.length})
          </h3>
          {todoActions.map(action => (
            <ActionCard key={action.id} action={action} onStatus={updateActionStatus} onRemove={removeAction} />
          ))}
        </div>
      )}

      {doneActions.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-success flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> 已完成 ({doneActions.length})
          </h3>
          {doneActions.map(action => (
            <ActionCard key={action.id} action={action} onStatus={updateActionStatus} onRemove={removeAction} />
          ))}
        </div>
      )}

      {dailyActions.length === 0 && (
        <div className="text-center py-12 text-text-muted">
          <Target className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>还没有行动项</p>
          <p className="text-sm mt-2">点击上方按钮，AI帮你生成今日行动清单</p>
        </div>
      )}
    </div>
  )
}

function ActionCard({ action, onStatus, onRemove }: { 
  action: any
  onStatus: (id: string, status: 'todo' | 'doing' | 'done') => void
  onRemove: (id: string) => void
}) {
  const priorityColors: Record<string, string> = {
    high: 'text-danger bg-danger-bg',
    medium: 'text-warning bg-warning-bg',
    low: 'text-text-muted bg-bg-tertiary',
  }

  return (
    <div className={`rounded-xl bg-bg-card border p-3 flex items-center gap-3 transition-all ${
      action.status === 'done' ? 'border-success/30 opacity-70' : 'border-border-primary'
    }`}>
      {/* Status Toggle */}
      <button
        onClick={() => {
          if (action.status === 'todo') onStatus(action.id, 'doing')
          else if (action.status === 'doing') onStatus(action.id, 'done')
          else onStatus(action.id, 'todo')
        }}
        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
          action.status === 'todo' ? 'bg-bg-tertiary border border-border-primary text-text-muted hover:text-warning'
          : action.status === 'doing' ? 'bg-info-bg border border-info/30 text-info'
          : 'bg-success-bg border border-success/30 text-success'
        }`}
      >
        {action.status === 'todo' ? <Circle className="w-5 h-5" />
        : action.status === 'doing' ? <Loader2 className="w-4 h-4" />
        : <CheckCircle2 className="w-5 h-5" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${action.status === 'done' ? 'text-text-muted line-through' : 'text-text-primary'}`}>
          {action.title}
        </p>
        {action.description && (
          <p className="text-xs text-text-muted line-clamp-1 mt-0.5">{action.description}</p>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-2">
        <span className={`text-xs px-2 py-0.5 rounded-md ${priorityColors[action.priority]}`}>
          {action.priority === 'high' ? '🔴 紧急' : action.priority === 'medium' ? '🟡 普通' : '🟢 低'}
        </span>
        <span className="text-xs text-text-muted flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {action.estimatedMinutes}min
        </span>
      </div>

      {/* Remove */}
      <button
        onClick={() => onRemove(action.id)}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-text-muted hover:text-danger hover:bg-danger-bg transition-all"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
