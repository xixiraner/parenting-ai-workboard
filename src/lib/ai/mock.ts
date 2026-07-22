import type { AIService } from './types'

export class MockAIService implements AIService {
  async generate(prompt: string, context?: string): Promise<string> {
    await this.delay(800)
    
    if (prompt.includes('二创') || prompt.includes('remix') || prompt.includes('改编')) {
      return this.getRemixResponse(context)
    }
    if (prompt.includes('爆款') || prompt.includes('热门') || prompt.includes('viral')) {
      return this.getViralResponse(context)
    }
    if (prompt.includes('英语') || prompt.includes('english') || prompt.includes('单词') || prompt.includes('学习')) {
      return this.getEnglishResponse(context)
    }
    if (prompt.includes('选品') || prompt.includes('product') || prompt.includes('带货') || prompt.includes('电商')) {
      return this.getEcommerceResponse(context)
    }
    if (prompt.includes('行动') || prompt.includes('计划') || prompt.includes('拆解')) {
      return this.getActionResponse(context)
    }
    return this.getGenericResponse(context)
  }

  async generateStructured<T>(prompt: string, context?: string): Promise<T> {
    const text = await this.generate(prompt, context)
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) return JSON.parse(jsonMatch[0]) as T
    } catch { /* fall through */ }
    return text as unknown as T
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  private getViralResponse(context?: string) {
    return `📊 育儿赛道爆款分析

**当前趋势**：
1. 「宝宝辅食教程」系列持续火爆，单条视频平均点赞 50万+
2. 「新手妈妈避坑指南」话题热度上升 300%
3. 「亲子互动游戏」内容互动率最高，评论区活跃度超普通内容 5倍

**爆款特征**：
- 标题使用数字+痛点：如"3岁前必须知道的5个育儿误区"
- 封面：温馨亲子画面+醒目文字
- 前3秒钩子：展示"错误做法"vs"正确做法"对比
- 情绪价值：让家长感到"原来如此"的获得感

**本周推荐选题**：
1. "幼儿园前必须培养的3个习惯，90%家长都忽略了"
2. "宝宝不爱吃饭？这5个辅食做法让ta抢着吃"
3. "专家不说的育儿真相：为什么你的孩子总哭闹"

${context ? `\n基于你提到的"${context}"，建议聚焦【${context.includes('辅食') ? '宝宝辅食' : context.includes('哭闹') ? '情绪管理' : '育儿日常'}】细分赛道，当前该赛道竞争度中等，内容缺口大。` : ''}`
  }

  private getRemixResponse(context?: string) {
    return `🎬 二创可行性分析

**可行性评分：82/100 ⭐⭐⭐⭐**

**内容类型**：育儿知识科普型，适合二次创作

**版权风险**：🟢 低风险
- 知识科普类内容改编空间大
- 原创观点+个人经验可规避版权问题

**推荐二创方向**：

1️⃣ **经验对比法**（难度：⭐ 简单）
   - 标题："我试了网红育儿博主说的XX方法，结果..."
   - 钩子："这个方法到底是神器还是坑？我亲自试了"
   - 用真实体验替代纯知识输出，差异化明显

2️⃣ **场景演绎法**（难度：⭐⭐ 中等）
   - 标题："当3岁宝宝说'我不吃'时，聪明的妈妈这样做"
   - 用情景剧方式呈现育儿知识，更生动

3️⃣ **数据反转法**（难度：⭐⭐⭐ 较难）
   - 标题："90%的家长都做错了！这3个育儿误区你中了几个？"
   - 用数据制造认知冲突，引发讨论

**预估制作时间**：30-60分钟（方向1）/ 2-3小时（方向2-3）

${context ? `\n针对"${context}"的具体建议：建议选择方向1，快速验证内容效果，积累粉丝后再尝试方向2-3。` : ''}`
  }

  private getEnglishResponse(context?: string) {
    return `📚 育儿英语学习方案（零基础友好）

**今日学习主题**：育儿日常英语

**核心词汇**：
- baby (宝贝) /ˈbeɪbi/
- feed (喂) /fiːd/
- sleep (睡觉) /sliːp/
- diaper (尿布) /ˈdaɪəpər/
- cry (哭) /kraɪ/
- bath (洗澡) /bæθ/
- pediatrician (儿科医生) /ˌpiːdiːˈtrɪʃən/
- growth (成长) /ɡroʊθ/

**实用对话**：
🇺🇸 "Time for bed, sweetie. Let's read a story together."
🇨🇳 "该睡觉了宝贝，我们一起读个故事吧。"

🇺🇸 "Don't cry, mommy is here. Everything will be okay."
🇨🇳 "别哭了，妈妈在这里，一切都会好的。"

**学习建议**：
1. 每天学5个单词，先记住发音和意思
2. 在育儿场景中实际使用（给宝宝说英文）
3. 看英文育儿视频跟读模仿

${context ? `\n针对"${context}"：建议从最常用的育儿场景开始学，比如喂食、哄睡、换尿布这些每天都会做的动作，边做边学效果最好。` : ''}`
  }

  private getEcommerceResponse(context?: string) {
    return `🛒 育儿赛道选品灵感

**从爆款内容中发现的选品机会**：

1️⃣ **宝宝辅食工具套装**
   - 目标人群：6-24个月宝宝的妈妈
   - 卖点：一键制作/安全材质/附食谱卡片
   - 价格区间：¥49-128
   - 竞争度：中等，差异化空间大
   - 预估利润率：40-60%

2️⃣ **亲子互动玩具礼盒**
   - 目标人群：1-5岁孩子的家长
   - 卖点：益智+互动+节日送礼场景
   - 价格区间：¥68-199
   - 竞争度：较高，需要独特选品
   - 预估利润率：35-50%

3️⃣ **育儿知识打卡日历/手册**
   - 目标人群：新手妈妈
   - 卖点：每日一条育儿知识+打卡互动
   - 价格区间：¥29-49
   - 竞争度：低，几乎空白市场
   - 预估利润率：50-70%

**带货策略**：
- 在育儿知识视频中自然植入产品体验
- 用"我给宝宝用的XX，真的好用"种草
- 评论区引导+私信答疑促转化

${context ? `\n基于"${context}"的分析：建议优先考虑辅食工具类产品，与育儿内容强关联，转化率更高。` : ''}`
  }

  private getActionResponse(context?: string) {
    return `🎯 今日行动清单

基于你的目标，这里是你今天就能做的3件事：

1️⃣ **找3个育儿爆款视频，记录它们的标题和前3秒内容**（15分钟）
   → 这是最快的学习方式，模仿是最有效的起步方法
   
2️⃣ **写1条育儿知识的视频脚本**（20分钟）
   → 标题模板："XX岁前必须知道的X个XX"
   → 内容：1个痛点 + 1个解决方案 + 1个号召关注
   
3️⃣ **拍摄1条30秒的育儿小贴士视频**（30分钟）
   → 不需要精良制作，手机+真实场景就够了
   → 先发布，再优化。完美主义是行动力的敌人！

💡 记住：先做再改，而不是先想再做。今天完成这3件小事，你就已经比90%的人走得更远了。

${context ? `\n针对"${context}"：建议先从第1件小事开始，设定15分钟倒计时，做完再说！` : ''}`
  }

  private getGenericResponse(context?: string) {
    return `你好！我是你的AI工作助手 🤖

我可以帮你：
- 🔍 分析爆款视频趋势
- 🎬 评估二创可行性并生成改编方案
- 📚 制定英语学习计划（零基础友好）
- 🛒 发现电商选品灵感
- 🎯 把想法拆解为可执行的每日行动

${context ? `\n关于"${context}"，你想让我从哪个角度帮你分析？` : '你想从哪个方面开始？告诉我你的想法！'}`
  }
}
