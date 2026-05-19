import type { TemplateGenerationResult, TemplateType, Platform } from '@/types'
import { generateId } from '@/lib/utils'

const MOCK_TEMPLATES: Record<TemplateType, (keyword: string, platform: Platform) => { content: string; explanation: string }> = {
  '対比型': (keyword, _platform) => ({
    content: `【${keyword}の真実】\n\n❌ まだ古いやり方を続けてませんか？\n✅ 今すぐ切り替えるべき3つの理由\n\n① 効率が3倍に\n② コストが半分に\n③ 成果が5倍に\n\n知らないと損する${keyword}の最新常識👇`,
    explanation: '「NG vs OK」の対比構造で読者の注意を引き、具体的な数字で説得力を持たせています。',
  }),
  '数字訴求型': (keyword, _platform) => ({
    content: `【驚愕】${keyword}で成果を出す人の92%がやっている"たった1つの習慣"\n\n調査対象：500人\n期間：3ヶ月\n\n結果は想像以上でした。\n\n平均して売上が2.3倍に。\n\n詳しい方法は🧵`,
    explanation: '具体的な数字（92%、500人、2.3倍）を冒頭に配置し、データに基づく信頼感を演出しています。',
  }),
  '共感型': (keyword, _platform) => ({
    content: `${keyword}やってて思うんだけど、\n\n「頑張ってるのに成果が出ない」\n「何から手をつけていいかわからない」\n「周りと比べて焦る」\n\nこれ、全部経験しました。\n\nでも、あることに気づいてから変わったんです。\n\nそれは...`,
    explanation: '読者が抱えがちな悩みを3つ列挙し、「自分も同じだった」という共感ストーリーで引き込んでいます。',
  }),
  '質問型': (keyword, _platform) => ({
    content: `【質問です】\n\n${keyword}で一番大事なことって何だと思いますか？\n\nA. テクニック\nB. 継続力\nC. 情報収集\nD. 実はもっと別のこと\n\n答えは「D」なんです。\n\nその理由を解説します👇`,
    explanation: '選択肢形式の問いかけでエンゲージメントを促し、意外な答えで興味を引く構成です。',
  }),
  'ストーリー型': (keyword, _platform) => ({
    content: `3ヶ月前、${keyword}のことを全く知らなかった。\n\n→ 最初の1週間：情報収集で頭がパンク\n→ 1ヶ月目：小さな成功体験\n→ 2ヶ月目：壁にぶつかる\n→ 3ヶ月目：ついにブレイクスルー\n\n今では月100万円の売上に。\n\nこの3ヶ月で学んだことをシェアします🧵`,
    explanation: '時系列でのストーリー展開により、読者が追体験しやすい構成にしています。成長物語は共感と拡散を生みやすいです。',
  }),
}

export function getMockTemplates(
  keyword: string,
  platform: Platform,
  types: TemplateType[]
): TemplateGenerationResult {
  const templates = types.map(type => {
    const generator = MOCK_TEMPLATES[type]
    const { content, explanation } = generator(keyword, platform)
    const hashtags = [`#${keyword}`, '#マーケティング', '#SNS運用']
    return {
      id: generateId(),
      type,
      content,
      characterCount: content.length,
      hashtags,
      explanation,
      platform: platform === 'all' ? 'x' as Platform : platform,
    }
  })

  return {
    templates,
    keyword,
    generatedAt: new Date().toISOString(),
  }
}
