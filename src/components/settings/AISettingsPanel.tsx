import { Settings, Eye, Save } from 'lucide-react'
import { useAppStore } from '@/store/useStore'

const providers = [
  { value: 'mock', label: '🤖 Mock AI（内置模板）', desc: '无需API Key，基于预设模板回复，适合体验功能' },
  { value: 'deepseek', label: '⚡ DeepSeek（推荐）', desc: '国内模型，中文能力强，成本低' },
  { value: 'openai', label: '🌐 OpenAI GPT', desc: '效果最佳，但成本较高，需要海外API' },
]

export default function AISettingsPanel() {
  const { aiSettings, updateAISettings } = useAppStore()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Settings className="w-6 h-6 text-accent" />
          AI 设置
        </h2>
        <p className="text-sm text-text-secondary mt-1">切换AI引擎，配置API Key</p>
      </div>

      {/* Provider Selection */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-5">
        <h3 className="text-base font-semibold text-text-primary mb-4">选择 AI 引擎</h3>
        <div className="space-y-3">
          {providers.map(p => (
            <button
              key={p.value}
              onClick={() => updateAISettings({ provider: p.value as any })}
              className={`w-full text-left rounded-xl p-4 transition-all ${
                aiSettings.provider === p.value
                  ? 'bg-accent-bg border border-accent/30'
                  : 'bg-bg-tertiary border border-border-primary hover:bg-bg-hover'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full border-2 ${
                  aiSettings.provider === p.value ? 'bg-accent border-accent' : 'bg-bg-tertiary border-border-secondary'
                }`} />
                <span className="font-semibold text-text-primary">{p.label}</span>
              </div>
              <p className="text-sm text-text-secondary mt-1 ml-5">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* API Configuration */}
      {aiSettings.provider !== 'mock' && (
        <div className="rounded-xl bg-bg-card border border-border-primary p-5">
          <h3 className="text-base font-semibold text-text-primary mb-4">API 配置</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-secondary block mb-2">API Key</label>
              <input
                type="password"
                value={aiSettings.apiKey}
                onChange={(e) => updateAISettings({ apiKey: e.target.value })}
                placeholder="sk-..."
                className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
              />
              <p className="text-xs text-text-muted mt-1">
                {aiSettings.provider === 'deepseek' ? '在 platform.deepseek.com 获取' : '在 platform.openai.com 获取'}
              </p>
            </div>

            <div>
              <label className="text-sm text-text-secondary block mb-2">模型</label>
              <select
                value={aiSettings.model}
                onChange={(e) => updateAISettings({ model: e.target.value })}
                className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
              >
                {aiSettings.provider === 'deepseek' ? (
                  <>
                    <option value="deepseek-chat">DeepSeek Chat（推荐）</option>
                    <option value="deepseek-reasoner">DeepSeek Reasoner（深度推理）</option>
                  </>
                ) : (
                  <>
                    <option value="gpt-4o-mini">GPT-4o Mini（低成本）</option>
                    <option value="gpt-4o">GPT-4o（推荐）</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="text-sm text-text-secondary block mb-2">API Base URL</label>
              <input
                value={aiSettings.baseUrl}
                onChange={(e) => updateAISettings({ baseUrl: e.target.value })}
                placeholder={aiSettings.provider === 'deepseek' ? 'https://api.deepseek.com' : 'https://api.openai.com'}
                className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Current Status */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-5">
        <h3 className="text-base font-semibold text-text-primary mb-3">当前状态</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-secondary">
              {aiSettings.provider === 'mock' ? '使用 Mock AI（内置模板，无需API Key）' : 
               `使用 ${aiSettings.provider} · 模型 ${aiSettings.model}`}
            </span>
          </div>
          {aiSettings.provider !== 'mock' && (
            <span className={`text-xs px-2 py-1 rounded-lg ${
              aiSettings.apiKey ? 'bg-success-bg text-success border border-success/30' : 'bg-danger-bg text-danger border border-danger/30'
            }`}>
              {aiSettings.apiKey ? '✅ API Key 已配置' : '⚠️ 未配置 API Key'}
            </span>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="rounded-xl bg-accent-bg border border-accent/20 p-4">
        <h4 className="text-sm font-semibold text-accent mb-2">💡 推荐配置</h4>
        <p className="text-xs text-text-secondary">
          建议先使用 Mock AI 体验所有功能，确认工作台好用后再切换到 DeepSeek。
          DeepSeek API 成本约 0.001元/次调用，非常适合日常使用。
        </p>
      </div>
    </div>
  )
}
