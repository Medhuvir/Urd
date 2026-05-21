'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { dailyUsage } from '@/lib/mockData'

function formatXTick(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatYTick(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`
  if (val >= 1_000) return `${(val / 1_000).toFixed(0)}K`
  return String(val)
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload || !payload.length) return null

  const d = new Date(label + 'T00:00:00')
  const dateLabel = d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div
      style={{
        background: '#161616',
        border: '0.5px solid rgba(245,243,238,0.12)',
        borderRadius: '2px',
        padding: '12px 16px',
        minWidth: '180px',
      }}
    >
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--dn-gray-mid)',
          marginBottom: '10px',
          fontWeight: 500,
        }}
      >
        {dateLabel}
      </div>
      {payload.map((entry) => (
        <div
          key={entry.name}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: entry.color,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '11px',
                color: 'var(--dn-gray-light)',
                fontWeight: 400,
              }}
            >
              {entry.name}
            </span>
          </div>
          <span
            style={{
              fontSize: '12px',
              fontFamily: 'var(--font-display)',
              color: 'var(--dn-white)',
              letterSpacing: '0.04em',
            }}
          >
            {formatYTick(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

function CustomLegend() {
  return (
    <div
      style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'flex-end',
        paddingRight: '4px',
        marginBottom: '4px',
      }}
    >
      {[
        { label: 'Claude', color: 'var(--dn-orange)' },
        { label: 'Gemini', color: 'var(--dn-gray-light)' },
      ].map(({ label, color }) => (
        <div
          key={label}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: color,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: '10px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--dn-gray-mid)',
              fontWeight: 500,
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function UsageChart() {
  // Show every 5th label to avoid crowding
  const tickIndices = dailyUsage.reduce<number[]>((acc, _, i) => {
    if (i === 0 || i === dailyUsage.length - 1 || i % 5 === 0) acc.push(i)
    return acc
  }, [])
  const tickDates = tickIndices.map(i => dailyUsage[i].date)

  return (
    <div style={{ width: '100%' }}>
      <CustomLegend />
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={dailyUsage}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="gradClaude" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF5E1A" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#FF5E1A" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradGemini" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C8C6C0" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#C8C6C0" stopOpacity={0.01} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="0"
              stroke="rgba(245,243,238,0.055)"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              ticks={tickDates}
              tickFormatter={formatXTick}
              tick={{
                fill: '#6B6B6B',
                fontSize: 10,
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 400,
              }}
              axisLine={{ stroke: 'rgba(245,243,238,0.06)' }}
              tickLine={false}
              dy={8}
            />

            <YAxis
              tickFormatter={formatYTick}
              tick={{
                fill: '#6B6B6B',
                fontSize: 10,
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 400,
              }}
              axisLine={false}
              tickLine={false}
              width={44}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: 'rgba(245,243,238,0.08)', strokeWidth: 1 }}
            />

            <Area
              type="monotone"
              dataKey="claudeTokens"
              name="Claude"
              stroke="#FF5E1A"
              strokeWidth={1.5}
              fill="url(#gradClaude)"
              dot={false}
              activeDot={{ r: 3, fill: '#FF5E1A', stroke: '#FF5E1A' }}
            />
            <Area
              type="monotone"
              dataKey="geminiTokens"
              name="Gemini"
              stroke="#C8C6C0"
              strokeWidth={1.5}
              fill="url(#gradGemini)"
              dot={false}
              activeDot={{ r: 3, fill: '#C8C6C0', stroke: '#C8C6C0' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
