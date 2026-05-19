export function buildSentimentPrompt(topic: string, platform: string) {
  return `あなたはSNS感情分析・世論分析の専門家です。

以下のトピックについて、SNS上での感情・反応を分析してください。

**トピック:** ${topic}
**プラットフォーム:** ${platform === 'all' ? '全プラットフォーム（X, Instagram, TikTok, YouTube, Web）' : platform}

**必ず以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:**

{
  "overall": "positive" | "negative" | "neutral" | "mixed" | "controversial",
  "breakdown": {
    "positive": 0-100のパーセンテージ,
    "negative": 0-100のパーセンテージ,
    "neutral": 0-100のパーセンテージ
  },
  "keyOpinions": [
    {
      "summary": "意見の要約（50-100文字）",
      "sentiment": "positive" | "negative" | "neutral",
      "source": "情報源（例: X (Twitter) の投稿分析）"
    }
  ],
  "aiClassification": {
    "category": "トピックの分類（例: 製品レビュー、社会問題、エンタメ等）",
    "confidence": 0.0-1.0の信頼度
  }
}

**ルール:**
- breakdownの合計は100になること
- keyOpinionsは4〜6件生成してください
- 各プラットフォームの特性を反映した分析をしてください
- 実際のSNSの傾向に基づいたリアルな分析をしてください
- 日本語で回答してください`
}
