export function buildTemplatePrompt(keyword: string, platform: string, templateTypes: string[]) {
  const platformLimits: Record<string, string> = {
    x: 'X (Twitter): 280文字以内',
    instagram: 'Instagram: 2200文字以内、ハッシュタグ多めに',
    tiktok: 'TikTok: 300文字以内、若者向けカジュアルなトーン',
    youtube: 'YouTube: タイトル100文字 + 説明文',
  }

  const limit = platformLimits[platform] || 'X (Twitter): 280文字以内'

  return `あなたはSNSマーケティングのバズコンテンツ専門家です。

以下の条件でバズりやすい投稿テンプレートを生成してください。

**条件:**
- テーマ/キーワード: ${keyword}
- プラットフォーム: ${limit}
- テンプレートタイプ: ${templateTypes.join('、')}

**各テンプレートタイプの特徴:**
- 対比型: Before/After、NG vs OKの対比で注目を引く
- 数字訴求型: 具体的な数字・データで説得力を出す
- 共感型: 「あるある」共感で拡散を狙う
- 質問型: 問いかけでエンゲージメントを促す
- ストーリー型: ミニストーリーで感情を動かす

**必ず以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:**

{
  "templates": [
    {
      "type": "テンプレートタイプ名",
      "content": "投稿本文（改行含む）",
      "characterCount": 文字数,
      "hashtags": ["#ハッシュタグ1", "#ハッシュタグ2"],
      "explanation": "このテンプレートがバズりやすい理由（1-2文）"
    }
  ]
}

**ルール:**
- 指定された各テンプレートタイプに対してそれぞれ1つずつ生成
- 文字数制限を守ること
- 実際にバズりそうなリアルな内容にすること
- 絵文字を適度に使用すること
- 日本語で回答してください`
}
