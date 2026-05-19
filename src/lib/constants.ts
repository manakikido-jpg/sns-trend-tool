import type { Platform, TemplateType } from '@/types'

export const PLATFORMS: { value: Platform; label: string; color: string }[] = [
  { value: 'all', label: 'すべて', color: '#6366f1' },
  { value: 'x', label: 'X (Twitter)', color: '#000000' },
  { value: 'instagram', label: 'Instagram', color: '#E4405F' },
  { value: 'tiktok', label: 'TikTok', color: '#010101' },
  { value: 'youtube', label: 'YouTube', color: '#FF0000' },
  { value: 'web', label: 'Web全般', color: '#4285F4' },
]

export const TEMPLATE_TYPES: { value: TemplateType; label: string; description: string }[] = [
  { value: '対比型', label: '対比型', description: 'Before/After、X vs Yの対比で注目を集める' },
  { value: '数字訴求型', label: '数字訴求型', description: '具体的な数字やデータで説得力を出す' },
  { value: '共感型', label: '共感型', description: '「あるある」共感で拡散を狙う' },
  { value: '質問型', label: '質問型', description: '問いかけでエンゲージメントを促す' },
  { value: 'ストーリー型', label: 'ストーリー型', description: 'ミニストーリーで感情を動かす' },
]

export const PLATFORM_CHAR_LIMITS: Record<Platform, number> = {
  x: 280,
  instagram: 2200,
  tiktok: 300,
  youtube: 5000,
  web: 10000,
  all: 280,
}

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'ダッシュボード', icon: 'LayoutDashboard' as const },
  { href: '/trends', label: 'トレンド発見', icon: 'TrendingUp' as const },
  { href: '/templates', label: 'テンプレ生成', icon: 'FileText' as const },
  { href: '/risk-check', label: '炎上チェック', icon: 'ShieldAlert' as const },
  { href: '/sentiment', label: '感情分析', icon: 'BarChart3' as const },
  { href: '/chat', label: 'AIチャット', icon: 'MessageSquare' as const },
  { href: '/history', label: '分析履歴', icon: 'History' as const },
] as const
