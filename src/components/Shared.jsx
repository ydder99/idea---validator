import React from 'react'
import { scoreColor, scoreLabel } from '../utils/ai'

// ── Score Circle ─────────────────────────────────────────
export function ScoreCircle({ score, size = 110 }) {
  const r = 44
  const c = 2 * Math.PI * r
  const pct = (score / 100) * c
  const col =
    score >= 75 ? '#10b981' :
    score >= 50 ? '#f59e0b' : '#ef4444'

  return (
    <div className="score-circle-wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: size, height: size, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <svg width={size} height={size} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={col} strokeWidth="6"
            strokeDasharray={`${pct} ${c}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1s ease' }}
          />
        </svg>
        <span style={{ fontSize: 32, fontWeight: 900, fontFamily: 'var(--mono)', color: col, lineHeight: 1, position: 'relative', zIndex: 1 }}>
          {score}
        </span>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text3)', position: 'relative', zIndex: 1 }}>
          / 100
        </span>
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color: col, textAlign: 'center' }}>
        {scoreLabel(score)}
      </span>
    </div>
  )
}

// ── Idea Card ────────────────────────────────────────────
const CATEGORY_EMOJI = {
  SaaS: '💡', EdTech: '🎓', FinTech: '💰',
  HealthTech: '❤️', CleanTech: '🌱', Marketplace: '🛒',
  Consumer: '👤', B2B: '🏢',
}

export function IdeaCard({ idea, onClick, onLike }) {
  const sc = scoreColor(idea.score)

  return (
    <div
      className="idea-card"
      onClick={() => onClick && onClick(idea)}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        overflow: 'hidden',
        transition: 'all 0.2s',
        cursor: 'pointer',
        marginBottom: 14,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--border2)'
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = 'var(--shadow)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Image / Placeholder */}
      {idea.imageUrl ? (
        <img
          src={idea.imageUrl} alt={idea.title}
          style={{ width: '100%', height: 140, objectFit: 'cover', background: 'var(--bg3)' }}
        />
      ) : (
        <div style={{
          width: '100%', height: 140,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 48,
          background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(124,58,237,0.1))',
        }}>
          {CATEGORY_EMOJI[idea.category] || '🚀'}
        </div>
      )}

      {/* Body */}
      <div style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3, flex: 1, marginRight: 12 }}>
            {idea.title}
          </div>
          <span className={`score-badge ${sc}`}>{idea.score}</span>
        </div>

        <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 12 }}>
          {idea.description.slice(0, 100)}…
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {idea.tags.slice(0, 2).map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 4,
              background: 'rgba(59,130,246,0.08)', color: 'var(--blue2)',
            }}>
              {t}
            </span>
          ))}
          <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 'auto' }}>{idea.model}</span>
          {onLike && (
            <button
              onClick={e => { e.stopPropagation(); onLike(idea.id) }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: idea.saved ? '#ef4444' : 'var(--text3)' }}
            >
              {idea.saved ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
