import { useState } from 'react'
import { Flame, RefreshCw, Eye, Heart, MessageCircle, Share2, Filter, TrendingUp } from 'lucide-react'
import { useAppStore } from '@/store/useStore'
import { mockViralVideos, viralVideoCategories, formatNumber, getPlatformIcon, getPlatformName } from '@/lib/templates/viral-templates'
import type { ViralVideo } from '@/types'
import { createAIService } from '@/lib/ai'
import VideoDetailModal from './VideoDetailModal'

export default function ViralTracker() {
  const { viralVideos, setViralVideos, selectedCategory, setSelectedCategory, lastRefreshTime, setLastRefreshTime, aiSettings } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [sortBy, setSortBy] = useState<'likes' | 'views' | 'comments'>('likes')
  const [selectedVideo, setSelectedVideo] = useState<ViralVideo | null>(null)

  const handleRefresh = async () => {
    setLoading(true)
    if (aiSettings.provider !== 'mock') {
      try {
        const ai = createAIService(aiSettings)
        const result = await ai.generate('请生成10条育儿赛道当前最热门的短视频内容数据，包括标题、平台、点赞数、评论数等。用JSON数组格式返回。', `赛道方向：${selectedCategory}`)
        const jsonMatch = result.match(/\[[\s\S]*\]/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          if (Array.isArray(parsed) && parsed.length > 0) {
            setViralVideos(parsed.map((v: any, i: number) => ({
              id: `ai_${i}_${Date.now()}`,
              title: v.title || v.标题 || `育儿热门${i+1}`,
              description: v.description || v.描述 || '',
              platform: v.platform || 'douyin',
              category: selectedCategory,
              likes: v.likes || v.点赞 || Math.floor(Math.random() * 800000 + 100000),
              comments: v.comments || v.评论 || Math.floor(Math.random() * 50000 + 5000),
              shares: v.shares || v.分享 || Math.floor(Math.random() * 20000 + 1000),
              views: v.views || v.播放 || Math.floor(Math.random() * 5000000 + 500000),
              author: v.author || v.作者 || '育儿博主',
              coverUrl: '',
              videoUrl: '',
              createdAt: new Date().toISOString().split('T')[0],
              tags: v.tags || ['育儿', selectedCategory],
              remixable: true,
            })))
            setLastRefreshTime(Date.now())
          }
        }
      } catch (e) {
        console.error('AI refresh failed', e)
        setViralVideos(mockViralVideos)
      }
    } else {
      setViralVideos(mockViralVideos)
      setLastRefreshTime(Date.now())
    }
    setLoading(false)
  }

  const displayVideos: ViralVideo[] = viralVideos.length > 0 ? viralVideos : mockViralVideos
  const filteredVideos = displayVideos.filter(v => v.category === selectedCategory)
  const sortedVideos = [...filteredVideos].sort((a, b) => b[sortBy] - a[sortBy])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Flame className="w-6 h-6 text-warning" />
            爆款视频追踪
          </h2>
          <p className="text-sm text-text-secondary mt-1">育儿赛道热门内容实时追踪</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-tertiary hover:bg-bg-hover border border-border-secondary text-text-primary transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? '刷新中...' : '刷新数据'}
        </button>
      </div>

      {lastRefreshTime > 0 && (
        <p className="text-xs text-text-muted">
          上次刷新：{new Date(lastRefreshTime).toLocaleString('zh-CN')}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Filter className="w-4 h-4 text-text-muted mt-1" />
        {viralVideoCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-accent-bg text-accent border border-accent/30'
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover border border-border-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        {(['likes', 'views', 'comments'] as const).map(sort => (
          <button
            key={sort}
            onClick={() => setSortBy(sort)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs transition-all ${
              sortBy === sort
                ? 'bg-accent-bg text-accent border border-accent/30'
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover border border-border-primary'
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            {sort === 'likes' ? '按点赞' : sort === 'views' ? '按播放' : '按评论'}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {sortedVideos.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <Flame className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>该分类暂无数据</p>
          </div>
        ) : sortedVideos.map((video, index) => (
          <button
            key={video.id}
            onClick={() => setSelectedVideo(video)}
            className="w-full text-left rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary p-4 transition-all hover:bg-bg-hover/50"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-accent bg-accent-bg px-2 py-0.5 rounded-md">
                    #{index + 1}
                  </span>
                  <span className="text-xs text-text-secondary flex items-center gap-1">
                    {getPlatformIcon(video.platform)} {getPlatformName(video.platform)}
                  </span>
                  <span className="text-xs text-text-muted">{video.createdAt}</span>
                  {video.remixable && (
                    <span className="text-xs text-success bg-success-bg px-2 py-0.5 rounded-md border border-success/30">
                      可二创
                    </span>
                  )}
                </div>
                <h3 className="text-sm md:text-base font-semibold text-text-primary mb-1 line-clamp-2">{video.title}</h3>
                <p className="text-xs text-text-secondary line-clamp-1 hidden md:block">{video.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {video.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs text-text-muted bg-bg-tertiary px-2 py-0.5 rounded-md">#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="ml-3 flex flex-col gap-1.5 text-right">
                <div className="flex items-center gap-1 text-sm">
                  <Heart className="w-4 h-4 text-warning" />
                  <span className="text-text-primary font-semibold">{formatNumber(video.likes)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-text-muted">
                  <Eye className="w-3.5 h-3.5" />
                  {formatNumber(video.views)}
                </div>
              </div>
            </div>
            <div className="mt-2 text-xs text-text-muted flex items-center gap-1">
              👤 {video.author} · 点击查看详情
            </div>
          </button>
        ))}
      </div>

      {/* 视频详情弹窗 */}
      <VideoDetailModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div>
  )
}
