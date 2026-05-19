import { NextResponse } from 'next/server'
import { getMockSentiment } from '@/lib/mock/sentiment'
import { ai, MODEL } from '@/lib/gemini'
import { buildSentimentPrompt } from '@/lib/prompts/sentiment-analysis'
import { parseJsonFromText } from '@/lib/parse-json'

export async function POST(request: Request) {
  const { topic, platform } = await request.json()
  const tp = topic || 'マーケティング'
  const pf = platform || 'all'

  if (!process.env.GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 1300))
    return NextResponse.json(getMockSentiment(tp))
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildSentimentPrompt(tp, pf),
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.5,
      },
    })
    const text = response.text ?? ''
    const data = parseJsonFromText(text) as Record<string, unknown>
    return NextResponse.json({ ...data, analyzedAt: new Date().toISOString() })
  } catch (e) {
    console.error('Gemini sentiment error:', e)
    return NextResponse.json(getMockSentiment(tp))
  }
}
