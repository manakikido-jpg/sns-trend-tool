'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  TrendingUp,
  FileText,
  ShieldAlert,
  BarChart3,
  MessageSquare,
  History,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'ダッシュボード', icon: LayoutDashboard },
  { href: '/trends', label: 'トレンド発見', icon: TrendingUp },
  { href: '/templates', label: 'テンプレ生成', icon: FileText },
  { href: '/risk-check', label: '炎上チェック', icon: ShieldAlert },
  { href: '/sentiment', label: '感情分析', icon: BarChart3 },
  { href: '/chat', label: 'AIチャット', icon: MessageSquare },
  { href: '/history', label: '分析履歴', icon: History },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const saved = localStorage.getItem('sns-trend:theme')
    if (saved === 'light') {
      setTheme('light')
      document.documentElement.classList.add('light-theme')
    }
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('sns-trend:theme', next)
    document.documentElement.classList.toggle('light-theme')
  }

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-sidebar-bg border-r border-border transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
        <Flame className="w-6 h-6 text-accent shrink-0" />
        {!collapsed && (
          <span className="font-bold text-sm whitespace-nowrap">SNSトレンド分析</span>
        )}
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-sidebar-hover hover:text-foreground'
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-2 space-y-1">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-sidebar-hover hover:text-foreground transition-colors"
          title={theme === 'dark' ? 'ライトモード' : 'ダークモード'}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 shrink-0" /> : <Moon className="w-5 h-5 shrink-0" />}
          {!collapsed && <span>{theme === 'dark' ? 'ライトモード' : 'ダークモード'}</span>}
        </button>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-sidebar-hover hover:text-foreground transition-colors"
          title={collapsed ? '展開' : '折りたたむ'}
        >
          {collapsed ? <ChevronRight className="w-5 h-5 shrink-0" /> : <ChevronLeft className="w-5 h-5 shrink-0" />}
          {!collapsed && <span>折りたたむ</span>}
        </button>
      </div>
    </aside>
  )
}
