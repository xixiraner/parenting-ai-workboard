# 育儿赛道 AI 工作台

一个帮助育儿赛道自媒体创作者把想法变成行动的 AI 工作台。灵感来自抖音视频提到的"AI工作台"概念。

**在线预览**：https://webview.e2b.bj9.sandbox.cloudstudio.club/?x-cs-sandbox-id=fd8e2015507b4a94a9aa676b0cbc8b6f&x-cs-sandbox-port=8000

> 注：当前链接是沙盒临时预览地址，重启后可能失效。如需长期稳定访问，建议按下方【部署到公网】自行部署。

## 核心功能

| 模块 | 说明 |
|------|------|
| 🔥 爆款视频追踪 | 自动追踪抖音/小红书/B站育儿赛道爆款视频，支持分类筛选和趋势排序 |
| 🔄 二创可行性判断 | AI 分析哪些爆款视频适合二次创作，给出改编方向、难度评级、版权风险评估 |
| 📚 英语学习 | 零基础友好的育儿场景英语：每日单词、情景对话、语法练习、练习检查 |
| 🛒 选品灵感 | 从爆款内容中发现电商带货和选品机会 |
| 🎯 每日行动清单 | AI 把想法拆成今天就能做的 3 件小事，支持进度追踪 |
| ⚙️ AI 设置 | 支持 Mock AI（无需 Key）、DeepSeek、OpenAI 三种切换 |

## 多终端适配

- **电脑端（16:9）**：左侧边栏导航，卡片多列展示
- **手机端（9:16）**：底部 Tab 导航，卡片单列展示，支持 PWA 安装到桌面

## 快速开始

```bash
cd /workspace/action-board
pnpm install
pnpm dev
```

然后打开浏览器访问 `http://localhost:5173`

## 生产构建

```bash
pnpm build
pnpm preview
```

## 安装到手机桌面（PWA）

### iPhone（Safari）
1. 用 Safari 打开上面的在线链接
2. 点击底部「分享」按钮
3. 选择「添加到主屏幕」
4. 桌面会出现「育儿工作台」图标，点击即可全屏使用

### Android（Chrome）
1. 用 Chrome 打开上面的在线链接
2. 点击右上角菜单（⋮）
3. 选择「添加到主屏幕」或「安装应用」
4. 桌面会出现图标

### 电脑端（Chrome/Edge）
1. 用 Chrome/Edge 打开在线链接
2. 地址栏右侧会出现「安装」图标
3. 点击安装，即可像原生 APP 一样从桌面启动

## 部署到公网（推荐 Vercel）

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 在项目目录登录并部署
cd /workspace/action-board
vercel --prod
```

部署后会获得一个永久公网地址，手机和电脑都能随时访问。

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + 深色沉浸主题
- Zustand（状态管理 + localStorage 持久化）
- React Router v7（HashRouter）
- lucide-react 图标
- PWA（Service Worker + Manifest）

## 数据存储

所有数据保存在浏览器 localStorage 中，无需后端服务器。

## 使用建议

1. 先用 **Mock AI** 体验所有功能（无需 API Key）
2. 确认好用后，在「AI 设置」中切换到 **DeepSeek**，填入 API Key
3. 在「爆款追踪」中找到感兴趣的育儿视频
4. 在「二创判断」中让 AI 分析改编方案
5. 在「每日行动」中生成今天的执行清单
6. 在「英语学习」中边做内容边学英语
