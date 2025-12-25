import React from 'react'

export default function InsightCard({ title = 'Insights', subtitle, items = [] }) {
  return (
    <div className="insight-card">
      <div>
        <div className="section-title" style={{ fontSize: 16 }}>{title}</div>
        {subtitle && <div className="section-subtitle" style={{ marginTop: 6 }}>{subtitle}</div>}
      </div>
      <ul className="insight-list">
        {items.map((item, idx) => (
          <li key={idx}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
