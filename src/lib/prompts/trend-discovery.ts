export function buildTrendDiscoveryPrompt(keyword: string, platform: string, period: string) {
  return `あなたはSNSマーケティングのトレンド分析の専門家です。

以下の条件で、現在のSNSトレンドを分析してください。

**分析条件:**
- キーワード: ${keyword}
- プラットフォーム: ${platform === 'all' ? '全プラットフォーム（X, Instagram, TikTok, YouTube, Web）' : platform}
- 期間: ${period === '24h' ? '直近24時間' : period === '7d' ? '直近7日間' : '直近30日間'}

**必ず以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:**

{
  "trends": [
    {
      "keyword": "トレンドキーワード",
      "volumeIndicator": 0-100の数値,
      "sentiment": "positive" | "negative" | "neutral" | "mixed",
      "platform": "x" | "instagram" | "tiktok" | "youtube" | "web",
      "relatedHashtags": ["#ハッシュタグ1", "#ハッシュタグ2"],
      "sourceUrls": [],
      "description": "トレンドの説明（50-100文字）"
    }
  ],
  "surgeAlerts": [
    {
      "keyword": "急上昇キーワード",
      "changeDescription": "変化の説明",
      "platform": "x" | "instagram" | "tiktok" | "youtube" | "web",
      "severity": "info" | "warning" | "critical"
    }
  ]
}

**ルール:**
- trendsは4〜6件生成してください
- surgeAlertsは0〜2件生成してください
- 実際の最新トレンドに基づいてリアルなデータを生成してください
- volumeIndicatorは話題の大きさを0-100で示してください
- 日本語で回答してください`
}

export function buildHashtagPrompt(keyword: string, platform: string) {
  return `あなたはSNSハッシュタグ分析の専門家です。

「${keyword}」に関連するハッシュタグを分析してください。
プラットフォーム: ${platform === 'all' ? '全プラットフォーム' : platform}

**必ず以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:**

{
  "hashtags": [
    {
      "tag": "#ハッシュタグ名",
      "estimatedPopularity": 0-100の数値,
      "category": "カテゴリ名"
    }
  ],
  "clusters": [
    {
      "name": "クラスター名",
      "tags": ["#タグ1", "#タグ2", "#タグ3"]
    }
  ]
}

**ルール:**
- hashtagsは6〜10件生成してください
- clustersは2〜4件生成してください
- 実際に使われているリアルなハッシュタグを提案してください
- 日本語で回答してください`
}
