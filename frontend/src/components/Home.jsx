import React from 'react'
import StatCard from './ui/StatCard'
import PageSection from './ui/PageSection'

const featureCards = [
  {
    title: 'Real-time Dashboard',
    desc: 'Track income, expenses, and cash runway as soon as transactions hit your account.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2.5" />
        <path d="M3 9.5h18" />
        <path d="M8 13h2.5" />
        <path d="M14 13h2" />
      </svg>
    ),
  },
  {
    title: 'Visual Analytics',
    desc: 'Pie, bar, and line charts that instantly show where your money goes and how it trends.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v9l6.5 6.5" />
        <path d="M20.39 14.61A8 8 0 1 1 9.39 3.61" />
      </svg>
    ),
  },
  {
    title: 'AI Budget Assistant',
    desc: 'Actionable savings ideas and risk alerts generated from your real spending patterns.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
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
  },
]

const flow = [
  {
    title: 'Add transactions',
    copy: 'Import or log income and expenses in seconds.',
  },
  {
    title: 'View analytics',
    copy: 'Charts and KPIs update in real time as data changes.',
  },
  {
    title: 'Get AI insights',
    copy: 'See savings levers, risky categories, and next best actions.',
  },
]

const trustStrip = [
  'Built for clarity',
  'Real-time analytics',
  'AI-powered insights',
  'Privacy-first',
]

export default function Home() {
  return (
    <div className="home-shell">
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero__copy">
          <div className="landing__eyebrow">Finance Tracker</div>
          <h1 className="home-hero__title">Control your cash. See your future.</h1>
          <p className="home-hero__lead">Clarity for your money, powered by analytics and AI. One calm workspace for cashflow, spending, and savings momentum.</p>
          <div className="home-hero__cta-row" style={{ gap: 14 }}>
            <div className="home-hero__signal">
              <div className="avatar-stack">
                {["A", "J", "K", "M"].map((ch, idx) => (
                  <div key={idx} className="avatar-circle" style={{ background: ['#0ea5e9', '#1f3a8a', '#0ea371', '#9333ea'][idx] }}>
                    {ch}
                  </div>
                ))}
              </div>
              <span>Teams trust Finance Tracker to stay cash-positive.</span>
            </div>
          </div>
          <div className="home-hero__tags">
            <span className="pill">Cashflow</span>
            <span className="pill">Analytics</span>
            <span className="pill">AI Actions</span>
            <span className="pill">Privacy-first</span>
          </div>
        </div>
        <div className="home-hero__visual">
          <div className="home-hero__visual-blob" />
          <div className="home-hero__mock card">
            <div className="home-hero__mock-header">
              <div>
                <div className="section-title" style={{ margin: 0 }}>This week</div>
                <div className="section-subtitle" style={{ margin: 0 }}>Live cash & categories</div>
              </div>
              <div className="badge success">Live</div>
            </div>
            <div className="home-hero__bars">
              {[52, 36, 72, 44, 90, 62].map((h, i) => (
                <span key={i} style={{ height: `${h + 50}px` }} />
              ))}
            </div>
            <div className="home-hero__mini-grid">
              <div className="mini-card">
                <div className="mini-label">Net savings</div>
                <div className="mini-value">$4,820</div>
                <div className="mini-sub">+12% vs last month</div>
              </div>
              <div className="mini-card">
                <div className="mini-label">Top category</div>
                <div className="mini-value">Housing</div>
                <div className="mini-sub">32% of spend</div>
              </div>
              <div className="mini-card">
                <div className="mini-label">Runway</div>
                <div className="mini-value">9.2 mo</div>
                <div className="mini-sub">Stable</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="home-trust">
        {trustStrip.map((item) => (
          <div key={item} className="home-trust__item">
            <div className="home-trust__dot" />
            <div>
              <div className="trust-label">{item}</div>
              <div className="trust-sub">Designed for modern finance teams.</div>
            </div>
          </div>
        ))}
      </section>

      {/* Core features */}
      <PageSection
        title="What you can do"
        subtitle="A focused workspace that blends dashboards, analytics, and AI to keep you cash-positive."
      >
        <div className="home-feature-grid">
          {featureCards.map((card) => (
            <div key={card.title} className="home-feature-card card">
              <div className="home-feature-icon">{card.icon}</div>
              <div className="section-title" style={{ fontSize: 18, margin: '6px 0' }}>{card.title}</div>
              <div className="section-subtitle" style={{ margin: 0 }}>{card.desc}</div>
            </div>
          ))}
        </div>
      </PageSection>

      {/* How it works */}
      <PageSection
        title="How it works"
        subtitle="Three simple steps from raw transactions to confident decisions."
      >
        <div className="home-steps">
          {flow.map((step, idx) => (
            <div key={step.title} className="home-step-card">
              <div className="home-step-number">{idx + 1}</div>
              <div>
                <div className="section-title" style={{ margin: '0 0 4px' }}>{step.title}</div>
                <div className="section-subtitle" style={{ margin: 0 }}>{step.copy}</div>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      {/* Highlight */}
      <section className="home-highlight">
        <div className="home-highlight__content">
          <div>
            <div className="pill" style={{ background: 'rgba(255,255,255,0.16)', color: '#e2e8f0', borderColor: 'rgba(255,255,255,0.2)' }}>
              Live snapshot
            </div>
            <h2 className="home-highlight__title">Clarity your dashboard delivers in seconds</h2>
            <p className="home-highlight__lead">Watch spend shift by category, see net savings, and spot trends as data arrives. AI narrates the story so you act faster.</p>
          </div>
          <div className="home-highlight__grid">
            <StatCard label="Monthly spend" value="$12,480" hint="vs $13,120 last month" tone="expense" />
            <StatCard label="Top category" value="Housing" hint="32% of spend" tone="income" />
            <StatCard label="Net savings" value="+$4,820" hint="12% growth" tone="net" />
          </div>
        </div>
        <div className="home-highlight__preview">
          <div className="home-preview-card">
            <div className="home-preview-header">
              <div>
                <div className="mini-label" style={{ color: '#cbd5e1' }}>Cashflow</div>
                <div className="mini-value" style={{ color: '#fff' }}>$24.2k</div>
                <div className="mini-sub">90d trend holding steady</div>
              </div>
              <div className="pill" style={{ background: 'rgba(14,165,233,0.14)', color: '#bae6fd', border: '1px solid rgba(14,165,233,0.3)' }}>Realtime</div>
            </div>
            <div className="home-preview-chart">
              {[58, 74, 62, 88, 96, 72, 110].map((h, i) => (
                <span key={i} style={{ height: `${h}px` }} />
              ))}
            </div>
            <div className="home-preview-footer">
              <div>
                <div className="mini-label" style={{ color: '#cbd5e1' }}>AI insight</div>
                <div className="section-subtitle" style={{ margin: 0, color: '#e2e8f0' }}>
                  "Shift 6% from dining to savings to add $420 / mo to runway."
                </div>
              </div>
              <div className="pill" style={{ background: 'rgba(16,185,129,0.14)', color: '#bbf7d0', border: '1px solid rgba(16,185,129,0.28)' }}>Action ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final info */}
      <section className="home-final">
        <h3>Take control of your money today</h3>
        <p>Use the navigation bar to explore dashboards, analytics, AI advice, and more.</p>
      </section>
    </div>
  )
}
