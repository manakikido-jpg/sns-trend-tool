import { getMockChatResponse } from '@/lib/mock/chat'
import { ai, MODEL } from '@/lib/gemini'
import { CHAT_SYSTEM_PROMPT } from '@/lib/prompts/chat-insight'

export async function POST(request: Request) {
  const { messages } = await request.json()
  const lastMessage = messages?.[messages.length - 1]?.content || ''

  if (!process.env.GEMINI_API_KEY) {
    return streamMockResponse(lastMessage)
  }

  try {
    const geminiMessages = messages.map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

    const response = await ai.models.generateContentStream({
      model: MODEL,
      contents: geminiMessages,
      config: {
        systemInstruction: CHAT_SYSTEM_PROMPT,
        tools: [{ googleSearch: {} }],
        temperature: 0.8,
      },
    })

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of response) {
            const text = chunk.text ?? ''
            if (text) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`))
            }
          }
        } catch (e) {
          console.error('Gemini stream error:', e)
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  } catch (e) {
    console.error('Gemini chat error:', e)
    return streamMockResponse(lastMessage)
  }
}

function streamMockResponse(userMessage: string) {
  const fullResponse = getMockChatResponse(userMessage)
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const chars = fullResponse.split('')
      for (let i = 0; i < chars.length; i++) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chars[i] })}\n\n`))
        await new Promise(r => setTimeout(r, 8))
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'))
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
