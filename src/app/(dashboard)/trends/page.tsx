'use client'

import { useState } from 'react'
import { Search, TrendingUp, Hash, AlertTriangle, Loader2, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PlatformBadge } from '@/components/shared/platform-badge'
import type { Platform, Period, TrendDiscoveryResult, HashtagResult } from '@/types'
import { PLATFORMS } from '@/lib/constants'

function SentimentDot({ sentiment }: { sentiment: string }) {
  const color = sentiment === 'positive' ? 'bg-success' : sentiment === 'negative' ? 'bg-danger' : sentiment === 'mixed' ? 'bg-warning' : 'bg-muted'
  return <span className={cn('inline-block w-2 h-2 rounded-full', color)} />
}

export default function TrendsPage() {
  const [keyword, setKeyword] = useState('')
  const [platform, setPlatform] = useState<Platform>('all')
  const [period, setPeriod] = useState<Period>('7d')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TrendDiscoveryResult | null>(null)
  const [hashtags, setHashtags] = useState<HashtagResult | null>(null)

  async function handleSearch() {
    if (!keyword.trim()) return
    setLoading(true)
    try {
      const [trendRes, hashRes] = await Promise.all([
        fetch('/api/trends/discover', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keyword, platform, period }),
        }),
        fetch('/api/trends/hashtags', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keyword, platform }),
        }),
      ])
      setResult(await trendRes.json())
      setHashtags(await hashRes.json())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Search Form */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="キーワードを入力（例：AI、美容、副業）"
              className="w-full pl-10 pr-4 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus transition-colors"
            />
          </div>
          <select
            value={platform}
            onChange={e => setPlatform(e.target.value as Platform)}
            className="px-3 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus"
          >
            {PLATFORMS.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
          <select
            value={period}
            onChange={e => setPeriod(e.target.value as Period)}
            className="px-3 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus"
          >
            <option value="24h">24時間</option>
            <option value="7d">7日間</option>
            <option value="30d">30日間</option>
          </select>
          <button
            onClick={handleSearch}
            disabled={loading || !keyword.trim()}
            className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            分析開始
          </button>
        </div>
      </div>

      {/* Surge Alerts */}
      {result?.surgeAlerts && result.surgeAlerts.length > 0 && (
        <div className="space-y-2">
          {result.surgeAlerts.map((alert, i) => (
            <div
              key={i}
              className={cn(
                'flex items-start gap-3 p-4 rounded-xl border',
                alert.severity === 'critical'
                  ? 'bg-danger/10 border-danger/30'
                  : 'bg-warning/10 border-warning/30'
              )}
            >
              <AlertTriangle className={cn('w-5 h-5 shrink-0 mt-0.5', alert.severity === 'critical' ? 'text-danger' : 'text-warning')} />
              <div>
                <div className="font-semibold text-sm">{alert.keyword}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{alert.changeDescription}</div>
              </div>
              <PlatformBadge platform={alert.platform} size="sm" />
            </div>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              トレンドキーワード ({result.trends.length}件)
            </h3>
            {result.trends.map((trend, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-4 hover:border-accent/30 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{trend.keyword}</span>
                      <PlatformBadge platform={trend.platform} size="sm" />
                      <SentimentDot sentiment={trend.sentiment} />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{trend.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {trend.relatedHashtags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl font-bold text-accent">{trend.volumeIndicator}</div>
                    <div className="text-[10px] text-muted uppercase">Volume</div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${trend.volumeIndicator}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Hashtag Sidebar */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
              <Hash className="w-4 h-4" />
              関連ハッシュタグ
            </h3>
            <div className="bg-card border border-border rounded-xl p-4 space-y-2">
              {hashtags?.hashtags.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-accent">{h.tag}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                      <div className="h-full bg-accent/60 rounded-full" style={{ width: `${h.estimatedPopularity}%` }} />
                    </div>
                    <span className="text-xs text-muted w-8 text-right">{h.estimatedPopularity}</span>
                  </div>
                </div>
              ))}
            </div>

            {hashtags?.clusters && (
              <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground">クラスター分類</h4>
                {hashtags.clusters.map((cluster, i) => (
                  <div key={i}>
                    <div className="text-xs font-medium mb-1">{cluster.name}</div>
                    <div className="flex flex-wrap gap-1">
                      {cluster.tags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 bg-accent/10 text-accent text-[10px] rounded">{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!result && !loading && (
        <div className="text-center py-20">
          <TrendingUp className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">トレンドを発見しよう</h3>
          <p className="text-muted-foreground text-sm">キーワードを入力して分析を開始してください</p>
        </div>
      )}

      {loading && (
        <div className="text-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">トレンドを分析中...</p>
        </div>
      )}
    </div>
  )
}
