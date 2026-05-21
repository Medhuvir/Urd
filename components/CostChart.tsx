'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { modelBreakdown, formatCost } from '@/lib/mockData'

const MODEL_COLORS: Record<string, string> = {
  'claude-opus-4-7': '#FF5E1A',
  'claude-sonnet-4-6': '#CC4C16',
  'claude-haiku-4-5': '#FF8050',
  'gemini-2.0-flash': '#C8C6C0',
  'gemini-1.5-pro': '#6B6B6B',
  'gemini-1.5-flash': '#383838',
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { model: string; cost: number } }>
}) {
  if (!active || !payload || !payload.length) return null
  const entry = payload[0]
  return (
    <div
      style={{
        background: '#161616',
        border: '0.5px solid rgba(245,243,238,0.12)',
        borderRadius: '2px',
        padding: '10px 14px',
      }}
    >
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--dn-gray-mid)',
          marginBottom: '6px',
          fontWeight: 500,
        }}
      >
        {entry.name}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '20px',
          color: 'var(--dn-white)',
          letterSpacing: '0.04em',
        }}
      >
        {formatCost(entry.value)}
      </div>
    </div>
  )
}

export default function CostChart() {
  const totalCost = modelBreakdown.reduce((a, m) => a + m.cost, 0)
  const data = modelBreakdown.map(m => ({ model: m.model, cost: m.cost, provider: m.provider }))

  return (
    <div
      style={{
        background: 'var(--dn-gray-dark)',
        border: '0.5px solid var(--dn-border)',
        borderRadius: '2px',
        padding: '28px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Section label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '28px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--dn-gray-mid)',
            fontWeight: 500,
            whiteSpace: 'nowrap',
          }}
        >
          02b — Cost Distribution
        </span>
        <div style={{ flex: 1, height: '0.5px', background: 'var(--dn-border)' }} />
      </div>

      {/* Donut chart */}
      <div style={{ width: '100%', height: 200, position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              dataKey="cost"
              nameKey="model"
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.model}
                  fill={MODEL_COLORS[entry.model] ?? '#444'}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--dn-gray-mid)',
              marginBottom: '2px',
            }}
          >
            Total
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '28px',
              color: 'var(--dn-white)',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            {formatCost(totalCost)}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {data.map(entry => {
          const pct = ((entry.cost / totalCost) * 100).toFixed(1)
          return (
            <div
              key={entry.model}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: MODEL_COLORS[entry.model] ?? '#444',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  color: 'var(--dn-gray-light)',
                  flex: 1,
                  minWidth: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {entry.model}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '12px',
                  color: 'var(--dn-gray-mid)',
                  letterSpacing: '0.04em',
                  flexShrink: 0,
                }}
              >
                {pct}%
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '12px',
                  color: entry.provider === 'claude' ? 'var(--dn-orange)' : 'var(--dn-gray-light)',
                  letterSpacing: '0.04em',
                  flexShrink: 0,
                  minWidth: '44px',
                  textAlign: 'right',
                }}
              >
                {formatCost(entry.cost)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
