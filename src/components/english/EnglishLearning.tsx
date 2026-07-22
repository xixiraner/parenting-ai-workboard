import { useState, useEffect, useCallback } from 'react'
import { BookOpen, Star, CheckCircle2, Volume2, Loader2, GraduationCap, ChevronDown, ChevronUp, Play } from 'lucide-react'
import { useAppStore } from '@/store/useStore'
import { mockEnglishWords, mockEnglishLessons } from '@/lib/templates/english-templates'
import { createAIService } from '@/lib/ai'

type Difficulty = 'beginner' | 'elementary' | 'intermediate'

const difficultyConfig: Record<Difficulty, { label: string; icon: string; desc: string; color: string; bgColor: string }> = {
  beginner: { label: '入门级', icon: '🌱', desc: '最常用的育儿单词，先从这5个开始', color: 'text-success', bgColor: 'bg-success-bg border-success/30' },
  elementary: { label: '初级', icon: '🌿', desc: '更多育儿场景词汇和对话', color: 'text-info', bgColor: 'bg-info-bg border-info/30' },
  intermediate: { label: '中级', icon: '🌳', desc: '专业育儿术语和阅读理解', color: 'text-warning', bgColor: 'bg-warning-bg border-warning/30' },
}

// Web Speech API 语音播放
function speakEnglish(text: string) {
  if (!('speechSynthesis' in window)) return
  
  // 先取消正在播放的
  window.speechSynthesis.cancel()
  
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.8  // 稍慢一点，零基础友好
  utterance.pitch = 1.0
  
  // 尝试选择英语语音
  const voices = window.speechSynthesis.getVoices()
  const enVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'))
    || voices.find(v => v.lang.startsWith('en'))
  if (enVoice) utterance.voice = enVoice
  
  window.speechSynthesis.speak(utterance)
}

export default function EnglishLearning() {
  const { englishWords, setEnglishWords, englishLessons, setEnglishLessons, learnedWordIds, markWordLearned, completedLessonIds, markLessonCompleted, aiSettings } = useAppStore()

  const displayWords = englishWords.length > 0 ? englishWords : mockEnglishWords
  const displayLessons = englishLessons.length > 0 ? englishLessons : mockEnglishLessons

  const [activeTab, setActiveTab] = useState<'words' | 'lessons' | 'practice'>('words')
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('beginner')
  const [aiGenerating, setAiGenerating] = useState(false)
  const [aiContent, setAiContent] = useState<string | null>(null)
  const [practiceInput, setPracticeInput] = useState('')
  const [practiceResult, setPracticeResult] = useState<string | null>(null)
  const [expandedWord, setExpandedWord] = useState<string | null>(null)
  const [voicesLoaded, setVoicesLoaded] = useState(false)

  // 确保语音列表加载完成
  useEffect(() => {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        window.speechSynthesis.getVoices()
        setVoicesLoaded(true)
      }
      loadVoices()
      window.speechSynthesis.onvoiceschanged = loadVoices
    }
  }, [])

  // 按难度分阶
  const wordsByDifficulty: Record<Difficulty, typeof displayWords> = {
    beginner: displayWords.filter(w => w.difficulty === 'beginner'),
    elementary: displayWords.filter(w => w.difficulty === 'elementary'),
    intermediate: displayWords.filter(w => w.difficulty === 'intermediate'),
  }

  const lessonsByDifficulty: Record<Difficulty, typeof displayLessons> = {
    beginner: displayLessons.filter(l => l.difficulty === 'beginner'),
    elementary: displayLessons.filter(l => l.difficulty === 'elementary'),
    intermediate: displayLessons.filter(l => l.difficulty === 'intermediate'),
  }

  const currentWords = wordsByDifficulty[selectedDifficulty].filter(w => !learnedWordIds.includes(w.id))
  const currentLearned = wordsByDifficulty[selectedDifficulty].filter(w => learnedWordIds.includes(w.id))

  const totalWords = displayWords.length
  const progressPercent = totalWords > 0 ? Math.round((learnedWordIds.length / totalWords) * 100) : 0

  const handleAIGenerate = async () => {
    setAiGenerating(true)
    try {
      const ai = createAIService(aiSettings)
      const result = await ai.generate(
        `请为${selectedDifficulty === 'beginner' ? '零基础入门' : selectedDifficulty === 'elementary' ? '初级' : '中级'}水平的育儿工作者生成5个育儿场景常用英语单词和1个情景对话。每个单词包含：英文、音标、中文意思、例句、例句翻译。对话包含英文和中文翻译。`,
        `难度：${selectedDifficulty}，已学单词数量：${learnedWordIds.length}，请生成新的不同内容。`
      )
      setAiContent(result)
    } catch {
      setAiContent('生成失败，请重试或检查AI设置')
    }
    setAiGenerating(false)
  }

  const handlePractice = async () => {
    if (!practiceInput.trim()) return
    setAiGenerating(true)
    try {
      const ai = createAIService(aiSettings)
      const result = await ai.generate(
        '请检查以下育儿英语表达是否正确，并给出改进建议。如果用户表达的是中文，请帮助翻译成英语并朗读：',
        practiceInput
      )
      setPracticeResult(result)
    } catch {
      setPracticeResult('检查失败，请重试')
    }
    setAiGenerating(false)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-text-primary flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-info" />
          英语学习
        </h2>
        <p className="text-sm text-text-secondary mt-1">育儿场景英语，点击 🔊 听发音</p>
      </div>

      {/* Progress */}
      <div className="rounded-xl bg-bg-card border border-border-primary p-3 md:p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">学习进度</span>
          <span className="text-sm font-bold text-info">{learnedWordIds.length}/{totalWords}</span>
        </div>
        <div className="w-full bg-bg-tertiary rounded-full h-2.5">
          <div className="bg-gradient-to-r from-info to-accent h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="flex justify-between mt-1 text-[10px] md:text-xs text-text-muted">
          <span>{progressPercent}%</span>
          <span>{currentWords.length} 个待学</span>
        </div>
      </div>

      {/* 难度分阶选择 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {(Object.entries(difficultyConfig) as [Difficulty, typeof difficultyConfig[Difficulty]][]).map(([key, config]) => (
          <button
            key={key}
            onClick={() => setSelectedDifficulty(key)}
            className={`rounded-xl p-3 transition-all border ${
              selectedDifficulty === key
                ? config.bgColor + ' ' + config.color
                : 'bg-bg-tertiary border-border-primary text-text-secondary hover:bg-bg-hover'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{config.icon}</span>
              <div>
                <p className="text-sm font-bold">{config.label}</p>
                <p className="text-xs opacity-70">{config.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(['words', 'lessons', 'practice'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 md:px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-accent-bg text-accent border border-accent/30'
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover border border-border-primary'
            }`}
          >
            {tab === 'words' ? '单词' : tab === 'lessons' ? '对话' : '练习'}
          </button>
        ))}
      </div>

      {/* Words Tab */}
      {activeTab === 'words' && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-info" />
            待学单词（{currentWords.length}个）
          </h3>
          {currentWords.map(word => (
            <div key={word.id} className="rounded-xl bg-bg-card border border-border-primary">
              {/* 单词行 - 点击展开 */}
              <button
                onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
                className="w-full text-left p-3 flex items-center gap-2"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); speakEnglish(word.word) }}
                  className="w-8 h-8 rounded-lg bg-info-bg border border-info/30 flex items-center justify-center text-info hover:bg-info/20 transition-all"
                  title="听发音"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <span className="text-base md:text-lg font-bold text-text-primary">{word.word}</span>
                <span className="text-xs md:text-sm text-info font-mono">{word.phonetic}</span>
                <span className="text-xs md:text-sm text-text-secondary">{word.meaning}</span>
                {expandedWord === word.id ? <ChevronUp className="w-3 h-3 text-text-muted ml-auto" /> : <ChevronDown className="w-3 h-3 text-text-muted ml-auto" />}
                <button
                  onClick={(e) => { e.stopPropagation(); markWordLearned(word.id) }}
                  className="w-7 h-7 rounded-lg bg-success-bg border border-success/30 text-success hover:bg-success/20 transition-all flex items-center justify-center ml-1"
                  title="标记已学"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </button>
              
              {/* 展开详情 */}
              {expandedWord === word.id && (
                <div className="px-3 pb-3 border-t border-border-primary pt-2">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <button
                        onClick={() => speakEnglish(word.example)}
                        className="w-6 h-6 rounded-md bg-info-bg border border-info/30 flex items-center justify-center text-info hover:bg-info/20 transition-all mt-0.5"
                        title="听整句发音"
                      >
                        <Play className="w-3 h-3" />
                      </button>
                      <div>
                        <p className="text-sm text-text-secondary">🇺🇸 {word.example}</p>
                        <p className="text-sm text-text-muted">🇨🇳 {word.exampleTranslation}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-0.5 rounded-md">{word.category}</span>
                      <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-0.5 rounded-md">
                        {difficultyConfig[word.difficulty]?.label}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {currentLearned.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-success flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4" /> 已学（{currentLearned.length}个）
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {currentLearned.map(word => (
                  <button
                    key={word.id}
                    onClick={() => speakEnglish(word.word)}
                    className="text-xs bg-success-bg text-success border border-success/30 px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:bg-success/20 transition-all"
                  >
                    <Volume2 className="w-3 h-3" />
                    {word.word}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAIGenerate}
            disabled={aiGenerating}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-bg border border-accent/30 text-accent hover:bg-accent/20 transition-all disabled:opacity-50"
          >
            {aiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Star className="w-4 h-4" />}
            {aiGenerating ? 'AI生成中...' : 'AI生成更多单词'}
          </button>
        </div>
      )}

      {/* Lessons Tab */}
      {activeTab === 'lessons' && (
        <div className="space-y-3">
          {lessonsByDifficulty[selectedDifficulty].map(lesson => (
            <div key={lesson.id} className={`rounded-xl bg-bg-card border p-3 md:p-5 transition-all ${
              completedLessonIds.includes(lesson.id)
                ? 'border-success/30'
                : 'border-border-primary'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-bg-tertiary px-2 py-0.5 rounded-md">
                    {lesson.type === 'vocabulary' ? '词汇' : lesson.type === 'dialogue' ? '对话' : lesson.type === 'grammar' ? '语法' : '阅读'}
                  </span>
                  <h3 className="text-sm md:text-base font-semibold text-text-primary">{lesson.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => speakEnglish(lesson.content.replace(/[🇺🇸🇨🇳]/g, '').replace(/\n/g, '. ').substring(0, 200))}
                    className="w-7 h-7 rounded-lg bg-info-bg border border-info/30 flex items-center justify-center text-info hover:bg-info/20 transition-all"
                    title="朗读英文"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  {!completedLessonIds.includes(lesson.id) && (
                    <button
                      onClick={() => markLessonCompleted(lesson.id)}
                      className="text-xs px-2 py-1 rounded-lg bg-success-bg border border-success/30 text-success hover:bg-success/20 transition-all"
                    >
                      ✓ 完成
                    </button>
                  )}
                </div>
              </div>
              <div className="whitespace-pre-wrap text-xs md:text-sm text-text-secondary leading-relaxed">{lesson.content}</div>
              <div className="whitespace-pre-wrap text-xs md:text-sm text-text-muted leading-relaxed mt-2 pt-2 border-t border-border-primary">{lesson.translation}</div>
            </div>
          ))}

          <button
            onClick={handleAIGenerate}
            disabled={aiGenerating}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-bg border border-accent/30 text-accent hover:bg-accent/20 transition-all disabled:opacity-50"
          >
            {aiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Star className="w-4 h-4" />}
            {aiGenerating ? 'AI生成中...' : 'AI生成新课程'}
          </button>

          {aiContent && !aiGenerating && (
            <div className="rounded-xl bg-bg-card border border-accent/30 p-4 md:p-5">
              <h3 className="text-base font-semibold text-accent mb-3 flex items-center gap-2">
                <Star className="w-5 h-5" /> AI 生成内容
              </h3>
              <div className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">{aiContent}</div>
            </div>
          )}
        </div>
      )}

      {/* Practice Tab */}
      {activeTab === 'practice' && (
        <div className="space-y-3">
          <div className="rounded-xl bg-bg-card border border-border-primary p-3 md:p-5">
            <h3 className="text-sm md:text-base font-semibold text-text-primary mb-2">练习检查</h3>
            <p className="text-xs md:text-sm text-text-secondary mb-3">
              输入你想说的英语或中文，AI帮你检查翻译
            </p>
            <textarea
              value={practiceInput}
              onChange={(e) => setPracticeInput(e.target.value)}
              placeholder="例如：宝宝不要哭了 / The baby is crying"
              className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none resize-none h-20"
            />
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => practiceInput.trim() && speakEnglish(practiceInput.trim())}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-info-bg border border-info/30 text-info hover:bg-info/20 transition-all text-sm"
                title="朗读你输入的英语"
              >
                <Volume2 className="w-4 h-4" />
                朗读
              </button>
              <button
                onClick={handlePractice}
                disabled={aiGenerating || !practiceInput.trim()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white transition-all disabled:opacity-50 text-sm"
              >
                {aiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {aiGenerating ? '检查中...' : 'AI检查'}
              </button>
            </div>
          </div>

          {practiceResult && !aiGenerating && (
            <div className="rounded-xl bg-bg-card border border-info/30 p-4 md:p-5">
              <div className="whitespace-pre-wrap text-sm text-text-secondary leading-relaxed">{practiceResult}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
