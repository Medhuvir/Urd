'use client'

import { modelBreakdown, formatTokens, formatCost } from '@/lib/mockData'

export default function ModelBreakdown() {
  const claudeModels = modelBreakdown.filter(m => m.provider === 'claude')
  const geminiModels = modelBreakdown.filter(m => m.provider === 'gemini')
  const maxTokens = Math.max(...modelBreakdown.map(m => m.tokens))

  function ProviderSection({
    models,
    provider,
  }: {
    models: typeof modelBreakdown
    provider: 'claude' | 'gemini'
  }) {
    const barColor = provider === 'claude' ? 'var(--dn-orange)' : 'var(--dn-gray-light)'
    const barBg = provider === 'claude' ? 'rgba(255,94,26,0.10)' : 'rgba(200,198,192,0.08)'
    const label = provider === 'claude' ? 'Claude' : 'Google Gemini'

    return (
      <div style={{ marginBottom: '24px' }}>
        {/* Provider heading */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          <div
            style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: barColor,
              flexShrink: 0,
            }}
          />
          <span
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
          </span>
          <div
            style={{
              flex: 1,
              height: '0.5px',
              background: 'var(--dn-border)',
            }}
          />
        </div>

        {/* Model rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {models.map(model => {
            const pct = (model.tokens / maxTokens) * 100
            return (
              <div key={model.model}>
                {/* Row header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '5px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '11px',
                      color: 'var(--dn-white)',
                      fontWeight: 400,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {model.model}
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '16px',
                      alignItems: 'baseline',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '13px',
                        color: 'var(--dn-gray-light)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {formatTokens(model.tokens)}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '13px',
                        color: provider === 'claude' ? 'var(--dn-orange)' : 'var(--dn-gray-light)',
                        letterSpacing: '0.04em',
                        minWidth: '44px',
                        textAlign: 'right',
                      }}
                    >
                      {formatCost(model.cost)}
                    </span>
                  </div>
                </div>

                {/* Bar track */}
                <div
                  style={{
                    width: '100%',
                    height: '3px',
                    background: barBg,
                    borderRadius: '2px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: barColor,
                      borderRadius: '2px',
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>

                {/* Requests */}
                <div
                  style={{
                    marginTop: '4px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    color: 'var(--dn-gray-mid)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {model.requests.toLocaleString()} requests
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        background: 'var(--dn-gray-dark)',
        border: '0.5px solid var(--dn-border)',
        borderRadius: '2px',
        padding: '28px',
        height: '100%',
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
          02 — Model Breakdown
        </span>
        <div style={{ flex: 1, height: '0.5px', background: 'var(--dn-border)' }} />
      </div>

      <ProviderSection models={claudeModels} provider="claude" />
      <ProviderSection models={geminiModels} provider="gemini" />
    </div>
  )
}
