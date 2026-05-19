import { NextResponse } from 'next/server'
import { getMockTemplates } from '@/lib/mock/templates'
import { ai, MODEL } from '@/lib/gemini'
import { buildTemplatePrompt } from '@/lib/prompts/template-generation'
import { parseJsonFromText } from '@/lib/parse-json'
import { generateId } from '@/lib/utils'

export async function POST(request: Request) {
  const { keyword, platform, templateTypes } = await request.json()
  const kw = keyword || 'マーケティング'
  const pf = platform || 'x'
  const types = templateTypes || ['対比型', '数字訴求型', '共感型']

  if (!process.env.GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 1500))
    return NextResponse.json(getMockTemplates(kw, pf, types))
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildTemplatePrompt(kw, pf, types),
      config: { temperature: 0.9 },
    })
    const text = response.text ?? ''
    const data = parseJsonFromText(text) as { templates: Array<Record<string, unknown>> }
    const templates = data.templates.map(t => ({
      ...t,
      id: generateId(),
      platform: pf === 'all' ? 'x' : pf,
    }))
    return NextResponse.json({ templates, keyword: kw, generatedAt: new Date().toISOString() })
  } catch (e) {
    console.error('Gemini template error:', e)
    return NextResponse.json(getMockTemplates(kw, pf, types))
  }
}
