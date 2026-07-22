import { NavLink } from 'react-router-dom'
import { Flame, RefreshCw, BookOpen, ShoppingBag, Target, Settings, Sparkles } from 'lucide-react'

const navItems = [
  { path: '/', icon: Sparkles, label: '工作台' },
  { path: '/viral', icon: Flame, label: '爆款' },
  { path: '/remix', icon: RefreshCw, label: '二创' },
  { path: '/english', icon: BookOpen, label: '英语' },
  { path: '/ecommerce', icon: ShoppingBag, label: '选品' },
  { path: '/actions', icon: Target, label: '行动' },
  { path: '/settings', icon: Settings, label: '设置' },
]

// 电脑端：左侧边栏
export function DesktopSidebar() {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-56 bg-bg-secondary border-r border-border-primary flex-col z-50">
      <div className="p-4 border-b border-border-primary">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-text-primary">育儿工作台</h1>
            <p className="text-xs text-text-muted">想法 → 行动</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }: { isActive: boolean }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-accent-bg text-accent border border-accent/30'
                  : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
              }`
            }
          >
            <item.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-border-primary">
        <div className="px-3 py-2 rounded-lg bg-accent-bg border border-accent/20">
          <p className="text-xs text-accent font-medium">🎯 专注育儿赛道</p>
          <p className="text-xs text-text-muted mt-0.5">行动的第一天</p>
        </div>
      </div>
    </aside>
  )
}

// 手机端：底部Tab栏
export function MobileTabBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-bg-secondary border-t border-border-primary z-50 md:hidden safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }: { isActive: boolean }) =>
              `flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg min-w-0 ${
                isActive
                  ? 'text-accent'
                  : 'text-text-muted'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium truncate">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
