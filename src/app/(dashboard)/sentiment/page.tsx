'use client'

import { useState } from 'react'
import { BarChart3, Loader2, Search, ThumbsUp, ThumbsDown, Minus, Tag } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import type { Platform, SentimentResult, Sentiment } from '@/types'
import { PLATFORMS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const SENTIMENT_COLORS: Record<string, string> = {
  positive: '#22c55e',
  negative: '#ef4444',
  neutral: '#6b7280',
}

const SENTIMENT_LABELS: Record<string, string> = {
  positive: 'ポジティブ',
  negative: 'ネガティブ',
  neutral: 'ニュートラル',
  mixed: '混合',
  controversial: '物議',
}

const SENTIMENT_ICONS: Record<string, typeof ThumbsUp> = {
  positive: ThumbsUp,
  negative: ThumbsDown,
  neutral: Minus,
}

export default function SentimentPage() {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<Platform>('all')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SentimentResult | null>(null)

  async function handleAnalyze() {
    if (!topic.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform }),
      })
      setResult(await res.json())
    } finally {
      setLoading(false)
    }
  }

  const chartData = result ? [
    { name: 'ポジティブ', value: result.breakdown.positive },
    { name: 'ネガティブ', value: result.breakdown.negative },
    { name: 'ニュートラル', value: result.breakdown.neutral },
  ] : []

  const chartColors = ['#22c55e', '#ef4444', '#6b7280']

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Search Form */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
              placeholder="分析したいトピック・キーワード（例：iPhone、新NISAなど）"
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
          <button
            onClick={handleAnalyze}
            disabled={loading || !topic.trim()}
            className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            感情分析
          </button>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart & Overview */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">総合評価</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={chartColors[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `${value}%`}
                    contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {chartData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: chartColors[i] }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>

            {result.aiClassification && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-1">
                  <Tag className="w-3 h-3 text-accent" />
                  <span className="text-xs font-medium text-muted-foreground">AI分類</span>
                </div>
                <div className="text-sm font-medium">{result.aiClassification.category}</div>
                <div className="text-xs text-muted">信頼度: {Math.round(result.aiClassification.confidence * 100)}%</div>
              </div>
            )}
          </div>

          {/* Key Opinions */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground">主要な意見 ({result.keyOpinions.length}件)</h3>
            {result.keyOpinions.map((opinion, i) => {
              const Icon = SENTIMENT_ICONS[opinion.sentiment] || Minus
              const color = opinion.sentiment === 'positive' ? 'text-success' : opinion.sentiment === 'negative' ? 'text-danger' : 'text-muted'
              return (
                <div key={i} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className={cn('mt-0.5 shrink-0', color)}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{opinion.summary}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={cn(
                          'px-2 py-0.5 rounded text-xs font-medium',
                          opinion.sentiment === 'positive' ? 'bg-success/10 text-success' :
                          opinion.sentiment === 'negative' ? 'bg-danger/10 text-danger' :
                          'bg-muted/10 text-muted-foreground'
                        )}>
                          {SENTIMENT_LABELS[opinion.sentiment]}
                        </span>
                        <span className="text-xs text-muted">{opinion.source}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="text-center py-20">
          <BarChart3 className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">感情・反応分析</h3>
          <p className="text-muted-foreground text-sm">トピックを入力してSNS上の反応を分析しましょう</p>
        </div>
      )}

      {loading && (
        <div className="text-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">感情を分析中...</p>
        </div>
      )}
    </div>
  )
}
