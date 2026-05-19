'use client'

import { useState } from 'react'
import { FileText, Loader2, Sparkles, Check } from 'lucide-react'
import { CopyButton } from '@/components/shared/copy-button'
import { PlatformBadge } from '@/components/shared/platform-badge'
import type { Platform, TemplateType, TemplateGenerationResult } from '@/types'
import { PLATFORMS, TEMPLATE_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function TemplatesPage() {
  const [keyword, setKeyword] = useState('')
  const [platform, setPlatform] = useState<Platform>('x')
  const [selectedTypes, setSelectedTypes] = useState<TemplateType[]>(['対比型', '数字訴求型', '共感型'])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TemplateGenerationResult | null>(null)

  function toggleType(type: TemplateType) {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  async function handleGenerate() {
    if (!keyword.trim() || selectedTypes.length === 0) return
    setLoading(true)
    try {
      const res = await fetch('/api/templates/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, platform, templateTypes: selectedTypes }),
      })
      setResult(await res.json())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Input Form */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerate()}
              placeholder="テーマ・キーワードを入力（例：プログラミング学習、ダイエット）"
              className="w-full px-4 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus transition-colors"
            />
          </div>
          <select
            value={platform}
            onChange={e => setPlatform(e.target.value as Platform)}
            className="px-3 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus"
          >
            {PLATFORMS.filter(p => p.value !== 'all' && p.value !== 'web').map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>

        <div>
          <div className="text-xs font-medium text-muted-foreground mb-2">テンプレートタイプ</div>
          <div className="flex flex-wrap gap-2">
            {TEMPLATE_TYPES.map(type => (
              <button
                key={type.value}
                onClick={() => toggleType(type.value)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm border transition-colors',
                  selectedTypes.includes(type.value)
                    ? 'bg-accent text-accent-foreground border-accent'
                    : 'bg-input-bg border-input-border text-muted-foreground hover:border-accent/50'
                )}
              >
                {selectedTypes.includes(type.value) && <Check className="w-3 h-3 inline mr-1" />}
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !keyword.trim() || selectedTypes.length === 0}
          className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          テンプレート生成
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground">
            「{result.keyword}」のテンプレート ({result.templates.length}件)
          </h3>
          {result.templates.map(template => (
            <div key={template.id} className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-card-hover/50">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded">{template.type}</span>
                  <PlatformBadge platform={template.platform} size="sm" />
                  <span className="text-xs text-muted">{template.characterCount}文字</span>
                </div>
                <CopyButton text={template.content} />
              </div>
              <div className="p-5">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{template.content}</pre>
              </div>
              <div className="px-5 pb-4">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {template.hashtags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">{tag}</span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground bg-card-hover/50 rounded-lg p-3">
                  <Sparkles className="w-3 h-3 inline mr-1 text-accent" />
                  {template.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!result && !loading && (
        <div className="text-center py-20">
          <FileText className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">バズ投稿テンプレートを生成</h3>
          <p className="text-muted-foreground text-sm">キーワードとタイプを選択して生成してください</p>
        </div>
      )}

      {loading && (
        <div className="text-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">テンプレートを生成中...</p>
        </div>
      )}
    </div>
  )
}
