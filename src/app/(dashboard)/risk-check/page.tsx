'use client'

import { useState } from 'react'
import { ShieldAlert, Loader2, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react'
import { CopyButton } from '@/components/shared/copy-button'
import type { Platform, RiskCheckResult } from '@/types'
import { cn } from '@/lib/utils'

function ScoreGauge({ score, level }: { score: number; level: string }) {
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference
  const color = level === 'low' ? '#22c55e' : level === 'medium' ? '#f59e0b' : level === 'high' ? '#ef4444' : '#dc2626'

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r="54" fill="none"
          stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  )
}

const LEVEL_CONFIG = {
  low: { label: '低リスク', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10 border-success/30' },
  medium: { label: '中リスク', icon: Info, color: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  high: { label: '高リスク', icon: AlertTriangle, color: 'text-danger', bg: 'bg-danger/10 border-danger/30' },
  critical: { label: '危険', icon: XCircle, color: 'text-danger', bg: 'bg-danger/10 border-danger/30' },
}

export default function RiskCheckPage() {
  const [draftText, setDraftText] = useState('')
  const [platform, setPlatform] = useState<Platform>('x')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RiskCheckResult | null>(null)

  async function handleCheck() {
    if (!draftText.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/risk-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftText, platform }),
      })
      setResult(await res.json())
    } finally {
      setLoading(false)
    }
  }

  const levelConfig = result ? LEVEL_CONFIG[result.riskLevel] : null

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Input */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">投稿文案</label>
          <textarea
            value={draftText}
            onChange={e => setDraftText(e.target.value)}
            placeholder="チェックしたい投稿文を入力してください...&#10;&#10;例：この商品は絶対に痩せます！他社の製品とは比較にならない効果です。"
            rows={6}
            className="w-full px-4 py-3 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus transition-colors resize-none"
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-muted">{draftText.length} 文字</span>
            <select
              value={platform}
              onChange={e => setPlatform(e.target.value as Platform)}
              className="px-3 py-1.5 bg-input-bg border border-input-border rounded-lg text-xs focus:outline-none focus:border-input-focus"
            >
              <option value="x">X (Twitter)</option>
              <option value="instagram">Instagram</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleCheck}
          disabled={loading || !draftText.trim()}
          className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
          リスクチェック
        </button>
      </div>

      {/* Results */}
      {result && levelConfig && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Score */}
          <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center">
            <ScoreGauge score={result.riskScore} level={result.riskLevel} />
            <div className={cn('flex items-center gap-1.5 mt-4 px-3 py-1.5 rounded-full border text-sm font-medium', levelConfig.bg, levelConfig.color)}>
              <levelConfig.icon className="w-4 h-4" />
              {levelConfig.label}
            </div>
          </div>

          {/* Issues */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground">検出された問題 ({result.issues.length}件)</h3>
            {result.issues.map((issue, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-warning/10 text-warning text-xs font-medium rounded">{issue.category}</span>
                </div>
                <p className="text-sm mb-2">{issue.description}</p>
                <p className="text-xs text-muted-foreground bg-card-hover/50 rounded-lg p-3">
                  💡 {issue.suggestion}
                </p>
              </div>
            ))}

            {/* Revised Text */}
            {result.revisedText && (
              <div className="bg-card border border-success/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-semibold text-success flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    修正案
                  </h4>
                  <CopyButton text={result.revisedText} />
                </div>
                <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{result.revisedText}</pre>
              </div>
            )}
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="text-center py-20">
          <ShieldAlert className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">投稿前の炎上リスクチェック</h3>
          <p className="text-muted-foreground text-sm">投稿文を入力してリスクを事前に検出しましょう</p>
        </div>
      )}

      {loading && (
        <div className="text-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">リスクを分析中...</p>
        </div>
      )}
    </div>
  )
}
