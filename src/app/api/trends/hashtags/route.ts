import { NextResponse } from 'next/server'
import { getMockHashtags } from '@/lib/mock/trends'
import { ai, MODEL } from '@/lib/gemini'
import { buildHashtagPrompt } from '@/lib/prompts/trend-discovery'
import { parseJsonFromText } from '@/lib/parse-json'

export async function POST(request: Request) {
  const { keyword, platform } = await request.json()
  const kw = keyword || 'マーケティング'
  const pf = platform || 'all'

  if (!process.env.GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 800))
    return NextResponse.json(getMockHashtags(kw))
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildHashtagPrompt(kw, pf),
      config: { temperature: 0.7 },
    })
    const text = response.text ?? ''
    const data = parseJsonFromText(text)
    return NextResponse.json(data)
  } catch (e) {
    console.error('Gemini hashtag error:', e)
    return NextResponse.json(getMockHashtags(kw))
  }
}
