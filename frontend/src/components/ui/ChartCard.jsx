import React from 'react'

export default function ChartCard({ title, subtitle, action, children }) {
  return (
    <div className="card chart-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <div className="section-title" style={{ fontSize: 16 }}>{title}</div>
          {subtitle && <div className="section-subtitle" style={{ marginTop: 4 }}>{subtitle}</div>}
        </div>
        {action}
      </div>
      <div className="chart-body">{children}</div>
    </div>
  )
}
