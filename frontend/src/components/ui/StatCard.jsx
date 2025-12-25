import React from 'react'

const iconStyles = {
  income: { bg: 'linear-gradient(135deg, #0ea371, #0f766e)' },
  expense: { bg: 'linear-gradient(135deg, #d14343, #b91c1c)' },
  net: { bg: 'linear-gradient(135deg, #1f3a8a, #0b1224)' },
}

export default function StatCard({ label, value, hint, tone = 'net', icon }) {
  const bg = iconStyles[tone]?.bg || iconStyles.net.bg
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: bg }}>
        {icon || '•'}
      </div>
      <div>
        <div className="stat-meta">{label}</div>
        <div className="stat-value">{value}</div>
        {hint && <div className="stat-meta">{hint}</div>}
      </div>
    </div>
  )
}
