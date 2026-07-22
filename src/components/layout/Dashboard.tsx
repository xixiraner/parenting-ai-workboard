import { Link } from 'react-router-dom'
import { Flame, RefreshCw, BookOpen, ShoppingBag, Target, Sparkles, ArrowRight } from 'lucide-react'
import { useAppStore } from '@/store/useStore'

const modules = [
  {
    path: '/viral',
    icon: Flame,
    title: '爆款追踪',
    desc: '自动追踪抖音/小红书育儿赛道爆款视频',
    bgColor: 'bg-warning-bg',
    borderColor: 'border-warning/30',
  },
  {
    path: '/remix',
    icon: RefreshCw,
    title: '二创判断',
    desc: 'AI判断哪些视频可以二创，给出改编方案',
    bgColor: 'bg-accent-bg',
    borderColor: 'border-accent/30',
  },
  {
    path: '/english',
    icon: BookOpen,
    title: '英语学习',
    desc: '零基础育儿英语，每日单词和情景对话',
    bgColor: 'bg-info-bg',
    borderColor: 'border-info/30',
  },
  {
    path: '/ecommerce',
    icon: ShoppingBag,
    title: '选品灵感',
    desc: '从爆款中发现带货和选品机会',
    bgColor: 'bg-success-bg',
    borderColor: 'border-success/30',
  },
  {
    path: '/actions',
    icon: Target,
    title: '每日行动',
    desc: '把想法拆成今天就能做的3件小事',
    bgColor: 'bg-warning-bg',
    borderColor: 'border-warning/30',
  },
]

export default function Dashboard() {
  const { viralVideos, learnedWordIds, dailyActions, aiSettings } = useAppStore()

  const todoActions = dailyActions.filter(a => a.status === 'todo').length
  const doneActions = dailyActions.filter(a => a.status === 'done').length
  const learnedWords = learnedWordIds.length

  return (
    <div className="space-y-5 md:space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-accent/20 via-bg-card to-info-bg border border-border-primary p-4 md:p-8">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-accent" />
            <h2 className="text-lg md:text-2xl font-bold text-text-primary">育儿赛道 AI 工作台</h2>
          </div>
          <p className="text-text-secondary text-sm md:text-base lg:text-lg">
            只会空想但行动力为0？你的时代来了。<br className="hidden md:block" />
            AI帮你从<strong className="text-accent">想法</strong>走到<strong className="text-success">行动</strong>。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-6">
            <Link to="/actions" className="inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium transition-all text-sm md:text-base">
              <Target className="w-4 h-4" />
              开始今天的行动
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/viral" className="inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-xl bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border-secondary font-medium transition-all text-sm md:text-base">
              <Flame className="w-4 h-4" />
              查看爆款视频
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <div className="rounded-xl bg-bg-card border border-border-primary p-3 md:p-4 text-center">
          <p className="text-text-muted text-[10px] md:text-xs mb-1 whitespace-nowrap">追踪爆款</p>
          <p className="text-xl md:text-2xl font-bold text-text-primary">{viralVideos.length}</p>
          <p className="text-[10px] md:text-xs text-text-muted whitespace-nowrap">育儿视频</p>
        </div>
        <div className="rounded-xl bg-bg-card border border-border-primary p-3 md:p-4 text-center">
          <p className="text-text-muted text-[10px] md:text-xs mb-1 whitespace-nowrap">已学单词</p>
          <p className="text-xl md:text-2xl font-bold text-info">{learnedWords}</p>
          <p className="text-[10px] md:text-xs text-text-muted whitespace-nowrap">英语词汇</p>
        </div>
        <div className="rounded-xl bg-bg-card border border-border-primary p-3 md:p-4 text-center">
          <p className="text-text-muted text-[10px] md:text-xs mb-1 whitespace-nowrap">行动进度</p>
          <p className="text-xl md:text-2xl font-bold text-success">{doneActions}/{todoActions + doneActions}</p>
          <p className="text-[10px] md:text-xs text-text-muted whitespace-nowrap">已完成</p>
        </div>
      </div>

      {/* Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {modules.map((mod) => (
          <Link
            key={mod.path}
            to={mod.path}
            className="group rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary p-4 md:p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
          >
            <div className={`w-9 h-9 md:w-10 md:h-10 rounded-xl ${mod.bgColor} border ${mod.borderColor} flex items-center justify-center mb-3 md:mb-4`}>
              <mod.icon className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-text-primary mb-1 md:mb-2">{mod.title}</h3>
            <p className="text-xs md:text-sm text-text-secondary">{mod.desc}</p>
            <div className="flex items-center gap-1 mt-3 md:mt-4 text-xs text-accent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight className="w-3 h-3" />
              进入模块
            </div>
          </Link>
        ))}
      </div>

      {/* AI Provider indicator */}
      <div className="text-center text-[10px] md:text-xs text-text-muted pt-2 md:pt-4">
        当前AI引擎：{aiSettings.provider === 'mock' ? '🤖 Mock AI（内置模板）' : `⚡ ${aiSettings.provider}（真实AI）`}
        · <Link to="/settings" className="text-accent hover:underline">切换设置</Link>
      </div>
    </div>
  )
}
