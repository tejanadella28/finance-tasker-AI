import React from 'react'

const icons = {
  home: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.75 12 3l9 6.75" />
      <path d="M4.5 10.5V21h15V10.5" />
      <path d="M9 21V12h6v9" />
    </svg>
  ),
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="11" width="7" height="10" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  add: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  ),
  analytics: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V8" />
      <path d="M10 20V4" />
      <path d="M16 20v-6" />
      <path d="M22 20V10" />
    </svg>
  ),
  ai: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="M4.93 4.93 7.05 7.05" />
      <path d="M16.95 16.95l2.12 2.12" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="M4.93 19.07 7.05 16.95" />
      <path d="M16.95 7.05l2.12-2.12" />
    </svg>
  ),
}

export default function TopNav({ tabs, activeTab, onNavigate, loggedIn, onLogin, onRegister, onLogout }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-badge">FT</div>
        <div>
          <div style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Finance Tracker</div>
          <div style={{ fontSize: 12, color: '#cbd5e1' }}>Cashflow · Analytics · AI</div>
        </div>
      </div>
      <nav className="nav-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`nav-button ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => onNavigate?.(tab.key)}
            style={{ opacity: tab.protected && !loggedIn ? 0.8 : 1 }}
          >
            {icons[tab.key]}
            {tab.label}
          </button>
        ))}
      </nav>
      <div className="nav-actions" style={{ display: 'flex', gap: 8 }}>
        {loggedIn ? (
          <button className="nav-button active" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <button className="nav-button" onClick={onLogin}>Log In</button>
            <button className="nav-button" onClick={onRegister}>Register</button>
          </>
        )}
      </div>
    </header>
  )
}
