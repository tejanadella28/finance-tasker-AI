import React from 'react'

const previewBars = [82, 64, 92, 71, 88]

export default function LandingPage() {
  return (
    <section className="landing" id="home">
      <div className="landing__bg" aria-hidden="true" />

      <div className="landing__hero landing__hero--split glass-card">
        <div className="landing__copy">
          <div className="landing__eyebrow">Personal finance, reimagined</div>
          <h1 className="landing__title">Control your cash. See your future.</h1>
          <p className="landing__lead">
            Track every transaction, visualize trends, and get AI guidance that feels like a money coach on-call. Your
            dashboard, analytics, and advice live in one beautiful workspace.
          </p>

          <div className="landing__cta-row">
            <a className="btn" href="#auth-panel">Start free</a>
            <a className="btn btn-secondary" href="#features" style={{ color: 'var(--primary)' }}>
              Watch it work
            </a>
            <div className="landing__trust">
              <div className="avatar-stack" aria-hidden="true">
                <span className="avatar-circle" style={{ background: '#0ea5e9' }}>L</span>
                <span className="avatar-circle" style={{ background: '#f97316' }}>A</span>
                <span className="avatar-circle" style={{ background: '#22c55e' }}>K</span>
              </div>
              <div className="landing__trust-text">
                Loved by founders, freelancers, and families → 4.9/5 satisfaction
              </div>
            </div>
          </div>

          <div className="landing__pill-row">
            <span className="pill">No spreadsheets</span>
            <span className="pill">Bank-grade security</span>
            <span className="pill">AI nudges that save</span>
          </div>

          <div className="landing__hero-grid">
            <div className="landing__stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg,#1f3a8a,#0f172a)' }}>
                💎
              </div>
              <div>
                <div className="stat-meta">Cashflow tracked</div>
                <div className="stat-value">$184,230</div>
                <div className="stat-meta">personal + side hustle</div>
              </div>
            </div>

            <div className="landing__stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg,#0ea5e9,#0284c7)' }}>
                📊
              </div>
              <div>
                <div className="stat-meta">Projected savings</div>
                <div className="stat-value">+18.4% QoQ</div>
                <div className="stat-meta">with spending guardrails</div>
              </div>
            </div>
          </div>
        </div>

        <div className="landing__visual">
          <div className="landing__visual-blob" aria-hidden="true" />
          <div className="landing__mockup">
            <div className="landing__mockup-header">
              <div>
                <div className="inline-badge">Live preview</div>
                <div className="landing__mockup-title">Spending vs Income</div>
              </div>
              <div className="pill" style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}>
                Real-time
              </div>
            </div>
            <div className="landing__bars">
              {previewBars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="landing__mini-cards">
              <div className="mini-card">
                <div className="mini-label">This month</div>
                <div className="mini-value">+$2,340</div>
                <div className="mini-sub">Income · 12% up</div>
              </div>
              <div className="mini-card">
                <div className="mini-label">Guardrails</div>
                <div className="mini-value">3 alerts</div>
                <div className="mini-sub">Dining, shopping, travel</div>
              </div>
            </div>
          </div>
          <div
            className="landing__visual-img"
            role="presentation"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(15,23,42,0.45), rgba(15,23,42,0.75)), url(https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80)',
            }}
          >
            <div className="landing__visual-card">
              <div className="landing__visual-chip">AI Budget Coach</div>
              <p>“Shift $120 from dining to savings—reach your $5k cushion 3 weeks sooner.”</p>
              <div className="pill" style={{ background: 'rgba(52,211,153,0.16)', color: '#22c55e' }}>
                Actionable, not preachy
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="features" className="landing__grid landing__grid--features">
        <article className="landing__feature">
          <div className="landing__feature-header">
            <span className="inline-badge">Real-time dashboard</span>
            <h3>Stay ahead of your cashflow.</h3>
            <p>Live tiles for balance, burn, and runway—plus a feed of income and expenses you can edit in-line.</p>
          </div>
          <ul className="landing__list">
            <li>Instant add for recurring bills and paychecks.</li>
            <li>Color-coded insights for income vs. expense trends.</li>
            <li>Works great on desktop and tablet.</li>
          </ul>
        </article>

        <article className="landing__feature">
          <div className="landing__feature-header">
            <span className="inline-badge">Visual analytics</span>
            <h3>See the story in your spend.</h3>
            <p>Line, bar, and pie charts to spot spikes, seasonality, and outliers fast—ready for screenshots.</p>
          </div>
          <ul className="landing__list">
            <li>Monthly burn vs. income in one glance.</li>
            <li>Category deep-dives with outlier highlights.</li>
            <li>Download-friendly views for sharing.</li>
          </ul>
        </article>

        <article className="landing__feature">
          <div className="landing__feature-header">
            <span className="inline-badge">AI budget advice</span>
            <h3>Guidance that speaks human.</h3>
            <p>Summaries of your month plus three moves to save more—no jargon, just clarity.</p>
          </div>
          <div className="landing__ai-card subtle-card">
            <p className="landing__mini-copy" style={{ marginBottom: 8 }}>
              “Groceries are trending +9% this month. Shift $60 from entertainment to keep savings on pace.”
            </p>
            <div className="landing__chips">
              <span className="badge success">Actionable next steps</span>
              <span className="badge neutral">Tone you control</span>
              <span className="badge success">Weekend check-ins</span>
            </div>
          </div>
        </article>
      </div>

      <div className="landing__trust-band">
        <div className="pill">Built for busy humans</div>
        <div className="landing__trust-items">
          <div>
            <div className="trust-label">2 min setup</div>
            <div className="trust-sub">Create and log in right above</div>
          </div>
          <div>
            <div className="trust-label">AI guardrails</div>
            <div className="trust-sub">Nudges before you overspend</div>
          </div>
          <div>
            <div className="trust-label">Your data, yours</div>
            <div className="trust-sub">JWT secured, local tokens</div>
          </div>
        </div>
      </div>

      <div className="landing__footer-tip">
        <span className="pill">Pro tip</span> Create an account in the Auth panel, then log in to unlock dashboard,
        analytics, and AI assistant.
      </div>
    </section>
  )
}
