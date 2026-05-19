'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageSquare, Send, Loader2, Bot, User, Plus, Trash2 } from 'lucide-react'
import { cn, generateId } from '@/lib/utils'
import { store } from '@/lib/store'
import type { ChatSession, ChatMessage } from '@/types'

export default function ChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [streamText, setStreamText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = store.getChatSessions()
    setSessions(saved)
    if (saved.length > 0) setActiveSessionId(saved[0].id)
  }, [])

  const activeSession = sessions.find(s => s.id === activeSessionId)

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [activeSession?.messages, streamText])

  function createNewSession() {
    const session: ChatSession = {
      id: generateId(),
      title: '新しい会話',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updated = [session, ...sessions]
    setSessions(updated)
    setActiveSessionId(session.id)
    store.saveChatSession(session)
  }

  function deleteSession(id: string) {
    const updated = sessions.filter(s => s.id !== id)
    setSessions(updated)
    store.deleteChatSession(id)
    if (activeSessionId === id) {
      setActiveSessionId(updated[0]?.id ?? null)
    }
  }

  async function handleSend() {
    if (!input.trim() || streaming) return

    let session = activeSession
    if (!session) {
      const newSession: ChatSession = {
        id: generateId(),
        title: input.slice(0, 30),
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      session = newSession
      const updated = [newSession, ...sessions]
      setSessions(updated)
      setActiveSessionId(newSession.id)
    }

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: input,
      createdAt: new Date().toISOString(),
    }

    const updatedMessages = [...session.messages, userMsg]
    const updatedSession = {
      ...session,
      messages: updatedMessages,
      title: session.messages.length === 0 ? input.slice(0, 30) : session.title,
      updatedAt: new Date().toISOString(),
    }

    setSessions(prev => prev.map(s => s.id === updatedSession.id ? updatedSession : s))
    setInput('')
    setStreaming(true)
    setStreamText('')

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      })

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      let fullText = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.slice(6))
                fullText += data.text
                setStreamText(fullText)
              } catch {}
            }
          }
        }
      }

      const assistantMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: fullText,
        createdAt: new Date().toISOString(),
      }

      const finalSession = {
        ...updatedSession,
        messages: [...updatedMessages, assistantMsg],
        updatedAt: new Date().toISOString(),
      }
      setSessions(prev => prev.map(s => s.id === finalSession.id ? finalSession : s))
      store.saveChatSession(finalSession)
    } finally {
      setStreaming(false)
      setStreamText('')
    }
  }

  return (
    <div className="h-[calc(100vh-7rem)] flex gap-4 max-w-6xl mx-auto">
      {/* Session List */}
      <div className="w-56 shrink-0 bg-card border border-border rounded-xl flex flex-col overflow-hidden">
        <div className="p-3 border-b border-border">
          <button
            onClick={createNewSession}
            className="w-full flex items-center gap-2 px-3 py-2 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            新しい会話
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sessions.map(session => (
            <div
              key={session.id}
              className={cn(
                'group flex items-center gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors',
                session.id === activeSessionId
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted-foreground hover:bg-card-hover'
              )}
              onClick={() => setActiveSessionId(session.id)}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span className="flex-1 truncate">{session.title}</span>
              <button
                onClick={e => { e.stopPropagation(); deleteSession(session.id) }}
                className="opacity-0 group-hover:opacity-100 text-muted hover:text-danger transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {sessions.length === 0 && (
            <p className="text-xs text-muted text-center py-4">会話がありません</p>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-card border border-border rounded-xl flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!activeSession || activeSession.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Bot className="w-12 h-12 text-muted mb-4" />
              <h3 className="text-lg font-semibold mb-2">AIインサイト</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                SNSマーケティングに関する質問をどうぞ。トレンド分析、ペルソナ作成、競合分析など何でもお聞きください。
              </p>
            </div>
          ) : (
            <>
              {activeSession.messages.map(msg => (
                <div key={msg.id} className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : '')}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-accent" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-card-hover'
                    )}
                  >
                    <pre className="whitespace-pre-wrap font-sans">{msg.content}</pre>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-muted/20 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {streaming && streamText && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-accent" />
                  </div>
                  <div className="max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed bg-card-hover">
                    <pre className="whitespace-pre-wrap font-sans">{streamText}</pre>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="メッセージを入力..."
              disabled={streaming}
              className="flex-1 px-4 py-2.5 bg-input-bg border border-input-border rounded-lg text-sm focus:outline-none focus:border-input-focus transition-colors disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={streaming || !input.trim()}
              className="px-4 py-2.5 bg-accent hover:bg-accent-hover text-accent-foreground rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {streaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
