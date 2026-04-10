import React, { useState } from 'react'
import { IdeaCard } from './Shared'
import { useToast } from './Toast'

export default function Dashboard({ ideas, onViewReport, onNewIdea, apiKey, setApiKey }) {
  const [section, setSection] = useState('all')
  const toast = useToast()

  const filtered =
    section === 'saved'  ? ideas.filter(i => i.saved) :
    section === 'strong' ? ideas.filter(i => i.score >= 75) :
    section === 'weak'   ? ideas.filter(i => i.score < 50) :
    ideas

  const avgScore = ideas.length
    ? Math.round(ideas.reduce((a, b) => a + b.score, 0) / ideas.length)
    : 0

  function handleSaveKey(val) {
    if (!val.startsWith('sk-')) { toast('Key must start with sk-ant-', 'error'); return }
    setApiKey(val)
    toast('🔑 API key saved!', 'success')
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 280px', minHeight: 'calc(100vh - 60px)' }}>

      {/* ── Sidebar ── */}
      <aside style={{ borderRight: '1px solid var(--border)', padding: '24px 16px', background: 'var(--bg2)' }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 10, paddingLeft: 8 }}>My Ideas</div>
          {[
            { k: 'all',    icon: '🏠', label: 'All Ideas',    count: ideas.length },
            { k: 'saved',  icon: '🔖', label: 'Saved',        count: ideas.filter(i => i.saved).length },
            { k: 'strong', icon: '🚀', label: 'Strong (75+)', count: ideas.filter(i => i.score >= 75).length },
            { k: 'weak',   icon: '⚠️', label: 'Needs Work',   count: ideas.filter(i => i.score < 50).length },
          ].map(({ k, icon, label, count }) => (
            <button key={k}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px',
                borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer',
                border: section === k ? '1px solid rgba(59,130,246,0.2)' : 'none',
                background: section === k ? 'rgba(59,130,246,0.1)' : 'none',
                color: section === k ? 'var(--blue2)' : 'var(--text2)',
                width: '100%', textAlign: 'left', marginBottom: 2, transition: 'all 0.15s',
              }}
              onClick={() => setSection(k)}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{icon}</span>
              {label}
              <span style={{ marginLeft: 'auto', fontSize: 11, fontFamily: 'var(--mono)', background: 'var(--card2)', padding: '2px 7px', borderRadius: 10, color: 'var(--text3)' }}>
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* Avg Score */}
        <div style={{ padding: '12px 10px', background: 'var(--card)', borderRadius: 8, border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Avg Score</div>
          <div style={{
            fontSize: 28, fontWeight: 800,
            color: avgScore >= 75 ? 'var(--green)' : avgScore >= 50 ? 'var(--yellow)' : 'var(--red)',
            fontFamily: 'var(--mono)',
          }}>{avgScore || '—'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)' }}>across {ideas.length} ideas</div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ padding: '28px 32px', overflowY: 'auto', maxHeight: 'calc(100vh - 60px)' }}>
        {/* API Key Banner */}
        {!apiKey && (
          <div className="settings-banner">
            <span className="sb-icon">🔑</span>
            <div className="sb-content">
              <div className="sb-title">Add Anthropic API Key for Real AI Analysis</div>
              <div className="sb-sub">Without a key, demo scoring is used. Your key is stored in localStorage only — never sent anywhere except directly to Anthropic.</div>
              <div className="sb-input">
                <input type="password" placeholder="sk-ant-api03-…"
                  onKeyDown={e => { if (e.key === 'Enter') handleSaveKey(e.target.value) }} />
                <button onClick={e => handleSaveKey(e.target.previousSibling.value)}>Save</button>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>My Idea Board</h2>
          <button className="btn-action primary" onClick={onNewIdea}>+ New Idea</button>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💡</div>
            <div className="empty-title">No ideas here yet</div>
            <div className="empty-sub">Submit your first startup idea to see your validation report.</div>
            <button className="btn-action primary" onClick={onNewIdea}>Validate My First Idea →</button>
          </div>
        ) : (
          filtered.map(idea => <IdeaCard key={idea.id} idea={idea} onClick={onViewReport} />)
        )}
      </main>

      {/* ── Right Panel ── */}
      <aside style={{ padding: '24px 20px', borderLeft: '1px solid var(--border)', background: 'var(--bg2)', overflowY: 'auto', maxHeight: 'calc(100vh - 60px)' }}>
        <PanelWidget title="💡 Validation Tips">
          {[
            'Talk to 10 customers before writing code',
            'Validate demand with a landing page first',
            'Define your riskiest assumption and test it',
            'One clear persona beats three vague ones',
            'Price higher — you can always discount',
          ].map(tip => (
            <div key={tip} style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--blue2)', fontWeight: 600 }}>→ </span>{tip}
            </div>
          ))}
        </PanelWidget>

        <PanelWidget title="🔥 Hot Categories">
          {[['AI / Automation','284'],['ClimateTech','183'],['Dev Tools','156'],['HealthTech','134'],['EdTech','118']].map(([t, c]) => (
            <div key={t} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span style={{ color: 'var(--blue2)', fontWeight: 500 }}>#{t}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)' }}>{c} ideas</span>
            </div>
          ))}
        </PanelWidget>

        <div style={{ background: 'linear-gradient(135deg,rgba(59,130,246,0.1),rgba(124,58,237,0.1))', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 'var(--r)', padding: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>🎯 Quick Tip</div>
          <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
            The best startup ideas solve a problem the founder has personally experienced. Does yours?
          </div>
        </div>
      </aside>
    </div>
  )
}

function PanelWidget({ title, children }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 18, marginBottom: 16 }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</div>
      {children}
    </div>
  )
}
