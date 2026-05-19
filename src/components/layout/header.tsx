'use client'

import { usePathname } from 'next/navigation'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'ダッシュボード',
  '/trends': 'トレンドキーワード発見',
  '/templates': 'バズ投稿テンプレ生成',
  '/risk-check': '炎上リスク検知',
  '/sentiment': '感情・反応分析',
  '/chat': 'AIインサイト',
  '/history': '分析履歴',
}

export function Header() {
  const pathname = usePathname()
  const title = PAGE_TITLES[pathname ?? ''] ?? 'SNSトレンド分析'

  return (
    <header className="h-14 border-b border-border bg-card/50 backdrop-blur-sm flex items-center px-6">
      <h1 className="text-lg font-bold">{title}</h1>
    </header>
  )
}
