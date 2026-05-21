// ─── Types ───────────────────────────────────────────────────────────────────

export interface DailyUsage {
  date: string
  claudeTokens: number
  geminiTokens: number
  claudeCost: number
  geminiCost: number
  claudeRequests: number
  geminiRequests: number
}

export interface ModelData {
  model: string
  provider: 'claude' | 'gemini'
  tokens: number
  requests: number
  cost: number
}

export interface RecentRequest {
  id: string
  timestamp: string
  model: string
  provider: 'claude' | 'gemini'
  inputTokens: number
  outputTokens: number
  cost: number
  type: 'chat' | 'code' | 'analysis' | 'vision'
}

export interface SummaryTotals {
  totalTokens: number
  totalCost: number
  totalRequests: number
  claudeTokens: number
  geminiTokens: number
  claudeCost: number
  geminiCost: number
  claudeRequests: number
  geminiRequests: number
  claudePercent: number
  geminiPercent: number
  activeModels: number
}

// ─── Deterministic Seeded RNG ─────────────────────────────────────────────────
function seededRng(seed: number) {
  let s = seed
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

// ─── Daily Usage (last 30 days) ───────────────────────────────────────────────
function generateDailyUsage(): DailyUsage[] {
  const rng = seededRng(42)
  const days: DailyUsage[] = []

  const baseDate = new Date('2026-05-21')

  for (let i = 29; i >= 0; i--) {
    const d = new Date(baseDate)
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().slice(0, 10)

    // Day of week factor: lower on weekends
    const dow = d.getDay()
    const isWeekend = dow === 0 || dow === 6
    const dayFactor = isWeekend ? 0.45 : 1.0

    // Occasional spikes
    const claudeSpike = rng() > 0.85 ? 1.8 + rng() * 0.8 : 1.0
    const geminiSpike = rng() > 0.88 ? 1.6 + rng() * 0.6 : 1.0

    const claudeBase = 65000 + rng() * 18000
    const geminiBase = 20000 + rng() * 6000

    const claudeTokens = Math.round(claudeBase * dayFactor * claudeSpike)
    const geminiTokens = Math.round(geminiBase * dayFactor * geminiSpike)

    const claudeRequests = Math.round((8 + rng() * 22) * dayFactor * (claudeSpike * 0.6 + 0.4))
    const geminiRequests = Math.round((4 + rng() * 14) * dayFactor * (geminiSpike * 0.5 + 0.5))

    const claudeCost = parseFloat((claudeTokens * 0.0000345).toFixed(4))
    const geminiCost = parseFloat((geminiTokens * 0.0000255).toFixed(4))

    days.push({
      date: dateStr,
      claudeTokens,
      geminiTokens,
      claudeCost,
      geminiCost,
      claudeRequests,
      geminiRequests,
    })
  }

  return days
}

// ─── Model Breakdown ──────────────────────────────────────────────────────────
export const modelBreakdown: ModelData[] = [
  {
    model: 'claude-opus-4-7',
    provider: 'claude',
    tokens: 725000,
    requests: 312,
    cost: 32.50,
  },
  {
    model: 'claude-sonnet-4-6',
    provider: 'claude',
    tokens: 800000,
    requests: 842,
    cost: 18.40,
  },
  {
    model: 'claude-haiku-4-5',
    provider: 'claude',
    tokens: 385000,
    requests: 456,
    cost: 3.80,
  },
  {
    model: 'gemini-2.0-flash',
    provider: 'gemini',
    tokens: 402000,
    requests: 580,
    cost: 8.90,
  },
  {
    model: 'gemini-1.5-pro',
    provider: 'gemini',
    tokens: 183000,
    requests: 156,
    cost: 7.60,
  },
  {
    model: 'gemini-1.5-flash',
    provider: 'gemini',
    tokens: 100000,
    requests: 98,
    cost: 1.20,
  },
]

// ─── Recent Requests ──────────────────────────────────────────────────────────
export const recentRequests: RecentRequest[] = [
  {
    id: 'req_001',
    timestamp: '2026-05-21 14:38',
    model: 'claude-opus-4-7',
    provider: 'claude',
    inputTokens: 2840,
    outputTokens: 1120,
    cost: 0.1386,
    type: 'analysis',
  },
  {
    id: 'req_002',
    timestamp: '2026-05-21 13:52',
    model: 'gemini-2.0-flash',
    provider: 'gemini',
    inputTokens: 1560,
    outputTokens: 680,
    cost: 0.0562,
    type: 'chat',
  },
  {
    id: 'req_003',
    timestamp: '2026-05-21 13:14',
    model: 'claude-sonnet-4-6',
    provider: 'claude',
    inputTokens: 3200,
    outputTokens: 2100,
    cost: 0.0961,
    type: 'code',
  },
  {
    id: 'req_004',
    timestamp: '2026-05-21 12:40',
    model: 'gemini-1.5-pro',
    provider: 'gemini',
    inputTokens: 4800,
    outputTokens: 1200,
    cost: 0.1530,
    type: 'vision',
  },
  {
    id: 'req_005',
    timestamp: '2026-05-21 11:58',
    model: 'claude-haiku-4-5',
    provider: 'claude',
    inputTokens: 880,
    outputTokens: 420,
    cost: 0.0113,
    type: 'chat',
  },
  {
    id: 'req_006',
    timestamp: '2026-05-21 11:22',
    model: 'claude-sonnet-4-6',
    provider: 'claude',
    inputTokens: 2400,
    outputTokens: 1800,
    cost: 0.0756,
    type: 'code',
  },
  {
    id: 'req_007',
    timestamp: '2026-05-21 10:45',
    model: 'gemini-2.0-flash',
    provider: 'gemini',
    inputTokens: 920,
    outputTokens: 340,
    cost: 0.0325,
    type: 'chat',
  },
  {
    id: 'req_008',
    timestamp: '2026-05-21 10:08',
    model: 'claude-opus-4-7',
    provider: 'claude',
    inputTokens: 5200,
    outputTokens: 3100,
    cost: 0.2866,
    type: 'analysis',
  },
  {
    id: 'req_009',
    timestamp: '2026-05-21 09:33',
    model: 'gemini-1.5-flash',
    provider: 'gemini',
    inputTokens: 1100,
    outputTokens: 560,
    cost: 0.0422,
    type: 'chat',
  },
  {
    id: 'req_010',
    timestamp: '2026-05-21 09:02',
    model: 'claude-haiku-4-5',
    provider: 'claude',
    inputTokens: 640,
    outputTokens: 280,
    cost: 0.0075,
    type: 'code',
  },
]

// ─── Summary Totals ───────────────────────────────────────────────────────────
function computeSummary(): SummaryTotals {
  const claudeModels = modelBreakdown.filter(m => m.provider === 'claude')
  const geminiModels = modelBreakdown.filter(m => m.provider === 'gemini')

  const claudeTokens = claudeModels.reduce((a, m) => a + m.tokens, 0)
  const geminiTokens = geminiModels.reduce((a, m) => a + m.tokens, 0)
  const totalTokens = claudeTokens + geminiTokens

  const claudeCost = claudeModels.reduce((a, m) => a + m.cost, 0)
  const geminiCost = geminiModels.reduce((a, m) => a + m.cost, 0)
  const totalCost = parseFloat((claudeCost + geminiCost).toFixed(2))

  const claudeRequests = claudeModels.reduce((a, m) => a + m.requests, 0)
  const geminiRequests = geminiModels.reduce((a, m) => a + m.requests, 0)
  const totalRequests = claudeRequests + geminiRequests

  return {
    totalTokens,
    totalCost,
    totalRequests,
    claudeTokens,
    geminiTokens,
    claudeCost: parseFloat(claudeCost.toFixed(2)),
    geminiCost: parseFloat(geminiCost.toFixed(2)),
    claudeRequests,
    geminiRequests,
    claudePercent: parseFloat(((claudeTokens / totalTokens) * 100).toFixed(1)),
    geminiPercent: parseFloat(((geminiTokens / totalTokens) * 100).toFixed(1)),
    activeModels: modelBreakdown.length,
  }
}

// ─── Formatters ───────────────────────────────────────────────────────────────
export function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

export function formatCost(n: number): string {
  return `$${n.toFixed(2)}`
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-US')
}

// ─── Exports ──────────────────────────────────────────────────────────────────
export const dailyUsage: DailyUsage[] = generateDailyUsage()
export const summaryTotals: SummaryTotals = computeSummary()
