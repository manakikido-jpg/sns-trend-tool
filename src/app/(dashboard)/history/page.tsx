'use client'

import { useState, useEffect } from 'react'
import { History, Bookmark, BookmarkCheck, Trash2, Search } from 'lucide-react'
import { store } from '@/lib/store'
import { formatRelativeDate, cn } from '@/lib/utils'
import type { Analysis, AnalysisType } from '@/types'

const TYPE_LABELS: Record<AnalysisType, { label: string; color: string }> = {
  trend: { label: 'トレンド', color: 'bg-indigo-500/10 text-indigo-400' },
  template: { label: 'テンプレ', color: 'bg-emerald-500/10 text-emerald-400' },
  risk: { label: '炎上チェック', color: 'bg-red-500/10 text-red-400' },
  sentiment: { label: '感情分析', color: 'bg-amber-500/10 text-amber-400' },
  chat: { label: 'AIチャット', color: 'bg-purple-500/10 text-purple-400' },
}

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState<Analysis[]>([])
  const [filter, setFilter] = useState<AnalysisType | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    setAnalyses(store.getAnalyses())
  }, [])

  function toggleBookmark(id: string) {
    store.toggleBookmark(id)
    setAnalyses(store.getAnalyses())
  }

  function deleteAnalysis(id: string) {
    store.deleteAnalysis(id)
    setAnalyses(store.getAnalyses())
  }

  const filtered = analyses.filter(a => {
    if (filter !== 'all' && a.type !== filter) return false
    if (searchQuery && !a.title.includes(searchQuery)) return false
    return true
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="キーワードで検索..."
              className="w-full pl-10 pr-4 py-2 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus transition-colors"
            />
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {(['all', 'trend', 'template', 'risk', 'sentiment', 'chat'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                  filter === type
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-input-bg text-muted-foreground hover:bg-card-hover'
                )}
              >
                {type === 'all' ? 'すべて' : TYPE_LABELS[type].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List */}
      {filtered.length > 0 ? (
        <div className="space-y-2">
          {filtered.map(analysis => {
            const typeConfig = TYPE_LABELS[analysis.type]
            return (
              <div key={analysis.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:border-accent/30 transition-colors">
                <span className={cn('px-2 py-1 rounded text-xs font-medium', typeConfig.color)}>
                  {typeConfig.label}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{analysis.title}</div>
                  <div className="text-xs text-muted mt-0.5">{formatRelativeDate(analysis.createdAt)}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleBookmark(analysis.id)}
                    className="p-1.5 rounded-lg hover:bg-card-hover transition-colors"
                  >
                    {analysis.isBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-accent" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-muted" />
                    )}
                  </button>
                  <button
                    onClick={() => deleteAnalysis(analysis.id)}
                    className="p-1.5 rounded-lg hover:bg-card-hover text-muted hover:text-danger transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <History className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            {analyses.length === 0 ? '分析履歴がありません' : '検索結果がありません'}
          </h3>
          <p className="text-muted-foreground text-sm">
            {analyses.length === 0
              ? '各機能で分析を実行すると、ここに履歴が表示されます'
              : 'フィルターや検索条件を変更してください'}
          </p>
        </div>
      )}
    </div>
  )
}
