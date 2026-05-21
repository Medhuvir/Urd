'use client'

import { useState } from 'react'
import StatCard from '@/components/StatCard'
import UsageChart from '@/components/UsageChart'
import ModelBreakdown from '@/components/ModelBreakdown'
import CostChart from '@/components/CostChart'
import RecentRequests from '@/components/RecentRequests'
import {
  summaryTotals,
  formatTokens,
  formatCost,
  formatNumber,
} from '@/lib/mockData'

// ─── DN Logo Mark ─────────────────────────────────────────────────────────────
function DnMark({ height = 28 }: { height?: number }) {
  const aspect = 808.74 / 880.46
  const width = Math.round(height * aspect)
  return (
    <svg
      viewBox="0 0 808.74 880.46"
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DN Creative mark"
    >
      <path
        fill="#F5F3EE"
        d="M483.25,334.48l206.42,241.28.31-574.37,118.76.12-.36,878.96-325.6-375.94-259.8,325.38c-17.87,16.82-37.4,26.87-61.91,27.91l-161.08-.44L.33,0l160.59.19c23.84.03,43.7,11.97,57.21,30.84l236.91,278.95-61.34,76.52L151.03,107.85c-7.44-12.39-17.88-15.78-35.51-13.86l-.03,658.43c13.06,1.32,23.67.74,36.1-2.51l331.66-415.43Z"
      />
    </svg>
  )
}

// ─── Section Label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '20px',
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
        {children}
      </span>
      <div
        style={{
          flex: 1,
          height: '0.5px',
          background: 'var(--dn-border)',
        }}
      />
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d')

  const t = summaryTotals

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dn-black)' }}>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header
        className="topo-texture"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--dn-black)',
          borderBottom: '0.5px solid var(--dn-border)',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 40px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '0',
          }}
        >
          {/* Logo + wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <DnMark height={28} />
            <div
              style={{
                width: '0.5px',
                height: '28px',
                background: 'rgba(245,243,238,0.14)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '17px',
                  letterSpacing: '0.14em',
                  color: 'var(--dn-white)',
                  lineHeight: 1,
                }}
              >
                DN·CREATIVE
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '9px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--dn-gray-mid)',
                  fontWeight: 400,
                  lineHeight: 1,
                }}
              >
                AI Usage Dashboard
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Right controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--dn-gray-mid)',
                fontWeight: 500,
              }}
            >
              Claude&nbsp;+&nbsp;Gemini
            </div>

            <div
              style={{
                width: '0.5px',
                height: '20px',
                background: 'rgba(245,243,238,0.10)',
              }}
            />

            {/* Date range selector */}
            <div style={{ display: 'flex', gap: '2px' }}>
              {(['7d', '30d', '90d'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => setDateRange(range)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    padding: '5px 10px',
                    borderRadius: '1px',
                    border: 'none',
                    cursor: 'pointer',
                    background: dateRange === range
                      ? 'var(--dn-orange)'
                      : 'rgba(245,243,238,0.05)',
                    color: dateRange === range
                      ? '#fff'
                      : 'var(--dn-gray-mid)',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ───────────────────────────────────────────────────── */}
      <main
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '48px 40px 80px',
        }}
      >

        {/* ── Section 1: Stat Cards ─────────────────────────────────────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            marginBottom: '40px',
            background: 'var(--dn-border)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <StatCard
            label="Total Tokens"
            value={formatTokens(t.totalTokens)}
            subvalue={`${t.claudePercent}% Claude · ${t.geminiPercent}% Gemini`}
            trend={4.2}
            accent
          />
          <StatCard
            label="Total Cost"
            value={formatCost(t.totalCost)}
            subvalue={`Claude ${formatCost(t.claudeCost)} · Gemini ${formatCost(t.geminiCost)}`}
            trend={-2.1}
          />
          <StatCard
            label="Total Requests"
            value={formatNumber(t.totalRequests)}
            subvalue={`${formatNumber(t.claudeRequests)} Claude · ${formatNumber(t.geminiRequests)} Gemini`}
            trend={8.7}
          />
          <StatCard
            label="Active Models"
            value={String(t.activeModels)}
            subvalue="3 Claude · 3 Gemini"
          />
        </div>

        {/* ── Section 2: Usage Chart ─────────────────────────────────────────── */}
        <div
          style={{
            background: 'var(--dn-gray-dark)',
            border: '0.5px solid var(--dn-border)',
            borderRadius: '2px',
            padding: '28px',
            marginBottom: '2px',
          }}
        >
          <SectionLabel>01 — Token Usage · {dateRange === '7d' ? '7' : dateRange === '30d' ? '30' : '90'} Days</SectionLabel>
          <UsageChart />
        </div>

        {/* ── Divider gap ───────────────────────────────────────────────────── */}
        <div style={{ height: '40px' }} />

        {/* ── Section 3: Model Breakdown + Cost Chart ───────────────────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2px',
            marginBottom: '40px',
          }}
        >
          {/* 60/40 split on wider screens */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)',
              gap: '2px',
            }}
          >
            <ModelBreakdown />
            <CostChart />
          </div>
        </div>

        {/* ── Section 4: Recent Requests ────────────────────────────────────── */}
        <div>
          <SectionLabel>03 — Recent Requests</SectionLabel>
          <RecentRequests />
        </div>

      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: '0.5px solid var(--dn-border)',
          padding: '20px 40px',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <DnMark height={18} />
          <div
            style={{
              width: '0.5px',
              height: '16px',
              background: 'rgba(245,243,238,0.10)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--dn-gray-mid)',
              fontWeight: 500,
            }}
          >
            DN Creative LLC
          </span>
          <div
            style={{
              width: '0.5px',
              height: '16px',
              background: 'rgba(245,243,238,0.08)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '0.06em',
              color: 'var(--dn-gray-mid)',
              opacity: 0.6,
            }}
          >
            AI Usage Dashboard · v1.0
          </span>
          <div style={{ flex: 1 }} />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--dn-gray-mid)',
              opacity: 0.4,
            }}
          >
            Dan Nemirovsky
          </span>
        </div>
      </footer>

    </div>
  )
}
