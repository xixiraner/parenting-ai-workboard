import { useState } from 'react'
import { RefreshCw, CheckCircle2, Star, ArrowRight, Loader2, Target } from 'lucide-react'
import { useAppStore } from '@/store/useStore'
import { createAIService } from '@/lib/ai'
import { mockViralVideos, formatNumber, getPlatformIcon, getPlatformName } from '@/lib/templates/viral-templates'
import VideoDetailModal from '@/components/viral/VideoDetailModal'
import type { ViralVideo } from '@/types'

export default function RemixJudge() {
  const { viralVideos, remixAnalyses, aiSettings } = useAppStore()
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null)
  const [detailVideo, setDetailVideo] = useState<ViralVideo | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [currentAnalysis, setCurrentAnalysis] = useState<string | null>(null)

  const displayVideos = viralVideos.length > 0 ? viralVideos : mockViralVideos
  const remixableVideos = displayVideos.filter(v => v.remixable)

  const handleAnalyze = async (videoId: string) => {
    setSelectedVideoId(videoId)
    setAnalyzing(true)

    const video = remixableVideos.find(v => v.id === videoId)
    if (!video) { setAnalyzing(false); return }

    try {
      const ai = createAIService(aiSettings)
      const result = await ai.generate(
        '请对这个爆款视频进行二创可行性分析。包括：可行性评分(0-100)、可行性等级(easy/medium/hard/not-recommended)、内容类型、版权风险等级(low/medium/high)、2-3个二创方向建议（每个包含标题、描述、钩子示例、难度）、难度说明、预估制作时间。请详细回复。',
        `视频标题：${video.title}\n描述：${video.description}\n标签：${video.tags.join(',')}\n平台：${video.platform}\n点赞：${video.likes}`
      )
      setCurrentAnalysis(result)
    } catch {
      setCurrentAnalysis('分析失败，请重试或检查AI设置')
    }

    setAnalyzing(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <RefreshCw className="w-6 h-6 text-accent" />
          二创可行性判断
        </h2>
        <p className="text-sm text-text-secondary mt-1">AI分析哪些爆款视频适合二创，给出改编方案</p>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-semibold text-text-primary">选择要分析的视频</h3>
        <div className="space-y-2">
          {remixableVideos.map((video) => {
            const existing = remixAnalyses.find(a => a.videoId === video.id)
            return (
              <div key={video.id} className="flex items-center gap-2">
                <button
                  onClick={() => handleAnalyze(video.id)}
                  className={`flex-1 text-left rounded-xl bg-bg-card border transition-all p-3 md:p-4 ${
                    selectedVideoId === video.id
                      ? 'border-accent/50 bg-accent-bg/30'
                      : 'border-border-primary hover:border-border-secondary hover:bg-bg-hover/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-text-secondary">
                          {getPlatformIcon(video.platform)} {getPlatformName(video.platform)}
                        </span>
                        {existing && (
                          <span className="text-xs text-success flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> 已分析
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-text-primary line-clamp-1">{video.title}</h4>
                      <p className="text-xs text-text-muted mt-0.5 line-clamp-1">{video.description}</p>
                    </div>
                    <div className="ml-2 flex items-center gap-1 text-sm text-warning">
                      <Star className="w-4 h-4" />
                      <span className="text-xs">{formatNumber(video.likes)}</span>
                    </div>
                  </div>
                </button>
                {/* 查看详情按钮 */}
                <button
                  onClick={() => setDetailVideo(video)}
                  className="w-9 h-9 rounded-lg bg-bg-tertiary hover:bg-bg-hover border border-border-primary flex items-center justify-center text-text-muted hover:text-accent transition-all"
                  title="查看详情和复制链接"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {analyzing && (
        <div className="rounded-xl bg-bg-card border border-accent/30 p-8 text-center">
          <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
          <p className="text-text-secondary">AI 正在分析二创可行性...</p>
        </div>
      )}

      {currentAnalysis && !analyzing && (
        <div className="rounded-xl bg-bg-card border border-accent/30 p-4 md:p-6">
          <div className="flex items-center gap-2 mb-4">
            <RefreshCw className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-bold text-text-primary">二创分析结果</h3>
          </div>
          <div className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">
            {currentAnalysis}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setCurrentAnalysis(null)}
              className="px-4 py-2 rounded-xl bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border-secondary transition-all text-sm"
            >
              关闭分析
            </button>
            <button
              onClick={() => {
                const video = remixableVideos.find(v => v.id === selectedVideoId)
                if (video) {
                  const { addDailyAction } = useAppStore.getState()
                  addDailyAction({
                    id: `action_${Date.now()}`,
                    title: `开始二创：${video.title}`,
                    description: '根据AI分析结果，选择一个二创方向开始制作',
                    priority: 'high',
                    status: 'todo',
                    estimatedMinutes: 60,
                    sourceModule: 'remix',
                    createdAt: Date.now(),
                  })
                }
              }}
              className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white transition-all text-sm flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              加入今日行动
            </button>
            {selectedVideoId && (
              <button
                onClick={() => {
                  const video = remixableVideos.find(v => v.id === selectedVideoId)
                  if (video) setDetailVideo(video)
                }}
                className="px-4 py-2 rounded-xl bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border-secondary transition-all text-sm flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                查看原视频链接
              </button>
            )}
          </div>
        </div>
      )}

      {/* 视频详情弹窗 */}
      <VideoDetailModal video={detailVideo} onClose={() => setDetailVideo(null)} />
    </div>
  )
}
