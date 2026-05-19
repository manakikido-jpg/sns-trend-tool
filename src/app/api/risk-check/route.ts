import { NextResponse } from 'next/server'
import { getMockRiskCheck } from '@/lib/mock/risk-check'
import { ai, MODEL } from '@/lib/gemini'
import { buildRiskCheckPrompt } from '@/lib/prompts/risk-detection'
import { parseJsonFromText } from '@/lib/parse-json'

export async function POST(request: Request) {
  const { draftText, platform } = await request.json()
  const text = draftText || ''
  const pf = platform || 'x'

  if (!process.env.GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 1000))
    return NextResponse.json(getMockRiskCheck(text))
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildRiskCheckPrompt(text, pf),
      config: { temperature: 0.3 },
    })
    const responseText = response.text ?? ''
    const data = parseJsonFromText(responseText) as Record<string, unknown>
    return NextResponse.json({ ...data, checkedAt: new Date().toISOString() })
  } catch (e) {
    console.error('Gemini risk check error:', e)
    return NextResponse.json(getMockRiskCheck(text))
  }
}
