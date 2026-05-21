'use client'

import { recentRequests, formatCost } from '@/lib/mockData'

const TYPE_LABELS: Record<string, string> = {
  chat: 'Chat',
  code: 'Code',
  analysis: 'Analysis',
  vision: 'Vision',
}

export default function RecentRequests() {
  return (
    <div
      style={{
        background: 'var(--dn-gray-dark)',
        border: '0.5px solid var(--dn-border)',
        borderRadius: '2px',
        overflow: 'hidden',
      }}
    >
      {/* Table header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '130px 1fr 90px 90px 90px 72px 72px',
          gap: '0',
          padding: '10px 28px',
          borderBottom: '0.5px solid var(--dn-border)',
          background: 'var(--dn-surface)',
        }}
      >
        {['Time', 'Model', 'Provider', 'Input', 'Output', 'Cost', 'Type'].map((col) => (
          <div
            key={col}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--dn-gray-mid)',
              fontWeight: 500,
            }}
          >
            {col}
          </div>
        ))}
      </div>

      {/* Rows */}
      {recentRequests.map((req, i) => {
        const isEven = i % 2 === 0
        return (
          <div
            key={req.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '130px 1fr 90px 90px 90px 72px 72px',
              gap: '0',
              padding: '12px 28px',
              borderBottom: i < recentRequests.length - 1
                ? '0.5px solid rgba(245,243,238,0.04)'
                : 'none',
              background: isEven ? 'transparent' : 'rgba(245,243,238,0.015)',
              transition: 'background 0.15s',
            }}
          >
            {/* Time */}
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                color: 'var(--dn-gray-mid)',
                fontWeight: 400,
                letterSpacing: '0.01em',
              }}
            >
              {req.timestamp}
            </div>

            {/* Model */}
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                color: 'var(--dn-white)',
                fontWeight: 400,
                letterSpacing: '0.01em',
              }}
            >
              {req.model}
            </div>

            {/* Provider badge */}
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '9px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  padding: '2px 7px',
                  borderRadius: '1px',
                  background: req.provider === 'claude'
                    ? 'rgba(255,94,26,0.14)'
                    : 'rgba(200,198,192,0.10)',
                  color: req.provider === 'claude'
                    ? 'var(--dn-orange)'
                    : 'var(--dn-gray-light)',
                  border: req.provider === 'claude'
                    ? '0.5px solid rgba(255,94,26,0.25)'
                    : '0.5px solid rgba(200,198,192,0.18)',
                }}
              >
                {req.provider === 'claude' ? 'Claude' : 'Gemini'}
              </span>
            </div>

            {/* Input tokens */}
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'var(--dn-gray-light)',
                letterSpacing: '0.04em',
              }}
            >
              {req.inputTokens.toLocaleString()}
            </div>

            {/* Output tokens */}
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'var(--dn-gray-mid)',
                letterSpacing: '0.04em',
              }}
            >
              {req.outputTokens.toLocaleString()}
            </div>

            {/* Cost */}
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: req.provider === 'claude' ? 'var(--dn-orange)' : 'var(--dn-gray-light)',
                letterSpacing: '0.04em',
              }}
            >
              {formatCost(req.cost)}
            </div>

            {/* Type */}
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--dn-gray-mid)',
                fontWeight: 500,
              }}
            >
              {TYPE_LABELS[req.type] ?? req.type}
            </div>
          </div>
        )
      })}
    </div>
  )
}
