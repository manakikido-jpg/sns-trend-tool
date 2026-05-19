'use client'

import Link from 'next/link'
import {
  TrendingUp,
  FileText,
  ShieldAlert,
  BarChart3,
  MessageSquare,
  ArrowRight,
  Zap,
  Eye,
  PenTool,
  Shield,
} from 'lucide-react'

const QUICK_ACTIONS = [
  {
    href: '/trends',
    icon: TrendingUp,
    label: 'トレンド発見',
    description: '今話題のキーワードを発見',
    color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
  {
    href: '/templates',
    icon: FileText,
    label: 'テンプレ生成',
    description: 'バズる投稿テンプレを自動生成',
    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    href: '/risk-check',
    icon: ShieldAlert,
    label: '炎上チェック',
    description: '投稿前にリスクを検出',
    color: 'bg-red-500/10 text-red-400 border-red-500/20',
  },
  {
    href: '/sentiment',
    icon: BarChart3,
    label: '感情分析',
    description: 'トピックの温度感を分析',
    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  {
    href: '/chat',
    icon: MessageSquare,
    label: 'AIチャット',
    description: 'AIと対話しながら戦略を練る',
    color: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
]

const STATS = [
  { icon: Zap, label: '本日のトレンド分析', value: '—', sub: 'まだ分析がありません' },
  { icon: PenTool, label: '生成テンプレ数', value: '—', sub: 'まだテンプレがありません' },
  { icon: Shield, label: '炎上チェック', value: '—', sub: 'まだチェックがありません' },
  { icon: Eye, label: '感情分析', value: '—', sub: 'まだ分析がありません' },
]

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">ようこそ</h2>
        <p className="text-muted-foreground">SNSトレンド分析ツールで、効果的なSNS戦略を構築しましょう。</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(stat => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <stat.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted mt-1">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">クイックアクション</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUICK_ACTIONS.map(action => (
            <Link
              key={action.href}
              href={action.href}
              className="group bg-card border border-border rounded-xl p-5 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex items-start justify-between">
                <div className={`p-2.5 rounded-lg border ${action.color}`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
              </div>
              <h4 className="font-semibold mt-4 mb-1">{action.label}</h4>
              <p className="text-sm text-muted-foreground">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
