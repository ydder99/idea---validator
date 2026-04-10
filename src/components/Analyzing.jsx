import React from 'react'

const STEPS = [
  'Parsing your idea details…',
  'Scoring problem strength…',
  'Evaluating market demand…',
  'Analyzing competition & moat…',
  'Generating improvement report…',
]

export default function Analyzing({ currentStep }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - 60px)', gap: 24, textAlign: 'center',
      padding: 40, position: 'relative', zIndex: 1,
    }}>
      <div className="spinner" />
      <div style={{ fontSize: 22, fontWeight: 700 }}>Analyzing your idea…</div>
      <div style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 8 }}>Our AI is scoring your startup idea</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 320 }}>
        {STEPS.map((s, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            fontSize: 13, padding: '10px 14px', borderRadius: 8,
            background: i < currentStep ? 'rgba(16,185,129,0.05)' : i === currentStep ? 'rgba(59,130,246,0.05)' : 'var(--bg3)',
            border: `1px solid ${i < currentStep ? 'rgba(16,185,129,0.3)' : i === currentStep ? 'rgba(59,130,246,0.3)' : 'var(--border)'}`,
            color: i < currentStep ? 'var(--green)' : i === currentStep ? 'var(--blue2)' : 'var(--text2)',
            transition: 'all 0.3s',
          }}>
            <span style={{ fontSize: 16 }}>
              {i < currentStep ? '✅' : i === currentStep ? '⏳' : '⏸️'}
            </span>
            {s}
          </div>
        ))}
      </div>
    </div>
  )
}
