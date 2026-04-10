import React from 'react'

export default function Navbar({ page, setPage }) {
  const links = [
    { key: 'landing',   label: 'Home' },
    { key: 'explore',   label: 'Explore' },
    { key: 'dashboard', label: 'Dashboard' },
  ]

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setPage('landing')}>
        <div className="nav-logo-icon">⚡</div>
        <span className="nav-logo-text">IdeaValidator</span>
      </div>

      <div className="nav-links">
        {links.map(({ key, label }) => (
          <button
            key={key}
            className={`nav-link ${page === key ? 'active' : ''}`}
            onClick={() => setPage(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <button className="nav-cta" onClick={() => setPage('wizard')}>
        + Validate Idea
      </button>
    </nav>
  )
}
