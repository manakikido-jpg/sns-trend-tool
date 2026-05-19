import type { Analysis, SavedTemplate, ChatSession } from '@/types'

const KEYS = {
  analyses: 'sns-trend:analyses',
  templates: 'sns-trend:templates',
  chatSessions: 'sns-trend:chat-sessions',
} as const

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function setItem<T>(key: string, value: T) {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}

export const store = {
  getAnalyses(): Analysis[] {
    return getItem<Analysis[]>(KEYS.analyses, [])
  },

  saveAnalysis(analysis: Analysis) {
    const analyses = this.getAnalyses()
    analyses.unshift(analysis)
    setItem(KEYS.analyses, analyses)
  },

  toggleBookmark(id: string) {
    const analyses = this.getAnalyses()
    const target = analyses.find(a => a.id === id)
    if (target) {
      target.isBookmarked = !target.isBookmarked
      setItem(KEYS.analyses, analyses)
    }
  },

  deleteAnalysis(id: string) {
    const analyses = this.getAnalyses().filter(a => a.id !== id)
    setItem(KEYS.analyses, analyses)
  },

  getSavedTemplates(): SavedTemplate[] {
    return getItem<SavedTemplate[]>(KEYS.templates, [])
  },

  saveTemplate(template: SavedTemplate) {
    const templates = this.getSavedTemplates()
    templates.unshift(template)
    setItem(KEYS.templates, templates)
  },

  deleteTemplate(id: string) {
    const templates = this.getSavedTemplates().filter(t => t.id !== id)
    setItem(KEYS.templates, templates)
  },

  getChatSessions(): ChatSession[] {
    return getItem<ChatSession[]>(KEYS.chatSessions, [])
  },

  saveChatSession(session: ChatSession) {
    const sessions = this.getChatSessions()
    const idx = sessions.findIndex(s => s.id === session.id)
    if (idx >= 0) {
      sessions[idx] = session
    } else {
      sessions.unshift(session)
    }
    setItem(KEYS.chatSessions, sessions)
  },

  deleteChatSession(id: string) {
    const sessions = this.getChatSessions().filter(s => s.id !== id)
    setItem(KEYS.chatSessions, sessions)
  },
}
