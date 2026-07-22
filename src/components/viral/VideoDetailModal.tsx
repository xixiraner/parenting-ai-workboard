import { useState } from 'react'
import { X, ExternalLink, Copy, CheckCircle2, Heart, Eye, MessageCircle, Share2, Star } from 'lucide-react'
import type { ViralVideo } from '@/types'
import { formatNumber, getPlatformIcon, getPlatformName } from '@/lib/templates/viral-templates'

interface VideoDetailModalProps {
  video: ViralVideo | null
  onClose: () => void
}

// 根据平台和视频ID生成对应的平台搜索链接
function getPlatformUrl(video: ViralVideo): string {
  const encodedTitle = encodeURIComponent(video.title)
  switch (video.platform) {
    case 'douyin':
      return `https://www.douyin.com/search/${encodedTitle}`
    case 'xiaohongshu':
      return `https://www.xiaohongshu.com/search_result/?keyword=${encodedTitle}`
    case 'bilibili':
      return `https://search.bilibili.com/all?keyword=${encodedTitle}`
    default:
      return video.videoUrl || ''
  }
}

// 复制给用户的文本（标题+搜索链接）
function getCopyText(video: ViralVideo): string {
  return `${video.title}\n去${getPlatformName(video.platform)}查看：${getPlatformUrl(video)}`
}

export default function VideoDetailModal({ video, onClose }: VideoDetailModalProps) {
  const [copied, setCopied] = useState(false)

  if (!video) return null

  const platformUrl = getPlatformUrl(video)

  const handleCopy = async () => {
    const copyText = getCopyText(video)
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = copyText
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // 构造抖音分享链接格式（在抖音APP中可直接打开）
  const douyinShareUrl = video.platform === 'douyin'
    ? `https://v.douyin.com/${video.id}/` 
    : platformUrl

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      {/* 详情面板 */}
      <div 
        className="relative w-full max-w-lg bg-bg-secondary rounded-2xl border border-border-secondary overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-bg-tertiary hover:bg-bg-hover flex items-center justify-center text-text-muted hover:text-text-primary transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* 平台标识 */}
        <div className="p-4 md:p-6 border-b border-border-primary">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-text-secondary flex items-center gap-1">
              {getPlatformIcon(video.platform)} {getPlatformName(video.platform)}
            </span>
            <span className="text-xs text-text-muted">{video.createdAt}</span>
            {video.remixable && (
              <span className="text-xs text-success bg-success-bg px-2 py-0.5 rounded-md">可二创</span>
            )}
          </div>
          <h2 className="text-lg md:text-xl font-bold text-text-primary pr-8">{video.title}</h2>
        </div>

        {/* 详细数据 */}
        <div className="p-4 md:p-6">
          <p className="text-sm text-text-secondary mb-4">{video.description}</p>
          
          {/* 数据网格 */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl bg-bg-card border border-border-primary p-3 flex items-center gap-2">
              <Heart className="w-4 h-4 text-warning" />
              <span className="text-sm text-text-secondary">点赞</span>
              <span className="text-sm font-bold text-text-primary ml-auto">{formatNumber(video.likes)}</span>
            </div>
            <div className="rounded-xl bg-bg-card border border-border-primary p-3 flex items-center gap-2">
              <Eye className="w-4 h-4 text-info" />
              <span className="text-sm text-text-secondary">播放</span>
              <span className="text-sm font-bold text-text-primary ml-auto">{formatNumber(video.views)}</span>
            </div>
            <div className="rounded-xl bg-bg-card border border-border-primary p-3 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-text-muted" />
              <span className="text-sm text-text-secondary">评论</span>
              <span className="text-sm font-bold text-text-primary ml-auto">{formatNumber(video.comments)}</span>
            </div>
            <div className="rounded-xl bg-bg-card border border-border-primary p-3 flex items-center gap-2">
              <Share2 className="w-4 h-4 text-text-muted" />
              <span className="text-sm text-text-secondary">转发</span>
              <span className="text-sm font-bold text-text-primary ml-auto">{formatNumber(video.shares)}</span>
            </div>
          </div>

          {/* 标签 */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {video.tags.map(tag => (
              <span key={tag} className="text-xs text-text-muted bg-bg-tertiary px-2.5 py-1 rounded-lg">#{tag}</span>
            ))}
          </div>

          {/* 作者 */}
          <p className="text-xs text-text-muted mb-4">👤 {video.author}</p>

          {/* 操作按钮 */}
          <div className="flex flex-col gap-2">
            {/* 复制链接 */}
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium transition-all"
            >
              {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制标题和链接' : '复制标题和链接'}
            </button>

            {/* 去原平台查看 */}
            <a
              href={platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border-secondary font-medium transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              去{getPlatformName(video.platform)}搜索该视频
            </a>

            {/* 提示 */}
            <p className="text-xs text-text-muted text-center pt-1">
              复制后打开{getPlatformName(video.platform)}APP，粘贴标题即可搜索原视频
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
