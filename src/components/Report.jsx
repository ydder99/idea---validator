import React, { useState, useEffect } from 'react'
import { ScoreCircle } from './Shared'
import { useToast } from './Toast'

export default function Report({ idea, onBack, onNewIdea }) {
  const [animated, setAnimated] = useState(false)
  const toast = useToast()
  useEffect(() => { setTimeout(() => setAnimated(true), 200) }, [])

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', padding: '48px 32px', position: 'relative', zIndex: 1 }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="btn-action ghost" style={{ border: '1.5px solid var(--border)' }} onClick={onBack}>← Dashboard</button>
        <span style={{ fontSize: 13, color: 'var(--text3)' }}>Validation Report</span>
      </div>

      {/* Header Card */}
      <div className="fade-up" style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 'var(--r-lg)', padding: 36, marginBottom: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,var(--blue),var(--violet),var(--cyan))' }} />

        {/* Top Row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
          {idea.imageUrl
            ? <img src={idea.imageUrl} alt={idea.title} style={{ width: 100, height: 100, borderRadius: 12, objectFit: 'cover', border: '2px solid var(--border)', flexShrink: 0 }} />
            : <div style={{ width: 100, height: 100, borderRadius: 12, background: 'linear-gradient(135deg,var(--blue),var(--violet))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, flexShrink: 0 }}>💡</div>
          }
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>{idea.title}</div>
            <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>{idea.description}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {idea.tags && idea.tags.map(t => (
                <span key={t} style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: 'rgba(59,130,246,0.1)', color: 'var(--blue2)', border: '1px solid rgba(59,130,246,0.2)' }}>{t}</span>
              ))}
              {idea.category && <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: 'rgba(59,130,246,0.1)', color: 'var(--blue2)', border: '1px solid rgba(59,130,246,0.2)' }}>{idea.category}</span>}
              {idea.model && <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: 'rgba(59,130,246,0.1)', color: 'var(--blue2)', border: '1px solid rgba(59,130,246,0.2)' }}>{idea.model}</span>}
            </div>
          </div>
          <ScoreCircle score={animated ? idea.score : 0} />
        </div>

        {/* Score Bars */}
        <div className="score-bars" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
          {[
            ['Problem Strength', idea.scores?.problem    || 0],
            ['Market Demand',    idea.scores?.market      || 0],
            ['Competition',      idea.scores?.competition || 0],
            ['Monetization',     idea.scores?.monetization|| 0],
            ['Execution',        idea.scores?.execution   || 0],
          ].map(([name, val]) => (
            <div key={name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)' }}>{name}</span>
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--mono)' }}>{val}/100</span>
              </div>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 3, transition: 'width 1s ease',
                  width: animated ? val + '%' : '0%',
                  background: val >= 75 ? 'var(--green)' : val >= 50 ? 'var(--yellow)' : 'var(--red)',
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="report-sections fade-up d1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Section title="✅ Strengths" color="var(--green)" items={idea.strengths} />
        <Section title="⚠️ Weaknesses" color="var(--red)" items={idea.weaknesses} />
      </div>

      {/* Gaps */}
      <div className="fade-up d2" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 24, marginBottom: 16 }}>
        <SectionTitle title="🕳️ Missing Gaps" color="var(--yellow)" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {(idea.gaps || []).map((s, i) => <Item key={i} icon="→" text={s} />)}
        </div>
      </div>

      {/* Suggestions */}
      <div className="fade-up d3" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 24, marginBottom: 24 }}>
        <SectionTitle title="🚀 Suggestions to Improve" color="var(--blue2)" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(idea.suggestions || []).map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
              <span style={{ color: 'var(--blue2)', fontWeight: 700, fontFamily: 'var(--mono)', flexShrink: 0 }}>
                {String(i + 1).padStart(2, '0')}.
              </span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="fade-up d4" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn-action primary" onClick={onNewIdea}>+ Validate Another Idea</button>
        <button className="btn-action ghost" style={{ border: '1.5px solid var(--border)' }} onClick={() => toast('📋 Copy the URL to share!', 'info')}>🔗 Share</button>
        <button className="btn-action ghost" style={{ border: '1.5px solid var(--border)' }} onClick={onBack}>View Dashboard</button>
      </div>
    </div>
  )
}

function SectionTitle({ title, color }) {
  return (
    <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 16, color }}>
      {title}
    </div>
  )
}

function Section({ title, color, items = [] }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 24 }}>
      <SectionTitle title={title} color={color} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((s, i) => <Item key={i} icon="✦" text={s} />)}
      </div>
    </div>
  )
}

function Item({ icon, text }) {
  return (
    <div style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
      <span style={{ flexShrink: 0, fontSize: 14, marginTop: 1 }}>{icon}</span>
      {text}
    </div>
  )
}
