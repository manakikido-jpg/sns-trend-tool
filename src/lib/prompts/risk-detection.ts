export function buildRiskCheckPrompt(draftText: string, platform: string) {
  return `あなたは企業SNS運用のリスク管理専門家です。

以下の投稿文案を炎上リスクの観点からチェックしてください。

**投稿文案:**
${draftText}

**プラットフォーム:** ${platform}

**チェック観点:**
- 誇大表現（景品表示法・薬機法違反の可能性）
- 差別的表現（性別、年齢、人種、障害等）
- 政治的・宗教的に敏感な内容
- 競合批判・比較広告リスク
- 著作権・商標権侵害の可能性
- 個人情報の漏洩リスク
- 炎上しやすい表現・トーン
- 誤解を招く表現

**必ず以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:**

{
  "riskScore": 0-100の数値,
  "riskLevel": "low" | "medium" | "high" | "critical",
  "issues": [
    {
      "category": "問題カテゴリ",
      "description": "問題の詳細説明",
      "suggestion": "改善提案"
    }
  ],
  "revisedText": "修正案（riskScoreが50以上の場合のみ。50未満はnull）"
}

**スコア基準:**
- 0-29: low（投稿OK）
- 30-49: medium（注意して投稿）
- 50-74: high（修正推奨）
- 75-100: critical（投稿非推奨）

**ルール:**
- issuesは必ず1件以上（問題がなくても軽微な注意点を1つ記載）
- revisedTextはriskScoreが50以上の場合のみ生成、元の意図を保ちつつ安全な表現に修正
- 日本語で回答してください`
}
