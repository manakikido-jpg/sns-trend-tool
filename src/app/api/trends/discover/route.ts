import { NextResponse } from 'next/server'
import { getMockTrends } from '@/lib/mock/trends'
import { ai, MODEL } from '@/lib/gemini'
import { buildTrendDiscoveryPrompt } from '@/lib/prompts/trend-discovery'
import { parseJsonFromText } from '@/lib/parse-json'

export async function POST(request: Request) {
  const { keyword, platform, period } = await request.json()
  const kw = keyword || 'マーケティング'
  const pf = platform || 'all'
  const pd = period || '7d'

  if (!process.env.GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 1200))
    return NextResponse.json(getMockTrends(kw, pf))
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildTrendDiscoveryPrompt(kw, pf, pd),
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    })
    const text = response.text ?? ''
    const data = parseJsonFromText(text)
    return NextResponse.json(data)
  } catch (e) {
    console.error('Gemini trend discovery error:', e)
    return NextResponse.json(getMockTrends(kw, pf))
  }
}
