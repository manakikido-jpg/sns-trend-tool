export type Platform = 'youtube' | 'instagram' | 'tiktok' | 'x' | 'web' | 'all'

export type AnalysisType = 'trend' | 'template' | 'risk' | 'sentiment' | 'chat'

export type TemplateType = '対比型' | '数字訴求型' | '共感型' | '質問型' | 'ストーリー型'

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

export type Sentiment = 'positive' | 'negative' | 'neutral' | 'mixed' | 'controversial'

export type Period = '24h' | '7d' | '30d'

export interface TrendItem {
  keyword: string
  volumeIndicator: number
  sentiment: Sentiment
  platform: Platform
  relatedHashtags: string[]
  sourceUrls: string[]
  description: string
}

export interface SurgeAlert {
  keyword: string
  changeDescription: string
  platform: Platform
  severity: 'info' | 'warning' | 'critical'
}

export interface TrendDiscoveryResult {
  trends: TrendItem[]
  surgeAlerts: SurgeAlert[]
  analyzedAt: string
}

export interface HashtagItem {
  tag: string
  estimatedPopularity: number
  category: string
}

export interface HashtagCluster {
  name: string
  tags: string[]
}

export interface HashtagResult {
  hashtags: HashtagItem[]
  clusters: HashtagCluster[]
}

export interface TemplateItem {
  id: string
  type: TemplateType
  content: string
  characterCount: number
  hashtags: string[]
  explanation: string
  platform: Platform
}

export interface TemplateGenerationResult {
  templates: TemplateItem[]
  keyword: string
  generatedAt: string
}

export interface RiskIssue {
  category: string
  description: string
  suggestion: string
}

export interface RiskCheckResult {
  riskScore: number
  riskLevel: RiskLevel
  issues: RiskIssue[]
  revisedText?: string
  checkedAt: string
}

export interface KeyOpinion {
  summary: string
  sentiment: Sentiment
  source: string
}

export interface SentimentResult {
  overall: Sentiment
  breakdown: {
    positive: number
    negative: number
    neutral: number
  }
  keyOpinions: KeyOpinion[]
  aiClassification?: {
    category: string
    confidence: number
  }
  analyzedAt: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  metadata?: Record<string, unknown>
  createdAt: string
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

export interface Analysis {
  id: string
  type: AnalysisType
  title: string
  inputData: Record<string, unknown>
  resultData: Record<string, unknown>
  platform?: Platform
  isBookmarked: boolean
  createdAt: string
}

export interface SavedTemplate {
  id: string
  analysisId?: string
  platform: Platform
  templateType: TemplateType
  content: string
  tags: string[]
  createdAt: string
}
