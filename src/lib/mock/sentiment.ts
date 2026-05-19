import type { SentimentResult } from '@/types'

export function getMockSentiment(topic: string): SentimentResult {
  return {
    overall: 'mixed',
    breakdown: {
      positive: 45,
      negative: 25,
      neutral: 30,
    },
    keyOpinions: [
      {
        summary: `${topic}の新しい取り組みに対して好意的な反応が多い。特に利便性の向上を評価する声が目立つ。`,
        sentiment: 'positive',
        source: 'X (Twitter) の投稿分析',
      },
      {
        summary: `${topic}のコスト面に対する懸念の声。「価格が高い」「コスパが悪い」という意見が一定数存在。`,
        sentiment: 'negative',
        source: 'Instagram コメント分析',
      },
      {
        summary: `${topic}について客観的な情報を求める投稿が増加。比較検討段階のユーザーが多い。`,
        sentiment: 'neutral',
        source: 'YouTube コメント分析',
      },
      {
        summary: `${topic}の品質向上を実感している既存ユーザーからのポジティブなレビューが増加中。`,
        sentiment: 'positive',
        source: 'TikTok レビュー動画',
      },
      {
        summary: `${topic}のサポート対応に不満を持つユーザーの声。対応の遅さを指摘する投稿が散見される。`,
        sentiment: 'negative',
        source: 'Web掲示板・レビューサイト',
      },
    ],
    aiClassification: {
      category: '製品・サービス評価',
      confidence: 0.87,
    },
    analyzedAt: new Date().toISOString(),
  }
}
