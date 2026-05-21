'use client'

interface StatCardProps {
  label: string
  value: string
  subvalue?: string
  trend?: number // positive or negative percentage
  accent?: boolean // whether to show orange treatment
}

export default function StatCard({ label, value, subvalue, trend, accent }: StatCardProps) {
  const hasTrend = trend !== undefined
  const isPositive = hasTrend && trend >= 0

  return (
    <div
      style={{
        background: 'var(--dn-gray-dark)',
        border: '0.5px solid var(--dn-border)',
        borderRadius: '2px',
        padding: '24px 28px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        position: 'relative',
        overflow: 'hidden',
        flex: 1,
        minWidth: 0,
      }}
    >
      {/* Left orange accent line */}
      {accent && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'var(--dn-orange)',
          }}
        />
      )}

      {/* Eyebrow label */}
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '9px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--dn-gray-mid)',
          fontWeight: 500,
        }}
      >
        {label}
      </div>

      {/* Value */}
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '48px',
          lineHeight: 1,
          color: 'var(--dn-white)',
          letterSpacing: '0.02em',
          marginTop: '2px',
        }}
      >
        {value}
      </div>

      {/* Subvalue / trend row */}
      {(subvalue || hasTrend) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginTop: '2px',
          }}
        >
          {subvalue && (
            <span
              style={{
                fontSize: '11px',
                color: 'var(--dn-gray-mid)',
                fontWeight: 400,
              }}
            >
              {subvalue}
            </span>
          )}

          {hasTrend && (
            <span
              style={{
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.04em',
                color: isPositive ? 'var(--dn-orange)' : 'var(--dn-gray-mid)',
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
              }}
            >
              <span style={{ fontSize: '9px' }}>{isPositive ? '▲' : '▼'}</span>
              {Math.abs(trend).toFixed(1)}%
            </span>
          )}
        </div>
      )}
    </div>
  )
}
