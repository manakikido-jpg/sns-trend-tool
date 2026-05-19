import type { TrendDiscoveryResult, HashtagResult, Platform } from '@/types'

export function getMockTrends(keyword: string, platform: Platform): TrendDiscoveryResult {
  const now = new Date().toISOString()
  return {
    trends: [
      {
        keyword: `${keyword} × AI活用`,
        volumeIndicator: 92,
        sentiment: 'positive',
        platform: platform === 'all' ? 'x' : platform,
        relatedHashtags: [`#${keyword}`, '#AI活用', '#マーケティング'],
        sourceUrls: ['https://example.com/trend1'],
        description: `「${keyword}」とAI技術の組み合わせが急速に注目を集めています。特にマーケティング分野での活用事例が増加中。`,
      },
      {
        keyword: `${keyword} 最新トレンド2026`,
        volumeIndicator: 85,
        sentiment: 'positive',
        platform: platform === 'all' ? 'instagram' : platform,
        relatedHashtags: [`#${keyword}トレンド`, '#2026年', '#最新'],
        sourceUrls: ['https://example.com/trend2'],
        description: `2026年の${keyword}に関する最新動向。新しいアプローチや手法が業界で話題に。`,
      },
      {
        keyword: `${keyword} vs 従来手法`,
        volumeIndicator: 78,
        sentiment: 'mixed',
        platform: platform === 'all' ? 'youtube' : platform,
        relatedHashtags: [`#${keyword}比較`, '#従来手法', '#新旧対決'],
        sourceUrls: ['https://example.com/trend3'],
        description: `${keyword}の新しいアプローチと従来手法の比較が活発に議論されています。`,
      },
      {
        keyword: `${keyword} 初心者ガイド`,
        volumeIndicator: 71,
        sentiment: 'positive',
        platform: platform === 'all' ? 'tiktok' : platform,
        relatedHashtags: [`#${keyword}入門`, '#初心者', '#わかりやすく解説'],
        sourceUrls: ['https://example.com/trend4'],
        description: `${keyword}の入門コンテンツが人気上昇中。特にショート動画での解説が好評。`,
      },
      {
        keyword: `${keyword} 失敗事例`,
        volumeIndicator: 65,
        sentiment: 'negative',
        platform: platform === 'all' ? 'web' : platform,
        relatedHashtags: [`#${keyword}失敗`, '#注意点', '#教訓'],
        sourceUrls: ['https://example.com/trend5'],
        description: `${keyword}での失敗事例や注意点に関するコンテンツも一定の需要あり。`,
      },
      {
        keyword: `${keyword} 業界動向`,
        volumeIndicator: 58,
        sentiment: 'neutral',
        platform: platform === 'all' ? 'web' : platform,
        relatedHashtags: [`#${keyword}業界`, '#動向', '#マーケット'],
        sourceUrls: ['https://example.com/trend6'],
        description: `${keyword}関連の業界全体の動向をまとめたレポートや記事が増加。`,
      },
    ],
    surgeAlerts: [
      {
        keyword: `${keyword} × AI`,
        changeDescription: '過去24時間で検索ボリュームが150%増加。新サービスのローンチが話題に。',
        platform: 'x',
        severity: 'warning',
      },
      {
        keyword: `${keyword} 炎上`,
        changeDescription: '関連する炎上案件が検出されました。投稿時はご注意ください。',
        platform: 'x',
        severity: 'critical',
      },
    ],
    analyzedAt: now,
  }
}

export function getMockHashtags(keyword: string): HashtagResult {
  return {
    hashtags: [
      { tag: `#${keyword}`, estimatedPopularity: 95, category: 'メイン' },
      { tag: `#${keyword}好きと繋がりたい`, estimatedPopularity: 82, category: 'コミュニティ' },
      { tag: `#${keyword}2026`, estimatedPopularity: 78, category: 'トレンド' },
      { tag: `#${keyword}初心者`, estimatedPopularity: 71, category: '入門' },
      { tag: `#${keyword}おすすめ`, estimatedPopularity: 68, category: 'レコメンド' },
      { tag: `#${keyword}情報`, estimatedPopularity: 62, category: '情報' },
      { tag: `#${keyword}活用術`, estimatedPopularity: 55, category: 'ノウハウ' },
      { tag: `#${keyword}最新`, estimatedPopularity: 51, category: 'トレンド' },
    ],
    clusters: [
      { name: 'トレンド系', tags: [`#${keyword}2026`, `#${keyword}最新`, '#トレンド'] },
      { name: 'コミュニティ系', tags: [`#${keyword}好きと繋がりたい`, `#${keyword}仲間`] },
      { name: 'ノウハウ系', tags: [`#${keyword}活用術`, `#${keyword}初心者`, `#${keyword}おすすめ`] },
    ],
  }
}
