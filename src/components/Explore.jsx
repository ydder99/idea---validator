import React, { useState } from 'react'
import { IdeaCard } from './Shared'
import { CATEGORIES } from '../utils/constants'

export default function Explore({ ideas, onViewReport, onLike }) {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const shown = ideas.filter(i =>
    (filter === 'All' || i.category === filter) &&
    (
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase())
    )
  )

  return (
    <div style={{ padding: '28px 32px', position: 'relative', zIndex: 1 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Explore Ideas</h2>
        <p style={{ color: 'var(--text2)', fontSize: 15 }}>
          Discover and get inspired by validated startup ideas from the community.
        </p>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <input
          className="form-input"
          style={{ maxWidth: 360 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search ideas…"
        />
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={{
              padding: '7px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.15s',
              background: filter === c ? 'rgba(59,130,246,0.1)' : 'none',
              border: filter === c ? '1.5px solid rgba(59,130,246,0.3)' : '1.5px solid var(--border)',
              color: filter === c ? 'var(--blue2)' : 'var(--text2)',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {shown.map(idea => (
          <IdeaCard key={idea.id} idea={idea} onClick={onViewReport} onLike={onLike} />
        ))}
        {shown.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <div className="empty-icon">🔍</div>
            <div className="empty-title">No ideas found</div>
            <div className="empty-sub">Try a different search term or category filter.</div>
          </div>
        )}
      </div>
    </div>
  )
}
