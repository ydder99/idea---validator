import React from 'react'

export default function Landing({ onStart }) {
  return (
    <div style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 32px', textAlign: 'center',
      position: 'relative', zIndex: 1,
    }}>
      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'rgba(59,130,246,0.1)',
        border: '1px solid rgba(59,130,246,0.25)',
        color: 'var(--blue2)',
        padding: '6px 16px', borderRadius: 20,
        fontSize: 12, fontWeight: 600,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        marginBottom: 28,
      }}>
        <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--blue)', animation: 'pulse 2s infinite' }} />
        AI-Powered Validation
      </div>

      {/* Headline */}
      <h1 className="fade-up" style={{
        fontSize: 'clamp(40px, 6vw, 80px)',
        fontWeight: 900, lineHeight: 1.05,
        marginBottom: 24, letterSpacing: '-0.03em',
      }}>
        Validate Your Startup Idea<br />
        <span style={{
          background: 'linear-gradient(135deg, var(--blue2), var(--violet2), var(--cyan))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Before You Build It
        </span>
      </h1>

      <p className="fade-up d1" style={{ fontSize: 'clamp(16px,2vw,20px)', color: 'var(--text2)', maxWidth: 560, margin: '0 auto 44px', lineHeight: 1.7 }}>
        Submit your idea, get a detailed AI score, and discover exactly what needs to improve — in under 60 seconds.
      </p>

      {/* CTAs */}
      <div className="fade-up d2" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 72 }}>
        <button className="btn-lg btn-primary" onClick={onStart}>Validate My Idea →</button>
        <button className="btn-lg btn-ghost" style={{ border: '1.5px solid var(--border2)' }}
          onClick={onStart}>See Examples</button>
      </div>

      {/* 3 Steps */}
      <div className="steps-row fade-up d3" style={{
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
        gap: 20, maxWidth: 860, width: '100%',
      }}>
        {[
          { num: '01', icon: '📝', title: 'Submit Your Idea', desc: 'Fill in a quick 4-step wizard covering your idea, market, model, and upload an optional image.' },
          { num: '02', icon: '🤖', title: 'AI Scores It',    desc: 'Our AI analyzes problem strength, market size, competition, monetization, and execution difficulty.' },
          { num: '03', icon: '📊', title: 'Get Your Report', desc: 'Receive a detailed breakdown with strengths, gaps, and actionable steps to strengthen your idea.' },
        ].map(s => (
          <div key={s.num} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 'var(--r)', padding: '28px 24px', textAlign: 'left',
            position: 'relative', overflow: 'hidden',
            transition: 'border-color 0.3s, transform 0.3s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--blue)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--blue), var(--violet))' }} />
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--blue2)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 12 }}>{s.num}</div>
            <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{s.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="fade-up d4" style={{
        display: 'flex', gap: 40, justifyContent: 'center',
        marginTop: 60, paddingTop: 48, borderTop: '1px solid var(--border)',
        flexWrap: 'wrap',
      }}>
        {[
          ['2,400+', 'Ideas Validated'],
          ['87%',    'Founders Improved Their Ideas'],
          ['4.9★',   'Average Rating'],
          ['< 60s',  'To Get Your Score'],
        ].map(([v, k]) => (
          <div key={k} style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: 32, fontWeight: 800,
              background: 'linear-gradient(135deg, var(--blue2), var(--violet2))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>{v}</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>{k}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
