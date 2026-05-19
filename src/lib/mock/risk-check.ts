import type { RiskCheckResult } from '@/types'

export function getMockRiskCheck(draftText: string): RiskCheckResult {
  const issues = []
  let score = 15

  if (draftText.includes('絶対') || draftText.includes('確実') || draftText.includes('100%')) {
    issues.push({
      category: '誇大表現',
      description: '「絶対」「確実」「100%」などの断定的な表現が含まれています。景品表示法や薬機法に抵触する可能性があります。',
      suggestion: '「多くの方が実感」「高い満足度」など、断定を避けた表現に修正してください。',
    })
    score += 25
  }

  if (draftText.includes('他社') || draftText.includes('競合') || draftText.includes('比較')) {
    issues.push({
      category: '競合批判',
      description: '他社・競合への言及が含まれています。比較広告と受け取られ、炎上リスクがあります。',
      suggestion: '自社の強みのみをアピールする表現に変更してください。',
    })
    score += 20
  }

  if (draftText.match(/[男女]性|おじさん|おばさん|若者|老人/)) {
    issues.push({
      category: '属性への言及',
      description: '特定の性別や年齢層への言及が含まれています。差別的と受け取られる可能性があります。',
      suggestion: '属性に依存しない表現に修正してください。',
    })
    score += 20
  }

  if (draftText.match(/政治|選挙|与党|野党|政権/)) {
    issues.push({
      category: '政治的話題',
      description: '政治関連の話題に触れています。企業アカウントとしてはリスクが高い領域です。',
      suggestion: '政治的な話題は避け、中立的な内容に変更してください。',
    })
    score += 30
  }

  if (issues.length === 0) {
    issues.push({
      category: '軽微な注意点',
      description: '大きなリスクは検出されませんでした。文面は概ね安全です。',
      suggestion: '投稿前に社内の複数メンバーでの確認を推奨します。',
    })
  }

  score = Math.min(score, 100)

  const riskLevel = score < 30 ? 'low' : score < 50 ? 'medium' : score < 75 ? 'high' : 'critical'

  const revisedText = score >= 50
    ? draftText
        .replace(/絶対に/g, '多くの方が実感できるほど')
        .replace(/絶対|確実に|100%/g, '高い満足度で')
        .replace(/他社の製品/g, '従来の製品')
        .replace(/他社|競合/g, '従来の方法')
        .replace(/おじさん|おばさん/g, '多くの方')
    : undefined

  return {
    riskScore: score,
    riskLevel,
    issues,
    revisedText,
    checkedAt: new Date().toISOString(),
  }
}
